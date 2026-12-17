// File generated from our OpenAPI spec

import {StripeResource} from '../../StripeResource.js';
import {PaymentMethod} from './../PaymentMethods.js';
import {Rule} from './Rules.js';
import {
  MetadataParam,
  OtherString,
  AddressParam,
  Metadata,
  Address,
} from '../../shared.js';
import {RequestOptions, Response} from '../../lib.js';

export class PaymentEvaluationResource extends StripeResource {
  /**
   * Request a Radar API fraud risk score from Stripe for a payment before sending it for external processor authorization.
   */
  create(
    params: Radar.PaymentEvaluationCreateParams,
    options?: RequestOptions
  ): Promise<Response<PaymentEvaluation>> {
    return this._makeRequest(
      'POST',
      '/v1/radar/payment_evaluations',
      params,
      options
    ) as any;
  }
}
export interface PaymentEvaluation {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'radar.payment_evaluation';

  additional_details?: PaymentEvaluation.AdditionalDetails;

  /**
   * Client device metadata attached to this payment evaluation.
   */
  client_device_metadata_details?: PaymentEvaluation.ClientDeviceMetadataDetails;

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created_at: number;

  /**
   * Customer details attached to this payment evaluation.
   */
  customer_details?: PaymentEvaluation.CustomerDetails;

  /**
   * Event information associated with the payment evaluation, such as refunds, dispute, early fraud warnings, or user interventions.
   */
  events?: Array<PaymentEvaluation.Event>;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
   */
  metadata: Metadata | null;

  /**
   * Indicates the final outcome for the payment evaluation.
   */
  outcome?: PaymentEvaluation.Outcome | null;

  /**
   * Payment details attached to this payment evaluation.
   */
  payment_details?: PaymentEvaluation.PaymentDetails;

  /**
   * Recommended action for this payment based on its evaluated signals and rules.
   */
  recommended_action: PaymentEvaluation.RecommendedAction;

  /**
   * The signals requested for this payment evaluation. Only returned when creating a payment evaluation. Includes the default signal list when `requested_signals` is omitted from the request.
   */
  requested_signals?: Array<PaymentEvaluation.RequestedSignal>;

  /**
   * Details about Radar Rules associated with the payment evaluation.
   */
  rules?: PaymentEvaluation.Rules | null;

  /**
   * Collection of signals for this payment evaluation.
   */
  signals: PaymentEvaluation.Signals;
}
export namespace PaymentEvaluation {
  export interface AdditionalDetails {
    name_verification?: AdditionalDetails.NameVerification;
  }

  export interface ClientDeviceMetadataDetails {
    /**
     * Direct client device attributes such as IP address and user agent. Use this as an alternative to radar_session when a Radar Session isn't available.
     */
    data?: ClientDeviceMetadataDetails.Data | null;

    /**
     * ID for the Radar Session associated with the payment evaluation. A [Radar Session](https://docs.stripe.com/radar/radar-session) is a snapshot of the browser metadata and device details that help Radar make more accurate predictions on your payments.
     */
    radar_session: string | null;
  }

  export interface CustomerDetails {
    /**
     * The ID of the customer associated with the payment evaluation.
     */
    customer: string | null;

    /**
     * The ID of the Account representing the customer associated with the payment evaluation.
     */
    customer_account: string | null;

    /**
     * The customer's email address.
     */
    email: string | null;

    /**
     * The customer's full name or business name.
     */
    name: string | null;

    /**
     * The customer's phone number.
     */
    phone: string | null;
  }

  export interface Event {
    /**
     * Dispute opened event details attached to this payment evaluation.
     */
    dispute_opened?: Event.DisputeOpened;

    /**
     * Early Fraud Warning Received event details attached to this payment evaluation.
     */
    early_fraud_warning_received?: Event.EarlyFraudWarningReceived;

    /**
     * Timestamp when the event occurred.
     */
    occurred_at: number;

    /**
     * Refunded Event details attached to this payment evaluation.
     */
    refunded?: Event.Refunded;

    /**
     * Indicates the type of event attached to the payment evaluation.
     */
    type: Event.Type;

    /**
     * User intervention raised event details attached to this payment evaluation
     */
    user_intervention_raised?: Event.UserInterventionRaised;

