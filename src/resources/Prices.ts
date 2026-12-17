// File generated from our OpenAPI spec

import {StripeResource} from '../StripeResource.js';
import {Product, DeletedProduct} from './Products.js';
import {
  MetadataParam,
  Decimal,
  OtherString,
  Emptyable,
  PaginationParams,
  RangeQueryParam,
  Metadata,
} from '../shared.js';
import {
  RequestOptions,
  ApiListPromise,
  Response,
  ApiSearchResultPromise,
} from '../lib.js';

export class PriceResource extends StripeResource {
  /**
   * Returns a list of your active prices, excluding [inline prices](https://docs.stripe.com/docs/products-prices/how-products-and-prices-work#inline-pricing). For the list of inactive prices, set active to false.
   */
  list(
    params?: PriceListParams,
    options?: RequestOptions
  ): ApiListPromise<Price> {
    return this._makeRequest('GET', '/v1/prices', params, options, {
      methodType: 'list',
      responseSchema: {
        kind: 'object',
        fields: {
          data: {
            kind: 'array',
            element: {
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
    }) as any;
  }
  /**
   * Creates a new [Price for an existing <a href="https://docs.stripe.com/api/products">Product](https://docs.stripe.com/api/prices). The Price can be recurring or one-time.
   */
  create(
    params: PriceCreateParams,
    options?: RequestOptions
  ): Promise<Response<Price>> {
    return this._makeRequest('POST', '/v1/prices', params, options, {
      requestSchema: {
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
                      flat_amount_decimal: {kind: 'decimal_string'},
                      unit_amount_decimal: {kind: 'decimal_string'},
                    },
                  },
                },
                unit_amount_decimal: {kind: 'decimal_string'},
              },
            },
          },
          tiers: {
            kind: 'array',
            element: {
              kind: 'object',
              fields: {
                flat_amount_decimal: {kind: 'decimal_string'},
                unit_amount_decimal: {kind: 'decimal_string'},
              },
            },
          },
          unit_amount_decimal: {kind: 'decimal_string'},
        },
      },
      responseSchema: {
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
    }) as any;
  }
  /**
   * Retrieves the price with the given ID.
   */
  retrieve(
    id: string,
    params?: PriceRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<Price>> {
    return this._makeRequest(
      'GET',
      `/v1/prices/${encodeURIComponent(id)}`,
      params,
      options,
      {
        responseSchema: {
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
      }
    ) as any;
  }
  /**
   * Updates the specified price by setting the values of the parameters passed. Any parameters not provided are left unchanged.
   */
  update(
    id: string,
    params?: PriceUpdateParams,
    options?: RequestOptions
  ): Promise<Response<Price>> {
    return this._makeRequest(
      'POST',
      `/v1/prices/${encodeURIComponent(id)}`,
      params,
      options,
      {
        responseSchema: {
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
      }
    ) as any;
  }
  /**
   * Search for prices you've previously created using Stripe's [Search Query Language](https://docs.stripe.com/docs/search#search-query-language).
   * Don't use search in read-after-write flows where strict consistency is necessary. Under normal operating
   * conditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up
   * to an hour behind during outages. Search functionality is not available to merchants in India.
   */
  search(
    params: PriceSearchParams,
    options?: RequestOptions
  ): ApiSearchResultPromise<Price> {
    return this._makeRequest('GET', '/v1/prices/search', params, options, {
      methodType: 'search',
      responseSchema: {
        kind: 'object',
        fields: {
          data: {
            kind: 'array',
            element: {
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
    }) as any;
  }
  serializeBatchCreate(
    params: Record<string, unknown> = {},
    options: {apiVersion?: string; stripeContext?: string} = {}
  ): string {
    const itemId = this._stripe._platformFunctions.uuid4();
    const stripeVersion =
      options.apiVersion || this._stripe.getApiField('version');

    const entry: Record<string, unknown> = {
      id: itemId,
      params: params,
      stripe_version: stripeVersion,
    };
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
  serializeBatchUpdate(
    price: string,
    params: Record<string, unknown> = {},
    options: {apiVersion?: string; stripeContext?: string} = {}
  ): string {
    const itemId = this._stripe._platformFunctions.uuid4();
    const stripeVersion =
      options.apiVersion || this._stripe.getApiField('version');

    const entry: Record<string, unknown> = {
      id: itemId,
      params: params,
      stripe_version: stripeVersion,
    };
    entry.path_params = {price: price};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
}
export interface Price {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'price';

  /**
   * Whether the price can be used for new purchases.
   */
  active: boolean;

  /**
   * Describes how to compute the price per period. Either `per_unit` or `tiered`. `per_unit` indicates that the fixed amount (specified in `unit_amount` or `unit_amount_decimal`) will be charged per unit in `quantity` (for prices with `usage_type=licensed`), or per unit of total usage (for prices with `usage_type=metered`). `tiered` indicates that the unit pricing will be computed using a tiering strategy as defined using the `tiers` and `tiers_mode` attributes.
   */
  billing_scheme: Price.BillingScheme;

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created: number;

  /**
   * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
   */
  currency: string;

  /**
   * Prices defined in each available currency option. Each key must be a three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html) and a [supported currency](https://stripe.com/docs/currencies).
   */
  currency_options?: {
    [key: string]: Price.CurrencyOptions;
  };

  /**
   * When set, provides configuration for the amount to be adjusted by the customer during Checkout Sessions and Payment Links.
   */
  custom_unit_amount: Price.CustomUnitAmount | null;

  /**
   * Always true for a deleted object
   */
  deleted?: void;

  /**
   * A custom identifier for this price, such as a SKU number or product code, that can be used to reference records from external systems.
   */
  external_reference?: string | null;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * A lookup key used to retrieve prices dynamically from a static string. This may be up to 200 characters.
   */
  lookup_key: string | null;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
   */
  metadata: Metadata;

  /**
   * Subscriptions using this price will be migrated to use the new referenced price.
   */
  migrate_to?: Price.MigrateTo | null;

  /**
   * A brief description of the price, hidden from customers.
   */
  nickname: string | null;

  /**
   * The ID of the product this price is associated with.
   */
  product: string | Product | DeletedProduct;

  /**
   * The recurring components of a price such as `interval` and `usage_type`.
   */
  recurring: Price.Recurring | null;

  /**
   * Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-codes-tax-behavior#set-default-tax-behavior) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.
   */
  tax_behavior: Price.TaxBehavior | null;

  /**
   * Each element represents a pricing tier. This parameter requires `billing_scheme` to be set to `tiered`. See also the documentation for `billing_scheme`.
   */
  tiers?: Array<Price.Tier>;

  /**
   * Defines if the tiering price should be `graduated` or `volume` based. In `volume`-based tiering, the maximum quantity within a period determines the per unit price. In `graduated` tiering, pricing can change as the quantity grows.
   */
  tiers_mode: Price.TiersMode | null;

  /**
   * Apply a transformation to the reported usage or set quantity before computing the amount billed. Cannot be combined with `tiers`.
   */
  transform_quantity: Price.TransformQuantity | null;

  /**
   * One of `one_time` or `recurring` depending on whether the price is for a one-time purchase or a recurring (subscription) purchase.
   */
  type: Price.Type;

  /**
   * The unit amount in cents (or local equivalent) to be charged, represented as a whole integer if possible. Only set if `billing_scheme=per_unit`.
   */
  unit_amount: number | null;

  /**
   * The unit amount in cents (or local equivalent) to be charged, represented as a decimal string with at most 12 decimal places. Only set if `billing_scheme=per_unit`.
   */
  unit_amount_decimal: Decimal | null;
}
export interface DeletedPrice {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'price';

  /**
   * Always true for a deleted object
   */
  deleted: true;
}
export namespace Price {
  export type BillingScheme = 'per_unit' | 'tiered' | OtherString;

  export interface CurrencyOptions {
    /**
     * When set, provides configuration for the amount to be adjusted by the customer during Checkout Sessions and Payment Links.
     */
    custom_unit_amount: CurrencyOptions.CustomUnitAmount | null;

    /**
     * Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-codes-tax-behavior#set-default-tax-behavior) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.
     */
    tax_behavior: CurrencyOptions.TaxBehavior | null;

    /**
     * Each element represents a pricing tier. This parameter requires `billing_scheme` to be set to `tiered`. See also the documentation for `billing_scheme`.
     */
    tiers?: Array<CurrencyOptions.Tier>;

    /**
     * The unit amount in cents (or local equivalent) to be charged, represented as a whole integer if possible. Only set if `billing_scheme=per_unit`.
     */
    unit_amount: number | null;

    /**
     * The unit amount in cents (or local equivalent) to be charged, represented as a decimal string with at most 12 decimal places. Only set if `billing_scheme=per_unit`.
     */
    unit_amount_decimal: Decimal | null;
  }

  export interface CustomUnitAmount {
    /**
     * The maximum unit amount the customer can specify for this item.
     */
    maximum: number | null;

    /**
     * The minimum unit amount the customer can specify for this item. Must be at least the minimum charge amount.
     */
    minimum: number | null;

    /**
     * The starting unit amount which can be updated by the customer.
     */
    preset: number | null;
  }

  export interface MigrateTo {
    /**
     * The behavior controlling at what point in the subscription lifecycle to migrate the price
     */
    behavior: 'at_cycle_end';

    /**
     * The unix timestamp after at which subscriptions will start to migrate to the new price.
     */
    effective_after: number;

    /**
     * The id of the price being migrated to
     */
    price: string;
  }

  export interface Recurring {
    /**
     * The frequency at which a subscription is billed. One of `day`, `week`, `month` or `year`.
     */
    interval: Recurring.Interval;

    /**
     * The number of intervals (specified in the `interval` attribute) between subscription billings. For example, `interval=month` and `interval_count=3` bills every 3 months.
     */
    interval_count: number;

    /**
     * The meter tracking the usage of a metered price
     */
    meter: string | null;

    /**
     * Default number of trial days when subscribing a customer to this price using [`trial_from_plan=true`](https://docs.stripe.com/api#create_subscription-trial_from_plan).
     */
    trial_period_days: number | null;

    /**
     * Configures how the quantity per period should be determined. Can be either `metered` or `licensed`. `licensed` automatically bills the `quantity` set when adding it to a subscription. `metered` bills the total usage reported for the period, such as meter events sent to the [meter](https://docs.stripe.com/api/billing/meter) attached to the price. Defaults to `licensed`.
     */
    usage_type: Recurring.UsageType;
  }

  export type TaxBehavior =
    | 'exclusive'
    | 'inclusive'
    | 'unspecified'
    | OtherString;

  export interface Tier {
    /**
     * Price for the entire tier.
     */
    flat_amount: number | null;

    /**
     * Same as `flat_amount`, but contains a decimal value with at most 12 decimal places.
     */
    flat_amount_decimal: Decimal | null;

    /**
     * Per unit price for units relevant to the tier.
     */
    unit_amount: number | null;

    /**
     * Same as `unit_amount`, but contains a decimal value with at most 12 decimal places.
     */
    unit_amount_decimal: Decimal | null;

    /**
     * Up to and including to this quantity will be contained in the tier.
     */
    up_to: number | null;
  }

  export type TiersMode = 'graduated' | 'volume' | OtherString;

  export interface TransformQuantity {
    /**
     * Divide usage by this number.
     */
    divide_by: number;

    /**
     * After division, either round the result `up` or `down`.
     */
    round: TransformQuantity.Round;
  }

  export type Type = 'one_time' | 'recurring' | OtherString;

  export namespace CurrencyOptions {
    export interface CustomUnitAmount {
      /**
       * The maximum unit amount the customer can specify for this item.
       */
      maximum: number | null;

      /**
       * The minimum unit amount the customer can specify for this item. Must be at least the minimum charge amount.
       */
      minimum: number | null;

      /**
       * The starting unit amount which can be updated by the customer.
       */
      preset: number | null;
    }

    export type TaxBehavior =
      | 'exclusive'
      | 'inclusive'
      | 'unspecified'
      | OtherString;

    export interface Tier {
      /**
       * Price for the entire tier.
       */
      flat_amount: number | null;

      /**
       * Same as `flat_amount`, but contains a decimal value with at most 12 decimal places.
       */
      flat_amount_decimal: Decimal | null;

      /**
       * Per unit price for units relevant to the tier.
       */
      unit_amount: number | null;

      /**
       * Same as `unit_amount`, but contains a decimal value with at most 12 decimal places.
       */
      unit_amount_decimal: Decimal | null;

      /**
       * Up to and including to this quantity will be contained in the tier.
       */
      up_to: number | null;
    }
  }

  export namespace Recurring {
    export type Interval = 'day' | 'month' | 'week' | 'year' | OtherString;

    export type UsageType = 'licensed' | 'metered' | OtherString;
  }

  export namespace TransformQuantity {
    export type Round = 'down' | 'up' | OtherString;
  }
}
export interface PriceCreateParams {
  /**
   * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
   */
  currency: string;

  /**
   * Whether the price can be used for new purchases. Defaults to `true`.
   */
  active?: boolean;

  /**
   * Describes how to compute the price per period. Either `per_unit` or `tiered`. `per_unit` indicates that the fixed amount (specified in `unit_amount` or `unit_amount_decimal`) will be charged per unit in `quantity` (for prices with `usage_type=licensed`), or per unit of total usage (for prices with `usage_type=metered`). `tiered` indicates that the unit pricing will be computed using a tiering strategy as defined using the `tiers` and `tiers_mode` attributes.
   */
  billing_scheme?: PriceCreateParams.BillingScheme;

  /**
   * Prices defined in each available currency option. Each key must be a three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html) and a [supported currency](https://stripe.com/docs/currencies).
   */
  currency_options?: {
    [key: string]: PriceCreateParams.CurrencyOptions;
  };

  /**
   * When set, provides configuration for the amount to be adjusted by the customer during Checkout Sessions and Payment Links.
   */
  custom_unit_amount?: PriceCreateParams.CustomUnitAmount;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * A custom identifier for this price, such as a SKU number or product code, that can be used to reference records from external systems.
   */
  external_reference?: string;

  /**
   * A lookup key used to retrieve prices dynamically from a static string. This may be up to 200 characters.
   */
  lookup_key?: string;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: MetadataParam;

  /**
   * A brief description of the price, hidden from customers.
   */
  nickname?: string;

  /**
   * The ID of the [Product](https://docs.stripe.com/api/products) that this [Price](https://docs.stripe.com/api/prices) will belong to.
   */
  product?: string;

  /**
   * These fields can be used to create a new product that this price will belong to.
   */
  product_data?: PriceCreateParams.ProductData;

  /**
   * The recurring components of a price such as `interval` and `usage_type`.
   */
  recurring?: PriceCreateParams.Recurring;

  /**
   * Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-codes-tax-behavior#set-default-tax-behavior) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.
   */
  tax_behavior?: PriceCreateParams.TaxBehavior;

  /**
   * Each element represents a pricing tier. This parameter requires `billing_scheme` to be set to `tiered`. See also the documentation for `billing_scheme`.
   */
  tiers?: Array<PriceCreateParams.Tier>;

  /**
   * Defines if the tiering price should be `graduated` or `volume` based. In `volume`-based tiering, the maximum quantity within a period determines the per unit price, in `graduated` tiering pricing can successively change as the quantity grows.
   */
  tiers_mode?: PriceCreateParams.TiersMode;

  /**
   * If set to true, will atomically remove the lookup key from the existing price, and assign it to this price.
   */
  transfer_lookup_key?: boolean;

  /**
   * Apply a transformation to the reported usage or set quantity before computing the billed price. Cannot be combined with `tiers`.
   */
  transform_quantity?: PriceCreateParams.TransformQuantity;

  /**
   * A positive integer in cents (or local equivalent) (or 0 for a free price) representing how much to charge. One of `unit_amount`, `unit_amount_decimal`, or `custom_unit_amount` is required, unless `billing_scheme=tiered`.
   */
  unit_amount?: number;

  /**
   * Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.
   */
  unit_amount_decimal?: Decimal;
}
export namespace PriceCreateParams {
  export type BillingScheme = 'per_unit' | 'tiered' | OtherString;

  export interface CurrencyOptions {
    /**
     * When set, provides configuration for the amount to be adjusted by the customer during Checkout Sessions and Payment Links.
     */
    custom_unit_amount?: CurrencyOptions.CustomUnitAmount;

    /**
     * Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-codes-tax-behavior#set-default-tax-behavior) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.
     */
    tax_behavior?: CurrencyOptions.TaxBehavior;

    /**
     * Each element represents a pricing tier. This parameter requires `billing_scheme` to be set to `tiered`. See also the documentation for `billing_scheme`.
     */
    tiers?: Array<CurrencyOptions.Tier>;

    /**
     * A positive integer in cents (or local equivalent) (or 0 for a free price) representing how much to charge.
     */
    unit_amount?: number;

    /**
     * Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.
     */
    unit_amount_decimal?: Decimal;
  }

  export interface CustomUnitAmount {
    /**
     * Pass in `true` to enable `custom_unit_amount`, otherwise omit `custom_unit_amount`.
     */
    enabled: boolean;

    /**
     * The maximum unit amount the customer can specify for this item.
     */
    maximum?: number;

    /**
     * The minimum unit amount the customer can specify for this item. Must be at least the minimum charge amount.
     */
    minimum?: number;

    /**
     * The starting unit amount which can be updated by the customer.
     */
    preset?: number;
  }

  export interface ProductData {
    /**
     * Whether the product is currently available for purchase. Defaults to `true`.
     */
    active?: boolean;

    /**
     * The identifier for the product. Must be unique. If not provided, an identifier will be randomly generated.
     */
    id?: string;

    /**
     * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
     */
    metadata?: MetadataParam;

    /**
     * The product's name, meant to be displayable to the customer.
     */
    name: string;

    /**
     * An arbitrary string to be displayed on your customer's credit card or bank statement. While most banks display this information consistently, some may display it incorrectly or not at all.
     *
     * This may be up to 22 characters. The statement description may not include `<`, `>`, `\`, `"`, `'` characters, and will appear on your customer's statement in capital letters. Non-ASCII characters are automatically stripped.
     */
    statement_descriptor?: string;

    /**
     * A [tax code](https://docs.stripe.com/tax/tax-categories) ID.
     */
    tax_code?: string;

    /**
     * Tax details for this product, including the [tax code](https://docs.stripe.com/tax/tax-codes) and an optional performance location.
     */
    tax_details?: ProductData.TaxDetails;

    /**
     * A label that represents units of this product. When set, this will be included in customers' receipts, invoices, Checkout, and the customer portal.
     */
    unit_label?: string;
  }

  export interface Recurring {
    /**
     * Specifies billing frequency. Either `day`, `week`, `month` or `year`.
     */
    interval: Recurring.Interval;

    /**
     * The number of intervals between subscription billings. For example, `interval=month` and `interval_count=3` bills every 3 months. Maximum of three years interval allowed (3 years, 36 months, or 156 weeks).
     */
    interval_count?: number;

    /**
     * The meter tracking the usage of a metered price
     */
    meter?: string;

    /**
     * Default number of trial days when subscribing a customer to this price using [`trial_from_plan=true`](https://docs.stripe.com/api#create_subscription-trial_from_plan).
     */
    trial_period_days?: number;

    /**
     * Configures how the quantity per period should be determined. Can be either `metered` or `licensed`. `licensed` automatically bills the `quantity` set when adding it to a subscription. `metered` bills the total usage reported for the period, such as meter events sent to the [meter](https://docs.stripe.com/api/billing/meter) attached to the price. Defaults to `licensed`.
     */
    usage_type?: Recurring.UsageType;
  }

  export type TaxBehavior =
    | 'exclusive'
    | 'inclusive'
    | 'unspecified'
    | OtherString;

  export interface Tier {
    /**
     * The flat billing amount for an entire tier, regardless of the number of units in the tier.
     */
    flat_amount?: number;

    /**
     * Same as `flat_amount`, but accepts a decimal value representing an integer in the minor units of the currency. Only one of `flat_amount` and `flat_amount_decimal` can be set.
     */
    flat_amount_decimal?: Decimal;

    /**
     * The per unit billing amount for each individual unit for which this tier applies.
     */
    unit_amount?: number;

    /**
     * Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.
     */
    unit_amount_decimal?: Decimal;

    /**
     * Specifies the upper bound of this tier. The lower bound of a tier is the upper bound of the previous tier adding one. Use `inf` to define a fallback tier.
     */
    up_to: 'inf' | number;
  }

  export type TiersMode = 'graduated' | 'volume' | OtherString;

  export interface TransformQuantity {
    /**
     * Divide usage by this number.
     */
    divide_by: number;

    /**
     * After division, either round the result `up` or `down`.
     */
    round: TransformQuantity.Round;
  }

  export namespace CurrencyOptions {
    export interface CustomUnitAmount {
      /**
       * Pass in `true` to enable `custom_unit_amount`, otherwise omit `custom_unit_amount`.
       */
      enabled: boolean;

      /**
       * The maximum unit amount the customer can specify for this item.
       */
      maximum?: number;

      /**
       * The minimum unit amount the customer can specify for this item. Must be at least the minimum charge amount.
       */
      minimum?: number;

      /**
       * The starting unit amount which can be updated by the customer.
       */
      preset?: number;
    }

    export type TaxBehavior =
      | 'exclusive'
      | 'inclusive'
      | 'unspecified'
      | OtherString;

    export interface Tier {
      /**
       * The flat billing amount for an entire tier, regardless of the number of units in the tier.
       */
      flat_amount?: number;

      /**
       * Same as `flat_amount`, but accepts a decimal value representing an integer in the minor units of the currency. Only one of `flat_amount` and `flat_amount_decimal` can be set.
       */
      flat_amount_decimal?: Decimal;

      /**
       * The per unit billing amount for each individual unit for which this tier applies.
       */
      unit_amount?: number;

      /**
       * Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.
       */
      unit_amount_decimal?: Decimal;

      /**
       * Specifies the upper bound of this tier. The lower bound of a tier is the upper bound of the previous tier adding one. Use `inf` to define a fallback tier.
       */
      up_to: 'inf' | number;
    }
  }

  export namespace ProductData {
    export interface TaxDetails {
      /**
       * A tax location ID. Depending on the [tax code](https://docs.stripe.com/tax/tax-codes), this is required, optional, or not supported.
       */
      performance_location?: string;

      /**
       * A [tax code](https://docs.stripe.com/tax/tax-categories) ID.
       */
      tax_code?: Emptyable<string>;
    }
  }

  export namespace Recurring {
    export type Interval = 'day' | 'month' | 'week' | 'year' | OtherString;

    export type UsageType = 'licensed' | 'metered' | OtherString;
  }

  export namespace TransformQuantity {
    export type Round = 'down' | 'up' | OtherString;
  }
}
export interface PriceRetrieveParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface PriceUpdateParams {
  /**
   * Whether the price can be used for new purchases. Defaults to `true`.
   */
  active?: boolean;

  /**
   * Prices defined in each available currency option. Each key must be a three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html) and a [supported currency](https://stripe.com/docs/currencies).
   */
  currency_options?: Emptyable<{
    [key: string]: PriceUpdateParams.CurrencyOptions;
  }>;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * A custom identifier for this price, such as a SKU number or product code, that can be used to reference records from external systems.
   */
  external_reference?: Emptyable<string>;

  /**
   * A lookup key used to retrieve prices dynamically from a static string. This may be up to 200 characters.
   */
  lookup_key?: string;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: Emptyable<MetadataParam>;

  /**
   * If specified, subscriptions using this price will be updated to use the new referenced price.
   */
  migrate_to?: Emptyable<PriceUpdateParams.MigrateTo>;

  /**
   * A brief description of the price, hidden from customers.
   */
  nickname?: string;

  /**
   * Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-codes-tax-behavior#set-default-tax-behavior) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.
   */
  tax_behavior?: PriceUpdateParams.TaxBehavior;

  /**
   * If set to true, will atomically remove the lookup key from the existing price, and assign it to this price.
   */
  transfer_lookup_key?: boolean;
}
export namespace PriceUpdateParams {
  export interface CurrencyOptions {
    /**
     * When set, provides configuration for the amount to be adjusted by the customer during Checkout Sessions and Payment Links.
     */
    custom_unit_amount?: CurrencyOptions.CustomUnitAmount;

    /**
     * Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-codes-tax-behavior#set-default-tax-behavior) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.
     */
    tax_behavior?: CurrencyOptions.TaxBehavior;

    /**
     * Each element represents a pricing tier. This parameter requires `billing_scheme` to be set to `tiered`. See also the documentation for `billing_scheme`.
     */
    tiers?: Array<CurrencyOptions.Tier>;

    /**
     * A positive integer in cents (or local equivalent) (or 0 for a free price) representing how much to charge.
     */
    unit_amount?: number;

    /**
     * Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.
     */
    unit_amount_decimal?: Decimal;
  }

  export interface MigrateTo {
    /**
     * The behavior controlling the point in the subscription lifecycle after which to migrate the price. Currently must be `at_cycle_end`.
     */
    behavior: 'at_cycle_end';

    /**
     * The time after which subscriptions should start using the new price.
     */
    effective_after?: number;

    /**
     * The ID of the price object.
     */
    price: string;
  }

  export type TaxBehavior =
    | 'exclusive'
    | 'inclusive'
    | 'unspecified'
    | OtherString;

  export namespace CurrencyOptions {
    export interface CustomUnitAmount {
      /**
       * Pass in `true` to enable `custom_unit_amount`, otherwise omit `custom_unit_amount`.
       */
      enabled: boolean;

      /**
       * The maximum unit amount the customer can specify for this item.
       */
      maximum?: number;

      /**
       * The minimum unit amount the customer can specify for this item. Must be at least the minimum charge amount.
       */
      minimum?: number;

      /**
       * The starting unit amount which can be updated by the customer.
       */
      preset?: number;
    }

    export type TaxBehavior =
      | 'exclusive'
      | 'inclusive'
      | 'unspecified'
      | OtherString;

    export interface Tier {
      /**
       * The flat billing amount for an entire tier, regardless of the number of units in the tier.
       */
      flat_amount?: number;

      /**
       * Same as `flat_amount`, but accepts a decimal value representing an integer in the minor units of the currency. Only one of `flat_amount` and `flat_amount_decimal` can be set.
       */
      flat_amount_decimal?: Decimal;

      /**
       * The per unit billing amount for each individual unit for which this tier applies.
       */
      unit_amount?: number;

      /**
       * Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.
       */
      unit_amount_decimal?: Decimal;

      /**
       * Specifies the upper bound of this tier. The lower bound of a tier is the upper bound of the previous tier adding one. Use `inf` to define a fallback tier.
       */
      up_to: 'inf' | number;
    }
  }
}
export interface PriceListParams extends PaginationParams {
  /**
   * Only return prices that are active or inactive (e.g., pass `false` to list all inactive prices).
   */
  active?: boolean;

  /**
   * A filter on the list, based on the object `created` field. The value can be a string with an integer Unix timestamp, or it can be a dictionary with a number of different query options.
   */
  created?: RangeQueryParam | number;

  /**
   * Only return prices for the given currency.
   */
  currency?: string;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Only return the price with these lookup_keys, if any exist. You can specify up to 10 lookup_keys.
   */
  lookup_keys?: Array<string>;

  /**
   * Only return prices for the given product.
   */
  product?: string;

  /**
   * Only return prices with these recurring fields.
   */
  recurring?: PriceListParams.Recurring;

  /**
   * Only return prices of type `recurring` or `one_time`.
   */
  type?: PriceListParams.Type;
}
export namespace PriceListParams {
  export interface Recurring {
    /**
     * Filter by billing frequency. Either `day`, `week`, `month` or `year`.
     */
    interval?: Recurring.Interval;

    /**
     * Filter by the price's meter.
     */
    meter?: string;

    /**
     * Filter by the usage type for this price. Can be either `metered` or `licensed`.
     */
    usage_type?: Recurring.UsageType;
  }

  export type Type = 'one_time' | 'recurring' | OtherString;

  export namespace Recurring {
    export type Interval = 'day' | 'month' | 'week' | 'year' | OtherString;

    export type UsageType = 'licensed' | 'metered' | OtherString;
  }
}
export interface PriceSearchParams {
  /**
   * The search query string. See [search query language](https://docs.stripe.com/search#search-query-language) and the list of supported [query fields for prices](https://docs.stripe.com/search#query-fields-for-prices).
   */
  query: string;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.
   */
  limit?: number;

  /**
   * A cursor for pagination across multiple pages of results. Don't include this parameter on the first call. Use the next_page value returned in a previous response to request subsequent results.
   */
  page?: string;
}
export interface PriceSerializeBatchCreateParams {}
export interface PriceSerializeBatchUpdateParams {}
