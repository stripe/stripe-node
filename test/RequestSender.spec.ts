// @ts-nocheck
import {expect} from 'chai';
import nock = require('nock');
import {Readable} from 'stream';
import util = require('util');

import {
  StripeAPIError,
  StripeAuthenticationError,
  StripeConnectionError,
  StripeError,
  StripeIdempotencyError,
  StripeInvalidClientError,
  StripeInvalidGrantError,
  StripeInvalidRequestError,
  StripeInvalidScopeError,
  StripeOAuthError,
  StripeOAuthInvalidRequestError,
  StripePermissionError,
  StripeRateLimitError,
  StripeUnsupportedGrantTypeError,
  StripeUnsupportedResponseTypeError,
  TemporarySessionExpiredError,
} from '../src/Error.js';
import {RequestSender} from '../src/RequestSender.js';
import {ApiVersion} from '../src/apiVersion.js';
import {
  HttpClientResponse,
  HttpClientResponseBodyError,
} from '../src/net/HttpClient.js';
import {FetchHttpClient} from '../src/net/FetchHttpClient.js';
import {
  FAKE_API_KEY,
  getSpyableStripe,
  getTestServerStripe,
} from './testUtils.js';
import {StripeContext} from '../src/StripeContext.js';

const stripe = getSpyableStripe();

const IDEMPOTENCY_KEY = /^stripe-node-retry-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

