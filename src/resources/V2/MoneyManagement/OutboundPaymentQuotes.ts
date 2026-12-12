// File generated from our OpenAPI spec

import {StripeResource} from '../../../StripeResource.js';
import {V2Amount} from './../V2Amounts.js';
import {OtherString} from '../../../shared.js';
import {RequestOptions, Response} from '../../../lib.js';

export class OutboundPaymentQuoteResource extends StripeResource {
  /**
   * Creates an OutboundPaymentQuote usable in an OutboundPayment.
   * @throws Stripe.CapabilityNotEnabledError
   * @throws Stripe.FeatureNotEnabledError
   */
  create(
    params: V2.MoneyManagement.OutboundPaymentQuoteCreateParams,
    options?: RequestOptions
  ): Promise<Response<OutboundPaymentQuote>> {
    return this._makeRequest(
      'POST',
      '/v2/money_management/outbound_payment_quotes',
      params,
      options
    ) as any;
  }
  /**
   * Retrieves the details of an existing OutboundPaymentQuote by passing the unique OutboundPaymentQuote ID.
   */
  retrieve(
    id: string,
    params?: V2.MoneyManagement.OutboundPaymentQuoteRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<OutboundPaymentQuote>> {
    return this._makeRequest(
      'GET',
      `/v2/money_management/outbound_payment_quotes/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
}
export interface OutboundPaymentQuote {
  /**
   * Unique identifier for the OutboundPaymentQuote.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value of the object field.
   */
  object: 'v2.money_management.outbound_payment_quote';

  /**
   * The "presentment amount" for the OutboundPaymentQuote.
   */
  amount: V2Amount;

  /**
   * Time at which the OutboundPaymentQuote was created.
   * Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.
   */
  created: string;

  /**
   * Delivery options to be used to send the OutboundPayment.
   */
  delivery_options?: OutboundPaymentQuote.DeliveryOptions;

  /**
   * The estimated fees for the OutboundPaymentQuote.
   */
  estimated_fees: Array<OutboundPaymentQuote.EstimatedFee>;

  /**
   * Details about the sender of an OutboundPaymentQuote.
   */
  from: OutboundPaymentQuote.From;

  /**
   * The underlying FXQuote details for the OutboundPaymentQuote.
   */
  fx_quote: OutboundPaymentQuote.FxQuote;

  /**
   * Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
   */
  livemode: boolean;

  /**
   * Details about the recipient of an OutboundPaymentQuote.
   */
  to: OutboundPaymentQuote.To;
}
export namespace OutboundPaymentQuote {
  export interface DeliveryOptions {
    /**
     * Open Enum. Method for bank account.
     */
    bank_account?: DeliveryOptions.BankAccount;

    /**
     * Open Enum. Speed of the payout.
     */
    speed?: DeliveryOptions.Speed;
  }

  export interface EstimatedFee {
    /**
     * The fee amount for corresponding fee type.
     */
    amount: V2Amount;

    /**
     * Details about the network and options associated with this fee. Present when type is network_fee.
     */
    network_fee_details?: EstimatedFee.NetworkFeeDetails;

    /**
     * Tax charged for this fee, if applicable. Value expressed as a decimal string in major units.
     */
    tax_amount?: EstimatedFee.TaxAmount;

    /**
     * The fee type.
     */
    type: EstimatedFee.Type;
  }

  export interface From {
    /**
     * The monetary amount debited from the sender, only set on responses.
     */
    debited: V2Amount;

    /**
     * The FinancialAccount that funds were pulled from.
     */
    financial_account: string;
  }

  export interface FxQuote {
    /**
     * The duration the exchange rate lock remains valid from creation time. Allowed value is five_minutes or none.
     */
    lock_duration: FxQuote.LockDuration;

    /**
     * Time at which the rate lock will expire, measured in seconds since the Unix epoch. Null when rate locking is not supported.
     */
    lock_expires_at?: string;

    /**
     * Lock status of the quote. Transitions from active to expired once past the lock_expires_at timestamp. Value can be active, expired or none.
     */
    lock_status: FxQuote.LockStatus;

    /**
     * Key pair: from currency Value: exchange rate going from_currency -> to_currency.
     */
    rates: {
      [key: string]: FxQuote.Rates;
    };

    /**
     * The currency that the transaction is exchanging to.
     */
    to_currency: string;
  }

  export interface To {
    /**
     * The monetary amount being credited to the payout method.
     */
    credited: V2Amount;

    /**
     * The payout method which the OutboundPayment uses to send payout.
     */
    payout_method: string;

    /**
     * Payout method options for the OutboundPaymentQuote.
     */
    payout_method_options?: To.PayoutMethodOptions;

    /**
     * To which account the OutboundPayment is sent.
     */
    recipient: string;
  }

  export namespace DeliveryOptions {
    export type BankAccount = 'automatic' | 'local' | 'wire' | OtherString;

    export type Speed =
      | 'instant'
      | 'next_business_day'
      | 'standard'
      | OtherString;
  }

  export namespace EstimatedFee {
    export interface NetworkFeeDetails {
      /**
       * The network associated with the fee.
       */
      network: NetworkFeeDetails.Network;

      /**
       * Per-network options that affect the fee.
       */
      network_options: NetworkFeeDetails.NetworkOptions;
    }

    export interface TaxAmount {
      /**
       * Currency code.
       */
      currency: string;

      /**
       * Tax amount value represented as a decimal string in major units.
       */
      value_decimal: string;
    }

    export type Type =
      | 'cross_border_payout_fee'
      | 'foreign_exchange_fee'
      | 'instant_payout_fee'
      | 'network_fee'
      | 'next_day_payout_fee'
      | 'real_time_payout_fee'
      | 'standard_payout_fee'
      | 'wire_payout_fee'
      | OtherString;

    export namespace NetworkFeeDetails {
      export type Network =
        | 'ach'
        | 'becs'
        | 'eft'
        | 'fedwire'
        | 'fps'
        | 'local'
        | 'npp'
        | 'rtp'
        | 'sepa'
        | 'sepa_instant'
        | 'swift'
        | 'tips'
        | OtherString;

      export interface NetworkOptions {
        /**
         * ACH-specific network fee options.
         */
        ach?: NetworkOptions.Ach;
      }

      export namespace NetworkOptions {
        export interface Ach {
          /**
           * Open Enum. ACH submission timing.
           */
          submission?: Ach.Submission;
        }

        export namespace Ach {
          export type Submission = 'next_day' | 'same_day' | OtherString;
        }
      }
    }
  }

  export namespace FxQuote {
    export type LockDuration = 'five_minutes' | 'none' | OtherString;

    export type LockStatus = 'active' | 'expired' | 'none' | OtherString;

    export interface Rates {
      /**
       * The exchange rate going from_currency -> to_currency.
       */
      exchange_rate: string;
    }
  }

  export namespace To {
    export interface PayoutMethodOptions {
      /**
       * Options for bank account payout methods.
       */
      bank_account?: PayoutMethodOptions.BankAccount;
    }

    export namespace PayoutMethodOptions {
      export interface BankAccount {
        /**
         * Per-network configuration options.
         */
        preferred_network_options?: BankAccount.PreferredNetworkOptions;

        /**
         * The preferred networks to use for this OutboundPayment.
         */
        preferred_networks?: Array<BankAccount.PreferredNetwork>;
      }

      export namespace BankAccount {
        export interface PreferredNetworkOptions {
          /**
           * ACH-specific network options.
           */
          ach?: PreferredNetworkOptions.Ach;
        }

        export type PreferredNetwork =
          | 'ach'
          | 'becs'
          | 'eft'
          | 'fedwire'
          | 'fps'
          | 'npp'
          | 'rtp'
          | 'sepa'
          | 'sepa_credit'
          | 'sepa_instant'
          | 'swift'
          | 'tips'
          | OtherString;

        export namespace PreferredNetworkOptions {
          export interface Ach {
            /**
             * Freeform ACH addenda (max 80 characters) included in the NACHA submission.
             */
            addenda?: string;

            /**
             * Open Enum. ACH submission timing.
             */
            submission?: Ach.Submission;

            /**
             * The transaction purpose for this ACH payment.
             */
            transaction_purpose?: Ach.TransactionPurpose;
          }

          export namespace Ach {
            export type Submission = 'next_day' | 'same_day' | OtherString;

            export type TransactionPurpose = 'payroll' | OtherString;
          }
        }
      }
    }
  }
}
export namespace V2 {
  export namespace MoneyManagement {
    export interface OutboundPaymentQuoteCreateParams {
      /**
       * The "presentment amount" to be sent to the recipient.
       */
      amount: V2Amount;

      /**
       * Request details about the sender of an OutboundPaymentQuote.
       */
      from: OutboundPaymentQuoteCreateParams.From;

      /**
       * Request details about the recipient of an OutboundPaymentQuote.
       */
      to: OutboundPaymentQuoteCreateParams.To;

      /**
       * Method to be used to send the OutboundPayment.
       */
      delivery_options?: OutboundPaymentQuoteCreateParams.DeliveryOptions;
    }

    export namespace OutboundPaymentQuoteCreateParams {
      export interface From {
        /**
         * Describes the FinancialAccount's currency drawn from.
         */
        currency: string;

        /**
         * The FinancialAccount that funds were pulled from.
         */
        financial_account: string;
      }

      export interface To {
        /**
         * Describes the currency to send to the recipient.
         * If included, this currency must match a currency supported by the payout method.
         * Can be omitted in the following cases:
         * - payout method only supports one currency
         * - payout method supports multiple currencies and one of the currencies matches the FA currency
         * - payout method supports multiple currencies and one of the currencies matches the presentment currency
         * Note - when both FA currency and presentment currency are supported, we pick the FA currency to minimize FX.
         */
        currency?: string;

        /**
         * The payout method which the OutboundPayment uses to send payout.
         */
        payout_method?: string;

        /**
         * Payout method options for the OutboundPaymentQuote.
         */
        payout_method_options?: To.PayoutMethodOptions;

        /**
         * To which account the OutboundPayment is sent.
         */
        recipient: string;
      }

      export interface DeliveryOptions {
        /**
         * Open Enum. Method for bank account.
         */
        bank_account?: DeliveryOptions.BankAccount;

        /**
         * Open Enum. Speed of the payout.
         */
        speed?: DeliveryOptions.Speed;
      }

      export namespace DeliveryOptions {
        export type BankAccount = 'automatic' | 'local' | 'wire' | OtherString;

        export type Speed =
          | 'instant'
          | 'next_business_day'
          | 'standard'
          | OtherString;
      }

      export namespace To {
        export interface PayoutMethodOptions {
          /**
           * Options for bank account payout methods.
           */
          bank_account?: PayoutMethodOptions.BankAccount;
        }

        export namespace PayoutMethodOptions {
          export interface BankAccount {
            /**
             * Per-network configuration options.
             */
            preferred_network_options?: BankAccount.PreferredNetworkOptions;

            /**
             * The preferred networks to use for this OutboundPayment.
             */
            preferred_networks?: Array<BankAccount.PreferredNetwork>;
          }

          export namespace BankAccount {
            export interface PreferredNetworkOptions {
              /**
               * ACH-specific network options.
               */
              ach?: PreferredNetworkOptions.Ach;
            }

            export type PreferredNetwork =
              | 'ach'
              | 'becs'
              | 'eft'
              | 'fedwire'
              | 'fps'
              | 'npp'
              | 'rtp'
              | 'sepa'
              | 'sepa_credit'
              | 'sepa_instant'
              | 'swift'
              | 'tips'
              | OtherString;

            export namespace PreferredNetworkOptions {
              export interface Ach {
                /**
                 * Freeform ACH addenda (max 80 characters) included in the NACHA submission.
                 */
                addenda?: string;

                /**
                 * Open Enum. ACH submission timing.
                 */
                submission?: Ach.Submission;

                /**
                 * The transaction purpose for this ACH payment.
                 */
                transaction_purpose?: Ach.TransactionPurpose;
              }

              export namespace Ach {
                export type Submission = 'next_day' | 'same_day' | OtherString;

                export type TransactionPurpose = 'payroll' | OtherString;
              }
            }
          }
        }
      }
    }
  }
}
export namespace V2 {
  export namespace MoneyManagement {
    export interface OutboundPaymentQuoteRetrieveParams {}
  }
}
