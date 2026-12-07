import {
  StripeAPIError,
  StripeConnectionError,
  StripeError,
  StripeWorkloadIdentityError,
  generateOAuthError,
  generateV1Error,
  generateV2Error,
} from './Error.js';
import {StripeContext} from './StripeContext.js';
import {
  RequestHeaders,
  ResponseHeaders,
  RequestEvent,
  ResponseEvent,
  RequestCallback,
  RequestCallbackReturn,
  RequestData,
  RequestDataProcessor,
  InternalRequestOptions,
  RequestSettings,
  StripeRequest,
  RequestAuthenticator,
  ApiMode,
} from './Types.js';
import {RawRequestOptions, RequestOptions} from './lib.js';
import {
  extractBearerToken,
  getWorkloadIdentityCredentials,
} from './WorkloadIdentity.js';
import {
  HttpClient,
  HttpClientResponseBodyError,
  HttpClientResponseInterface,
  HttpClientRuntimeError,
} from './net/HttpClient.js';
import {Stripe} from './stripe.core.js';
import {
  validatePath,
  jsonStringifyRequestData,
  normalizeHeaders,
  queryStringifyRequestData,
  removeNullish,
  getAPIMode,
  parseHttpHeaderAsString,
  processOptions,
} from './utils.js';

export type HttpClientResponseError = {code: string};

type ClientRequestError =
  | 'timeout'
  | 'connection_error'
  | 'invalid_response'
  | 'api_error';

interface RequestOutcome {
  request_id?: string;
  http_status?: number;
  error?: ClientRequestError;
  request_start_ms?: number;
  retry_count?: number;
}

const STRIPE_NOTICE_SUPPRESSION_MESSAGE =
  'To suppress Stripe notices in test and sandbox environments, set the STRIPE_SUPPRESS_NOTICES environment variable to true.';

export class RequestSender {
  protected _stripe: Stripe;
  private readonly _maxBufferedRequestMetric: number;

  constructor(stripe: Stripe, maxBufferedRequestMetric: number) {
    this._stripe = stripe;
    this._maxBufferedRequestMetric = maxBufferedRequestMetric;
  }

  private _normalizeStripeContext(
    optsContext?: string | StripeContext | null,
    clientContext?: string | StripeContext | null
  ): string | null {
    if (optsContext) {
      return optsContext.toString() || null; // return null for empty strings
    }

    return clientContext?.toString() || null; // return null for empty strings
  }

  _addHeadersDirectlyToObject(obj: any, headers: ResponseHeaders): void {
    // For convenience, make some headers easily accessible on
    // lastResponse.

    // NOTE: Stripe responds with lowercase header names/keys.
    obj.requestId = headers['request-id'];
    obj.stripeAccount = obj.stripeAccount || headers['stripe-account'];
    obj.apiVersion = obj.apiVersion || headers['stripe-version'];
    obj.idempotencyKey = obj.idempotencyKey || headers['idempotency-key'];
  }

  _makeResponseEvent(
    requestEvent: RequestEvent,
    statusCode: number,
    headers: ResponseHeaders
  ): ResponseEvent {
    const requestEndTime = Date.now();
    const requestDurationMs = requestEndTime - requestEvent.request_start_time;

    return removeNullish({
      api_version: headers['stripe-version'] as string,
      account: headers['stripe-account'] as string,
      idempotency_key: headers['idempotency-key'] as string,
      method: requestEvent.method,
      path: requestEvent.path,
      status: statusCode,
      request_id: this._getRequestId(headers),
      elapsed: requestDurationMs,
      request_start_time: requestEvent.request_start_time,
      request_end_time: requestEndTime,
    });
  }

  _getRequestId(headers: ResponseHeaders): string {
    return headers['request-id'] as string;
  }

