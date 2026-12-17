'use strict';

const testUtils = require('../testUtils.js');
const stripe = testUtils.getStripeMockClient();
const expect = require('chai').expect;

// TODO(DEVSDK-3434): remove these once the root-namespace resources are removed
// in favor of `stripe.v1`.
describe('Root namespace (deprecated, use stripe.v1)', function() {
  it('creates a resource', async function() {
    const customer = await stripe.customers.create({
      description: 'My First Test Customer',
    });
    expect(customer).not.to.be.null;
  });

  it('retrieves a resource', async function() {
    const customer = await stripe.customers.retrieve('cus_xxxxxxxxxxxxx');
    expect(customer).not.to.be.null;
  });

  it('updates a resource', async function() {
    const customer = await stripe.customers.update('cus_xxxxxxxxxxxxx', {
      metadata: {order_id: '6735'},
    });
    expect(customer).not.to.be.null;
  });

  it('deletes a resource', async function() {
    const deleted = await stripe.customers.del('cus_xxxxxxxxxxxxx');
    expect(deleted).not.to.be.null;
  });

  it('lists resources', async function() {
    const customers = await stripe.customers.list({limit: 3});
    expect(customers).not.to.be.null;
  });

  it('searches resources', async function() {
    const customers = await stripe.customers.search({
      query: "name:'fakename' AND metadata['foo']:'bar'",
    });
    expect(customers).not.to.be.null;
  });

  it('calls nested sub-resource methods', async function() {
    const capability = await stripe.accounts.retrieveCapability(
      'acct_xxxxxxxxxxxxx',
      'card_payments'
    );
    expect(capability).not.to.be.null;
  });

  it('calls namespaced resources', async function() {
    const session = await stripe.checkout.sessions.expire('sess_xyz');
    expect(session).not.to.be.null;
  });

  it('exposes distinct, stable root views over the v1 resources', function() {
    expect(stripe.customers).not.to.equal(stripe.v1.customers);
    expect(stripe.checkout.sessions).not.to.equal(stripe.v1.checkout.sessions);
    expect(stripe.customers._stripe).to.equal(stripe.v1.customers._stripe);
    expect(stripe.customers.create).to.equal(stripe.v1.customers.create);
  });
});
