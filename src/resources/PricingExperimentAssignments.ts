// File generated from our OpenAPI spec

import {Price} from './Prices.js';
export interface PricingExperimentAssignment {
  /**
   * Unique identifier for the object. Pass to Checkout Session creation as `pricing_experiment_assignment`.
   */
  id: string;

  object: 'pricing_experiment_assignment';

  /**
   * Whether the visitor is enrolled in the experiment. When `false`, `resolved_price` is the experiment's control
   * Price and purchases don't count toward results.
   */
  is_qualified: boolean;

  /**
   * Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
   */
  livemode: boolean;

  /**
   * ID of the pricing experiment this assignment belongs to.
   */
  pricing_experiment: string;

  /**
   * Prices define the unit cost, currency, and (optional) billing cycle for both recurring and one-time purchases of products.
   * [Products](https://docs.stripe.com/api#products) help you track inventory or provisioning, and prices help you track payment terms. Different physical goods or levels of service should be represented by products, and pricing options should be represented by prices. This approach lets you change prices without having to change your provisioning scheme.
   *
   * For example, you might have a single "gold" product that has prices for $10/month, $100/year, and €9 once.
   *
   * Related guides: [Set up a subscription](https://docs.stripe.com/billing/subscriptions/set-up-subscription), [create an invoice](https://docs.stripe.com/billing/invoices/create), and more about [products and prices](https://docs.stripe.com/products-prices/overview).
   */
  resolved_price: Price;
}