    /**
     * User Intervention Resolved Event details attached to this payment evaluation
     */
    user_intervention_resolved?: Event.UserInterventionResolved;
  }

  export interface Outcome {
    /**
     * Details of a merchant_blocked outcome attached to this payment evaluation.
     */
    merchant_blocked?: Outcome.MerchantBlocked;

    /**
     * The PaymentIntent ID associated with the payment evaluation.
     */
    payment_intent_id?: string;

    /**
     * Details of an rejected outcome attached to this payment evaluation.
     */
    rejected?: Outcome.Rejected;

    /**
     * Details of a succeeded outcome attached to this payment evaluation.
     */
    succeeded?: Outcome.Succeeded;

    /**
     * Indicates the outcome of the payment evaluation.
     */
    type: Outcome.Type;
  }

  export interface PaymentDetails {
    /**
     * Amount intended to be collected by this payment. A positive integer representing how much to charge in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal) (e.g., 100 cents to charge $1.00 or 100 to charge ¥100, a zero-decimal currency). The minimum amount is $0.50 US or [equivalent in charge currency](https://docs.stripe.com/currencies#minimum-and-maximum-charge-amounts). The amount value supports up to eight digits (e.g., a value of 99999999 for a USD charge of $999,999.99).
     */
    amount: number;

    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    currency: string;

    /**
     * An arbitrary string attached to the object. Often useful for displaying to users.
     */
    description: string | null;

    /**
     * Details about the payment's customer presence and type.
     */
    money_movement_details: PaymentDetails.MoneyMovementDetails | null;

    /**
     * Details about the payment method used for the payment.
     */
    payment_method_details: PaymentDetails.PaymentMethodDetails | null;

    /**
     * Shipping details for the payment evaluation.
     */
    shipping_details: PaymentDetails.ShippingDetails | null;

    /**
     * Payment statement descriptor.
     */
    statement_descriptor: string | null;
  }

  export type RecommendedAction =
    | 'block'
    | 'continue'
    | 'continue_with_manual_review'
    | 'request_three_d_secure'
    | 'reroute'
    | OtherString;

  export type RequestedSignal =
    | 'bank_initiated_return'
    | 'bot'
    | 'card_testing'
    | 'early_fraud_warning'
    | 'fraudulent_dispute'
    | 'fraudulent_payment'
    | OtherString;

  export interface Rules {
    /**
     * Data to report on the Payment Record before the rules in `pending` can be evaluated. Not present when there is nothing to report.
     */
    dependencies?: Rules.Dependencies | null;

    /**
     * List of Radar rule tokens that matched during evaluation. Expandable to full rule objects.
     */
    matched: Array<string | Rule> | null;

    /**
     * List of Radar rule tokens that can't be evaluated until the data in `dependencies` is reported. Expandable to full rule objects.
     */
    pending?: Array<string | Rule> | null;

    /**
     * The Radar rule token selected as the decisive rule for this evaluation. Expandable to the full rule object.
     */
    selected: string | Rule | null;

    /**
     * Whether rule evaluation is final. If `requires_dependencies`, report the data listed in `dependencies` on the Payment Record, then evaluate the Payment Record again.
     */
    status?: Rules.Status;
  }

  export interface Signals {
    /**
     * A payment evaluation signal with evaluated_at, risk_level, and score fields.
     */
    bank_initiated_return?: Signals.BankInitiatedReturn;

    /**
     * The likelihood that a bot, agent, or automated process is responsible for this `PaymentEvaluation`.
     */
    bot?: Signals.Bot | null;

    /**
     * The likelihood that this `PaymentEvaluation` is part of a card testing attack.
     */
    card_testing?: Signals.CardTesting | null;

    /**
     * The likelihood that this `PaymentEvaluation` results in an early fraud warning.
     */
    early_fraud_warning: Signals.EarlyFraudWarning | null;

    /**
     * The likelihood that this `PaymentEvaluation` results in a dispute with reason code `fraudulent`.
     */
    fraudulent_dispute: Signals.FraudulentDispute | null;

    /**
     * A payment evaluation signal with evaluated_at, risk_level, and score fields.
     */
    fraudulent_payment: Signals.FraudulentPayment;
  }