  private _emitStripeNotice(headers: ResponseHeaders): void {
    const notice = headers['stripe-notice'];
    if (!notice) {
      return;
    }

    const aiAgent = this._stripe.getConstant('AI_AGENT') as string;
    const suppressionValue = this._stripe._platformFunctions
      .getEnv()
      ?.STRIPE_SUPPRESS_NOTICES?.toLowerCase();
    const shouldSuppress = !aiAgent && suppressionValue === 'true';
    if (shouldSuppress) {
      return;
    }

    const noticeMessage = typeof notice === 'string' ? notice : notice[0];
    this._stripe._platformFunctions.emitWarning(
      aiAgent
        ? noticeMessage
        : `${noticeMessage}\n${STRIPE_NOTICE_SUPPRESSION_MESSAGE}`
    );
  }

  /**
   * Used by methods with spec.streaming === true. For these methods, we do not
   * buffer successful responses into memory or do parse them into stripe
   * objects, we delegate that all of that to the user and pass back the raw
   * http.Response object to the callback.
   *
   * (Unsuccessful responses shouldn't make it here, they should
   * still be buffered/parsed and handled by _jsonResponseHandler -- see
   * makeRequest)
   */
  _streamingResponseHandler(
    requestEvent: RequestEvent,
    usage: Array<string>,
    requestRetries: number,
    callback: RequestCallback
  ): (res: HttpClientResponseInterface) => RequestCallbackReturn {
    return (res: HttpClientResponseInterface): RequestCallbackReturn => {
      const headers = res.getHeaders();
      this._emitStripeNotice(headers);

      const streamCompleteCallback = (): void => {
        const responseEvent = this._makeResponseEvent(
          requestEvent,
          res.getStatusCode(),
          headers
        );
        this._stripe._emitter.emit('response', responseEvent);
        this._recordRequestMetrics(
          {
            request_id: this._getRequestId(headers),
            http_status: res.getStatusCode(),
            request_start_ms: requestEvent.request_start_time,
            retry_count: requestRetries,
          },
          responseEvent.elapsed,
          usage
        );
      };

      const stream = res.toStream(streamCompleteCallback);

      // This is here for backwards compatibility, as the stream is a raw
      // HTTP response in Node and the legacy behavior was to mutate this
      // response.
      this._addHeadersDirectlyToObject(stream, headers);

      return callback(null, stream);
    };
  }

  /**
   * Default handler for Stripe responses. Buffers the response into memory,
   * parses the JSON and returns it (i.e. passes it to the callback) if there
   * is no "error" field. Otherwise constructs/passes an appropriate Error.
   */
  _jsonResponseHandler(
    requestEvent: RequestEvent,
    apiMode: 'v1' | 'v2',
    usage: Array<string>,
    timeout: number,
    requestRetries: number,
    callback: RequestCallback
  ) {
    return (res: HttpClientResponseInterface): void => {
      const headers = res.getHeaders();
      this._emitStripeNotice(headers);
      const requestId = this._getRequestId(headers);
      const statusCode = res.getStatusCode();
      const outcome: RequestOutcome = {
        request_id: requestId,
        http_status: statusCode,
        request_start_ms: requestEvent.request_start_time,
        retry_count: requestRetries,
      };

      const responseEvent = this._makeResponseEvent(
        requestEvent,
        statusCode,
        headers
      );

      res
        .toJSON()
        .then(
          (jsonResponse) => {
            if (this._stripe.getEmitEventBodiesEnabled()) {
              responseEvent.body = jsonResponse;
            }

            if (jsonResponse.error) {
              outcome.error = 'api_error';
              const isOAuth = typeof jsonResponse.error === 'string';

              if (isOAuth) {
                jsonResponse.error = {
                  type: jsonResponse.error,
                  message: jsonResponse.error_description,
                };
              }

              jsonResponse.error.headers = headers;
              jsonResponse.error.statusCode = statusCode;
              jsonResponse.error.requestId = requestId;

              let err;

              if (isOAuth) {
                err = generateOAuthError(jsonResponse.error);
              } else if (apiMode === 'v2') {
                err = generateV2Error(jsonResponse.error);
              } else {
                err = generateV1Error(jsonResponse.error);
              }

              throw err;
            }

            return jsonResponse;
          },
          (e: Error) => {
            if (
              this._stripe.getEmitEventBodiesEnabled() &&
              (e as any).rawBody
            ) {
              responseEvent.body = (e as any).rawBody;
            }

            if (e instanceof HttpClientResponseBodyError) {
              outcome.error = RequestSender._classifyConnectionError(e);
              throw RequestSender._generateConnectionError(
                e,
                timeout,
                requestRetries,
                requestId
              );
            }

            outcome.error = 'invalid_response';
            throw new StripeAPIError({
              message: 'Invalid JSON received from the Stripe API',
              exception: e,
              requestId: headers['request-id'] as string,
            });
          }
        )
        .then(
          (jsonResponse) => {
            this._stripe._emitter.emit('response', responseEvent);

            this._recordRequestMetrics(outcome, responseEvent.elapsed, usage);

            // The raw response stays internal: on Node it links back to the
            // request, whose headers include the API key.
            const lastResponse = {headers, statusCode};
            // Adds requestId, stripeAccount, apiVersion and idempotencyKey,
            // read from the headers.
            this._addHeadersDirectlyToObject(lastResponse, headers);
            Object.defineProperty(jsonResponse, 'lastResponse', {
              enumerable: false,
              writable: false,
              value: lastResponse,
            });

            callback(null, jsonResponse);
          },
          (e) => {
            this._stripe._emitter.emit('response', responseEvent);
            outcome.error = outcome.error || 'invalid_response';
            this._recordRequestMetrics(
              outcome,
              Date.now() - requestEvent.request_start_time,
              usage
            );
            callback(e, null);
          }
        );
    };
  }

