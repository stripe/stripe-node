// @ts-nocheck
/* eslint-disable new-cap */

'use strict';

import {expect} from 'chai';
import {StripeSignatureVerificationError} from '../src/Error.js';
import {ApiVersion} from '../src/apiVersion.js';
import {createApiKeyAuthenticator, detectAIAgent} from '../src/utils.js';
import Stripe = require('../src/stripe.cjs.node.js');
import {NodePlatformFunctions} from '../src/platform/NodePlatformFunctions.js';
import {Stripe as StripeCore} from '../src/stripe.core.js';
import {
  FAKE_API_KEY,
  OverwritingCryptoProvider,
  getRandomString,
  getStripeMockClient,
  getTestServerStripe,
} from './testUtils.js';
import crypto = require('crypto');
import util = require('util');
import {StripeContext} from '../src/StripeContext.js';
import {FetchHttpClient} from '../src/net/FetchHttpClient.js';

const stripe = getStripeMockClient();

const CUSTOMER_DETAILS = {
  description: 'Some customer',
  email: 'jenny.rosen@example.com',
};

describe('Stripe Module', function() {
  describe('config object', () => {
    it('should only accept either an object or a string', () => {
      expect(() => {
        Stripe(FAKE_API_KEY, 123);
      }).to.throw(/Config must either be an object or a string/);

      expect(() => {
        Stripe(FAKE_API_KEY, ['2019-12-12']);
      }).to.throw(/Config must either be an object or a string/);

      expect(() => {
        Stripe(FAKE_API_KEY, '2019-12-12');
      }).to.not.throw();

      expect(() => {
        Stripe(FAKE_API_KEY, {
          apiVersion: 'latest',
        });
      }).to.not.throw();
    });

    it('should only contain allowed properties', () => {
      expect(() => {
        Stripe(FAKE_API_KEY, {
          foo: 'bar',
          apiVersion: 'latest',
        });
      }).to.throw(/Config object may only contain the following:/);

      expect(() => {
        Stripe(FAKE_API_KEY, {
          apiVersion: '2019-12-12',
          maxNetworkRetries: 2,
          httpAgent: 'agent',
          timeout: 123,
          host: 'foo.stripe.com',
          port: 321,
        });
      }).to.not.throw();
    });

    it('API should use the default version when undefined or empty values are passed', () => {
      const cases = [null, undefined, '', {}];

      cases.forEach((item) => {
        expect(() => {
          Stripe(FAKE_API_KEY, item);
        }).to.not.throw();
      });

      cases.forEach((item) => {
        const newStripe = Stripe(FAKE_API_KEY, item);
        expect(newStripe.getApiField('version')).to.equal(ApiVersion);
      });
    });

    it('should enable telemetry if not explicitly set', () => {
      const newStripe = Stripe(FAKE_API_KEY);

      expect(newStripe.getTelemetryEnabled()).to.equal(true);
    });

    it('should enable telemetry if anything but "false" is set', () => {
      const vals = ['foo', null, undefined];
      let newStripe;

      vals.forEach((val) => {
        newStripe = Stripe(FAKE_API_KEY, {
          telemetry: val,
        });

        expect(newStripe.getTelemetryEnabled()).to.equal(true);
      });

      newStripe = Stripe(FAKE_API_KEY, {
        telemetry: false,
      });

      expect(newStripe.getTelemetryEnabled()).to.equal(false);
    });

    it('should disable emitEventBodies by default', () => {
      const newStripe = Stripe(FAKE_API_KEY);
      expect(newStripe.getEmitEventBodiesEnabled()).to.equal(false);
    });

    it('should enable emitEventBodies when set to true', () => {
      const newStripe = Stripe(FAKE_API_KEY, {emitEventBodies: true});
      expect(newStripe.getEmitEventBodiesEnabled()).to.equal(true);
    });
  });

  describe('setApiKey', () => {
    it('uses Bearer auth', async () => {
      const request = {headers: {}};
      await stripe._authenticator(request);
      expect(request.headers).to.deep.equal({
        Authorization: `Bearer ${FAKE_API_KEY}`,
      });
    });

    it('does not expose the API key when inspected', () => {
      const apiKey = 'sk_test_inspected_client_key';
      const newStripe = Stripe(apiKey);

      expect(
        util.inspect(newStripe, {showHidden: true, depth: null})
      ).to.not.contain(apiKey);
      expect(
        util.inspect(newStripe._authenticator, {showHidden: true, depth: null})
      ).to.not.contain(apiKey);
    });

    it('should throw if no api key or authenticator provided', () => {
      expect(() => Stripe(null)).to.throw(
        'Neither apiKey nor config.authenticator provided'
      );
    });
  });

  describe('authenticator', () => {
    it('should throw an error when specifying both key and authenticator', () => {
      expect(() => {
        return Stripe('key', {
          authenticator: createApiKeyAuthenticator('...'),
        });
      }).to.throw("Can't specify both apiKey and authenticator");
    });

    it('can create client using authenticator', () => {
      const authenticator = createApiKeyAuthenticator('...');
      const stripe = Stripe(null, {
        authenticator: authenticator,
      });

      expect(stripe._authenticator).to.equal(authenticator);
    });
  });

  describe('GetClientUserAgent', () => {
    it('Should return a user-agent serialized JSON object', () =>
      expect(
        new Promise((resolve, reject) => {
          stripe.getClientUserAgent((c) => {
            resolve(JSON.parse(c));
          });
        })
      ).to.eventually.have.property('lang', 'node'));

    it('Should return lang_version and platform in the serialized user agent JSON object', async () => {
      // Check that the testing environment actually has a process global.
      expect(process.version).to.not.be.empty;

      const userAgent = await new Promise((resolve, reject) => {
        stripe.getClientUserAgent((c) => {
          resolve(JSON.parse(c));
        });
      });

      expect(userAgent).to.have.property('lang_version', process.version);
      expect(userAgent).to.have.property('runtime', 'node');
      expect(userAgent).to.have.property(
        'runtime_version',
        process.versions.node
      );
      // platform is populated from getPlatformInfo() and URI-encoded
      expect(userAgent).to.have.property('platform');
      expect(decodeURIComponent(userAgent.platform)).to.contain(
        process.platform
      );
    });

    it('Should omit platform when telemetry is disabled', async () => {
      const noTelemetryStripe = Stripe(FAKE_API_KEY, {
        telemetry: false,
      });

      const userAgent = await new Promise((resolve, reject) => {
        noTelemetryStripe.getClientUserAgent((c) => {
          resolve(JSON.parse(c));
        });
      });

      expect(userAgent).to.not.have.property('platform');
    });

    it('Should include whether typescript: true was passed, respecting reinstantiations', () => {
      return new Promise((resolve) => resolve(null))
        .then(() => {
          const newStripe = Stripe(FAKE_API_KEY, {
            typescript: true,
          });
          return expect(
            new Promise((resolve, reject) => {
              newStripe.getClientUserAgent((c) => {
                resolve(JSON.parse(c));
              });
            })
          ).to.eventually.have.property('typescript', 'true');
        })
        .then(() => {
          const newStripe = Stripe(FAKE_API_KEY, {});
          return expect(
            new Promise((resolve, reject) => {
              newStripe.getClientUserAgent((c) => {
                resolve(JSON.parse(c));
              });
            })
          ).to.eventually.have.property('typescript', 'false');
        });
    });
  });

  describe('GetClientUserAgentSeeded', () => {
    it('Should return a user-agent serialized JSON object', () => {
      const userAgent = {lang: 'node'};
      return expect(
        new Promise((resolve, reject) => {
          stripe.getClientUserAgentSeeded(userAgent, (c) => {
            resolve(JSON.parse(c));
          });
        })
      ).to.eventually.have.property('lang', 'node');
    });

    it('Should URI-encode user-agent fields', () => {
      const userAgent = {lang: 'ï'};
      return expect(
        new Promise((resolve, reject) => {
          stripe.getClientUserAgentSeeded(userAgent, (c) => {
            resolve(JSON.parse(c));
          });
        })
      ).to.eventually.have.property('lang', '%C3%AF');
    });

    it('Should URI-encode the HTTP client name', () => {
      const userAgent = {lang: 'ï'};
      return expect(
        new Promise((resolve, reject) => {
          stripe.getClientUserAgentSeeded(userAgent, (c) => {
            resolve(JSON.parse(c));
          });
        })
      ).to.eventually.have.property('httplib', 'node');
    });

    it('Should include telemetry_id field when telemetry is enabled and getTelemetryId returns a value', async () => {
      const orig = (stripe as any)._platformFunctions.getTelemetryId.bind(
        (stripe as any)._platformFunctions
      );
      (stripe as any)._platformFunctions.getTelemetryId = () =>
        'abc123def456abc123def456abc123de';

      const userAgent: Record<string, string> = await new Promise((resolve) => {
        stripe.getClientUserAgentSeeded({lang: 'node'}, (c) => {
          resolve(JSON.parse(c));
        });
      });

      (stripe as any)._platformFunctions.getTelemetryId = orig;
      expect(userAgent).to.have.property(
        'telemetry_id',
        'abc123def456abc123def456abc123de'
      );
    });

    it('Should omit telemetry_id field when getTelemetryId returns null', async () => {
      const orig = (stripe as any)._platformFunctions.getTelemetryId.bind(
        (stripe as any)._platformFunctions
      );
      (stripe as any)._platformFunctions.getTelemetryId = () => null;

      const userAgent: Record<string, string> = await new Promise((resolve) => {
        stripe.getClientUserAgentSeeded({lang: 'node'}, (c) => {
          resolve(JSON.parse(c));
        });
      });

      (stripe as any)._platformFunctions.getTelemetryId = orig;
      expect(userAgent).to.not.have.property('telemetry_id');
    });

    it('Should omit telemetry_id field when telemetry is disabled', async () => {
      const noTelemetryStripe = Stripe(FAKE_API_KEY, {telemetry: false});
      const orig = (noTelemetryStripe as any)._platformFunctions.getTelemetryId.bind(
        (noTelemetryStripe as any)._platformFunctions
      );
      (noTelemetryStripe as any)._platformFunctions.getTelemetryId = () =>
        'abc123def456abc123def456abc123de';

      const userAgent: Record<string, string> = await new Promise((resolve) => {
        noTelemetryStripe.getClientUserAgentSeeded({lang: 'node'}, (c) => {
          resolve(JSON.parse(c));
        });
      });

      (noTelemetryStripe as any)._platformFunctions.getTelemetryId = orig;
      expect(userAgent).to.not.have.property('telemetry_id');
    });
  });

  describe('AI agent detection', () => {
    it('detectAIAgent returns empty string when no agent env var is set', () => {
      expect(detectAIAgent({})).to.equal('');
    });

    it('detectAIAgent detects CLAUDECODE', () => {
      expect(detectAIAgent({CLAUDECODE: '1'})).to.equal('claude_code');
    });

    it('detectAIAgent detects CURSOR_AGENT', () => {
      expect(detectAIAgent({CURSOR_AGENT: '1'})).to.equal('cursor');
    });

    it('detectAIAgent returns first match when multiple agent env vars are set', () => {
      expect(detectAIAgent({CURSOR_AGENT: '1', CLAUDECODE: '1'})).to.equal(
        'claude_code'
      );
    });

    it('includes AI agent in request headers', (done) => {
      const origAIAgent = StripeCore.AI_AGENT;
      const origUserAgent = StripeCore.USER_AGENT;
      StripeCore.AI_AGENT = 'cursor';
      StripeCore.USER_AGENT = {...origUserAgent, ai_agent: 'cursor'};
      let capturedHeaders: any;
      getTestServerStripe(
        {},
        (req, res) => {
          capturedHeaders = req.headers;
          res.writeHeader(200);
          res.write('{}');
          res.end();
        },
        (err, stripeClient, close) => {
          if (err) {
            StripeCore.AI_AGENT = origAIAgent;
            StripeCore.USER_AGENT = origUserAgent;
            return done(err);
          }
          stripeClient.customers
            .create({})
            .then(() => {
              StripeCore.AI_AGENT = origAIAgent;
              StripeCore.USER_AGENT = origUserAgent;
              close();
              expect(capturedHeaders['user-agent']).to.contain(
                'AIAgent/cursor'
              );
              const clientUA = JSON.parse(
                capturedHeaders['x-stripe-client-user-agent']
              );
              expect(clientUA).to.have.property('ai_agent', 'cursor');
              done();
            })
            .catch((err) => {
              StripeCore.AI_AGENT = origAIAgent;
              StripeCore.USER_AGENT = origUserAgent;
              close();
              done(err);
            });
        }
      );
    });
  });

  describe('initialize() populates statics from platform functions', () => {
    const origAIAgent = StripeCore.aiAgent;
    const origAiAgentStatic = StripeCore.AI_AGENT;
    const origUserAgent = StripeCore.USER_AGENT;

    afterEach(() => {
      StripeCore.aiAgent = origAIAgent;
      StripeCore.AI_AGENT = origAiAgentStatic;
      StripeCore.USER_AGENT = origUserAgent;
      StripeCore.initialize(new NodePlatformFunctions());
    });

    it('sets aiAgent and USER_AGENT from platform env', () => {
      const mockPlatform = new NodePlatformFunctions();
      mockPlatform.getEnv = () => ({CLAUDECODE: '1'});
      mockPlatform.getRuntimeVersion = () => '99.0.0';

      StripeCore.initialize(mockPlatform);

      expect(StripeCore.aiAgent).to.equal('claude_code');
      expect(StripeCore.AI_AGENT).to.equal('claude_code');
      expect(StripeCore.USER_AGENT).to.have.property('ai_agent', 'claude_code');
      expect(StripeCore.USER_AGENT).to.have.property('lang_version', '99.0.0');
    });

    it('handles platform with no env or runtime version', () => {
      const {
        PlatformFunctions,
      } = require('../src/platform/PlatformFunctions.js');
      const basePlatform = new PlatformFunctions();

      StripeCore.initialize(basePlatform);

      expect(StripeCore.aiAgent).to.equal('');
      expect(StripeCore.AI_AGENT).to.equal('');
      expect(StripeCore.USER_AGENT).to.not.have.property('ai_agent');
      expect(StripeCore.USER_AGENT).to.not.have.property('lang_version');
    });

    it('sets runtime and runtime_version from platform runtime', () => {
      const mockPlatform = new NodePlatformFunctions();
      mockPlatform.getRuntimeVersion = () => 'v26.3.0';
      mockPlatform.getRuntime = () => ({name: 'bun', version: '1.4.2'});

      StripeCore.initialize(mockPlatform);

      expect(StripeCore.USER_AGENT).to.have.property('lang_version', 'v26.3.0');
      expect(StripeCore.USER_AGENT).to.have.property('runtime', 'bun');
      expect(StripeCore.USER_AGENT).to.have.property(
        'runtime_version',
        '1.4.2'
      );
    });

    it('omits runtime_version when the runtime has no version', () => {
      const mockPlatform = new NodePlatformFunctions();
      mockPlatform.getRuntime = () => ({name: 'workerd', version: null});

      StripeCore.initialize(mockPlatform);

      expect(StripeCore.USER_AGENT).to.have.property('runtime', 'workerd');
      expect(StripeCore.USER_AGENT).to.not.have.property('runtime_version');
    });

    it('omits runtime fields when the platform reports no runtime', () => {
      const mockPlatform = new NodePlatformFunctions();
      mockPlatform.getRuntime = () => null;

      StripeCore.initialize(mockPlatform);

      expect(StripeCore.USER_AGENT).to.not.have.property('runtime');
      expect(StripeCore.USER_AGENT).to.not.have.property('runtime_version');
    });

    it('emits claude-code-hint to stderr when CLAUDECODE is set', () => {
      const mockPlatform = new NodePlatformFunctions();
      mockPlatform.getEnv = () => ({CLAUDECODE: '1'});
      const written: string[] = [];
      mockPlatform.writeStderr = (msg: string) => {
        written.push(msg);
      };

      StripeCore.initialize(mockPlatform);

      expect(written).to.have.length(1);
      expect(written[0]).to.equal(
        '<claude-code-hint v="1" type="plugin" value="stripe@claude-plugins-official" />\n'
      );
    });

    it('emits claude-code-hint to stderr when CLAUDE_CODE_CHILD_SESSION is set', () => {
      const mockPlatform = new NodePlatformFunctions();
      mockPlatform.getEnv = () => ({CLAUDE_CODE_CHILD_SESSION: 'session-id'});
      const written: string[] = [];
      mockPlatform.writeStderr = (msg: string) => {
        written.push(msg);
      };

      StripeCore.initialize(mockPlatform);

      expect(written).to.have.length(1);
      expect(written[0]).to.equal(
        '<claude-code-hint v="1" type="plugin" value="stripe@claude-plugins-official" />\n'
      );
    });

    it('does not emit claude-code-hint when no Claude env vars are set', () => {
      const mockPlatform = new NodePlatformFunctions();
      mockPlatform.getEnv = () => ({});
      const written: string[] = [];
      mockPlatform.writeStderr = (msg: string) => {
        written.push(msg);
      };

      StripeCore.initialize(mockPlatform);

      expect(written).to.have.length(0);
    });
  });

  describe('timeout config', () => {
    const defaultTimeout = 80000;
    it('Should define a default of 80000', () => {
      expect(stripe.getApiField('timeout')).to.equal(defaultTimeout);
    });
    it('Should allow me to set a custom timeout', () => {
      const newStripe = Stripe(FAKE_API_KEY, {
        timeout: 900,
      });
      expect(newStripe.getApiField('timeout')).to.equal(900);
    });
    it('Should allow me to set null, to reset to the default', () => {
      const newStripe = Stripe(FAKE_API_KEY, {
        timeout: null,
      });
      expect(newStripe.getApiField('timeout')).to.equal(defaultTimeout);
    });
  });

  describe('appInfo config', () => {
    describe('when given nothing or an empty object', () => {
      it('should unset stripe._appInfo', () => {
        expect(stripe._appInfo).to.be.undefined;
      });
    });

    describe('when not set', () => {
      it('should return empty string', () => {
        expect(stripe.getAppInfoAsString()).to.equal('');
      });
    });

    describe('when given a non-object variable', () => {
      it('should throw an error', () => {
        expect(() => {
          Stripe(FAKE_API_KEY, {
            appInfo: 'foo',
          });
        }).to.throw(/AppInfo must be an object./);
      });
    });

    describe('when given an object with no `name`', () => {
      it('should throw an error', () => {
        expect(() => {
          Stripe(FAKE_API_KEY, {
            appInfo: {},
          });
        }).to.throw(/AppInfo.name is required/);

        expect(() => {
          Stripe(FAKE_API_KEY, {
            appInfo: {
              version: '1.2.3',
            },
          });
        }).to.throw(/AppInfo.name is required/);

        expect(() => {
          Stripe(FAKE_API_KEY, {
            appInfo: {
              cats: '42',
            },
          });
        }).to.throw(/AppInfo.name is required/);
      });
    });

    describe('when given at least a `name`', () => {
      it('should set name, partner ID, url, and version of stripe._appInfo', () => {
        let newStripe = Stripe(FAKE_API_KEY, {
          appInfo: {
            name: 'MyAwesomeApp',
          },
        });
        expect(newStripe._appInfo).to.eql({
          name: 'MyAwesomeApp',
        });

        newStripe = Stripe(FAKE_API_KEY, {
          appInfo: {
            name: 'MyAwesomeApp',
            version: '1.2.345',
          },
        });
        expect(newStripe._appInfo).to.eql({
          name: 'MyAwesomeApp',
          version: '1.2.345',
        });

        newStripe = Stripe(FAKE_API_KEY, {
          appInfo: {
            name: 'MyAwesomeApp',
            url: 'https://myawesomeapp.info',
          },
        });
        expect(newStripe._appInfo).to.eql({
          name: 'MyAwesomeApp',
          url: 'https://myawesomeapp.info',
        });

        newStripe = Stripe(FAKE_API_KEY, {
          appInfo: {
            name: 'MyAwesomeApp',
            partner_id: 'partner_1234',
          },
        });
        expect(newStripe._appInfo).to.eql({
          name: 'MyAwesomeApp',
          partner_id: 'partner_1234',
        });
      });

      it('should ignore any invalid properties', () => {
        const newStripe = Stripe(FAKE_API_KEY, {
          appInfo: {
            name: 'MyAwesomeApp',
            partner_id: 'partner_1234',
            version: '1.2.345',
            url: 'https://myawesomeapp.info',
            countOfRadishes: 512,
          },
        });
        expect(newStripe._appInfo).to.eql({
          name: 'MyAwesomeApp',
          partner_id: 'partner_1234',
          version: '1.2.345',
          url: 'https://myawesomeapp.info',
        });
      });
    });

    it('should be included in the ClientUserAgent and be added to the UserAgent String', (done) => {
      const appInfo = {
        name: getRandomString(),
        version: '1.2.345',
        url: 'https://myawesomeapp.info',
      };

      const newStripe = Stripe(FAKE_API_KEY, {
        appInfo,
      });

      newStripe.getClientUserAgent((uaString) => {
        expect(JSON.parse(uaString).application).to.eql(appInfo);

        expect(newStripe.getAppInfoAsString()).to.eql(
          `${appInfo.name}/${appInfo.version} (${appInfo.url})`
        );

        done();
      });
    });
  });

  describe('lastResponse', () => {
    it('Will expose the response headers', async () => {
      const customer = await stripe.customers.create(CUSTOMER_DETAILS);
      const headers = customer.lastResponse.headers;
      expect(headers).to.contain.keys('request-id');
      expect(customer.headers).to.be.undefined;
    });

    it('Will have request id and status code', async () => {
      const customer = await stripe.customers.create(CUSTOMER_DETAILS);
      expect(customer.lastResponse.requestId).to.match(/^req_/);
      expect(customer.lastResponse.statusCode).to.equal(200);
    });

    it('Will have the idempotency key', async () => {
      // @ts-ignore - "Property 'randomBytes' does not exist on type 'Crypto'""
      const key = crypto.randomBytes(16).toString('hex');
      const customer = await stripe.customers.create(CUSTOMER_DETAILS, {
        idempotencyKey: key,
      });
      expect(customer.lastResponse.idempotencyKey).to.equal(key);
    });
  });

  describe('errors', () => {
    it('Exports errors as types', () => {
      expect(
        new Stripe.errors.StripeInvalidRequestError({
          message: 'error',
        }).type
      ).to.equal('StripeInvalidRequestError');
    });
  });

  describe('stripeAccount', () => {
    describe('when passed in via the config object', () => {
      let headers;
      let stripeClient;
      let closeServer;
      beforeEach((callback) => {
        getTestServerStripe(
          {
            stripeAccount: 'my_stripe_account',
          },
          (req, res) => {
            headers = req.headers;
            res.writeHeader(200);
            res.write('{}');
            res.end();
          },
          (err, client, close) => {
            if (err) {
              return callback(err);
            }
            stripeClient = client;
            closeServer = close;
            return callback();
          }
        );
      });
      afterEach(() => closeServer());
      it('is respected', async () => {
        await stripeClient.customers.create({});
        closeServer();
        expect(headers['stripe-account']).to.equal('my_stripe_account');
      });
      it('can still be overridden per-request', async () => {
        await stripeClient.customers.create(
          {},
          {stripeAccount: 'my_other_stripe_account'}
        );
        closeServer();
        expect(headers['stripe-account']).to.equal('my_other_stripe_account');
      });
    });
    describe('gets removed', () => {
      let headers;
      let stripeClient;
      let closeServer;
      beforeEach((callback) => {
        getTestServerStripe(
          {},
          (req, res) => {
            headers = req.headers;
            res.writeHeader(200);
            res.write('{}');
            res.end();
          },
          (err, client, close) => {
            if (err) {
              return callback(err);
            }
            stripeClient = client;
            closeServer = close;
            return callback();
          }
        );
      });
      afterEach(() => closeServer());

      it('if explicitly undefined', async () => {
        await stripeClient.customers.create({}, {stripeAccount: undefined});
        closeServer();
        expect(Object.keys(headers)).not.to.include('stripe-account');
      });

      it('if explicitly null', async () => {
        await stripeClient.customers.create({}, {stripeAccount: null});
        closeServer();
        expect(Object.keys(headers)).not.to.include('stripe-account');
      });
    });
  });

  describe('context', () => {
    describe('when passed in via the config object', () => {
      let headers;
      let stripeClient: Stripe;
      let closeServer;
      beforeEach((callback) => {
        getTestServerStripe(
          {
            stripeContext: 'ctx_123',
          },
          (req, res) => {
            headers = req.headers;
            res.writeHeader(200);
            res.write('{}');
            res.end();
          },
          (err, client, close) => {
            if (err) {
              return callback(err);
            }
            stripeClient = client;
            closeServer = close;
            return callback();
          }
        );
      });
      afterEach(() => closeServer());
      it('is sent on v1 call', async () => {
        await stripeClient.customers.create({});
        closeServer();
        expect(headers['stripe-context']).to.equal('ctx_123');
      });
      it('is respected', async () => {
        await stripeClient.v2.billing.meterEventSession.create({});
        closeServer();
        expect(headers['stripe-context']).to.equal('ctx_123');
      });
      it('can still be overridden per-request', async () => {
        await stripeClient.v2.billing.meterEventSession.create(
          {},
          {stripeContext: 'ctx_456'}
        );
        closeServer();
        expect(headers['stripe-context']).to.equal('ctx_456');
      });
    });
  });

  describe('setMaxNetworkRetries', () => {
    describe('when given an empty or non-number variable', () => {
      it('should error', () => {
        expect(() => {
          stripe._setApiNumberField('maxNetworkRetries', 'foo');
        }).to.throw(/maxNetworkRetries must be an integer/);

        expect(() => {
          stripe._setApiNumberField('maxNetworkRetries');
        }).to.throw(/maxNetworkRetries must be an integer/);
      });
    });

    describe('when passed in via the config object', () => {
      it('should default to 2 if a non-integer is passed', () => {
        const newStripe = Stripe(FAKE_API_KEY, {
          maxNetworkRetries: 'foo',
        });

        expect(newStripe.getMaxNetworkRetries()).to.equal(2);

        expect(() => {
          Stripe(FAKE_API_KEY, {
            maxNetworkRetries: 2,
          });
        }).to.not.throw();
      });

      it('should correctly set the amount of network retries', () => {
        const newStripe = Stripe(FAKE_API_KEY, {
          maxNetworkRetries: 5,
        });

        expect(newStripe.getMaxNetworkRetries()).to.equal(5);
      });
    });

    describe('when not set', () => {
      it('should use the default', () => {
        const newStripe = Stripe(FAKE_API_KEY);

        expect(newStripe.getMaxNetworkRetries()).to.equal(2);
      });
    });
  });

  describe('VERSION', () => {
    it('should return the current package version', () => {
      const newStripe = Stripe(FAKE_API_KEY);

      expect(newStripe.VERSION).to.equal(Stripe.PACKAGE_VERSION);
    });
  });

  describe('parseEventNotification', () => {
    const secret = 'whsec_test_secret';

    it('can parse event from JSON payload', () => {
      const jsonPayload = {
        object: 'v2.core.event',
        type: 'account.created',
        data: 'hello',
        related_object: {id: '123', url: 'hello_again'},
      };
      const payload = JSON.stringify(jsonPayload);
      const header = stripe.webhooks.generateTestHeaderString({
        payload,
        secret,
      });
      const event = stripe.parseEventNotification(payload, header, secret);

      expect(event.object).to.equal('v2.core.event');
      expect(event.type).to.equal(jsonPayload.type);
      expect(event.data).to.equal(jsonPayload.data);
      expect(event.related_object.id).to.equal(jsonPayload.related_object.id);
      expect(event.context).to.be.undefined;
    });

    it('throws an error for invalid signatures', () => {
      const payload = JSON.stringify({event_type: 'account.created'});

      expect(() => {
        stripe.parseEventNotification(payload, 'bad sigheader', secret);
      }).to.throw(StripeSignatureVerificationError);
    });

    describe('tolerance', () => {
      const payload = JSON.stringify({
        object: 'v2.core.event',
        type: 'account.created',
        data: 'hello',
        related_object: {id: '123', url: 'hello_again'},
      });
      const oldHeader = (): string =>
        stripe.webhooks.generateTestHeaderString({
          payload,
          secret,
          timestamp: Math.floor(Date.now() / 1000) - 1000,
        });

      it('rejects a timestamp older than the default tolerance when tolerance is omitted', () => {
        expect(() => {
          stripe.parseEventNotification(payload, oldHeader(), secret);
        }).to.throw(StripeSignatureVerificationError);
      });

      it('rejects a timestamp older than the default tolerance when tolerance is undefined', () => {
        expect(() => {
          stripe.parseEventNotification(
            payload,
            oldHeader(),
            secret,
            undefined
          );
        }).to.throw(StripeSignatureVerificationError);
      });

      it('skips the timestamp check when tolerance is 0', () => {
        const event = stripe.parseEventNotification(
          payload,
          oldHeader(),
          secret,
          0
        );

        expect(event.type).to.equal('account.created');
      });
    });

    it('returns the verified event if the payload buffer changes during verification', () => {
      const signed = JSON.stringify({
        id: 'evt_signed',
        object: 'v2.core.event',
      });
      const unsigned = JSON.stringify({
        id: 'evt_unsign',
        object: 'v2.core.event',
      });
      const header = stripe.webhooks.generateTestHeaderString({
        payload: signed,
        secret,
      });
      const payload = Buffer.from(signed);

      const event = stripe.parseEventNotification(
        payload,
        header,
        secret,
        undefined,
        new OverwritingCryptoProvider(payload, unsigned)
      );

      expect(payload.toString()).to.equal(unsigned);
      expect(event.id).to.equal('evt_signed');
      expect(() => {
        stripe.parseEventNotification(Buffer.from(unsigned), header, secret);
      }).to.throw(StripeSignatureVerificationError);
    });

    it('throws an error when a v1 webhook payload is passed', () => {
      const jsonPayload = {
        id: 'evt_test_webhook',
        object: 'event',
      };
      const payload = JSON.stringify(jsonPayload);
      const header = stripe.webhooks.generateTestHeaderString({
        payload,
        secret,
      });

      try {
        stripe.parseEventNotification(payload, header, secret);
        expect.fail('Expected an error to be thrown');
      } catch (e) {
        expect(e).to.be.instanceOf(Error);
        expect(e.message).to.contain('constructEvent');
      }
    });

    it('should parse webhook with a functioning fetchEvent method', (done) => {
      const jsonPayload = {
        id: 'evt_123',
        type: 'account.created',
      };
      const jsonWithData = {
        ...jsonPayload,
        data: 'hello',
      };
      let telemetryHeader;
      let shouldStayOpen = true;
      return getTestServerStripe(
        {},
        (req, res) => {
          telemetryHeader = req.headers['x-stripe-client-telemetry'];
          res.setHeader('Request-Id', `req_1`);
          if (
            req.url === '/v2/core/events/evt_123' &&
            req.headers['stripe-context'] == null &&
            req.headers['stripe-request-trigger'] === 'event=evt_123'
          ) {
            res.write(JSON.stringify(jsonWithData));
          } else {
            res.writeHead(404);
            res.write(
              JSON.stringify({
                error: 'not found; something about test setup is wrong',
              })
            );
          }
          res.end();
          const ret = {shouldStayOpen};
          shouldStayOpen = false;
          return ret;
        },
        async (err, stripe, closeServer) => {
          if (err) return done(err);
          try {
            const payload = JSON.stringify(jsonPayload);
            const header = stripe.webhooks.generateTestHeaderString({
              payload,
              secret,
            });

            const event = stripe.parseEventNotification(
              payload,
              header,
              secret
            );

            expect(event.fetchEvent).to.be.a('function');
            // this is always present, but hidden in the types if there's no object
            // not easy to add conditionally because we don't know at runtime if we have a type for the event or not
            expect(event.fetchRelatedObject).to.be.a('function');
            expect(await event.fetchRelatedObject()).to.be.null;
            const pulled = await event.fetchEvent();
            expect(pulled.data).to.equal(jsonWithData.data);
            // Have to call another requests for metrics to be sent.
            await event.fetchEvent();
            expect(telemetryHeader).to.exist;
            expect(
              JSON.parse(telemetryHeader).last_request_metrics.usage
            ).to.deep.equal(['fetch_event', 'sdk_namespace:not_applicable']);

            closeServer();
            done();
          } catch (err) {
            return done(err);
          }
        }
      );
    });

    it('should use the context property when pulling, if available', (done) => {
      const jsonPayload = {
        id: 'evt_123',
        context: 'acct_123',
        type: 'account.created',
      };
      const jsonWithData = {
        ...jsonPayload,
        data: 'hello',
      };
      return getTestServerStripe(
        {},
        (req, res) => {
          if (
            req.url === '/v2/core/events/evt_123' &&
            req.headers['stripe-context'] === 'acct_123' &&
            req.headers['stripe-request-trigger'] === 'event=evt_123'
          ) {
            res.write(JSON.stringify(jsonWithData));
          } else {
            res.writeHead(404);
            res.write(
              JSON.stringify({
                error: 'not found; something about test setup is wrong',
              })
            );
          }
          res.end();
        },
        async (err, stripe, closeServer) => {
          if (err) return done(err);
          try {
            const payload = JSON.stringify(jsonPayload);
            const header = stripe.webhooks.generateTestHeaderString({
              payload,
              secret,
            });

            const event = stripe.parseEventNotification(
              payload,
              header,
              secret
            );

            expect(event.context).to.be.instanceOf(StripeContext);
            expect(event.context.toString()).to.equal('acct_123');
            expect(event.fetchEvent).to.be.a('function');
            expect(event.fetch_related_object).not.to.be.a('function');
            const pulled = await event.fetchEvent();
            expect(pulled.data).to.equal(jsonWithData.data);

            closeServer();
            done();
          } catch (err) {
            console.log(err);
            return done(err);
          }
        }
      );
    });

    it('should drop the client default stripeAccount when fetching the event, even if contexts differ', (done) => {
      return getTestServerStripe(
        {stripeAccount: 'acct_default'},
        (req, res) => {
          if (
            req.url === '/v2/core/events/evt_123' &&
            req.headers['stripe-context'] === 'acct_event' &&
            req.headers['stripe-account'] == null
          ) {
            res.write(JSON.stringify({id: 'evt_123', data: 'hello'}));
          } else {
            res.writeHead(404);
            res.write(JSON.stringify({error: 'not found'}));
          }
          res.end();
        },
        async (err, stripe, closeServer) => {
          if (err) return done(err);
          const jsonPayload = {
            id: 'evt_123',
            type: 'account.created',
            context: 'acct_event',
          };

          try {
            const payload = JSON.stringify(jsonPayload);
            const header = stripe.webhooks.generateTestHeaderString({
              payload,
              secret,
            });

            const event = stripe.parseEventNotification(
              payload,
              header,
              secret
            );

            const pulled = await event.fetchEvent();
            expect(pulled.data).to.equal('hello');

            closeServer();
            done();
          } catch (err) {
            return done(err);
          }
        }
      );
    });

    it('should not inherit the client default stripeContext for a platform-owned event', (done) => {
      return getTestServerStripe(
        {stripeContext: 'ctx_default'},
        (req, res) => {
          if (
            req.url === '/v2/core/events/evt_123' &&
            req.headers['stripe-context'] == null
          ) {
            res.write(JSON.stringify({id: 'evt_123', data: 'hello'}));
          } else {
            res.writeHead(404);
            res.write(JSON.stringify({error: 'not found'}));
          }
          res.end();
        },
        async (err, stripe, closeServer) => {
          if (err) return done(err);
          const jsonPayload = {
            id: 'evt_123',
            type: 'account.created',
          };

          try {
            const payload = JSON.stringify(jsonPayload);
            const header = stripe.webhooks.generateTestHeaderString({
              payload,
              secret,
            });

            const event = stripe.parseEventNotification(
              payload,
              header,
              secret
            );
            expect(event.context).to.be.undefined;

            const pulled = await event.fetchEvent();
            expect(pulled.data).to.equal('hello');

            closeServer();
            done();
          } catch (err) {
            return done(err);
          }
        }
      );
    });

    it('should parse webhook with a functioning fetchRelatedObject method', (done) => {
      let telemetryHeader;
      let shouldStayOpen = true;
      getTestServerStripe(
        {},
        (req, res) => {
          telemetryHeader = req.headers['x-stripe-client-telemetry'];
          res.setHeader('Request-Id', `req_1`);
          if (
            req.url === '/api/whatever/obj_123' &&
            req.headers['stripe-context'] == null &&
            req.headers['stripe-request-trigger'] === 'event=evt_123'
          ) {
            res.write(JSON.stringify({id: 'obj_123', data: 'some data'}));
          } else {
            res.writeHead(404);
            res.write(
              JSON.stringify({
                error: 'not found; something about test setup is wrong',
              })
            );
          }
          res.end();
          const ret = {shouldStayOpen};
          shouldStayOpen = false;
          return ret;
        },
        async (err, stripe, closeServer) => {
          if (err) return done(err);
          const jsonPayload = {
            id: 'evt_123',
            type: 'account.created',
            related_object: {
              id: '123',
              url: `/api/whatever/obj_123`,
            },
          };

          try {
            const payload = JSON.stringify(jsonPayload);
            const header = stripe.webhooks.generateTestHeaderString({
              payload,
              secret,
            });

            const event = stripe.parseEventNotification(
              payload,
              header,
              secret
            );

            expect(event.fetchRelatedObject).to.be.a('function');
            const relatedObj = await event.fetchRelatedObject();
            expect(relatedObj.id).to.equal('obj_123');
            expect(relatedObj.data).to.equal('some data');

            await event.fetchRelatedObject();
            expect(
              JSON.parse(telemetryHeader).last_request_metrics.usage
            ).to.deep.equal([
              'fetch_related_object',
              'sdk_namespace:not_applicable',
            ]);

            closeServer();
            done();
          } catch (err) {
            return done(err);
          }
        }
      );
    });

    it('should use the context property when fetching relatedObject, if available', (done) => {
      getTestServerStripe(
        {},
        (req, res) => {
          if (
            req.url === '/api/whatever/obj_123' &&
            req.headers['stripe-context'] === 'acct_123' &&
            req.headers['stripe-request-trigger'] === 'event=evt_123'
          ) {
            res.write(JSON.stringify({id: 'obj_123', data: 'some data'}));
          } else {
            res.writeHead(404);
            res.write(JSON.stringify({error: 'not found'}));
          }
          res.end();
        },
        async (err, stripe, closeServer) => {
          if (err) return done(err);
          const jsonPayload = {
            id: 'evt_123',
            type: 'account.created',
            context: 'acct_123',
            related_object: {
              id: '123',
              url: `/api/whatever/obj_123`,
            },
          };

          try {
            const payload = JSON.stringify(jsonPayload);
            const header = stripe.webhooks.generateTestHeaderString({
              payload,
              secret,
            });

            const event = stripe.parseEventNotification(
              payload,
              header,
              secret
            );

            expect(event.fetchRelatedObject).to.be.a('function');
            const relatedObj = await event.fetchRelatedObject();

            expect(relatedObj.id).to.equal('obj_123');
            expect(relatedObj.data).to.equal('some data');

            closeServer();
            done();
          } catch (err) {
            return done(err);
          }
        }
      );
    });

    it('should drop the client default stripeAccount when fetching the related object, even if contexts differ', (done) => {
      getTestServerStripe(
        {stripeAccount: 'acct_default'},
        (req, res) => {
          if (
            req.url === '/api/whatever/obj_123' &&
            req.headers['stripe-context'] === 'acct_event' &&
            req.headers['stripe-account'] == null
          ) {
            res.write(JSON.stringify({id: 'obj_123', data: 'some data'}));
          } else {
            res.writeHead(404);
            res.write(JSON.stringify({error: 'not found'}));
          }
          res.end();
        },
        async (err, stripe, closeServer) => {
          if (err) return done(err);
          const jsonPayload = {
            id: 'evt_123',
            type: 'account.created',
            context: 'acct_event',
            related_object: {
              id: '123',
              url: `/api/whatever/obj_123`,
            },
          };

          try {
            const payload = JSON.stringify(jsonPayload);
            const header = stripe.webhooks.generateTestHeaderString({
              payload,
              secret,
            });

            const event = stripe.parseEventNotification(
              payload,
              header,
              secret
            );

            const relatedObj = await event.fetchRelatedObject();
            expect(relatedObj.data).to.equal('some data');

            closeServer();
            done();
          } catch (err) {
            return done(err);
          }
        }
      );
    });

    it('should not inherit the client default stripeContext when fetching the related object of a platform-owned event', (done) => {
      getTestServerStripe(
        {stripeContext: 'ctx_default'},
        (req, res) => {
          if (
            req.url === '/api/whatever/obj_123' &&
            req.headers['stripe-context'] == null
          ) {
            res.write(JSON.stringify({id: 'obj_123', data: 'some data'}));
          } else {
            res.writeHead(404);
            res.write(JSON.stringify({error: 'not found'}));
          }
          res.end();
        },
        async (err, stripe, closeServer) => {
          if (err) return done(err);
          const jsonPayload = {
            id: 'evt_123',
            type: 'account.created',
            related_object: {
              id: '123',
              url: `/api/whatever/obj_123`,
            },
          };

          try {
            const payload = JSON.stringify(jsonPayload);
            const header = stripe.webhooks.generateTestHeaderString({
              payload,
              secret,
            });

            const event = stripe.parseEventNotification(
              payload,
              header,
              secret
            );
            expect(event.context).to.be.undefined;

            const relatedObj = await event.fetchRelatedObject();
            expect(relatedObj.data).to.equal('some data');

            closeServer();
            done();
          } catch (err) {
            return done(err);
          }
        }
      );
    });
  });

  describe('v2.core.events.retrieve (polling path)', () => {
    it('should drop the client default stripeAccount when fetching the related object, even if contexts differ', (done) => {
      getTestServerStripe(
        {stripeAccount: 'acct_default'},
        (req, res) => {
          if (
            req.url === '/v2/core/events/evt_123' &&
            req.headers['stripe-account'] === 'acct_default'
          ) {
            res.write(
              JSON.stringify({
                id: 'evt_123',
                object: 'v2.core.event',
                type: 'account.created',
                context: 'acct_event',
                related_object: {
                  id: '123',
                  url: '/api/whatever/obj_123',
                },
              })
            );
            res.end();
            return {shouldStayOpen: true};
          } else if (
            req.url === '/api/whatever/obj_123' &&
            req.headers['stripe-context'] === 'acct_event' &&
            req.headers['stripe-account'] == null
          ) {
            res.write(JSON.stringify({id: 'obj_123', data: 'some data'}));
          } else {
            res.writeHead(404);
            res.write(JSON.stringify({error: 'not found'}));
          }
          res.end();
        },
        async (err, stripe, closeServer) => {
          if (err) return done(err);

          try {
            const event = await stripe.v2.core.events.retrieve('evt_123');
            const relatedObj = await event.fetchRelatedObject();
            expect(relatedObj.data).to.equal('some data');

            closeServer();
            done();
          } catch (err) {
            return done(err);
          }
        }
      );
    });

    it('should not inherit the client default stripeContext when fetching the related object of a platform-owned event', (done) => {
      getTestServerStripe(
        {stripeContext: 'ctx_default'},
        (req, res) => {
          if (
            req.url === '/v2/core/events/evt_123' &&
            req.headers['stripe-context'] === 'ctx_default'
          ) {
            res.write(
              JSON.stringify({
                id: 'evt_123',
                object: 'v2.core.event',
                type: 'account.created',
                related_object: {
                  id: '123',
                  url: '/api/whatever/obj_123',
                },
              })
            );
            res.end();
            return {shouldStayOpen: true};
          } else if (
            req.url === '/api/whatever/obj_123' &&
            req.headers['stripe-context'] == null
          ) {
            res.write(JSON.stringify({id: 'obj_123', data: 'some data'}));
          } else {
            res.writeHead(404);
            res.write(JSON.stringify({error: 'not found'}));
          }
          res.end();
        },
        async (err, stripe, closeServer) => {
          if (err) return done(err);

          try {
            const event = await stripe.v2.core.events.retrieve('evt_123');
            expect(event.context).to.be.undefined;

            const relatedObj = await event.fetchRelatedObject();
            expect(relatedObj.data).to.equal('some data');

            closeServer();
            done();
          } catch (err) {
            return done(err);
          }
        }
      );
    });
  });

  describe('parseEventNotificationAsync', () => {
    const secret = 'whsec_test_secret';

    it('can parse event from JSON payload', async () => {
      const jsonPayload = {
        type: 'account.created',
        data: 'hello',
        related_object: {id: '123', url: 'hello_again'},
      };
      const payload = JSON.stringify(jsonPayload);
      const header = await stripe.webhooks.generateTestHeaderStringAsync({
        payload,
        secret,
      });
      const event = await stripe.parseEventNotificationAsync(
        payload,
        header,
        secret
      );

      expect(event.type).to.equal(jsonPayload.type);
      expect(event.data).to.equal(jsonPayload.data);
      expect(event.related_object.id).to.equal(jsonPayload.related_object.id);
      expect(event.context).to.be.undefined;
    });

    it('throws an error for invalid signatures', async () => {
      const payload = JSON.stringify({event_type: 'account.created'});

      try {
        await stripe.parseEventNotificationAsync(
          payload,
          'bad sigheader',
          secret
        );
        expect.fail('Expected an error to be thrown');
      } catch (e) {
        expect(e).to.be.instanceOf(StripeSignatureVerificationError);
      }
    });

    describe('tolerance', () => {
      const payload = JSON.stringify({
        object: 'v2.core.event',
        type: 'account.created',
        data: 'hello',
        related_object: {id: '123', url: 'hello_again'},
      });
      const oldHeader = (): Promise<string> =>
        stripe.webhooks.generateTestHeaderStringAsync({
          payload,
          secret,
          timestamp: Math.floor(Date.now() / 1000) - 1000,
        });

      it('rejects a timestamp older than the default tolerance when tolerance is omitted', async () => {
        const header = await oldHeader();

        try {
          await stripe.parseEventNotificationAsync(payload, header, secret);
          expect.fail('Expected an error to be thrown');
        } catch (e) {
          expect(e).to.be.instanceOf(StripeSignatureVerificationError);
        }
      });

      it('rejects a timestamp older than the default tolerance when tolerance is undefined', async () => {
        const header = await oldHeader();

        try {
          await stripe.parseEventNotificationAsync(
            payload,
            header,
            secret,
            undefined
          );
          expect.fail('Expected an error to be thrown');
        } catch (e) {
          expect(e).to.be.instanceOf(StripeSignatureVerificationError);
        }
      });

      it('skips the timestamp check when tolerance is 0', async () => {
        const header = await oldHeader();
        const event = await stripe.parseEventNotificationAsync(
          payload,
          header,
          secret,
          0
        );

        expect(event.type).to.equal('account.created');
      });
    });

    describe('when the payload buffer changes', () => {
      const signed = JSON.stringify({
        id: 'evt_signed',
        object: 'v2.core.event',
      });
      const unsigned = JSON.stringify({
        id: 'evt_unsign',
        object: 'v2.core.event',
      });
      let header;

      beforeEach(async () => {
        header = await stripe.webhooks.generateTestHeaderStringAsync({
          payload: signed,
          secret,
        });
      });

      it('returns the verified event if it changes during verification', async () => {
        const payload = Buffer.from(signed);

        const event = await stripe.parseEventNotificationAsync(
          payload,
          header,
          secret,
          undefined,
          new OverwritingCryptoProvider(payload, unsigned)
        );

        expect(payload.toString()).to.equal(unsigned);
        expect(event.id).to.equal('evt_signed');
      });

      it('returns the verified event if it changes after the call', async () => {
        const payload = Buffer.from(signed);

        const eventPromise = stripe.parseEventNotificationAsync(
          payload,
          header,
          secret
        );
        payload.write(unsigned);
        const event = await eventPromise;

        expect(event.id).to.equal('evt_signed');
      });

      it('rejects the replacement payload when it is passed directly', async () => {
        try {
          await stripe.parseEventNotificationAsync(
            Buffer.from(unsigned),
            header,
            secret
          );
          expect.fail('Expected an error to be thrown');
        } catch (e) {
          expect(e).to.be.instanceOf(StripeSignatureVerificationError);
        }
      });
    });

    it('throws an error when a v1 webhook payload is passed', async () => {
      const jsonPayload = {
        id: 'evt_test_webhook',
        object: 'event',
      };
      const payload = JSON.stringify(jsonPayload);
      const header = await stripe.webhooks.generateTestHeaderStringAsync({
        payload,
        secret,
      });

      try {
        await stripe.parseEventNotificationAsync(payload, header, secret);
        expect.fail('Expected an error to be thrown');
      } catch (e) {
        expect(e).to.be.instanceOf(Error);
        expect(e.message).to.contain('constructEvent');
      }
    });

    it('should parse webhook with a functioning fetchEvent method', (done) => {
      const jsonPayload = {
        id: 'evt_123',
        type: 'account.created',
      };
      const jsonWithData = {
        ...jsonPayload,
        data: 'hello',
      };
      let telemetryHeader;
      let shouldStayOpen = true;
      return getTestServerStripe(
        {},
        (req, res) => {
          telemetryHeader = req.headers['x-stripe-client-telemetry'];
          res.setHeader('Request-Id', `req_1`);
          if (
            req.url === '/v2/core/events/evt_123' &&
            req.headers['stripe-context'] == null &&
            req.headers['stripe-request-trigger'] === 'event=evt_123'
          ) {
            res.write(JSON.stringify(jsonWithData));
          } else {
            res.writeHead(404);
            res.write(
              JSON.stringify({
                error: 'not found; something about test setup is wrong',
              })
            );
          }
          res.end();
          const ret = {shouldStayOpen};
          shouldStayOpen = false;
          return ret;
        },
        async (err, stripe, closeServer) => {
          if (err) return done(err);
          try {
            const payload = JSON.stringify(jsonPayload);
            const header = await stripe.webhooks.generateTestHeaderStringAsync({
              payload,
              secret,
            });

            const event = await stripe.parseEventNotificationAsync(
              payload,
              header,
              secret
            );

            expect(event.fetchEvent).to.be.a('function');
            expect(event.fetchRelatedObject).to.be.a('function');
            expect(await event.fetchRelatedObject()).to.be.null;
            const pulled = await event.fetchEvent();
            expect(pulled.data).to.equal(jsonWithData.data);
            await event.fetchEvent();
            expect(telemetryHeader).to.exist;
            expect(
              JSON.parse(telemetryHeader).last_request_metrics.usage
            ).to.deep.equal(['fetch_event', 'sdk_namespace:not_applicable']);

            closeServer();
            done();
          } catch (err) {
            return done(err);
          }
        }
      );
    });

    it('should use the context property when pulling, if available', (done) => {
      const jsonPayload = {
        id: 'evt_123',
        context: 'acct_123',
        type: 'account.created',
      };
      const jsonWithData = {
        ...jsonPayload,
        data: 'hello',
      };
      return getTestServerStripe(
        {},
        (req, res) => {
          if (
            req.url === '/v2/core/events/evt_123' &&
            req.headers['stripe-context'] === 'acct_123' &&
            req.headers['stripe-request-trigger'] === 'event=evt_123'
          ) {
            res.write(JSON.stringify(jsonWithData));
          } else {
            res.writeHead(404);
            res.write(
              JSON.stringify({
                error: 'not found; something about test setup is wrong',
              })
            );
          }
          res.end();
        },
        async (err, stripe, closeServer) => {
          if (err) return done(err);
          try {
            const payload = JSON.stringify(jsonPayload);
            const header = await stripe.webhooks.generateTestHeaderStringAsync({
              payload,
              secret,
            });

            const event = await stripe.parseEventNotificationAsync(
              payload,
              header,
              secret
            );

            expect(event.context).to.be.instanceOf(StripeContext);
            expect(event.context.toString()).to.equal('acct_123');
            expect(event.fetchEvent).to.be.a('function');
            expect(event.fetch_related_object).not.to.be.a('function');
            const pulled = await event.fetchEvent();
            expect(pulled.data).to.equal(jsonWithData.data);

            closeServer();
            done();
          } catch (err) {
            console.log(err);
            return done(err);
          }
        }
      );
    });

    it('should drop the client default stripeAccount when fetching the event, even if contexts differ', (done) => {
      return getTestServerStripe(
        {stripeAccount: 'acct_default'},
        (req, res) => {
          if (
            req.url === '/v2/core/events/evt_123' &&
            req.headers['stripe-context'] === 'acct_event' &&
            req.headers['stripe-account'] == null
          ) {
            res.write(JSON.stringify({id: 'evt_123', data: 'hello'}));
          } else {
            res.writeHead(404);
            res.write(JSON.stringify({error: 'not found'}));
          }
          res.end();
        },
        async (err, stripe, closeServer) => {
          if (err) return done(err);
          const jsonPayload = {
            id: 'evt_123',
            type: 'account.created',
            context: 'acct_event',
          };

          try {
            const payload = JSON.stringify(jsonPayload);
            const header = await stripe.webhooks.generateTestHeaderStringAsync({
              payload,
              secret,
            });

            const event = await stripe.parseEventNotificationAsync(
              payload,
              header,
              secret
            );

            const pulled = await event.fetchEvent();
            expect(pulled.data).to.equal('hello');

            closeServer();
            done();
          } catch (err) {
            return done(err);
          }
        }
      );
    });

    it('should not inherit the client default stripeContext for a platform-owned event', (done) => {
      return getTestServerStripe(
        {stripeContext: 'ctx_default'},
        (req, res) => {
          if (
            req.url === '/v2/core/events/evt_123' &&
            req.headers['stripe-context'] == null
          ) {
            res.write(JSON.stringify({id: 'evt_123', data: 'hello'}));
          } else {
            res.writeHead(404);
            res.write(JSON.stringify({error: 'not found'}));
          }
          res.end();
        },
        async (err, stripe, closeServer) => {
          if (err) return done(err);
          const jsonPayload = {
            id: 'evt_123',
            type: 'account.created',
          };

          try {
            const payload = JSON.stringify(jsonPayload);
            const header = await stripe.webhooks.generateTestHeaderStringAsync({
              payload,
              secret,
            });

            const event = await stripe.parseEventNotificationAsync(
              payload,
              header,
              secret
            );
            expect(event.context).to.be.undefined;

            const pulled = await event.fetchEvent();
            expect(pulled.data).to.equal('hello');

            closeServer();
            done();
          } catch (err) {
            return done(err);
          }
        }
      );
    });

    it('should parse webhook with a functioning fetchRelatedObject method', (done) => {
      let telemetryHeader;
      let shouldStayOpen = true;
      getTestServerStripe(
        {},
        (req, res) => {
          telemetryHeader = req.headers['x-stripe-client-telemetry'];
          res.setHeader('Request-Id', `req_1`);
          if (
            req.url === '/api/whatever/obj_123' &&
            req.headers['stripe-context'] == null &&
            req.headers['stripe-request-trigger'] === 'event=evt_123'
          ) {
            res.write(JSON.stringify({id: 'obj_123', data: 'some data'}));
          } else {
            res.writeHead(404);
            res.write(
              JSON.stringify({
                error: 'not found; something about test setup is wrong',
              })
            );
          }
          res.end();
          const ret = {shouldStayOpen};
          shouldStayOpen = false;
          return ret;
        },
        async (err, stripe, closeServer) => {
          if (err) return done(err);
          const jsonPayload = {
            id: 'evt_123',
            type: 'account.created',
            related_object: {
              id: '123',
              url: `/api/whatever/obj_123`,
            },
          };

          try {
            const payload = JSON.stringify(jsonPayload);
            const header = await stripe.webhooks.generateTestHeaderStringAsync({
              payload,
              secret,
            });

            const event = await stripe.parseEventNotificationAsync(
              payload,
              header,
              secret
            );

            expect(event.fetchRelatedObject).to.be.a('function');
            const relatedObj = await event.fetchRelatedObject();
            expect(relatedObj.id).to.equal('obj_123');
            expect(relatedObj.data).to.equal('some data');

            await event.fetchRelatedObject();
            expect(
              JSON.parse(telemetryHeader).last_request_metrics.usage
            ).to.deep.equal([
              'fetch_related_object',
              'sdk_namespace:not_applicable',
            ]);

            closeServer();
            done();
          } catch (err) {
            return done(err);
          }
        }
      );
    });

    it('should use the context property when fetching relatedObject, if available', (done) => {
      getTestServerStripe(
        {},
        (req, res) => {
          if (
            req.url === '/api/whatever/obj_123' &&
            req.headers['stripe-context'] === 'acct_123' &&
            req.headers['stripe-request-trigger'] === 'event=evt_123'
          ) {
            res.write(JSON.stringify({id: 'obj_123', data: 'some data'}));
          } else {
            res.writeHead(404);
            res.write(JSON.stringify({error: 'not found'}));
          }
          res.end();
        },
        async (err, stripe, closeServer) => {
          if (err) return done(err);
          const jsonPayload = {
            id: 'evt_123',
            type: 'account.created',
            context: 'acct_123',
            related_object: {
              id: '123',
              url: `/api/whatever/obj_123`,
            },
          };

          try {
            const payload = JSON.stringify(jsonPayload);
            const header = await stripe.webhooks.generateTestHeaderStringAsync({
              payload,
              secret,
            });

            const event = await stripe.parseEventNotificationAsync(
              payload,
              header,
              secret
            );

            expect(event.fetchRelatedObject).to.be.a('function');
            const relatedObj = await event.fetchRelatedObject();

            expect(relatedObj.id).to.equal('obj_123');
            expect(relatedObj.data).to.equal('some data');

            closeServer();
            done();
          } catch (err) {
            return done(err);
          }
        }
      );
    });

    it('should drop the client default stripeAccount when fetching the related object, even if contexts differ', (done) => {
      getTestServerStripe(
        {stripeAccount: 'acct_default'},
        (req, res) => {
          if (
            req.url === '/api/whatever/obj_123' &&
            req.headers['stripe-context'] === 'acct_event' &&
            req.headers['stripe-account'] == null
          ) {
            res.write(JSON.stringify({id: 'obj_123', data: 'some data'}));
          } else {
            res.writeHead(404);
            res.write(JSON.stringify({error: 'not found'}));
          }
          res.end();
        },
        async (err, stripe, closeServer) => {
          if (err) return done(err);
          const jsonPayload = {
            id: 'evt_123',
            type: 'account.created',
            context: 'acct_event',
            related_object: {
              id: '123',
              url: `/api/whatever/obj_123`,
            },
          };

          try {
            const payload = JSON.stringify(jsonPayload);
            const header = await stripe.webhooks.generateTestHeaderStringAsync({
              payload,
              secret,
            });

            const event = await stripe.parseEventNotificationAsync(
              payload,
              header,
              secret
            );

            const relatedObj = await event.fetchRelatedObject();
            expect(relatedObj.data).to.equal('some data');

            closeServer();
            done();
          } catch (err) {
            return done(err);
          }
        }
      );
    });

    it('should not inherit the client default stripeContext when fetching the related object of a platform-owned event', (done) => {
      getTestServerStripe(
        {stripeContext: 'ctx_default'},
        (req, res) => {
          if (
            req.url === '/api/whatever/obj_123' &&
            req.headers['stripe-context'] == null
          ) {
            res.write(JSON.stringify({id: 'obj_123', data: 'some data'}));
          } else {
            res.writeHead(404);
            res.write(JSON.stringify({error: 'not found'}));
          }
          res.end();
        },
        async (err, stripe, closeServer) => {
          if (err) return done(err);
          const jsonPayload = {
            id: 'evt_123',
            type: 'account.created',
            related_object: {
              id: '123',
              url: `/api/whatever/obj_123`,
            },
          };

          try {
            const payload = JSON.stringify(jsonPayload);
            const header = await stripe.webhooks.generateTestHeaderStringAsync({
              payload,
              secret,
            });

            const event = await stripe.parseEventNotificationAsync(
              payload,
              header,
              secret
            );
            expect(event.context).to.be.undefined;

            const relatedObj = await event.fetchRelatedObject();
            expect(relatedObj.data).to.equal('some data');

            closeServer();
            done();
          } catch (err) {
            return done(err);
          }
        }
      );
    });
  });

  describe('rawRequest', () => {
    const returnedCustomer = {
      id: 'cus_123',
    };

    it('should make request with specified encoding FORM', (done) => {
      return getTestServerStripe(
        {},
        (req, res) => {
          expect(req.headers['content-type']).to.equal(
            'application/x-www-form-urlencoded'
          );
          expect(req.headers['stripe-version']).to.equal(ApiVersion);
          const requestBody = [];
          req.on('data', (chunks) => {
            requestBody.push(chunks);
          });
          req.on('end', () => {
            const body = Buffer.concat(requestBody).toString();
            expect(body).to.equal('description=test%20customer');
          });
          res.write(JSON.stringify(returnedCustomer));
          res.end();
        },
        async (err, stripe, closeServer) => {
          if (err) return done(err);
          try {
            const result = await stripe.rawRequest(
              'POST',
              '/v1/customers',
              {description: 'test customer'},
              {}
            );
            expect(result).to.deep.equal(returnedCustomer);
            closeServer();
            done();
          } catch (err) {
            return done(err);
          }
        }
      );
    });

    it('should make request with specified encoding JSON', (done) => {
      return getTestServerStripe(
        {},
        (req, res) => {
          expect(req.headers['content-type']).to.equal('application/json');
          expect(req.headers['stripe-version']).to.equal(ApiVersion);
          expect(req.headers.foo).to.equal('bar');
          const requestBody = [];
          req.on('data', (chunks) => {
            requestBody.push(chunks);
          });
          req.on('end', () => {
            const body = Buffer.concat(requestBody).toString();
            expect(body).to.equal(
              '{"description":"test meter event","created":"1234567890"}'
            );
          });
          res.write(JSON.stringify(returnedCustomer));
          res.end();
        },
        async (err, stripe, closeServer) => {
          if (err) return done(err);
          try {
            const result = await stripe.rawRequest(
              'POST',
              '/v2/billing/meter_events',
              {
                description: 'test meter event',
                created: new Date('2009-02-13T23:31:30Z'),
              },
              {headers: {foo: 'bar'}}
            );
            expect(result).to.deep.equal(returnedCustomer);
            closeServer();
            done();
          } catch (err) {
            return done(err);
          }
        }
      );
    });

    it('defaults to form encoding request if not specified', (done) => {
      return getTestServerStripe(
        {},
        (req, res) => {
          expect(req.headers['content-type']).to.equal(
            'application/x-www-form-urlencoded'
          );
          const requestBody = [];
          req.on('data', (chunks) => {
            requestBody.push(chunks);
          });
          req.on('end', () => {
            const body = Buffer.concat(requestBody).toString();
            expect(body).to.equal(
              'description=test%20customer&created=1234567890'
            );
          });
          res.write(JSON.stringify(returnedCustomer));
          res.end();
        },
        async (err, stripe, closeServer) => {
          if (err) return done(err);
          try {
            const result = await stripe.rawRequest('POST', '/v1/customers', {
              description: 'test customer',
              created: new Date('2009-02-13T23:31:30Z'),
            });
            expect(result).to.deep.equal(returnedCustomer);
            closeServer();
            done();
          } catch (err) {
            return done(err);
          }
        }
      );
    });

    it('should make request with specified additional headers', (done) => {
      return getTestServerStripe(
        {},
        (req, res) => {
          expect(req.headers.foo).to.equal('bar');
          res.write(JSON.stringify(returnedCustomer));
          res.end();
        },
        async (err, stripe, closeServer) => {
          if (err) return done(err);
          try {
            const result = await stripe.rawRequest(
              'GET',
              '/v1/customers/cus_123',
              {},
              {headers: {foo: 'bar'}}
            );
            expect(result).to.deep.equal(returnedCustomer);
            closeServer();
            done();
          } catch (err) {
            return done(err);
          }
        }
      );
    });

    it('should make request successfully', async () => {
      const response = await stripe.rawRequest('GET', '/v1/customers', {});

      expect(response).to.have.property('object', 'list');
    });

    it("should include 'raw_request' in usage telemetry", (done) => {
      let telemetryHeader;
      let shouldStayOpen = true;
      return getTestServerStripe(
        {},
        (req, res) => {
          telemetryHeader = req.headers['x-stripe-client-telemetry'];
          res.setHeader('Request-Id', `req_1`);
          res.writeHeader(200);
          res.write('{}');
          res.end();
          const ret = {shouldStayOpen};
          shouldStayOpen = false;
          return ret;
        },
        async (err, stripe, closeServer) => {
          if (err) return done(err);
          try {
            await stripe.rawRequest(
              'POST',
              '/v1/customers',
              {description: 'test customer'},
              {}
            );
            expect(telemetryHeader).to.equal(undefined);
            await stripe.rawRequest(
              'POST',
              '/v1/customers',
              {description: 'test customer'},
              {}
            );
            expect(
              JSON.parse(telemetryHeader).last_request_metrics.usage
            ).to.deep.equal(['raw_request', 'sdk_namespace:not_applicable']);
            closeServer();
            done();
          } catch (err) {
            return done(err);
          }
        }
      );
    });

    it('should throw error when passing in params to non-POST request', async () => {
      await expect(
        stripe.rawRequest('GET', '/v1/customers/cus_123', {foo: 'bar'})
      ).to.be.rejectedWith(
        Error,
        /rawRequest only supports params on POST requests. Please pass null and add your parameters to path./
      );
    });

    it('should throw a descriptive error when an absolute URL is passed as path', async () => {
      const fetchStripe = Stripe(FAKE_API_KEY, {
        httpClient: new FetchHttpClient(require('node-fetch')),
      });
      let caughtError: any;
      try {
        await fetchStripe.rawRequest('GET', 'https://example.com/v1/charges');
      } catch (e) {
        caughtError = e;
      }
      expect(caughtError).to.exist;
      expect(caughtError.message).to.match(
        /must be a string beginning with a single/
      );
    });

    it('should reject a path that would move the request authority', async () => {
      // A webhook body's related_object.url or a response's next_page_url
      // reaches this sink, so a path like this must never be sent.
      const stripe = Stripe(FAKE_API_KEY);
      let caughtError: any;
      try {
        await stripe.rawRequest('GET', '@evil.example/v1/leak');
      } catch (e) {
        caughtError = e;
      }
      expect(caughtError).to.exist;
      expect(caughtError.message).to.match(
        /must be a string beginning with a single/
      );
    });
  });

  describe('emitEventBodies', () => {
    it('should include request body in request event when enabled', (done) => {
      getTestServerStripe(
        {emitEventBodies: true},
        (req, res) => {
          res.writeHeader(200);
          res.write(JSON.stringify({id: 'cus_123', object: 'customer'}));
          res.end();
          return {};
        },
        (err, stripe, closeServer) => {
          if (err) return done(err);

          let requestEventFired = false;
          stripe.on('request', (event) => {
            requestEventFired = true;
            expect(event.body).to.be.an('object');
            expect(event.body).to.have.property('description', 'test customer');
          });

          stripe.customers
            .create({description: 'test customer'})
            .then(() => {
              expect(requestEventFired).to.equal(true);
              closeServer();
              done();
            })
            .catch(done);
        }
      );
    });

    it('should include response body in response event when enabled', (done) => {
      const responseBody = {id: 'cus_123', object: 'customer'};
      getTestServerStripe(
        {emitEventBodies: true},
        (req, res) => {
          res.writeHeader(200);
          res.write(JSON.stringify(responseBody));
          res.end();
          return {};
        },
        (err, stripe, closeServer) => {
          if (err) return done(err);

          let responseEventFired = false;
          stripe.on('response', (event) => {
            responseEventFired = true;
            expect(event.body).to.be.an('object');
            expect(event.body).to.have.property('id', 'cus_123');
            expect(event.body).to.have.property('object', 'customer');
          });

          stripe.customers
            .create({description: 'test customer'})
            .then(() => {
              expect(responseEventFired).to.equal(true);
              closeServer();
              done();
            })
            .catch(done);
        }
      );
    });

    it('should not include body fields when disabled (default)', (done) => {
      getTestServerStripe(
        {},
        (req, res) => {
          res.writeHeader(200);
          res.write(JSON.stringify({id: 'cus_123', object: 'customer'}));
          res.end();
          return {};
        },
        (err, stripe, closeServer) => {
          if (err) return done(err);

          let requestEventFired = false;
          let responseEventFired = false;

          stripe.on('request', (event) => {
            requestEventFired = true;
            expect(event).to.not.have.property('body');
          });

          stripe.on('response', (event) => {
            responseEventFired = true;
            expect(event).to.not.have.property('body');
          });

          stripe.customers
            .create({description: 'test customer'})
            .then(() => {
              expect(requestEventFired).to.equal(true);
              expect(responseEventFired).to.equal(true);
              closeServer();
              done();
            })
            .catch(done);
        }
      );
    });

    it('should still emit response event on API errors', (done) => {
      getTestServerStripe(
        {emitEventBodies: true},
        (req, res) => {
          res.writeHeader(400);
          res.write(
            JSON.stringify({
              error: {type: 'invalid_request_error', message: 'Bad request'},
            })
          );
          res.end();
          return {};
        },
        (err, stripe, closeServer) => {
          if (err) return done(err);

          let responseEventFired = false;
          stripe.on('response', (event) => {
            responseEventFired = true;
            expect(event.status).to.equal(400);
          });

          stripe.customers.create({description: 'test'}).then(
            () => {
              done(new Error('Expected error'));
            },
            () => {
              try {
                expect(responseEventFired).to.equal(true);
                closeServer();
                done();
              } catch (e) {
                done(e);
              }
            }
          );
        }
      );
    });
  });
});