  export namespace AdditionalDetails {
    export interface NameVerification {
      /**
       * The name verification result.
       */
      outcome: NameVerification.Outcome;
    }

    export namespace NameVerification {
      export type Outcome =
        | 'fail'
        | 'not_provided'
        | 'partial_match'
        | 'pass'
        | 'unavailable';
    }
  }

  export namespace ClientDeviceMetadataDetails {
    export interface Data {
      /**
       * The IP address of the client device.
       */
      ip: string;

      /**
       * Pasted fields from the checkout flow.
       */
      pasted_fields: Array<Data.PastedField> | null;

      /**
       * The referrer of the client device.
       */
      referrer: string | null;

      /**
       * The time on page in milliseconds.
       */
      time_on_page_ms: number | null;

      /**
       * The user agent of the client device.
       */
      user_agent: string;
    }

    export namespace Data {
      export type PastedField =
        | 'cvc'
        | 'exp'
        | 'number'
        | 'other'
        | 'zip'
        | OtherString;
    }
  }

  export namespace Event {
    export interface DisputeOpened {
      /**
       * Amount to dispute for this payment. A positive integer representing how much to charge in [the smallest currency unit](https://docs.stripe.com/currencies#zero-decimal) (for example, 100 cents to charge 1.00 USD or 100 to charge 100 Yen, a zero-decimal currency).
       */
      amount: number;

      /**
       * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
       */
      currency: string;

      /**
       * Reason given by cardholder for dispute.
       */
      reason: DisputeOpened.Reason;
    }

    export interface EarlyFraudWarningReceived {
      /**
       * The type of fraud labeled by the issuer.
       */
      fraud_type: EarlyFraudWarningReceived.FraudType;
    }

    export interface Refunded {
      /**
       * Amount refunded for this payment. A positive integer representing how much to charge in [the smallest currency unit](https://docs.stripe.com/currencies#zero-decimal) (for example, 100 cents to charge 1.00 USD or 100 to charge 100 Yen, a zero-decimal currency).
       */
      amount: number;

      /**
       * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
       */
      currency: string;

      /**
       * Indicates the reason for the refund.
       */
      reason: Refunded.Reason;
    }

    export type Type =
      | 'dispute_opened'
      | 'early_fraud_warning_received'
      | 'refunded'
      | 'user_intervention_raised'
      | 'user_intervention_resolved'
      | OtherString;

    export interface UserInterventionRaised {
      /**
       * User intervention raised custom event details attached to this payment evaluation
       */
      custom?: UserInterventionRaised.Custom;

      /**
       * Unique identifier for the user intervention event.
       */
      key: string;

      /**
       * Type of user intervention raised.
       */
      type: UserInterventionRaised.Type;
    }

    export interface UserInterventionResolved {
      /**
       * Unique ID of this intervention. Use this to provide the result.
       */
      key: string;

      /**
       * Result of the intervention if it has been completed.
       */
      outcome: UserInterventionResolved.Outcome | null;
    }

    export namespace DisputeOpened {
      export type Reason =
        | 'account_not_available'
        | 'credit_not_processed'
        | 'customer_initiated'
        | 'duplicate'
        | 'fraudulent'
        | 'general'
        | 'noncompliant'
        | 'product_not_received'
        | 'product_unacceptable'
        | 'subscription_canceled'
        | 'unrecognized'
        | OtherString;
    }

    export namespace EarlyFraudWarningReceived {
      export type FraudType =
        | 'made_with_lost_card'
        | 'made_with_stolen_card'
        | 'other'
        | 'unauthorized_use_of_card'
        | OtherString;
    }

    export namespace Refunded {
      export type Reason =
        | 'duplicate'
        | 'fraudulent'
        | 'other'
        | 'requested_by_customer'
        | OtherString;
    }

    export namespace UserInterventionRaised {
      export interface Custom {
        /**
         * Custom type of user intervention raised. The string must use a snake case description for the type of intervention performed.
         */
        type: string;
      }

      export type Type = '3ds' | 'captcha' | 'custom' | OtherString;
    }

    export namespace UserInterventionResolved {
      export type Outcome = 'abandoned' | 'failed' | 'passed' | OtherString;
    }
  }