  private static _classifyConnectionError(error: {
    code?: string;
  }): ClientRequestError {
    return error.code === HttpClient.TIMEOUT_ERROR_CODE
      ? 'timeout'
      : 'connection_error';
  }

  static _generateConnectionErrorMessage(requestRetries: number): string {
    return `An error occurred with our connection to Stripe.${
      requestRetries > 0 ? ` Request was retried ${requestRetries} times.` : ''
    }`;
  }

  static _generateConnectionError(
    error: HttpClientResponseError | HttpClientResponseBodyError,
    timeout: number,
    requestRetries: number,
    // Only available when the failure happened after the headers arrived.
    requestId?: string
  ): StripeConnectionError {
    const isTimeoutError =
      RequestSender._classifyConnectionError(error) === 'timeout';

    return new StripeConnectionError({
      message: isTimeoutError
        ? `Request aborted due to timeout being reached (${timeout}ms)`
        : RequestSender._generateConnectionErrorMessage(requestRetries),
      detail: error,
      requestId,
    });
  }

  // For more on when and how to retry API requests, see https://stripe.com/docs/error-handling#safely-retrying-requests-with-idempotency
  static _shouldRetry(
    res: null | HttpClientResponseInterface,
    numRetries: number,
    maxRetries: number,
    error?: HttpClientResponseError
  ): boolean {
    // A closed connection is retried once even when retries are disabled,
    // since it usually means the request never reached the API (e.g. a stale
    // keep-alive socket held across a frozen Lambda context). See https://github.com/stripe/stripe-node/issues/1040.
    //
    // This intentionally precedes the maxRetries check. Note that these codes
    // can also surface after the API processed the request, so this retry is
    // not guaranteed to be a no-op.
    if (
      error &&
      numRetries === 0 &&
      HttpClient.CONNECTION_CLOSED_ERROR_CODES.includes(error.code)
    ) {
      return true;
    }

    // Do not retry if we are out of retries.
    if (numRetries >= maxRetries) {
      return false;
    }

    // Retry on connection error.
    if (!res) {
      return true;
    }

    // The API may ask us not to retry (e.g., if doing so would be a no-op)
    // or advise us to retry (e.g., in cases of lock timeouts); we defer to that.
    if (res.getHeaders()['stripe-should-retry'] === 'false') {
      return false;
    }
    if (res.getHeaders()['stripe-should-retry'] === 'true') {
      return true;
    }

    // Retry on conflict errors.
    if (res.getStatusCode() === 409) {
      return true;
    }

    // Retry on 500, 503, and other internal errors.
    //
    // Note that we expect the stripe-should-retry header to be false
    // in most cases when a 500 is returned, since our idempotency framework
    // would typically replay it anyway.
    if (res.getStatusCode() >= 500) {
      return true;
    }

    return false;
  }

