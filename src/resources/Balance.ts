// File generated from our OpenAPI spec

import {StripeResource} from '../StripeResource.js';
import {RequestOptions, Response} from '../lib.js';

export class BalanceResource extends StripeResource {
  /**
   * Retrieves the current account balance, based on the authentication that was used to make the request.
   *  For a sample request, see [Accounting for negative balances](https://docs.stripe.com/docs/connect/account-balances#accounting-for-negative-balances).
   */
  retrieve(
    params?: BalanceRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<Balance>> {
    return this._makeRequest('GET', '/v1/balance', params, options) as any;
  }
}
export interface Balance {
  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'balance';

  /**
   * Available funds that you can transfer or pay out automatically by Stripe or explicitly through the [Transfers API](https://docs.stripe.com/api#transfers) or [Payouts API](https://docs.stripe.com/api#payouts). You can find the available balance for each currency and payment type in the `source_types` property.
   */
  available: Array<Balance.Available>;

  /**
   * Funds held due to negative balances on connected accounts where [account.controller.requirement_collection](https://docs.stripe.com/api/accounts/object#account_object-controller-requirement_collection) is `application`, which includes Custom accounts. You can find the connect reserve balance for each currency and payment type in the `source_types` property.
   */
  connect_reserved?: Array<Balance.ConnectReserved>;

  /**
   * Funds that you can pay out using Instant Payouts.
   */
  instant_available?: Array<Balance.InstantAvailable>;

  issuing?: Balance.Issuing;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * Funds that aren't available in the balance yet. You can find the pending balance for each currency and each payment type in the `source_types` property.
   */
  pending: Array<Balance.Pending>;

  refund_and_dispute_prefunding?: Balance.RefundAndDisputePrefunding;

  risk_reserved?: Balance.RiskReserved;

  settlement_reserved?: Balance.SettlementReserved;

  transit_balances_total?: Balance.TransitBalancesTotal;
}
export namespace Balance {
  export interface Available {
    /**
     * Balance amount.
     */
    amount: number;

    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    currency: string;

    /**
     * Funds eligible for [currency conversion](https://docs.stripe.com/api/v2/money-management/currency-conversions?api-version=preview).
     */
    for_currency_conversion?: Available.ForCurrencyConversion | null;

    source_types?: Available.SourceTypes;
  }

  export interface ConnectReserved {
    /**
     * Balance amount.
     */
    amount: number;

    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    currency: string;

    source_types?: ConnectReserved.SourceTypes;
  }

  export interface InstantAvailable {
    /**
     * Balance amount.
     */
    amount: number;

    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    currency: string;

    /**
     * Breakdown of balance by destination.
     */
    net_available?: Array<InstantAvailable.NetAvailable>;

    source_types?: InstantAvailable.SourceTypes;
  }

  export interface Issuing {
    /**
     * Funds that are available for use.
     */
    available: Array<Issuing.Available>;
  }

  export interface Pending {
    /**
     * Balance amount.
     */
    amount: number;

    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    currency: string;

    source_types?: Pending.SourceTypes;
  }

  export interface RefundAndDisputePrefunding {
    /**
     * Funds that are available for use.
     */
    available: Array<RefundAndDisputePrefunding.Available>;

    /**
     * Funds that are pending
     */
    pending: Array<RefundAndDisputePrefunding.Pending>;
  }

  export interface RiskReserved {
    /**
     * Funds that are available for use.
     */
    available: Array<RiskReserved.Available>;

    /**
     * Funds that are pending
     */
    pending: Array<RiskReserved.Pending>;
  }

  export interface SettlementReserved {
    /**
     * Funds that are available for use.
     */
    available: Array<SettlementReserved.Available>;

    /**
     * Funds that are pending
     */
    pending: Array<SettlementReserved.Pending>;
  }

  export interface TransitBalancesTotal {
    /**
     * Funds that are available for use.
     */
    available: Array<TransitBalancesTotal.Available>;

    /**
     * Funds that are pending
     */
    pending: Array<TransitBalancesTotal.Pending>;
  }

  export namespace Available {
    export interface ForCurrencyConversion {
      /**
       * Balance amount eligible for conversion.
       */
      amount: number;

      /**
       * Supported destination currencies.
       */
      to_currencies: Array<string>;
    }

    export interface SourceTypes {
      /**
       * Amount coming from [legacy US ACH payments](https://docs.stripe.com/ach-deprecated).
       */
      bank_account?: number;

      /**
       * Amount coming from most payment methods, including cards as well as [non-legacy bank debits](https://docs.stripe.com/payments/bank-debits).
       */
      card?: number;

