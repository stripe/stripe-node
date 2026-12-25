// File generated from our OpenAPI spec

import {Metadata, OtherString, Decimal} from '../../../shared.js';
export interface ContractTerm {
  /**
   * Unique identifier for the term, for example `ctrm_123`. The ID stays the same when you update the term.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value of the object field.
   */
  object: 'v2.billing.contract_term';

  /**
   * Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
   */
  livemode: boolean;

  /**
   * Your own unique name for the term, for example `platform_fee`. You can use it instead of the term ID to refer to
   * the term in requests. It's unique among all terms on the contract.
   */
  lookup_key?: string;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/docs/api/metadata) that you can attach to an object.
   */
  metadata?: Metadata;

  /**
   * Details of the pricing override. Present when `type` is `pricing_override`.
   */
  pricing_override?: ContractTerm.PricingOverride;

  /**
   * Details of the recurring price. Present when `type` is `recurring_price`.
   */
  recurring_price?: ContractTerm.RecurringPrice;

  /**
   * Details of the scheduled fee. Present when `type` is `scheduled_fee`.
   */
  scheduled_fee?: ContractTerm.ScheduledFee;

  /**
   * Present when `type` is `time_commitment`.
   */
  time_commitment?: ContractTerm.TimeCommitment;

  /**
   * The kind of term. The attribute with the same name as the type holds the term's details. For example, if `type` is
   * `recurring_price`, then `recurring_price` holds the details of the term.
   */
  type: ContractTerm.Type;
}
export namespace ContractTerm {
  export interface PricingOverride {
    /**
     * Rules that choose which terms the override applies to. If this is empty, the override applies to all
     * `recurring_price` and `scheduled_fee` terms on the contract.
     */
    criteria: Array<PricingOverride.Criterion>;

    /**
     * When the override stops changing prices. Empty if the override is open-ended.
     */
    ends_at?: PricingOverride.EndsAt;

    /**
     * How much to multiply the price by. Present when `type` is `multiply`.
     */
    multiply?: PricingOverride.Multiply;

    /**
     * The new price. Present when `type` is `overwrite`.
     */
    overwrite?: PricingOverride.Overwrite;

    /**
     * Decides which override wins when more than one override applies to the same term at the same time. Lower numbers
     * win. An override without a priority loses to any override that has one. If two overrides have the same priority, or
     * neither has one, an `overwrite` override wins over a `multiply` override. If they're also the same type, the
     * override that comes first in the contract's list of terms wins. Overrides don't combine: only the winning override
     * changes the price.
     */
    priority?: number;

    /**
     * When the override starts to change prices.
     */
    starts_at: PricingOverride.StartsAt;

    /**
     * How the override changes the price. With `multiply`, Stripe multiplies the original price by a factor, for example
     * `0.8` for 20% off. With `overwrite`, Stripe replaces the original price with a new price.
     */
    type: PricingOverride.Type;
  }

  export interface RecurringPrice {
    /**
     * The exclusive end of the term. Empty if the term is open-ended.
     */
    ends_at?: RecurringPrice.EndsAt;

    /**
     * The ID of the recurring price to bill, for example `price_123`. The price sets the amount and the billing interval,
     * such as $20 per seat each month.
     */
    price: string;

    /**
     * The current number of units, as a decimal string. For example, `"50"` for 50 seats. To see how the quantity changed
     * over time, use the List contract term quantity changes endpoint.
     */
    quantity?: Decimal;

    /**
     * When the term starts.
     */
    starts_at: RecurringPrice.StartsAt;
  }

  export interface ScheduledFee {
    /**
     * The payments of the fee, with the amount and bill time of each. Payments that Stripe already billed stay in the
     * list.
     */
    bill_schedule: ScheduledFee.BillSchedule;

    /**
     * The ID of the product that the fee bills, for example `prod_123`.
     */
    product: string;

    /**
     * The period that the fee pays for, for example the year of onboarding support that a setup fee covers. Stripe shows
     * this period on the invoice and uses it for revenue recognition.
     */
    service_period?: ScheduledFee.ServicePeriod;
  }

  export interface TimeCommitment {
    /**
     * When the commitment ends. `null` means the commitment has no end.
     */
    ends_at?: TimeCommitment.EndsAt;

    /**
     * Present when `type` is `notice_period`.
     */
    notice_period?: TimeCommitment.NoticePeriod;

    /**
     * Present when `type` is `recurring_interval`.
     */
    recurring_interval?: TimeCommitment.RecurringInterval;

    /**
     * When the commitment starts.
     */
    starts_at: TimeCommitment.StartsAt;

    /**
     * The type of cancellation restriction imposed by this commitment.
     */
    type: TimeCommitment.Type;
  }

  export type Type =
    | 'pricing_override'
    | 'recurring_price'
    | 'scheduled_fee'
    | 'time_commitment'
    | OtherString;

  export namespace PricingOverride {
    export interface Criterion {
      /**
       * The IDs of the `recurring_price` and `scheduled_fee` terms that the rule names.
       */
      terms?: Array<string>;

      /**
       * Whether the rule selects terms (`include`) or removes them from the selection (`exclude`).
       */
      type: Criterion.Type;
    }

    export interface EndsAt {
      /**
       * The exclusive end time.
       */
      timestamp: string;
    }