  export namespace Outcome {
    export interface MerchantBlocked {
      /**
       * The reason the payment was blocked by the merchant.
       */
      reason: MerchantBlocked.Reason;
    }

    export interface Rejected {
      /**
       * Details of an rejected card outcome attached to this payment evaluation.
       */
      card?: Rejected.Card;
    }

    export interface Succeeded {
      /**
       * Details of an succeeded card outcome attached to this payment evaluation.
       */
      card?: Succeeded.Card;
    }

    export type Type =
      | 'failed'
      | 'merchant_blocked'
      | 'rejected'
      | 'rerouted'
      | 'succeeded'
      | OtherString;

    export namespace MerchantBlocked {
      export type Reason =
        | 'authentication_required'
        | 'blocked_for_fraud'
        | 'invalid_payment'
        | 'other'
        | OtherString;
    }

    export namespace Rejected {
      export interface Card {
        /**
         * Result of the address line 1 check.
         */
        address_line1_check: Card.AddressLine1Check;

        /**
         * Indicates whether the cardholder provided a postal code and if it matched the cardholder's billing address.
         */
        address_postal_code_check: Card.AddressPostalCodeCheck;

        /**
         * Result of the CVC check.
         */
        cvc_check: Card.CvcCheck;

        /**
         * Card issuer's reason for the network decline.
         */
        reason: Card.Reason;
      }

      export namespace Card {
        export type AddressLine1Check =
          | 'fail'
          | 'pass'
          | 'unavailable'
          | 'unchecked'
          | OtherString;

        export type AddressPostalCodeCheck =
          | 'fail'
          | 'pass'
          | 'unavailable'
          | 'unchecked'
          | OtherString;

        export type CvcCheck =
          | 'fail'
          | 'pass'
          | 'unavailable'
          | 'unchecked'
          | OtherString;

        export type Reason =
          | 'authentication_failed'
          | 'do_not_honor'
          | 'expired'
          | 'incorrect_cvc'
          | 'incorrect_number'
          | 'incorrect_postal_code'
          | 'insufficient_funds'
          | 'invalid_account'
          | 'lost_card'
          | 'other'
          | 'processing_error'
          | 'reported_stolen'
          | 'try_again_later'
          | OtherString;
      }
    }

    export namespace Succeeded {
      export interface Card {
        /**
         * Result of the address line 1 check.
         */
        address_line1_check: Card.AddressLine1Check;

        /**
         * Indicates whether the cardholder provided a postal code and if it matched the cardholder's billing address.
         */
        address_postal_code_check: Card.AddressPostalCodeCheck;

        /**
         * Result of the CVC check.
         */
        cvc_check: Card.CvcCheck;
      }

      export namespace Card {
        export type AddressLine1Check =
          | 'fail'
          | 'pass'
          | 'unavailable'
          | 'unchecked'
          | OtherString;

        export type AddressPostalCodeCheck =
          | 'fail'
          | 'pass'
          | 'unavailable'
          | 'unchecked'
          | OtherString;

        export type CvcCheck =
          | 'fail'
          | 'pass'
          | 'unavailable'
          | 'unchecked'
          | OtherString;
      }
    }
  }

  export namespace PaymentDetails {
    export interface MoneyMovementDetails {
      /**
       * Describes card money movement details.
       */
      card: MoneyMovementDetails.Card | null;

      /**
       * Describes the type of money movement.
       */
      money_movement_type: MoneyMovementDetails.MoneyMovementType;

      /**
       * Describes SEPA debit money movement details.
       */
      sepa_debit?: MoneyMovementDetails.SepaDebit | null;

      /**
       * Describes US bank account money movement details.
       */
      us_bank_account?: MoneyMovementDetails.UsBankAccount | null;
    }

    export interface PaymentMethodDetails {
      /**
       * Billing information associated with the payment evaluation.
       */
      billing_details: PaymentMethodDetails.BillingDetails | null;

      /**
       * Card details associated with the payment evaluation.
       */
      card?: PaymentMethodDetails.Card | null;

      /**
       * Cash App Pay details associated with the payment evaluation.
       */
      cashapp?: PaymentMethodDetails.Cashapp | null;

