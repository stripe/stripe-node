// File generated from our OpenAPI spec

import {StripeResource} from '../StripeResource.js';
import {BalanceTransaction} from './BalanceTransactions.js';
import {Charge} from './Charges.js';
import {PaymentIntent} from './PaymentIntents.js';
import {PaymentRecord} from './PaymentRecords.js';
import {File} from './Files.js';
import {
  Emptyable,
  MetadataParam,
  AddressParam,
  OtherString,
  PaginationParams,
  RangeQueryParam,
  Metadata,
  Address,
} from '../shared.js';
import {RequestOptions, ApiListPromise, Response} from '../lib.js';

export class DisputeResource extends StripeResource {
  /**
   * Returns a list of your disputes.
   */
  list(
    params?: DisputeListParams,
    options?: RequestOptions
  ): ApiListPromise<Dispute> {
    return this._makeRequest('GET', '/v1/disputes', params, options, {
      methodType: 'list',
    }) as any;
  }
  /**
   * Retrieves the dispute with the given ID.
   */
  retrieve(
    id: string,
    params?: DisputeRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<Dispute>> {
    return this._makeRequest(
      'GET',
      `/v1/disputes/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * When you get a dispute, contacting your customer is always the best first step. If that doesn't work, you can submit evidence to help us resolve the dispute in your favor. You can do this in your [dashboard](https://dashboard.stripe.com/disputes), but if you prefer, you can use the API to submit evidence programmatically.
   *
   * Depending on your dispute type, different evidence fields will give you a better chance of winning your dispute. To figure out which evidence fields to provide, see our [guide to dispute types](https://docs.stripe.com/docs/disputes/categories).
   */
  update(
    id: string,
    params?: DisputeUpdateParams,
    options?: RequestOptions
  ): Promise<Response<Dispute>> {
    return this._makeRequest(
      'POST',
      `/v1/disputes/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Closing the dispute for a charge indicates that you do not have any evidence to submit and are essentially dismissing the dispute (accepting it), acknowledging it as lost.
   *
   * The status of the dispute will change from needs_response to lost. Closing a dispute is irreversible.
   */
  close(
    id: string,
    params?: DisputeCloseParams,
    options?: RequestOptions
  ): Promise<Response<Dispute>> {
    return this._makeRequest(
      'POST',
      `/v1/disputes/${encodeURIComponent(id)}/close`,
      params,
      options
    ) as any;
  }
  serializeBatchClose(
    dispute: string,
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
    entry.path_params = {dispute: dispute};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
}
export interface Dispute {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'dispute';

  /**
   * Disputed amount. Usually the amount of the charge, but it can differ (usually because of currency fluctuation or because only part of the order is disputed).
   */
  amount: number;

  /**
   * The amount you want to contest, in the dispute's currency. Setting this to less than the full dispute amount means accepting the loss on the remaining amount. If not specified, the entire disputed amount is contested.
   */
  amount_to_counter?: number;

  /**
   * List of balance transactions that show funds withdrawn and reinstated to your Stripe account as a result of this dispute.
   */
  balance_transactions: Array<BalanceTransaction>;

  /**
   * ID of the charge that's disputed.
   */
  charge: string | Charge;

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created: number;

  /**
   * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
   */
  currency: string;

  /**
   * List of eligibility types that are included in `enhanced_evidence`.
   */
  enhanced_eligibility_types: Array<Dispute.EnhancedEligibilityType>;

  evidence: Dispute.Evidence;

  evidence_details: Dispute.EvidenceDetails;

  /**
   * Intended submission method for the dispute.
   */
  intended_submission_method: Dispute.IntendedSubmissionMethod | null;

  /**
   * If true, it's still possible to refund the disputed payment. After the payment has been fully refunded, no further funds are withdrawn from your Stripe account as a result of this dispute.
   */
  is_charge_refundable: boolean;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
   */
  metadata: Metadata;

  /**
   * Network-dependent reason code for the dispute.
   */
  network_reason_code?: string | null;

  /**
   * ID of the PaymentIntent that's disputed.
   */
  payment_intent: string | PaymentIntent | null;

  payment_method_details?: Dispute.PaymentMethodDetails;

  /**
   * The PaymentRecord corresponding to the charge that is disputed. This field is populated only for payments with a corresponding PaymentRecord. Otherwise, it is null.
   */
  payment_record?: string | PaymentRecord | null;

  /**
   * Reason given by cardholder for dispute. Possible values are `bank_cannot_process`, `check_returned`, `credit_not_processed`, `customer_initiated`, `debit_not_authorized`, `duplicate`, `fraudulent`, `general`, `incorrect_account_details`, `insufficient_funds`, `noncompliant`, `product_not_received`, `product_unacceptable`, `subscription_canceled`, or `unrecognized`. Learn more about [dispute reasons](https://docs.stripe.com/disputes/categories).
   */
  reason: string;

  smart_disputes?: Dispute.SmartDisputes;

  /**
   * The current status of a dispute. Possible values include:`warning_needs_response`, `warning_under_review`, `warning_closed`, `needs_response`, `under_review`, `appeal_needs_response`, `appeal_under_review`, `won`, `lost`, or `prevented`.
   */
  status: Dispute.Status;
}
export namespace Dispute {
  export type EnhancedEligibilityType =
    | 'mastercard_compliance'
    | 'visa_compelling_evidence_3'
    | 'visa_compliance'
    | OtherString;

  export interface Evidence {
    /**
     * Any server or activity logs showing proof that the customer accessed or downloaded the purchased digital product. This information should include IP addresses, corresponding timestamps, and any detailed recorded activity.
     */
    access_activity_log: string | null;

    /**
     * Appeal evidence submitted during the appeal stage.
     */
    appeal: Evidence.Appeal | null;

    /**
     * The billing address provided by the customer.
     */
    billing_address: string | null;

    /**
     * (ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Your subscription cancellation policy, as shown to the customer.
     */
    cancellation_policy: string | File | null;

    /**
     * An explanation of how and when the customer was shown your refund policy prior to purchase.
     */
    cancellation_policy_disclosure: string | null;

    /**
     * A justification for why the customer's subscription was not canceled.
     */
    cancellation_rebuttal: string | null;

    /**
     * (ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Any communication with the customer that you feel is relevant to your case. Examples include emails proving that the customer received the product or service, or demonstrating their use of or satisfaction with the product or service.
     */
    customer_communication: string | File | null;

    /**
     * The email address of the customer.
     */
    customer_email_address: string | null;

    /**
     * The name of the customer.
     */
    customer_name: string | null;

    /**
     * The IP address that the customer used when making the purchase.
     */
    customer_purchase_ip: string | null;

    /**
     * (ID of a [file upload](https://stripe.com/docs/guides/file-upload)) A relevant document or contract showing the customer's signature.
     */
    customer_signature: string | File | null;

    /**
     * (ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Documentation for the prior charge that can uniquely identify the charge, such as a receipt, shipping label, work order, etc. This document should be paired with a similar document from the disputed payment that proves the two payments are separate.
     */
    duplicate_charge_documentation: string | File | null;

    /**
     * An explanation of the difference between the disputed charge versus the prior charge that appears to be a duplicate.
     */
    duplicate_charge_explanation: string | null;

    /**
     * The Stripe ID for the prior charge which appears to be a duplicate of the disputed charge.
     */
    duplicate_charge_id: string | null;

    enhanced_evidence: Evidence.EnhancedEvidence;

    /**
     * A description of the product or service that was sold.
     */
    product_description: string | null;

    /**
     * (ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Any receipt or message sent to the customer notifying them of the charge.
     */
    receipt: string | File | null;

    /**
     * (ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Your refund policy, as shown to the customer.
     */
    refund_policy: string | File | null;

    /**
     * Documentation demonstrating that the customer was shown your refund policy prior to purchase.
     */
    refund_policy_disclosure: string | null;

    /**
     * A justification for why the customer is not entitled to a refund.
     */
    refund_refusal_explanation: string | null;

    /**
     * The date on which the customer received or began receiving the purchased service, in a clear human-readable format.
     */
    service_date: string | null;

    /**
     * (ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Documentation showing proof that a service was provided to the customer. This could include a copy of a signed contract, work order, or other form of written agreement.
     */
    service_documentation: string | File | null;

    /**
     * The address to which a physical product was shipped. You should try to include as complete address information as possible.
     */
    shipping_address: string | null;

    /**
     * The delivery service that shipped a physical product, such as Fedex, UPS, USPS, etc. If multiple carriers were used for this purchase, please separate them with commas.
     */
    shipping_carrier: string | null;

    /**
     * The date on which a physical product began its route to the shipping address, in a clear human-readable format.
     */
    shipping_date: string | null;

    /**
     * (ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Documentation showing proof that a product was shipped to the customer at the same address the customer provided to you. This could include a copy of the shipment receipt, shipping label, etc. It should show the customer's full shipping address, if possible.
     */
    shipping_documentation: string | File | null;

    /**
     * The tracking number for a physical product, obtained from the delivery service. If multiple tracking numbers were generated for this purchase, please separate them with commas.
     */
    shipping_tracking_number: string | null;

    /**
     * (ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Any additional evidence or statements.
     */
    uncategorized_file: string | File | null;

    /**
     * Any additional evidence or statements.
     */
    uncategorized_text: string | null;
  }

  export interface EvidenceDetails {
    /**
     * If the dispute was eligible for appeal, whether the appeal was submitted manually, with Smart Disputes, or not submitted.
     */
    appeal_method?: EvidenceDetails.AppealMethod;

    /**
     * Date by which evidence must be submitted in order to successfully challenge dispute. Will be 0 if the customer's bank or credit card company doesn't allow a response for this particular dispute.
     */
    due_by: number | null;

    enhanced_eligibility: EvidenceDetails.EnhancedEligibility;

    /**
     * Whether evidence has been staged for this dispute.
     */
    has_evidence: boolean;

    /**
     * Whether the last evidence submission was submitted past the due date. Defaults to `false` if no evidence submissions have occurred. If `true`, then delivery of the latest evidence is *not* guaranteed.
     */
    past_due: boolean;

    /**
     * The number of times evidence has been submitted. Typically, you may only submit evidence once.
     */
    submission_count: number;

    /**
     * Whether the dispute was submitted manually, with Smart Disputes, or not submitted.
     */
    submission_method: EvidenceDetails.SubmissionMethod;
  }

  export type IntendedSubmissionMethod =
    | 'manual'
    | 'prefer_manual'
    | 'prefer_smart_disputes'
    | 'smart_disputes';

  export interface PaymentMethodDetails {
    amazon_pay?: PaymentMethodDetails.AmazonPay;

    card?: PaymentMethodDetails.Card;

    klarna?: PaymentMethodDetails.Klarna;

    paypal?: PaymentMethodDetails.Paypal;

    /**
     * Payment method type.
     */
    type: PaymentMethodDetails.Type;
  }

  export interface SmartDisputes {
    /**
     * Evidence that could be provided to improve the Smart Disputes packet
     */
    recommended_evidence: Array<Array<string>> | null;

    /**
     * Smart Disputes auto representment packet availability status.
     */
    status: SmartDisputes.Status;
  }

  export type Status =
    | 'appeal_needs_response'
    | 'appeal_under_review'
    | 'lost'
    | 'needs_response'
    | 'prevented'
    | 'under_review'
    | 'warning_closed'
    | 'warning_needs_response'
    | 'warning_under_review'
    | 'won'
    | OtherString;

  export namespace Evidence {
    export interface Appeal {
      card?: Appeal.Card;
    }

    export interface EnhancedEvidence {
      mastercard_compliance?: EnhancedEvidence.MastercardCompliance;

      visa_compelling_evidence_3?: EnhancedEvidence.VisaCompellingEvidence3;

      visa_compliance?: EnhancedEvidence.VisaCompliance;
    }

    export namespace Appeal {
      export interface Card {
        /**
         * The reason for filing the appeal.
         */
        reason_for_filing?: string;

        /**
         * One or more document IDs returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `dispute_evidence` to support the appeal.
         */
        supporting_files?: Array<string>;
      }
    }

    export namespace EnhancedEvidence {
      export interface MastercardCompliance {
        /**
         * A field acknowledging the fee incurred when countering a Mastercard compliance dispute. If this field is set to true, evidence can be submitted for the compliance dispute.
         */
        fee_acknowledged: boolean;
      }

      export interface VisaCompellingEvidence3 {
        /**
         * Disputed transaction details for Visa Compelling Evidence 3.0 evidence submission.
         */
        disputed_transaction: VisaCompellingEvidence3.DisputedTransaction | null;

        /**
         * List of exactly two prior undisputed transaction objects for Visa Compelling Evidence 3.0 evidence submission.
         */
        prior_undisputed_transactions: Array<
          VisaCompellingEvidence3.PriorUndisputedTransaction
        >;
      }

      export interface VisaCompliance {
        /**
         * A field acknowledging the fee incurred when countering a Visa compliance dispute. If this field is set to true, evidence can be submitted for the compliance dispute. Stripe collects a 500 USD (or local equivalent) amount to cover the network costs associated with resolving compliance disputes. Stripe refunds the 500 USD network fee if you win the dispute.
         */
        fee_acknowledged: boolean;
      }

      export namespace VisaCompellingEvidence3 {
        export interface DisputedTransaction {
          /**
           * User Account ID used to log into business platform. Must be recognizable by the user.
           */
          customer_account_id: string | null;

          /**
           * Unique identifier of the cardholder's device derived from a combination of at least two hardware and software attributes. Must be at least 20 characters.
           */
          customer_device_fingerprint: string | null;

          /**
           * Unique identifier of the cardholder's device such as a device serial number (e.g., International Mobile Equipment Identity [IMEI]). Must be at least 15 characters.
           */
          customer_device_id: string | null;

          /**
           * The email address of the customer.
           */
          customer_email_address: string | null;

          /**
           * The IP address that the customer used when making the purchase.
           */
          customer_purchase_ip: string | null;

          /**
           * Categorization of disputed payment.
           */
          merchandise_or_services: DisputedTransaction.MerchandiseOrServices | null;

          /**
           * A description of the product or service that was sold.
           */
          product_description: string | null;

          /**
           * The address to which a physical product was shipped. All fields are required for Visa Compelling Evidence 3.0 evidence submission.
           */
          shipping_address: Address | null;
        }

        export interface PriorUndisputedTransaction {
          /**
           * Stripe charge ID for the Visa Compelling Evidence 3.0 eligible prior charge.
           */
          charge: string;

          /**
           * User Account ID used to log into business platform. Must be recognizable by the user.
           */
          customer_account_id: string | null;

          /**
           * Unique identifier of the cardholder's device derived from a combination of at least two hardware and software attributes. Must be at least 20 characters.
           */
          customer_device_fingerprint: string | null;

          /**
           * Unique identifier of the cardholder's device such as a device serial number (e.g., International Mobile Equipment Identity [IMEI]). Must be at least 15 characters.
           */
          customer_device_id: string | null;

          /**
           * The email address of the customer.
           */
          customer_email_address: string | null;

          /**
           * The IP address that the customer used when making the purchase.
           */
          customer_purchase_ip: string | null;

          /**
           * A description of the product or service that was sold.
           */
          product_description: string | null;

          /**
           * The address to which a physical product was shipped. All fields are required for Visa Compelling Evidence 3.0 evidence submission.
           */
          shipping_address: Address | null;
        }

        export namespace DisputedTransaction {
          export type MerchandiseOrServices =
            | 'merchandise'
            | 'services'
            | OtherString;
        }
      }
    }
  }

  export namespace EvidenceDetails {
    export type AppealMethod =
      | 'manual'
      | 'not_applicable'
      | 'not_submitted'
      | 'smart_disputes'
      | OtherString;

    export interface EnhancedEligibility {
      mastercard_compliance?: EnhancedEligibility.MastercardCompliance;

      visa_compelling_evidence_3?: EnhancedEligibility.VisaCompellingEvidence3;

      visa_compliance?: EnhancedEligibility.VisaCompliance;
    }

    export type SubmissionMethod =
      | 'manual'
      | 'not_submitted'
      | 'smart_disputes'
      | OtherString;

    export namespace EnhancedEligibility {
      export interface MastercardCompliance {
        /**
         * Mastercard compliance eligibility status.
         */
        status: MastercardCompliance.Status;
      }

      export interface VisaCompellingEvidence3 {
        /**
         * List of actions required to qualify dispute for Visa Compelling Evidence 3.0 evidence submission.
         */
        required_actions: Array<VisaCompellingEvidence3.RequiredAction>;

        /**
         * Visa Compelling Evidence 3.0 eligibility status.
         */
        status: VisaCompellingEvidence3.Status;
      }

      export interface VisaCompliance {
        /**
         * Visa compliance eligibility status.
         */
        status: VisaCompliance.Status;
      }

      export namespace MastercardCompliance {
        export type Status =
          | 'fee_acknowledged'
          | 'requires_fee_acknowledgement';
      }

      export namespace VisaCompellingEvidence3 {
        export type RequiredAction =
          | 'missing_customer_identifiers'
          | 'missing_disputed_transaction_description'
          | 'missing_merchandise_or_services'
          | 'missing_prior_undisputed_transaction_description'
          | 'missing_prior_undisputed_transactions'
          | OtherString;

        export type Status =
          | 'not_qualified'
          | 'qualified'
          | 'requires_action'
          | OtherString;
      }

      export namespace VisaCompliance {
        export type Status =
          | 'fee_acknowledged'
          | 'requires_fee_acknowledgement'
          | OtherString;
      }
    }
  }

  export namespace PaymentMethodDetails {
    export interface AmazonPay {
      /**
       * The AmazonPay dispute type, chargeback or claim
       */
      dispute_type: AmazonPay.DisputeType | null;
    }

    export interface Card {
      /**
       * Card brand. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `jcb`, `link`, `mastercard`, `unionpay`, `visa` or `unknown`.
       */
      brand: string;

      /**
       * The type of dispute opened. Different case types may have varying fees and financial impact.
       */
      case_type: Card.CaseType;

      /**
       * Identifies which network this charge was processed on. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `interac`, `jcb`, `link`, `mastercard`, `unionpay`, `visa`, or `unknown`.
       */
      network: string;

      /**
       * The card network's specific dispute reason code, which maps to one of Stripe's primary dispute categories to simplify response guidance. The [Network code map](https://stripe.com/docs/disputes/categories#network-code-map) lists all available dispute reason codes by network.
       */
      network_reason_code: string | null;
    }

    export interface Klarna {
      /**
       * Chargeback loss reason mapped by Stripe from Klarna's chargeback loss reason
       */
      chargeback_loss_reason_code?: string;

      /**
       * The ID of the dispute in Klarna.
       */
      dispute_id?: string;

      /**
       * The reason for the dispute as defined by Klarna
       */
      reason_code: string | null;
    }

    export interface Paypal {
      /**
       * The ID of the dispute in PayPal.
       */
      case_id: string | null;

      /**
       * The reason for the dispute as defined by PayPal
       */
      reason_code: string | null;
    }

    export type Type =
      | 'amazon_pay'
      | 'card'
      | 'klarna'
      | 'paypal'
      | OtherString;

    export namespace AmazonPay {
      export type DisputeType = 'chargeback' | 'claim' | OtherString;
    }

    export namespace Card {
      export type CaseType =
        | 'block'
        | 'chargeback'
        | 'compliance'
        | 'inquiry'
        | 'resolution'
        | OtherString;
    }
  }

  export namespace SmartDisputes {
    export type Status =
      | 'available'
      | 'processing'
      | 'requires_evidence'
      | 'unavailable';
  }
}
export interface DisputeRetrieveParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface DisputeUpdateParams {
  /**
   * If not countering the full disputed amount, specify an alternate amount, less than or equal to the disputed amount.
   */
  amount_to_counter?: number;

  /**
   * Evidence to upload, to respond to a dispute. Updating any field in the hash will submit all fields in the hash for review. The combined character count of all fields is limited to 150,000.
   */
  evidence?: DisputeUpdateParams.Evidence;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Intended submission method for the dispute.
   */
  intended_submission_method?: DisputeUpdateParams.IntendedSubmissionMethod;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: Emptyable<MetadataParam>;

  /**
   * Whether to immediately submit evidence to the bank. If `false`, evidence is staged on the dispute. Staged evidence is visible in the API and Dashboard, and can be submitted to the bank by making another request with this attribute set to `true` (the default).
   */
  submit?: boolean;
}
export namespace DisputeUpdateParams {
  export interface Evidence {
    /**
     * Any server or activity logs showing proof that the customer accessed or downloaded the purchased digital product. This information should include IP addresses, corresponding timestamps, and any detailed recorded activity. Has a maximum character count of 20,000.
     */
    access_activity_log?: string;

    /**
     * Evidence to submit when appealing a dispute.
     */
    appeal?: Emptyable<Evidence.Appeal>;

    /**
     * The billing address provided by the customer.
     */
    billing_address?: string;

    /**
     * (ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Your subscription cancellation policy, as shown to the customer.
     */
    cancellation_policy?: string;

    /**
     * An explanation of how and when the customer was shown your refund policy prior to purchase. Has a maximum character count of 20,000.
     */
    cancellation_policy_disclosure?: string;

    /**
     * A justification for why the customer's subscription was not canceled. Has a maximum character count of 20,000.
     */
    cancellation_rebuttal?: string;

    /**
     * (ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Any communication with the customer that you feel is relevant to your case. Examples include emails proving that the customer received the product or service, or demonstrating their use of or satisfaction with the product or service.
     */
    customer_communication?: string;

    /**
     * The email address of the customer.
     */
    customer_email_address?: string;

    /**
     * The name of the customer.
     */
    customer_name?: string;

    /**
     * The IP address that the customer used when making the purchase.
     */
    customer_purchase_ip?: string;

    /**
     * (ID of a [file upload](https://stripe.com/docs/guides/file-upload)) A relevant document or contract showing the customer's signature.
     */
    customer_signature?: string;

    /**
     * (ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Documentation for the prior charge that can uniquely identify the charge, such as a receipt, shipping label, work order, etc. This document should be paired with a similar document from the disputed payment that proves the two payments are separate.
     */
    duplicate_charge_documentation?: string;

    /**
     * An explanation of the difference between the disputed charge versus the prior charge that appears to be a duplicate. Has a maximum character count of 20,000.
     */
    duplicate_charge_explanation?: string;

    /**
     * The Stripe ID for the prior charge which appears to be a duplicate of the disputed charge.
     */
    duplicate_charge_id?: string;

    /**
     * Additional evidence for qualifying evidence programs.
     */
    enhanced_evidence?: Emptyable<Evidence.EnhancedEvidence>;

    /**
     * A description of the product or service that was sold. Has a maximum character count of 20,000.
     */
    product_description?: string;

    /**
     * (ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Any receipt or message sent to the customer notifying them of the charge.
     */
    receipt?: string;

    /**
     * (ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Your refund policy, as shown to the customer.
     */
    refund_policy?: string;

    /**
     * Documentation demonstrating that the customer was shown your refund policy prior to purchase. Has a maximum character count of 20,000.
     */
    refund_policy_disclosure?: string;

    /**
     * A justification for why the customer is not entitled to a refund. Has a maximum character count of 20,000.
     */
    refund_refusal_explanation?: string;

    /**
     * The date on which the customer received or began receiving the purchased service, in a clear human-readable format.
     */
    service_date?: string;

    /**
     * (ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Documentation showing proof that a service was provided to the customer. This could include a copy of a signed contract, work order, or other form of written agreement.
     */
    service_documentation?: string;

    /**
     * The address to which a physical product was shipped. You should try to include as complete address information as possible.
     */
    shipping_address?: string;

    /**
     * The delivery service that shipped a physical product, such as Fedex, UPS, USPS, etc. If multiple carriers were used for this purchase, please separate them with commas.
     */
    shipping_carrier?: string;

    /**
     * The date on which a physical product began its route to the shipping address, in a clear human-readable format.
     */
    shipping_date?: string;

    /**
     * (ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Documentation showing proof that a product was shipped to the customer at the same address the customer provided to you. This could include a copy of the shipment receipt, shipping label, etc. It should show the customer's full shipping address, if possible.
     */
    shipping_documentation?: string;

    /**
     * The tracking number for a physical product, obtained from the delivery service. If multiple tracking numbers were generated for this purchase, please separate them with commas.
     */
    shipping_tracking_number?: string;

    /**
     * (ID of a [file upload](https://stripe.com/docs/guides/file-upload)) Any additional evidence or statements.
     */
    uncategorized_file?: string;

    /**
     * Any additional evidence or statements. Has a maximum character count of 20,000.
     */
    uncategorized_text?: string;
  }

  export type IntendedSubmissionMethod =
    | 'manual'
    | 'prefer_manual'
    | 'prefer_smart_disputes'
    | 'smart_disputes';

  export namespace Evidence {
    export interface Appeal {
      /**
       * Evidence for a card dispute appeal.
       */
      card?: Emptyable<Appeal.Card>;
    }

    export interface EnhancedEvidence {
      /**
       * Evidence provided for Mastercard compliance evidence submission.
       */
      mastercard_compliance?: EnhancedEvidence.MastercardCompliance;

      /**
       * Evidence provided for Visa Compelling Evidence 3.0 evidence submission.
       */
      visa_compelling_evidence_3?: EnhancedEvidence.VisaCompellingEvidence3;

      /**
       * Evidence provided for Visa compliance evidence submission.
       */
      visa_compliance?: EnhancedEvidence.VisaCompliance;
    }

    export namespace Appeal {
      export interface Card {
        /**
         * An explanation of the reason for filing the appeal.
         */
        reason_for_filing?: Emptyable<string>;

        /**
         * One or more document IDs returned by a [file upload](https://docs.stripe.com/api#create_file) with a `purpose` value of `dispute_evidence` to support the appeal.
         */
        supporting_files?: Emptyable<Array<string>>;
      }
    }

    export namespace EnhancedEvidence {
      export interface MastercardCompliance {
        /**
         * A field acknowledging the fee incurred when countering a Mastercard compliance dispute. If this field is set to true, evidence can be submitted for the compliance dispute.
         */
        fee_acknowledged?: boolean;
      }

      export interface VisaCompellingEvidence3 {
        /**
         * Disputed transaction details for Visa Compelling Evidence 3.0 evidence submission.
         */
        disputed_transaction?: VisaCompellingEvidence3.DisputedTransaction;

        /**
         * List of exactly two prior undisputed transaction objects for Visa Compelling Evidence 3.0 evidence submission.
         */
        prior_undisputed_transactions?: Array<
          VisaCompellingEvidence3.PriorUndisputedTransaction
        >;
      }

      export interface VisaCompliance {
        /**
         * A field acknowledging the fee incurred when countering a Visa compliance dispute. If this field is set to true, evidence can be submitted for the compliance dispute. Stripe collects a 500 USD (or local equivalent) amount to cover the network costs associated with resolving compliance disputes. Stripe refunds the 500 USD network fee if you win the dispute.
         */
        fee_acknowledged?: boolean;
      }

      export namespace VisaCompellingEvidence3 {
        export interface DisputedTransaction {
          /**
           * User Account ID used to log into business platform. Must be recognizable by the user.
           */
          customer_account_id?: Emptyable<string>;

          /**
           * Unique identifier of the cardholder's device derived from a combination of at least two hardware and software attributes. Must be at least 20 characters.
           */
          customer_device_fingerprint?: Emptyable<string>;

          /**
           * Unique identifier of the cardholder's device such as a device serial number (e.g., International Mobile Equipment Identity [IMEI]). Must be at least 15 characters.
           */
          customer_device_id?: Emptyable<string>;

          /**
           * The email address of the customer.
           */
          customer_email_address?: Emptyable<string>;

          /**
           * The IP address that the customer used when making the purchase.
           */
          customer_purchase_ip?: Emptyable<string>;

          /**
           * Categorization of disputed payment.
           */
          merchandise_or_services?: DisputedTransaction.MerchandiseOrServices;

          /**
           * A description of the product or service that was sold.
           */
          product_description?: Emptyable<string>;

          /**
           * The address to which a physical product was shipped. All fields are required for Visa Compelling Evidence 3.0 evidence submission.
           */
          shipping_address?: AddressParam;
        }

        export interface PriorUndisputedTransaction {
          /**
           * Stripe charge ID for the Visa Compelling Evidence 3.0 eligible prior charge.
           */
          charge: string;

          /**
           * User Account ID used to log into business platform. Must be recognizable by the user.
           */
          customer_account_id?: Emptyable<string>;

          /**
           * Unique identifier of the cardholder's device derived from a combination of at least two hardware and software attributes. Must be at least 20 characters.
           */
          customer_device_fingerprint?: Emptyable<string>;

          /**
           * Unique identifier of the cardholder's device such as a device serial number (e.g., International Mobile Equipment Identity [IMEI]). Must be at least 15 characters.
           */
          customer_device_id?: Emptyable<string>;

          /**
           * The email address of the customer.
           */
          customer_email_address?: Emptyable<string>;

          /**
           * The IP address that the customer used when making the purchase.
           */
          customer_purchase_ip?: Emptyable<string>;

          /**
           * A description of the product or service that was sold.
           */
          product_description?: Emptyable<string>;

          /**
           * The address to which a physical product was shipped. All fields are required for Visa Compelling Evidence 3.0 evidence submission.
           */
          shipping_address?: AddressParam;
        }

        export namespace DisputedTransaction {
          export type MerchandiseOrServices =
            | 'merchandise'
            | 'services'
            | OtherString;
        }
      }
    }
  }
}
export interface DisputeListParams extends PaginationParams {
  /**
   * Only return disputes associated to the charge specified by this charge ID.
   */
  charge?: string;

  /**
   * Only return disputes that were created during the given date interval.
   */
  created?: RangeQueryParam | number;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Only return disputes associated to the PaymentIntent specified by this PaymentIntent ID.
   */
  payment_intent?: string;
}
export interface DisputeCloseParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface DisputeSerializeBatchCloseParams {}
