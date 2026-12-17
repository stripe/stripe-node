// File generated from our OpenAPI spec

import {StripeResource} from '../../StripeResource.js';
import {Customer, DeletedCustomer} from './../Customers.js';
import * as TestHelpers from './../TestHelpers/index.js';
import {
  MetadataParam,
  Decimal,
  OtherString,
  Emptyable,
  PaginationParams,
  Metadata,
} from '../../shared.js';
import {RequestOptions, ApiListPromise, Response} from '../../lib.js';

export class CreditGrantResource extends StripeResource {
  /**
   * Retrieve a list of credit grants.
   */
  list(
    params?: Billing.CreditGrantListParams,
    options?: RequestOptions
  ): ApiListPromise<CreditGrant> {
    return this._makeRequest(
      'GET',
      '/v1/billing/credit_grants',
      params,
      options,
      {
        methodType: 'list',
        responseSchema: {
          kind: 'object',
          fields: {
            data: {
              kind: 'array',
              element: {
                kind: 'object',
                fields: {
                  amount: {
                    kind: 'object',
                    fields: {
                      custom_pricing_unit: {
                        kind: 'nullable',
                        inner: {
                          kind: 'object',
                          fields: {value: {kind: 'decimal_string'}},
                        },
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
   * Creates a credit grant.
   */
  create(
    params: Billing.CreditGrantCreateParams,
    options?: RequestOptions
  ): Promise<Response<CreditGrant>> {
    return this._makeRequest(
      'POST',
      '/v1/billing/credit_grants',
      params,
      options,
      {
        requestSchema: {
          kind: 'object',
          fields: {
            amount: {
              kind: 'object',
              fields: {
                custom_pricing_unit: {
                  kind: 'object',
                  fields: {value: {kind: 'decimal_string'}},
                },
              },
            },
          },
        },
        responseSchema: {
          kind: 'object',
          fields: {
            amount: {
              kind: 'object',
              fields: {
                custom_pricing_unit: {
                  kind: 'nullable',
                  inner: {
                    kind: 'object',
                    fields: {value: {kind: 'decimal_string'}},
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
   * Retrieves a credit grant.
   */
  retrieve(
    id: string,
    params?: Billing.CreditGrantRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<CreditGrant>> {
    return this._makeRequest(
      'GET',
      `/v1/billing/credit_grants/${encodeURIComponent(id)}`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            amount: {
              kind: 'object',
              fields: {
                custom_pricing_unit: {
                  kind: 'nullable',
                  inner: {
                    kind: 'object',
                    fields: {value: {kind: 'decimal_string'}},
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
   * Updates a credit grant.
   */
  update(
    id: string,
    params?: Billing.CreditGrantUpdateParams,
    options?: RequestOptions
  ): Promise<Response<CreditGrant>> {
    return this._makeRequest(
      'POST',
      `/v1/billing/credit_grants/${encodeURIComponent(id)}`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            amount: {
              kind: 'object',
              fields: {
                custom_pricing_unit: {
                  kind: 'nullable',
                  inner: {
                    kind: 'object',
                    fields: {value: {kind: 'decimal_string'}},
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
   * Expires a credit grant.
   */
  expire(
    id: string,
    params?: Billing.CreditGrantExpireParams,
    options?: RequestOptions
  ): Promise<Response<CreditGrant>> {
    return this._makeRequest(
      'POST',
      `/v1/billing/credit_grants/${encodeURIComponent(id)}/expire`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            amount: {
              kind: 'object',
              fields: {
                custom_pricing_unit: {
                  kind: 'nullable',
                  inner: {
                    kind: 'object',
                    fields: {value: {kind: 'decimal_string'}},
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
   * Voids a credit grant.
   */
  voidGrant(
    id: string,
    params?: Billing.CreditGrantVoidGrantParams,
    options?: RequestOptions
  ): Promise<Response<CreditGrant>> {
    return this._makeRequest(
      'POST',
      `/v1/billing/credit_grants/${encodeURIComponent(id)}/void`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            amount: {
              kind: 'object',
              fields: {
                custom_pricing_unit: {
                  kind: 'nullable',
                  inner: {
                    kind: 'object',
                    fields: {value: {kind: 'decimal_string'}},
                  },
                },
              },
            },
          },
        },
      }
    ) as any;
  }
}
export interface CreditGrant {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'billing.credit_grant';

  amount: CreditGrant.Amount;

  applicability_config: CreditGrant.ApplicabilityConfig;

  /**
   * The category of this credit grant. This is for tracking purposes and isn't displayed to the customer.
   */
  category: CreditGrant.Category;

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created: number;

  /**
   * ID of the customer receiving the billing credits.
   */
  customer: string | Customer | DeletedCustomer;

  /**
   * ID of the account representing the customer receiving the billing credits
   */
  customer_account: string | null;

  /**
   * The time when the billing credits become effective-when they're eligible for use.
   */
  effective_at: number | null;

  /**
   * The time when the billing credits expire. If not present, the billing credits don't expire.
   */
  expires_at: number | null;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
   */
  metadata: Metadata;

  /**
   * A descriptive name shown in dashboard.
   */
  name: string | null;

  /**
   * The priority for applying this credit grant. The highest priority is 0 and the lowest is 100.
   */
  priority: number | null;

  /**
   * ID of the test clock this credit grant belongs to.
   */
  test_clock: string | TestHelpers.TestClock | null;

  /**
   * Time at which the object was last updated. Measured in seconds since the Unix epoch.
   */
  updated: number;

  /**
   * The time when this credit grant was voided. If not present, the credit grant hasn't been voided.
   */
  voided_at: number | null;
}
export namespace CreditGrant {
  export interface Amount {
    /**
     * The custom pricing unit amount.
     */
    custom_pricing_unit?: Amount.CustomPricingUnit | null;

    /**
     * The monetary amount.
     */
    monetary: Amount.Monetary | null;

    /**
     * The type of this amount. We currently only support `monetary` billing credits.
     */
    type: Amount.Type;
  }

  export interface ApplicabilityConfig {
    scope: ApplicabilityConfig.Scope;
  }

  export type Category = 'paid' | 'promotional' | OtherString;

  export namespace Amount {
    export interface CustomPricingUnit {
      /**
       * The custom pricing unit object.
       */
      custom_pricing_unit_details: CustomPricingUnit.CustomPricingUnitDetails | null;

      /**
       * Unique identifier for the object.
       */
      id: string;

      /**
       * A positive integer representing the amount.
       */
      value: Decimal;
    }

    export interface Monetary {
      /**
       * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
       */
      currency: string;

      /**
       * A non-negative integer representing the amount.
       */
      value: number;
    }

    export type Type = 'custom_pricing_unit' | 'monetary' | OtherString;

    export namespace CustomPricingUnit {
      export interface CustomPricingUnitDetails {
        /**
         * Time at which the object was created. Measured in seconds since the Unix epoch.
         */
        created: number;

        /**
         * The name of the custom pricing unit.
         */
        display_name: string;

        /**
         * Unique identifier for the object.
         */
        id: string;

        /**
         * A lookup key for the custom pricing unit.
         */
        lookup_key: string | null;

        /**
         * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
         */
        metadata: Metadata;

        /**
         * The status of the custom pricing unit.
         */
        status: string;
      }
    }
  }

  export namespace ApplicabilityConfig {
    export interface Scope {
      /**
       * The billable items that credit grants can apply to. We currently only support metered billable items. Cannot be used in combination with `price_type` or `prices`.
       */
      billable_items?: Array<Scope.BillableItem>;

      /**
       * The price type that credit grants can apply to. We currently only support the `metered` price type. This refers to prices that have a [Billing Meter](https://docs.stripe.com/api/billing/meter) attached to them. Cannot be used in combination with `prices`.
       */
      price_type?: 'metered';

      /**
       * The prices that credit grants can apply to. We currently only support `metered` prices. This refers to prices that have a [Billing Meter](https://docs.stripe.com/api/billing/meter) attached to them. Cannot be used in combination with `price_type`.
       */
      prices?: Array<Scope.Price>;

      /**
       * The rate cards that credit grants can apply to. The credit grant applies to any metered item billed under one of these rate cards. Cannot be used in combination with `price_type`, `prices`, or `billable_items`.
       */
      rate_cards?: Array<Scope.RateCard>;
    }

    export namespace Scope {
      export interface BillableItem {
        /**
         * Unique identifier for the object.
         */
        id: string | null;
      }

      export interface Price {
        /**
         * Unique identifier for the object.
         */
        id: string | null;
      }

      export interface RateCard {
        /**
         * Unique identifier for the object.
         */
        id: string | null;
      }
    }
  }
}
export namespace Billing {
  export interface CreditGrantCreateParams {
    /**
     * Amount of this credit grant.
     */
    amount: CreditGrantCreateParams.Amount;

    /**
     * Configuration specifying what this credit grant applies to. We currently only support `metered` prices that have a [Billing Meter](https://docs.stripe.com/api/billing/meter) attached to them.
     */
    applicability_config: CreditGrantCreateParams.ApplicabilityConfig;

    /**
     * The category of this credit grant. It defaults to `paid` if not specified.
     */
    category?: CreditGrantCreateParams.Category;

    /**
     * ID of the customer receiving the billing credits.
     */
    customer?: string;

    /**
     * ID of the account representing the customer receiving the billing credits.
     */
    customer_account?: string;

    /**
     * The time when the billing credits become effective-when they're eligible for use. It defaults to the current timestamp if not specified.
     */
    effective_at?: number;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * The time when the billing credits expire. If not specified, the billing credits don't expire.
     */
    expires_at?: number;

    /**
     * Set of key-value pairs that you can attach to an object. You can use this to store additional information about the object (for example, cost basis) in a structured format.
     */
    metadata?: MetadataParam;

    /**
     * A descriptive name shown in the Dashboard.
     */
    name?: string;

    /**
     * The desired priority for applying this credit grant. If not specified, it will be set to the default value of 50. The highest priority is 0 and the lowest is 100.
     */
    priority?: number;
  }

  export namespace CreditGrantCreateParams {
    export interface Amount {
      /**
       * The custom pricing unit amount.
       */
      custom_pricing_unit?: Amount.CustomPricingUnit;

      /**
       * The monetary amount.
       */
      monetary?: Amount.Monetary;

      /**
       * The type of this amount. We currently only support `monetary` billing credits.
       */
      type: Amount.Type;
    }

    export interface ApplicabilityConfig {
      /**
       * Specify the scope of this applicability config.
       */
      scope: ApplicabilityConfig.Scope;
    }

    export type Category = 'paid' | 'promotional' | OtherString;

    export namespace Amount {
      export interface CustomPricingUnit {
        /**
         * The ID of the custom pricing unit.
         */
        id: string;

        /**
         * A positive integer representing the amount of the credit grant.
         */
        value: Decimal;
      }

      export interface Monetary {
        /**
         * Three-letter [ISO code for the currency](https://stripe.com/docs/currencies) of the `value` parameter.
         */
        currency: string;

        /**
         * A positive integer representing the amount of the credit grant.
         */
        value: number;
      }

      export type Type = 'custom_pricing_unit' | 'monetary' | OtherString;
    }

    export namespace ApplicabilityConfig {
      export interface Scope {
        /**
         * A list of billable items that the credit grant can apply to. We currently only support metered billable items. Cannot be used in combination with `price_type` or `prices`.
         */
        billable_items?: Array<Scope.BillableItem>;

        /**
         * The price type that credit grants can apply to. We currently only support the `metered` price type. Cannot be used in combination with `prices`.
         */
        price_type?: 'metered';

        /**
         * A list of prices that the credit grant can apply to. We currently only support the `metered` prices. Cannot be used in combination with `price_type`. Limit 20 prices.
         */
        prices?: Array<Scope.Price>;

        /**
         * A list of rate cards that the credit grant can apply to. The credit grant applies to any metered item billed under one of these rate cards. Cannot be used in combination with `price_type`, `prices`, or `billable_items`.
         */
        rate_cards?: Array<Scope.RateCard>;
      }

      export namespace Scope {
        export interface BillableItem {
          /**
           * The billable item ID this credit grant should apply to.
           */
          id: string;
        }

        export interface Price {
          /**
           * The price ID this credit grant should apply to.
           */
          id: string;
        }

        export interface RateCard {
          /**
           * The rate card ID this credit grant should apply to.
           */
          id: string;
        }
      }
    }
  }
}
export namespace Billing {
  export interface CreditGrantRetrieveParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
export namespace Billing {
  export interface CreditGrantUpdateParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * The time when the billing credits created by this credit grant expire. If set to empty, the billing credits never expire.
     */
    expires_at?: Emptyable<number>;

    /**
     * Set of key-value pairs you can attach to an object. You can use this to store additional information about the object (for example, cost basis) in a structured format.
     */
    metadata?: MetadataParam;
  }
}
export namespace Billing {
  export interface CreditGrantListParams extends PaginationParams {
    /**
     * Only return credit grants for this customer.
     */
    customer?: string;

    /**
     * Only return credit grants for this account representing the customer.
     */
    customer_account?: string;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
export namespace Billing {
  export interface CreditGrantExpireParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
export namespace Billing {
  export interface CreditGrantVoidGrantParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