describe('RequestSender', () => {
  const sender = new RequestSender(stripe, 0);

  describe('lastResponse', () => {
    for (const [name, ResponseClass] of [
      ['native fetch', Response],
      ['node-fetch', require('node-fetch').Response],
    ]) {
      for (const statusCode of [200, 201]) {
        it(`exposes HTTP ${statusCode} with ${name} without modifying the raw response`, async () => {
          const rawResponse = new ResponseClass(
            JSON.stringify({object: 'balance'}),
            {
              status: statusCode,
              headers: {'request-id': 'req_test_status_code'},
            }
          );
          const originalHeaders = rawResponse.headers;
          const client = require('../src/stripe.cjs.node.js')(FAKE_API_KEY, {
            httpClient: new FetchHttpClient(() => Promise.resolve(rawResponse)),
          });

          const result = await client.balance.retrieve();

          expect(result.lastResponse.statusCode).to.equal(statusCode);
          expect(result.lastResponse).to.not.equal(rawResponse);
          expect(rawResponse).to.not.have.ownProperty('statusCode');
          expect(rawResponse).to.not.have.ownProperty('requestId');
          expect(rawResponse.status).to.equal(statusCode);
          expect(rawResponse.headers).to.equal(originalHeaders);
          expect(rawResponse.headers.get('request-id')).to.equal(
            'req_test_status_code'
          );
          expect(result.lastResponse.requestId).to.equal(
            'req_test_status_code'
          );
          expect(
            Object.getOwnPropertyDescriptor(result, 'lastResponse')
          ).to.deep.equal({
            value: result.lastResponse,
            enumerable: false,
            writable: false,
            configurable: false,
          });
          expect(Object.keys(result)).to.deep.equal(['object']);
        });
      }
    }

    for (const location of ['own', 'inherited']) {
      for (const existingStatusCode of [201, undefined]) {
        it(`reports the HTTP status and leaves an ${location} read-only statusCode of ${existingStatusCode} untouched`, async () => {
          const rawResponse = new Response(
            JSON.stringify({object: 'balance'}),
            {
              status: 201,
            }
          );
          const propertyHolder =
            location === 'own'
              ? rawResponse
              : Object.create(Object.getPrototypeOf(rawResponse));
          if (location === 'inherited') {
            Object.setPrototypeOf(rawResponse, propertyHolder);
          }
          Object.defineProperty(propertyHolder, 'statusCode', {
            value: existingStatusCode,
          });
          const originalDescriptor = Object.getOwnPropertyDescriptor(
            propertyHolder,
            'statusCode'
          );
          const client = require('../src/stripe.cjs.node.js')(FAKE_API_KEY, {
            httpClient: new FetchHttpClient(() => Promise.resolve(rawResponse)),
          });

          const result = await client.balance.retrieve();

          expect(result.lastResponse.statusCode).to.equal(201);
          expect(
            Object.getOwnPropertyDescriptor(propertyHolder, 'statusCode')
          ).to.deep.equal(originalDescriptor);
          expect(
            Object.prototype.hasOwnProperty.call(rawResponse, 'statusCode')
          ).to.equal(location === 'own');
        });
      }
    }

    it('exposes HTTP 201 with the Node transport', (done) => {
      getTestServerStripe(
        {},
        (req, res) => {
          res.writeHead(201, {'request-id': 'req_test_status_code'});
          res.end(JSON.stringify({object: 'balance'}));
        },
        (err, client, closeServer) => {
          if (err) {
            closeServer();
            return done(err);
          }
          client.balance
            .retrieve()
            .then((result) => {
              expect(result.lastResponse.statusCode).to.equal(201);
              expect(result.lastResponse.requestId).to.equal(
                'req_test_status_code'
              );
            })
            .then(() => {
              closeServer();
              done();
            })
            .catch((error) => {
              closeServer();
              done(error);
            });
        }
      );
    });

    [
      {name: 'the Node client', httpClient: undefined},
      {
        name: 'the fetch client',
        httpClient: require('../src/stripe.cjs.node.js').createFetchHttpClient(),
      },
    ].forEach(({name, httpClient}) => {
      const requestAgainstTestServer = (
        body: Record<string, unknown>,
        makeRequest: (client) => Promise<unknown>
      ): Promise<{result: any; authorization: string | undefined}> =>
        new Promise((resolve, reject) => {
          let authorization: string | undefined;
          getTestServerStripe(
            {httpClient},
            (req, res) => {
              authorization = req.headers.authorization;
              res.writeHead(201, {
                'Content-Type': 'application/json',
                'request-id': 'req_test_last_response',
                'stripe-account': 'acct_test_last_response',
                'stripe-version': '2020-01-01',
                'idempotency-key': 'idem_test_last_response',
              });
              res.end(JSON.stringify(body));
            },
            (err, client, closeServer) => {
              if (err) {
                closeServer();
                return reject(err);
              }
              makeRequest(client).then(
                (result) => {
                  closeServer();
                  resolve({result, authorization});
                },
                (error) => {
                  closeServer();
                  reject(error);
                }
              );
            }
          );
        });

      it(`does not expose the API key through lastResponse with ${name}`, async () => {
        const {result, authorization} = await requestAgainstTestServer(
          {object: 'balance'},
          (client) => client.balance.retrieve()
        );

        expect(authorization).to.equal(`Bearer ${FAKE_API_KEY}`);
        expect(
          util.inspect(result.lastResponse, {showHidden: true, depth: null})
        ).to.not.contain(FAKE_API_KEY);
        expect(JSON.stringify(result.lastResponse)).to.not.contain(
          FAKE_API_KEY
        );
      });

      it(`exposes only the documented lastResponse fields with ${name}`, async () => {
        const {result} = await requestAgainstTestServer(
          {object: 'balance'},
          (client) => client.balance.retrieve()
        );
        const lastResponse = result.lastResponse;

        expect(Object.keys(lastResponse).sort()).to.deep.equal([
          'apiVersion',
          'headers',
          'idempotencyKey',
          'requestId',
          'statusCode',
          'stripeAccount',
        ]);
        expect(lastResponse.statusCode).to.equal(201);
        expect(lastResponse.requestId).to.equal('req_test_last_response');
        expect(lastResponse.stripeAccount).to.equal('acct_test_last_response');
        expect(lastResponse.apiVersion).to.equal('2020-01-01');
        expect(lastResponse.idempotencyKey).to.equal('idem_test_last_response');
        expect(lastResponse.headers).to.include({
          'content-type': 'application/json',
          'request-id': 'req_test_last_response',
          'stripe-account': 'acct_test_last_response',
          'stripe-version': '2020-01-01',
          'idempotency-key': 'idem_test_last_response',
        });
        expect(Object.keys(result)).to.deep.equal(['object']);
      });

      it(`exposes response fields missing from the types with ${name}`, async () => {
        const {result} = await requestAgainstTestServer(
          {
            id: 'cus_123',
            object: 'customer',
            secret_feature_enabled: true,
          },
          (client) => client.customers.retrieve('cus_123')
        );

        expect(result.secret_feature_enabled).to.equal(true);
      });
    });
  });

  it('disposes a discarded fetch response before retrying', async () => {
    let canceled = false;
    let requests = 0;
    const retryBody = new ReadableStream({
      cancel() {
        canceled = true;
      },
    });
    const fetchFn = () => {
      requests += 1;
      if (requests === 1) {
        return Promise.resolve(new Response(retryBody, {status: 503}));
      }
      return Promise.resolve(
        new Response(JSON.stringify({id: 'ch_123', object: 'charge'}), {
          status: 200,
        })
      );
    };
    const client = require('../src/stripe.cjs.node.js')(FAKE_API_KEY, {
      httpClient: new FetchHttpClient(fetchFn as typeof fetch),
      maxNetworkRetries: 1,
      timeout: 2000,
    });

    const charge = await client.charges.retrieve('ch_123');

    expect(charge.id).to.equal('ch_123');
    expect(requests).to.equal(2);
    expect(canceled).to.be.true;
  });

  it('aborts a stalled node-fetch response before retrying', async () => {
    let sentPartialBody = false;
    const stalledBody = new Readable({
      read() {
        if (!sentPartialBody) {
          sentPartialBody = true;
          this.push('partial');
        }
      },
    });
    nock('https://api.stripe.com')
      .get('/v1/charges/ch_123')
      .reply(503, () => stalledBody)
      .get('/v1/charges/ch_123')
      .reply(200, {id: 'ch_123', object: 'charge'});

    const nodeFetch = require('node-fetch');
    let firstSignal: AbortSignal | undefined;
    let firstBody: Readable | undefined;
    const fetchFn = async (
      url: string,
      init: RequestInit
    ): Promise<Response> => {
      const res = await nodeFetch(url, init);
      if (!firstBody) {
        firstSignal = init.signal as AbortSignal;
        firstBody = res.body;
      }
      return res;
    };
    const client = require('../src/stripe.cjs.node.js')(FAKE_API_KEY, {
      httpClient: new FetchHttpClient(fetchFn as typeof fetch),
      maxNetworkRetries: 1,
      timeout: 5000,
    });

    const charge = await client.charges.retrieve('ch_123');

    expect(charge.id).to.equal('ch_123');
    expect(firstSignal?.aborted).to.be.true;
    expect(firstBody?.destroyed).to.be.true;
  });

  describe('_normalizeStripeContext', () => {
    it('returns the req string if it exists, representation of the context if it exists', () => {
      const result = sender._normalizeStripeContext('req', 'client');
      expect(result).to.equal('req');
    });

    it('returns client if the request context is an empty string', () => {
      // only empty Context unsets
      const result = sender._normalizeStripeContext('', 'client');
      expect(result).to.equal('client');
    });

    it('returns the client context if optsContext is not provided', () => {
      const result = sender._normalizeStripeContext(undefined, 'client');
      expect(result).to.equal('client');
    });
    it('returns the client context if optsContext is not provided', () => {
      const result = sender._normalizeStripeContext(null, 'client');
      expect(result).to.equal('client');
    });

    it('returns nothing if an empty context is sent', () => {
      const result = sender._normalizeStripeContext(
        new StripeContext(),
        'client'
      );
      expect(result).to.equal(null);
    });
    it('returns nothing if an empty context is sent', () => {
      const result = sender._normalizeStripeContext(
        new StripeContext(['asdf']),
        null
      );
      expect(result).to.equal('asdf');
    });
  });

  describe('_makeHeaders', () => {
    it('sets the Stripe-Version header if an API version is provided', () => {
      const headers = sender._makeHeaders({apiVersion: '1970-01-01'});
      expect(headers['Stripe-Version']).to.equal('1970-01-01');
    });
    it('does not the set the Stripe-Version header if no API version is provided', () => {
      const headers = sender._makeHeaders({});
      expect(headers).to.not.include.keys('Stripe-Version');
    });
    it('does not the set the Stripe-Context header if no value is provided', () => {
      const headers = sender._makeHeaders({});
      expect(headers).to.not.include.keys('Stripe-Context');
    });
    it('does not the set the Stripe-Context header if null is provided', () => {
      const headers = sender._makeHeaders({stripeContext: null});
      expect(headers).to.not.include.keys('Stripe-Context');
    });
    describe('idempotency keys', () => {
      it('creates an idempotency key for v1 POST requests', () => {
        const headers = sender._makeHeaders({
          method: 'POST',
          userSuppliedSettings: {maxNetworkRetries: 3},
          apiMode: 'v1',
        });
        expect(headers['Idempotency-Key']).matches(IDEMPOTENCY_KEY);
      });
      // closed-connection errors are retried even with retries disabled, so
      // these requests still need a key to dedupe against
      it('creates an idempotency key for v1 POST requests when retries are disabled', () => {
        const headers = sender._makeHeaders({
          method: 'POST',
          userSuppliedSettings: {maxNetworkRetries: 0},
          apiMode: 'v1',
        });
        expect(headers['Idempotency-Key']).matches(IDEMPOTENCY_KEY);
      });
      it('does not create an idempotency key for v1 GET requests', () => {
        const headers = sender._makeHeaders({
          method: 'GET',
          userSuppliedSettings: {maxNetworkRetries: 0},
          apiMode: 'v1',
        });
        expect(headers['Idempotency-Key']).equals(undefined);
      });
      it('always creates an idempotency key for v2 POST requests', () => {
        const headers = sender._makeHeaders({method: 'POST', apiMode: 'v2'});
        expect(headers['Idempotency-Key']).matches(IDEMPOTENCY_KEY);
      });
      it('always creates an idempotency key for v2 DELETE requests', () => {
        const headers = sender._makeHeaders({method: 'DELETE', apiMode: 'v2'});
        expect(headers['Idempotency-Key']).matches(IDEMPOTENCY_KEY);
      });
      it('generates a new key every time', () => {
        expect(sender._defaultIdempotencyKey('POST', 'v2')).not.to.equal(
          sender._defaultIdempotencyKey('POST', 'v2')
        );
      });
    });
  });

  describe('_shouldRetry', () => {
    it("should return false if we've reached maximum retries", () => {
      const res = RequestSender._shouldRetry(
        new HttpClientResponse(409, {}),
        1,
        1
      );

      expect(res).to.equal(false);
    });

    it('should return true if we have more retries available', () => {
      const res = RequestSender._shouldRetry(
        new HttpClientResponse(409, {}),
        0,
        1
      );

      expect(res).to.equal(true);
    });

    it('should return true if the error code is either 409 or 503', () => {
      let res = RequestSender._shouldRetry(
        new HttpClientResponse(409, {}),
        0,
        1
      );

      expect(res).to.equal(true);

      res = RequestSender._shouldRetry(new HttpClientResponse(503, {}), 0, 1);

      expect(res).to.equal(true);
    });

    it('should return false if the status is 200', () => {
      // mocking that we're on our 2nd request
      const res = RequestSender._shouldRetry(
        new HttpClientResponse(200, {}),
        1,
        2
      );

      expect(res).to.equal(false);
    });

    // a closed connection is retried once regardless of maxNetworkRetries,
    // since the request almost certainly never reached the API
    it('should return true on a connection-closed error even if retries are disabled', () => {
      const econnreset = RequestSender._shouldRetry(null, 0, 0, {
        code: 'ECONNRESET',
      });
      const epipe = RequestSender._shouldRetry(null, 0, 0, {code: 'EPIPE'});

      expect(econnreset).to.equal(true);
      expect(epipe).to.equal(true);
    });

    it('should only bypass maxNetworkRetries for the first connection-closed error', () => {
      const res = RequestSender._shouldRetry(null, 1, 0, {code: 'ECONNRESET'});

      expect(res).to.equal(false);
    });

    it('should not bypass maxNetworkRetries for other error codes', () => {
      const res = RequestSender._shouldRetry(null, 0, 0, {code: 'ETIMEDOUT'});

      expect(res).to.equal(false);
    });
  });

  describe('_getContentLength', () => {
    describe('string encoding', () => {
      it('should return correct byte length for ASCII strings', () => {
        const result = sender._getContentLength('hello');
        expect(result).to.equal(5);
      });

      it('should return correct byte length for empty strings', () => {
        const result = sender._getContentLength('');
        expect(result).to.equal(0);
      });

      it('should return correct byte length for strings with spaces', () => {
        const result = sender._getContentLength('hello world');
        expect(result).to.equal(11);
      });

      it('should calculate correct byte length for 2-byte unicode characters', () => {
        // å is 2 bytes in UTF-8
        const result = sender._getContentLength('dåvid');
        expect(result).to.equal(6); // d(1) + å(2) + v(1) + i(1) + d(1) = 6
      });

      it('should calculate correct byte length for 3-byte unicode characters', () => {
        // ✓ (U+2713) is 3 bytes in UTF-8
        const result = sender._getContentLength('✓');
        expect(result).to.equal(3);
      });

      it('should calculate correct byte length for 4-byte unicode characters (emoji)', () => {
        // 🎉 (U+1F389) is 4 bytes in UTF-8
        const result = sender._getContentLength('🎉');
        expect(result).to.equal(4);
      });

      it('should handle strings with mixed ASCII and unicode characters', () => {
        // "test🎉data" = test(4) + 🎉(4) + data(4) = 12
        const result = sender._getContentLength('test🎉data');
        expect(result).to.equal(12);
      });

      it('should handle multiple emoji characters', () => {
        // Each emoji is typically 4 bytes
        const result = sender._getContentLength('🎉🎊🎈');
        expect(result).to.equal(12); // 3 emojis * 4 bytes each
      });

      it('should calculate correct byte length for Chinese characters', () => {
        // Chinese characters are typically 3 bytes in UTF-8
        const result = sender._getContentLength('你好');
        expect(result).to.equal(6); // 2 characters * 3 bytes each
      });

      it('should calculate correct byte length for Arabic characters', () => {
        // Arabic characters are typically 2 bytes in UTF-8
        const result = sender._getContentLength('مرحبا');
        expect(result).to.equal(10); // 5 characters * 2 bytes each
      });

      it('should handle zero-width characters correctly', () => {
        // Zero-width joiner (U+200D) is 3 bytes in UTF-8
        const result = sender._getContentLength('a\u200Db');
        expect(result).to.equal(5); // a(1) + ZWJ(3) + b(1) = 5
      });

      it('should handle zero-width non-joiner correctly', () => {
        // Zero-width non-joiner (U+200C) is 3 bytes in UTF-8
        const result = sender._getContentLength('test\u200Ctext');
        expect(result).to.equal(11); // test(4) + ZWNJ(3) + text(4) = 11
      });

      it('should handle zero-width space correctly', () => {
        // Zero-width space (U+200B) is 3 bytes in UTF-8
        const result = sender._getContentLength('word\u200Bword');
        expect(result).to.equal(11); // word(4) + ZWS(3) + word(4) = 11
      });

      it('should handle combining characters correctly', () => {
        // e + combining acute accent (U+0301)
        // e is 1 byte, combining acute is 2 bytes
        const result = sender._getContentLength('e\u0301');
        expect(result).to.equal(3);
      });

      it('should handle emoji with skin tone modifiers correctly', () => {
        // 👋 (waving hand) + 🏽 (medium skin tone modifier)
        // Base emoji (4 bytes) + skin tone modifier (4 bytes) = 8 bytes
        const result = sender._getContentLength('👋🏽');
        expect(result).to.equal(8);
      });

      it('should handle emoji ZWJ sequences correctly', () => {
        // Family emoji is composed of multiple code points joined by ZWJ
        // For example: 👨‍👩‍👧‍👦 (man + ZWJ + woman + ZWJ + girl + ZWJ + boy)
        const result = sender._getContentLength('👨‍👩‍👧‍👦');
        expect(result).to.equal(25); // Multiple emojis + ZWJ characters
      });

      it('should handle surrogate pairs correctly', () => {
        // Characters outside the BMP require surrogate pairs
        // 𝕳 (U+1D573) is 4 bytes in UTF-8
        const result = sender._getContentLength('𝕳𝖊𝖑𝖑𝖔');
        expect(result).to.equal(20); // 5 characters * 4 bytes each
      });

      it('should handle newlines and special characters', () => {
        const result = sender._getContentLength('line1\nline2\r\nline3');
        expect(result).to.equal(18); // Each \n and \r is 1 byte
      });

      it('should handle tab characters', () => {
        const result = sender._getContentLength('col1\tcol2\tcol3');
        expect(result).to.equal(14); // Each \t is 1 byte
      });

      it('should handle complex JSON-like strings with unicode', () => {
        const jsonString = '{"name":"José","city":"São Paulo"}';
        const result = sender._getContentLength(jsonString);
        // é is 2 bytes, ã is 2 bytes, rest are ASCII (1 byte each)
        expect(result).to.equal(36);
      });
    });

    describe('Uint8Array handling', () => {
      it('should return correct byte length for empty Uint8Array', () => {
        const data = new Uint8Array([]);
        const result = sender._getContentLength(data);
        expect(result).to.equal(0);
      });

      it('should return correct byte length for Uint8Array with data', () => {
        const data = new Uint8Array([1, 2, 3, 4, 5]);
        const result = sender._getContentLength(data);
        expect(result).to.equal(5);
      });

      it('should return correct byte length for Uint8Array with 256 bytes', () => {
        const data = new Uint8Array(256);
        const result = sender._getContentLength(data);
        expect(result).to.equal(256);
      });

      it('should return correct byte length for Uint8Array with large data', () => {
        const data = new Uint8Array(10000);
        const result = sender._getContentLength(data);
        expect(result).to.equal(10000);
      });

      it('should handle Uint8Array containing encoded unicode data', () => {
        // Manually encode "hello" as UTF-8 bytes
        const encoder = new TextEncoder();
        const data = encoder.encode('hello');
        const result = sender._getContentLength(data);
        expect(result).to.equal(5);
      });

      it('should handle Uint8Array containing encoded unicode with wide characters', () => {
        // Encode "你好" (Chinese for "hello") as UTF-8 bytes
        const encoder = new TextEncoder();
        const data = encoder.encode('你好');
        const result = sender._getContentLength(data);
        expect(result).to.equal(6); // 2 characters * 3 bytes each
      });

      it('should handle Uint8Array containing encoded emoji', () => {
        const encoder = new TextEncoder();
        const data = encoder.encode('🎉');
        const result = sender._getContentLength(data);
        expect(result).to.equal(4);
      });
    });

    describe('consistency between string and Uint8Array', () => {
      it('should return same length for ASCII string vs its Uint8Array encoding', () => {
        const str = 'hello world';
        const encoder = new TextEncoder();
        const bytes = encoder.encode(str);

        expect(sender._getContentLength(str)).to.equal(
          sender._getContentLength(bytes)
        );
        expect(sender._getContentLength(str)).to.equal(11);
      });

      it('should return same length for unicode string vs its Uint8Array encoding', () => {
        const str = 'dåvid';
        const encoder = new TextEncoder();
        const bytes = encoder.encode(str);

        expect(sender._getContentLength(str)).to.equal(
          sender._getContentLength(bytes)
        );
        expect(sender._getContentLength(str)).to.equal(6);
      });

      it('should return same length for emoji string vs its Uint8Array encoding', () => {
        const str = '🎉🎊';
        const encoder = new TextEncoder();
        const bytes = encoder.encode(str);

        expect(sender._getContentLength(str)).to.equal(
          sender._getContentLength(bytes)
        );
        expect(sender._getContentLength(str)).to.equal(8);
      });

      it('should return same length for mixed content string vs its Uint8Array encoding', () => {
        const str = 'Hello 世界 🌍';
        const encoder = new TextEncoder();
        const bytes = encoder.encode(str);

        expect(sender._getContentLength(str)).to.equal(
          sender._getContentLength(bytes)
        );
      });
    });
  });

  describe('Parameter encoding', () => {
    // Use a real instance of stripe as we're mocking the http.request responses.
    const realStripe = require('../src/stripe.cjs.node.js')(FAKE_API_KEY);

    afterEach(() => {
      nock.cleanAll();
    });

    describe('_request', () => {
      // eslint-disable-next-line no-warning-comments
      // TODO(xavdid): re-add this test with a different endpoint that verifies the same thing
      // it('encodes data for GET requests as query params', (done) => {
      //   const data = {
      //     customer: 'cus_123',
      //     subscription_items: [
      //       {plan: 'foo', quantity: 2},
      //       {id: 'si_123', deleted: true},
      //     ],
      //   };
      //   const options = {
      //     host: stripe.getConstant('DEFAULT_HOST'),
      //     path: '/v1/invoices/upcoming',
      //     data,
      //   };

      //   const scope = nock(
      //     `https://${options.host}`,
      //     // No Content-Length should be present for GET requests.
      //     {
      //       badheaders: ['Content-Length'],
      //     }
      //   )
      //     .get(
      //       `${options.path}?customer=cus_123&subscription_items[0][plan]=foo&subscription_items[0][quantity]=2&subscription_items[1][id]=si_123&subscription_items[1][deleted]=true`,
      //       ''
      //     )
      //     .reply(200, '{}');

      //   realStripe.invoices.retrieveUpcoming(options.data, (err, response) => {
      //     done(err);
      //     scope.done();
      //   });
      // });

      describe('with a "." or ".." path segment', () => {
        const DOT_SEGMENT_ERROR = /may not contain a "\." or "\.\." segment/;

        // FetchHttpClient builds a WHATWG URL, which removes dot segments, so
        // any request that got this far would reach a different endpoint.
        const getRecordingStripe = () => {
          const requestedUrls = [];
          const client = require('../src/stripe.cjs.node.js')(FAKE_API_KEY, {
            httpClient: new FetchHttpClient((url) => {
              requestedUrls.push(url);
              return Promise.resolve(new Response('{}', {status: 200}));
            }),
          });
          return {client, requestedUrls};
        };

        for (const id of ['.', '..']) {
          it(`rejects ${id} as an ID without sending a request`, async () => {
            const {client, requestedUrls} = getRecordingStripe();

            await expect(client.customers.retrieve(id)).to.be.rejectedWith(
              Error,
              DOT_SEGMENT_ERROR
            );
            await expect(
              client.checkout.sessions.retrieve(id)
            ).to.be.rejectedWith(Error, DOT_SEGMENT_ERROR);
            expect(requestedUrls).to.deep.equal([]);
          });
        }

        it('leaves GET params out of the error message', async () => {
          const {client, requestedUrls} = getRecordingStripe();

          const err = await client.paymentIntents
            .retrieve('..', {client_secret: 'pi_123_secret_456'})
            .then(
              () => expect.fail('expected the request to be rejected'),
              (e) => e
            );
          expect(err).to.be.an.instanceOf(Error);
          expect(err.message).to.not.include('pi_123_secret_456');
          expect(requestedUrls).to.deep.equal([]);
        });

        it('rejects an ID with encoded dot segments without sending a request', async () => {
          const {client, requestedUrls} = getRecordingStripe();

          await expect(
            client.coupons.retrieve('x/../../customers/cus_B')
          ).to.be.rejectedWith(Error, DOT_SEGMENT_ERROR);
          expect(requestedUrls).to.deep.equal([]);
        });

        it('rejects .. as a parent ID for nested resources without sending a request', async () => {
          const {client, requestedUrls} = getRecordingStripe();

          await expect(
            client.customers.retrievePaymentMethod('..', 'pm_123')
          ).to.be.rejectedWith(Error, DOT_SEGMENT_ERROR);
          expect(requestedUrls).to.deep.equal([]);
        });

        for (const path of [
          '/v1/customers/../payment_methods/pm_123',
          '/v1/customers/cus_123/sources/..?expand[]=customer',
          '/v1/checkout/sessions/%2E',
        ]) {
          it(`rejects a raw request to ${path} without sending a request`, async () => {
            const {client, requestedUrls} = getRecordingStripe();

            await expect(client.rawRequest('GET', path)).to.be.rejectedWith(
              Error,
              DOT_SEGMENT_ERROR
            );
            expect(requestedUrls).to.deep.equal([]);
          });
        }
      });

      it('handles empty string as a query param', (done) => {
        const scope = nock(`https://${stripe.getConstant('DEFAULT_HOST')}`)
          // Note this should always have a trailing space to avoid calling the
          // top level list endpoint (/v1/customers) and returning all customers.
          .get('/v1/customers/', '')
          .reply(200, '{}');

        realStripe.customers
          .retrieve('')
          .then((response) => {
            scope.done();
            done();
          })
          .catch(done);
      });

      it('handles empty string as a query param for namespaced resources', (done) => {
        const scope = nock(`https://${stripe.getConstant('DEFAULT_HOST')}`)
          // Note this should always have a trailing space to avoid calling the
          // top level list endpoint (/v1/customers) and returning all customers.
          .get('/v1/checkout/sessions/', '')
          .reply(200, '{}');

        realStripe.checkout.sessions
          .retrieve('')
          .then((response) => {
            scope.done();
            done();
          })
          .catch(done);
      });

      it('handles empty string as a query param for nested resources', (done) => {
        const scope = nock(`https://${stripe.getConstant('DEFAULT_HOST')}`)
          // Note this should always have a trailing space to avoid calling the
          // top level list endpoint (/v1/customers) and returning all customers.
          .get('/v1/customers/cus_123/balance_transactions/', '')
          .reply(200, '{}');

        realStripe.customers
          .retrieveBalanceTransaction('cus_123', '')
          .then((response) => {
            scope.done();
            done();
          })
          .catch(done);
      });

      it('does not include trailing slash for endpoints without query parameters', (done) => {
        const scope = nock(`https://${stripe.getConstant('DEFAULT_HOST')}`)
          // Note that no trailing slash is present.
          .get('/v1/customers', '')
          .reply(200, '{}');

        realStripe.customers
          .list()
          .then((response) => {
            scope.done();
            done();
          })
          .catch(done);
      });

      it('works correctly with undefined optional arguments', (done) => {
        const scope = nock(`https://${stripe.getConstant('DEFAULT_HOST')}`)
          .get('/v1/accounts/acct_123')
          .reply(200, '{}');

        realStripe.accounts
          .retrieve('acct_123')
          .then((response) => {
            scope.done();
            done();
          })
          .catch(done);
      });

      it('works correctly with null optional arguments', (done) => {
        const scope = nock(`https://${stripe.getConstant('DEFAULT_HOST')}`)
          .get('/v1/accounts/acct_123')
          .reply(200, '{}');

        realStripe.accounts
          .retrieve('acct_123')
          .then((response) => {
            scope.done();
            done();
          })
          .catch(done);
      });

      it('encodes data for DELETE requests as query params', (done) => {
        const data = {
          foo: 'bar',
        };
        const host = stripe.getConstant('DEFAULT_HOST');

        const scope = nock(
          `https://${host}`,
          // No Content-Length should be present for DELETE requests.
          {
            badheaders: ['Content-Length'],
          }
        )
          .delete(/.*/)
          .reply(200, '{}');

        realStripe.invoiceItems
          .del('invoiceItemId1', data)
          .then((response) => {
            scope.done();
            done();
          })
          .catch(done);
      });

      it('encodes the body in POST requests', (done) => {
        const options = {
          host: stripe.getConstant('DEFAULT_HOST'),
          path: '/v1/subscriptions/sub_123',
          data: {
            customer: 'cus_123',
            items: [
              {plan: 'foo', quantity: 2},
              {id: 'si_123', deleted: true},
            ],
          },
          body:
            'customer=cus_123&items[0][plan]=foo&items[0][quantity]=2&items[1][id]=si_123&items[1][deleted]=true',
        };

        const scope = nock(
          `https://${options.host}`,
          // Content-Length and Content-Type should be present for POST.
          {
            reqheaders: {
              'Content-Length': options.body.length,
              'Content-Type': 'application/x-www-form-urlencoded',
            },
          }
        )
          .post(options.path, options.body)
          .reply(200, '{}');

        realStripe.subscriptions
          .update('sub_123', options.data)
          .then((response) => {
            scope.done();
            done();
          })
          .catch(done);
      });

      it('encodes the body in POST requests as JSON for v2', (done) => {
        const options = {
          host: stripe.getConstant('DEFAULT_HOST'),
          path: '/v2/billing/meter_event_session',
          data: {
            name: 'llama',
          },
          body: '{"name":"llama"}',
        };

        const scope = nock(
          `https://${options.host}`,
          // Content-Length and Content-Type should be present for POST.
          {
            reqheaders: {
              'Content-Length': options.body.length,
              'Content-Type': 'application/json',
            },
          }
        )
          .post(options.path, options.body)
          .reply(200, '{}');

        realStripe.v2.billing.meterEventSession
          .create(options.data)
          .then((response) => {
            scope.done();
            done();
          })
          .catch(done);
      });

      it('encodes null values in the body in POST correctly for v2', (done) => {
        const options = {
          host: stripe.getConstant('DEFAULT_HOST'),
          path: '/v2/billing/meter_event_session',
          data: {
            name: null,
          },
          body: '{"name":null}',
        };

        const scope = nock(
          `https://${options.host}`,
          // Content-Length and Content-Type should be present for POST.
          {
            reqheaders: {
              'Content-Length': options.body.length,
              'Content-Type': 'application/json',
            },
          }
        )
          .post(options.path, options.body)
          .reply(200, '{}');

        realStripe.v2.billing.meterEventSession
          .create(options.data)
          .then((response) => {
            scope.done();
            done();
          })
          .catch(done);
      });

      it('encodes data for GET requests as query params for v2', (done) => {
        const host = stripe.getConstant('DEFAULT_HOST');
        const scope = nock(`https://${host}`)
          .get(
            `/v2/core/events/event_123?include=defaults&include=configuration`,
            ''
          )
          .reply(200, '{}');

        realStripe.v2.core.events
          .retrieve('event_123', {include: ['defaults', 'configuration']})
          .then((response) => {
            scope.done();
            done();
          })
          .catch(done);
      });

      it('always includes Content-Length in POST requests even when empty', (done) => {
        const options = {
          host: stripe.getConstant('DEFAULT_HOST'),
          path: '/v1/subscriptions/sub_123',
          data: {},
          body: '',
        };

        const scope = nock(
          `https://${options.host}`,
          // Content-Length should be present for POST even when the body is
          // empty.
          {
            reqheaders: {'Content-Length': 0},
          }
        )
          .post(options.path, options.body)
          .reply(200, '{}');

        realStripe.subscriptions
          .update('sub_123', options.data)
          .then((response) => {
            scope.done();
            done();
          })
          .catch(done);
      });

      it('encodes Date objects in POST requests as JSON for v2', (done) => {
        const options = {
          host: stripe.getConstant('DEFAULT_HOST'),
          path: '/v2/billing/meter_event_session',
          data: {
            created: new Date('2009-02-13T23:31:30Z'),
          },
          body: '{"created":"1234567890"}',
        };

        const scope = nock(
          `https://${options.host}`,
          // Content-Length and Content-Type should be present for POST.
          {
            reqheaders: {
              'Content-Length': options.body.length,
              'Content-Type': 'application/json',
            },
          }
        )
          .post(options.path, options.body)
          .reply(200, '{}');

        realStripe.v2.billing.meterEventSession
          .create(options.data)
          .then((response) => {
            scope.done();
            done();
          })
          .catch(done);
      });

      it('does not allow overriding host per-request', (done) => {
        const scope = nock('https://api.stripe.com')
          .get('/v1/accounts/acct_123?host=myhost')
          .reply(200, '{}');

        realStripe.accounts
          .retrieve('acct_123', {
            // assumed to be a request param, not an option
            host: 'myhost',
          })
          .then((response) => {
            scope.done();
            done();
          })
          .catch(done);
      });

      it('sends with APIVersion in header', (done) => {
        const host = stripe.getConstant('DEFAULT_HOST');
        const scope = nock(`https://${host}`, {
          reqheaders: {'Stripe-Version': ApiVersion},
        })
          .get('/v1/subscriptions')
          .reply(200, '{}');

        realStripe.subscriptions
          .list()
          .then((response) => {
            scope.done();
            done();
          })
          .catch(done);
      });
    });

    describe('_rawRequest', () => {
      it('should set the host correctly for raw request', (done) => {
        const scope = nock(`https://files.stripe.com`)
          .get(`/v1/files/file_1Mr4LDLkdIwHu7ixFCz0dZiH/contents`)
          .reply(200, '{}');

        realStripe
          .rawRequest(
            'GET',
            '/v1/files/file_1Mr4LDLkdIwHu7ixFCz0dZiH/contents',
            {},
            {
              apiBase: 'files',
              streaming: true,
            }
          )
          .then((result) => {
            done();
            scope.done();
          })
          .catch((error) => {
            done(error);
          });
      });

      it('sends empty v2 GET request bodies', (done) => {
        const scope = nock(`https://api.stripe.com`)
          .get(`/v2/core/event_destinations`)
          .reply(200, {data: [], next_page_url: null, previous_page_url: null});

        realStripe
          .rawRequest('GET', '/v2/core/event_destinations')
          .then((result) => {
            done();
            scope.done();
          })
          .catch((error) => {
            done(error);
          });
      });
    });
  });

  describe('Retry Network Requests', () => {
    // Use a real instance of stripe as we're mocking the http.request responses.
    const realStripe = require('../src/stripe.cjs.node.js')(FAKE_API_KEY, {
      maxNetworkRetries: 0,
    });

    // Override the sleep timer to speed up tests
    realStripe.charges._getSleepTimeInMS = () => 0;

    const options = {
      host: stripe.getConstant('DEFAULT_HOST'),
      path: '/v1/charges',
      data: {
        amount: 1000,
        currency: 'usd',
        source: 'tok_visa',
        description: 'test',
      },
      params: 'amount=1000&currency=usd&source=tok_visa&description=test',
    };

    afterEach(() => {
      realStripe._setApiNumberField('maxNetworkRetries', 0);
      stripe._setApiNumberField('maxNetworkRetries', 0);
    });

    describe('_request', () => {
      it('throws an error on connection failure', (done) => {
        // Mock the connection error.
        nock(`https://${options.host}`)
          .post(options.path, options.params)
          .replyWithError('bad stuff');

        realStripe.charges
          .create(options.data)
          .then(() => {
            done(new Error('Expected an error'));
          })
          .catch((err) => {
            expect(err.detail.message).to.deep.equal('bad stuff');
            done();
          });
      });

      it('rejects with a StripeError when the authenticator fails', (done) => {
        const originalAuthenticator = realStripe._authenticator;
        realStripe._authenticator = () =>
          Promise.reject(new Error('auth blew up'));

        realStripe.charges
          .create(options.data)
          .then(() => {
            realStripe._authenticator = originalAuthenticator;
            done(new Error('Expected an error'));
          })
          .catch((err) => {
            realStripe._authenticator = originalAuthenticator;
            expect(err).to.be.instanceOf(StripeError);
            expect(err.message).to.equal('Unable to authenticate the request');
            expect(err.detail.message).to.equal('auth blew up');
            done();
          });
      });

      it('throws an error on connection timeout', (done) => {
        return getTestServerStripe(
          {timeout: 10, maxNetworkRetries: 0},
          (req, res) => {
            // Do nothing. This will trigger a timeout.
          },
          (err, stripe, closeServer) => {
            if (err) {
              return done(err);
            }
            stripe.charges
              .create(options.data)
              .then(() => {
                done(new Error('Expected an error'));
              })
              .catch((err) => {
                expect(err.detail.message).to.deep.equal('ETIMEDOUT');
                expect(err.message).to.deep.equal(
                  'Request aborted due to timeout being reached (10ms)'
                );
                closeServer();
                done();
              });
          }
        );
      });

      it('throws an error on invalid JSON', (done) => {
        return getTestServerStripe(
          {},
          (req, res) => {
            // Write back JSON to close out the server.
            res.write('invalidjson{}');
            res.end();
          },
          (err, stripe, closeServer) => {
            if (err) {
              return done(err);
            }
            stripe.charges
              .create(options.data)
              .then(() => {
                done(new Error('Expected an error'));
              })
              .catch((err) => {
                expect(err).to.be.an.instanceOf(StripeAPIError);
                expect(err.message).to.deep.equal(
                  'Invalid JSON received from the Stripe API'
                );
                closeServer();
                done();
              });
          }
        );
      });
      it('throws an valid headers but connection error', (done) => {
        return getTestServerStripe(
          {},
          (req, res) => {
            // Send out valid headers and a partial response. We then interrupt
            // the response with an error.
            res.writeHead(200);
            res.write('{"ab');
            res.destroy(new Error('something happened'));
          },
          (err, stripe, closeServer) => {
            if (err) {
              return done(err);
            }
            stripe.charges
              .create(options.data)
              .then(() => {
                done(new Error('Expected an error'));
              })
              .catch((err) => {
                expect(err).to.be.an.instanceOf(StripeConnectionError);
                done();
              });
          }
        );
      });

      // The `timeout` option has to cover reading the response body, not just
      // the time to headers. See https://github.com/stripe/stripe-node/issues/2814
      [
        {name: 'the Node client', httpClient: undefined},
        {
          name: 'the fetch client',
          httpClient: require('../src/stripe.cjs.node.js').createFetchHttpClient(),
        },
      ].forEach(({name, httpClient}) => {
        describe(`response body failures with ${name}`, () => {
          // Routes a failed assertion to `done` rather than letting it reject an
          // orphaned promise, where it would surface as a mocha timeout and be
          // indistinguishable from the hang these tests guard against.
          const expectRejection = (promise, closeServer, done, assertions) => {
            promise
              .then(
                () => {
                  throw new Error('Expected an error');
                },
                (err) => assertions(err)
              )
              .then(
                () => {
                  closeServer();
                  done();
                },
                (err) => {
                  closeServer();
                  done(err);
                }
              );
          };

          it('throws a timeout error when the body stalls after the headers arrive', (done) => {
            return getTestServerStripe(
              {timeout: 50, maxNetworkRetries: 0, httpClient},
              (req, res) => {
                // Promise more body than we send, then never finish it.
                res.writeHead(200, {'Content-Length': '100'});
                res.write('{"ab');
                return {shouldStayOpen: true};
              },
              (err, stripe, closeServer) => {
                if (err) {
                  return done(err);
                }
                expectRejection(
                  stripe.charges.create(options.data),
                  closeServer,
                  done,
                  (err) => {
                    expect(err).to.be.an.instanceOf(StripeConnectionError);
                    expect(err.message).to.deep.equal(
                      'Request aborted due to timeout being reached (50ms)'
                    );
                  }
                );
              }
            );
          });

          // The reported reproduction, which stalls a GET rather than a POST.
          it('throws a timeout error on a GET whose body stalls', (done) => {
            return getTestServerStripe(
              {timeout: 50, maxNetworkRetries: 0, httpClient},
              (req, res) => {
                res.writeHead(200, {
                  'Content-Type': 'application/json',
                  'Content-Length': '100',
                });
                res.write('{"id": "cus_123", "objec');
                return {shouldStayOpen: true};
              },
              (err, stripe, closeServer) => {
                if (err) {
                  return done(err);
                }
                expectRejection(
                  stripe.customers.retrieve('cus_123'),
                  closeServer,
                  done,
                  (err) => {
                    expect(err).to.be.an.instanceOf(StripeConnectionError);
                    expect(err.message).to.deep.equal(
                      'Request aborted due to timeout being reached (50ms)'
                    );
                  }
                );
              }
            );
          });

          it('throws a connection error when the connection drops after the headers arrive', (done) => {
            return getTestServerStripe(
              {timeout: 5000, maxNetworkRetries: 0, httpClient},
              (req, res) => {
                res.writeHead(200, {
                  'Content-Length': '100',
                  'Request-Id': 'req_test_response_body',
                });
                res.write('{"ab');
                // Flush the headers and partial body before severing, so this
                // fails while reading the body rather than before it.
                setTimeout(() => res.socket.destroy(), 20);
                return {shouldStayOpen: true};
              },
              (err, stripe, closeServer) => {
                if (err) {
                  return done(err);
                }
                expectRejection(
                  stripe.charges.create(options.data),
                  closeServer,
                  done,
                  (err) => {
                    expect(err).to.be.an.instanceOf(StripeConnectionError);
                    expect(err.message).to.deep.equal(
                      '[req_test_response_body] An error occurred with our connection to Stripe.'
                    );
                    expect(err.requestId).to.equal('req_test_response_body');
                    expect(err.detail).to.be.an.instanceOf(
                      HttpClientResponseBodyError
                    );
                  }
                );
              }
            );
          });
        });
      });

      it('surfaces the native error for a stalled streaming response', (done) => {
        return getTestServerStripe(
          {timeout: 50, maxNetworkRetries: 0},
          (req, res) => {
            res.writeHead(200, {'Content-Type': 'application/pdf'});
            res.write('%PDF-1.4 partial');
            return {shouldStayOpen: true};
          },
          (err, stripe, closeServer) => {
            if (err) {
              return done(err);
            }
            stripe
              .rawRequest('GET', '/v1/quotes/qt_123/pdf', {}, {streaming: true})
              .then((stream) => {
                // Flowing mode, so the stall is in the body rather than in our
                // own backpressure.
                stream.on('data', () => {});
                stream.on('error', (streamErr) => {
                  closeServer();
                  try {
                    expect(streamErr.code).to.equal('ECONNRESET');
                    expect(streamErr.message).to.equal('aborted');
                    done();
                  } catch (e) {
                    done(e);
                  }
                });
                stream.on('end', () => {
                  closeServer();
                  done(new Error('Expected the stream to error'));
                });
              })
              .catch((e) => {
                closeServer();
                done(e);
              });
          }
        );
      });

      it('throws a StripeAuthenticationError on 401', (done) => {
        nock(`https://${options.host}`)
          .post(options.path, options.params)
          .reply(401, {
            error: {
              message: 'message',
            },
          });

        realStripe.charges
          .create(options.data)
          .then(() => {
            done(new Error('Expected an error'));
          })
          .catch((err) => {
            expect(err).to.be.an.instanceOf(StripeAuthenticationError);
            expect(err.message).to.be.equal('message');
            done();
          });
      });

      it('throws a StripePermissionError on 403', (done) => {
        nock(`https://${options.host}`)
          .post(options.path, options.params)
          .reply(403, {
            error: {
              message: 'message',
            },
          });

        realStripe.charges
          .create(options.data)
          .then(() => {
            done(new Error('Expected an error'));
          })
          .catch((err) => {
            expect(err).to.be.an.instanceOf(StripePermissionError);
            expect(err.message).to.be.equal('message');
            done();
          });
      });

      it('throws a StripeRateLimitError on 429', (done) => {
        nock(`https://${options.host}`)
          .post(options.path, options.params)
          .reply(429, {
            error: {
              message: 'message',
            },
          });

        realStripe.charges
          .create(options.data)
          .then(() => {
            done(new Error('Expected an error'));
          })
          .catch((err) => {
            expect(err).to.be.an.instanceOf(StripeRateLimitError);
            expect(err.message).to.be.equal('message');
            done();
          });
      });

      it('throws a StripeError based on the underlying error type', (done) => {
        const error = {
          type: 'idempotency_error',
        };

        expect(
          StripeError.generate({...error, statusCode: 400})
        ).to.be.an.instanceOf(StripeIdempotencyError);

        nock(`https://${options.host}`)
          .post(options.path, options.params)
          .reply(400, {
            error,
          });

        realStripe.charges
          .create(options.data)
          .then(() => {
            done(new Error('Expected an error'));
          })
          .catch((err) => {
            expect(err).to.be.an.instanceOf(StripeIdempotencyError);
            done();
          });
      });

      it('throws a v2 StripeError based on the underlying error "code" for v2 APIs', (done) => {
        const error = {
          type: 'temporary_session_expired',
          message: 'you messed up',
        };

        nock(`https://${options.host}`)
          .post('/v2/billing/meter_event_session', {})
          .reply(400, {
            error,
          });

        realStripe.v2.billing.meterEventSession
          .create({})
          .then(() => {
            done(new Error('Expected an error'));
          })
          .catch((err) => {
            expect(err).to.be.an.instanceOf(TemporarySessionExpiredError);
            expect(err.message).to.equal('you messed up');
            done();
          });
      });

      it('throws a v1 StripeError for v1 APIs', (done) => {
        const error = {
          type: 'temporary_session_expired',
          message: 'you messed up',
        };

        nock(`https://${options.host}`)
          .post('/v1/customers', {})
          .reply(400, {
            error,
          });

        realStripe.customers
          .create({})
          .then(() => {
            done(new Error('Expected an error'));
          })
          .catch((err) => {
            expect(err).to.be.an.instanceOf(StripeError);
            expect(err).to.be.an.instanceOf(StripeInvalidRequestError);
            expect(err).not.to.be.an.instanceOf(TemporarySessionExpiredError);
            expect(err.message).to.equal('you messed up');
            expect(err.raw.message).to.equal('you messed up');
            done();
          });
      });

      it('retries connection timeout errors', (done) => {
        let nRequestsReceived = 0;
        return getTestServerStripe(
          {timeout: 10, maxNetworkRetries: 2},
          (req, res) => {
            nRequestsReceived += 1;
            // Do nothing. This will trigger a timeout.
            return {shouldStayOpen: nRequestsReceived < 3};
          },
          (err, stripe, closeServer) => {
            if (err) {
              return done(err);
            }
            stripe.charges
              .create(options.data)
              .then(() => {
                done(new Error('Expected an error'));
              })
              .catch((err) => {
                expect(err.detail.message).to.deep.equal('ETIMEDOUT');
                expect(nRequestsReceived).to.equal(3);
                closeServer();
                done();
              });
          }
        );
      });

      it('retries closed connection errors once', (done) => {
        nock(`https://${options.host}`)
          .post(options.path, options.params)
          .replyWithError(
            Object.assign(new Error('Connection reset'), {
              code: 'ECONNRESET',
              errno: 'ECONNRESET',
            })
          )
          .post(options.path, options.params)
          .reply(200, {
            id: 'ch_123',
            object: 'charge',
            amount: 1000,
          });

        realStripe.charges
          .create(options.data)
          .then((charge) => {
            expect(charge.id).to.equal('ch_123');
            done();
          })
          .catch(done);
      });

      it('throws on multiple closed connection errors', (done) => {
        nock(`https://${options.host}`)
          .post(options.path, options.params)
          .replyWithError(
            Object.assign(new Error('Connection reset'), {code: 'ECONNRESET'})
          )
          .post(options.path, options.params)
          .replyWithError(
            Object.assign(new Error('Connection reset'), {code: 'ECONNRESET'})
          );

        realStripe.charges
          .create(options.data)
          .then(() => {
            done(new Error('Expected an error'));
          })
          .catch((err) => {
            expect(err.detail.code).to.deep.equal('ECONNRESET');
            done();
          });
      });

      // this retry bypasses maxNetworkRetries, so it must still carry a key to
      // dedupe against the original in case the API did process it
      it('reuses an idempotency key on the closed-connection retry', (done) => {
        const keys = [];

        const scope = nock(`https://${options.host}`)
          .post(options.path, options.params)
          .replyWithError(
            Object.assign(new Error('Connection reset'), {
              code: 'ECONNRESET',
              errno: 'ECONNRESET',
            })
          )
          .post(options.path, options.params)
          .reply(200, {id: 'ch_123', object: 'charge', amount: 1000});

        scope.on('request', (req) => {
          keys.push(req.headers['idempotency-key']);
        });

        realStripe.charges
          .create(options.data)
          .then(() => {
            expect(keys).to.have.lengthOf(2);
            expect(keys[0]).to.match(/^stripe-node-retry/);
            expect(keys[1]).to.equal(keys[0]);
            done();
          })
          .catch(done);
      });

      it('should retry the request if max retries are set', (done) => {
        nock(`https://${options.host}`)
          .post(options.path, options.params)
          .replyWithError('bad stuff')
          .post(options.path, options.params)
          .replyWithError('worse stuff');

        realStripe._setApiNumberField('maxNetworkRetries', 1);

        realStripe.charges
          .create(options.data)
          .then(() => {
            done(new Error('Expected an error'));
          })
          .catch((err) => {
            const errorMessage = RequestSender._generateConnectionErrorMessage(
              1
            );
            expect(err.message).to.equal(errorMessage);
            expect(err.detail.message).to.deep.equal('worse stuff');
            done();
          });
      });

      it('should stop retrying after a successful retry', (done) => {
        nock(`https://${options.host}`)
          .post(options.path, options.params)
          .replyWithError('bad stuff')
          .post(options.path, options.params)
          .reply(200, {
            id: 'ch_123',
            object: 'charge',
            amount: 1000,
          });

        realStripe._setApiNumberField('maxNetworkRetries', 2);

        realStripe.charges
          .create(options.data)
          .then((charge) => {
            expect(charge.id).to.equal('ch_123');
            done();
          })
          .catch(done);
      });

      it('should give precedence to request-level (1) vs client-level maxNetworkRetries (0)', (done) => {
        let nReceivedRequests = 0;
        nock(`https://${options.host}`)
          .post(options.path, options.params)
          .reply((_1, _2, callback) => {
            nReceivedRequests += 1;
            callback(new Error('bad stuff'));
          })
          .post(options.path, options.params)
          .reply((_1, _2, callback) => {
            nReceivedRequests += 1;
            callback(new Error('worse stuff'));
          });

        realStripe._setApiNumberField('maxNetworkRetries', 0);

        realStripe.charges
          .create(options.data, {maxNetworkRetries: 1})
          .then(() => {
            done(new Error('Expected an error'));
          })
          .catch((err) => {
            const errorMessage = RequestSender._generateConnectionErrorMessage(
              1
            );
            expect(err.message).to.equal(errorMessage);
            expect(err.detail.message).to.deep.equal('worse stuff');
            expect(nReceivedRequests).to.equal(2);
            done();
          });
      });

      it('should give precedence to request-level (0) vs client-level maxNetworkRetries (1)', (done) => {
        nock(`https://${options.host}`)
          .post(options.path, options.params)
          .reply((_1, _2, callback) => {
            callback(new Error('bad stuff'));
          });

        realStripe._setApiNumberField('maxNetworkRetries', 1);

        realStripe.charges
          .create(options.data, {maxNetworkRetries: 0})
          .then(() => {
            done(new Error('Expected an error'));
          })
          .catch((err) => {
            expect(err.detail.message).to.deep.equal('bad stuff');
            const errorMessage = RequestSender._generateConnectionErrorMessage(
              0
            );
            expect(err.message).to.equal(errorMessage);
            done();
          });
      });

      it('should retry on a 409 error', (done) => {
        nock(`https://${options.host}`)
          .post(options.path, options.params)
          .reply(409, {
            error: {
              message: 'Conflict',
            },
          })
          .post(options.path, options.params)
          .reply(200, {
            id: 'ch_123',
            object: 'charge',
            amount: 1000,
          });

        realStripe._setApiNumberField('maxNetworkRetries', 1);

        realStripe.charges
          .create(options.data)
          .then((charge) => {
            expect(charge.id).to.equal('ch_123');
            done();
          })
          .catch(done);
      });

      it('should not retry on a 400 error', (done) => {
        nock(`https://${options.host}`)
          .post(options.path, options.params)
          .reply(400, {
            error: {
              type: 'invalid_request_error',
            },
          });

        realStripe._setApiNumberField('maxNetworkRetries', 1);

        realStripe.charges
          .create(options.data)
          .then(() => {
            done(new Error('Expected an error'));
          })
          .catch((err) => {
            expect(err.type).to.equal('StripeInvalidRequestError');
            done();
          });
      });

      it('should not retry when a header says not to', (done) => {
        nock(`https://${options.host}`)
          .post(options.path, options.params)
          .reply(
            500,
            {
              error: {
                type: 'api_error',
              },
            },
            {'stripe-should-retry': 'false'}
          );

        realStripe._setApiNumberField('maxNetworkRetries', 1);

        realStripe.charges
          .create(options.data)
          .then(() => {
            done(new Error('Expected an error'));
          })
          .catch((err) => {
            expect(err.type).to.equal('StripeAPIError');
            done();
          });
      });

      it("should retry when a header says it should, even on status codes we ordinarily wouldn't", (done) => {
        nock(`https://${options.host}`)
          .post(options.path, options.params)
          .reply(
            400,
            {error: {type: 'your_fault'}},
            {'stripe-should-retry': 'true'}
          )
          .post(options.path, options.params)
          .reply(200, {
            id: 'ch_123',
            object: 'charge',
            amount: 1000,
          });

        realStripe._setApiNumberField('maxNetworkRetries', 1);

        realStripe.charges
          .create(options.data)
          .then((charge) => {
            expect(charge.id).to.equal('ch_123');
            done();
          })
          .catch(done);
      });

      it('should handle OAuth errors gracefully', (done) => {
        nock('https://connect.stripe.com')
          .post('/oauth/token')
          .reply(400, {
            error: 'invalid_grant',
            error_description:
              'This authorization code has already been used. All tokens issued with this code have been revoked.',
          });

        realStripe._setApiNumberField('maxNetworkRetries', 1);

        realStripe.oauth
          .token(options.data)
          .then(() => {
            done(new Error('Expected an error'));
          })
          .catch((err) => {
            expect(err).to.be.an.instanceOf(StripeInvalidGrantError);
            expect(err).to.be.an.instanceOf(StripeOAuthError);
            expect(err.type).to.equal('StripeInvalidGrantError');
            done();
          });
      });

      it('should handle OAuth invalid_client errors', (done) => {
        nock('https://connect.stripe.com')
          .post('/oauth/token')
          .reply(401, {
            error: 'invalid_client',
            error_description: 'No authentication was provided.',
          });

        realStripe.oauth
          .token(options.data)
          .then(() => {
            done(new Error('Expected an error'));
          })
          .catch((err) => {
            expect(err).to.be.an.instanceOf(StripeInvalidClientError);
            expect(err).to.be.an.instanceOf(StripeOAuthError);
            expect(err.type).to.equal('StripeInvalidClientError');
            done();
          });
      });

      it('should handle OAuth invalid_request errors', (done) => {
        nock('https://connect.stripe.com')
          .post('/oauth/token')
          .reply(400, {
            error: 'invalid_request',
            error_description: 'Missing required parameter.',
          });

        realStripe.oauth
          .token(options.data)
          .then(() => {
            done(new Error('Expected an error'));
          })
          .catch((err) => {
            expect(err).to.be.an.instanceOf(StripeOAuthInvalidRequestError);
            expect(err).to.be.an.instanceOf(StripeOAuthError);
            expect(err.type).to.equal('StripeOAuthInvalidRequestError');
            done();
          });
      });

      it('should handle OAuth invalid_scope errors', (done) => {
        nock('https://connect.stripe.com')
          .post('/oauth/token')
          .reply(400, {
            error: 'invalid_scope',
            error_description: 'Invalid scope.',
          });

        realStripe.oauth
          .token(options.data)
          .then(() => {
            done(new Error('Expected an error'));
          })
          .catch((err) => {
            expect(err).to.be.an.instanceOf(StripeInvalidScopeError);
            expect(err).to.be.an.instanceOf(StripeOAuthError);
            expect(err.type).to.equal('StripeInvalidScopeError');
            done();
          });
      });

      it('should handle OAuth unsupported_grant_type errors', (done) => {
        nock('https://connect.stripe.com')
          .post('/oauth/token')
          .reply(400, {
            error: 'unsupported_grant_type',
            error_description: 'Unsupported grant type.',
          });

        realStripe.oauth
          .token(options.data)
          .then(() => {
            done(new Error('Expected an error'));
          })
          .catch((err) => {
            expect(err).to.be.an.instanceOf(StripeUnsupportedGrantTypeError);
            expect(err).to.be.an.instanceOf(StripeOAuthError);
            expect(err.type).to.equal('StripeUnsupportedGrantTypeError');
            done();
          });
      });

      it('should handle OAuth unsupported_response_type errors', (done) => {
        nock('https://connect.stripe.com')
          .post('/oauth/token')
          .reply(400, {
            error: 'unsupported_response_type',
            error_description: 'Unsupported response type.',
          });

        realStripe.oauth
          .token(options.data)
          .then(() => {
            done(new Error('Expected an error'));
          })
          .catch((err) => {
            expect(err).to.be.an.instanceOf(StripeUnsupportedResponseTypeError);
            expect(err).to.be.an.instanceOf(StripeOAuthError);
            expect(err.type).to.equal('StripeUnsupportedResponseTypeError');
            done();
          });
      });

      it('should handle unknown OAuth errors with generic StripeOAuthError', (done) => {
        nock('https://connect.stripe.com')
          .post('/oauth/token')
          .reply(400, {
            error: 'some_future_oauth_error',
            error_description: 'Something new.',
          });

        realStripe.oauth
          .token(options.data)
          .then(() => {
            done(new Error('Expected an error'));
          })
          .catch((err) => {
            expect(err).to.be.an.instanceOf(StripeOAuthError);
            expect(err).to.be.an.instanceOf(StripeError);
            expect(err.type).to.equal('StripeOAuthError');
            done();
          });
      });

      it('V2 errors take priority over status-code dispatch', (done) => {
        nock(`https://${options.host}`)
          .post('/v2/billing/meter_event_session', {})
          .reply(401, {
            error: {
              type: 'temporary_session_expired',
              message: 'session expired',
            },
          });

        realStripe.v2.billing.meterEventSession
          .create({})
          .then(() => {
            done(new Error('Expected an error'));
          })
          .catch((err) => {
            expect(err).to.be.an.instanceOf(TemporarySessionExpiredError);
            expect(err).not.to.be.an.instanceOf(StripeAuthenticationError);
            expect(err.message).to.equal('session expired');
            done();
          });
      });

      it('should retry on a 503 error when the method is POST', (done) => {
        nock(`https://${options.host}`)
          .post(options.path, options.params)
          .reply(503, {
            error: {
              message: 'Service unavailable',
            },
          })
          .post(options.path, options.params)
          .reply(200, {
            id: 'ch_123',
            object: 'charge',
            amount: 1000,
          });

        realStripe._setApiNumberField('maxNetworkRetries', 1);

        realStripe.charges
          .create(options.data)
          .then((charge) => {
            expect(charge.id).to.equal('ch_123');
            done();
          })
          .catch(done);
      });

      it('should retry on a 500 error when the method is GET', (done) => {
        nock(`https://${options.host}`)
          .get(`${options.path}/ch_123`)
          .reply(500, {
            error: {
              type: 'api_error',
            },
          })
          .get(`${options.path}/ch_123`)
          .reply(200, {
            id: 'ch_123',
            object: 'charge',
            amount: 1000,
          });

        realStripe._setApiNumberField('maxNetworkRetries', 1);

        realStripe.charges
          .retrieve('ch_123')
          .then((charge) => {
            expect(charge.id).to.equal('ch_123');
            done();
          })
          .catch(done);
      });

      it('should add an idempotency key for retries using the POST method', (done) => {
        let headers;

        // Fail the first request but succeed on the 2nd.
        nock(`https://${options.host}`)
          .post(options.path, options.params)
          .replyWithError('bad stuff')
          .post(options.path, options.params)
          .reply(function(uri, requestBody, cb) {
            headers = this.req.headers;

            return cb(null, [
              200,
              {
                id: 'ch_123',
                object: 'charge',
                amount: 1000,
              },
            ]);
          });

        realStripe._setApiNumberField('maxNetworkRetries', 1);

        realStripe.charges
          .create(options.data)
          .then(() => {
            expect(headers).to.have.property('idempotency-key');
            done();
          })
          .catch(done);
      });

      it('should not add idempotency key for retries using the GET method', (done) => {
        let headers;

        nock(`https://${options.host}`)
          .get(`${options.path}/ch_123`)
          .replyWithError('bad stuff')
          .get(`${options.path}/ch_123`)
          .reply(function(uri, requestBody, cb) {
            headers = this.req.headers;

            return cb(null, [
              200,
              {
                id: 'ch_123',
                object: 'charge',
                amount: 1000,
              },
            ]);
          });

        realStripe._setApiNumberField('maxNetworkRetries', 1);

        realStripe.charges
          .retrieve('ch_123')
          .then(() => {
            expect(headers).to.not.have.property('idempotency-key');
            done();
          })
          .catch(done);
      });

      it('should reuse the given idempotency key provided for retries', (done) => {
        const key = 'i-am-a-key';
        let headers;

        nock(`https://${options.host}`)
          .post(options.path, options.params)
          .replyWithError('bad stuff')
          .post(options.path, options.params)
          .reply(function(uri, requestBody, cb) {
            headers = this.req.headers;

            return cb(null, [
              200,
              {
                id: 'ch_123',
                object: 'charge',
                amount: 1000,
              },
            ]);
          });

        realStripe.charges
          .create(options.data, {idempotencyKey: key, maxNetworkRetries: 1})
          .then(() => {
            expect(headers['idempotency-key']).to.equal(key);
            done();
          })
          .catch(done);
      });

      it('should allow the setting of network retries on a per-request basis', (done) => {
        nock(`https://${options.host}`)
          .post(options.path, options.params)
          .replyWithError('bad stuff')
          .post(options.path, options.params)
          .reply((uri, requestBody, cb) => {
            return cb(null, [
              200,
              {
                id: 'ch_123',
                object: 'charge',
                amount: 1000,
              },
            ]);
          });

        realStripe.charges
          .create(options.data, {maxNetworkRetries: 1})
          .then((charge) => {
            expect(charge.id).to.equal('ch_123');
            done();
          })
          .catch(done);
      });

      it('should pick the per-request network retry setting if a global setting is set', (done) => {
        realStripe._setApiNumberField('maxNetworkRetries', 0);

        nock(`https://${options.host}`)
          .post(options.path, options.params)
          .replyWithError('bad stuff')
          .post(options.path, options.params)
          .reply((uri, requestBody, cb) => {
            return cb(null, [
              200,
              {
                id: 'ch_123',
                object: 'charge',
                amount: 1000,
              },
            ]);
          });

        realStripe.charges
          .create(options.data, {maxNetworkRetries: 1})
          .then((charge) => {
            expect(charge.id).to.equal('ch_123');
            done();
          })
          .catch(done);
      });

      it('invokes the callback with successful results', (done) => {
        const returnedCharge = {
          id: 'ch_123',
        };
        return getTestServerStripe(
          {},
          (req, res) => {
            res.write(JSON.stringify(returnedCharge));
            res.end();
          },
          (err, stripe, closeServer) => {
            if (err) {
              return done(err);
            }
            stripe.charges
              .create(options.data)
              .then((result) => {
                expect(result).to.deep.equal(returnedCharge);
                closeServer();
                done();
              })
              .catch(done);
          }
        );
      });

      it('returns successful results to await', (done) => {
        const returnedCharge = {
          id: 'ch_123',
        };
        return getTestServerStripe(
          {},
          (req, res) => {
            res.write(JSON.stringify(returnedCharge));
            res.end();
          },
          async (err, stripe, closeServer) => {
            if (err) {
              return done(err);
            }
            try {
              const result = await stripe.charges.create(options.data);
              expect(result).to.deep.equal(returnedCharge);
              closeServer();
              done();
            } catch (err) {
              done(err);
            }
          }
        );
      });

      it('should calculate content-length correctly for unicode strings in requests', (done) => {
        return getTestServerStripe(
          {},
          (req, res) => {
            res.write(
              JSON.stringify({
                gotContentLength: req.headers['content-length'],
              })
            );
            res.end();
          },
          async (err, stripe, closeServer) => {
            if (err) {
              return done(err);
            }
            try {
              // exact method isn't important, but it needs to be a v2 endpoint
              const result = await stripe.v2.billing.meterEvents.create({
                name: 'dåvid',
              });
              closeServer();
              expect(result.gotContentLength).to.equal('17');

              done();
            } catch (err) {
              done(err);
            }
          }
        );
      });
    });

    describe('_getSleepTimeInMS', () => {
      it('should not exceed the maximum or minimum values', () => {
        const max = stripe.getMaxNetworkRetryDelay();
        const min = stripe.getInitialNetworkRetryDelay();

        for (let i = 0; i < 10; i++) {
          const sleepSeconds = sender._getSleepTimeInMS(i) / 1000;

          expect(sleepSeconds).to.be.at.most(max);
          expect(sleepSeconds).to.be.at.least(min);
        }
      });
    });
  });

  describe('Stripe-Notice header', () => {
    const emitNotice = (
      env: Record<string, string | undefined>,
      aiAgent = ''
    ): Array<string> => {
      const warnings: Array<string> = [];
      const noticeSender = new RequestSender(
        {
          _platformFunctions: {
            emitWarning: (warning: string): void => warnings.push(warning),
            getEnv: () => env,
          },
          getConstant: (name: string): string =>
            name === 'AI_AGENT' ? aiAgent : '',
        } as any,
        0
      );

      noticeSender._emitStripeNotice({'stripe-notice': 'test notice'});
      return warnings;
    };

    it('tells humans how to suppress stripe notices', () => {
      expect(emitNotice({})).to.deep.equal([
        'test notice\nTo suppress Stripe notices in test and sandbox environments, set the STRIPE_SUPPRESS_NOTICES environment variable to true.',
      ]);
    });

    for (const suppressionValue of ['true', 'TRUE']) {
      it(`suppresses stripe notices for humans when STRIPE_SUPPRESS_NOTICES=${suppressionValue}`, () => {
        expect(emitNotice({STRIPE_SUPPRESS_NOTICES: suppressionValue})).to.be
          .empty;
      });
    }

    for (const suppressionValue of ['', 'false', '1', 'invalid']) {
      it(`does not suppress stripe notices when STRIPE_SUPPRESS_NOTICES=${suppressionValue}`, () => {
        expect(
          emitNotice({STRIPE_SUPPRESS_NOTICES: suppressionValue})
        ).to.have.length(1);
      });
    }

    it('does not suppress stripe notices for AI agents', () => {
      expect(
        emitNotice({STRIPE_SUPPRESS_NOTICES: 'true'}, 'codex_cli')
      ).to.deep.equal(['test notice']);
    });

    it('emits a warning when stripe-notice header is present', (done) => {
      const warnings: Array<string> = [];

      return getTestServerStripe(
        {},
        (req, res) => {
          res.setHeader('Stripe-Notice', 'test notice');
          res.writeHead(200, {'Content-Type': 'application/json'});
          res.write('{}');
          res.end();
        },
        (err, stripe, closeServer) => {
          if (err) {
            return done(err);
          }

          const originalEmitWarning = stripe._platformFunctions.emitWarning.bind(
            stripe._platformFunctions
          );
          stripe._platformFunctions.emitWarning = (warning: string): void => {
            warnings.push(warning);
            originalEmitWarning(warning);
          };

          stripe.balance
            .retrieve()
            .then(() => {
              expect(warnings).to.have.length(1);
              expect(warnings[0]).to.include('test notice');
              closeServer();
              done();
            })
            .catch(done);
        }
      );
    });

    it('does not emit a warning when stripe-notice header is absent', (done) => {
      const warnings: Array<string> = [];

      return getTestServerStripe(
        {},
        (req, res) => {
          res.writeHead(200, {'Content-Type': 'application/json'});
          res.write('{}');
          res.end();
        },
        (err, stripe, closeServer) => {
          if (err) {
            return done(err);
          }

          stripe._platformFunctions.emitWarning = (warning: string): void => {
            warnings.push(warning);
          };

          stripe.balance
            .retrieve()
            .then(() => {
              expect(warnings).to.be.empty;
              closeServer();
              done();
            })
            .catch(done);
        }
      );
    });
  });

  describe('Request Timeout', () => {
    it('should allow the setting of a request timeout on a per-request basis', (done) => {
      stripe.charges.create({});

      expect(stripe.LAST_REQUEST.settings).to.deep.equal({});

      stripe.charges.create({}, {timeout: 10});

      expect(stripe.LAST_REQUEST.settings).to.deep.equal({
        timeout: 10,
      });
      done();
    });
  });
});