      /**
       * Amount coming from [FPX](https://docs.stripe.com/payments/fpx), a Malaysian payment method.
       */
      fpx?: number;
    }
  }

  export namespace ConnectReserved {
    export interface SourceTypes {
      /**
       * Amount coming from [legacy US ACH payments](https://docs.stripe.com/ach-deprecated).
       */
      bank_account?: number;

      /**
       * Amount coming from most payment methods, including cards as well as [non-legacy bank debits](https://docs.stripe.com/payments/bank-debits).
       */
      card?: number;

      /**
       * Amount coming from [FPX](https://docs.stripe.com/payments/fpx), a Malaysian payment method.
       */
      fpx?: number;
    }
  }

  export namespace InstantAvailable {
    export interface NetAvailable {
      /**
       * Net balance amount, subtracting fees from platform-set pricing.
       */
      amount: number;

      /**
       * ID of the external account for this net balance (not expandable).
       */
      destination: string;

      /**
       * ID of the v2 Payout Method for this net balance (not expandable).
       */
      payout_method?: string | null;

      source_types?: NetAvailable.SourceTypes;
    }

    export interface SourceTypes {
      /**
       * Amount coming from [legacy US ACH payments](https://docs.stripe.com/ach-deprecated).
       */
      bank_account?: number;

      /**
       * Amount coming from most payment methods, including cards as well as [non-legacy bank debits](https://docs.stripe.com/payments/bank-debits).
       */
      card?: number;

      /**
       * Amount coming from [FPX](https://docs.stripe.com/payments/fpx), a Malaysian payment method.
       */
      fpx?: number;
    }

    export namespace NetAvailable {
      export interface SourceTypes {
        /**
         * Amount coming from [legacy US ACH payments](https://docs.stripe.com/ach-deprecated).
         */
        bank_account?: number;

        /**
         * Amount coming from most payment methods, including cards as well as [non-legacy bank debits](https://docs.stripe.com/payments/bank-debits).
         */
        card?: number;

        /**
         * Amount coming from [FPX](https://docs.stripe.com/payments/fpx), a Malaysian payment method.
         */
        fpx?: number;
      }
    }
  }

  export namespace Issuing {
    export interface Available {
      /**
       * Balance amount.
       */
      amount: number;

      /**
       * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
       */
      currency: string;

      source_types?: Available.SourceTypes;
    }

    export namespace Available {
      export interface SourceTypes {
        /**
         * Amount coming from [legacy US ACH payments](https://docs.stripe.com/ach-deprecated).
         */
        bank_account?: number;

        /**
         * Amount coming from most payment methods, including cards as well as [non-legacy bank debits](https://docs.stripe.com/payments/bank-debits).
         */
        card?: number;

        /**
         * Amount coming from [FPX](https://docs.stripe.com/payments/fpx), a Malaysian payment method.
         */
        fpx?: number;
      }
    }
  }

  export namespace Pending {
    export interface SourceTypes {
      /**
       * Amount coming from [legacy US ACH payments](https://docs.stripe.com/ach-deprecated).
       */
      bank_account?: number;

      /**
       * Amount coming from most payment methods, including cards as well as [non-legacy bank debits](https://docs.stripe.com/payments/bank-debits).
       */
      card?: number;

      /**
       * Amount coming from [FPX](https://docs.stripe.com/payments/fpx), a Malaysian payment method.
       */
      fpx?: number;
    }
  }

  export namespace RefundAndDisputePrefunding {
    export interface Available {
      /**
       * Balance amount.
       */
      amount: number;

      /**
       * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
       */
      currency: string;

      source_types?: Available.SourceTypes;
    }

    export interface Pending {
      /**
       * Balance amount.
       */
      amount: number;

      /**
       * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
       */
      currency: string;

      source_types?: Pending.SourceTypes;
    }

    export namespace Available {
      export interface SourceTypes {
        /**
         * Amount coming from [legacy US ACH payments](https://docs.stripe.com/ach-deprecated).
         */
        bank_account?: number;

        /**
         * Amount coming from most payment methods, including cards as well as [non-legacy bank debits](https://docs.stripe.com/payments/bank-debits).
         */
        card?: number;

        /**
         * Amount coming from [FPX](https://docs.stripe.com/payments/fpx), a Malaysian payment method.
         */
        fpx?: number;
      }
    }

    export namespace Pending {
      export interface SourceTypes {
        /**
         * Amount coming from [legacy US ACH payments](https://docs.stripe.com/ach-deprecated).
         */
        bank_account?: number;

        /**
         * Amount coming from most payment methods, including cards as well as [non-legacy bank debits](https://docs.stripe.com/payments/bank-debits).
         */
        card?: number;

