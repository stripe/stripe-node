// File generated from our OpenAPI spec

import {StripeResource} from '../../../StripeResource.js';
import {V2Amount} from './../V2Amounts.js';
import {OtherString} from '../../../shared.js';
import {RequestOptions, V2ListPromise, Response} from '../../../lib.js';

export class ReceivedDebitResource extends StripeResource {
  /**
   * Retrieves a list of ReceivedDebits, given the selected filters.
   */
  list(
    params?: V2.MoneyManagement.ReceivedDebitListParams,
    options?: RequestOptions
  ): V2ListPromise<ReceivedDebit> {
    return this._makeRequest(
      'GET',
      '/v2/money_management/received_debits',
      params,
      options,
      {
        methodType: 'list',
      }
    ) as any;
  }
  /**
   * Retrieves a single ReceivedDebit by ID.
   */
  retrieve(
    id: string,
    params?: V2.MoneyManagement.ReceivedDebitRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<ReceivedDebit>> {
    return this._makeRequest(
      'GET',
      `/v2/money_management/received_debits/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
}
export interface ReceivedDebit {
  /**
   * Unique identifier for the ReceivedDebit.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value of the object field.
   */
  object: 'v2.money_management.received_debit';

  /**
   * Amount and currency of the ReceivedDebit.
   */
  amount: V2Amount;

  /**
   * This object stores details about the originating banking transaction that resulted in the ReceivedDebit. Present if `type` field value is `bank_transfer`.
   */
  bank_transfer?: ReceivedDebit.BankTransfer;

  /**
   * The time at which the ReceivedDebit was created.
   * Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: `2022-09-18T13:22:18.123Z`.
   */
  created: string;

  /**
   * Freeform string sent by the originator of the ReceivedDebit.
   */
  description?: string;

  /**
   * Financial Account on which funds for ReceivedDebit were debited.
   */
  financial_account: string;

  /**
   * Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
   */
  livemode: boolean;

  /**
   * Open Enum. The status of the ReceivedDebit.
   */
  status: ReceivedDebit.Status;

  /**
   * Detailed information about the status of the ReceivedDebit.
   */
  status_details?: ReceivedDebit.StatusDetails;

  /**
   * The time at which the ReceivedDebit transitioned to a particular status.
   */
  status_transitions?: ReceivedDebit.StatusTransitions;

  /**
   * Open Enum. The type of the ReceivedDebit.
   */
  type: ReceivedDebit.Type;
}
export namespace ReceivedDebit {
  export interface BankTransfer {
    /**
     * The Financial Address that was debited.
     */
    financial_address: string;

    /**
     * The bank network the debit was originated on.
     */
    network: BankTransfer.Network;

    /**
     * The originating bank account's credential details.
     */
    originating_bank_account: BankTransfer.OriginatingBankAccount;

    /**
     * Deprecated: Use `bank_transfer.originating_bank_account.type` instead.
     * Open Enum. The type of the payment method used to originate the debit.
     */
    payment_method_type: BankTransfer.PaymentMethodType;

    /**
     * The ID of the SpendingMandate associated with this debit.
     */
    spending_mandate?: string;

    /**
     * The statement descriptor set by the originator of the debit.
     */
    statement_descriptor?: string;

    /**
     * Deprecated: Use `bank_transfer.originating_bank_account.aba` instead.
     * Object containing details of the US Bank Account that originated the debit.
     * Present when the debit was originated via ACH.
     */
    us_bank_account?: BankTransfer.UsBankAccount;
  }

  export type Status =
    | 'canceled'
    | 'failed'
    | 'pending'
    | 'returned'
    | 'succeeded'
    | OtherString;

  export interface StatusDetails {
    /**
     * Information that elaborates on the `failed` status of a ReceivedDebit.
     * It is only present when the ReceivedDebit status is `failed`.
     */
    failed: StatusDetails.Failed;
  }

  export interface StatusTransitions {
    /**
     * The time when the ReceivedDebit was marked as `canceled`.
     * Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: `2022-09-18T13:22:18.123Z`.
     */
    canceled_at?: string;

    /**
     * The time when the ReceivedDebit was marked as `failed`.
     * Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: `2022-09-18T13:22:18.123Z`.
     */
    failed_at?: string;

    /**
     * The time when the ReceivedDebit was marked as `succeeded`.
     * Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: `2022-09-18T13:22:18.123Z`.
     */
    succeeded_at?: string;
  }

  export type Type = 'bank_transfer' | 'external_debit' | OtherString;

  export namespace BankTransfer {
    export type Network = 'ach' | OtherString;

    export interface OriginatingBankAccount {
      /**
       * Details of the originating account. Present when type is `aba`.
       */
      aba?: OriginatingBankAccount.Aba;

      /**
       * The credential type identifying the originating bank account.
       */
      type: OriginatingBankAccount.Type;
    }

    export type PaymentMethodType = 'us_bank_account' | OtherString;

    export interface UsBankAccount {
      /**
       * The name of the bank the debit originated from.
       */
      bank_name?: string;

      /**
       * Open Enum. The bank network the debit was originated on.
       */
      network: UsBankAccount.Network;

      /**
       * The routing number of the bank that originated the debit.
       */
      routing_number?: string;
    }

    export namespace OriginatingBankAccount {
      export interface Aba {
        /**
         * The name of the account holder that originated the debit, as provided by the ACH network.
         */
        account_holder_name?: string;

        /**
         * The name of the bank the debit originated from.
         */
        bank_name?: string;

        /**
         * The routing number of the bank that originated the debit.
         */
        routing_number?: string;
      }

      export type Type = 'aba' | OtherString;
    }

    export namespace UsBankAccount {
      export type Network = 'ach' | OtherString;
    }
  }

  export namespace StatusDetails {
    export interface Failed {
      /**
       * Open Enum. The reason for the failure of the ReceivedDebit.
       */
      reason: Failed.Reason;
    }

    export namespace Failed {
      export type Reason =
        | 'capability_inactive'
        | 'debits_disabled'
        | 'financial_address_inactive'
        | 'insufficient_funds'
        | 'no_mandate'
        | 'stripe_rejected'
        | 'transaction_limit_exceeded'
        | OtherString;
    }
  }
}
export namespace V2 {
  export namespace MoneyManagement {
    export interface ReceivedDebitRetrieveParams {}
  }
}
export namespace V2 {
  export namespace MoneyManagement {
    export interface ReceivedDebitListParams {
      /**
       * Filter ReceivedDebits by their creation time.
       */
      created?: ReceivedDebitListParams.Created;

      /**
       * The page limit.
       */
      limit?: number;

      /**
       * Filter by the SpendingMandate ID.
       */
      spending_mandate?: string;
    }

    export namespace ReceivedDebitListParams {
      export interface Created {
        /**
         * Return ReceivedDebits created after this timestamp.
         *
         * Numeric values are deprecated and are included only for backwards compatibility. The API does not accept them; use an RFC 3339 string instead.
         */
        gt?: string | number;

        /**
         * Return ReceivedDebits created on or after this timestamp.
         *
         * Numeric values are deprecated and are included only for backwards compatibility. The API does not accept them; use an RFC 3339 string instead.
         */
        gte?: string | number;

        /**
         * Return ReceivedDebits created before this timestamp.
         *
         * Numeric values are deprecated and are included only for backwards compatibility. The API does not accept them; use an RFC 3339 string instead.
         */
        lt?: string | number;

        /**
         * Return ReceivedDebits created on or before this timestamp.
         *
         * Numeric values are deprecated and are included only for backwards compatibility. The API does not accept them; use an RFC 3339 string instead.
         */
        lte?: string | number;
      }
    }
  }
}