  _getSleepTimeInMS(numRetries: number): number {
    const initialNetworkRetryDelay = this._stripe.getInitialNetworkRetryDelay();
    const maxNetworkRetryDelay = this._stripe.getMaxNetworkRetryDelay();

    // Apply exponential backoff with initialNetworkRetryDelay on the
    // number of numRetries so far as inputs. Do not allow the number to exceed
    // maxNetworkRetryDelay.
    let sleepSeconds = Math.min(
      initialNetworkRetryDelay * Math.pow(2, numRetries - 1),
      maxNetworkRetryDelay
    );

    // Apply some jitter by randomizing the value in the range of
    // (sleepSeconds / 2) to (sleepSeconds).
    sleepSeconds *= 0.5 * (1 + Math.random());

    // But never sleep less than the base sleep seconds.
    sleepSeconds = Math.max(initialNetworkRetryDelay, sleepSeconds);

    return sleepSeconds * 1000;
  }

  // Max retries can be set on a per request basis. Favor those over the global setting
  _getMaxNetworkRetries(settings: RequestSettings = {}): number {
    return settings.maxNetworkRetries !== undefined &&
      Number.isInteger(settings.maxNetworkRetries)
      ? settings.maxNetworkRetries
      : this._stripe.getMaxNetworkRetries();
  }

  _defaultIdempotencyKey(method: string, apiMode: ApiMode): string | null {
    const genKey = (): string => {
      let uuid: string;
      try {
        uuid = this._stripe._platformFunctions.uuid4();
      } catch {
        // our uuid4 function needs to be cryptographically secure, but idempotency key just needs to be unique
        // so we can safely fall back to a basic approach
        uuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
          const r = (Math.random() * 16) | 0;
          const v = c === 'x' ? r : (r & 0x3) | 0x8;
          return v.toString(16);
        });
      }