    export interface Multiply {
      /**
       * The number to multiply the original price by, as a decimal string. For example, `"0.85"` gives 15% off, and `"1.1"`
       * adds 10%.
       */
      factor: Decimal;
    }

    export interface Overwrite {
      /**
       * How the new price calculates the amount. With `per_unit`, each unit costs `unit_amount_decimal`. With `tiered`, the
       * price depends on the quantity, as set in `tiers`.
       */
      billing_scheme?: Overwrite.BillingScheme;

      /**
       * The price tiers, from the lowest quantity to the highest.
       */
      tiers?: Array<Overwrite.Tier>;

      /**
       * How Stripe uses `tiers`: `graduated` or `volume`. For more information, see [tiered
       * pricing](https://docs.stripe.com/docs/subscriptions/pricing-models/tiered-pricing).
       */
      tiers_mode?: Overwrite.TiersMode;

      /**
       * The new price of one unit in the smallest currency unit, as a decimal string. For example, `"1500"` in `usd` is
       * $15.00 per unit.
       */
      unit_amount_decimal?: Decimal;
    }

    export interface StartsAt {
      /**
       * The start time. The period includes this exact time.
       */
      timestamp: string;
    }

    export type Type = 'multiply' | 'overwrite' | OtherString;

    export namespace Criterion {
      export type Type = 'exclude' | 'include' | OtherString;
    }

    export namespace Overwrite {
      export type BillingScheme = 'per_unit' | 'tiered';

      export interface Tier {
        /**
         * A fixed amount for the tier in the smallest currency unit, as a decimal string. With `graduated`, Stripe adds the
         * flat amount of each tier that the quantity reaches. With `volume`, Stripe adds only the flat amount of the selected
         * tier.
         */
        flat_amount_decimal?: Decimal;

        /**
         * The price of each unit in this tier in the smallest currency unit, as a decimal string.
         */
        unit_amount_decimal?: Decimal;

        /**
         * The largest quantity in this tier. The tier includes this quantity. Empty for the last tier, which has no upper
         * limit.
         */
        up_to?: bigint;
      }

      export type TiersMode = 'graduated' | 'volume';
    }
  }

  export namespace RecurringPrice {
    export interface EndsAt {
      /**
       * The exclusive end time.
       */
      timestamp: string;
    }

    export interface StartsAt {
      /**
       * The start time. The period includes this exact time.
       */
      timestamp: string;
    }
  }

  export namespace ScheduledFee {
    export interface BillSchedule {
      /**
       * The payments, with the amount and bill time of each. Payments that Stripe already billed stay in the list.
       */
      custom: Array<BillSchedule.Custom>;

      /**
       * The kind of schedule. With `custom`, each payment is listed in `custom`.
       */
      type: BillSchedule.Type;
    }

    export interface ServicePeriod {
      /**
       * The exclusive end of the service period.
       */
      ends_at: ServicePeriod.EndsAt;

      /**
       * The inclusive start of the service period.
       */
      starts_at: ServicePeriod.StartsAt;
    }

    export namespace BillSchedule {
      export interface Custom {
        /**
         * When Stripe bills this payment.
         */
        bill_at: Custom.BillAt;

        /**
         * The number of units, as a decimal string. For example, a `unit_amount_decimal` of `"10000"` and a `quantity` of
         * `"3"` bills $300.00 in `usd`.
         */
        quantity: Decimal;

        /**
         * The price of one unit in the smallest currency unit, as a decimal string. For example, `"250000"` in `usd` is
         * $2,500.00.
         */
        unit_amount_decimal: Decimal;
      }

      export type Type = 'custom' | OtherString;

      export namespace Custom {
        export interface BillAt {
          /**
           * The time at which Stripe bills the amount.
           */
          timestamp: string;
        }
      }
    }

    export namespace ServicePeriod {
      export interface EndsAt {
        /**
         * The exclusive end time.
         */
        timestamp: string;
      }

      export interface StartsAt {
        /**
         * The start time. The period includes this exact time.
         */
        timestamp: string;
      }
    }
  }

  export namespace TimeCommitment {
    export interface EndsAt {
      /**
       * The exclusive end time.
       */
      timestamp: string;
    }

    export interface NoticePeriod {
      /**
       * The interval type of notice period commitment.
       */
      interval: NoticePeriod.Interval;

      /**
       * The number of intervals in the notice period.
       */
      interval_count: number;
    }

    export interface RecurringInterval {
      /**
       * The interval type of recurring interval commitment.
       */
      interval: RecurringInterval.Interval;

      /**
       * The number of intervals in the recurring interval.
       */
      interval_count: number;
    }

    export interface StartsAt {
      /**
       * The start timestamp.
       */
      timestamp?: string;

      /**
       * The type of `starts_at`.
       */
      type: StartsAt.Type;
    }

    export type Type =
      | 'billing_period'
      | 'full_term'
      | 'notice_period'
      | 'recurring_interval'
      | OtherString;

    export namespace NoticePeriod {
      export type Interval = 'day' | 'month' | 'week' | 'year';
    }

    export namespace RecurringInterval {
      export type Interval = 'day' | 'month' | 'week' | 'year';
    }

    export namespace StartsAt {
      export type Type = 'activation' | 'timestamp' | OtherString;
    }
  }
}