      /**
       * The payment method used in this payment evaluation.
       */
      payment_method: string | PaymentMethod;

      /**
       * PayPal details associated with the payment evaluation.
       */
      paypal?: PaymentMethodDetails.Paypal | null;

      /**
       * Type of the inline payment method details.
       */
      type?: PaymentMethodDetails.Type | null;
    }

    export interface ShippingDetails {
      /**
       * Address data.
       */
      address: Address;

      /**
       * Shipping name.
       */
      name: string | null;

      /**
       * Shipping phone number.
       */
      phone: string | null;
    }

    export namespace MoneyMovementDetails {
      export interface Card {
        /**
         * Describes the presence of the customer during the payment.
         */
        customer_presence: Card.CustomerPresence | null;

        /**
         * Describes the type of payment.
         */
        payment_type: Card.PaymentType | null;
      }

      export type MoneyMovementType =
        | 'card'
        | 'sepa_debit'
        | 'us_bank_account'
        | OtherString;

      export interface SepaDebit {
        /**
         * Creditor identifier used for the intended debit.
         */
        creditor_id: string | null;

        /**
         * Describes the presence of the customer during the payment.
         */
        customer_presence: SepaDebit.CustomerPresence | null;

        /**
         * Describes whether this payment is one-off or recurring.
         */
        payment_type: SepaDebit.PaymentType | null;
      }

      export interface UsBankAccount {
        /**
         * Describes the presence of the customer during the payment.
         */
        customer_presence: UsBankAccount.CustomerPresence | null;

        /**
         * Describes the type of US bank account payment.
         */
        payment_type: UsBankAccount.PaymentType | null;
      }

      export namespace Card {
        export type CustomerPresence =
          | 'off_session'
          | 'on_session'
          | OtherString;

        export type PaymentType =
          | 'one_off'
          | 'recurring'
          | 'setup_one_off'
          | 'setup_recurring'
          | OtherString;
      }

      export namespace SepaDebit {
        export type CustomerPresence =
          | 'off_session'
          | 'on_session'
          | OtherString;

        export type PaymentType = 'one_off' | 'recurring';
      }

      export namespace UsBankAccount {
        export type CustomerPresence =
          | 'off_session'
          | 'on_session'
          | OtherString;

        export type PaymentType = 'one_off' | 'recurring';
      }
    }

    export namespace PaymentMethodDetails {
      export interface BillingDetails {
        /**
         * Address data.
         */
        address: Address;

        /**
         * Email address.
         */
        email: string | null;

        /**
         * Full name.
         */
        name: string | null;

        /**
         * Billing phone number (including extension).
         */
        phone: string | null;
      }

      export interface Card {
        /**
         * Two-digit number representing the card's expiration month.
         */
        exp_month: number;

        /**
         * Four-digit number representing the card's expiration year.
         */
        exp_year: number;

        /**
         * First six digits of the card number.
         */
        first6: string;

        /**
         * Last four digits of the card number.
         */
        last4: string;
      }

      export interface Cashapp {
        /**
         * A unique and immutable identifier assigned by Cash App to every buyer.
         */
        buyer_id: string;

        /**
         * A public identifier for buyers using Cash App.
         */
        cashtag: string | null;
      }

      export interface Paypal {
        /**
         * Two-letter ISO code representing the buyer's country.
         */
        country: string | null;

        /**
         * PayPal account owner's email.
         */
        payer_email: string;

        /**
         * PayPal account PayerID. This identifier uniquely identifies the PayPal customer.
         */
        payer_id: string;

        /**
         * PayPal account owner's full name.
         */
        payer_name: string | null;
      }

      export type Type = 'card' | 'cashapp' | 'paypal' | OtherString;
    }
  }

  export namespace Rules {
    export interface Dependencies {
      /**
       * Card data to report on the Payment Record.
       */
      card: Array<Dependencies.Card> | null;
    }

    export type Status = 'complete' | 'requires_dependencies' | OtherString;

    export namespace Dependencies {
      export type Card = 'checks' | 'three_d_secure' | OtherString;
    }
  }

  export namespace Signals {
    export interface BankInitiatedReturn {
      /**
       * The time when this signal was evaluated.
       */
      evaluated_at: number;

