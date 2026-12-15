import {
  attachCallSiteToError,
  getAPIMode,
  makeURLInterpolator,
  processOptions,
  queryStringifyRequestData,
} from './utils.js';
import {
  StripeResourceObject,
  MakeRequestSpec,
  RequestData,
  UrlInterpolator,
} from './Types.js';
import {HttpClientResponseInterface} from './net/HttpClient.js';
import {coerceV2RequestData, coerceV2ResponseData} from './V2Coercion.js';
import {makeAutoPaginationMethods} from './autoPagination.js';
import {Stripe} from './stripe.core.js';
import {RequestOptions} from './lib.js';
import {SdkNamespace, withSdkAdoptionUsage} from './sdkAdoption.js';

/**
 * Encapsulates request logic for a Stripe Resource
 */
class StripeResource implements StripeResourceObject {
  static MAX_BUFFERED_REQUEST_METRICS = 100;

  // Instance properties
  _stripe!: Stripe;
  path!: UrlInterpolator;
  resourcePath = '';
  _usageNamespace: SdkNamespace = 'unknown';
  basePath!: UrlInterpolator;

  // Function to override the default data processor. This allows full control
  // over how a StripeResource's request data will get converted into an HTTP
  // body. This is useful for non-standard HTTP requests. The function should
  // take method name, data, and headers as arguments.
  requestDataProcessor: any = null;

  constructor(stripe: Stripe, deprecatedUrlData?: never) {
    this._stripe = stripe;
    if (deprecatedUrlData) {
      throw new Error(
        'Support for curried url params was dropped in stripe-node v7.0.0. Instead, pass two ids.'
      );
    }

    this.basePath = makeURLInterpolator(
      // @ts-expect-error changing type of basePath
      this.basePath || stripe.getApiField('basePath')
    );
    // @ts-ignore changing type of path - path comes from prototype as string, convert to interpolator
    const rawPath = this.path || '';
    this.resourcePath = (rawPath as unknown) as string;
    this.path = makeURLInterpolator((rawPath as unknown) as string);

    this.initialize(stripe, deprecatedUrlData);
  }

  initialize(_stripe?: Stripe, _deprecatedUrlData?: never): void {}

  _makeRequest(
    method: string,
    path: string,
    params: RequestData | undefined,
    options: RequestOptions | undefined,
    spec?: MakeRequestSpec
  ): Promise<any> {
    const requestMethod = method.toUpperCase();
    const encode = spec?.encode || ((data: RequestData): RequestData => data);
    let data = encode(params ? {...params} : {});
    if (
      spec?.methodType === 'search' &&
      getAPIMode(path) === 'v2' &&
      data.limit !== undefined
    ) {
      // this is true for initial request but not for any next/previous_page_url
      // requests (which will have the page and limit already baked in)
      if (!path.includes('?')) {
        path = `${path}?limit=${encodeURIComponent(String(data.limit))}`;
      }
      delete data.limit;
    }
    const processed = processOptions(options);
    const apiBase = processed.apiBase || spec?.apiBase || null;
    const host = apiBase ? this._stripe.resolveBaseAddress(apiBase) : null;
    const streaming = processed.streaming || !!spec?.streaming;
    const headers = Object.assign(processed.headers, spec?.headers);
    const usage = withSdkAdoptionUsage(spec?.usage, this._usageNamespace);

    try {
      if (spec?.validator) {
        spec.validator(data, {headers});
      }

      // Coerce int64_string/decimal_string fields in request data
      if (spec?.requestSchema) {
        data = coerceV2RequestData(data, spec.requestSchema) as RequestData;
      }
    } catch (err) {
      return Promise.reject(err);
    }

    const dataInQuery = requestMethod === 'GET' || requestMethod === 'DELETE';
    const bodyData: RequestData | null = dataInQuery ? null : data;
    const queryData: RequestData = dataInQuery ? data : {};

    // Capture the caller's stack trace before the async boundary so errors can
    // include the user's call site, not just SDK internals.
    const callSiteStack = new Error().stack;

    const innerPromise = new Promise<any>((resolve, reject) => {
      function requestCallback(
        err: any,
        response: HttpClientResponseInterface
      ): void {
        if (err) {
          attachCallSiteToError(err, callSiteStack);
          reject(err);
        } else {
          try {
            if (spec?.responseSchema) {
              coerceV2ResponseData(response, spec.responseSchema);
            }
            resolve(
              spec?.transformResponseData
                ? spec.transformResponseData(response, processed.authenticator)
                : response
            );
          } catch (e) {
            reject(e);
          }
        }
      }

      const emptyQuery = Object.keys(queryData).length === 0;
      const fullPath = [
        path,
        emptyQuery ? '' : '?',
        queryStringifyRequestData(queryData),
      ].join('');

      this._stripe._requestSender._request(
        requestMethod,
        host,
        fullPath,
        bodyData,
        processed.authenticator,
        {
          headers,
          settings: processed.settings,
          streaming,
        },
        usage,
        requestCallback,
        this.requestDataProcessor?.bind(this)
      );
    });

    // Attach auto-pagination methods for list/search endpoints
    if (spec?.methodType) {
      Object.assign(
        innerPromise,
        makeAutoPaginationMethods(
          this,
          params ? {...params} : {},
          options,
          requestMethod,
          path,
          spec,
          innerPromise
        )
      );
    }

    return innerPromise;
  }
}

export {StripeResource};
