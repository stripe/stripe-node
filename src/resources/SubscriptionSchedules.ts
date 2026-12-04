// File generated from our OpenAPI spec

import {StripeResource} from '../StripeResource.js';
import {Discount as _Discount} from './Discounts.js';
import {Application, DeletedApplication} from './Applications.js';
import {Customer, DeletedCustomer} from './Customers.js';
import {Invoice} from './Invoices.js';
import {Subscription} from './Subscriptions.js';
import {Price, DeletedPrice} from './Prices.js';
import {PaymentMethod} from './PaymentMethods.js';
import {Account} from './Accounts.js';
import {TaxId, DeletedTaxId} from './TaxIds.js';
import {TaxRate} from './TaxRates.js';
import {Coupon} from './Coupons.js';
import {PromotionCode} from './PromotionCodes.js';
import {Plan, DeletedPlan} from './Plans.js';
import * as TestHelpers from './TestHelpers/index.js';
import {
  Emptyable,
  MetadataParam,
  OtherString,
  Decimal,
  PaginationParams,
  RangeQueryParam,
  Metadata,
} from '../shared.js';
import {RequestOptions, ApiListPromise, Response} from '../lib.js';

export class SubscriptionScheduleResource extends StripeResource {
  /**
   * Retrieves the list of your subscription schedules.
   */
  list(
    params?: SubscriptionScheduleListParams,
    options?: RequestOptions
  ): ApiListPromise<SubscriptionSchedule> {
    return this._makeRequest(
      'GET',
      '/v1/subscription_schedules',
      params,
      options,
      {
        methodType: 'list',
      }
    ) as any;
  }
  /**
   * Creates a new subscription schedule object. Each customer can have up to 500 active or scheduled subscriptions.
   */
  create(
    params?: SubscriptionScheduleCreateParams,
    options?: RequestOptions
  ): Promise<Response<SubscriptionSchedule>> {
    return this._makeRequest(
      'POST',
      '/v1/subscription_schedules',
      params,
      options,
      {
        requestSchema: {
          kind: 'object',
          fields: {
            phases: {
              kind: 'array',
              element: {
                kind: 'object',
                fields: {
                  add_invoice_items: {
                    kind: 'array',
                    element: {
                      kind: 'object',
                      fields: {
                        price_data: {
                          kind: 'object',
                          fields: {
                            unit_amount_decimal: {kind: 'decimal_string'},
                          },
                        },
                      },
                    },
                  },
                  items: {
                    kind: 'array',
                    element: {
                      kind: 'object',
                      fields: {
                        price_data: {
                          kind: 'object',
                          fields: {
                            unit_amount_decimal: {kind: 'decimal_string'},
                          },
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
   * Retrieves the details of an existing subscription schedule. You only need to supply the unique subscription schedule identifier that was returned upon subscription schedule creation.
   */
  retrieve(
    id: string,
    params?: SubscriptionScheduleRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<SubscriptionSchedule>> {
    return this._makeRequest(
      'GET',
      `/v1/subscription_schedules/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Updates an existing subscription schedule.
   */
  update(
    id: string,
    params?: SubscriptionScheduleUpdateParams,
    options?: RequestOptions
  ): Promise<Response<SubscriptionSchedule>> {
    return this._makeRequest(
      'POST',
      `/v1/subscription_schedules/${encodeURIComponent(id)}`,
      params,
      options,
      {
        requestSchema: {
          kind: 'object',
          fields: {
            phases: {
              kind: 'array',
              element: {
                kind: 'object',
                fields: {
                  add_invoice_items: {
                    kind: 'array',
                    element: {
                      kind: 'object',
                      fields: {
                        price_data: {
                          kind: 'object',
                          fields: {
                            unit_amount_decimal: {kind: 'decimal_string'},
                          },
                        },
                      },
                    },
                  },
                  items: {
                    kind: 'array',
                    element: {
                      kind: 'object',
                      fields: {
                        price_data: {
                          kind: 'object',
                          fields: {
                            unit_amount_decimal: {kind: 'decimal_string'},
                          },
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
   * Amends an existing subscription schedule.
   */
  amend(
    id: string,
    params?: SubscriptionScheduleAmendParams,
    options?: RequestOptions
  ): Promise<Response<SubscriptionSchedule>> {
    return this._makeRequest(
      'POST',
      `/v1/subscription_schedules/${encodeURIComponent(id)}/amend`,
      params,
      options
    ) as any;
  }
  /**
   * Cancels a subscription schedule and its associated subscription immediately (if the subscription schedule has an active subscription). A subscription schedule can only be canceled if its status is not_started or active.
   */
  cancel(
    id: string,
    params?: SubscriptionScheduleCancelParams,
    options?: RequestOptions
  ): Promise<Response<SubscriptionSchedule>> {
    return this._makeRequest(
      'POST',
      `/v1/subscription_schedules/${encodeURIComponent(id)}/cancel`,
      params,
      options
    ) as any;
  }
  /**
   * Releases the subscription schedule immediately, which will stop scheduling of its phases, but leave any existing subscription in place. A schedule can only be released if its status is not_started or active. If the subscription schedule is currently associated with a subscription, releasing it will remove its subscription property and set the subscription's ID to the released_subscription property.
   */
  release(
    id: string,
    params?: SubscriptionScheduleReleaseParams,
    options?: RequestOptions
  ): Promise<Response<SubscriptionSchedule>> {
    return this._makeRequest(
      'POST',
      `/v1/subscription_schedules/${encodeURIComponent(id)}/release`,
      params,
      options
    ) as any;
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
    schedule: string,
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
    entry.path_params = {schedule: schedule};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
  serializeBatchCancel(
    schedule: string,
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
    entry.path_params = {schedule: schedule};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
  serializeBatchRelease(
    schedule: string,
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
    entry.path_params = {schedule: schedule};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
}
export interface SubscriptionSchedule {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'subscription_schedule';

  /**
   * ID of the Connect Application that created the schedule.
   */
  application: string | Application | DeletedApplication | null;

  /**
   * Configures when the subscription schedule generates prorations for phase transitions. Possible values are `prorate_on_next_phase` or `prorate_up_front` with the default being `prorate_on_next_phase`. `prorate_on_next_phase` will apply phase changes and generate prorations at transition time. `prorate_up_front` will bill for all phases within the current billing cycle up front.
   */
  billing_behavior?: SubscriptionSchedule.BillingBehavior;

  /**
   * The billing mode of the subscription.
   */
  billing_mode: SubscriptionSchedule.BillingMode;

  /**
   * Billing schedules for this subscription schedule.
   */
  billing_schedules?: Array<SubscriptionSchedule.BillingSchedule>;

  /**
   * Time at which the subscription schedule was canceled. Measured in seconds since the Unix epoch.
   */
  canceled_at: number | null;

  /**
   * Time at which the subscription schedule was completed. Measured in seconds since the Unix epoch.
   */
  completed_at: number | null;

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created: number;

  /**
   * Object representing the start and end dates for the current phase of the subscription schedule, if it is `active`.
   */
  current_phase: SubscriptionSchedule.CurrentPhase | null;

  /**
   * ID of the customer who owns the subscription schedule.
   */
  customer: string | Customer | DeletedCustomer;

  /**
   * ID of the account who owns the subscription schedule.
   */
  customer_account: string | null;

  default_settings: SubscriptionSchedule.DefaultSettings;

  /**
   * Behavior of the subscription schedule and underlying subscription when it ends. Possible values are `release` or `cancel` with the default being `release`. `release` will end the subscription schedule and keep the underlying subscription running. `cancel` will end the subscription schedule and cancel the underlying subscription.
   */
  end_behavior: SubscriptionSchedule.EndBehavior;

  /**
   * Details of the most recent price migration that failed for the subscription schedule.
   */
  last_price_migration_error?: SubscriptionSchedule.LastPriceMigrationError | null;

  /**
   * The most recent invoice this subscription schedule has generated.
   */
  latest_invoice?: string | Invoice | null;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
   */
  metadata: Metadata | null;

  /**
   * The pause schedules for this subscription schedule.
   */
  pause_schedules: Array<SubscriptionSchedule.PauseSchedule>;

  /**
   * Configuration for the subscription schedule's phases.
   */
  phases: Array<SubscriptionSchedule.Phase>;

  /**
   * Time period and invoice for a Subscription billed in advance.
   */
  prebilling?: SubscriptionSchedule.Prebilling | null;

  /**
   * Time at which the subscription schedule was released. Measured in seconds since the Unix epoch.
   */
  released_at: number | null;

  /**
   * ID of the subscription once managed by the subscription schedule (if it is released).
   */
  released_subscription: string | null;

  /**
   * The present status of the subscription schedule. Possible values are `not_started`, `active`, `completed`, `released`, and `canceled`. You can read more about the different states in our [behavior guide](https://docs.stripe.com/billing/subscriptions/subscription-schedules).
   */
  status: SubscriptionSchedule.Status;

  /**
   * ID of the subscription managed by the subscription schedule.
   */
  subscription: string | Subscription | null;

  /**
   * ID of the test clock this subscription schedule belongs to.
   */
  test_clock: string | TestHelpers.TestClock | null;
}
export namespace SubscriptionSchedule {
  export type BillingBehavior =
    | 'prorate_on_next_phase'
    | 'prorate_up_front'
    | OtherString;

  export interface BillingMode {
    /**
     * Configure behavior for flexible billing mode
     */
    flexible: BillingMode.Flexible | null;

    /**
     * Controls how prorations and invoices for subscriptions are calculated and orchestrated.
     */
    type: BillingMode.Type;

    /**
     * Details on when the current billing_mode was adopted.
     */
    updated_at?: number;
  }

  export interface BillingSchedule {
    /**
     * Specifies which subscription items the billing schedule applies to.
     */
    applies_to: Array<BillingSchedule.AppliesTo> | null;

    /**
     * Specifies the end of billing period.
     */
    bill_until: BillingSchedule.BillUntil;

    /**
     * Unique identifier for the billing schedule.
     */
    key: string;
  }

  export interface CurrentPhase {
    /**
     * The end of this phase of the subscription schedule.
     */
    end_date: number;

    /**
     * The start of this phase of the subscription schedule.
     */
    start_date: number;
  }

  export interface DefaultSettings {
    /**
     * A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account during this phase of the schedule.
     */
    application_fee_percent: number | null;

    automatic_tax?: DefaultSettings.AutomaticTax;

    /**
     * Possible values are `phase_start` or `automatic`. If `phase_start` then billing cycle anchor of the subscription is set to the start of the phase when entering the phase. If `automatic` then the billing cycle anchor is automatically modified as needed when entering the phase. For more information, see the billing cycle [documentation](https://docs.stripe.com/billing/subscriptions/billing-cycle).
     */
    billing_cycle_anchor: DefaultSettings.BillingCycleAnchor;

    /**
     * Define thresholds at which an invoice will be sent, and the subscription advanced to a new billing period
     */
    billing_thresholds: DefaultSettings.BillingThresholds | null;

    /**
     * Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay the underlying subscription at the end of each billing cycle using the default source attached to the customer. When sending an invoice, Stripe will email your customer an invoice with payment instructions and mark the subscription as `active`.
     */
    collection_method: DefaultSettings.CollectionMethod | null;

    /**
     * ID of the default payment method for the subscription schedule. If not set, invoices will use the default payment method in the customer's invoice settings.
     */
    default_payment_method: string | PaymentMethod | null;

    /**
     * Subscription description, meant to be displayable to the customer. Use this field to optionally store an explanation of the subscription for rendering in Stripe surfaces and certain local payment methods UIs.
     */
    description: string | null;

    invoice_settings: DefaultSettings.InvoiceSettings;

    /**
     * The account (if any) the charge was made on behalf of for charges associated with the schedule's subscription. See the Connect documentation for details.
     */
    on_behalf_of: string | Account | null;

    /**
     * Configures how the subscription schedule handles billing for phase transitions. Possible values are `phase_start` (default) or `billing_period_start`. `phase_start` bills based on the current state of the subscription, ignoring changes scheduled in future phases. `billing_period_start` bills predictively for upcoming phase transitions within the current billing cycle, including pricing changes and service period adjustments that will occur before the next invoice.
     */
    phase_effective_at?: DefaultSettings.PhaseEffectiveAt;

    /**
     * The account (if any) the associated subscription's payments will be attributed to for tax reporting, and where funds from each payment will be transferred to for each of the subscription's invoices.
     */
    transfer_data: DefaultSettings.TransferData | null;
  }

  export type EndBehavior =
    | 'cancel'
    | 'none'
    | 'release'
    | 'renew'
    | OtherString;

  export interface LastPriceMigrationError {
    /**
     * The time at which the price migration encountered an error.
     */
    errored_at: number;

    /**
     * The involved price pairs in each failed transition.
     */
    failed_transitions: Array<LastPriceMigrationError.FailedTransition>;

    /**
     * The type of error encountered by the price migration.
     */
    type: 'price_uniqueness_violation';
  }

  export interface PauseSchedule {
    /**
     * A unique identifier for this pause schedule.
     */
    key: string;

    pause: PauseSchedule.Pause;

    /**
     * Details about when and how the subscription resumes.
     */
    resume: PauseSchedule.Resume | null;
  }

  export interface Phase {
    /**
     * A list of prices and quantities that will generate invoice items appended to the next invoice for this phase.
     */
    add_invoice_items: Array<Phase.AddInvoiceItem>;

    /**
     * A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account during this phase of the schedule.
     */
    application_fee_percent: number | null;

    automatic_tax?: Phase.AutomaticTax;

    /**
     * Possible values are `phase_start` or `automatic`. If `phase_start` then billing cycle anchor of the subscription is set to the start of the phase when entering the phase. If `automatic` then the billing cycle anchor is automatically modified as needed when entering the phase. For more information, see the billing cycle [documentation](https://docs.stripe.com/billing/subscriptions/billing-cycle).
     */
    billing_cycle_anchor: Phase.BillingCycleAnchor | null;

    /**
     * Define thresholds at which an invoice will be sent, and the subscription advanced to a new billing period
     */
    billing_thresholds: Phase.BillingThresholds | null;

    /**
     * Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay the underlying subscription at the end of each billing cycle using the default source attached to the customer. When sending an invoice, Stripe will email your customer an invoice with payment instructions and mark the subscription as `active`.
     */
    collection_method: Phase.CollectionMethod | null;

    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    currency: string;

    /**
     * ID of the default payment method for the subscription schedule. It must belong to the customer associated with the subscription schedule. If not set, invoices will use the default payment method in the customer's invoice settings.
     */
    default_payment_method: string | PaymentMethod | null;

    /**
     * The default tax rates to apply to the subscription during this phase of the subscription schedule.
     */
    default_tax_rates?: Array<TaxRate> | null;

    /**
     * Subscription description, meant to be displayable to the customer. Use this field to optionally store an explanation of the subscription for rendering in Stripe surfaces and certain local payment methods UIs.
     */
    description: string | null;

    /**
     * The stackable discounts that will be applied to the subscription on this phase. Subscription item discounts are applied before subscription discounts.
     */
    discounts: Array<Phase.Discount>;

    /**
     * Configures how the subscription schedule handles billing for phase transitions. Possible values are `phase_start` (default) or `billing_period_start`. `phase_start` bills based on the current state of the subscription, ignoring changes scheduled in future phases. `billing_period_start` bills predictively for upcoming phase transitions within the current billing cycle, including pricing changes and service period adjustments that will occur before the next invoice.
     */
    effective_at?: Phase.EffectiveAt | null;

    /**
     * The end of this phase of the subscription schedule.
     */
    end_date: number;

    /**
     * The invoice settings applicable during this phase.
     */
    invoice_settings: Phase.InvoiceSettings | null;

    /**
     * Subscription items to configure the subscription to during this phase of the subscription schedule.
     */
    items: Array<Phase.Item>;

    /**
     * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to a phase. Metadata on a schedule's phase will update the underlying subscription's `metadata` when the phase is entered. Updating the underlying subscription's `metadata` directly will not affect the current phase's `metadata`.
     */
    metadata: Metadata | null;

    /**
     * The account (if any) the charge was made on behalf of for charges associated with the schedule's subscription. See the Connect documentation for details.
     */
    on_behalf_of: string | Account | null;

    /**
     * If specified, payment collection for this subscription will be paused. Note that the subscription status will be unchanged and will not be updated to `paused`. Learn more about [pausing collection](https://docs.stripe.com/billing/subscriptions/pause-payment).
     */
    pause_collection?: Phase.PauseCollection | null;

    /**
     * When transitioning phases, controls how prorations are handled (if any). Possible values are `create_prorations`, `none`, and `always_invoice`.
     */
    proration_behavior: Phase.ProrationBehavior;

    /**
     * The start of this phase of the subscription schedule.
     */
    start_date: number;

    /**
     * The account (if any) the associated subscription's payments will be attributed to for tax reporting, and where funds from each payment will be transferred to for each of the subscription's invoices.
     */
    transfer_data: Phase.TransferData | null;

    /**
     * If set to true the entire phase is counted as a trial and the customer will not be charged for any fees.
     */
    trial?: boolean;

    /**
     * Specify behavior of the trial when crossing schedule phase boundaries
     */
    trial_continuation?: Phase.TrialContinuation | null;

    /**
     * When the trial ends within the phase.
     */
    trial_end: number | null;

    /**
     * Settings related to any trials on the subscription during this phase.
     */
    trial_settings?: Phase.TrialSettings | null;
  }

  export interface Prebilling {
    /**
     * ID of the prebilling invoice.
     */
    invoice: string | Invoice;

    /**
     * The end of the last period for which the invoice pre-bills.
     */
    period_end: number;

    /**
     * The start of the first period for which the invoice pre-bills.
     */
    period_start: number;

    /**
     * Whether to cancel or preserve `prebilling` if the subscription is updated during the prebilled period.
     */
    update_behavior?: Prebilling.UpdateBehavior;
  }

  export type Status =
    | 'active'
    | 'canceled'
    | 'completed'
    | 'not_started'
    | 'released'
    | OtherString;

  export namespace BillingMode {
    export interface Flexible {
      /**
       * Controls how invoices and invoice items display proration amounts and discount amounts.
       */
      proration_discounts?: Flexible.ProrationDiscounts;
    }

    export type Type = 'classic' | 'flexible' | OtherString;

    export namespace Flexible {
      export type ProrationDiscounts = 'included' | 'itemized' | OtherString;
    }
  }

  export namespace BillingSchedule {
    export interface AppliesTo {
      /**
       * The billing schedule will apply to the subscription item with the given price ID.
       */
      price: string | Price | null;

      /**
       * Controls which subscription items the billing schedule applies to.
       */
      type: 'price';
    }

    export interface BillUntil {
      /**
       * The timestamp the billing schedule will apply until.
       */
      computed_timestamp: number;

      /**
       * Specifies the billing period.
       */
      duration: BillUntil.Duration | null;

      /**
       * If specified, the billing schedule will apply until the specified timestamp.
       */
      timestamp: number | null;

      /**
       * Describes how the billing schedule will determine the end date. Either `duration` or `timestamp`.
       */
      type: BillUntil.Type;
    }

    export namespace BillUntil {
      export interface Duration {
        /**
         * Specifies billing duration. Either `day`, `week`, `month` or `year`.
         */
        interval: Duration.Interval;

        /**
         * The multiplier applied to the interval.
         */
        interval_count: number | null;
      }

      export type Type = 'duration' | 'timestamp' | OtherString;

      export namespace Duration {
        export type Interval = 'day' | 'month' | 'week' | 'year' | OtherString;
      }
    }
  }

  export namespace DefaultSettings {
    export interface AutomaticTax {
      /**
       * If Stripe disabled automatic tax, this enum describes why.
       */
      disabled_reason: 'requires_location_inputs' | null;

      /**
       * Whether Stripe automatically computes tax on invoices created during this phase.
       */
      enabled: boolean;

      /**
       * How `automatic_tax` was set (`explicit`, `managed_payments`, or `tax_integration_configuration`) and why it may have been disabled.
       */
      enablement_details?: AutomaticTax.EnablementDetails | null;

      /**
       * The account that's liable for tax. If set, the business address and tax registrations required to perform the tax calculation are loaded from this account. The tax transaction is returned in the report of the connected account.
       */
      liability: AutomaticTax.Liability | null;
    }

    export type BillingCycleAnchor = 'automatic' | 'phase_start' | OtherString;

    export interface BillingThresholds {
      /**
       * Monetary threshold that triggers the subscription to create an invoice
       */
      amount_gte: number | null;

      /**
       * Indicates if the `billing_cycle_anchor` should be reset when a threshold is reached. If true, `billing_cycle_anchor` will be updated to the date/time the threshold was last reached; otherwise, the value will remain unchanged. This value may not be `true` if the subscription contains items with plans that have `aggregate_usage=last_ever`.
       */
      reset_billing_cycle_anchor: boolean | null;
    }

    export type CollectionMethod =
      | 'charge_automatically'
      | 'send_invoice'
      | OtherString;

    export interface InvoiceSettings {
      /**
       * The account tax IDs associated with the subscription schedule. Will be set on invoices generated by the subscription schedule.
       */
      account_tax_ids: Array<string | TaxId | DeletedTaxId> | null;

      /**
       * A list of up to 4 custom fields to be displayed on the invoice.
       */
      custom_fields: Array<InvoiceSettings.CustomField> | null;

      /**
       * Number of days within which a customer must pay invoices generated by this subscription schedule. This value will be `null` for subscription schedules where `billing=charge_automatically`.
       */
      days_until_due: number | null;

      /**
       * An arbitrary string attached to the object. Often useful for displaying to users.
       */
      description: string | null;

      /**
       * Footer to be displayed on the invoice.
       */
      footer: string | null;

      issuer: InvoiceSettings.Issuer;
    }

    export type PhaseEffectiveAt =
      | 'billing_period_start'
      | 'phase_start'
      | OtherString;

    export interface TransferData {
      /**
       * A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the destination account. By default, the entire amount is transferred to the destination.
       */
      amount_percent: number | null;

      /**
       * The account where funds from the payment will be transferred to upon payment success.
       */
      destination: string | Account;
    }

    export namespace AutomaticTax {
      export interface EnablementDetails {
        /**
         * Present when `source=tax_integration_configuration`, `automatic_tax[enabled]=false`, and a conflicting parameter is recorded.
         */
        integration_configuration_disabled_reason: EnablementDetails.IntegrationConfigurationDisabledReason | null;

        /**
         * How `automatic_tax` was set: `explicit`, `managed_payments`, or `tax_integration_configuration`.
         */
        source: EnablementDetails.Source;
      }

      export interface Liability {
        /**
         * The connected account being referenced when `type` is `account`.
         */
        account?: string | Account;

        /**
         * Type of the account referenced.
         */
        type: Liability.Type;
      }

      export namespace EnablementDetails {
        export interface IntegrationConfigurationDisabledReason {
          /**
           * The parameter that prevented `automatic_tax` from being enabled (for example `default_tax_rates`).
           */
          conflicting_field: string;
        }

        export type Source =
          | 'explicit'
          | 'managed_payments'
          | 'tax_integration_configuration';
      }

      export namespace Liability {
        export type Type = 'account' | 'application' | 'self' | OtherString;
      }
    }

    export namespace InvoiceSettings {
      export interface CustomField {
        /**
         * The name of the custom field.
         */
        name: string;

        /**
         * The value of the custom field.
         */
        value: string;
      }

      export interface Issuer {
        /**
         * The connected account being referenced when `type` is `account`.
         */
        account?: string | Account;

        /**
         * Type of the account referenced.
         */
        type: Issuer.Type;
      }

      export namespace Issuer {
        export type Type = 'account' | 'application' | 'self' | OtherString;
      }
    }
  }

  export namespace LastPriceMigrationError {
    export interface FailedTransition {
      /**
       * The original price to be migrated.
       */
      source_price: string;

      /**
       * The intended resulting price of the migration.
       */
      target_price: string;
    }
  }

  export namespace PauseSchedule {
    export interface Pause {
      /**
       * Time at which the subscription pauses.
       */
      pause_at: number;

      /**
       * Settings controlling billing behavior during the pause.
       */
      settings: Pause.Settings | null;

      status: Pause.Status;
    }

    export interface Resume {
      /**
       * Time at which the subscription resumes.
       */
      resume_at: number;

      settings: Resume.Settings;

      status: Resume.Status;
    }

    export namespace Pause {
      export interface Settings {
        bill_for: Settings.BillFor;

        /**
         * Determines how to handle debits and credits when pausing.
         */
        invoicing_behavior: Settings.InvoicingBehavior;

        /**
         * The type of pause settings.
         */
        type: Settings.Type;
      }

      export interface Status {
        error?: Status.Error;

        /**
         * The lifecycle state of the pause operation.
         */
        type: Status.Type;
      }

      export namespace Settings {
        export interface BillFor {
          outstanding_usage_through: BillFor.OutstandingUsageThrough;

          unused_time_from: BillFor.UnusedTimeFrom;
        }

        export type InvoicingBehavior =
          | 'invoice'
          | 'pending_invoice_item'
          | OtherString;

        export type Type = 'subscription' | OtherString;

        export namespace BillFor {
          export interface OutstandingUsageThrough {
            /**
             * The type of outstanding usage billing behavior.
             */
            type: OutstandingUsageThrough.Type;
          }

          export interface UnusedTimeFrom {
            /**
             * The type of unused time credit behavior.
             */
            type: UnusedTimeFrom.Type;
          }

          export namespace OutstandingUsageThrough {
            export type Type = 'none' | 'pause_at' | OtherString;
          }

          export namespace UnusedTimeFrom {
            export type Type =
              | 'item_current_period_start'
              | 'none'
              | 'pause_at'
              | OtherString;
          }
        }
      }

      export namespace Status {
        export interface Error {
          /**
           * A machine-readable error code.
           */
          code?: string;

          /**
           * A description of the error.
           */
          message: string;
        }

        export type Type = 'error' | 'scheduled' | 'succeeded' | OtherString;
      }
    }

    export namespace Resume {
      export interface Settings {
        /**
         * The billing cycle anchor that applies when the subscription is resumed.
         */
        billing_cycle_anchor: Settings.BillingCycleAnchor;

        /**
         * Controls whether Stripe attempts payment on the resumption invoice and how that affects the subscription's status.
         */
        payment_behavior: Settings.PaymentBehavior;

        /**
         * Determines how to handle prorations resulting from the billing_cycle_anchor change on resume.
         */
        proration_behavior: Settings.ProrationBehavior;
      }

      export interface Status {
        error?: Status.Error;

        /**
         * The lifecycle state of the resume operation.
         */
        type: Status.Type;
      }

      export namespace Settings {
        export type BillingCycleAnchor =
          | 'resume_at'
          | 'unchanged'
          | OtherString;

        export type PaymentBehavior =
          | 'resume_on_payment_attempt'
          | 'resume_on_payment_success'
          | OtherString;

        export type ProrationBehavior =
          | 'always_invoice'
          | 'create_prorations'
          | 'none'
          | OtherString;
      }

      export namespace Status {
        export interface Error {
          /**
           * A machine-readable error code.
           */
          code?: string;

          /**
           * A description of the error.
           */
          message: string;
        }

        export type Type =
          | 'error'
          | 'pending'
          | 'requires_action'
          | 'scheduled'
          | 'succeeded'
          | OtherString;
      }
    }
  }

  export namespace Phase {
    export interface AddInvoiceItem {
      /**
       * Controls whether discounts apply to this invoice item. Defaults to true if no value is provided.
       */
      discountable: boolean | null;

      /**
       * The stackable discounts that will be applied to the item.
       */
      discounts: Array<AddInvoiceItem.Discount>;

      /**
       * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
       */
      metadata: Metadata | null;

      period: AddInvoiceItem.Period;

      /**
       * ID of the price used to generate the invoice item.
       */
      price: string | Price | DeletedPrice;

      /**
       * The quantity of the invoice item.
       */
      quantity: number | null;

      /**
       * The tax rates which apply to the item. When set, the `default_tax_rates` do not apply to this item.
       */
      tax_rates?: Array<TaxRate> | null;
    }

    export interface AutomaticTax {
      /**
       * If Stripe disabled automatic tax, this enum describes why.
       */
      disabled_reason: 'requires_location_inputs' | null;

      /**
       * Whether Stripe automatically computes tax on invoices created during this phase.
       */
      enabled: boolean;

      /**
       * How `automatic_tax` was set (`explicit`, `managed_payments`, or `tax_integration_configuration`) and why it may have been disabled.
       */
      enablement_details?: AutomaticTax.EnablementDetails | null;

      /**
       * The account that's liable for tax. If set, the business address and tax registrations required to perform the tax calculation are loaded from this account. The tax transaction is returned in the report of the connected account.
       */
      liability: AutomaticTax.Liability | null;
    }

    export type BillingCycleAnchor = 'automatic' | 'phase_start' | OtherString;

    export interface BillingThresholds {
      /**
       * Monetary threshold that triggers the subscription to create an invoice
       */
      amount_gte: number | null;

      /**
       * Indicates if the `billing_cycle_anchor` should be reset when a threshold is reached. If true, `billing_cycle_anchor` will be updated to the date/time the threshold was last reached; otherwise, the value will remain unchanged. This value may not be `true` if the subscription contains items with plans that have `aggregate_usage=last_ever`.
       */
      reset_billing_cycle_anchor: boolean | null;
    }

    export type CollectionMethod =
      | 'charge_automatically'
      | 'send_invoice'
      | OtherString;

    export interface Discount {
      /**
       * ID of the coupon to create a new discount for.
       */
      coupon: string | Coupon | null;

      /**
       * ID of an existing discount on the object (or one of its ancestors) to reuse.
       */
      discount: string | _Discount | null;

      /**
       * Details to determine how long the discount should be applied for.
       */
      discount_end?: Discount.DiscountEnd | null;

      /**
       * ID of the promotion code to create a new discount for.
       */
      promotion_code: string | PromotionCode | null;

      settings?: Discount.Settings;
    }

    export type EffectiveAt =
      | 'billing_period_start'
      | 'phase_start'
      | OtherString;

    export interface InvoiceSettings {
      /**
       * The account tax IDs associated with this phase of the subscription schedule. Will be set on invoices generated by this phase of the subscription schedule.
       */
      account_tax_ids: Array<string | TaxId | DeletedTaxId> | null;

      /**
       * A list of up to 4 custom fields to be displayed on the invoice.
       */
      custom_fields: Array<InvoiceSettings.CustomField> | null;

      /**
       * Number of days within which a customer must pay invoices generated by this subscription schedule. This value will be `null` for subscription schedules where `billing=charge_automatically`.
       */
      days_until_due: number | null;

      /**
       * An arbitrary string attached to the object. Often useful for displaying to users.
       */
      description: string | null;

      /**
       * Footer to be displayed on the invoice.
       */
      footer: string | null;

      /**
       * The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.
       */
      issuer: InvoiceSettings.Issuer | null;
    }

    export interface Item {
      /**
       * Define thresholds at which an invoice will be sent, and the related subscription advanced to a new billing period
       */
      billing_thresholds: Item.BillingThresholds | null;

      /**
       * The discounts applied to the subscription item. Subscription item discounts are applied before subscription discounts. Use `expand[]=discounts` to expand each discount.
       */
      discounts: Array<Item.Discount>;

      /**
       * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an item. Metadata on this item will update the underlying subscription item's `metadata` when the phase is entered.
       */
      metadata: Metadata | null;

      /**
       * ID of the plan to which the customer should be subscribed.
       */
      plan: string | Plan | DeletedPlan;

      /**
       * ID of the price to which the customer should be subscribed.
       */
      price: string | Price | DeletedPrice;

      /**
       * Quantity of the plan to which the customer should be subscribed.
       */
      quantity?: number;

      /**
       * The tax rates which apply to this `phase_item`. When set, the `default_tax_rates` on the phase do not apply to this `phase_item`.
       */
      tax_rates?: Array<TaxRate> | null;

      /**
       * Options that configure the trial on the subscription item.
       */
      trial?: Item.Trial | null;

      /**
       * The ID of the trial offer to apply to the configuration item.
       */
      trial_offer?: string | null;
    }

    export interface PauseCollection {
      /**
       * The payment collection behavior for this subscription while paused.
       */
      behavior: PauseCollection.Behavior;
    }

    export type ProrationBehavior =
      | 'always_invoice'
      | 'create_prorations'
      | 'none'
      | OtherString;

    export interface TransferData {
      /**
       * A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the destination account. By default, the entire amount is transferred to the destination.
       */
      amount_percent: number | null;

      /**
       * The account where funds from the payment will be transferred to upon payment success.
       */
      destination: string | Account;
    }

    export type TrialContinuation = 'continue' | 'none' | OtherString;

    export interface TrialSettings {
      /**
       * Defines how the subscription should behave when a trial ends.
       */
      end_behavior: TrialSettings.EndBehavior | null;
    }

    export namespace AddInvoiceItem {
      export interface Discount {
        /**
         * ID of the coupon to create a new discount for.
         */
        coupon: string | Coupon | null;

        /**
         * ID of an existing discount on the object (or one of its ancestors) to reuse.
         */
        discount: string | _Discount | null;

        /**
         * Details to determine how long the discount should be applied for.
         */
        discount_end?: Discount.DiscountEnd | null;

        /**
         * ID of the promotion code to create a new discount for.
         */
        promotion_code: string | PromotionCode | null;
      }

      export interface Period {
        end: Period.End;

        start: Period.Start;
      }

      export namespace Discount {
        export interface DiscountEnd {
          /**
           * The discount end timestamp.
           */
          timestamp: number | null;

          /**
           * The discount end type.
           */
          type: 'timestamp';
        }
      }

      export namespace Period {
        export interface End {
          /**
           * A precise Unix timestamp for the end of the invoice item period. Must be greater than or equal to `period.start`.
           */
          timestamp?: number;

          /**
           * Select how to calculate the end of the invoice item period.
           */
          type: End.Type;
        }

        export interface Start {
          /**
           * A precise Unix timestamp for the start of the invoice item period. Must be less than or equal to `period.end`.
           */
          timestamp?: number;

          /**
           * Select how to calculate the start of the invoice item period.
           */
          type: Start.Type;
        }

        export namespace End {
          export type Type =
            | 'min_item_period_end'
            | 'phase_end'
            | 'timestamp'
            | OtherString;
        }

        export namespace Start {
          export type Type =
            | 'max_item_period_start'
            | 'phase_start'
            | 'timestamp'
            | OtherString;
        }
      }
    }

    export namespace AutomaticTax {
      export interface EnablementDetails {
        /**
         * Present when `source=tax_integration_configuration`, `automatic_tax[enabled]=false`, and a conflicting parameter is recorded.
         */
        integration_configuration_disabled_reason: EnablementDetails.IntegrationConfigurationDisabledReason | null;

        /**
         * How `automatic_tax` was set: `explicit`, `managed_payments`, or `tax_integration_configuration`.
         */
        source: EnablementDetails.Source;
      }

      export interface Liability {
        /**
         * The connected account being referenced when `type` is `account`.
         */
        account?: string | Account;

        /**
         * Type of the account referenced.
         */
        type: Liability.Type;
      }

      export namespace EnablementDetails {
        export interface IntegrationConfigurationDisabledReason {
          /**
           * The parameter that prevented `automatic_tax` from being enabled (for example `default_tax_rates`).
           */
          conflicting_field: string;
        }

        export type Source =
          | 'explicit'
          | 'managed_payments'
          | 'tax_integration_configuration';
      }

      export namespace Liability {
        export type Type = 'account' | 'application' | 'self' | OtherString;
      }
    }

    export namespace Discount {
      export interface DiscountEnd {
        /**
         * The discount end timestamp.
         */
        timestamp: number | null;

        /**
         * The discount end type.
         */
        type: 'timestamp';
      }

      export interface Settings {
        service_period_anchor_config: Settings.ServicePeriodAnchorConfig;

        /**
         * The start date of the discount's service period when applying a coupon or promotion code with a service period duration.
         */
        start_date: Settings.StartDate;
      }

      export namespace Settings {
        export interface ServicePeriodAnchorConfig {
          custom?: ServicePeriodAnchorConfig.Custom;

          /**
           * The type of service period anchor config.
           */
          type: ServicePeriodAnchorConfig.Type;
        }

        export type StartDate =
          | 'current_period_end'
          | 'current_period_start'
          | 'phase_start'
          | OtherString;

        export namespace ServicePeriodAnchorConfig {
          export interface Custom {
            /**
             * The day of the month the anchor should be. Ranges from 1 to 31.
             */
            day_of_month: number;

            /**
             * The hour of the day the anchor should be. Ranges from 0 to 23.
             */
            hour: number | null;

            /**
             * The minute of the hour the anchor should be. Ranges from 0 to 59.
             */
            minute: number | null;

            /**
             * The month to start full cycle periods. Ranges from 1 to 12.
             */
            month: number | null;

            /**
             * The second of the minute the anchor should be. Ranges from 0 to 59.
             */
            second: number | null;
          }

          export type Type = 'custom' | 'inherit' | OtherString;
        }
      }
    }

    export namespace InvoiceSettings {
      export interface CustomField {
        /**
         * The name of the custom field.
         */
        name: string;

        /**
         * The value of the custom field.
         */
        value: string;
      }

      export interface Issuer {
        /**
         * The connected account being referenced when `type` is `account`.
         */
        account?: string | Account;

        /**
         * Type of the account referenced.
         */
        type: Issuer.Type;
      }

      export namespace Issuer {
        export type Type = 'account' | 'application' | 'self' | OtherString;
      }
    }

    export namespace Item {
      export interface BillingThresholds {
        /**
         * Usage threshold that triggers the subscription to create an invoice
         */
        usage_gte: number | null;
      }

      export interface Discount {
        /**
         * ID of the coupon to create a new discount for.
         */
        coupon: string | Coupon | null;

        /**
         * ID of an existing discount on the object (or one of its ancestors) to reuse.
         */
        discount: string | _Discount | null;

        /**
         * Details to determine how long the discount should be applied for.
         */
        discount_end?: Discount.DiscountEnd | null;

        /**
         * ID of the promotion code to create a new discount for.
         */
        promotion_code: string | PromotionCode | null;

        settings?: Discount.Settings;
      }

      export interface Trial {
        /**
         * List of price IDs which, if present on the subscription following a paid trial, constitute opting-in to the paid trial.
         */
        converts_to?: Array<string> | null;

        /**
         * Determines the type of trial for this item.
         */
        type: Trial.Type;
      }

      export namespace Discount {
        export interface DiscountEnd {
          /**
           * The discount end timestamp.
           */
          timestamp: number | null;

          /**
           * The discount end type.
           */
          type: 'timestamp';
        }

        export interface Settings {
          service_period_anchor_config: Settings.ServicePeriodAnchorConfig;

          /**
           * The start date of the discount's service period when applying a coupon or promotion code with a service period duration.
           */
          start_date: Settings.StartDate;
        }

        export namespace Settings {
          export interface ServicePeriodAnchorConfig {
            custom?: ServicePeriodAnchorConfig.Custom;

            /**
             * The type of service period anchor config.
             */
            type: ServicePeriodAnchorConfig.Type;
          }

          export type StartDate =
            | 'current_period_end'
            | 'current_period_start'
            | 'phase_start'
            | OtherString;

          export namespace ServicePeriodAnchorConfig {
            export interface Custom {
              /**
               * The day of the month the anchor should be. Ranges from 1 to 31.
               */
              day_of_month: number;

              /**
               * The hour of the day the anchor should be. Ranges from 0 to 23.
               */
              hour: number | null;

              /**
               * The minute of the hour the anchor should be. Ranges from 0 to 59.
               */
              minute: number | null;

              /**
               * The month to start full cycle periods. Ranges from 1 to 12.
               */
              month: number | null;

              /**
               * The second of the minute the anchor should be. Ranges from 0 to 59.
               */
              second: number | null;
            }

            export type Type = 'custom' | 'inherit' | OtherString;
          }
        }
      }

      export namespace Trial {
        export type Type = 'free' | 'paid' | OtherString;
      }
    }

    export namespace PauseCollection {
      export type Behavior =
        | 'keep_as_draft'
        | 'mark_uncollectible'
        | 'void'
        | OtherString;
    }

    export namespace TrialSettings {
      export interface EndBehavior {
        /**
         * Configure how an opt-in following a paid trial is billed when using `billing_behavior: prorate_up_front`.
         */
        prorate_up_front: EndBehavior.ProrateUpFront | null;
      }

      export namespace EndBehavior {
        export type ProrateUpFront = 'defer' | 'include' | OtherString;
      }
    }
  }

  export namespace Prebilling {
    export type UpdateBehavior = 'prebill' | 'reset' | OtherString;
  }
}
export interface SubscriptionScheduleCreateParams {
  /**
   * Configures when the subscription schedule generates prorations for phase transitions. Possible values are `prorate_on_next_phase` or `prorate_up_front` with the default being `prorate_on_next_phase`. `prorate_on_next_phase` will apply phase changes and generate prorations at transition time. `prorate_up_front` will bill for all phases within the current billing cycle up front.
   */
  billing_behavior?: SubscriptionScheduleCreateParams.BillingBehavior;

  /**
   * Controls how prorations and invoices for subscriptions are calculated and orchestrated.
   */
  billing_mode?: SubscriptionScheduleCreateParams.BillingMode;

  /**
   * Sets the billing schedules for the subscription schedule.
   */
  billing_schedules?: Array<SubscriptionScheduleCreateParams.BillingSchedule>;

  /**
   * The identifier of the customer to create the subscription schedule for.
   */
  customer?: string;

  /**
   * The identifier of the account to create the subscription schedule for.
   */
  customer_account?: string;

  /**
   * Object representing the subscription schedule's default settings.
   */
  default_settings?: SubscriptionScheduleCreateParams.DefaultSettings;

  /**
   * Behavior of the subscription schedule and underlying subscription when it ends. Possible values are `release` or `cancel` with the default being `release`. `release` will end the subscription schedule and keep the underlying subscription running. `cancel` will end the subscription schedule and cancel the underlying subscription.
   */
  end_behavior?: SubscriptionScheduleCreateParams.EndBehavior;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Migrate an existing subscription to be managed by a subscription schedule. If this parameter is set, a subscription schedule will be created using the subscription's item(s), set to auto-renew using the subscription's interval. When using this parameter, other parameters (such as phase values) cannot be set. To create a subscription schedule with other modifications, we recommend making two separate API calls.
   */
  from_subscription?: string;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: Emptyable<MetadataParam>;

  /**
   * Configures the subscription's pause behavior and, optionally, its resume behavior. Only one entry is supported.
   */
  pause_schedules?: Array<SubscriptionScheduleCreateParams.PauseSchedule>;

  /**
   * List representing phases of the subscription schedule. Each phase can be customized to have different durations, plans, and coupons. If there are multiple phases, the `end_date` of one phase will always equal the `start_date` of the next phase.
   */
  phases?: Array<SubscriptionScheduleCreateParams.Phase>;

  /**
   * If specified, the invoicing for the given billing cycle iterations will be processed now.
   */
  prebilling?: SubscriptionScheduleCreateParams.Prebilling;

  /**
   * When the subscription schedule starts. We recommend using `now` so that it starts the subscription immediately, and to avoid unexpected behavior due to request delays or clock skew resulting in a slightly backdated or postdated start. You can also use a Unix timestamp to backdate the subscription so that it starts on a past date, or set a future date for the subscription to start on.
   */
  start_date?: number | 'now';
}
export namespace SubscriptionScheduleCreateParams {
  export type BillingBehavior =
    | 'prorate_on_next_phase'
    | 'prorate_up_front'
    | OtherString;

  export interface BillingMode {
    /**
     * Configure behavior for flexible billing mode.
     */
    flexible?: BillingMode.Flexible;

    /**
     * Controls the calculation and orchestration of prorations and invoices for subscriptions. If no value is passed, the default is `flexible`.
     */
    type: BillingMode.Type;
  }

  export interface BillingSchedule {
    /**
     * Configure billing schedule differently for individual subscription items.
     */
    applies_to?: Array<BillingSchedule.AppliesTo>;

    /**
     * The end date for the billing schedule. You must not set this earlier than current period end for every applicable subscription item.
     */
    bill_until: BillingSchedule.BillUntil;

    /**
     * Specify a key for the billing schedule. Must be unique to this field, alphanumeric, and up to 200 characters. If not provided, a unique key will be generated.
     */
    key?: string;
  }

  export interface DefaultSettings {
    /**
     * A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account. The request must be made by a platform account on a connected account in order to set an application fee percentage. For more information, see the application fees [documentation](https://stripe.com/docs/connect/subscriptions#collecting-fees-on-subscriptions).
     */
    application_fee_percent?: number;

    /**
     * Default settings for automatic tax computation.
     */
    automatic_tax?: DefaultSettings.AutomaticTax;

    /**
     * Can be set to `phase_start` to set the anchor to the start of the phase or `automatic` to automatically change it if needed. Cannot be set to `phase_start` if this phase specifies a trial. For more information, see the billing cycle [documentation](https://docs.stripe.com/billing/subscriptions/billing-cycle).
     */
    billing_cycle_anchor?: DefaultSettings.BillingCycleAnchor;

    /**
     * Define thresholds at which an invoice will be sent, and the subscription advanced to a new billing period. Pass an empty string to remove previously-defined thresholds.
     */
    billing_thresholds?: Emptyable<DefaultSettings.BillingThresholds>;

    /**
     * Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay the underlying subscription at the end of each billing cycle using the default source attached to the customer. When sending an invoice, Stripe will email your customer an invoice with payment instructions and mark the subscription as `active`. Defaults to `charge_automatically` on creation.
     */
    collection_method?: DefaultSettings.CollectionMethod;

    /**
     * ID of the default payment method for the subscription schedule. It must belong to the customer associated with the subscription schedule. If not set, invoices will use the default payment method in the customer's invoice settings.
     */
    default_payment_method?: string;

    /**
     * Subscription description, meant to be displayable to the customer. Use this field to optionally store an explanation of the subscription for rendering in Stripe surfaces and certain local payment methods UIs.
     */
    description?: Emptyable<string>;

    /**
     * All invoices will be billed using the specified settings.
     */
    invoice_settings?: DefaultSettings.InvoiceSettings;

    /**
     * The account on behalf of which to charge, for each of the associated subscription's invoices.
     */
    on_behalf_of?: Emptyable<string>;

    /**
     * Configures how the subscription schedule handles billing for phase transitions.
     */
    phase_effective_at?: DefaultSettings.PhaseEffectiveAt;

    /**
     * The data with which to automatically create a Transfer for each of the associated subscription's invoices.
     */
    transfer_data?: Emptyable<DefaultSettings.TransferData>;
  }

  export type EndBehavior =
    | 'cancel'
    | 'none'
    | 'release'
    | 'renew'
    | OtherString;

  export interface PauseSchedule {
    /**
     * A unique identifier for this pause schedule entry.
     */
    key?: string;

    /**
     * Configuration for when and how the subscription pauses.
     */
    pause?: PauseSchedule.Pause;

    /**
     * Configuration for when and how the subscription resumes.
     */
    resume?: PauseSchedule.Resume;
  }

  export interface Phase {
    /**
     * A list of prices and quantities that will generate invoice items appended to the next invoice for this phase. You may pass up to 20 items.
     */
    add_invoice_items?: Array<Phase.AddInvoiceItem>;

    /**
     * A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account. The request must be made by a platform account on a connected account in order to set an application fee percentage. For more information, see the application fees [documentation](https://stripe.com/docs/connect/subscriptions#collecting-fees-on-subscriptions).
     */
    application_fee_percent?: number;

    /**
     * Automatic tax settings for this phase.
     */
    automatic_tax?: Phase.AutomaticTax;

    /**
     * Can be set to `phase_start` to set the anchor to the start of the phase or `automatic` to automatically change it if needed. Cannot be set to `phase_start` if this phase specifies a trial. For more information, see the billing cycle [documentation](https://docs.stripe.com/billing/subscriptions/billing-cycle).
     */
    billing_cycle_anchor?: Phase.BillingCycleAnchor;

    /**
     * Define thresholds at which an invoice will be sent, and the subscription advanced to a new billing period. Pass an empty string to remove previously-defined thresholds.
     */
    billing_thresholds?: Emptyable<Phase.BillingThresholds>;

    /**
     * Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay the underlying subscription at the end of each billing cycle using the default source attached to the customer. When sending an invoice, Stripe will email your customer an invoice with payment instructions and mark the subscription as `active`. Defaults to `charge_automatically` on creation.
     */
    collection_method?: Phase.CollectionMethod;

    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    currency?: string;

    /**
     * ID of the default payment method for the subscription schedule. It must belong to the customer associated with the subscription schedule. If not set, invoices will use the default payment method in the customer's invoice settings.
     */
    default_payment_method?: string;

    /**
     * A list of [Tax Rate](https://docs.stripe.com/api/tax_rates) ids. These Tax Rates will set the Subscription's [`default_tax_rates`](https://docs.stripe.com/api/subscriptions/create#create_subscription-default_tax_rates), which means they will be the Invoice's [`default_tax_rates`](https://docs.stripe.com/api/invoices/create#create_invoice-default_tax_rates) for any Invoices issued by the Subscription during this Phase.
     */
    default_tax_rates?: Emptyable<Array<string>>;

    /**
     * Subscription description, meant to be displayable to the customer. Use this field to optionally store an explanation of the subscription for rendering in Stripe surfaces and certain local payment methods UIs.
     */
    description?: Emptyable<string>;

    /**
     * The coupons to redeem into discounts for the schedule phase. If not specified, inherits the discount from the subscription's customer. Pass an empty string to avoid inheriting any discounts.
     */
    discounts?: Emptyable<Array<Phase.Discount>>;

    /**
     * The number of intervals the phase should last. If set, `end_date` must not be set.
     */
    duration?: Phase.Duration;

    /**
     * Configures how the subscription schedule handles billing for phase transitions.
     */
    effective_at?: Phase.EffectiveAt;

    /**
     * The date at which this phase of the subscription schedule ends. If set, `duration` must not be set.
     */
    end_date?: number;

    /**
     * All invoices will be billed using the specified settings.
     */
    invoice_settings?: Phase.InvoiceSettings;

    /**
     * List of configuration items, each with an attached price, to apply during this phase of the subscription schedule.
     */
    items: Array<Phase.Item>;

    /**
     * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to a phase. Metadata on a schedule's phase will update the underlying subscription's `metadata` when the phase is entered, adding new keys and replacing existing keys in the subscription's `metadata`. Individual keys in the subscription's `metadata` can be unset by posting an empty value to them in the phase's `metadata`. To unset all keys in the subscription's `metadata`, update the subscription directly or unset every key individually from the phase's `metadata`.
     */
    metadata?: MetadataParam;

    /**
     * The account on behalf of which to charge, for each of the associated subscription's invoices.
     */
    on_behalf_of?: string;

    /**
     * If specified, payment collection for this subscription will be paused. Note that the subscription status will be unchanged and will not be updated to `paused`. Learn more about [pausing collection](https://docs.stripe.com/billing/subscriptions/pause-payment).
     */
    pause_collection?: Phase.PauseCollection;

    /**
     * Controls whether the subscription schedule should create [prorations](https://docs.stripe.com/billing/subscriptions/prorations) when transitioning to this phase if there is a difference in billing configuration. It's different from the request-level [proration_behavior](https://docs.stripe.com/api/subscription_schedules/update#update_subscription_schedule-proration_behavior) parameter which controls what happens if the update request affects the billing configuration (item price, quantity, etc.) of the current phase.
     */
    proration_behavior?: Phase.ProrationBehavior;

    /**
     * The data with which to automatically create a Transfer for each of the associated subscription's invoices.
     */
    transfer_data?: Phase.TransferData;

    /**
     * If set to true the entire phase is counted as a trial and the customer will not be charged for any fees.
     */
    trial?: boolean;

    /**
     * Specify trial behavior when crossing phase boundaries
     */
    trial_continuation?: Phase.TrialContinuation;

    /**
     * Sets the phase to trialing from the start date to this date. Must be before the phase end date, can not be combined with `trial`
     */
    trial_end?: number;

    /**
     * Settings related to subscription trials.
     */
    trial_settings?: Phase.TrialSettings;
  }

  export interface Prebilling {
    /**
     * This is used to determine the number of billing cycles to prebill.
     */
    iterations: number;

    /**
     * Whether to cancel or preserve `prebilling` if the subscription is updated during the prebilled period. The default value is `reset`.
     */
    update_behavior?: Prebilling.UpdateBehavior;
  }

  export namespace BillingMode {
    export interface Flexible {
      /**
       * Controls how invoices and invoice items display proration amounts and discount amounts.
       */
      proration_discounts?: Flexible.ProrationDiscounts;
    }

    export type Type = 'classic' | 'flexible' | OtherString;

    export namespace Flexible {
      export type ProrationDiscounts = 'included' | 'itemized' | OtherString;
    }
  }

  export namespace BillingSchedule {
    export interface AppliesTo {
      /**
       * The ID of the price object.
       */
      price?: string;

      /**
       * Controls which subscription items the billing schedule applies to.
       */
      type: 'price';
    }

    export interface BillUntil {
      /**
       * Specifies the billing period.
       */
      duration?: BillUntil.Duration;

      /**
       * The end date of the billing schedule.
       */
      timestamp?: number;

      /**
       * Describes how the billing schedule will determine the end date. Either `duration` or `timestamp`.
       */
      type: BillUntil.Type;
    }

    export namespace BillUntil {
      export interface Duration {
        /**
         * Specifies billing duration. Either `day`, `week`, `month` or `year`.
         */
        interval: Duration.Interval;

        /**
         * The multiplier applied to the interval.
         */
        interval_count?: number;
      }

      export type Type = 'duration' | 'timestamp' | OtherString;

      export namespace Duration {
        export type Interval = 'day' | 'month' | 'week' | 'year' | OtherString;
      }
    }
  }

  export namespace DefaultSettings {
    export interface AutomaticTax {
      /**
       * Enabled automatic tax calculation which will automatically compute tax rates on all invoices generated by the subscription.
       */
      enabled: boolean;

      /**
       * The account that's liable for tax. If set, the business address and tax registrations required to perform the tax calculation are loaded from this account. The tax transaction is returned in the report of the connected account.
       */
      liability?: AutomaticTax.Liability;
    }

    export type BillingCycleAnchor = 'automatic' | 'phase_start' | OtherString;

    export interface BillingThresholds {
      /**
       * Monetary threshold that triggers the subscription to advance to a new billing period
       */
      amount_gte?: number;

      /**
       * Indicates if the `billing_cycle_anchor` should be reset when a threshold is reached. If true, `billing_cycle_anchor` will be updated to the date/time the threshold was last reached; otherwise, the value will remain unchanged.
       */
      reset_billing_cycle_anchor?: boolean;
    }

    export type CollectionMethod =
      | 'charge_automatically'
      | 'send_invoice'
      | OtherString;

    export interface InvoiceSettings {
      /**
       * The account tax IDs associated with the subscription schedule. Will be set on invoices generated by the subscription schedule.
       */
      account_tax_ids?: Emptyable<Array<string>>;

      custom_fields?: Emptyable<Array<InvoiceSettings.CustomField>>;

      /**
       * Number of days within which a customer must pay invoices generated by this subscription schedule. This value will be `null` for subscription schedules where `collection_method=charge_automatically`.
       */
      days_until_due?: number;

      description?: Emptyable<string>;

      footer?: Emptyable<string>;

      /**
       * The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.
       */
      issuer?: InvoiceSettings.Issuer;

      /**
       * Settings that control how invoices render in customer-facing interfaces such as the PDF or hosted invoice page.
       */
      rendering?: Emptyable<InvoiceSettings.Rendering>;
    }

    export type PhaseEffectiveAt =
      | 'billing_period_start'
      | 'phase_start'
      | OtherString;

    export interface TransferData {
      /**
       * A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the destination account. By default, the entire amount is transferred to the destination.
       */
      amount_percent?: number;

      /**
       * ID of an existing, connected Stripe account.
       */
      destination: string;
    }

    export namespace AutomaticTax {
      export interface Liability {
        /**
         * The connected account being referenced when `type` is `account`.
         */
        account?: string;

        /**
         * Type of the account referenced in the request.
         */
        type: Liability.Type;
      }

      export namespace Liability {
        export type Type = 'account' | 'application' | 'self' | OtherString;
      }
    }

    export namespace InvoiceSettings {
      export interface CustomField {
        /**
         * The name of the custom field. This may be up to 40 characters.
         */
        name: string;

        /**
         * The value of the custom field. This may be up to 140 characters.
         */
        value: string;
      }

      export interface Issuer {
        /**
         * The connected account being referenced when `type` is `account`.
         */
        account?: string;

        /**
         * Type of the account referenced in the request.
         */
        type: Issuer.Type;
      }

      export interface Rendering {
        /**
         * ID of the invoice rendering template to use for future invoices.
         */
        template?: string;

        /**
         * The specific version of invoice rendering template to use for future invoices. If set to null, the latest version of the template will be used.
         */
        template_version?: Emptyable<number>;
      }

      export namespace Issuer {
        export type Type = 'account' | 'application' | 'self' | OtherString;
      }
    }
  }

  export namespace PauseSchedule {
    export interface Pause {
      /**
       * When to pause the subscription.
       */
      pause_at: Pause.PauseAt;

      /**
       * Settings controlling billing behavior during the pause.
       */
      settings?: Pause.Settings;
    }

    export interface Resume {
      /**
       * When to resume the subscription.
       */
      resume_at: Resume.ResumeAt;

      /**
       * Settings controlling how the subscription resumes.
       */
      settings?: Resume.Settings;
    }

    export namespace Pause {
      export interface PauseAt {
        /**
         * The Unix timestamp at which to pause the subscription. Required when `type` is `timestamp`.
         */
        timestamp?: number;

        /**
         * When to pause the subscription. Use `now` to pause immediately or `timestamp` to pause at a specific time.
         */
        type: PauseAt.Type;
      }

      export interface Settings {
        /**
         * Controls what to bill for when pausing the subscription.
         */
        bill_for?: Settings.BillFor;

        /**
         * Determines whether to generate an invoice for outstanding amounts when pausing. When adding a pause schedule, defaults to `pending_invoice_item`. On updates, the existing value is preserved if not provided.
         */
        invoicing_behavior?: Settings.InvoicingBehavior;

        /**
         * The pause type. Currently only `subscription` is supported.
         */
        type?: Settings.Type;
      }

      export namespace PauseAt {
        export type Type = 'now' | 'timestamp' | OtherString;
      }

      export namespace Settings {
        export interface BillFor {
          /**
           * Controls whether to collect metered usage accrued up to the pause date.
           */
          outstanding_usage_through?: BillFor.OutstandingUsageThrough;

          /**
           * Controls how unused time on subscription items is credited when pausing.
           */
          unused_time_from?: BillFor.UnusedTimeFrom;
        }

        export type InvoicingBehavior =
          | 'invoice'
          | 'pending_invoice_item'
          | OtherString;

        export type Type = 'subscription' | OtherString;

        export namespace BillFor {
          export interface OutstandingUsageThrough {
            /**
             * Determines whether to collect metered usage accrued up to the pause date. When adding a pause schedule, defaults to `pause_at`. On updates, the existing value is preserved if not provided.
             */
            type?: OutstandingUsageThrough.Type;
          }

          export interface UnusedTimeFrom {
            /**
             * Determines which point in the billing period unused time is credited from. When adding a pause schedule, defaults to `pause_at`. On updates, the existing value is preserved if not provided.
             */
            type?: UnusedTimeFrom.Type;
          }

          export namespace OutstandingUsageThrough {
            export type Type = 'none' | 'pause_at' | OtherString;
          }

          export namespace UnusedTimeFrom {
            export type Type =
              | 'item_current_period_start'
              | 'none'
              | 'pause_at'
              | OtherString;
          }
        }
      }
    }

    export namespace Resume {
      export interface ResumeAt {
        /**
         * The duration after which to resume the subscription. Required when `type` is `duration`.
         */
        duration?: ResumeAt.Duration;

        /**
         * The Unix timestamp at which to resume the subscription. Required when `type` is `timestamp`.
         */
        timestamp?: number;

        /**
         * When to resume the subscription. Use `now` to resume immediately, `duration` to resume after a set duration, or `timestamp` to resume at a specific time.
         */
        type: ResumeAt.Type;
      }

      export interface Settings {
        /**
         * Controls the billing cycle anchor when the subscription resumes. When adding a pause schedule, defaults to `resume_at`. On updates, the existing value is preserved if not provided.
         */
        billing_cycle_anchor?: Settings.BillingCycleAnchor;

        /**
         * Controls whether Stripe attempts payment on the resumption invoice and how payment affects the subscription's status. When adding a pause schedule, defaults to `resume_on_payment_success`. On updates, the existing value is preserved if not provided.
         */
        payment_behavior?: Settings.PaymentBehavior;

        /**
         * Determines how to handle prorations when the subscription resumes. When adding a pause schedule, defaults to `create_prorations`. On updates, the existing value is preserved if not provided.
         */
        proration_behavior?: Settings.ProrationBehavior;
      }

      export namespace ResumeAt {
        export interface Duration {
          /**
           * The time unit for the resume duration. One of `day`, `week`, `month`, or `year`.
           */
          interval: Duration.Interval;

          /**
           * The number of intervals after which the subscription resumes.
           */
          interval_count?: number;
        }

        export type Type = 'duration' | 'now' | 'timestamp' | OtherString;

        export namespace Duration {
          export type Interval =
            | 'day'
            | 'month'
            | 'week'
            | 'year'
            | OtherString;
        }
      }

      export namespace Settings {
        export type BillingCycleAnchor =
          | 'resume_at'
          | 'unchanged'
          | OtherString;

        export type PaymentBehavior =
          | 'resume_on_payment_attempt'
          | 'resume_on_payment_success'
          | OtherString;

        export type ProrationBehavior =
          | 'always_invoice'
          | 'create_prorations'
          | 'none'
          | OtherString;
      }
    }
  }

  export namespace Phase {
    export interface AddInvoiceItem {
      /**
       * Controls whether discounts apply to this invoice item. Defaults to true if no value is provided.
       */
      discountable?: boolean;

      /**
       * The coupons to redeem into discounts for the item.
       */
      discounts?: Array<AddInvoiceItem.Discount>;

      /**
       * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
       */
      metadata?: MetadataParam;

      /**
       * The period associated with this invoice item. If not set, `period.start.type` defaults to `max_item_period_start` and `period.end.type` defaults to `min_item_period_end`.
       */
      period?: AddInvoiceItem.Period;

      /**
       * The ID of the price object. One of `price` or `price_data` is required.
       */
      price?: string;

      /**
       * Data used to generate a new [Price](https://docs.stripe.com/api/prices) object inline. One of `price` or `price_data` is required.
       */
      price_data?: AddInvoiceItem.PriceData;

      /**
       * Quantity for this item. Defaults to 1.
       */
      quantity?: number;

      /**
       * The tax rates which apply to the item. When set, the `default_tax_rates` do not apply to this item.
       */
      tax_rates?: Emptyable<Array<string>>;
    }

    export interface AutomaticTax {
      /**
       * Enabled automatic tax calculation which will automatically compute tax rates on all invoices generated by the subscription.
       */
      enabled: boolean;

      /**
       * The account that's liable for tax. If set, the business address and tax registrations required to perform the tax calculation are loaded from this account. The tax transaction is returned in the report of the connected account.
       */
      liability?: AutomaticTax.Liability;
    }

    export type BillingCycleAnchor = 'automatic' | 'phase_start' | OtherString;

    export interface BillingThresholds {
      /**
       * Monetary threshold that triggers the subscription to advance to a new billing period
       */
      amount_gte?: number;

      /**
       * Indicates if the `billing_cycle_anchor` should be reset when a threshold is reached. If true, `billing_cycle_anchor` will be updated to the date/time the threshold was last reached; otherwise, the value will remain unchanged.
       */
      reset_billing_cycle_anchor?: boolean;
    }

    export type CollectionMethod =
      | 'charge_automatically'
      | 'send_invoice'
      | OtherString;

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

      /**
       * Settings for discount application including service period anchoring.
       */
      settings?: Discount.Settings;
    }

    export interface Duration {
      /**
       * Specifies phase duration. Either `day`, `week`, `month` or `year`.
       */
      interval: Duration.Interval;

      /**
       * The multiplier applied to the interval.
       */
      interval_count?: number;
    }

    export type EffectiveAt =
      | 'billing_period_start'
      | 'phase_start'
      | OtherString;

    export interface InvoiceSettings {
      /**
       * The account tax IDs associated with this phase of the subscription schedule. Will be set on invoices generated by this phase of the subscription schedule.
       */
      account_tax_ids?: Emptyable<Array<string>>;

      /**
       * A list of up to 4 custom fields to be displayed on the invoice.
       */
      custom_fields?: Emptyable<Array<InvoiceSettings.CustomField>>;

      /**
       * Number of days within which a customer must pay invoices generated by this subscription schedule. This value will be `null` for subscription schedules where `collection_method=charge_automatically`.
       */
      days_until_due?: number;

      /**
       * An arbitrary string attached to the object. Often useful for displaying to users.
       */
      description?: Emptyable<string>;

      /**
       * Footer to be displayed on the invoice.
       */
      footer?: Emptyable<string>;

      /**
       * The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.
       */
      issuer?: InvoiceSettings.Issuer;
    }

    export interface Item {
      /**
       * Define thresholds at which an invoice will be sent, and the subscription advanced to a new billing period. Pass an empty string to remove previously-defined thresholds.
       */
      billing_thresholds?: Emptyable<Item.BillingThresholds>;

      /**
       * The coupons to redeem into discounts for the subscription item.
       */
      discounts?: Emptyable<Array<Item.Discount>>;

      /**
       * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to a configuration item. Metadata on a configuration item will update the underlying subscription item's `metadata` when the phase is entered, adding new keys and replacing existing keys. Individual keys in the subscription item's `metadata` can be unset by posting an empty value to them in the configuration item's `metadata`. To unset all keys in the subscription item's `metadata`, update the subscription item directly or unset every key individually from the configuration item's `metadata`.
       */
      metadata?: MetadataParam;

      /**
       * The plan ID to subscribe to. You may specify the same ID in `plan` and `price`.
       */
      plan?: string;

      /**
       * The ID of the price object.
       */
      price?: string;

      /**
       * Data used to generate a new [Price](https://docs.stripe.com/api/prices) object inline.
       */
      price_data?: Item.PriceData;

      /**
       * Quantity for the given price. Can be set only if the price's `usage_type` is `licensed` and not `metered`.
       */
      quantity?: number;

      /**
       * A list of [Tax Rate](https://docs.stripe.com/api/tax_rates) ids. These Tax Rates will override the [`default_tax_rates`](https://docs.stripe.com/api/subscriptions/create#create_subscription-default_tax_rates) on the Subscription. When updating, pass an empty string to remove previously-defined tax rates.
       */
      tax_rates?: Emptyable<Array<string>>;

      /**
       * Options that configure the trial on the subscription item.
       */
      trial?: Item.Trial;

      /**
       * The ID of the trial offer to apply to the configuration item.
       */
      trial_offer?: string;
    }

    export interface PauseCollection {
      /**
       * The payment collection behavior for this subscription while paused.
       */
      behavior: PauseCollection.Behavior;
    }

    export type ProrationBehavior =
      | 'always_invoice'
      | 'create_prorations'
      | 'none'
      | OtherString;

    export interface TransferData {
      /**
       * A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the destination account. By default, the entire amount is transferred to the destination.
       */
      amount_percent?: number;

      /**
       * ID of an existing, connected Stripe account.
       */
      destination: string;
    }

    export type TrialContinuation = 'continue' | 'none' | OtherString;

    export interface TrialSettings {
      /**
       * Defines how the subscription should behave when a trial ends.
       */
      end_behavior?: TrialSettings.EndBehavior;
    }

    export namespace AddInvoiceItem {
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
         * End of the invoice item period.
         */
        end: Period.End;

        /**
         * Start of the invoice item period.
         */
        start: Period.Start;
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
         * A positive integer in cents (or local equivalent) (or 0 for a free price) representing how much to charge or a negative integer representing the amount to credit to the customer.
         */
        unit_amount?: number;

        /**
         * Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.
         */
        unit_amount_decimal?: Decimal;
      }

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
            export type Interval =
              | 'day'
              | 'month'
              | 'week'
              | 'year'
              | OtherString;
          }
        }
      }

      export namespace Period {
        export interface End {
          /**
           * A precise Unix timestamp for the end of the invoice item period. Must be greater than or equal to `period.start`.
           */
          timestamp?: number;

          /**
           * Select how to calculate the end of the invoice item period.
           */
          type: End.Type;
        }

        export interface Start {
          /**
           * A precise Unix timestamp for the start of the invoice item period. Must be less than or equal to `period.end`.
           */
          timestamp?: number;

          /**
           * Select how to calculate the start of the invoice item period.
           */
          type: Start.Type;
        }

        export namespace End {
          export type Type =
            | 'min_item_period_end'
            | 'phase_end'
            | 'timestamp'
            | OtherString;
        }

        export namespace Start {
          export type Type =
            | 'max_item_period_start'
            | 'phase_start'
            | 'timestamp'
            | OtherString;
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

    export namespace AutomaticTax {
      export interface Liability {
        /**
         * The connected account being referenced when `type` is `account`.
         */
        account?: string;

        /**
         * Type of the account referenced in the request.
         */
        type: Liability.Type;
      }

      export namespace Liability {
        export type Type = 'account' | 'application' | 'self' | OtherString;
      }
    }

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

      export interface Settings {
        /**
         * Configures service period cycle anchoring.
         */
        service_period_anchor_config?: Settings.ServicePeriodAnchorConfig;

        /**
         * The start date of the discount's service period when applying a coupon or promotion code with a service period duration. Defaults to `phase_start` if omitted.
         */
        start_date?: Settings.StartDate;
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
          export type Interval =
            | 'day'
            | 'month'
            | 'week'
            | 'year'
            | OtherString;
        }
      }

      export namespace Settings {
        export interface ServicePeriodAnchorConfig {
          /**
           * Anchor the service period to a custom date. Type must be `custom` to specify.
           */
          custom?: ServicePeriodAnchorConfig.Custom;

          /**
           * The type of service period anchor config. Defaults to `inherit` if omitted.
           */
          type?: ServicePeriodAnchorConfig.Type;
        }

        export type StartDate =
          | 'current_period_end'
          | 'current_period_start'
          | 'phase_start'
          | OtherString;

        export namespace ServicePeriodAnchorConfig {
          export interface Custom {
            /**
             * The day of the month the anchor should be. Ranges from 1 to 31.
             */
            day_of_month: number;

            /**
             * The hour of the day the anchor should be. Ranges from 0 to 23.
             */
            hour?: number;

            /**
             * The minute of the hour the anchor should be. Ranges from 0 to 59.
             */
            minute?: number;

            /**
             * The month to start full cycle periods. Ranges from 1 to 12.
             */
            month?: number;

            /**
             * The second of the minute the anchor should be. Ranges from 0 to 59.
             */
            second?: number;
          }

          export type Type = 'custom' | 'inherit' | OtherString;
        }
      }
    }

    export namespace Duration {
      export type Interval = 'day' | 'month' | 'week' | 'year' | OtherString;
    }

    export namespace InvoiceSettings {
      export interface CustomField {
        /**
         * The name of the custom field. This may be up to 40 characters.
         */
        name: string;

        /**
         * The value of the custom field. This may be up to 140 characters.
         */
        value: string;
      }

      export interface Issuer {
        /**
         * The connected account being referenced when `type` is `account`.
         */
        account?: string;

        /**
         * Type of the account referenced in the request.
         */
        type: Issuer.Type;
      }

      export namespace Issuer {
        export type Type = 'account' | 'application' | 'self' | OtherString;
      }
    }

    export namespace Item {
      export interface BillingThresholds {
        /**
         * Number of units that meets the billing threshold to advance the subscription to a new billing period (e.g., it takes 10 $5 units to meet a $50 [monetary threshold](https://docs.stripe.com/api/subscriptions/update#update_subscription-billing_thresholds-amount_gte))
         */
        usage_gte: number;
      }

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

        /**
         * Settings for discount application including service period anchoring.
         */
        settings?: Discount.Settings;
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
         * The recurring components of a price such as `interval` and `interval_count`.
         */
        recurring: PriceData.Recurring;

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

      export interface Trial {
        /**
         * List of price IDs which, if present on the subscription following a paid trial, constitute opting-in to the paid trial. Currently only supports at most 1 price ID.
         */
        converts_to?: Array<string>;

        /**
         * Determines the type of trial for this item.
         */
        type: Trial.Type;
      }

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

        export interface Settings {
          /**
           * Configures service period cycle anchoring.
           */
          service_period_anchor_config?: Settings.ServicePeriodAnchorConfig;

          /**
           * The start date of the discount's service period when applying a coupon or promotion code with a service period duration. Defaults to `phase_start` if omitted.
           */
          start_date?: Settings.StartDate;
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
            export type Interval =
              | 'day'
              | 'month'
              | 'week'
              | 'year'
              | OtherString;
          }
        }

        export namespace Settings {
          export interface ServicePeriodAnchorConfig {
            /**
             * Anchor the service period to a custom date. Type must be `custom` to specify.
             */
            custom?: ServicePeriodAnchorConfig.Custom;

            /**
             * The type of service period anchor config. Defaults to `inherit` if omitted.
             */
            type?: ServicePeriodAnchorConfig.Type;
          }

          export type StartDate =
            | 'current_period_end'
            | 'current_period_start'
            | 'phase_start'
            | OtherString;

          export namespace ServicePeriodAnchorConfig {
            export interface Custom {
              /**
               * The day of the month the anchor should be. Ranges from 1 to 31.
               */
              day_of_month: number;

              /**
               * The hour of the day the anchor should be. Ranges from 0 to 23.
               */
              hour?: number;

              /**
               * The minute of the hour the anchor should be. Ranges from 0 to 59.
               */
              minute?: number;

              /**
               * The month to start full cycle periods. Ranges from 1 to 12.
               */
              month?: number;

              /**
               * The second of the minute the anchor should be. Ranges from 0 to 59.
               */
              second?: number;
            }

            export type Type = 'custom' | 'inherit' | OtherString;
          }
        }
      }

      export namespace PriceData {
        export interface Recurring {
          /**
           * Specifies billing frequency. Either `day`, `week`, `month` or `year`.
           */
          interval: Recurring.Interval;

          /**
           * The number of intervals between subscription billings. For example, `interval=month` and `interval_count=3` bills every 3 months. Maximum of three years interval allowed (3 years, 36 months, or 156 weeks).
           */
          interval_count?: number;
        }

        export type TaxBehavior =
          | 'exclusive'
          | 'inclusive'
          | 'unspecified'
          | OtherString;

        export namespace Recurring {
          export type Interval =
            | 'day'
            | 'month'
            | 'week'
            | 'year'
            | OtherString;
        }
      }

      export namespace Trial {
        export type Type = 'free' | 'paid' | OtherString;
      }
    }

    export namespace PauseCollection {
      export type Behavior =
        | 'keep_as_draft'
        | 'mark_uncollectible'
        | 'void'
        | OtherString;
    }

    export namespace TrialSettings {
      export interface EndBehavior {
        /**
         * Configure how an opt-in following a paid trial is billed when using `billing_behavior: prorate_up_front`.
         */
        prorate_up_front?: EndBehavior.ProrateUpFront;
      }

      export namespace EndBehavior {
        export type ProrateUpFront = 'defer' | 'include' | OtherString;
      }
    }
  }

  export namespace Prebilling {
    export type UpdateBehavior = 'prebill' | 'reset' | OtherString;
  }
}
export interface SubscriptionScheduleRetrieveParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface SubscriptionScheduleUpdateParams {
  /**
   * Configures when the subscription schedule generates prorations for phase transitions. Possible values are `prorate_on_next_phase` or `prorate_up_front` with the default being `prorate_on_next_phase`. `prorate_on_next_phase` will apply phase changes and generate prorations at transition time. `prorate_up_front` will bill for all phases within the current billing cycle up front.
   */
  billing_behavior?: SubscriptionScheduleUpdateParams.BillingBehavior;

  /**
   * Sets the billing schedules for the subscription schedule.
   */
  billing_schedules?: Emptyable<
    Array<SubscriptionScheduleUpdateParams.BillingSchedule>
  >;

  /**
   * Object representing the subscription schedule's default settings.
   */
  default_settings?: SubscriptionScheduleUpdateParams.DefaultSettings;

  /**
   * Behavior of the subscription schedule and underlying subscription when it ends. Possible values are `release` or `cancel` with the default being `release`. `release` will end the subscription schedule and keep the underlying subscription running. `cancel` will end the subscription schedule and cancel the underlying subscription.
   */
  end_behavior?: SubscriptionScheduleUpdateParams.EndBehavior;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: Emptyable<MetadataParam>;

  /**
   * The subscription's pause behavior and optional resume behavior. You can provide one entry. Include its `key` to update an existing pause schedule. Omit `pause_schedules` to leave the existing schedule unchanged, or pass an empty string (`""`) to clear it.
   */
  pause_schedules?: Emptyable<
    Array<SubscriptionScheduleUpdateParams.PauseSchedule>
  >;

  /**
   * List representing phases of the subscription schedule. Each phase can be customized to have different durations, plans, and coupons. If there are multiple phases, the `end_date` of one phase will always equal the `start_date` of the next phase. Note that past phases can be omitted.
   */
  phases?: Array<SubscriptionScheduleUpdateParams.Phase>;

  /**
   * If specified, the invoicing for the given billing cycle iterations will be processed now.
   */
  prebilling?: SubscriptionScheduleUpdateParams.Prebilling;

  /**
   * If the update changes the billing configuration (item price, quantity, etc.) of the current phase, indicates how prorations from this change should be handled. The default value is `create_prorations`.
   */
  proration_behavior?: SubscriptionScheduleUpdateParams.ProrationBehavior;
}
export namespace SubscriptionScheduleUpdateParams {
  export type BillingBehavior =
    | 'prorate_on_next_phase'
    | 'prorate_up_front'
    | OtherString;

  export interface BillingSchedule {
    /**
     * Configure billing schedule differently for individual subscription items.
     */
    applies_to?: Array<BillingSchedule.AppliesTo>;

    /**
     * The end date for the billing schedule. You must not set this earlier than current period end for every applicable subscription item.
     */
    bill_until?: BillingSchedule.BillUntil;

    /**
     * Specify a key for the billing schedule. Must be unique to this field, alphanumeric, and up to 200 characters. If not provided, a unique key will be generated.
     */
    key?: string;
  }

  export interface DefaultSettings {
    /**
     * A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account. The request must be made by a platform account on a connected account in order to set an application fee percentage. For more information, see the application fees [documentation](https://stripe.com/docs/connect/subscriptions#collecting-fees-on-subscriptions).
     */
    application_fee_percent?: number;

    /**
     * Default settings for automatic tax computation.
     */
    automatic_tax?: DefaultSettings.AutomaticTax;

    /**
     * Can be set to `phase_start` to set the anchor to the start of the phase or `automatic` to automatically change it if needed. Cannot be set to `phase_start` if this phase specifies a trial. For more information, see the billing cycle [documentation](https://docs.stripe.com/billing/subscriptions/billing-cycle).
     */
    billing_cycle_anchor?: DefaultSettings.BillingCycleAnchor;

    /**
     * Define thresholds at which an invoice will be sent, and the subscription advanced to a new billing period. Pass an empty string to remove previously-defined thresholds.
     */
    billing_thresholds?: Emptyable<DefaultSettings.BillingThresholds>;

    /**
     * Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay the underlying subscription at the end of each billing cycle using the default source attached to the customer. When sending an invoice, Stripe will email your customer an invoice with payment instructions and mark the subscription as `active`. Defaults to `charge_automatically` on creation.
     */
    collection_method?: DefaultSettings.CollectionMethod;

    /**
     * ID of the default payment method for the subscription schedule. It must belong to the customer associated with the subscription schedule. If not set, invoices will use the default payment method in the customer's invoice settings.
     */
    default_payment_method?: string;

    /**
     * Subscription description, meant to be displayable to the customer. Use this field to optionally store an explanation of the subscription for rendering in Stripe surfaces and certain local payment methods UIs.
     */
    description?: Emptyable<string>;

    /**
     * All invoices will be billed using the specified settings.
     */
    invoice_settings?: DefaultSettings.InvoiceSettings;

    /**
     * The account on behalf of which to charge, for each of the associated subscription's invoices.
     */
    on_behalf_of?: Emptyable<string>;

    /**
     * Configures how the subscription schedule handles billing for phase transitions.
     */
    phase_effective_at?: DefaultSettings.PhaseEffectiveAt;

    /**
     * The data with which to automatically create a Transfer for each of the associated subscription's invoices.
     */
    transfer_data?: Emptyable<DefaultSettings.TransferData>;
  }

  export type EndBehavior =
    | 'cancel'
    | 'none'
    | 'release'
    | 'renew'
    | OtherString;

  export interface PauseSchedule {
    /**
     * A unique identifier for this pause schedule entry.
     */
    key?: string;

    /**
     * Configuration for when and how the subscription pauses.
     */
    pause?: PauseSchedule.Pause;

    /**
     * Configuration for when and how the subscription resumes.
     */
    resume?: Emptyable<PauseSchedule.Resume>;
  }

  export interface Phase {
    /**
     * A list of prices and quantities that will generate invoice items appended to the next invoice for this phase. You may pass up to 20 items.
     */
    add_invoice_items?: Array<Phase.AddInvoiceItem>;

    /**
     * A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account. The request must be made by a platform account on a connected account in order to set an application fee percentage. For more information, see the application fees [documentation](https://stripe.com/docs/connect/subscriptions#collecting-fees-on-subscriptions).
     */
    application_fee_percent?: number;

    /**
     * Automatic tax settings for this phase.
     */
    automatic_tax?: Phase.AutomaticTax;

    /**
     * Can be set to `phase_start` to set the anchor to the start of the phase or `automatic` to automatically change it if needed. Cannot be set to `phase_start` if this phase specifies a trial. For more information, see the billing cycle [documentation](https://docs.stripe.com/billing/subscriptions/billing-cycle).
     */
    billing_cycle_anchor?: Phase.BillingCycleAnchor;

    /**
     * Define thresholds at which an invoice will be sent, and the subscription advanced to a new billing period. Pass an empty string to remove previously-defined thresholds.
     */
    billing_thresholds?: Emptyable<Phase.BillingThresholds>;

    /**
     * Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay the underlying subscription at the end of each billing cycle using the default source attached to the customer. When sending an invoice, Stripe will email your customer an invoice with payment instructions and mark the subscription as `active`. Defaults to `charge_automatically` on creation.
     */
    collection_method?: Phase.CollectionMethod;

    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    currency?: string;

    /**
     * ID of the default payment method for the subscription schedule. It must belong to the customer associated with the subscription schedule. If not set, invoices will use the default payment method in the customer's invoice settings.
     */
    default_payment_method?: string;

    /**
     * A list of [Tax Rate](https://docs.stripe.com/api/tax_rates) ids. These Tax Rates will set the Subscription's [`default_tax_rates`](https://docs.stripe.com/api/subscriptions/create#create_subscription-default_tax_rates), which means they will be the Invoice's [`default_tax_rates`](https://docs.stripe.com/api/invoices/create#create_invoice-default_tax_rates) for any Invoices issued by the Subscription during this Phase.
     */
    default_tax_rates?: Emptyable<Array<string>>;

    /**
     * Subscription description, meant to be displayable to the customer. Use this field to optionally store an explanation of the subscription for rendering in Stripe surfaces and certain local payment methods UIs.
     */
    description?: Emptyable<string>;

    /**
     * The coupons to redeem into discounts for the schedule phase. If not specified, inherits the discount from the subscription's customer. Pass an empty string to avoid inheriting any discounts.
     */
    discounts?: Emptyable<Array<Phase.Discount>>;

    /**
     * The number of intervals the phase should last. If set, `end_date` must not be set.
     */
    duration?: Phase.Duration;

    /**
     * Configures how the subscription schedule handles billing for phase transitions.
     */
    effective_at?: Phase.EffectiveAt;

    /**
     * The date at which this phase of the subscription schedule ends. If set, `duration` must not be set.
     */
    end_date?: number | 'now';

    /**
     * All invoices will be billed using the specified settings.
     */
    invoice_settings?: Phase.InvoiceSettings;

    /**
     * List of configuration items, each with an attached price, to apply during this phase of the subscription schedule.
     */
    items: Array<Phase.Item>;

    /**
     * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to a phase. Metadata on a schedule's phase will update the underlying subscription's `metadata` when the phase is entered, adding new keys and replacing existing keys in the subscription's `metadata`. Individual keys in the subscription's `metadata` can be unset by posting an empty value to them in the phase's `metadata`. To unset all keys in the subscription's `metadata`, update the subscription directly or unset every key individually from the phase's `metadata`.
     */
    metadata?: MetadataParam;

    /**
     * The account on behalf of which to charge, for each of the associated subscription's invoices.
     */
    on_behalf_of?: string;

    /**
     * If specified, payment collection for this subscription will be paused. Note that the subscription status will be unchanged and will not be updated to `paused`. Learn more about [pausing collection](https://docs.stripe.com/billing/subscriptions/pause-payment).
     */
    pause_collection?: Phase.PauseCollection;

    /**
     * Controls whether the subscription schedule should create [prorations](https://docs.stripe.com/billing/subscriptions/prorations) when transitioning to this phase if there is a difference in billing configuration. It's different from the request-level [proration_behavior](https://docs.stripe.com/api/subscription_schedules/update#update_subscription_schedule-proration_behavior) parameter which controls what happens if the update request affects the billing configuration (item price, quantity, etc.) of the current phase.
     */
    proration_behavior?: Phase.ProrationBehavior;

    /**
     * The date at which this phase of the subscription schedule starts or `now`. Must be set on the first phase. Prefer to specify `now` over an explicit timestamp when appropriate to avoid unexpected behavior due to request delays or clock skew resulting in the phase being slightly backdated or postdated.
     */
    start_date?: number | 'now';

    /**
     * The data with which to automatically create a Transfer for each of the associated subscription's invoices.
     */
    transfer_data?: Phase.TransferData;

    /**
     * If set to true the entire phase is counted as a trial and the customer will not be charged for any fees.
     */
    trial?: boolean;

    /**
     * Specify trial behavior when crossing phase boundaries
     */
    trial_continuation?: Phase.TrialContinuation;

    /**
     * Sets the phase to trialing from the start date to this date. Must be within the phase. When combined with `trial=true`, it must match the phase end date.
     */
    trial_end?: number | 'now';

    /**
     * Settings related to subscription trials.
     */
    trial_settings?: Phase.TrialSettings;
  }

  export interface Prebilling {
    /**
     * This is used to determine the number of billing cycles to prebill.
     */
    iterations: number;

    /**
     * Whether to cancel or preserve `prebilling` if the subscription is updated during the prebilled period. The default value is `reset`.
     */
    update_behavior?: Prebilling.UpdateBehavior;
  }

  export type ProrationBehavior =
    | 'always_invoice'
    | 'create_prorations'
    | 'none'
    | OtherString;

  export namespace BillingSchedule {
    export interface AppliesTo {
      /**
       * The ID of the price object.
       */
      price?: string;

      /**
       * Controls which subscription items the billing schedule applies to.
       */
      type: 'price';
    }

    export interface BillUntil {
      /**
       * Specifies the billing period.
       */
      duration?: BillUntil.Duration;

      /**
       * The end date of the billing schedule.
       */
      timestamp?: number;

      /**
       * Describes how the billing schedule will determine the end date. Either `duration` or `timestamp`.
       */
      type: BillUntil.Type;
    }

    export namespace BillUntil {
      export interface Duration {
        /**
         * Specifies billing duration. Either `day`, `week`, `month` or `year`.
         */
        interval: Duration.Interval;

        /**
         * The multiplier applied to the interval.
         */
        interval_count?: number;
      }

      export type Type = 'duration' | 'timestamp' | OtherString;

      export namespace Duration {
        export type Interval = 'day' | 'month' | 'week' | 'year' | OtherString;
      }
    }
  }

  export namespace DefaultSettings {
    export interface AutomaticTax {
      /**
       * Enabled automatic tax calculation which will automatically compute tax rates on all invoices generated by the subscription.
       */
      enabled: boolean;

      /**
       * The account that's liable for tax. If set, the business address and tax registrations required to perform the tax calculation are loaded from this account. The tax transaction is returned in the report of the connected account.
       */
      liability?: AutomaticTax.Liability;
    }

    export type BillingCycleAnchor = 'automatic' | 'phase_start' | OtherString;

    export interface BillingThresholds {
      /**
       * Monetary threshold that triggers the subscription to advance to a new billing period
       */
      amount_gte?: number;

      /**
       * Indicates if the `billing_cycle_anchor` should be reset when a threshold is reached. If true, `billing_cycle_anchor` will be updated to the date/time the threshold was last reached; otherwise, the value will remain unchanged.
       */
      reset_billing_cycle_anchor?: boolean;
    }

    export type CollectionMethod =
      | 'charge_automatically'
      | 'send_invoice'
      | OtherString;

    export interface InvoiceSettings {
      /**
       * The account tax IDs associated with the subscription schedule. Will be set on invoices generated by the subscription schedule.
       */
      account_tax_ids?: Emptyable<Array<string>>;

      custom_fields?: Emptyable<Array<InvoiceSettings.CustomField>>;

      /**
       * Number of days within which a customer must pay invoices generated by this subscription schedule. This value will be `null` for subscription schedules where `collection_method=charge_automatically`.
       */
      days_until_due?: number;

      description?: Emptyable<string>;

      footer?: Emptyable<string>;

      /**
       * The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.
       */
      issuer?: InvoiceSettings.Issuer;

      /**
       * Settings that control how invoices render in customer-facing interfaces such as the PDF or hosted invoice page.
       */
      rendering?: Emptyable<InvoiceSettings.Rendering>;
    }

    export type PhaseEffectiveAt =
      | 'billing_period_start'
      | 'phase_start'
      | OtherString;

    export interface TransferData {
      /**
       * A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the destination account. By default, the entire amount is transferred to the destination.
       */
      amount_percent?: number;

      /**
       * ID of an existing, connected Stripe account.
       */
      destination: string;
    }

    export namespace AutomaticTax {
      export interface Liability {
        /**
         * The connected account being referenced when `type` is `account`.
         */
        account?: string;

        /**
         * Type of the account referenced in the request.
         */
        type: Liability.Type;
      }

      export namespace Liability {
        export type Type = 'account' | 'application' | 'self' | OtherString;
      }
    }

    export namespace InvoiceSettings {
      export interface CustomField {
        /**
         * The name of the custom field. This may be up to 40 characters.
         */
        name: string;

        /**
         * The value of the custom field. This may be up to 140 characters.
         */
        value: string;
      }

      export interface Issuer {
        /**
         * The connected account being referenced when `type` is `account`.
         */
        account?: string;

        /**
         * Type of the account referenced in the request.
         */
        type: Issuer.Type;
      }

      export interface Rendering {
        /**
         * ID of the invoice rendering template to use for future invoices.
         */
        template?: string;

        /**
         * The specific version of invoice rendering template to use for future invoices. If set to null, the latest version of the template will be used.
         */
        template_version?: Emptyable<number>;
      }

      export namespace Issuer {
        export type Type = 'account' | 'application' | 'self' | OtherString;
      }
    }
  }

  export namespace PauseSchedule {
    export interface Pause {
      /**
       * When to pause the subscription.
       */
      pause_at?: Pause.PauseAt;

      /**
       * Settings controlling billing behavior during the pause.
       */
      settings?: Pause.Settings;
    }

    export interface Resume {
      /**
       * When to resume the subscription.
       */
      resume_at?: Resume.ResumeAt;

      /**
       * Settings controlling how the subscription resumes.
       */
      settings?: Resume.Settings;
    }

    export namespace Pause {
      export interface PauseAt {
        /**
         * The Unix timestamp at which to pause the subscription. Required when `type` is `timestamp`.
         */
        timestamp?: number;

        /**
         * When to pause the subscription. Use `now` to pause immediately or `timestamp` to pause at a specific time.
         */
        type: PauseAt.Type;
      }

      export interface Settings {
        /**
         * Controls what to bill for when pausing the subscription.
         */
        bill_for?: Settings.BillFor;

        /**
         * Determines whether to generate an invoice for outstanding amounts when pausing. When adding a pause schedule, defaults to `pending_invoice_item`. On updates, the existing value is preserved if not provided.
         */
        invoicing_behavior?: Settings.InvoicingBehavior;

        /**
         * The pause type. Currently only `subscription` is supported.
         */
        type?: Settings.Type;
      }

      export namespace PauseAt {
        export type Type = 'now' | 'timestamp' | OtherString;
      }

      export namespace Settings {
        export interface BillFor {
          /**
           * Controls whether to collect metered usage accrued up to the pause date.
           */
          outstanding_usage_through?: BillFor.OutstandingUsageThrough;

          /**
           * Controls how unused time on subscription items is credited when pausing.
           */
          unused_time_from?: BillFor.UnusedTimeFrom;
        }

        export type InvoicingBehavior =
          | 'invoice'
          | 'pending_invoice_item'
          | OtherString;

        export type Type = 'subscription' | OtherString;

        export namespace BillFor {
          export interface OutstandingUsageThrough {
            /**
             * Determines whether to collect metered usage accrued up to the pause date. When adding a pause schedule, defaults to `pause_at`. On updates, the existing value is preserved if not provided.
             */
            type?: OutstandingUsageThrough.Type;
          }

          export interface UnusedTimeFrom {
            /**
             * Determines which point in the billing period unused time is credited from. When adding a pause schedule, defaults to `pause_at`. On updates, the existing value is preserved if not provided.
             */
            type?: UnusedTimeFrom.Type;
          }

          export namespace OutstandingUsageThrough {
            export type Type = 'none' | 'pause_at' | OtherString;
          }

          export namespace UnusedTimeFrom {
            export type Type =
              | 'item_current_period_start'
              | 'none'
              | 'pause_at'
              | OtherString;
          }
        }
      }
    }

    export namespace Resume {
      export interface ResumeAt {
        /**
         * The duration after which to resume the subscription. Required when `type` is `duration`.
         */
        duration?: ResumeAt.Duration;

        /**
         * The Unix timestamp at which to resume the subscription. Required when `type` is `timestamp`.
         */
        timestamp?: number;

        /**
         * When to resume the subscription. Use `now` to resume immediately, `duration` to resume after a set duration, or `timestamp` to resume at a specific time.
         */
        type: ResumeAt.Type;
      }

      export interface Settings {
        /**
         * Controls the billing cycle anchor when the subscription resumes. When adding a pause schedule, defaults to `resume_at`. On updates, the existing value is preserved if not provided.
         */
        billing_cycle_anchor?: Settings.BillingCycleAnchor;

        /**
         * Controls whether Stripe attempts payment on the resumption invoice and how payment affects the subscription's status. When adding a pause schedule, defaults to `resume_on_payment_success`. On updates, the existing value is preserved if not provided.
         */
        payment_behavior?: Settings.PaymentBehavior;

        /**
         * Determines how to handle prorations when the subscription resumes. When adding a pause schedule, defaults to `create_prorations`. On updates, the existing value is preserved if not provided.
         */
        proration_behavior?: Settings.ProrationBehavior;
      }

      export namespace ResumeAt {
        export interface Duration {
          /**
           * The time unit for the resume duration. One of `day`, `week`, `month`, or `year`.
           */
          interval: Duration.Interval;

          /**
           * The number of intervals after which the subscription resumes.
           */
          interval_count?: number;
        }

        export type Type = 'duration' | 'now' | 'timestamp' | OtherString;

        export namespace Duration {
          export type Interval =
            | 'day'
            | 'month'
            | 'week'
            | 'year'
            | OtherString;
        }
      }

      export namespace Settings {
        export type BillingCycleAnchor =
          | 'resume_at'
          | 'unchanged'
          | OtherString;

        export type PaymentBehavior =
          | 'resume_on_payment_attempt'
          | 'resume_on_payment_success'
          | OtherString;

        export type ProrationBehavior =
          | 'always_invoice'
          | 'create_prorations'
          | 'none'
          | OtherString;
      }
    }
  }

  export namespace Phase {
    export interface AddInvoiceItem {
      /**
       * Controls whether discounts apply to this invoice item. Defaults to true if no value is provided.
       */
      discountable?: boolean;

      /**
       * The coupons to redeem into discounts for the item.
       */
      discounts?: Array<AddInvoiceItem.Discount>;

      /**
       * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
       */
      metadata?: MetadataParam;

      /**
       * The period associated with this invoice item. If not set, `period.start.type` defaults to `max_item_period_start` and `period.end.type` defaults to `min_item_period_end`.
       */
      period?: AddInvoiceItem.Period;

      /**
       * The ID of the price object. One of `price` or `price_data` is required.
       */
      price?: string;

      /**
       * Data used to generate a new [Price](https://docs.stripe.com/api/prices) object inline. One of `price` or `price_data` is required.
       */
      price_data?: AddInvoiceItem.PriceData;

      /**
       * Quantity for this item. Defaults to 1.
       */
      quantity?: number;

      /**
       * The tax rates which apply to the item. When set, the `default_tax_rates` do not apply to this item.
       */
      tax_rates?: Emptyable<Array<string>>;
    }

    export interface AutomaticTax {
      /**
       * Enabled automatic tax calculation which will automatically compute tax rates on all invoices generated by the subscription.
       */
      enabled: boolean;

      /**
       * The account that's liable for tax. If set, the business address and tax registrations required to perform the tax calculation are loaded from this account. The tax transaction is returned in the report of the connected account.
       */
      liability?: AutomaticTax.Liability;
    }

    export type BillingCycleAnchor = 'automatic' | 'phase_start' | OtherString;

    export interface BillingThresholds {
      /**
       * Monetary threshold that triggers the subscription to advance to a new billing period
       */
      amount_gte?: number;

      /**
       * Indicates if the `billing_cycle_anchor` should be reset when a threshold is reached. If true, `billing_cycle_anchor` will be updated to the date/time the threshold was last reached; otherwise, the value will remain unchanged.
       */
      reset_billing_cycle_anchor?: boolean;
    }

    export type CollectionMethod =
      | 'charge_automatically'
      | 'send_invoice'
      | OtherString;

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

      /**
       * Settings for discount application including service period anchoring.
       */
      settings?: Discount.Settings;
    }

    export interface Duration {
      /**
       * Specifies phase duration. Either `day`, `week`, `month` or `year`.
       */
      interval: Duration.Interval;

      /**
       * The multiplier applied to the interval.
       */
      interval_count?: number;
    }

    export type EffectiveAt =
      | 'billing_period_start'
      | 'phase_start'
      | OtherString;

    export interface InvoiceSettings {
      /**
       * The account tax IDs associated with this phase of the subscription schedule. Will be set on invoices generated by this phase of the subscription schedule.
       */
      account_tax_ids?: Emptyable<Array<string>>;

      /**
       * A list of up to 4 custom fields to be displayed on the invoice.
       */
      custom_fields?: Emptyable<Array<InvoiceSettings.CustomField>>;

      /**
       * Number of days within which a customer must pay invoices generated by this subscription schedule. This value will be `null` for subscription schedules where `collection_method=charge_automatically`.
       */
      days_until_due?: number;

      /**
       * An arbitrary string attached to the object. Often useful for displaying to users.
       */
      description?: Emptyable<string>;

      /**
       * Footer to be displayed on the invoice.
       */
      footer?: Emptyable<string>;

      /**
       * The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.
       */
      issuer?: InvoiceSettings.Issuer;
    }

    export interface Item {
      /**
       * Define thresholds at which an invoice will be sent, and the subscription advanced to a new billing period. Pass an empty string to remove previously-defined thresholds.
       */
      billing_thresholds?: Emptyable<Item.BillingThresholds>;

      /**
       * The coupons to redeem into discounts for the subscription item.
       */
      discounts?: Emptyable<Array<Item.Discount>>;

      /**
       * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to a configuration item. Metadata on a configuration item will update the underlying subscription item's `metadata` when the phase is entered, adding new keys and replacing existing keys. Individual keys in the subscription item's `metadata` can be unset by posting an empty value to them in the configuration item's `metadata`. To unset all keys in the subscription item's `metadata`, update the subscription item directly or unset every key individually from the configuration item's `metadata`.
       */
      metadata?: MetadataParam;

      /**
       * The plan ID to subscribe to. You may specify the same ID in `plan` and `price`.
       */
      plan?: string;

      /**
       * The ID of the price object.
       */
      price?: string;

      /**
       * Data used to generate a new [Price](https://docs.stripe.com/api/prices) object inline.
       */
      price_data?: Item.PriceData;

      /**
       * Quantity for the given price. Can be set only if the price's `usage_type` is `licensed` and not `metered`.
       */
      quantity?: number;

      /**
       * A list of [Tax Rate](https://docs.stripe.com/api/tax_rates) ids. These Tax Rates will override the [`default_tax_rates`](https://docs.stripe.com/api/subscriptions/create#create_subscription-default_tax_rates) on the Subscription. When updating, pass an empty string to remove previously-defined tax rates.
       */
      tax_rates?: Emptyable<Array<string>>;

      /**
       * Options that configure the trial on the subscription item.
       */
      trial?: Item.Trial;

      /**
       * The ID of the trial offer to apply to the configuration item.
       */
      trial_offer?: string;
    }

    export interface PauseCollection {
      /**
       * The payment collection behavior for this subscription while paused.
       */
      behavior: PauseCollection.Behavior;
    }

    export type ProrationBehavior =
      | 'always_invoice'
      | 'create_prorations'
      | 'none'
      | OtherString;

    export interface TransferData {
      /**
       * A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the destination account. By default, the entire amount is transferred to the destination.
       */
      amount_percent?: number;

      /**
       * ID of an existing, connected Stripe account.
       */
      destination: string;
    }

    export type TrialContinuation = 'continue' | 'none' | OtherString;

    export interface TrialSettings {
      /**
       * Defines how the subscription should behave when a trial ends.
       */
      end_behavior?: TrialSettings.EndBehavior;
    }

    export namespace AddInvoiceItem {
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
         * End of the invoice item period.
         */
        end: Period.End;

        /**
         * Start of the invoice item period.
         */
        start: Period.Start;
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
         * A positive integer in cents (or local equivalent) (or 0 for a free price) representing how much to charge or a negative integer representing the amount to credit to the customer.
         */
        unit_amount?: number;

        /**
         * Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.
         */
        unit_amount_decimal?: Decimal;
      }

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
            export type Interval =
              | 'day'
              | 'month'
              | 'week'
              | 'year'
              | OtherString;
          }
        }
      }

      export namespace Period {
        export interface End {
          /**
           * A precise Unix timestamp for the end of the invoice item period. Must be greater than or equal to `period.start`.
           */
          timestamp?: number;

          /**
           * Select how to calculate the end of the invoice item period.
           */
          type: End.Type;
        }

        export interface Start {
          /**
           * A precise Unix timestamp for the start of the invoice item period. Must be less than or equal to `period.end`.
           */
          timestamp?: number;

          /**
           * Select how to calculate the start of the invoice item period.
           */
          type: Start.Type;
        }

        export namespace End {
          export type Type =
            | 'min_item_period_end'
            | 'phase_end'
            | 'timestamp'
            | OtherString;
        }

        export namespace Start {
          export type Type =
            | 'max_item_period_start'
            | 'phase_start'
            | 'timestamp'
            | OtherString;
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

    export namespace AutomaticTax {
      export interface Liability {
        /**
         * The connected account being referenced when `type` is `account`.
         */
        account?: string;

        /**
         * Type of the account referenced in the request.
         */
        type: Liability.Type;
      }

      export namespace Liability {
        export type Type = 'account' | 'application' | 'self' | OtherString;
      }
    }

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

      export interface Settings {
        /**
         * Configures service period cycle anchoring.
         */
        service_period_anchor_config?: Settings.ServicePeriodAnchorConfig;

        /**
         * The start date of the discount's service period when applying a coupon or promotion code with a service period duration. Defaults to `phase_start` if omitted.
         */
        start_date?: Settings.StartDate;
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
          export type Interval =
            | 'day'
            | 'month'
            | 'week'
            | 'year'
            | OtherString;
        }
      }

      export namespace Settings {
        export interface ServicePeriodAnchorConfig {
          /**
           * Anchor the service period to a custom date. Type must be `custom` to specify.
           */
          custom?: ServicePeriodAnchorConfig.Custom;

          /**
           * The type of service period anchor config. Defaults to `inherit` if omitted.
           */
          type?: ServicePeriodAnchorConfig.Type;
        }

        export type StartDate =
          | 'current_period_end'
          | 'current_period_start'
          | 'phase_start'
          | OtherString;

        export namespace ServicePeriodAnchorConfig {
          export interface Custom {
            /**
             * The day of the month the anchor should be. Ranges from 1 to 31.
             */
            day_of_month: number;

            /**
             * The hour of the day the anchor should be. Ranges from 0 to 23.
             */
            hour?: number;

            /**
             * The minute of the hour the anchor should be. Ranges from 0 to 59.
             */
            minute?: number;

            /**
             * The month to start full cycle periods. Ranges from 1 to 12.
             */
            month?: number;

            /**
             * The second of the minute the anchor should be. Ranges from 0 to 59.
             */
            second?: number;
          }

          export type Type = 'custom' | 'inherit' | OtherString;
        }
      }
    }

    export namespace Duration {
      export type Interval = 'day' | 'month' | 'week' | 'year' | OtherString;
    }

    export namespace InvoiceSettings {
      export interface CustomField {
        /**
         * The name of the custom field. This may be up to 40 characters.
         */
        name: string;

        /**
         * The value of the custom field. This may be up to 140 characters.
         */
        value: string;
      }

      export interface Issuer {
        /**
         * The connected account being referenced when `type` is `account`.
         */
        account?: string;

        /**
         * Type of the account referenced in the request.
         */
        type: Issuer.Type;
      }

      export namespace Issuer {
        export type Type = 'account' | 'application' | 'self' | OtherString;
      }
    }

    export namespace Item {
      export interface BillingThresholds {
        /**
         * Number of units that meets the billing threshold to advance the subscription to a new billing period (e.g., it takes 10 $5 units to meet a $50 [monetary threshold](https://docs.stripe.com/api/subscriptions/update#update_subscription-billing_thresholds-amount_gte))
         */
        usage_gte: number;
      }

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

        /**
         * Settings for discount application including service period anchoring.
         */
        settings?: Discount.Settings;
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
         * The recurring components of a price such as `interval` and `interval_count`.
         */
        recurring: PriceData.Recurring;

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

      export interface Trial {
        /**
         * List of price IDs which, if present on the subscription following a paid trial, constitute opting-in to the paid trial. Currently only supports at most 1 price ID.
         */
        converts_to?: Array<string>;

        /**
         * Determines the type of trial for this item.
         */
        type: Trial.Type;
      }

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

        export interface Settings {
          /**
           * Configures service period cycle anchoring.
           */
          service_period_anchor_config?: Settings.ServicePeriodAnchorConfig;

          /**
           * The start date of the discount's service period when applying a coupon or promotion code with a service period duration. Defaults to `phase_start` if omitted.
           */
          start_date?: Settings.StartDate;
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
            export type Interval =
              | 'day'
              | 'month'
              | 'week'
              | 'year'
              | OtherString;
          }
        }

        export namespace Settings {
          export interface ServicePeriodAnchorConfig {
            /**
             * Anchor the service period to a custom date. Type must be `custom` to specify.
             */
            custom?: ServicePeriodAnchorConfig.Custom;

            /**
             * The type of service period anchor config. Defaults to `inherit` if omitted.
             */
            type?: ServicePeriodAnchorConfig.Type;
          }

          export type StartDate =
            | 'current_period_end'
            | 'current_period_start'
            | 'phase_start'
            | OtherString;

          export namespace ServicePeriodAnchorConfig {
            export interface Custom {
              /**
               * The day of the month the anchor should be. Ranges from 1 to 31.
               */
              day_of_month: number;

              /**
               * The hour of the day the anchor should be. Ranges from 0 to 23.
               */
              hour?: number;

              /**
               * The minute of the hour the anchor should be. Ranges from 0 to 59.
               */
              minute?: number;

              /**
               * The month to start full cycle periods. Ranges from 1 to 12.
               */
              month?: number;

              /**
               * The second of the minute the anchor should be. Ranges from 0 to 59.
               */
              second?: number;
            }

            export type Type = 'custom' | 'inherit' | OtherString;
          }
        }
      }

      export namespace PriceData {
        export interface Recurring {
          /**
           * Specifies billing frequency. Either `day`, `week`, `month` or `year`.
           */
          interval: Recurring.Interval;

          /**
           * The number of intervals between subscription billings. For example, `interval=month` and `interval_count=3` bills every 3 months. Maximum of three years interval allowed (3 years, 36 months, or 156 weeks).
           */
          interval_count?: number;
        }

        export type TaxBehavior =
          | 'exclusive'
          | 'inclusive'
          | 'unspecified'
          | OtherString;

        export namespace Recurring {
          export type Interval =
            | 'day'
            | 'month'
            | 'week'
            | 'year'
            | OtherString;
        }
      }

      export namespace Trial {
        export type Type = 'free' | 'paid' | OtherString;
      }
    }

    export namespace PauseCollection {
      export type Behavior =
        | 'keep_as_draft'
        | 'mark_uncollectible'
        | 'void'
        | OtherString;
    }

    export namespace TrialSettings {
      export interface EndBehavior {
        /**
         * Configure how an opt-in following a paid trial is billed when using `billing_behavior: prorate_up_front`.
         */
        prorate_up_front?: EndBehavior.ProrateUpFront;
      }

      export namespace EndBehavior {
        export type ProrateUpFront = 'defer' | 'include' | OtherString;
      }
    }
  }

  export namespace Prebilling {
    export type UpdateBehavior = 'prebill' | 'reset' | OtherString;
  }
}
export interface SubscriptionScheduleListParams extends PaginationParams {
  /**
   * Only return subscription schedules that were created canceled the given date interval.
   */
  canceled_at?: RangeQueryParam | number;

  /**
   * Only return subscription schedules that completed during the given date interval.
   */
  completed_at?: RangeQueryParam | number;

  /**
   * Only return subscription schedules that were created during the given date interval.
   */
  created?: RangeQueryParam | number;

  /**
   * Only return subscription schedules for the given customer. The response will not include subscription schedules for customers with a test clock attached if this parameter is not set.
   */
  customer?: string;

  /**
   * Only return subscription schedules for the given account.
   */
  customer_account?: string;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Only return subscription schedules that were released during the given date interval.
   */
  released_at?: RangeQueryParam | number;

  /**
   * Only return subscription schedules that have not started yet.
   */
  scheduled?: boolean;
}
export interface SubscriptionScheduleAmendParams {
  /**
   * Changes to apply to the phases of the subscription schedule, in the order provided.
   */
  amendments?: Array<SubscriptionScheduleAmendParams.Amendment>;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Provide any time periods to bill in advance.
   */
  prebilling?: Emptyable<Array<SubscriptionScheduleAmendParams.Prebilling>>;

  /**
   * In cases where the amendment changes the currently active phase,
   *  specifies if and how to prorate at the time of the request.
   */
  proration_behavior?: SubscriptionScheduleAmendParams.ProrationBehavior;

  /**
   * Changes to apply to the subscription schedule.
   */
  schedule_settings?: SubscriptionScheduleAmendParams.ScheduleSettings;
}
export namespace SubscriptionScheduleAmendParams {
  export interface Amendment {
    /**
     * Details to identify the end of the time range modified by the proposed change. If not supplied, the amendment is considered a point-in-time operation that only affects the exact timestamp at `amendment_start`, and a restricted set of attributes is supported on the amendment.
     */
    amendment_end?: Amendment.AmendmentEnd;

    /**
     * Details to identify the earliest timestamp where the proposed change should take effect.
     */
    amendment_start: Amendment.AmendmentStart;

    /**
     * For point-in-time amendments (having no `amendment_end`), this attribute lets you set or remove whether the subscription's billing cycle anchor is reset at the `amendment_start` timestamp. For time-span based amendments (having both `amendment_start` and `amendment_end`), the only value valid is `automatic`, which removes any previously configured billing cycle anchor resets scheduled to occur during the window of time spanned by the amendment.
     */
    billing_cycle_anchor?: Amendment.BillingCycleAnchor;

    /**
     * Actions to apply to the billing schedules.
     */
    billing_schedules_actions?: Array<Amendment.BillingSchedulesAction>;

    /**
     * Changes to the coupons being redeemed or discounts being applied during the amendment time span.
     */
    discount_actions?: Array<Amendment.DiscountAction>;

    /**
     * Configures how the subscription schedule handles billing for phase transitions.
     */
    effective_at?: Amendment.EffectiveAt;

    /**
     * Changes to the subscription items during the amendment time span.
     */
    item_actions?: Array<Amendment.ItemAction>;

    /**
     * Instructions for how to modify phase metadata
     */
    metadata_actions?: Array<Amendment.MetadataAction>;

    /**
     * Changes to how Stripe handles prorations during the amendment time span. Affects if and how prorations are created when a future phase starts. In cases where the amendment changes the currently active phase, it is used to determine whether or how to prorate now, at the time of the request. Also supported as a point-in-time operation when `amendment_end` is `null`.
     */
    proration_behavior?: Amendment.ProrationBehavior;

    /**
     * Defines how to pause collection for the underlying subscription throughout the duration of the amendment.
     */
    set_pause_collection?: Amendment.SetPauseCollection;

    /**
     * Ends the subscription schedule early as dictated by either the accompanying amendment's start or end.
     */
    set_schedule_end?: Amendment.SetScheduleEnd;

    /**
     * Settings related to subscription trials.
     */
    trial_settings?: Amendment.TrialSettings;
  }

  export interface Prebilling {
    /**
     * The beginning of the prebilled time period. The default value is `now`.
     */
    bill_from?: Prebilling.BillFrom;

    /**
     * The end of the prebilled time period.
     */
    bill_until?: Prebilling.BillUntil;

    /**
     * When the prebilling invoice should be created. The default value is `now`.
     */
    invoice_at?: 'now';

    /**
     * Whether to cancel or preserve `prebilling` if the subscription is updated during the prebilled period. The default value is `reset`.
     */
    update_behavior?: Prebilling.UpdateBehavior;
  }

  export type ProrationBehavior =
    | 'always_invoice'
    | 'create_prorations'
    | 'none'
    | OtherString;

  export interface ScheduleSettings {
    /**
     * Behavior of the subscription schedule and underlying subscription when it ends.
     */
    end_behavior?: ScheduleSettings.EndBehavior;
  }

  export namespace Amendment {
    export interface AmendmentEnd {
      /**
       * Use the `end` time of a given discount.
       */
      discount_end?: AmendmentEnd.DiscountEnd;

      /**
       * Time span for the amendment starting from the `amendment_start`.
       */
      duration?: AmendmentEnd.Duration;

      /**
       * A precise Unix timestamp for the amendment to end. Must be after the `amendment_start`.
       */
      timestamp?: number;

      /**
       * Select one of three ways to pass the `amendment_end`.
       */
      type: AmendmentEnd.Type;
    }

    export interface AmendmentStart {
      /**
       * Details of another amendment in the same array, immediately after which this amendment should begin.
       */
      amendment_end?: AmendmentStart.AmendmentEnd;

      /**
       * Use the `end` time of a given discount.
       */
      discount_end?: AmendmentStart.DiscountEnd;

      /**
       * A precise Unix timestamp for the amendment to start.
       */
      timestamp?: number;

      /**
       * Select one of three ways to pass the `amendment_start`.
       */
      type: AmendmentStart.Type;
    }

    export type BillingCycleAnchor =
      | 'amendment_start'
      | 'automatic'
      | OtherString;

    export interface BillingSchedulesAction {
      /**
       * Specify which subscription items the billing schedule applies to.
       */
      applies_to?: Array<BillingSchedulesAction.AppliesTo>;

      /**
       * Select the action.
       */
      type: BillingSchedulesAction.Type;
    }

    export interface DiscountAction {
      /**
       * Details of the discount to add.
       */
      add?: DiscountAction.Add;

      /**
       * Details of the discount to remove.
       */
      remove?: DiscountAction.Remove;

      /**
       * Details of the discount to replace the existing discounts with.
       */
      set?: DiscountAction.Set;

      /**
       * Determines the type of discount action.
       */
      type: DiscountAction.Type;
    }

    export type EffectiveAt =
      | 'amendment_start'
      | 'billing_period_start'
      | OtherString;

    export interface ItemAction {
      /**
       * Details of the subscription item to add. If an item with the same `price` exists, it will be replaced by this new item. Otherwise, it adds the new item.
       */
      add?: ItemAction.Add;

      /**
       * Details of the subscription item to remove.
       */
      remove?: ItemAction.Remove;

      /**
       * Details of the subscription item to replace the existing items with. If an item with the `set[price]` already exists, the `items` array is not cleared. Instead, all of the other `set` properties that are passed in this request will replace the existing values for the configuration item.
       */
      set?: ItemAction.Set;

      /**
       * Determines the type of item action.
       */
      type: ItemAction.Type;
    }

    export interface MetadataAction {
      /**
       * Key-value pairs to add to schedule phase metadata. These values will merge with existing schedule phase metadata.
       */
      add?: {
        [key: string]: string;
      };

      /**
       * Keys to remove from schedule phase metadata.
       */
      remove?: Array<string>;

      /**
       * Key-value pairs to set as schedule phase metadata. Existing schedule phase metadata will be overwritten.
       */
      set?: Emptyable<{
        [key: string]: string;
      }>;

      /**
       * Select one of three ways to update phase-level `metadata` on subscription schedules.
       */
      type: MetadataAction.Type;
    }

    export type ProrationBehavior =
      | 'always_invoice'
      | 'create_prorations'
      | 'none'
      | OtherString;

    export interface SetPauseCollection {
      /**
       * Details of the pause_collection behavior to apply to the amendment.
       */
      set?: SetPauseCollection.Set;

      /**
       * Determines the type of the pause_collection amendment.
       */
      type: SetPauseCollection.Type;
    }

    export type SetScheduleEnd =
      | 'amendment_end'
      | 'amendment_start'
      | OtherString;

    export interface TrialSettings {
      /**
       * Defines how the subscription should behave when a trial ends.
       */
      end_behavior?: TrialSettings.EndBehavior;
    }

    export namespace AmendmentEnd {
      export interface DiscountEnd {
        /**
         * The ID of a specific discount.
         */
        discount: string;
      }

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

      export type Type =
        | 'discount_end'
        | 'duration'
        | 'schedule_end'
        | 'timestamp'
        | 'trial_end'
        | 'trial_start'
        | 'upcoming_invoice'
        | OtherString;

      export namespace Duration {
        export type Interval = 'day' | 'month' | 'week' | 'year' | OtherString;
      }
    }

    export namespace AmendmentStart {
      export interface AmendmentEnd {
        /**
         * The position of the previous amendment in the `amendments` array after which this amendment should begin. Indexes start from 0 and must be less than the index of the current amendment in the array.
         */
        index: number;
      }

      export interface DiscountEnd {
        /**
         * The ID of a specific discount.
         */
        discount: string;
      }

      export type Type =
        | 'amendment_end'
        | 'discount_end'
        | 'now'
        | 'schedule_end'
        | 'timestamp'
        | 'trial_end'
        | 'trial_start'
        | 'upcoming_invoice'
        | OtherString;
    }

    export namespace BillingSchedulesAction {
      export interface AppliesTo {
        /**
         * The ID of the price object.
         */
        price?: string;

        /**
         * Controls which subscription items the billing schedule applies to.
         */
        type: 'price';
      }

      export type Type = 'remove' | 'set' | OtherString;
    }

    export namespace DiscountAction {
      export interface Add {
        /**
         * The coupon code to redeem.
         */
        coupon?: string;

        /**
         * An ID of an existing discount for a coupon that was already redeemed.
         */
        discount?: string;

        /**
         * Details to determine how long the discount should be applied for.
         */
        discount_end?: Add.DiscountEnd;

        /**
         * The index, starting at 0, at which to position the new discount. When not supplied, Stripe defaults to appending the discount to the end of the `discounts` array.
         */
        index?: number;

        /**
         * The promotion code to redeem.
         */
        promotion_code?: string;

        /**
         * Settings for discount application including service period anchoring.
         */
        settings?: Add.Settings;
      }

      export interface Remove {
        /**
         * The coupon code to remove from the `discounts` array.
         */
        coupon?: string;

        /**
         * The ID of a discount to remove from the `discounts` array.
         */
        discount?: string;

        /**
         * The ID of a promotion code to remove from the `discounts` array.
         */
        promotion_code?: string;
      }

      export interface Set {
        /**
         * The coupon code to replace the `discounts` array with.
         */
        coupon?: string;

        /**
         * An ID of an existing discount to replace the `discounts` array with.
         */
        discount?: string;

        /**
         * An ID of an existing promotion code to replace the `discounts` array with.
         */
        promotion_code?: string;

        /**
         * Settings for discount application including service period anchoring.
         */
        settings?: Set.Settings;
      }

      export type Type = 'add' | 'remove' | 'set' | OtherString;

      export namespace Add {
        export interface DiscountEnd {
          /**
           * The type of calculation made to determine when the discount ends.
           */
          type: 'amendment_end';
        }

        export interface Settings {
          /**
           * Configures service period cycle anchoring.
           */
          service_period_anchor_config?: Settings.ServicePeriodAnchorConfig;

          /**
           * The start date of the discount's service period when applying a coupon or promotion code with a service period duration. Defaults to `amendment_start` if omitted.
           */
          start_date?: Settings.StartDate;
        }

        export namespace Settings {
          export interface ServicePeriodAnchorConfig {
            /**
             * Anchor the service period to a custom date. Type must be `custom` to specify.
             */
            custom?: ServicePeriodAnchorConfig.Custom;

            /**
             * The type of service period anchor config. Defaults to `inherit` if omitted.
             */
            type?: ServicePeriodAnchorConfig.Type;
          }

          export type StartDate =
            | 'amendment_start'
            | 'current_period_end'
            | 'current_period_start'
            | OtherString;

          export namespace ServicePeriodAnchorConfig {
            export interface Custom {
              /**
               * The day of the month the anchor should be. Ranges from 1 to 31.
               */
              day_of_month: number;

              /**
               * The hour of the day the anchor should be. Ranges from 0 to 23.
               */
              hour?: number;

              /**
               * The minute of the hour the anchor should be. Ranges from 0 to 59.
               */
              minute?: number;

              /**
               * The month to start full cycle periods. Ranges from 1 to 12.
               */
              month?: number;

              /**
               * The second of the minute the anchor should be. Ranges from 0 to 59.
               */
              second?: number;
            }

            export type Type = 'custom' | 'inherit' | OtherString;
          }
        }
      }

      export namespace Set {
        export interface Settings {
          /**
           * Configures service period cycle anchoring.
           */
          service_period_anchor_config?: Settings.ServicePeriodAnchorConfig;

          /**
           * The start date of the discount's service period when applying a coupon or promotion code with a service period duration. Defaults to `amendment_start` if omitted.
           */
          start_date?: Settings.StartDate;
        }

        export namespace Settings {
          export interface ServicePeriodAnchorConfig {
            /**
             * Anchor the service period to a custom date. Type must be `custom` to specify.
             */
            custom?: ServicePeriodAnchorConfig.Custom;

            /**
             * The type of service period anchor config. Defaults to `inherit` if omitted.
             */
            type?: ServicePeriodAnchorConfig.Type;
          }

          export type StartDate =
            | 'amendment_start'
            | 'current_period_end'
            | 'current_period_start'
            | OtherString;

          export namespace ServicePeriodAnchorConfig {
            export interface Custom {
              /**
               * The day of the month the anchor should be. Ranges from 1 to 31.
               */
              day_of_month: number;

              /**
               * The hour of the day the anchor should be. Ranges from 0 to 23.
               */
              hour?: number;

              /**
               * The minute of the hour the anchor should be. Ranges from 0 to 59.
               */
              minute?: number;

              /**
               * The month to start full cycle periods. Ranges from 1 to 12.
               */
              month?: number;

              /**
               * The second of the minute the anchor should be. Ranges from 0 to 59.
               */
              second?: number;
            }

            export type Type = 'custom' | 'inherit' | OtherString;
          }
        }
      }
    }

    export namespace ItemAction {
      export interface Add {
        /**
         * The discounts applied to the item. Subscription item discounts are applied before subscription discounts.
         */
        discounts?: Array<Add.Discount>;

        /**
         * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
         */
        metadata?: MetadataParam;

        /**
         * The ID of the price object.
         */
        price: string;

        /**
         * Quantity for this item.
         */
        quantity?: number;

        /**
         * The tax rates that apply to this subscription item. When set, the `default_tax_rates` on the subscription do not apply to this `subscription_item`.
         */
        tax_rates?: Array<string>;

        /**
         * Options that configure the trial on the subscription item.
         */
        trial?: Add.Trial;

        /**
         * The ID of the trial offer to apply to the configuration item.
         */
        trial_offer?: string;
      }

      export interface Remove {
        /**
         * ID of a price to remove.
         */
        price: string;
      }

      export interface Set {
        /**
         * If an item with the `price` already exists, passing this will override the `discounts` array on the subscription item that matches that price. Otherwise, the `items` array is cleared and a single new item is added with the supplied `discounts`.
         */
        discounts?: Array<Set.Discount>;

        /**
         * If an item with the `price` already exists, passing this will override the `metadata` on the subscription item that matches that price. Otherwise, the `items` array is cleared and a single new item is added with the supplied `metadata`.
         */
        metadata?: MetadataParam;

        /**
         * The ID of the price object.
         */
        price: string;

        /**
         * If an item with the `price` already exists, passing this will override the quantity on the subscription item that matches that price. Otherwise, the `items` array is cleared and a single new item is added with the supplied `quantity`.
         */
        quantity?: number;

        /**
         * If an item with the `price` already exists, passing this will override the `tax_rates` array on the subscription item that matches that price. Otherwise, the `items` array is cleared and a single new item is added with the supplied `tax_rates`.
         */
        tax_rates?: Array<string>;

        /**
         * If an item with the `price` already exists, passing this will override the `trial` configuration on the subscription item that matches that price. Otherwise, the `items` array is cleared and a single new item is added with the supplied `trial`.
         */
        trial?: Set.Trial;

        /**
         * The ID of the trial offer to apply to the configuration item.
         */
        trial_offer?: string;
      }

      export type Type = 'add' | 'remove' | 'set' | OtherString;

      export namespace Add {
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

          /**
           * Settings for discount application including service period anchoring.
           */
          settings?: Discount.Settings;
        }

        export interface Trial {
          /**
           * List of price IDs which, if present on the subscription following a paid trial, constitute opting-in to the paid trial. Currently only supports at most 1 price ID.
           */
          converts_to?: Array<string>;

          /**
           * Determines the type of trial for this item.
           */
          type: Trial.Type;
        }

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

          export interface Settings {
            /**
             * Configures service period cycle anchoring.
             */
            service_period_anchor_config?: Settings.ServicePeriodAnchorConfig;

            /**
             * The start date of the discount's service period when applying a coupon or promotion code with a service period duration. Defaults to `amendment_start` if omitted.
             */
            start_date?: Settings.StartDate;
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
              export type Interval =
                | 'day'
                | 'month'
                | 'week'
                | 'year'
                | OtherString;
            }
          }

          export namespace Settings {
            export interface ServicePeriodAnchorConfig {
              /**
               * Anchor the service period to a custom date. Type must be `custom` to specify.
               */
              custom?: ServicePeriodAnchorConfig.Custom;

              /**
               * The type of service period anchor config. Defaults to `inherit` if omitted.
               */
              type?: ServicePeriodAnchorConfig.Type;
            }

            export type StartDate =
              | 'amendment_start'
              | 'current_period_end'
              | 'current_period_start'
              | OtherString;

            export namespace ServicePeriodAnchorConfig {
              export interface Custom {
                /**
                 * The day of the month the anchor should be. Ranges from 1 to 31.
                 */
                day_of_month: number;

                /**
                 * The hour of the day the anchor should be. Ranges from 0 to 23.
                 */
                hour?: number;

                /**
                 * The minute of the hour the anchor should be. Ranges from 0 to 59.
                 */
                minute?: number;

                /**
                 * The month to start full cycle periods. Ranges from 1 to 12.
                 */
                month?: number;

                /**
                 * The second of the minute the anchor should be. Ranges from 0 to 59.
                 */
                second?: number;
              }

              export type Type = 'custom' | 'inherit' | OtherString;
            }
          }
        }

        export namespace Trial {
          export type Type = 'free' | 'paid' | OtherString;
        }
      }

      export namespace Set {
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

          /**
           * Settings for discount application including service period anchoring.
           */
          settings?: Discount.Settings;
        }

        export interface Trial {
          /**
           * List of price IDs which, if present on the subscription following a paid trial, constitute opting-in to the paid trial. Currently only supports at most 1 price ID.
           */
          converts_to?: Array<string>;

          /**
           * Determines the type of trial for this item.
           */
          type: Trial.Type;
        }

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

          export interface Settings {
            /**
             * Configures service period cycle anchoring.
             */
            service_period_anchor_config?: Settings.ServicePeriodAnchorConfig;

            /**
             * The start date of the discount's service period when applying a coupon or promotion code with a service period duration. Defaults to `amendment_start` if omitted.
             */
            start_date?: Settings.StartDate;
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
              export type Interval =
                | 'day'
                | 'month'
                | 'week'
                | 'year'
                | OtherString;
            }
          }

          export namespace Settings {
            export interface ServicePeriodAnchorConfig {
              /**
               * Anchor the service period to a custom date. Type must be `custom` to specify.
               */
              custom?: ServicePeriodAnchorConfig.Custom;

              /**
               * The type of service period anchor config. Defaults to `inherit` if omitted.
               */
              type?: ServicePeriodAnchorConfig.Type;
            }

            export type StartDate =
              | 'amendment_start'
              | 'current_period_end'
              | 'current_period_start'
              | OtherString;

            export namespace ServicePeriodAnchorConfig {
              export interface Custom {
                /**
                 * The day of the month the anchor should be. Ranges from 1 to 31.
                 */
                day_of_month: number;

                /**
                 * The hour of the day the anchor should be. Ranges from 0 to 23.
                 */
                hour?: number;

                /**
                 * The minute of the hour the anchor should be. Ranges from 0 to 59.
                 */
                minute?: number;

                /**
                 * The month to start full cycle periods. Ranges from 1 to 12.
                 */
                month?: number;

                /**
                 * The second of the minute the anchor should be. Ranges from 0 to 59.
                 */
                second?: number;
              }

              export type Type = 'custom' | 'inherit' | OtherString;
            }
          }
        }

        export namespace Trial {
          export type Type = 'free' | 'paid' | OtherString;
        }
      }
    }

    export namespace MetadataAction {
      export type Type = 'add' | 'remove' | 'set' | OtherString;
    }

    export namespace SetPauseCollection {
      export interface Set {
        /**
         * The payment collection behavior for this subscription while paused.
         */
        behavior: Set.Behavior;
      }

      export type Type = 'remove' | 'set' | OtherString;

      export namespace Set {
        export type Behavior =
          | 'keep_as_draft'
          | 'mark_uncollectible'
          | 'void'
          | OtherString;
      }
    }

    export namespace TrialSettings {
      export interface EndBehavior {
        /**
         * Configure how an opt-in following a paid trial is billed when using `billing_behavior: prorate_up_front`.
         */
        prorate_up_front?: EndBehavior.ProrateUpFront;
      }

      export namespace EndBehavior {
        export type ProrateUpFront = 'defer' | 'include' | OtherString;
      }
    }
  }

  export namespace Prebilling {
    export interface BillFrom {
      /**
       * Start the prebilled period when a specified amendment begins.
       */
      amendment_start?: BillFrom.AmendmentStart;

      /**
       * Start the prebilled period at a precise integer timestamp, starting from the Unix epoch.
       */
      timestamp?: number;

      /**
       * Select one of several ways to pass the `bill_from` value.
       */
      type: BillFrom.Type;
    }

    export interface BillUntil {
      /**
       * End the prebilled period when a specified amendment ends.
       */
      amendment_end?: BillUntil.AmendmentEnd;

      /**
       * Time span for prebilling, starting from `bill_from`.
       */
      duration?: BillUntil.Duration;

      /**
       * End the prebilled period at a precise integer timestamp, starting from the Unix epoch.
       */
      timestamp?: number;

      /**
       * Select one of several ways to pass the `bill_until` value.
       */
      type: BillUntil.Type;
    }

    export type UpdateBehavior = 'prebill' | 'reset' | OtherString;

    export namespace BillFrom {
      export interface AmendmentStart {
        /**
         * The position of the amendment in the `amendments` array with which prebilling should begin. Indexes start from 0 and must be less than the total number of supplied amendments.
         */
        index: number;
      }

      export type Type = 'amendment_start' | 'now' | 'timestamp' | OtherString;
    }

    export namespace BillUntil {
      export interface AmendmentEnd {
        /**
         * The position of the amendment in the `amendments` array at which prebilling should end. Indexes start from 0 and must be less than the total number of supplied amendments.
         */
        index: number;
      }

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

      export type Type =
        | 'amendment_end'
        | 'duration'
        | 'schedule_end'
        | 'timestamp'
        | OtherString;

      export namespace Duration {
        export type Interval = 'day' | 'month' | 'week' | 'year' | OtherString;
      }
    }
  }

  export namespace ScheduleSettings {
    export type EndBehavior = 'cancel' | 'release' | OtherString;
  }
}
export interface SubscriptionScheduleCancelParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * If the subscription schedule is `active`, indicates if a final invoice will be generated that contains any un-invoiced metered usage and new/pending proration invoice items. Defaults to `true`.
   */
  invoice_now?: boolean;

  /**
   * If the subscription schedule is `active`, indicates if the cancellation should be prorated. Defaults to `true`.
   */
  prorate?: boolean;
}
export interface SubscriptionScheduleReleaseParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Keep any cancellation on the subscription that the schedule has set
   */
  preserve_cancel_date?: boolean;
}
export interface SubscriptionScheduleSerializeBatchCancelParams {}
export interface SubscriptionScheduleSerializeBatchCreateParams {}
export interface SubscriptionScheduleSerializeBatchReleaseParams {}
export interface SubscriptionScheduleSerializeBatchUpdateParams {}
