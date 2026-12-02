// NOTE: testUtils should be require'd before anything else in each spec file!

require('mocha');
import http = require('http');

import {CryptoProvider} from '../src/crypto/CryptoProvider.js';
import {NodeCryptoProvider} from '../src/crypto/NodeCryptoProvider.js';
import {NodePlatformFunctions} from '../src/platform/NodePlatformFunctions.js';
import {RequestSender} from '../src/RequestSender.js';
import {Stripe} from '../src/stripe.core.js';
import {
  RequestAuthenticator,
  RequestCallback,
  RequestData,
  RequestDataProcessor,
  RequestHeaders,
  InternalRequestOptions,
  RequestSettings,
  StripeRequest,
} from '../src/Types.js';
import {StripeConfig} from '../src/lib.js';
import {NodeHttpClient} from '../src/net/NodeHttpClient.js';
import {HttpClientResponseInterface} from '../src/net/HttpClient.js';
import {AddressInfo} from 'net';

const testingHttpAgent = new http.Agent({keepAlive: false});

export const FAKE_API_KEY = 'sk_test_123';
export const getTestServerStripe = (
  clientOptions: StripeConfig,
  handler: (
    req: http.IncomingMessage,
    res: http.ServerResponse,
    nPreviousRequests: number
  ) => {shouldStayOpen?: boolean} | null,
  callback: (
    err: Error | null,
    stripe: Stripe,
    closeServer: () => void,
    address: string
  ) => void
): void => {
  let nPreviousRequests = 0;
  const server = http.createServer((req, res) => {
    const {shouldStayOpen} = handler(req, res, nPreviousRequests) || {};
    nPreviousRequests += 1;
    if (!shouldStayOpen) {
      res.on('close', () => {
        server.close();
      });
    }
  });
  server.listen(0, () => {
    const {port} = server.address() as AddressInfo;
    const host = 'localhost';
    const protocol = 'http';
    const stripe = require('../src/stripe.cjs.node.js')(FAKE_API_KEY, {
      host,
      port,
      protocol,
      httpAgent: testingHttpAgent,
      ...clientOptions,
    });
    return callback(
      null,
      stripe,
      () => {
        server.close();
      },
      `${protocol}://${host}:${port}`
    );
  });
};

export const getStripeMockClient = (): Stripe => {
  const stripe = require('../src/stripe.cjs.node.js');
  class StripeMockForwardingClient extends NodeHttpClient {
    makeRequest(
      _host: string,
      _port: string,
      path: string,
      method: string,
      headers: RequestHeaders,
      requestData: string,
      _protocol: string,
      timeout: number
    ): Promise<HttpClientResponseInterface> {
      return super.makeRequest(
        process.env.STRIPE_MOCK_HOST || 'localhost',
        (process.env.STRIPE_MOCK_PORT || 12111).toString(),
        path,
        method,
        headers,
        requestData,
        'http',
        timeout
      );
    }
  }

  return stripe(FAKE_API_KEY, {
    httpClient: new StripeMockForwardingClient(),
  });
};

export const getMockStripe = (
  config: Record<string, unknown>,
  request: RequestSender['_request']
): Stripe => {
  class MockRequestSender extends RequestSender {
    _request(
      method: string,
      host: string | null,
      path: string,
      data: RequestData,
      authenticator: RequestAuthenticator,
      options: InternalRequestOptions = {} as any,
      usage: Array<string>,
      callback: RequestCallback,
      requestDataProcessor: RequestDataProcessor | null = null
    ) {
      return request(
        method,
        host,
        path,
        data,
        authenticator,
        options,
        usage,
        callback,
        requestDataProcessor
      );
    }
  }

  // Provide a testable stripe instance
  // That is, with mock-requests built in and hookable
  // Create a normal instance and replace its _requestSender directly
  // to avoid polluting global state via Stripe.initialize()
  const stripe = require('../src/stripe.cjs.node.js');
  const stripeInstance = stripe(FAKE_API_KEY, config);

  stripeInstance._requestSender = new MockRequestSender(
    stripeInstance,
    Stripe.StripeResource.MAX_BUFFERED_REQUEST_METRICS
  );

  return stripeInstance;
};