        /**
         * Amount coming from [FPX](https://docs.stripe.com/payments/fpx), a Malaysian payment method.
         */
        fpx?: number;
      }
    }
  }

  export namespace RiskReserved {
    export interface Available {
      /**
       * Balance amount.
       */
      amount: number;

      /**
       * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
       */
      currency: string;

      source_types?: Available.SourceTypes;
    }

    export interface Pending {
      /**
       * Balance amount.
       */
      amount: number;

      /**
       * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
       */
      currency: string;

      source_types?: Pending.SourceTypes;
    }

    export namespace Available {
      export interface SourceTypes {
        /**
         * Amount coming from [legacy US ACH payments](https://docs.stripe.com/ach-deprecated).
         */
        bank_account?: number;

        /**
         * Amount coming from most payment methods, including cards as well as [non-legacy bank debits](https://docs.stripe.com/payments/bank-debits).
         */
        card?: number;

        /**
         * Amount coming from [FPX](https://docs.stripe.com/payments/fpx), a Malaysian payment method.
         */
        fpx?: number;
      }
    }

    export namespace Pending {
      export interface SourceTypes {
        /**
         * Amount coming from [legacy US ACH payments](https://docs.stripe.com/ach-deprecated).
         */
        bank_account?: number;

        /**
         * Amount coming from most payment methods, including cards as well as [non-legacy bank debits](https://docs.stripe.com/payments/bank-debits).
         */
        card?: number;

        /**
         * Amount coming from [FPX](https://docs.stripe.com/payments/fpx), a Malaysian payment method.
         */
        fpx?: number;
      }
    }
  }

  export namespace SettlementReserved {
    export interface Available {
      /**
       * Balance amount.
       */
      amount: number;

      /**
       * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
       */
      currency: string;

      source_types?: Available.SourceTypes;
    }

    export interface Pending {
      /**
       * Balance amount.
       */
      amount: number;

      /**
       * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
       */
      currency: string;

      source_types?: Pending.SourceTypes;
    }

    export namespace Available {
      export interface SourceTypes {
        /**
         * Amount coming from [legacy US ACH payments](https://docs.stripe.com/ach-deprecated).
         */
        bank_account?: number;

        /**
         * Amount coming from most payment methods, including cards as well as [non-legacy bank debits](https://docs.stripe.com/payments/bank-debits).
         */
        card?: number;

        /**
         * Amount coming from [FPX](https://docs.stripe.com/payments/fpx), a Malaysian payment method.
         */
        fpx?: number;
      }
    }

    export namespace Pending {
      export interface SourceTypes {
        /**
         * Amount coming from [legacy US ACH payments](https://docs.stripe.com/ach-deprecated).
         */
        bank_account?: number;

        /**
         * Amount coming from most payment methods, including cards as well as [non-legacy bank debits](https://docs.stripe.com/payments/bank-debits).
         */
        card?: number;

        /**
         * Amount coming from [FPX](https://docs.stripe.com/payments/fpx), a Malaysian payment method.
         */
        fpx?: number;
      }
    }
  }

  export namespace TransitBalancesTotal {
    export interface Available {
      /**
       * Balance amount.
       */
      amount: number;

      /**
       * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
       */
      currency: string;

      source_types?: Available.SourceTypes;
    }

    export interface Pending {
      /**
       * Balance amount.
       */
      amount: number;

      /**
       * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
       */
      currency: string;

      source_types?: Pending.SourceTypes;
    }

    export namespace Available {
      export interface SourceTypes {
        /**
         * Amount coming from [legacy US ACH payments](https://docs.stripe.com/ach-deprecated).
         */
        bank_account?: number;

        /**
         * Amount coming from most payment methods, including cards as well as [non-legacy bank debits](https://docs.stripe.com/payments/bank-debits).
         */
        card?: number;

        /**
         * Amount coming from [FPX](https://docs.stripe.com/payments/fpx), a Malaysian payment method.
         */
        fpx?: number;
      }
    }

    export namespace Pending {
      export interface SourceTypes {
        /**
         * Amount coming from [legacy US ACH payments](https://docs.stripe.com/ach-deprecated).
         */
        bank_account?: number;

        /**
         * Amount coming from most payment methods, including cards as well as [non-legacy bank debits](https://docs.stripe.com/payments/bank-debits).
         */
        card?: number;

        /**
         * Amount coming from [FPX](https://docs.stripe.com/payments/fpx), a Malaysian payment method.
         */
        fpx?: number;
      }
    }
  }
}
export interface BalanceRetrieveParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
