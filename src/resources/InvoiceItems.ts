// File generated from our OpenAPI spec

import {StripeResource} from '../StripeResource.js';
import {Discount, DeletedDiscount} from './Discounts.js';
import {Customer, DeletedCustomer} from './Customers.js';
import {Invoice} from './Invoices.js';
import {Margin} from './Margins.js';
import {TaxRate} from './TaxRates.js';
import {Price} from './Prices.js';
import * as TestHelpers from './TestHelpers/index.js';
import {
  Emptyable,
  MetadataParam,
  Decimal,
  OtherString,
  PaginationParams,
  RangeQueryParam,
  Metadata,
} from '../shared.js';
import {RequestOptions, Response, ApiListPromise} from '../lib.js';

export class InvoiceItemResource extends StripeResource {
  /**
   * Deletes an invoice item, removing it from an invoice. Deleting invoice items is only possible when they're not attached to invoices, or if it's attached to a draft invoice.
   */
  del(
    id: string,
    params?: InvoiceItemDeleteParams,
    options?: RequestOptions
  ): Promise<Response<DeletedInvoiceItem>> {
    return this._makeRequest(
      'DELETE',
      `/v1/invoiceitems/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Retrieves the invoice item with the given ID.
   */
  retrieve(
    id: string,
    params?: InvoiceItemRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<InvoiceItem>> {
    return this._makeRequest(
      'GET',
      `/v1/invoiceitems/${encodeURIComponent(id)}`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            pricing: {
              kind: 'nullable',
              inner: {
                kind: 'object',
                fields: {
                  unit_amount_decimal: {
                    kind: 'nullable',
                    inner: {kind: 'decimal_string'},
                  },
                },
              },
            },
            quantity_decimal: {kind: 'decimal_string'},
          },
        },
      }
    ) as any;
  }
  /**
   * Updates the amount or description of an invoice item on an upcoming invoice. Updating an invoice item is only possible before the invoice it's attached to is closed.
   */
  update(
    id: string,
    params?: InvoiceItemUpdateParams,
    options?: RequestOptions
  ): Promise<Response<InvoiceItem>> {
    return this._makeRequest(
      'POST',
      `/v1/invoiceitems/${encodeURIComponent(id)}`,
      params,
      options,
      {
        requestSchema: {
          kind: 'object',
          fields: {
            price_data: {
              kind: 'object',
              fields: {unit_amount_decimal: {kind: 'decimal_string'}},
            },
            quantity_decimal: {kind: 'decimal_string'},
            unit_amount_decimal: {kind: 'decimal_string'},
          },
        },
        responseSchema: {
          kind: 'object',
          fields: {
            pricing: {
              kind: 'nullable',
              inner: {
                kind: 'object',
                fields: {
                  unit_amount_decimal: {
                    kind: 'nullable',
                    inner: {kind: 'decimal_string'},
                  },
                },
              },
            },
            quantity_decimal: {kind: 'decimal_string'},
          },
        },
      }
    ) as any;
  }
  /**
   * Returns a list of your invoice items. Invoice items are returned sorted by creation date, with the most recently created invoice items appearing first.
   */
  list(
    params?: InvoiceItemListParams,
    options?: RequestOptions
  ): ApiListPromise<InvoiceItem> {
    return this._makeRequest('GET', '/v1/invoiceitems', params, options, {
      methodType: 'list',
      responseSchema: {
        kind: 'object',
        fields: {
          data: {
            kind: 'array',
            element: {
              kind: 'object',
              fields: {
                pricing: {
                  kind: 'nullable',
                  inner: {
                    kind: 'object',
                    fields: {
                      unit_amount_decimal: {
                        kind: 'nullable',
                        inner: {kind: 'decimal_string'},
                      },
                    },
                  },
                },
                quantity_decimal: {kind: 'decimal_string'},
              },
            },
          },
        },
      },
    }) as any;
  }
  /**
   * Creates an item to be added to a draft invoice (up to 250 items per invoice). If no invoice is specified, the item will be on the next invoice created for the customer specified.
   */
  create(
    params?: InvoiceItemCreateParams,
    options?: RequestOptions
  ): Promise<Response<InvoiceItem>> {
    return this._makeRequest('POST', '/v1/invoiceitems', params, options, {
      requestSchema: {
        kind: 'object',
        fields: {
          price_data: {
            kind: 'object',
            fields: {unit_amount_decimal: {kind: 'decimal_string'}},
          },
          quantity_decimal: {kind: 'decimal_string'},
          unit_amount_decimal: {kind: 'decimal_string'},
        },
      },
      responseSchema: {
        kind: 'object',
        fields: {
          pricing: {
            kind: 'nullable',
            inner: {
              kind: 'object',
              fields: {
                unit_amount_decimal: {
                  kind: 'nullable',
                  inner: {kind: 'decimal_string'},
                },
              },
            },
          },
          quantity_decimal: {kind: 'decimal_string'},
        },
      },
    }) as any;
  }
  serializeBatchDelete(
    invoiceitem: string,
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
    entry.path_params = {invoiceitem: invoiceitem};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
  serializeBatchUpdate(
    invoiceitem: string,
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
    entry.path_params = {invoiceitem: invoiceitem};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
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
}
export interface InvoiceItem {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'invoiceitem';

  /**
   * Amount (in the `currency` specified) of the invoice item. This should always be equal to `unit_amount * quantity`.
   */
  amount: number;

  /**
   * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
   */
  currency: string;

  /**
   * The ID of the customer to bill for this invoice item.
   */
  customer: string | Customer | DeletedCustomer;

  /**
   * The ID of the account to bill for this invoice item.
   */
  customer_account: string | null;

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  date: number;

  /**
   * Always true for a deleted object
   */
  deleted?: void;

  /**
   * An arbitrary string attached to the object. Often useful for displaying to users.
   */
  description: string | null;

  /**
   * If true, discounts will apply to this invoice item. Always false for prorations.
   */
  discountable: boolean;

  /**
   * The discounts which apply to the invoice item. Item discounts are applied before invoice discounts. Use `expand[]=discounts` to expand each discount.
   */
  discounts: Array<string | Discount> | null;

  /**
   * Array of field names that can't be modified. Attempting to update a frozen field returns an error.
   */
  frozen_fields?: Array<InvoiceItem.FrozenField>;

  /**
   * The ID of the invoice this invoice item belongs to.
   */
  invoice: string | Invoice | null;

  /**
   * The rules that control when this invoice item is eligible for invoicing. All rules must be satisfied for the item to be invoiced.
   */
  invoicing_rules?: Array<InvoiceItem.InvoicingRule>;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  managed_payments?: InvoiceItem.ManagedPayments | null;

  /**
   * The margins which apply to the invoice item. When set, the `default_margins` on the invoice do not apply to this invoice item.
   */
  margins?: Array<string | Margin> | null;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
   */
  metadata: Metadata | null;

  /**
   * The amount after discounts, but before credits and taxes. This field is `null` for `discountable=true` items.
   */
  net_amount?: number;

  /**
   * The parent that generated this invoice item.
   */
  parent: InvoiceItem.Parent | null;

  period: InvoiceItem.Period;

  /**
   * The pricing information of the invoice item.
   */
  pricing: InvoiceItem.Pricing | null;

  /**
   * Whether the invoice item was created automatically as a proration adjustment when the customer switched plans.
   */
  proration: boolean;

  proration_details?: InvoiceItem.ProrationDetails;

  /**
   * Quantity of units for the invoice item in integer format, with any decimal precision truncated. For the item's full-precision decimal quantity, use `quantity_decimal`. This field will be deprecated in favor of `quantity_decimal` in a future version. If the invoice item is a proration, the quantity of the subscription that the proration was computed for.
   */
  quantity: number;

  /**
   * Non-negative decimal with at most 12 decimal places. The quantity of units for the invoice item.
   */
  quantity_decimal: Decimal;

  /**
   * The tax rates which apply to the invoice item. When set, the `default_tax_rates` on the invoice do not apply to this invoice item.
   */
  tax_rates: Array<TaxRate> | null;

  /**
   * ID of the test clock this invoice item belongs to.
   */
  test_clock: string | TestHelpers.TestClock | null;
}
export interface DeletedInvoiceItem {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'invoiceitem';

  /**
   * Always true for a deleted object
   */
  deleted: true;
}
export namespace InvoiceItem {
  export type FrozenField = 'discounts' | 'pricing' | 'quantity' | OtherString;

  export interface InvoicingRule {
    /**
     * The type of invoicing rule.
     */
    type: InvoicingRule.Type;
  }

  export interface ManagedPayments {
    /**
     * Set to `true` to enable [Managed Payments](https://docs.stripe.com/payments/managed-payments), Stripe's merchant of record solution, for this session.
     */
    enabled: boolean;
  }

  export interface Parent {
    /**
     * Details about the contract that generated this invoice item
     */
    contract_details?: Parent.ContractDetails | null;

    /**
     * Details about the pricing plan subscription that generated this invoice item
     */
    pricing_plan_subscription_details?: Parent.PricingPlanSubscriptionDetails | null;

    /**
     * Details about the rate card subscription that generated this invoice item
     */
    rate_card_subscription_details?: Parent.RateCardSubscriptionDetails | null;

    /**
     * Details about the subscription schedule that generated this invoice item
     */
    schedule_details?: Parent.ScheduleDetails | null;

    /**
     * Details about the subscription that generated this invoice item
     */
    subscription_details: Parent.SubscriptionDetails | null;

    /**
     * The type of parent that generated this invoice item
     */
    type: Parent.Type;
  }

  export interface Period {
    /**
     * The end of the period, which must be greater than or equal to the start. This value is inclusive.
     */
    end: number;

    /**
     * The start of the period. This value is inclusive.
     */
    start: number;
  }

  export interface Pricing {
    license_fee_details?: Pricing.LicenseFeeDetails;

    price_details?: Pricing.PriceDetails;

    rate_card_custom_pricing_unit_overage_rate_details?: Pricing.RateCardCustomPricingUnitOverageRateDetails;

    rate_card_rate_details?: Pricing.RateCardRateDetails;

    /**
     * The type of the pricing details.
     */
    type: Pricing.Type;

    /**
     * The unit amount (in the `currency` specified) of the item which contains a decimal value with at most 12 decimal places.
     */
    unit_amount_decimal: Decimal | null;
  }

  export interface ProrationDetails {
    /**
     * For a credit proration, links to the debit that the credit applies to. The reference is to an invoice item if the debit was pending when the credit was created, and to invoice line items if the debit was already invoiced.
     */
    credited_items: ProrationDetails.CreditedItems | null;

    /**
     * Discount amounts applied when the proration was created. This field is only populated for prorations created from subscriptions with `billing_mode=flexible`.
     */
    discount_amounts: Array<ProrationDetails.DiscountAmount>;
  }

  export namespace InvoicingRule {
    export type Type = 'defer_until_credited_items_resolved' | OtherString;
  }

  export namespace Parent {
    export interface ContractDetails {
      /**
       * The contract that generated this invoice item
       */
      contract: string;

      /**
       * The saved source term followed by applied override terms, or null when references were not recorded.
       */
      terms: Array<ContractDetails.Term> | null;
    }

    export interface PricingPlanSubscriptionDetails {
      /**
       * The pricing plan subscription that manages this charge
       */
      pricing_plan_subscription: string;

      /**
       * The pricing plan version at the time this charge was generated
       */
      pricing_plan_version: string;
    }

    export interface RateCardSubscriptionDetails {
      /**
       * The rate card subscription that generated this invoice item
       */
      rate_card_subscription: string;

      /**
       * The rate card version that generated this invoice item
       */
      rate_card_version: string;
    }

    export interface ScheduleDetails {
      /**
       * The subscription schedule that generated this invoice item
       */
      schedule: string;

      /**
       * The subscription associated with this schedule
       */
      subscription: string | null;
    }

    export interface SubscriptionDetails {
      /**
       * The subscription that generated this invoice item
       */
      subscription: string;

      /**
       * The subscription item that generated this invoice item
       */
      subscription_item?: string;
    }

    export type Type =
      | 'contract_details'
      | 'pricing_plan_subscription_details'
      | 'rate_card_subscription_details'
      | 'schedule_details'
      | 'subscription_details'
      | OtherString;

    export namespace ContractDetails {
      export interface Term {
        /**
         * Whether the term supplies the source price or an applied override.
         */
        role: Term.Role;

        /**
         * The contract term applied to this item.
         */
        term: string;
      }

      export namespace Term {
        export type Role = 'override' | 'source' | OtherString;
      }
    }
  }

  export namespace Pricing {
    export interface LicenseFeeDetails {
      /**
       * The ID of the license fee this item is associated with
       */
      license_fee: string;

      /**
       * The version of the license fee this item is associated with
       */
      license_fee_version: string;

      /**
       * The ID of the licensed item this item is associated with
       */
      licensed_item: string;
    }

    export interface PriceDetails {
      /**
       * The ID of the price this item is associated with.
       */
      price: string | Price;

      /**
       * The ID of the product this item is associated with.
       */
      product: string;
    }

    export interface RateCardCustomPricingUnitOverageRateDetails {
      /**
       * The ID of the custom pricing unit this item is associated with
       */
      custom_pricing_unit: string;

      /**
       * The ID of the custom pricing unit overage rate this item is associated with
       */
      custom_pricing_unit_overage_rate: string;

      /**
       * The ID of the one-time item this custom pricing unit overage rate is associated with
       */
      one_time_item: string;

      /**
       * The ID of the rate card this item is associated with
       */
      rate_card: string;
    }

    export interface RateCardRateDetails {
      /**
       * The ID of billable item this item is associated with
       */
      metered_item: string;

      /**
       * The ID of the rate card this item is associated with
       */
      rate_card: string;

      /**
       * The ID of the rate card rate this item is associated with
       */
      rate_card_rate: string;
    }

    export type Type =
      | 'license_fee_details'
      | 'price_details'
      | 'rate_card_custom_pricing_unit_overage_rate_details'
      | 'rate_card_rate_details'
      | OtherString;
  }

  export namespace ProrationDetails {
    export interface CreditedItems {
      /**
       * When `type` is `invoice_item`, the invoice item id for the debited invoice item corresponding to this credit proration.
       */
      invoice_item?: string;

      invoice_line_item_details?: CreditedItems.InvoiceLineItemDetails;

      /**
       * Whether the credit references a pending invoice item or one or more invoice line items on an invoice.
       */
      type: CreditedItems.Type;
    }

    export interface DiscountAmount {
      /**
       * The amount, in cents (or local equivalent), of the discount.
       */
      amount: number;

      /**
       * The discount that was applied to get this discount amount.
       */
      discount: string | Discount | DeletedDiscount;
    }

    export namespace CreditedItems {
      export interface InvoiceLineItemDetails {
        /**
         * The invoice id for the debited line item(s).
         */
        invoice: string;

        /**
         * IDs of the debited invoice line item(s) on the invoice that correspond to the credit proration.
         */
        invoice_line_items: Array<string>;
      }

      export type Type = 'invoice_item' | 'invoice_line_items' | OtherString;
    }
  }
}
export interface InvoiceItemCreateParams {
  /**
   * The integer amount in cents (or local equivalent) of the charge to be applied to the upcoming invoice. Passing in a negative `amount` will reduce the `amount_due` on the invoice.
   */
  amount?: number;

  /**
   * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
   */
  currency?: string;

  /**
   * The ID of the customer to bill for this invoice item.
   */
  customer?: string;

  /**
   * The ID of the account representing the customer to bill for this invoice item.
   */
  customer_account?: string;

  /**
   * An arbitrary string which you can attach to the invoice item. The description is displayed in the invoice for easy tracking.
   */
  description?: string;

  /**
   * Controls whether discounts apply to this invoice item. Defaults to false for prorations or negative invoice items, and true for all other invoice items.
   */
  discountable?: boolean;

  /**
   * The coupons and promotion codes to redeem into discounts for the invoice item or invoice line item.
   */
  discounts?: Emptyable<Array<InvoiceItemCreateParams.Discount>>;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * The ID of an existing invoice to add this invoice item to. For subscription invoices, when left blank, the invoice item will be added to the next upcoming scheduled invoice. For standalone invoices, the invoice item won't be automatically added unless you pass `pending_invoice_item_behavior: 'include'` when creating the invoice. This is useful when adding invoice items in response to an invoice.created webhook. You can only add invoice items to draft invoices and there is a maximum of 250 items per invoice.
   */
  invoice?: string;

  /**
   * Settings for Managed Payments for this invoice item.
   */
  managed_payments?: InvoiceItemCreateParams.ManagedPayments;

  /**
   * The ids of the margins to apply to the invoice item. When set, the `default_margins` on the invoice do not apply to this invoice item.
   */
  margins?: Array<string>;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: Emptyable<MetadataParam>;

  /**
   * The period associated with this invoice item. When set to different values, the period will be rendered on the invoice. If you have [Stripe Revenue Recognition](https://docs.stripe.com/revenue-recognition) enabled, the period will be used to recognize and defer revenue. See the [Revenue Recognition documentation](https://docs.stripe.com/revenue-recognition/methodology/subscriptions-and-invoicing) for details.
   */
  period?: InvoiceItemCreateParams.Period;

  /**
   * Data used to generate a new [Price](https://docs.stripe.com/api/prices) object inline.
   */
  price_data?: InvoiceItemCreateParams.PriceData;

  /**
   * The pricing information for the invoice item.
   */
  pricing?: InvoiceItemCreateParams.Pricing;

  /**
   * Non-negative integer. The quantity of units for the invoice item. Use `quantity_decimal` instead to provide decimal precision. This field will be deprecated in favor of `quantity_decimal` in a future version.
   */
  quantity?: number;

  /**
   * Non-negative decimal with at most 12 decimal places. The quantity of units for the invoice item.
   */
  quantity_decimal?: Decimal;

  /**
   * The ID of a subscription to add this invoice item to. When left blank, the invoice item is added to the next upcoming scheduled invoice. When set, scheduled invoices for subscriptions other than the specified subscription will ignore the invoice item. Use this when you want to express that an invoice item has been accrued within the context of a particular subscription. You can use this parameter with either `customer` or `customer_account`. The subscription must belong to the customer you specify.
   */
  subscription?: string;

  /**
   * Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-categories-tax-behavior#setting-a-default-tax-behavior-(recommended)) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.
   */
  tax_behavior?: InvoiceItemCreateParams.TaxBehavior;

  /**
   * A [tax code](https://docs.stripe.com/tax/tax-categories) ID.
   */
  tax_code?: Emptyable<string>;

  /**
   * The tax rates which apply to the invoice item. When set, the `default_tax_rates` on the invoice do not apply to this invoice item.
   */
  tax_rates?: Array<string>;

  /**
   * The decimal unit amount in cents (or local equivalent) of the charge to be applied to the upcoming invoice. This `unit_amount_decimal` will be multiplied by the quantity to get the full amount. Passing in a negative `unit_amount_decimal` will reduce the `amount_due` on the invoice. Accepts at most 12 decimal places.
   */
  unit_amount_decimal?: Decimal;
}
export namespace InvoiceItemCreateParams {
  export interface Discount {
    /**
     * ID of the coupon to create a new discount for.
     */
    coupon?: string;

    /**
     * ID of an existing discount on the object (or one of its ancestors) to reuse.
     */
    discount?: string;

    /**
     * Details to determine how long the discount should be applied for.
     */
    discount_end?: Discount.DiscountEnd;

    /**
     * ID of the promotion code to create a new discount for.
     */
    promotion_code?: string;
  }

  export interface ManagedPayments {
    /**
     * Set to `true` to enable [Managed Payments](https://docs.stripe.com/payments/managed-payments), Stripe's merchant of record solution.
     */
    enabled?: boolean;
  }

  export interface Period {
    /**
     * The end of the period, which must be greater than or equal to the start. This value is inclusive.
     */
    end: number;

    /**
     * The start of the period. This value is inclusive.
     */
    start: number;
  }

  export interface PriceData {
    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    currency: string;

    /**
     * The ID of the [Product](https://docs.stripe.com/api/products) that this [Price](https://docs.stripe.com/api/prices) will belong to.
     */
    product: string;

    /**
     * Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-categories-tax-behavior#setting-a-default-tax-behavior-(recommended)) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.
     */
    tax_behavior?: PriceData.TaxBehavior;

    /**
     * A positive integer in cents (or local equivalent) (or 0 for a free price) representing how much to charge.
     */
    unit_amount?: number;

    /**
     * Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.
     */
    unit_amount_decimal?: Decimal;
  }

  export interface Pricing {
    /**
     * The ID of the price object.
     */
    price?: string;
  }

  export type TaxBehavior =
    | 'exclusive'
    | 'inclusive'
    | 'unspecified'
    | OtherString;

  export namespace Discount {
    export interface DiscountEnd {
      /**
       * Time span for the redeemed discount.
       */
      duration?: DiscountEnd.Duration;

      /**
       * A precise Unix timestamp for the discount to end. Must be in the future.
       */
      timestamp?: number;

      /**
       * The type of calculation made to determine when the discount ends.
       */
      type: DiscountEnd.Type;
    }

    export namespace DiscountEnd {
      export interface Duration {
        /**
         * Specifies a type of interval unit. Either `day`, `week`, `month` or `year`.
         */
        interval: Duration.Interval;

        /**
         * The number of intervals, as an whole number greater than 0. Stripe multiplies this by the interval type to get the overall duration.
         */
        interval_count: number;
      }

      export type Type = 'duration' | 'timestamp' | OtherString;

      export namespace Duration {
        export type Interval = 'day' | 'month' | 'week' | 'year' | OtherString;
      }
    }
  }

  export namespace PriceData {
    export type TaxBehavior =
      | 'exclusive'
      | 'inclusive'
      | 'unspecified'
      | OtherString;
  }
}
export interface InvoiceItemRetrieveParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface InvoiceItemUpdateParams {
  /**
   * The integer amount in cents (or local equivalent) of the charge to be applied to the upcoming invoice. If you want to apply a credit to the customer's account, pass a negative amount.
   */
  amount?: number;

  /**
   * An arbitrary string which you can attach to the invoice item. The description is displayed in the invoice for easy tracking.
   */
  description?: string;

  /**
   * Controls whether discounts apply to this invoice item. Defaults to false for prorations or negative invoice items, and true for all other invoice items. Cannot be set to true for prorations.
   */
  discountable?: boolean;

  /**
   * The coupons, promotion codes & existing discounts which apply to the invoice item or invoice line item. Item discounts are applied before invoice discounts. Pass an empty string to remove previously-defined discounts.
   */
  discounts?: Emptyable<Array<InvoiceItemUpdateParams.Discount>>;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Pass an empty string to remove previously-defined invoicing rules. Setting invoicing rules is not supported.
   */
  invoicing_rules?: '';

  /**
   * The ids of the margins to apply to the invoice item. When set, the `default_margins` on the invoice do not apply to this invoice item.
   */
  margins?: Emptyable<Array<string>>;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: Emptyable<MetadataParam>;

  /**
   * The period associated with this invoice item. When set to different values, the period will be rendered on the invoice. If you have [Stripe Revenue Recognition](https://docs.stripe.com/revenue-recognition) enabled, the period will be used to recognize and defer revenue. See the [Revenue Recognition documentation](https://docs.stripe.com/revenue-recognition/methodology/subscriptions-and-invoicing) for details.
   */
  period?: InvoiceItemUpdateParams.Period;

  /**
   * Data used to generate a new [Price](https://docs.stripe.com/api/prices) object inline.
   */
  price_data?: InvoiceItemUpdateParams.PriceData;

  /**
   * The pricing information for the invoice item.
   */
  pricing?: InvoiceItemUpdateParams.Pricing;

  /**
   * Non-negative integer. The quantity of units for the invoice item. Use `quantity_decimal` instead to provide decimal precision. This field will be deprecated in favor of `quantity_decimal` in a future version.
   */
  quantity?: number;

  /**
   * Non-negative decimal with at most 12 decimal places. The quantity of units for the line item.
   */
  quantity_decimal?: Decimal;

  /**
   * Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-categories-tax-behavior#setting-a-default-tax-behavior-(recommended)) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.
   */
  tax_behavior?: InvoiceItemUpdateParams.TaxBehavior;

  /**
   * A [tax code](https://docs.stripe.com/tax/tax-categories) ID.
   */
  tax_code?: Emptyable<string>;

  /**
   * The tax rates which apply to the invoice item. When set, the `default_tax_rates` on the invoice do not apply to this invoice item. Pass an empty string to remove previously-defined tax rates.
   */
  tax_rates?: Emptyable<Array<string>>;

  /**
   * The decimal unit amount in cents (or local equivalent) of the charge to be applied to the upcoming invoice. This `unit_amount_decimal` will be multiplied by the quantity to get the full amount. Passing in a negative `unit_amount_decimal` will reduce the `amount_due` on the invoice. Accepts at most 12 decimal places.
   */
  unit_amount_decimal?: Decimal;
}
export namespace InvoiceItemUpdateParams {
  export interface Discount {
    /**
     * ID of the coupon to create a new discount for.
     */
    coupon?: string;

    /**
     * ID of an existing discount on the object (or one of its ancestors) to reuse.
     */
    discount?: string;

    /**
     * Details to determine how long the discount should be applied for.
     */
    discount_end?: Discount.DiscountEnd;

    /**
     * ID of the promotion code to create a new discount for.
     */
    promotion_code?: string;
  }

  export interface Period {
    /**
     * The end of the period, which must be greater than or equal to the start. This value is inclusive.
     */
    end: number;

    /**
     * The start of the period. This value is inclusive.
     */
    start: number;
  }

  export interface PriceData {
    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    currency: string;

    /**
     * The ID of the [Product](https://docs.stripe.com/api/products) that this [Price](https://docs.stripe.com/api/prices) will belong to.
     */
    product: string;

    /**
     * Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-categories-tax-behavior#setting-a-default-tax-behavior-(recommended)) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.
     */
    tax_behavior?: PriceData.TaxBehavior;

    /**
     * A positive integer in cents (or local equivalent) (or 0 for a free price) representing how much to charge.
     */
    unit_amount?: number;

    /**
     * Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.
     */
    unit_amount_decimal?: Decimal;
  }

  export interface Pricing {
    /**
     * The ID of the price object.
     */
    price?: string;
  }

  export type TaxBehavior =
    | 'exclusive'
    | 'inclusive'
    | 'unspecified'
    | OtherString;

  export namespace Discount {
    export interface DiscountEnd {
      /**
       * Time span for the redeemed discount.
       */
      duration?: DiscountEnd.Duration;

      /**
       * A precise Unix timestamp for the discount to end. Must be in the future.
       */
      timestamp?: number;

      /**
       * The type of calculation made to determine when the discount ends.
       */
      type: DiscountEnd.Type;
    }

    export namespace DiscountEnd {
      export interface Duration {
        /**
         * Specifies a type of interval unit. Either `day`, `week`, `month` or `year`.
         */
        interval: Duration.Interval;

        /**
         * The number of intervals, as an whole number greater than 0. Stripe multiplies this by the interval type to get the overall duration.
         */
        interval_count: number;
      }

      export type Type = 'duration' | 'timestamp' | OtherString;

      export namespace Duration {
        export type Interval = 'day' | 'month' | 'week' | 'year' | OtherString;
      }
    }
  }

  export namespace PriceData {
    export type TaxBehavior =
      | 'exclusive'
      | 'inclusive'
      | 'unspecified'
      | OtherString;
  }
}
export interface InvoiceItemListParams extends PaginationParams {
  /**
   * Only return invoice items that were created during the given date interval.
   */
  created?: RangeQueryParam | number;

  /**
   * The identifier of the customer whose invoice items to return. If none is provided, returns all invoice items.
   */
  customer?: string;

  /**
   * The identifier of the account representing the customer whose invoice items to return. If none is provided, returns all invoice items.
   */
  customer_account?: string;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Only return invoice items belonging to this invoice. If none is provided, all invoice items will be returned. If specifying an invoice, no customer identifier is needed.
   */
  invoice?: string;

  /**
   * Set to `true` to only show pending invoice items, which are not yet attached to any invoices. Set to `false` to only show invoice items already attached to invoices. If unspecified, no filter is applied.
   */
  pending?: boolean;
}
export interface InvoiceItemDeleteParams {}
export interface InvoiceItemSerializeBatchCreateParams {}
export interface InvoiceItemSerializeBatchDeleteParams {}
export interface InvoiceItemSerializeBatchUpdateParams {}