export const createMockClient = (
  requests: Array<{method: string; path: string; response: string}>
): Stripe => {
  return getMockStripe({}, (method, _host, path, _4, _5, _6, _7, callback) => {
    const request = requests.find((r) => r.method == method && r.path == path);
    if (!request) {
      throw new Error(`Unable to find a mock request for ${method} ${path}`);
    }

    callback(null, JSON.parse(request.response));
  });
};

export const getSpyableStripe = (config: Record<string, unknown>): Stripe => {
  class SpyableRequestSender extends RequestSender {
    _request(
      method: string,
      host: string | null,
      path: string,
      data: RequestData,
      authenticator: RequestAuthenticator,
      options: InternalRequestOptions = {} as any,
      usage: Array<string> = [],
      callback: RequestCallback,
      requestDataProcessor: RequestDataProcessor | null = null
    ) {
      type LastRequest = {
        method: string;
        url: string;
        data: RequestData;
        headers: RequestHeaders;
        settings: RequestSettings;
        auth?: string;
        authenticator?: RequestAuthenticator;
        host?: string;
        usage?: Array<string>;
      };
      const req: LastRequest = (stripeInstance.LAST_REQUEST = {
        method,
        url: path,
        data,
        headers: options.headers || {},
        settings: options.settings || {},
      });
      if (usage && usage.length > 1) {
        req.usage = usage;
      }
      if (authenticator) {
        // API-key authenticators set the header synchronously, so probing one
        // recovers its key for assertions. The probe ignores failures because
        // the real request below runs the authenticator again and reports them.
        // This machinery exists so that we don't need to store _apiKey on the
        // Authenticator object itself.
        const probe = {headers: {}} as StripeRequest;
        try {
          authenticator(probe).catch(() => {});
        } catch (e) {
          // See above.
        }
        const authorization = probe.headers.Authorization;
        if (
          typeof authorization === 'string' &&
          authorization.startsWith('Bearer ')
        ) {
          req.auth = authorization.slice('Bearer '.length);
        } else {
          req.authenticator = authenticator;
        }
      }
      if (host) {
        req.host = host;
      }

      const handleMockRequest = (
        err: Error | null,
        data: string | LastRequest
      ): void => {
        stripeInstance.REQUESTS.push(data);
        callback(err, {});
      };

      if (requestDataProcessor) {
        requestDataProcessor(method, data, options.headers, handleMockRequest);
      } else {
        handleMockRequest(null, req);
      }

      return super._request(
        method,
        host,
        path,
        data,
        authenticator,
        options,
        usage,
        callback,
        requestDataProcessor
      );
    }
  }

  // Provide a testable stripe instance
  // That is, with mock-requests built in and hookable
  const stripeInstance = require('../src/stripe.cjs.node.js')(
    FAKE_API_KEY,
    config
  );

  stripeInstance.REQUESTS = [];

  stripeInstance._requestSender = new SpyableRequestSender(
    stripeInstance,
    Stripe.StripeResource.MAX_BUFFERED_REQUEST_METRICS
  );

  return stripeInstance;
};

/**
 * Get a random string for test Object creation
 */
export const getRandomString = (): string => {
  return Math.random()
    .toString(36)
    .slice(2);
};

export class FakeCryptoProvider extends CryptoProvider {
  computeHMACSignature(payload: string, secret: string): string {
    return 'fake signature';
  }

  computeHMACSignatureAsync(payload: string, secret: string): Promise<string> {
    return Promise.resolve('fake signature');
  }
}

/**
 * Computes real signatures, but first overwrites `target` with `replacement`,
 * simulating a caller-owned buffer changing while verification is in progress.
 */
export class OverwritingCryptoProvider extends NodeCryptoProvider {
  constructor(
    private readonly target: Uint8Array,
    private readonly replacement: string
  ) {
    super();
  }

  private overwrite(): void {
    this.target.set(new TextEncoder().encode(this.replacement));
  }

  computeHMACSignature(payload: string, secret: string): string {
    this.overwrite();
    return super.computeHMACSignature(payload, secret);
  }

  computeHMACSignatureAsync(payload: string, secret: string): Promise<string> {
    this.overwrite();
    return super.computeHMACSignatureAsync(payload, secret);
  }
}
