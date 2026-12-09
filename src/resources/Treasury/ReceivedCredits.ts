// File generated from our OpenAPI spec

import {StripeResource} from '../../StripeResource.js';
import {Transaction} from './Transactions.js';
import {CreditReversal} from './CreditReversals.js';
import {OutboundPayment} from './OutboundPayments.js';
import {OutboundTransfer} from './OutboundTransfers.js';
import {Payout} from './../Payouts.js';
import {PaginationParams, OtherString, Address} from '../../shared.js';
import {RequestOptions, ApiListPromise, Response} from '../../lib.js';

export class ReceivedCreditResource extends StripeResource {
  /**
   * Returns a list of ReceivedCredits.
   */
  list(
    params: Treasury.ReceivedCreditListParams,
    options?: RequestOptions
  ): ApiListPromise<ReceivedCredit> {
    return this._makeRequest(
      'GET',
      '/v1/treasury/received_credits',
      params,
      options,
      {
        methodType: 'list',
      }
    ) as any;
  }
  /**
   * Retrieves the details of an existing ReceivedCredit by passing the unique ReceivedCredit ID from the ReceivedCredit list.
   */
  retrieve(
    id: string,
    params?: Treasury.ReceivedCreditRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<ReceivedCredit>> {
    return this._makeRequest(
      'GET',
      `/v1/treasury/received_credits/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
}
export interface ReceivedCredit {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'treasury.received_credit';

  /**
   * Amount (in cents) transferred.
   */
  amount: number;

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
  description: string;

  /**
   * Reason for the failure. A ReceivedCredit might fail because the receiving FinancialAccount is closed or frozen.
   */
  failure_code: ReceivedCredit.FailureCode | null;

  /**
   * The FinancialAccount that received the funds.
   */
  financial_account: string | null;

  /**
   * A [hosted transaction receipt](https://docs.stripe.com/treasury/moving-money/regulatory-receipts) URL that is provided when money movement is considered regulated under Stripe's money transmission licenses.
   */
  hosted_regulatory_receipt_url: string | null;

  initiating_payment_method_details: ReceivedCredit.InitiatingPaymentMethodDetails;

  linked_flows: ReceivedCredit.LinkedFlows;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * The rails used to send the funds.
   */
  network: ReceivedCredit.Network;

  /**
   * Details specific to the money movement rails.
   */
  network_details?: ReceivedCredit.NetworkDetails | null;

  /**
   * Details describing when a ReceivedCredit may be reversed.
   */
  reversal_details: ReceivedCredit.ReversalDetails | null;

  /**
   * Status of the ReceivedCredit. ReceivedCredits are created either `succeeded` (approved) or `failed` (declined). If a ReceivedCredit is declined, the failure reason can be found in the `failure_code` field.
   */
  status: ReceivedCredit.Status;

  /**
   * The Transaction associated with this object.
   */
  transaction: string | Transaction | null;
}
export namespace ReceivedCredit {
  export type FailureCode =
    | 'account_closed'
    | 'account_frozen'
    | 'international_transaction'
    | 'other'
    | OtherString;

  export interface InitiatingPaymentMethodDetails {
    /**
     * Set when `type` is `balance`.
     */
    balance?: 'payments';

    billing_details: InitiatingPaymentMethodDetails.BillingDetails;

    financial_account?: InitiatingPaymentMethodDetails.FinancialAccount;

    /**
     * Set when `type` is `issuing_card`. This is an [Issuing Card](https://docs.stripe.com/api#issuing_cards) ID.
     */
    issuing_card?: string;

    /**
     * Polymorphic type matching the originating money movement's source. This can be an external account, a Stripe balance, or a FinancialAccount.
     */
    type: InitiatingPaymentMethodDetails.Type;

    us_bank_account?: InitiatingPaymentMethodDetails.UsBankAccount;
  }

  export interface LinkedFlows {
    /**
     * The CreditReversal created as a result of this ReceivedCredit being reversed.
     */
    credit_reversal: string | null;

    /**
     * Set if the ReceivedCredit was created due to an [Issuing Authorization](https://docs.stripe.com/api#issuing_authorizations) object.
     */
    issuing_authorization: string | null;

    /**
     * Set if the ReceivedCredit is also viewable as an [Issuing transaction](https://docs.stripe.com/api#issuing_transactions) object.
     */
    issuing_transaction: string | null;

    /**
     * ID of the source flow. Set if `network` is `stripe` and the source flow is visible to the user. Examples of source flows include OutboundPayments, payouts, or CreditReversals.
     */
    source_flow: string | null;

    /**
     * The expandable object of the source flow.
     */
    source_flow_details?: LinkedFlows.SourceFlowDetails | null;

    /**
     * The type of flow that originated the ReceivedCredit (for example, `outbound_payment`).
     */
    source_flow_type: string | null;
  }

  export type Network =
    | 'ach'
    | 'card'
    | 'rtp'
    | 'stripe'
    | 'us_domestic_wire'
    | OtherString;

  export interface NetworkDetails {
    /**
     * Details about an ACH transaction.
     */
    ach?: NetworkDetails.Ach | null;

    /**
     * The type of flow that originated the ReceivedCredit.
     */
    type: 'ach';
  }

  export interface ReversalDetails {
    /**
     * Time before which a ReceivedCredit can be reversed.
     */
    deadline: number | null;

    /**
     * Set if a ReceivedCredit cannot be reversed.
     */
    restricted_reason: ReversalDetails.RestrictedReason | null;
  }

  export type Status = 'failed' | 'succeeded' | OtherString;

  export namespace InitiatingPaymentMethodDetails {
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

    export interface FinancialAccount {
      /**
       * The FinancialAccount ID.
       */
      id: string;

      /**
       * The rails the ReceivedCredit was sent over. A FinancialAccount can only send funds over `stripe`.
       */
      network: 'stripe';
    }

    export type Type =
      | 'balance'
      | 'financial_account'
      | 'issuing_card'
      | 'stripe'
      | 'us_bank_account'
      | OtherString;

    export interface UsBankAccount {
      /**
       * Bank name.
       */
      bank_name: string | null;

      /**
       * The last four digits of the bank account number.
       */
      last4: string | null;

      /**
       * The routing number for the bank account.
       */
      routing_number: string | null;
    }
  }

  export namespace LinkedFlows {
    export interface SourceFlowDetails {
      /**
       * Legacy CreditReversals are part of the v1 version of Treasury for platforms and do not support many of the features introduced in [Treasury for platforms v2](https://docs.stripe.com/treasury/connect). Use [Received Credits](https://docs.stripe.com/api/v2/money-management/received-credits?api-version=preview) instead of building a new v1 integration.
       *
       * You can reverse some [ReceivedCredits](https://docs.stripe.com/api#received_credits) depending on their network and source flow. Reversing a ReceivedCredit leads to the creation of a new object known as a CreditReversal.
       */
      credit_reversal?: CreditReversal;

      /**
       * Legacy OutboundPayments are part of the v1 version of Treasury for platforms and do not support many of the features introduced in [Treasury for platforms v2](https://docs.stripe.com/treasury/connect). Use [Outbound Payments](https://docs.stripe.com/api/v2/money-management/outbound-payments) instead of building a new v1 integration.
       *
       * Use [OutboundPayments](https://docs.stripe.com/docs/treasury/moving-money/financial-accounts/out-of/outbound-payments) to send funds to another party's external bank account or [FinancialAccount](https://docs.stripe.com/api#financial_accounts). To send money to an account belonging to the same user, use an [OutboundTransfer](https://docs.stripe.com/api#outbound_transfers).
       *
       * Simulate OutboundPayment state changes with the `/v1/test_helpers/treasury/outbound_payments` endpoints. These methods can only be called on objects in a sandbox.
       *
       * Related guide: [Moving money with Treasury using OutboundPayment objects](https://docs.stripe.com/docs/treasury/moving-money/financial-accounts/out-of/outbound-payments)
       */
      outbound_payment?: OutboundPayment;

      /**
       * Legacy OutboundTransfers are part of the v1 version of Treasury for platforms and do not support many of the features introduced in [Treasury for platforms v2](https://docs.stripe.com/treasury/connect). Use [Outbound Transfers](https://docs.stripe.com/api/v2/money-management/outbound-transfers?api-version=preview) instead of building a new v1 integration.
       *
       * Use [OutboundTransfers](https://docs.stripe.com/docs/treasury/moving-money/financial-accounts/out-of/outbound-transfers) to transfer funds from a [FinancialAccount](https://docs.stripe.com/api#financial_accounts) to a PaymentMethod belonging to the same entity. To send funds to a different party, use [OutboundPayments](https://docs.stripe.com/api#outbound_payments) instead. You can send funds over ACH rails or through a domestic wire transfer to a user's own external bank account.
       *
       * Simulate OutboundTransfer state changes with the `/v1/test_helpers/treasury/outbound_transfers` endpoints. These methods can only be called on objects in a sandbox.
       *
       * Related guide: [Moving money with Treasury using OutboundTransfer objects](https://docs.stripe.com/docs/treasury/moving-money/financial-accounts/out-of/outbound-transfers)
       */
      outbound_transfer?: OutboundTransfer;

      /**
       * A `Payout` object is created when you receive funds from Stripe, or when you
       * initiate a payout to either a bank account or debit card of a [connected
       * Stripe account](https://docs.stripe.com/docs/connect/bank-debit-card-payouts). You can retrieve individual payouts,
       * and list all payouts. Payouts are made on [varying
       * schedules](https://docs.stripe.com/docs/connect/manage-payout-schedule), depending on your country and
       * industry.
       *
       * Related guide: [Receiving payouts](https://docs.stripe.com/payouts)
       */
      payout?: Payout;

      /**
       * The type of the source flow that originated the ReceivedCredit.
       */
      type: SourceFlowDetails.Type;
    }

    export namespace SourceFlowDetails {
      export type Type =
        | 'credit_reversal'
        | 'other'
        | 'outbound_payment'
        | 'outbound_transfer'
        | 'payout'
        | OtherString;
    }
  }

  export namespace NetworkDetails {
    export interface Ach {
      /**
       * ACH Addenda record
       */
      addenda: string | null;
    }
  }

  export namespace ReversalDetails {
    export type RestrictedReason =
      | 'already_reversed'
      | 'deadline_passed'
      | 'network_restricted'
      | 'other'
      | 'source_flow_restricted'
      | OtherString;
  }
}
export namespace Treasury {
  export interface ReceivedCreditRetrieveParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
export namespace Treasury {
  export interface ReceivedCreditListParams extends PaginationParams {
    /**
     * The FinancialAccount that received the funds.
     */
    financial_account: string;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * Only return ReceivedCredits described by the flow.
     */
    linked_flows?: ReceivedCreditListParams.LinkedFlows;

    /**
     * Only return ReceivedCredits that have the given status: `succeeded` or `failed`.
     */
    status?: ReceivedCreditListParams.Status;
  }

  export namespace ReceivedCreditListParams {
    export interface LinkedFlows {
      /**
       * The source flow type.
       */
      source_flow_type: LinkedFlows.SourceFlowType;
    }

    export type Status = 'failed' | 'succeeded' | OtherString;

    export namespace LinkedFlows {
      export type SourceFlowType =
        | 'credit_reversal'
        | 'other'
        | 'outbound_payment'
        | 'outbound_transfer'
        | 'payout'
        | OtherString;
    }
  }
}