      return `stripe-node-retry-${uuid}`;
    };

    // more verbose than it needs to be, but gives clear separation between V1 and V2 behavior
    if (apiMode === 'v2') {
      if (method === 'POST' || method === 'DELETE') {
        return genKey();
      }
    } else if (apiMode === 'v1') {
      // Key every POST, including when maxNetworkRetries is 0. Closed-connection
      // errors are retried regardless of that setting (see _shouldRetry), and
      // those codes can surface after the API processed the request, so the
      // retry needs a key to dedupe against.
      if (method === 'POST') {
        return genKey();
      }
    }

    return null;
  }

  _makeHeaders({
    contentType,
    contentLength,
    apiVersion,
    clientUserAgent,
    method,
    userSuppliedHeaders,
    userSuppliedSettings,
    stripeAccount,
    stripeContext,
    apiMode,
  }: {
    contentType: string;
    contentLength: number;
    apiVersion: string | null;
    clientUserAgent: string;
    method: string;
    userSuppliedHeaders: RequestHeaders | null;
    userSuppliedSettings: RequestSettings;
    stripeAccount: string | null;
    stripeContext: string | null;
    apiMode: ApiMode;
  }): RequestHeaders {
    const defaultHeaders = {
      Accept: 'application/json',
      'Content-Type': contentType,
      'User-Agent': this._getUserAgentString(apiMode),
      'X-Stripe-Client-User-Agent': clientUserAgent,
      'X-Stripe-Client-Telemetry': this._getTelemetryHeader(),
      'Stripe-Version': apiVersion,
      'Stripe-Account': stripeAccount,
      'Stripe-Context': stripeContext,
      'Idempotency-Key': this._defaultIdempotencyKey(method, apiMode),
    } as RequestHeaders;

    // As per https://datatracker.ietf.org/doc/html/rfc7230#section-3.3.2:
    //   A user agent SHOULD send a Content-Length in a request message when
    //   no Transfer-Encoding is sent and the request method defines a meaning
    //   for an enclosed payload body.  For example, a Content-Length header
    //   field is normally sent in a POST request even when the value is 0
    //   (indicating an empty payload body).  A user agent SHOULD NOT send a
    //   Content-Length header field when the request message does not contain
    //   a payload body and the method semantics do not anticipate such a
    //   body.
    //
    // These method types are expected to have bodies and so we should always
    // include a Content-Length.
    const methodHasPayload =
      method == 'POST' || method == 'PUT' || method == 'PATCH';

    // If a content length was specified, we always include it regardless of
    // whether the method semantics anticipate such a body. This keeps us
    // consistent with historical behavior. We do however want to warn on this
    // and fix these cases as they are semantically incorrect.
    if (methodHasPayload || contentLength) {
      if (!methodHasPayload) {
        this._stripe._platformFunctions.emitWarning(
          `${method} method had non-zero contentLength but no payload is expected for this verb`
        );
      }
      defaultHeaders['Content-Length'] = contentLength;
    }

    return Object.assign(
      removeNullish(defaultHeaders),
      // If the user supplied, say 'idempotency-key', override instead of appending by ensuring caps are the same.
      normalizeHeaders(userSuppliedHeaders)
    );
  }

  _getUserAgentString(apiMode: string): string {
    const packageVersion = this._stripe.getConstant('PACKAGE_VERSION');
    const appInfo = this._stripe._appInfo
      ? this._stripe.getAppInfoAsString()
      : '';
    const aiAgent = this._stripe.getConstant('AI_AGENT') as string;

    let uaString = `Stripe/${apiMode} NodeBindings/${packageVersion}`;
    if (appInfo) {
      uaString += ` ${appInfo}`;
    }
    if (aiAgent) {
      uaString += ` AIAgent/${aiAgent}`;
    }
    return uaString;
  }

  _getTelemetryHeader(): string | undefined {
    if (
      this._stripe.getTelemetryEnabled() &&
      this._stripe._prevRequestMetrics.length > 0
    ) {
      const metrics = this._stripe._prevRequestMetrics.shift();
      return JSON.stringify({
        last_request_metrics: metrics,
      });
    }
  }

  _recordRequestMetrics(
    outcome: RequestOutcome,
    requestDurationMs: number,
    usage: Array<string>
  ): void {
    if (!this._stripe.getTelemetryEnabled()) {
      return;
    }
    if (
      this._stripe._prevRequestMetrics.length > this._maxBufferedRequestMetric
    ) {
      this._stripe._platformFunctions.emitWarning(
        'Request metrics buffer is full, dropping telemetry message.'
      );
      return;
    }

    let requestMetricId: string;
    try {
      requestMetricId = this._stripe._platformFunctions.uuid4();
    } catch {
      // Telemetry must not change the result of the API request.
      return;
    }
    this._stripe._prevRequestMetrics.push(
      removeNullish({
        request_id: outcome.request_id || undefined,
        http_status: outcome.http_status,
        error: outcome.error,
        request_start_ms: outcome.request_start_ms,
        retry_count: outcome.retry_count,
        request_duration_ms: requestDurationMs,
        request_metric_id: requestMetricId,
        usage: usage && usage.length > 0 ? usage : undefined,
      })
    );
  }

  _rawRequest(
    method: string,
    path: string,
    params?: RequestData,
    options?: RawRequestOptions,
    usage?: Array<string>
  ): Promise<any> {
    return new Promise<any>((resolve, reject) => {
      try {
        const requestMethod = method.toUpperCase();
        if (
          requestMethod !== 'POST' &&
          params &&
          Object.keys(params).length !== 0
        ) {
          throw new Error(
            'rawRequest only supports params on POST requests. Please pass null and add your parameters to path.'
          );
        }
        const data =
          requestMethod === 'POST' ? Object.assign({}, params) : null;

        const processed = processOptions(options);

        // Handle additionalHeaders from RawRequestOptions
        if (options?.additionalHeaders) {
          Object.assign(processed.headers, options.additionalHeaders);
        }

        const apiBase = processed.apiBase || (options?.apiBase ?? null);
        const host = apiBase ? this._stripe.resolveBaseAddress(apiBase) : null;

        this._request(
          requestMethod,
          host,
          path,
          data,
          processed.authenticator,
          {
            headers: processed.headers,
            settings: processed.settings,
            streaming: processed.streaming,
          },
          usage || ['raw_request'],
          (err: any, response: HttpClientResponseInterface): void => {
            if (err) {
              reject(err);
            } else {
              resolve(response);
            }
          }
        );
      } catch (err) {
        reject(err);
      }
    });
  }

  _getContentLength(data: string | Uint8Array): number {
    // if we calculate this wrong, the server treats it as invalid json
    // or if content length is too big, the request never finishes and it
    // times out.
    return typeof data === 'string'
      ? new TextEncoder().encode(data).length
      : data.length;
  }

  /**
   * This is the main HTTP method that all resources eventually call
   */
  _request(
    method: string,
    host: string | null,
    path: string,
    data: RequestData | null,
    authenticator: RequestAuthenticator | null,
    options: InternalRequestOptions,
    usage: Array<string> = [],
    callback: RequestCallback,
    requestDataProcessor: RequestDataProcessor | null = null
  ): void {
    let requestData: string | Uint8Array;
    authenticator = authenticator ?? this._stripe._authenticator;
    const workloadIdentityCredentials = getWorkloadIdentityCredentials(
      authenticator
    );
    // Request-scoped, so an API operation may refresh and replay because of a
    // 401 at most once no matter how many times the network retry logic runs.
    let authReplayUsed = false;
    // Validate before anything derives meaning from the path -- apiMode is
    // sniffed from its prefix, and the path may have come from remote data.
    validatePath(path);
    const apiMode: ApiMode = getAPIMode(path);
    const retryRequest = (
      requestFn: typeof makeRequest,
      apiVersion: string,
      headers: RequestHeaders,
      requestRetries: number
    ): ReturnType<typeof setTimeout> => {
      return setTimeout(
        requestFn,
        this._getSleepTimeInMS(requestRetries),
        apiVersion,
        headers,
        requestRetries + 1
      );
    };

    const makeRequest = (
      apiVersion: string,
      headers: RequestHeaders,
      numRetries: number
    ): void => {
      // timeout can be set on a per-request basis. Favor that over the global setting
      const timeout =
        options.settings &&
        options.settings.timeout &&
        Number.isInteger(options.settings.timeout) &&
        options.settings.timeout >= 0
          ? options.settings.timeout
          : this._stripe.getApiField('timeout');

      const request = <StripeRequest>{
        host: host || this._stripe.getApiField('host'),
        port: this._stripe.getApiField('port'),
        path: path,
        method: method,
        headers: Object.assign({}, headers),
        body: requestData,
        protocol: this._stripe.getApiField('protocol'),
      };

      if (!authenticator) {
        throw Error(
          "Authenticator was't initialized. Please pass an API Key or an Authenticator when initializing StripeClient."
        );
      }

      authenticator(request)
        .then(() => {
          // Captured after the authenticator ran, so a refresh can tell whether
          // the cache still holds the credential this request was signed with.
          const tokenUsed = workloadIdentityCredentials
            ? extractBearerToken(request.headers.Authorization)
            : null;

          const requestStartTime = Date.now();
          let req: Promise<HttpClientResponseInterface>;
          try {
            req = this._stripe
              .getApiField('httpClient')
              .makeRequest(
                request.host,
                request.port,
                request.path,
                request.method,
                request.headers,
                request.body,
                request.protocol,
                timeout
              );
          } catch (error) {
            req = Promise.reject(error);
          }

          const requestEvent: RequestEvent = removeNullish({
            api_version: apiVersion,
            account: parseHttpHeaderAsString(headers['Stripe-Account']),
            idempotency_key: parseHttpHeaderAsString(
              headers['Idempotency-Key']
            ),
            method,
            path,
            body: this._stripe.getEmitEventBodiesEnabled()
              ? data ?? undefined
              : undefined,
            request_start_time: requestStartTime,
          });

          const requestRetries = numRetries || 0;

          const maxRetries = this._getMaxNetworkRetries(options.settings || {});
          this._stripe._emitter.emit('request', requestEvent);

          req
            .then((res: HttpClientResponseInterface) => {
              if (
                workloadIdentityCredentials &&
                !authReplayUsed &&
                res.getStatusCode() === 401
              ) {
                authReplayUsed = true;
                return workloadIdentityCredentials
                  .refreshToken(tokenUsed)
                  .then(() => makeRequest(apiVersion, headers, requestRetries))
                  .catch((err: Error) => callback(err));
              }

              if (RequestSender._shouldRetry(res, requestRetries, maxRetries)) {
                res.dispose?.();
                return retryRequest(
                  makeRequest,
                  apiVersion,
                  headers,
                  requestRetries
                );
              } else if (options.streaming && res.getStatusCode() < 400) {
                return this._streamingResponseHandler(
                  requestEvent,
                  usage,
                  requestRetries,
                  callback
                )(res);
              } else {
                return this._jsonResponseHandler(
                  requestEvent,
                  apiMode,
                  usage,
                  timeout,
                  requestRetries,
                  callback
                )(res);
              }
            })
            .catch(
              (error: HttpClientResponseError | HttpClientRuntimeError) => {
                if (error instanceof HttpClientRuntimeError) {
                  return callback(error);
                }

                if (
                  RequestSender._shouldRetry(
                    null,
                    requestRetries,
                    maxRetries,
                    error
                  )
                ) {
                  return retryRequest(
                    makeRequest,
                    apiVersion,
                    headers,
                    requestRetries
                  );
                } else {
                  this._recordRequestMetrics(
                    {
                      error: RequestSender._classifyConnectionError(error),
                      request_start_ms: requestStartTime,
                      retry_count: requestRetries,
                    },
                    Date.now() - requestStartTime,
                    usage
                  );
                  return callback(
                    RequestSender._generateConnectionError(
                      error,
                      timeout,
                      requestRetries
                    )
                  );
                }
              }
            );
        })
        .catch((e: any) => {
          return callback(
            e instanceof StripeWorkloadIdentityError
              ? e
              : new StripeError({
                  message: 'Unable to authenticate the request',
                  exception: e,
                })
          );
        });
    };

    const prepareAndMakeRequest = (
      error: Error | null,
      data: string | Uint8Array
    ): void => {
      if (error) {
        return callback(error);
      }

      requestData = data;

      this._stripe.getClientUserAgent((clientUserAgent: string) => {
        const apiVersion = this._stripe.getApiField('version');
        const headers = this._makeHeaders({
          contentType:
            apiMode == 'v2'
              ? 'application/json'
              : 'application/x-www-form-urlencoded',
          contentLength: this._getContentLength(data),
          apiVersion: apiVersion,
          clientUserAgent,
          method,
          // other callers expect null, but .headers being optional means it's undefined if not supplied. So we normalize to null.
          userSuppliedHeaders: options.headers ?? null,
          userSuppliedSettings: options.settings ?? {},
          stripeAccount:
            options.stripeAccount ?? this._stripe.getApiField('stripeAccount'),
          stripeContext: this._normalizeStripeContext(
            options.stripeContext,
            this._stripe.getApiField('stripeContext')
          ),
          apiMode: apiMode,
        });

        makeRequest(apiVersion, headers, 0);
      });
    };

    if (requestDataProcessor) {
      requestDataProcessor(
        method,
        data,
        options.headers,
        prepareAndMakeRequest
      );
    } else {
      let stringifiedData: string;

      if (apiMode == 'v2') {
        stringifiedData = data ? jsonStringifyRequestData(data) : '';
      } else {
        stringifiedData = queryStringifyRequestData(data || {});
      }

      prepareAndMakeRequest(null, stringifiedData);
    }
  }
}