      /**
       * Risk level of this signal, based on the score.
       */
      risk_level: BankInitiatedReturn.RiskLevel;

      /**
       * Numeric score for this signal, returned with two decimal places. Possible values for evaluated payments are between 0 and 100, where higher scores indicate a higher likelihood of the signal being true.
       */
      score: number | null;
    }

    export interface Bot {
      /**
       * The time when this signal was evaluated.
       */
      evaluated_at: number;

      /**
       * Risk level of this signal, based on the score.
       */
      risk_level: Bot.RiskLevel;

      /**
       * Numeric score for this signal, returned with two decimal places. Possible values for evaluated payments are between 0 and 100, where higher scores indicate a higher likelihood of the signal being true.
       */
      score: number | null;
    }

    export interface CardTesting {
      /**
       * The time when this signal was evaluated.
       */
      evaluated_at: number;

      /**
       * Risk level of this signal, based on the score.
       */
      risk_level: CardTesting.RiskLevel;

      /**
       * Numeric score for this signal, returned with two decimal places. Possible values for evaluated payments are between 0 and 100, where higher scores indicate a higher likelihood of the signal being true.
       */
      score: number | null;
    }

    export interface EarlyFraudWarning {
      /**
       * The time when this signal was evaluated.
       */
      evaluated_at: number;

      /**
       * Risk level of this signal, based on the score.
       */
      risk_level: EarlyFraudWarning.RiskLevel;

      /**
       * Numeric score for this signal, returned with two decimal places. Possible values for evaluated payments are between 0 and 100, where higher scores indicate a higher likelihood of the signal being true.
       */
      score: number | null;
    }

    export interface FraudulentDispute {
      /**
       * The time when this signal was evaluated.
       */
      evaluated_at: number;

      /**
       * Risk level of this signal, based on the score.
       */
      risk_level: FraudulentDispute.RiskLevel;

      /**
       * Numeric score for this signal, returned with two decimal places. Possible values for evaluated payments are between 0 and 100, where higher scores indicate a higher likelihood of the signal being true.
       */
      score: number | null;
    }

    export interface FraudulentPayment {
      /**
       * The time when this signal was evaluated.
       */
      evaluated_at: number;

      /**
       * Risk level of this signal, based on the score.
       */
      risk_level: FraudulentPayment.RiskLevel;

      /**
       * Numeric score for this signal, returned with two decimal places. Possible values for evaluated payments are between 0 and 100, where higher scores indicate a higher likelihood of the signal being true.
       */
      score: number | null;
    }

    export namespace BankInitiatedReturn {
      export type RiskLevel =
        | 'elevated'
        | 'highest'
        | 'low'
        | 'normal'
        | 'not_assessed'
        | 'unknown'
        | OtherString;
    }

    export namespace Bot {
      export type RiskLevel =
        | 'elevated'
        | 'highest'
        | 'low'
        | 'normal'
        | 'not_assessed'
        | 'unknown'
        | OtherString;
    }

    export namespace CardTesting {
      export type RiskLevel =
        | 'elevated'
        | 'highest'
        | 'low'
        | 'normal'
        | 'not_assessed'
        | 'unknown'
        | OtherString;
    }

    export namespace EarlyFraudWarning {
      export type RiskLevel =
        | 'elevated'
        | 'highest'
        | 'low'
        | 'normal'
        | 'not_assessed'
        | 'unknown'
        | OtherString;
    }

    export namespace FraudulentDispute {
      export type RiskLevel =
        | 'elevated'
        | 'highest'
        | 'low'
        | 'normal'
        | 'not_assessed'
        | 'unknown'
        | OtherString;
    }

    export namespace FraudulentPayment {
      export type RiskLevel =
        | 'elevated'
        | 'highest'
        | 'low'
        | 'normal'
        | 'not_assessed'
        | 'unknown'
        | OtherString;
    }
  }
}
export namespace Radar {
  export interface PaymentEvaluationCreateParams {
    /**
     * Details about the customer associated with the payment evaluation.
     */
    customer_details: PaymentEvaluationCreateParams.CustomerDetails;

