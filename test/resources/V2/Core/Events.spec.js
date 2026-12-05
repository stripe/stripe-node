'use strict';

const testUtils = require('../../../testUtils.js');
const expect = require('chai').expect;

const stripe = testUtils.getSpyableStripe();

const v2EventPayloadWithoutRelatedObject = `
  {
    "context": "context",
    "created": "1970-01-12T21:42:34.472Z",
    "id": "obj_123",
    "livemode": true,
    "object":"v2.core.event",
    "reason":
    {
      "type": "request",
      "request":
      {
        "id": "obj_123",
        "idempotency_key": "idempotency_key"
      }
    },
    "type": "type"
  }
`;

const v2EventPayloadWithRelatedObject = `
  {
    "context": "context",
    "created": "1970-01-12T21:42:34.472Z",
    "id": "obj_123",
    "livemode": true,
    "object":"v2.core.event",
    "reason":
    {
      "type": "request",
      "request":
      {
        "id": "obj_123",
        "idempotency_key": "idempotency_key"
      }
    },
    "type": "type",
    "related_object":
    {
      "id": "obj_123",
      "type": "thing",
      "url": "/v1/things/obj_123"
    }
  }
`;

describe('V2 Core Events Resource', () => {
  describe('retrieve', () => {
    it('Sends the correct request', () => {
      stripe.v2.core.events.retrieve('eventIdBaz');
      expect(stripe.LAST_REQUEST).to.deep.equal({
        method: 'GET',
        url: '/v2/core/events/eventIdBaz',
        headers: {},
        data: null,
        settings: {},
      });
    });

    it('Does not have fetchRelatedObject if not needed', async () => {
      const mockStripe = testUtils.createMockClient([
        {
          method: 'GET',
          path: '/v2/core/events/ll_123',
          response: v2EventPayloadWithoutRelatedObject,
        },
      ]);
      const event = await mockStripe.v2.core.events.retrieve('ll_123');
      expect(event).ok;
      expect(event.fetchRelatedObject).to.be.undefined;
    });

    it('Has fetchRelatedObject if needed', async () => {
      const mockStripe = testUtils.createMockClient([
        {
          method: 'GET',
          path: '/v2/core/events/ll_123',
          response: v2EventPayloadWithRelatedObject,
        },
      ]);
      const event = await mockStripe.v2.core.events.retrieve('ll_123');
      expect(event).ok;
      expect(event.fetchRelatedObject).ok;
    });

    // Uses getTestServerStripe (a real local HTTP server) rather than
    // createMockClient, because fetchRelatedObject() issues its request
    // through a separate client built by withStripeContext() -- that new
    // client doesn't inherit a _requestSender swapped onto the original
    // instance, so createMockClient-style instance-level mocking can't see
    // the second request.
    it('Can call fetchRelatedObject', (done) => {
      const authorizations = [];
      testUtils.getTestServerStripe(
        {},
        (req, res) => {
          authorizations.push(req.headers.authorization);
          if (req.url === '/v2/core/events/ll_123') {
            res.write(v2EventPayloadWithRelatedObject);
            res.end();
            return {shouldStayOpen: true};
          } else if (req.url === '/v1/things/obj_123') {
            res.write('{"id": "obj_123"}');
          } else {
            res.writeHead(404);
            res.write(JSON.stringify({error: 'not found'}));
          }
          res.end();
        },
        async (err, mockStripe, closeServer) => {
          if (err) {
            return done(err);
          }

          try {
            const event = await mockStripe.v2.core.events.retrieve('ll_123');
            expect(event).ok;
            expect(event.fetchRelatedObject).ok;
            const obj = await event.fetchRelatedObject();
            expect(obj.id).to.equal('obj_123');
            expect(authorizations).to.deep.equal([
              `Bearer ${testUtils.FAKE_API_KEY}`,
              `Bearer ${testUtils.FAKE_API_KEY}`,
            ]);

            closeServer();
            done();
          } catch (err) {
            return done(err);
          }
        }
      );
    });
  });

  describe('related object authentication', () => {
    for (const useAuthenticator of [false, true]) {
      it(
        'keeps the credential used to retrieve the event with ' +
          (useAuthenticator ? 'a custom authenticator' : 'an API key'),
        (done) => {
          const seen = [];
          testUtils.getTestServerStripe(
            {},
            (req, res) => {
              seen.push(req.headers);
              const isEvent = req.url === '/v2/core/events/ll_123';
              res.end(
                isEvent ? v2EventPayloadWithRelatedObject : '{"id":"obj_123"}'
              );
              return {shouldStayOpen: true};
            },
            async (err, client, closeServer) => {
              if (err) {
                return done(err);
              }
              try {
                const options = useAuthenticator
                  ? {
                      authenticator: (request) => {
                        request.headers.Authorization = 'Bearer sk_test_event';
                        return Promise.resolve();
                      },
                    }
                  : {apiKey: 'sk_test_event'};
                options.stripeAccount = 'acct_request';
                const eventPromise = client.v2.core.events.retrieve(
                  'll_123',
                  {},
                  options
                );
                delete options.authenticator;
                options.apiKey = 'sk_test_later';
                const event = await eventPromise;
                await event.fetchRelatedObject();

                expect(
                  seen.map((headers) => headers.authorization)
                ).to.deep.equal([
                  'Bearer sk_test_event',
                  'Bearer sk_test_event',
                ]);
                expect(seen[0]['stripe-account']).to.equal('acct_request');
                expect(seen[1]['stripe-account']).to.be.undefined;
                expect(seen[1]['stripe-context']).to.equal('context');
                done();
              } catch (error) {
                done(error);
              } finally {
                closeServer();
              }
            }
          );
        }
      );
    }

    it('keeps the credential used for each list page', (done) => {
      const seen = [];
      testUtils.getTestServerStripe(
        {},
        (req, res) => {
          seen.push([req.url, req.headers.authorization]);
          const firstPage = req.url === '/v2/core/events';
          if (firstPage || req.url === '/v2/core/events?page=next') {
            res.end(
              JSON.stringify({
                data: [JSON.parse(v2EventPayloadWithRelatedObject)],
                next_page_url: firstPage ? '/v2/core/events?page=next' : null,
              })
            );
          } else {
            res.end('{"id":"obj_123"}');
          }
          return {shouldStayOpen: true};
        },
        async (err, client, closeServer) => {
          if (err) {
            return done(err);
          }
          try {
            const options = {apiKey: 'sk_test_first'};
            let pages = 0;
            for await (const event of client.v2.core.events.list({}, options)) {
              pages += 1;
              options.apiKey = pages === 1 ? 'sk_test_next' : 'sk_test_later';
              await event.fetchRelatedObject();
            }

            expect(seen).to.deep.equal([
              ['/v2/core/events', 'Bearer sk_test_first'],
              ['/v1/things/obj_123', 'Bearer sk_test_first'],
              ['/v2/core/events?page=next', 'Bearer sk_test_next'],
              ['/v1/things/obj_123', 'Bearer sk_test_next'],
            ]);
            done();
          } catch (error) {
            done(error);
          } finally {
            closeServer();
          }
        }
      );
    });
  });

  describe('list', () => {
    it('Sends the correct request', () => {
      stripe.v2.core.events.list({object_id: 'foo'});
      expect(stripe.LAST_REQUEST).to.deep.equal({
        method: 'GET',
        url: '/v2/core/events?object_id=foo',
        headers: {},
        data: null,
        settings: {},
      });
    });

    it('Sends RFC 3339 date-time range filters', () => {
      stripe.v2.core.events.list({
        created: {gte: '2026-10-28T00:00:00Z'},
      });
      expect(stripe.LAST_REQUEST).to.deep.equal({
        method: 'GET',
        url: '/v2/core/events?created[gte]=2026-10-28T00%3A00%3A00Z',
        headers: {},
        data: null,
        settings: {},
      });
    });

    it('Returns v2 list response shape with next_page_url and previous_page_url', async () => {
      const mockStripe = testUtils.createMockClient([
        {
          method: 'GET',
          path: '/v2/core/events?object_id=foo',
          response: `{
            "data": [${v2EventPayloadWithoutRelatedObject}],
            "next_page_url": "/v2/core/events?object_id=foo&page=next",
            "previous_page_url": "/v2/core/events?object_id=foo&page=prev"
          }`,
        },
      ]);
      const resp = await mockStripe.v2.core.events.list({object_id: 'foo'});
      expect(resp.data.length).is.equal(1);
      expect(resp.next_page_url).is.equal(
        '/v2/core/events?object_id=foo&page=next'
      );
      expect(resp.previous_page_url).is.equal(
        '/v2/core/events?object_id=foo&page=prev'
      );
      expect(resp).not.to.have.property('has_more');
      expect(resp).not.to.have.property('url');
      expect(resp).not.to.have.property('object');
    });

    it('Returns null pagination URLs when there are no more pages', async () => {
      const mockStripe = testUtils.createMockClient([
        {
          method: 'GET',
          path: '/v2/core/events?object_id=foo',
          response: `{
            "data": [${v2EventPayloadWithoutRelatedObject}],
            "next_page_url": null,
            "previous_page_url": null
          }`,
        },
      ]);
      const resp = await mockStripe.v2.core.events.list({object_id: 'foo'});
      expect(resp.data.length).is.equal(1);
      expect(resp.next_page_url).is.null;
      expect(resp.previous_page_url).is.null;
    });

    it('Does not have fetchRelatedObject if not needed', async () => {
      const mockStripe = testUtils.createMockClient([
        {
          method: 'GET',
          path: '/v2/core/events?object_id=foo',
          response: `{
            "data": [
              ${v2EventPayloadWithoutRelatedObject},
              ${v2EventPayloadWithoutRelatedObject},
              ${v2EventPayloadWithoutRelatedObject}
            ],
            "next_page_url": null
          }`,
        },
      ]);
      const resp = await mockStripe.v2.core.events.list({object_id: 'foo'});
      expect(resp).ok;
      expect(resp.data.length).is.equal(3);
      for (const event of resp.data) {
        expect(event.fetchRelatedObject).not.ok;
      }
    });

    it('Has fetchRelatedObject if needed', async () => {
      const mockStripe = testUtils.createMockClient([
        {
          method: 'GET',
          path: '/v2/core/events?object_id=foo',
          response: `{
            "data": [
              ${v2EventPayloadWithRelatedObject},
              ${v2EventPayloadWithRelatedObject},
              ${v2EventPayloadWithRelatedObject}
            ],
            "next_page_url": null
          }`,
        },
      ]);
      const resp = await mockStripe.v2.core.events.list({object_id: 'foo'});
      expect(resp).ok;
      expect(resp.data.length).is.equal(3);
      for (const event of resp.data) {
        expect(event.fetchRelatedObject).ok;
      }
    });

    it('Has fetchRelatedObject added to autoPaginate results', async () => {
      const mockStripe = testUtils.createMockClient([
        {
          method: 'GET',
          path: '/v2/core/events?object_id=foo',
          response: `{
            "data": [
              ${v2EventPayloadWithRelatedObject},
              ${v2EventPayloadWithRelatedObject},
              ${v2EventPayloadWithRelatedObject}
            ],
            "next_page_url": "/next_page"
          }`,
        },
        {
          method: 'GET',
          path: '/next_page',
          response: `{
            "data": [
              ${v2EventPayloadWithRelatedObject},
              ${v2EventPayloadWithRelatedObject},
              ${v2EventPayloadWithRelatedObject}
            ],
            "next_page_url": null
          }`,
        },
      ]);
      const respProm = mockStripe.v2.core.events.list({object_id: 'foo'});
      expect(respProm).ok;
      let totalEvents = 0;
      await respProm.autoPagingEach(function(event) {
        totalEvents += 1;
        expect(event.fetchRelatedObject).ok;
      });
      expect(totalEvents).is.equal(6);
    });
  });
});
