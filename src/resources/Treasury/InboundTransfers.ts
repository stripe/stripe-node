// File generated from our OpenAPI spec

import {StripeResource} from '../../StripeResource.js';
import {Transaction} from './Transactions.js';
import {Mandate} from './../Mandates.js';
import {
  MetadataParam,
  PaginationParams,
  OtherString,
  Metadata,
  Address,
} from '../../shared.js';
import {RequestOptions, ApiListPromise, Response} from '../../lib.js';

export class InboundTransferResource extends StripeResource {
  /**
   * Returns a list of InboundTransfers sent from the specified FinancialAccount.
   */
  list(
    params: Treasury.InboundTransferListParams,
    options?: RequestOptions
  ): ApiListPromise<InboundTransfer> {
    return this._makeRequest(
      'GET',
      '/v1/treasury/inbound_transfers',
      params,
      options,
      {
        methodType: 'list',
      }
    ) as any;
  }
  /**
   * Creates an InboundTransfer.
   */
  create(
    params: Treasury.InboundTransferCreateParams,
    options?: RequestOptions
  ): Promise<Response<InboundTransfer>> {
    return this._makeRequest(
      'POST',
      '/v1/treasury/inbound_transfers',
      params,
      options
    ) as any;
  }
  /**
   * Retrieves the details of an existing InboundTransfer.
   */
  retrieve(
    id: string,
    params?: Treasury.InboundTransferRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<InboundTransfer>> {
    return this._makeRequest(
      'GET',
      `/v1/treasury/inbound_transfers/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Cancels an InboundTransfer.
   */
  cancel(
    id: string,
    params?: Treasury.InboundTransferCancelParams,
    options?: RequestOptions
  ): Promise<Response<InboundTransfer>> {
    return this._makeRequest(
      'POST',
      `/v1/treasury/inbound_transfers/${encodeURIComponent(id)}/cancel`,
      params,
      options
    ) as any;
  }
}
export interface InboundTransfer {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'treasury.inbound_transfer';

  /**
   * Amount (in cents) transferred.
   */
  amount: number;

  /**
   * Returns `true` if the InboundTransfer is able to be canceled.
   */
  cancelable: boolean;

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created: number;

  /**
   * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
   */
  currency: string;

  /**
   * An arbitrary string attached to the object. Often useful for displaying to users.
   */
  description: string | null;

  /**
   * Details about this InboundTransfer's failure. Will be set when `status=failed` or `returned=true`.
   */
  failure_details: InboundTransfer.FailureDetails | null;

  /**
   * The FinancialAccount that received the funds.
   */
  financial_account: string;

  /**
   * A [hosted transaction receipt](https://docs.stripe.com/treasury/moving-money/regulatory-receipts) URL that is provided when money movement is considered regulated under Stripe's money transmission licenses.
   */
  hosted_regulatory_receipt_url: string | null;

  linked_flows: InboundTransfer.LinkedFlows;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
   */
  metadata: Metadata;

  /**
   * The origin payment method to be debited for an InboundTransfer.
   */
  origin_payment_method: string | null;

  /**
   * Details about the PaymentMethod for an InboundTransfer.
   */
  origin_payment_method_details: InboundTransfer.OriginPaymentMethodDetails | null;

  /**
   * Returns `true` if the funds for an InboundTransfer were returned after the InboundTransfer went to the `succeeded` state.
   */
  returned: boolean | null;

  /**
   * Statement descriptor shown when funds are debited from the source. Not all payment networks support `statement_descriptor`.
   */
  statement_descriptor: string;

  /**
   * Status of the InboundTransfer: `processing`, `succeeded`, `failed`, and `canceled`. An InboundTransfer is `processing` if it is created and pending. The status changes to `succeeded` once the funds have been "confirmed" and a `transaction` is created and posted. The status changes to `failed` if the transfer fails.
   */
  status: InboundTransfer.Status;

  status_transitions: InboundTransfer.StatusTransitions;

  /**
   * The Transaction associated with this object.
   */
  transaction: string | Transaction | null;
}
export namespace InboundTransfer {
  export interface FailureDetails {
    /**
     * Reason for the failure.
     */
    code: FailureDetails.Code;

    /**
     * Money movement network-specific details regarding the failure.
     */
    network_details: FailureDetails.NetworkDetails | null;
  }

  export interface LinkedFlows {
    /**
     * If funds for this flow were returned after the flow went to the `succeeded` state, this field contains a reference to the ReceivedDebit return.
     */
    received_debit: string | null;
  }

  export interface OriginPaymentMethodDetails {
    billing_details: OriginPaymentMethodDetails.BillingDetails;

    /**
     * The type of the payment method used in the InboundTransfer.
     */
    type: 'us_bank_account';

    us_bank_account?: OriginPaymentMethodDetails.UsBankAccount;
  }

  export type Status =
    | 'canceled'
    | 'failed'
    | 'processing'
    | 'succeeded'
    | OtherString;

  export interface StatusTransitions {
    /**
     * Timestamp describing when an InboundTransfer changed status to `canceled`.
     */
    canceled_at?: number | null;

    /**
     * Timestamp describing when an InboundTransfer changed status to `failed`.
     */
    failed_at: number | null;

    /**
     * Timestamp describing when an InboundTransfer changed status to `succeeded`.
     */
    succeeded_at: number | null;
  }

  export namespace FailureDetails {
    export type Code =
      | 'account_closed'
      | 'account_frozen'
      | 'bank_account_restricted'
      | 'bank_ownership_changed'
      | 'debit_not_authorized'
      | 'incorrect_account_holder_address'
      | 'incorrect_account_holder_name'
      | 'incorrect_account_holder_tax_id'
      | 'insufficient_funds'
      | 'invalid_account_number'
      | 'invalid_currency'
      | 'no_account'
      | 'other'
      | OtherString;

    export interface NetworkDetails {
      /**
       * ACH return details.
       */
      ach: NetworkDetails.Ach | null;
    }

    export namespace NetworkDetails {
      export interface Ach {
        /**
         * NACHA ACH return code.
         */
        return_code: string | null;

        /**
         * NACHA ACH return reason.
         */
        return_reason: string | null;
      }
    }
  }

  export namespace OriginPaymentMethodDetails {
    export interface BillingDetails {
      address: Address;

      /**
       * Email address.
       */
      email: string | null;

      /**
       * Full name.
       */
      name: string | null;
    }

    export interface UsBankAccount {
      /**
       * Account holder type: individual or company.
       */
      account_holder_type: UsBankAccount.AccountHolderType | null;

      /**
       * Account type: checkings or savings. Defaults to checking if omitted.
       */
      account_type: UsBankAccount.AccountType | null;

      /**
       * Details about an ACH transaction.
       */
      ach?: UsBankAccount.Ach | null;

      /**
       * Name of the bank associated with the bank account.
       */
      bank_name: string | null;

      /**
       * Uniquely identifies this particular bank account. You can use this attribute to check whether two bank accounts are the same.
       */
      fingerprint: string | null;

      /**
       * Last four digits of the bank account number.
       */
      last4: string | null;

      /**
       * ID of the mandate used to make this payment.
       */
      mandate?: string | Mandate;

      /**
       * The network rails used. See the [docs](https://docs.stripe.com/treasury/money-movement/timelines) to learn more about money movement timelines for each network type.
       */
      network: 'ach';

      /**
       * Routing number of the bank account.
       */
      routing_number: string | null;
    }

    export namespace UsBankAccount {
      export type AccountHolderType = 'company' | 'individual' | OtherString;

      export type AccountType = 'checking' | 'savings' | OtherString;

      export interface Ach {
        /**
         * Freeform payment-related information transmitted in the ACH addenda record.
         */
        addenda?: string | null;
      }
    }
  }
}
export namespace Treasury {
  export interface InboundTransferCreateParams {
    /**
     * Amount (in cents) to be transferred.
     */
    amount: number;

    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    currency: string;

    /**
     * The FinancialAccount to send funds to.
     */
    financial_account: string;

    /**
     * The origin payment method to be debited for the InboundTransfer.
     */
    origin_payment_method: string;

    /**
     * An arbitrary string attached to the object. Often useful for displaying to users.
     */
    description?: string;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
     */
    metadata?: MetadataParam;

    /**
     * Additional options about the origin PaymentMethod.
     */
    origin_payment_method_options?: InboundTransferCreateParams.OriginPaymentMethodOptions;

    /**
     * The complete description that appears on your customers' statements. Maximum 10 characters. Can only include -#.$&*, spaces, and alphanumeric characters.
     */
    statement_descriptor?: string;
  }

  export namespace InboundTransferCreateParams {
    export interface OriginPaymentMethodOptions {
      /**
       * Includes additional payment method options if the destination is a us_bank_account.
       */
      us_bank_account?: OriginPaymentMethodOptions.UsBankAccount;
    }

    export namespace OriginPaymentMethodOptions {
      export interface UsBankAccount {
        /**
         * Specify details about the ACH transaction.
         */
        ach?: UsBankAccount.Ach;
      }

      export namespace UsBankAccount {
        export interface Ach {
          /**
           * Freeform payment-related information to transmit in the ACH addenda record. Maximum 80 characters, ACH character set. Applied only when the payment routes over ACH. Immutable after creation.
           */
          addenda?: string;
        }
      }
    }
  }
}
export namespace Treasury {
  export interface InboundTransferRetrieveParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
export namespace Treasury {
  export interface InboundTransferListParams extends PaginationParams {
    /**
     * Returns objects associated with this FinancialAccount.
     */
    financial_account: string;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * Only return InboundTransfers that have the given status: `processing`, `succeeded`, `failed` or `canceled`.
     */
    status?: InboundTransferListParams.Status;
  }

  export namespace InboundTransferListParams {
    export type Status =
      | 'canceled'
      | 'failed'
      | 'processing'
      | 'succeeded'
      | OtherString;
  }
}
export namespace Treasury {
  export interface InboundTransferCancelParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