    /**
     * Details about the payment.
     */
    payment_details: PaymentEvaluationCreateParams.PaymentDetails;

    /**
     * Details about the Client Device Metadata to associate with the payment evaluation.
     */
    client_device_metadata_details?: PaymentEvaluationCreateParams.ClientDeviceMetadataDetails;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
     */
    metadata?: MetadataParam;

    /**
     * The signals to return in the Payment Evaluation response. Must include `fraudulent_payment`. If omitted, defaults to requesting only `fraudulent_payment`.
     */
    requested_signals?: Array<PaymentEvaluationCreateParams.RequestedSignal>;
  }

  export namespace PaymentEvaluationCreateParams {
    export interface CustomerDetails {
      /**
       * The ID of the customer associated with the payment evaluation.
       */
      customer?: string;

      /**
       * The ID of the Account representing the customer associated with the payment evaluation.
       */
      customer_account?: string;

      /**
       * The customer's email address.
       */
      email?: string;

      /**
       * The customer's full name or business name.
       */
      name?: string;

      /**
       * The customer's phone number.
       */
      phone?: string;
    }

    export interface PaymentDetails {
      /**
       * The intended amount to collect with this payment. A positive integer representing how much to charge in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal) (for example, 100 cents to charge 1.00 USD or 100 to charge 100 Yen, a zero-decimal currency).
       */
      amount: number;

      /**
       * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
       */
      currency: string;

      /**
       * An arbitrary string attached to the object. Often useful for displaying to users.
       */
      description?: string;

      /**
       * Details about the payment's customer presence and type.
       */
      money_movement_details?: PaymentDetails.MoneyMovementDetails;

      /**
       * Details about the payment method to use for the payment.
       */
      payment_method_details: PaymentDetails.PaymentMethodDetails;

      /**
       * Shipping details for the payment evaluation.
       */
      shipping_details?: PaymentDetails.ShippingDetails;

      /**
       * Payment statement descriptor.
       */
      statement_descriptor?: string;
    }

    export interface ClientDeviceMetadataDetails {
      /**
       * Direct client device attributes such as IP address and user agent. Use this as an alternative to radar_session when a Radar Session isn't available.
       */
      data?: ClientDeviceMetadataDetails.Data;

      /**
       * ID for the Radar Session to associate with the payment evaluation. A [Radar Session](https://docs.stripe.com/radar/radar-session) is a snapshot of the browser metadata and device details that help Radar make more accurate predictions on your payments.
       */
      radar_session: string;
    }

    export type RequestedSignal =
      | 'bank_initiated_return'
      | 'bot'
      | 'card_testing'
      | 'early_fraud_warning'
      | 'fraudulent_dispute'
      | 'fraudulent_payment'
      | OtherString;

    export namespace ClientDeviceMetadataDetails {
      export interface Data {
        /**
         * The IP address of the client device.
         */
        ip: string;

        /**
         * Pasted fields from the checkout flow.
         */
        pasted_fields?: Array<Data.PastedField>;

        /**
         * The referrer of the client device.
         */
        referrer?: string;

        /**
         * The time on page in milliseconds.
         */
        time_on_page_ms?: number;

        /**
         * The user agent of the client device.
         */
        user_agent: string;
      }

      export namespace Data {
        export type PastedField = 'cvc' | 'exp' | 'number' | 'zip';
      }
    }

    export namespace PaymentDetails {
      export interface MoneyMovementDetails {
        /**
         * Describes card money movement details.
         */
        card?: MoneyMovementDetails.Card;

        /**
         * Describes the type of money movement.
         */
        money_movement_type: MoneyMovementDetails.MoneyMovementType;

        /**
         * Describes SEPA debit money movement details.
         */
        sepa_debit?: MoneyMovementDetails.SepaDebit;

        /**
         * Describes US bank account money movement details.
         */
        us_bank_account?: MoneyMovementDetails.UsBankAccount;
      }

      export interface PaymentMethodDetails {
        /**
         * Billing information associated with the payment evaluation.
         */
        billing_details?: PaymentMethodDetails.BillingDetails;

        /**
         * Masked/raw PAN card details to use as an alternative to a payment_method token.
         */
        card?: PaymentMethodDetails.Card;

