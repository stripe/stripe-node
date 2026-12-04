// File generated from our OpenAPI spec

import {StripeResource} from '../StripeResource.js';
import {PricingExperimentAssignment} from './PricingExperimentAssignments.js';
import {Price} from './Prices.js';
import {OtherString} from '../shared.js';
import {RequestOptions, Response} from '../lib.js';

export class PricingExperimentResource extends StripeResource {
  /**
   * Retrieves a pricing experiment, including its status, end time, and variants.
   */
  retrieve(
    id: string,
    params?: PricingExperimentRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<PricingExperiment>> {
    return this._makeRequest(
      'GET',
      `/v1/pricing_experiments/${encodeURIComponent(id)}`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            variants: {
              kind: 'array',
              element: {
                kind: 'object',
                fields: {
                  price: {
                    kind: 'object',
                    fields: {
                      currency_options: {
                        kind: 'array',
                        element: {
                          kind: 'object',
                          fields: {
                            tiers: {
                              kind: 'array',
                              element: {
                                kind: 'object',
                                fields: {
                                  flat_amount_decimal: {
                                    kind: 'nullable',
                                    inner: {kind: 'decimal_string'},
                                  },
                                  unit_amount_decimal: {
                                    kind: 'nullable',
                                    inner: {kind: 'decimal_string'},
                                  },
                                },
                              },
                            },
                            unit_amount_decimal: {
                              kind: 'nullable',
                              inner: {kind: 'decimal_string'},
                            },
                          },
                        },
                      },
                      tiers: {
                        kind: 'array',
                        element: {
                          kind: 'object',
                          fields: {
                            flat_amount_decimal: {
                              kind: 'nullable',
                              inner: {kind: 'decimal_string'},
                            },
                            unit_amount_decimal: {
                              kind: 'nullable',
                              inner: {kind: 'decimal_string'},
                            },
                          },
                        },
                      },
                      unit_amount_decimal: {
                        kind: 'nullable',
                        inner: {kind: 'decimal_string'},
                      },
                    },
                  },
                },
              },
            },
          },
        },
      }
    ) as any;
  }
  /**
   * Resolves a visitor's assignment for a pricing experiment and returns the Price to show. The first qualified
   * resolution records the visitor's exposure, and repeat calls with the same visitor return the same assignment
   * until the experiment ends.
   */
  resolve(
    id: string,
    params: PricingExperimentResolveParams,
    options?: RequestOptions
  ): Promise<Response<PricingExperimentAssignment>> {
    return this._makeRequest(
      'POST',
      `/v1/pricing_experiments/${encodeURIComponent(id)}/resolve`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            resolved_price: {
              kind: 'object',
              fields: {
                currency_options: {
                  kind: 'array',
                  element: {
                    kind: 'object',
                    fields: {
                      tiers: {
                        kind: 'array',
                        element: {
                          kind: 'object',
                          fields: {
                            flat_amount_decimal: {
                              kind: 'nullable',
                              inner: {kind: 'decimal_string'},
                            },
                            unit_amount_decimal: {
                              kind: 'nullable',
                              inner: {kind: 'decimal_string'},
                            },
                          },
                        },
                      },
                      unit_amount_decimal: {
                        kind: 'nullable',
                        inner: {kind: 'decimal_string'},
                      },
                    },
                  },
                },
                tiers: {
                  kind: 'array',
                  element: {
                    kind: 'object',
                    fields: {
                      flat_amount_decimal: {
                        kind: 'nullable',
                        inner: {kind: 'decimal_string'},
                      },
                      unit_amount_decimal: {
                        kind: 'nullable',
                        inner: {kind: 'decimal_string'},
                      },
                    },
                  },
                },
                unit_amount_decimal: {
                  kind: 'nullable',
                  inner: {kind: 'decimal_string'},
                },
              },
            },
          },
        },
      }
    ) as any;
  }
}
export interface PricingExperiment {
  /**
   * Unique identifier for the object.
   */
  id: string;

  object: 'pricing_experiment';

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created: number;

  /**
   * When the experiment ended. Null while in progress, or when the end time is unknown.
   */
  ended_at: number | null;

  /**
   * Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
   */
  livemode: boolean;

  /**
   * The experiment's name, or null if it has none.
   */
  name: string | null;

  /**
   * ID of the Product this experiment tests.
   */
  product: string;

  /**
   * `in_progress` while running, then `completed` once it reaches its scheduled end or is ended early.
   */
  status: PricingExperiment.Status;

  /**
   * The control and treatment variants. Each visitor is assigned one.
   */
  variants: Array<PricingExperiment.Variant>;
}
export namespace PricingExperiment {
  export type Status = 'completed' | 'in_progress' | OtherString;

  export interface Variant {
    /**
     * Share of visitors assigned this variant, from 0.0 to 100.0.
     */
    allocation_percent: number;

    /**
     * The variant's name.
     */
    name: Variant.Name;

    /**
     * Prices define the unit cost, currency, and (optional) billing cycle for both recurring and one-time purchases of products.
     * [Products](https://docs.stripe.com/api#products) help you track inventory or provisioning, and prices help you track payment terms. Different physical goods or levels of service should be represented by products, and pricing options should be represented by prices. This approach lets you change prices without having to change your provisioning scheme.
     *
     * For example, you might have a single "gold" product that has prices for $10/month, $100/year, and €9 once.
     *
     * Related guides: [Set up a subscription](https://docs.stripe.com/billing/subscriptions/set-up-subscription), [create an invoice](https://docs.stripe.com/billing/invoices/create), and more about [products and prices](https://docs.stripe.com/products-prices/overview).
     */
    price: Price;
  }

  export namespace Variant {
    export type Name = 'control' | 'treatment' | OtherString;
  }
}
export interface PricingExperimentRetrieveParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface PricingExperimentResolveParams {
  /**
   * A stable, opaque identifier for the visitor, such as a first-party cookie value. Don't send direct
   * identifiers such as email addresses. Stripe stores only a keyed hash scoped to your account, mode and this
   * experiment, and never returns the value.
   */
  visitor: string;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