        /**
         * Inline Cash App Pay details.
         */
        cashapp?: PaymentMethodDetails.Cashapp;

        /**
         * ID of the payment method used in this payment evaluation.
         */
        payment_method: string;

        /**
         * Inline PayPal details.
         */
        paypal?: PaymentMethodDetails.Paypal;

        /**
         * Type of the inline payment method details. Required when `payment_method` is omitted.
         */
        type?: PaymentMethodDetails.Type;
      }

      export interface ShippingDetails {
        /**
         * Shipping address.
         */
        address?: AddressParam;

        /**
         * Shipping name.
         */
        name?: string;

        /**
         * Shipping phone number.
         */
        phone?: string;
      }

      export namespace MoneyMovementDetails {
        export interface Card {
          /**
           * Describes the presence of the customer during the payment.
           */
          customer_presence?: Card.CustomerPresence;

          /**
           * Describes the type of payment.
           */
          payment_type?: Card.PaymentType;
        }

        export type MoneyMovementType =
          | 'card'
          | 'sepa_debit'
          | 'us_bank_account'
          | OtherString;

        export interface SepaDebit {
          /**
           * Supply the SEPA Creditor Identifier configured for the intended debit with your selected processor. Obtain it from your processor's SEPA configuration API or onboarding/support information. Do not supply a statement descriptor, IBAN, processor merchant-account ID, or mandate reference. If the creditor identifier is unknown, omit it.
           */
          creditor_id?: string;

          /**
           * Describes the presence of the customer during the payment.
           */
          customer_presence?: SepaDebit.CustomerPresence;

          /**
           * Describes whether this payment is one-off or recurring.
           */
          payment_type?: SepaDebit.PaymentType;
        }

        export interface UsBankAccount {
          /**
           * Describes the presence of the customer during the payment.
           */
          customer_presence?: UsBankAccount.CustomerPresence;

          /**
           * Describes the type of US bank account payment.
           */
          payment_type?: UsBankAccount.PaymentType;
        }

        export namespace Card {
          export type CustomerPresence =
            | 'off_session'
            | 'on_session'
            | OtherString;

          export type PaymentType =
            | 'one_off'
            | 'recurring'
            | 'setup_one_off'
            | 'setup_recurring'
            | OtherString;
        }

        export namespace SepaDebit {
          export type CustomerPresence =
            | 'off_session'
            | 'on_session'
            | OtherString;

          export type PaymentType = 'one_off' | 'recurring';
        }

        export namespace UsBankAccount {
          export type CustomerPresence =
            | 'off_session'
            | 'on_session'
            | OtherString;

          export type PaymentType = 'one_off' | 'recurring';
        }
      }

      export namespace PaymentMethodDetails {
        export interface BillingDetails {
          /**
           * Billing address.
           */
          address?: AddressParam;

          /**
           * Email address.
           */
          email?: string;

          /**
           * Full name.
           */
          name?: string;

          /**
           * Billing phone number (including extension).
           */
          phone?: string;
        }

        export interface Card {
          /**
           * The CVC of the card.
           */
          cvc?: string;

          /**
           * Two-digit number representing the card's expiration month.
           */
          exp_month: number;

          /**
           * Four-digit number representing the card's expiration year.
           */
          exp_year: number;

          /**
           * First six digits of the card number.
           */
          first6?: string;

          /**
           * Last four digits of the card number.
           */
          last4?: string;

          /**
           * The card number, as a string without any separators.
           */
          number?: string;
        }

        export interface Cashapp {
          /**
           * A unique and immutable identifier assigned by Cash App to every buyer.
           */
          buyer_id: string;

          /**
           * A public identifier for buyers using Cash App.
           */
          cashtag?: string;
        }

        export interface Paypal {
          /**
           * Two-letter ISO code representing the buyer's country.
           */
          country?: string;

          /**
           * PayPal account owner's email.
           */
          payer_email: string;

          /**
           * PayPal account PayerID. This identifier uniquely identifies the PayPal customer.
           */
          payer_id: string;

          /**
           * PayPal account owner's full name.
           */
          payer_name?: string;
        }

        export type Type = 'card' | 'cashapp' | 'paypal' | OtherString;
      }
    }
  }
}
