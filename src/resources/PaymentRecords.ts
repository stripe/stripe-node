// File generated from our OpenAPI spec

import {StripeResource} from '../StripeResource.js';
import {PaymentMethod} from './PaymentMethods.js';
import {Mandate} from './Mandates.js';
import {
  PaginationParams,
  Emptyable,
  MetadataParam,
  OtherString,
  AddressParam,
  Metadata,
  Address,
} from '../shared.js';
import {
  RequestOptions,
  ApiListPromise,
  Response,
  ApiSearchResultPromise,
} from '../lib.js';

export class PaymentRecordResource extends StripeResource {
  /**
   * List all the Payment Records for a given merchant.
   */
  list(
    params?: PaymentRecordListParams,
    options?: RequestOptions
  ): ApiListPromise<PaymentRecord> {
    return this._makeRequest('GET', '/v1/payment_records', params, options, {
      methodType: 'list',
    }) as any;
  }
  /**
   * Retrieves a Payment Record with the given ID
   */
  retrieve(
    id: string,
    params?: PaymentRecordRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<PaymentRecord>> {
    return this._makeRequest(
      'GET',
      `/v1/payment_records/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Search for PaymentRecords you've previously created using Stripe's [Search Query Language](https://docs.stripe.com/docs/search#search-query-language).
   * Don't use search in read-after-write flows where strict consistency is necessary. Under normal operating
   * conditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up
   * to an hour behind during outages. Search functionality is not available to merchants in India.
   */
  search(
    params: PaymentRecordSearchParams,
    options?: RequestOptions
  ): ApiSearchResultPromise<PaymentRecord> {
    return this._makeRequest(
      'GET',
      '/v1/payment_records/search',
      params,
      options,
      {
        methodType: 'search',
      }
    ) as any;
  }
  /**
   * Report that the most recent payment attempt on the specified Payment Record
   *  was disputed.
   */
  reportDispute(
    id: string,
    params: PaymentRecordReportDisputeParams,
    options?: RequestOptions
  ): Promise<Response<PaymentRecord>> {
    return this._makeRequest(
      'POST',
      `/v1/payment_records/${encodeURIComponent(id)}/report_dispute`,
      params,
      options
    ) as any;
  }
  /**
   * Report a new payment attempt on the specified Payment Record. A new payment
   *  attempt can only be specified if all other payment attempts are canceled or failed.
   */
  reportPaymentAttempt(
    id: string,
    params: PaymentRecordReportPaymentAttemptParams,
    options?: RequestOptions
  ): Promise<Response<PaymentRecord>> {
    return this._makeRequest(
      'POST',
      `/v1/payment_records/${encodeURIComponent(id)}/report_payment_attempt`,
      params,
      options
    ) as any;
  }
  /**
   * Report that the most recent payment attempt on the specified Payment Record
   *  was canceled.
   */
  reportPaymentAttemptCanceled(
    id: string,
    params?: PaymentRecordReportPaymentAttemptCanceledParams,
    options?: RequestOptions
  ): Promise<Response<PaymentRecord>> {
    return this._makeRequest(
      'POST',
      `/v1/payment_records/${encodeURIComponent(
        id
      )}/report_payment_attempt_canceled`,
      params,
      options
    ) as any;
  }
  /**
   * Report that the most recent payment attempt on the specified Payment Record
   *  failed or errored.
   */
  reportPaymentAttemptFailed(
    id: string,
    params?: PaymentRecordReportPaymentAttemptFailedParams,
    options?: RequestOptions
  ): Promise<Response<PaymentRecord>> {
    return this._makeRequest(
      'POST',
      `/v1/payment_records/${encodeURIComponent(
        id
      )}/report_payment_attempt_failed`,
      params,
      options
    ) as any;
  }
  /**
   * Report that the most recent payment attempt on the specified Payment Record
   *  was guaranteed.
   */
  reportPaymentAttemptGuaranteed(
    id: string,
    params?: PaymentRecordReportPaymentAttemptGuaranteedParams,
    options?: RequestOptions
  ): Promise<Response<PaymentRecord>> {
    return this._makeRequest(
      'POST',
      `/v1/payment_records/${encodeURIComponent(
        id
      )}/report_payment_attempt_guaranteed`,
      params,
      options
    ) as any;
  }
  /**
   * Report informational updates on the specified Payment Record.
   */
  reportPaymentAttemptInformational(
    id: string,
    params?: PaymentRecordReportPaymentAttemptInformationalParams,
    options?: RequestOptions
  ): Promise<Response<PaymentRecord>> {
    return this._makeRequest(
      'POST',
      `/v1/payment_records/${encodeURIComponent(
        id
      )}/report_payment_attempt_informational`,
      params,
      options
    ) as any;
  }
  /**
   * Report that the most recent payment attempt on the specified Payment Record
   *  was refunded.
   */
  reportRefund(
    id: string,
    params: PaymentRecordReportRefundParams,
    options?: RequestOptions
  ): Promise<Response<PaymentRecord>> {
    return this._makeRequest(
      'POST',
      `/v1/payment_records/${encodeURIComponent(id)}/report_refund`,
      params,
      options
    ) as any;
  }
  /**
   * Report a new Payment Record. You may report a Payment Record as it is
   *  initialized and later report updates through the other report_* methods, or report Payment
   *  Records in a terminal state directly, through this method.
   */
  reportPayment(
    params: PaymentRecordReportPaymentParams,
    options?: RequestOptions
  ): Promise<Response<PaymentRecord>> {
    return this._makeRequest(
      'POST',
      '/v1/payment_records/report_payment',
      params,
      options
    ) as any;
  }
}
export interface PaymentRecord {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'payment_record';

  /**
   * A representation of an amount of money, consisting of an amount and a currency.
   */
  amount: PaymentRecord.Amount;

  /**
   * A representation of an amount of money, consisting of an amount and a currency.
   */
  amount_authorized: PaymentRecord.AmountAuthorized;

  /**
   * A representation of an amount of money, consisting of an amount and a currency.
   */
  amount_canceled: PaymentRecord.AmountCanceled;

  /**
   * A representation of an amount of money, consisting of an amount and a currency.
   */
  amount_failed: PaymentRecord.AmountFailed;

  /**
   * A representation of an amount of money, consisting of an amount and a currency.
   */
  amount_guaranteed: PaymentRecord.AmountGuaranteed;

  /**
   * A representation of an amount of money, consisting of an amount and a currency.
   */
  amount_refunded: PaymentRecord.AmountRefunded;

  /**
   * A representation of an amount of money, consisting of an amount and a currency.
   */
  amount_requested: PaymentRecord.AmountRequested;

  /**
   * ID of the Connect application that created the PaymentRecord.
   */
  application: string | null;

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created: number;

  /**
   * Customer information for this payment.
   */
  customer_details: PaymentRecord.CustomerDetails | null;

  /**
   * Indicates whether the customer was present in your checkout flow during this payment.
   */
  customer_presence: PaymentRecord.CustomerPresence | null;

  /**
   * An arbitrary string attached to the object. Often useful for displaying to users.
   */
  description: string | null;

  /**
   * Summary information about disputes associated with this Payment Record.
   */
  dispute_details?: PaymentRecord.DisputeDetails | null;

  /**
   * Information about why the latest payment attempt failed.
   */
  failure_details?: PaymentRecord.FailureDetails | null;

  /**
   * ID of the latest Payment Attempt Record attached to this Payment Record.
   */
  latest_payment_attempt_record: string | null;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
   */
  metadata: Metadata;

  /**
   * Information about the Payment Method debited for this payment.
   */
  payment_method_details: PaymentRecord.PaymentMethodDetails | null;

  /**
   * Processor information associated with this payment.
   */
  processor_details: PaymentRecord.ProcessorDetails;

  /**
   * Indicates who reported the payment.
   */
  reported_by: PaymentRecord.ReportedBy;

  /**
   * Shipping information for this payment.
   */
  shipping_details: PaymentRecord.ShippingDetails | null;
}
export namespace PaymentRecord {
  export interface Amount {
    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    currency: string;

    /**
     * A positive integer representing the amount in the currency's [minor unit](https://docs.stripe.com/currencies#zero-decimal). For example, `100` can represent 1 USD or 100 JPY.
     */
    value: number;
  }

  export interface AmountAuthorized {
    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    currency: string;

    /**
     * A positive integer representing the amount in the currency's [minor unit](https://docs.stripe.com/currencies#zero-decimal). For example, `100` can represent 1 USD or 100 JPY.
     */
    value: number;
  }

  export interface AmountCanceled {
    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    currency: string;

    /**
     * A positive integer representing the amount in the currency's [minor unit](https://docs.stripe.com/currencies#zero-decimal). For example, `100` can represent 1 USD or 100 JPY.
     */
    value: number;
  }

  export interface AmountFailed {
    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    currency: string;

    /**
     * A positive integer representing the amount in the currency's [minor unit](https://docs.stripe.com/currencies#zero-decimal). For example, `100` can represent 1 USD or 100 JPY.
     */
    value: number;
  }

  export interface AmountGuaranteed {
    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    currency: string;

    /**
     * A positive integer representing the amount in the currency's [minor unit](https://docs.stripe.com/currencies#zero-decimal). For example, `100` can represent 1 USD or 100 JPY.
     */
    value: number;
  }

  export interface AmountRefunded {
    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    currency: string;

    /**
     * A positive integer representing the amount in the currency's [minor unit](https://docs.stripe.com/currencies#zero-decimal). For example, `100` can represent 1 USD or 100 JPY.
     */
    value: number;
  }

  export interface AmountRequested {
    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    currency: string;

    /**
     * A positive integer representing the amount in the currency's [minor unit](https://docs.stripe.com/currencies#zero-decimal). For example, `100` can represent 1 USD or 100 JPY.
     */
    value: number;
  }

  export interface CustomerDetails {
    /**
     * ID of the Stripe Customer associated with this payment.
     */
    customer: string | null;

    /**
     * The customer's email address.
     */
    email: string | null;

    /**
     * The customer's name.
     */
    name: string | null;

    /**
     * The customer's phone number.
     */
    phone: string | null;
  }

  export type CustomerPresence = 'off_session' | 'on_session' | OtherString;

  export interface DisputeDetails {
    /**
     * Total amounts reinstated across all disputes, keyed by currency, with each value containing the total for that currency. Withdrawals are not subtracted from these totals.
     */
    reinstated: {
      [key: string]: DisputeDetails.Reinstated;
    };

    /**
     * Total amounts withdrawn across all disputes, keyed by currency, with each value containing the total for that currency. Reinstatements are not subtracted from these totals.
     */
    withdrawn: {
      [key: string]: DisputeDetails.Withdrawn;
    };
  }

  export interface FailureDetails {
    /**
     * For some errors that could be handled programmatically, a short string indicating the [error code](https://docs.stripe.com/error-codes) reported.
     */
    code: string | null;

    /**
     * The normalized Stripe [decline code](https://docs.stripe.com/declines/codes) for the failure, if available. Adds detail to `code`, which is the main reason for the failure. Mostly present for card declines.
     */
    decline_code?: string;

    /**
     * A human-readable message providing more details about the error. For card errors, these messages can be shown to your users.
     */
    message: string | null;

    /**
     * The raw decline code reported by the processor.
     */
    processor_decline_code?: string;

    /**
     * The raw message reported by the processor.
     */
    processor_message?: string;

    /**
     * The type of failure that occurred
     */
    type?: FailureDetails.Type | null;
  }

  export interface PaymentMethodDetails {
    ach_credit_transfer?: PaymentMethodDetails.AchCreditTransfer;

    ach_debit?: PaymentMethodDetails.AchDebit;

    acss_debit?: PaymentMethodDetails.AcssDebit;

    aeon_pay?: PaymentMethodDetails.AeonPay;

    affirm?: PaymentMethodDetails.Affirm;

    afterpay_clearpay?: PaymentMethodDetails.AfterpayClearpay;

    alipay?: PaymentMethodDetails.Alipay;

    alma?: PaymentMethodDetails.Alma;

    amazon_pay?: PaymentMethodDetails.AmazonPay;

    au_becs_debit?: PaymentMethodDetails.AuBecsDebit;

    au_pay?: PaymentMethodDetails.AuPay;

    bacs_debit?: PaymentMethodDetails.BacsDebit;

    bancontact?: PaymentMethodDetails.Bancontact;

    billie?: PaymentMethodDetails.Billie;

    /**
     * The billing details associated with the method of payment.
     */
    billing_details: PaymentMethodDetails.BillingDetails | null;

    bizum?: PaymentMethodDetails.Bizum;

    blik?: PaymentMethodDetails.Blik;

    boleto?: PaymentMethodDetails.Boleto;

    /**
     * Details of the card used for this payment attempt.
     */
    card?: PaymentMethodDetails.Card;

    card_present?: PaymentMethodDetails.CardPresent;

    carecredit?: PaymentMethodDetails.Carecredit;

    cashapp?: PaymentMethodDetails.Cashapp;

    crypto?: PaymentMethodDetails.Crypto;

    /**
     * Custom Payment Methods represent Payment Method types not modeled directly in
     * the Stripe API. This resource consists of details about the custom payment method
     * used for this payment attempt.
     */
    custom?: PaymentMethodDetails.Custom;

    customer_balance?: PaymentMethodDetails.CustomerBalance;

    dbarai?: PaymentMethodDetails.Dbarai;

    eps?: PaymentMethodDetails.Eps;

    fpx?: PaymentMethodDetails.Fpx;

    getflex?: PaymentMethodDetails.Getflex;

    gift_card?: PaymentMethodDetails.GiftCard;

    giropay?: PaymentMethodDetails.Giropay;

    gopay?: PaymentMethodDetails.Gopay;

    grabpay?: PaymentMethodDetails.Grabpay;

    id_bank_transfer?: PaymentMethodDetails.IdBankTransfer;

    ideal?: PaymentMethodDetails.Ideal;

    interac_present?: PaymentMethodDetails.InteracPresent;

    kakao_pay?: PaymentMethodDetails.KakaoPay;

    klarna?: PaymentMethodDetails.Klarna;

    konbini?: PaymentMethodDetails.Konbini;

    kr_card?: PaymentMethodDetails.KrCard;

    link?: PaymentMethodDetails.Link;

    mb_way?: PaymentMethodDetails.MbWay;

    merpay?: PaymentMethodDetails.Merpay;

    mobilepay?: PaymentMethodDetails.Mobilepay;

    momo?: PaymentMethodDetails.Momo;

    multibanco?: PaymentMethodDetails.Multibanco;

    naver_pay?: PaymentMethodDetails.NaverPay;

    nz_bank_account?: PaymentMethodDetails.NzBankAccount;

    oxxo?: PaymentMethodDetails.Oxxo;

    p24?: PaymentMethodDetails.P24;

    pay_by_bank?: PaymentMethodDetails.PayByBank;

    payco?: PaymentMethodDetails.Payco;

    /**
     * ID of the Stripe PaymentMethod used to make this payment.
     */
    payment_method: string | null;

    paynow?: PaymentMethodDetails.Paynow;

    paypal?: PaymentMethodDetails.Paypal;

    paypay?: PaymentMethodDetails.Paypay;

    payto?: PaymentMethodDetails.Payto;

    pix?: PaymentMethodDetails.Pix;

    promptpay?: PaymentMethodDetails.Promptpay;

    qris?: PaymentMethodDetails.Qris;

    rakuten_pay?: PaymentMethodDetails.RakutenPay;

    rechnung?: PaymentMethodDetails.Rechnung;

    revolut_pay?: PaymentMethodDetails.RevolutPay;

    samsung_pay?: PaymentMethodDetails.SamsungPay;

    satispay?: PaymentMethodDetails.Satispay;

    scalapay?: PaymentMethodDetails.Scalapay;

    sepa_credit_transfer?: PaymentMethodDetails.SepaCreditTransfer;

    sepa_debit?: PaymentMethodDetails.SepaDebit;

    sequra?: PaymentMethodDetails.Sequra;

    sezzle?: PaymentMethodDetails.Sezzle;

    shopeepay?: PaymentMethodDetails.Shopeepay;

    sofort?: PaymentMethodDetails.Sofort;

    stripe_account?: PaymentMethodDetails.StripeAccount;

    stripe_balance?: PaymentMethodDetails.StripeBalance;

    sunbit?: PaymentMethodDetails.Sunbit;

    swish?: PaymentMethodDetails.Swish;

    tamara?: PaymentMethodDetails.Tamara;

    toss_pay?: PaymentMethodDetails.TossPay;

    twint?: PaymentMethodDetails.Twint;

    /**
     * The type of transaction-specific details of the payment method used in the payment. See [PaymentMethod.type](https://docs.stripe.com/api/payment_methods/object#payment_method_object-type) for the full list of possible types.
     * An additional hash is included on `payment_method_details` with a name matching this value.
     * It contains information specific to the payment method.
     */
    type: string;

    upi?: PaymentMethodDetails.Upi;

    us_bank_account?: PaymentMethodDetails.UsBankAccount;

    vipps?: PaymentMethodDetails.Vipps;

    wechat?: PaymentMethodDetails.Wechat;

    wechat_pay?: PaymentMethodDetails.WechatPay;

    zip?: PaymentMethodDetails.Zip;
  }

  export interface ProcessorDetails {
    /**
     * Custom processors represent payment processors not modeled directly in
     * the Stripe API. This resource consists of details about the custom processor
     * used for this payment attempt.
     */
    custom?: ProcessorDetails.Custom;

    /**
     * Represents the Fiserv ValueLink gift card processor.
     */
    fiserv_valuelink?: ProcessorDetails.FiservValuelink;

    /**
     * Represents the Givex gift card processor.
     */
    givex?: ProcessorDetails.Givex;

    /**
     * Represents the Stripe processor. This resource consists of details specific to Stripe.
     */
    stripe?: ProcessorDetails.Stripe;

    /**
     * Represents the SVS gift card processor.
     */
    svs?: ProcessorDetails.Svs;

    /**
     * The processor used for this payment attempt.
     */
    type: ProcessorDetails.Type;
  }

  export type ReportedBy = 'self' | 'stripe' | OtherString;

  export interface ShippingDetails {
    /**
     * A representation of a physical address.
     */
    address: Address;

    /**
     * The shipping recipient's name.
     */
    name: string | null;

    /**
     * The shipping recipient's phone number.
     */
    phone: string | null;
  }

  export namespace DisputeDetails {
    export interface Reinstated {
      /**
       * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
       */
      currency: string;

      /**
       * A positive integer representing the amount in the currency's [minor unit](https://docs.stripe.com/currencies#zero-decimal). For example, `100` can represent 1 USD or 100 JPY.
       */
      value: number;
    }

    export interface Withdrawn {
      /**
       * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
       */
      currency: string;

      /**
       * A positive integer representing the amount in the currency's [minor unit](https://docs.stripe.com/currencies#zero-decimal). For example, `100` can represent 1 USD or 100 JPY.
       */
      value: number;
    }
  }

  export namespace FailureDetails {
    export type Type =
      | 'authentication_failed'
      | 'authorization_failed'
      | 'authorization_partially_failed'
      | 'capture_failed'
      | OtherString;
  }

  export namespace PaymentMethodDetails {
    export interface AchCreditTransfer {
      /**
       * Account number to transfer funds to.
       */
      account_number: string | null;

      /**
       * Name of the bank associated with the routing number.
       */
      bank_name: string | null;

      /**
       * Routing transit number for the bank account to transfer funds to.
       */
      routing_number: string | null;

      /**
       * SWIFT code of the bank associated with the routing number.
       */
      swift_code: string | null;
    }

    export interface AchDebit {
      /**
       * Type of entity that holds the account. This can be either `individual` or `company`.
       */
      account_holder_type: AchDebit.AccountHolderType | null;

      /**
       * Name of the bank associated with the bank account.
       */
      bank_name: string | null;

      /**
       * Two-letter ISO code representing the country the bank account is located in.
       */
      country: string | null;

      /**
       * Uniquely identifies this particular bank account. You can use this attribute to check whether two bank accounts are the same.
       */
      fingerprint: string | null;

      /**
       * Last four digits of the bank account number.
       */
      last4: string | null;

      /**
       * Routing transit number of the bank account.
       */
      routing_number: string | null;
    }

    export interface AcssDebit {
      /**
       * Name of the bank associated with the bank account.
       */
      bank_name: string | null;

      /**
       * Estimated date to debit the customer's bank account. A date string in YYYY-MM-DD format.
       */
      expected_debit_date?: string;

      /**
       * Uniquely identifies this particular bank account. You can use this attribute to check whether two bank accounts are the same.
       */
      fingerprint: string | null;

      /**
       * Institution number of the bank account
       */
      institution_number: string | null;

      /**
       * Last four digits of the bank account number.
       */
      last4: string | null;

      /**
       * ID of the mandate used to make this payment.
       */
      mandate?: string;

      /**
       * The payment reference for this transaction. Your customer's bank can use it to locate the payment.
       */
      payment_reference: string | null;

      /**
       * Transit number of the bank account.
       */
      transit_number: string | null;
    }

    export interface AeonPay {}

    export interface Affirm {
      /**
       * ID of the location that this reader is assigned to.
       */
      location?: string;

      /**
       * ID of the reader this transaction was made on.
       */
      reader?: string;

      /**
       * The Affirm transaction ID associated with this payment.
       */
      transaction_id: string | null;
    }

    export interface AfterpayClearpay {
      /**
       * The Afterpay order ID associated with this payment intent.
       */
      order_id: string | null;

      /**
       * Order identifier shown to the merchant in Afterpay's online portal.
       */
      reference: string | null;
    }

    export interface Alipay {
      /**
       * Uniquely identifies this particular Alipay account. You can use this attribute to check whether two Alipay accounts are the same.
       */
      buyer_id?: string;

      /**
       * Uniquely identifies this particular Alipay account. You can use this attribute to check whether two Alipay accounts are the same.
       */
      fingerprint: string | null;

      /**
       * Transaction ID of this particular Alipay transaction.
       */
      transaction_id: string | null;
    }

    export interface Alma {
      installments?: Alma.Installments;

      /**
       * The Alma transaction ID associated with this payment.
       */
      transaction_id: string | null;
    }

    export interface AmazonPay {
      funding?: AmazonPay.Funding;

      /**
       * The Amazon Pay transaction ID associated with this payment.
       */
      transaction_id: string | null;
    }

    export interface AuBecsDebit {
      /**
       * Bank-State-Branch number of the bank account.
       */
      bsb_number: string | null;

      /**
       * Estimated date to debit the customer's bank account. A date string in YYYY-MM-DD format.
       */
      expected_debit_date?: string;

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
      mandate?: string;

      /**
       * The payment reference for this transaction. Your customer's bank can use it to locate the payment.
       */
      payment_reference: string | null;
    }

    export interface AuPay {}

    export interface BacsDebit {
      /**
       * Estimated date to debit the customer's bank account. A date string in YYYY-MM-DD format.
       */
      expected_debit_date?: string;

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
      mandate: string | null;

      /**
       * The payment reference for this transaction. Your customer's bank can use it to locate the payment.
       */
      payment_reference: string | null;

      /**
       * Sort code of the bank account. (e.g., `10-20-30`)
       */
      sort_code: string | null;
    }

    export interface Bancontact {
      /**
       * Bank code of bank associated with the bank account.
       */
      bank_code: string | null;

      /**
       * Name of the bank associated with the bank account.
       */
      bank_name: string | null;

      /**
       * Bank Identifier Code of the bank associated with the bank account.
       */
      bic: string | null;

      /**
       * The ID of the SEPA Direct Debit PaymentMethod which was generated by this Charge.
       */
      generated_sepa_debit: string | PaymentMethod | null;

      /**
       * The mandate for the SEPA Direct Debit PaymentMethod which was generated by this Charge.
       */
      generated_sepa_debit_mandate: string | Mandate | null;

      /**
       * Last four characters of the IBAN.
       */
      iban_last4: string | null;

      /**
       * Preferred language of the Bancontact authorization page that the customer is redirected to. Can be one of `en`, `de`, `fr`, or `nl`
       */
      preferred_language: Bancontact.PreferredLanguage | null;

      /**
       * Owner's verified full name. Values are verified or provided by Bancontact directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.
       */
      verified_name: string | null;
    }

    export interface Billie {
      /**
       * The Billie transaction ID associated with this payment.
       */
      transaction_id: string | null;
    }

    export interface BillingDetails {
      /**
       * A representation of a physical address.
       */
      address: Address;

      /**
       * The billing email associated with the method of payment.
       */
      email: string | null;

      /**
       * The billing name associated with the method of payment.
       */
      name: string | null;

      /**
       * The billing phone number associated with the method of payment.
       */
      phone: string | null;
    }

    export interface Bizum {
      /**
       * A unique identifier for the buyer as determined by the local payment processor.
       */
      buyer_id: string | null;

      /**
       * The Bizum transaction ID associated with this payment.
       */
      transaction_id: string | null;
    }

    export interface Blik {
      /**
       * A unique and immutable identifier assigned by BLIK to every buyer.
       */
      buyer_id: string | null;
    }

    export interface Boleto {
      /**
       * The tax ID of the customer (CPF for individuals consumers or CNPJ for businesses consumers)
       */
      tax_id: string | null;
    }

    export interface Card {
      /**
       * The authorization code of the payment.
       */
      authorization_code: string | null;

      /**
       * Card brand. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `interac`, `jcb`, `link`, `mastercard`, `unionpay`, `visa` or `unknown`.
       */
      brand: Card.Brand | null;

      /**
       * When using manual capture, a future timestamp at which the charge will be automatically refunded if uncaptured.
       */
      capture_before?: number;

      /**
       * Check results by Card networks on Card address and CVC at time of payment.
       */
      checks: Card.Checks | null;

      /**
       * Two-letter ISO code representing the country of the card. You could use this attribute to get a sense of the international breakdown of cards you've collected.
       */
      country: string | null;

      /**
       * A high-level description of the type of cards issued in this range.
       */
      description?: string | null;

      /**
       * Two-digit number representing the card's expiration month.
       */
      exp_month: number | null;

      /**
       * Four-digit number representing the card's expiration year.
       */
      exp_year: number | null;

      /**
       * Uniquely identifies this particular card number. You can use this attribute to check whether two customers who've signed up with you are using the same card number, for example. For payment methods that tokenize card information (Apple Pay, Google Pay), the tokenized number might be provided instead of the underlying card number.
       *
       * *As of May 1, 2021, card fingerprint in India for Connect changed to allow two fingerprints for the same card---one for India and one for the rest of the world.*
       */
      fingerprint?: string | null;

      /**
       * Card funding type. Can be `credit`, `debit`, `prepaid`, or `unknown`.
       */
      funding: Card.Funding | null;

      /**
       * Issuer identification number of the card.
       */
      iin?: string | null;

      /**
       * Installment details for this payment.
       */
      installments: Card.Installments | null;

      /**
       * The name of the card's issuing bank.
       */
      issuer?: string | null;

      /**
       * The last four digits of the card.
       */
      last4: string | null;

      /**
       * The merchant category code (MCC) for this payment attempt, as a four-digit string. For example, `5812`.
       */
      mcc?: string | null;

      /**
       * True if this payment was marked as MOTO and out of scope for SCA.
       */
      moto?: boolean | null;

      /**
       * Identifies which network this charge was processed on. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `interac`, `jcb`, `link`, `mastercard`, `unionpay`, `visa`, or `unknown`.
       */
      network: Card.Network | null;

      /**
       * Advice code from the card network for the failed payment.
       */
      network_advice_code: string | null;

      /**
       * Decline code from the card network for the failed payment.
       */
      network_decline_code: string | null;

      /**
       * If this card has network token credentials, this contains the details of the network token credentials.
       */
      network_token?: Card.NetworkToken | null;

      /**
       * This is used by the financial networks to identify a transaction. Visa calls this the Transaction ID, Mastercard calls this the Trace ID, and American Express calls this the Acquirer Reference Data. This value will be present if it is returned by the financial network in the authorization response, and null otherwise.
       */
      network_transaction_id: string | null;

      /**
       * The transaction type that was passed for an off-session, Merchant-Initiated transaction, one of `recurring`, `unscheduled`, or `installment`.
       */
      stored_credential_usage: Card.StoredCredentialUsage | null;

      /**
       * Populated if this transaction used 3D Secure authentication.
       */
      three_d_secure: Card.ThreeDSecure | null;

      /**
       * If this Card is part of a card wallet, this contains the details of the card wallet.
       */
      wallet: Card.Wallet | null;
    }

    export interface CardPresent {
      /**
       * The authorized amount
       */
      amount_authorized: number | null;

      benefits?: CardPresent.Benefits;

      /**
       * Card brand. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `jcb`, `link`, `mastercard`, `unionpay`, `visa` or `unknown`.
       */
      brand: string | null;

      /**
       * The [product code](https://stripe.com/docs/card-product-codes) that identifies the specific program or product associated with a card.
       */
      brand_product: string | null;

      /**
       * When using manual capture, a future timestamp after which the charge will be automatically refunded if uncaptured.
       */
      capture_before?: number;

      /**
       * The cardholder name as read from the card, in [ISO 7813](https://en.wikipedia.org/wiki/ISO/IEC_7813) format. May include alphanumeric characters, special characters and first/last name separator (`/`). In some cases, the cardholder name may not be available depending on how the issuer has configured the card. Cardholder name is typically not available on swipe or contactless payments, such as those made with Apple Pay and Google Pay.
       */
      cardholder_name: string | null;

      /**
       * Two-letter ISO code representing the country of the card. You could use this attribute to get a sense of the international breakdown of cards you've collected.
       */
      country: string | null;

      /**
       * A high-level description of the type of cards issued in this range. (For internal use only and not typically available in standard API requests.)
       */
      description?: string | null;

      /**
       * Authorization response cryptogram.
       */
      emv_auth_data: string | null;

      /**
       * Two-digit number representing the card's expiration month.
       */
      exp_month: number;

      /**
       * Four-digit number representing the card's expiration year.
       */
      exp_year: number;

      /**
       * Uniquely identifies this particular card number. You can use this attribute to check whether two customers who've signed up with you are using the same card number, for example. For payment methods that tokenize card information (Apple Pay, Google Pay), the tokenized number might be provided instead of the underlying card number.
       *
       * *As of May 1, 2021, card fingerprint in India for Connect changed to allow two fingerprints for the same card---one for India and one for the rest of the world.*
       */
      fingerprint: string | null;

      fleet?: CardPresent.Fleet;

      /**
       * Card funding type. Can be `credit`, `debit`, `prepaid`, or `unknown`.
       */
      funding: string | null;

      /**
       * ID of a card PaymentMethod generated from the card_present PaymentMethod that may be attached to a Customer for future transactions. Only present if it was possible to generate a card PaymentMethod.
       */
      generated_card: string | null;

      /**
       * Issuer identification number of the card. (For internal use only and not typically available in standard API requests.)
       */
      iin?: string | null;

      /**
       * Whether this [PaymentIntent](https://docs.stripe.com/api/payment_intents) is eligible for incremental authorizations. Request support using [request_incremental_authorization_support](https://docs.stripe.com/api/payment_intents/create#create_payment_intent-payment_method_options-card_present-request_incremental_authorization_support).
       */
      incremental_authorization_supported: boolean;

      /**
       * The name of the card's issuing bank. (For internal use only and not typically available in standard API requests.)
       */
      issuer?: string | null;

      /**
       * The last four digits of the card.
       */
      last4: string | null;

      /**
       * ID of the [location](https://docs.stripe.com/api/terminal/locations) that this transaction's reader is assigned to.
       */
      location?: string;

      multicapture?: CardPresent.Multicapture;

      /**
       * Identifies which network this charge was processed on. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `interac`, `jcb`, `link`, `mastercard`, `unionpay`, `visa`, or `unknown`.
       */
      network: string | null;

      /**
       * This is used by the financial networks to identify a transaction. Visa calls this the Transaction ID, Mastercard calls this the Trace ID, and American Express calls this the Acquirer Reference Data. This value will be present if it is returned by the financial network in the authorization response, and null otherwise.
       */
      network_transaction_id: string | null;

      /**
       * Details about payments collected offline.
       */
      offline: CardPresent.Offline | null;

      /**
       * Defines whether the authorized amount can be over-captured or not
       */
      overcapture_supported: boolean;

      /**
       * The languages that the issuing bank recommends using for localizing any customer-facing text, as read from the card. Referenced from EMV tag 5F2D, data encoded on the card's chip.
       */
      preferred_locales: Array<string> | null;

      /**
       * How card details were read in this transaction.
       */
      read_method: CardPresent.ReadMethod | null;

      /**
       * ID of the [reader](https://docs.stripe.com/api/terminal/readers) this transaction was made on.
       */
      reader?: string;

      /**
       * Whether the PaymentIntent can be reauthorized or not.
       */
      reauthorization?: CardPresent.Reauthorization | null;

      /**
       * The time at which the associated PaymentIntent will transition to a terminal state if it is not reauthorized.
       */
      reauthorize_before?: number | null;

      /**
       * A collection of fields required to be displayed on receipts. Only required for EMV transactions.
       */
      receipt: CardPresent.Receipt | null;

      /**
       * The retrieval reference number assigned to this transaction.
       */
      retrieval_reference_number?: string;

      wallet?: CardPresent.Wallet;
    }

    export interface Carecredit {}

    export interface Cashapp {
      /**
       * A unique and immutable identifier assigned by Cash App to every buyer.
       */
      buyer_id: string | null;

      /**
       * A public identifier for buyers using Cash App.
       */
      cashtag: string | null;

      /**
       * A unique and immutable identifier of payments assigned by Cash App.
       */
      transaction_id: string | null;
    }

    export interface Crypto {
      /**
       * The amount received for the crypto payment.
       */
      amount_received?: number;

      /**
       * The amount requested for the crypto payment.
       */
      amount_requested?: number;

      /**
       * The wallet address of the customer.
       */
      buyer_address?: string;

      /**
       * The blockchain network that the transaction was sent on.
       */
      network?: Crypto.Network;

      /**
       * The token currency that the transaction was sent with.
       */
      token_currency?: Crypto.TokenCurrency;

      /**
       * The blockchain transaction hash of the crypto payment.
       */
      transaction_hash?: string;
    }

    export interface Custom {
      /**
       * Display name for the custom (user-defined) payment method type used to make this payment.
       */
      display_name: string;

      /**
       * The custom payment method type associated with this payment.
       */
      type: string | null;
    }

    export interface CustomerBalance {}

    export interface Dbarai {}

    export interface Eps {
      /**
       * The customer's bank. Should be one of `arzte_und_apotheker_bank`, `austrian_anadi_bank_ag`, `bank_austria`, `bankhaus_carl_spangler`, `bankhaus_schelhammer_und_schattera_ag`, `bawag_psk_ag`, `bks_bank_ag`, `brull_kallmus_bank_ag`, `btv_vier_lander_bank`, `capital_bank_grawe_gruppe_ag`, `deutsche_bank_ag`, `dolomitenbank`, `easybank_ag`, `erste_bank_und_sparkassen`, `hypo_alpeadriabank_international_ag`, `hypo_noe_lb_fur_niederosterreich_u_wien`, `hypo_oberosterreich_salzburg_steiermark`, `hypo_tirol_bank_ag`, `hypo_vorarlberg_bank_ag`, `hypo_bank_burgenland_aktiengesellschaft`, `marchfelder_bank`, `oberbank_ag`, `raiffeisen_bankengruppe_osterreich`, `schoellerbank_ag`, `sparda_bank_wien`, `volksbank_gruppe`, `volkskreditbank_ag`, or `vr_bank_braunau`
       */
      bank: Eps.Bank | null;

      /**
       * Owner's verified full name. Values are verified or provided by EPS directly (if supported) at the time of authorization or settlement. They cannot be set or mutated. EPS rarely provides this information so the attribute is usually empty.
       */
      verified_name: string | null;
    }

    export interface Fpx {
      /**
       * Account holder type, if provided. Can be one of `individual` or `company`.
       */
      account_holder_type: Fpx.AccountHolderType | null;

      /**
       * The customer's bank. Can be one of `affin_bank`, `agrobank`, `alliance_bank`, `ambank`, `bank_islam`, `bank_muamalat`, `bnp_paribas`, `bank_rakyat`, `bsn`, `cimb`, `citibank`, `hong_leong_bank`, `hsbc`, `kfh`, `maybank2u`, `ocbc`, `public_bank`, `rhb`, `standard_chartered`, `uob`, `deutsche_bank`, `maybank2e`, `mbsb_bank`, `pb_enterprise`, or `bank_of_china`.
       */
      bank: Fpx.Bank;

      /**
       * Unique transaction id generated by FPX for every request from the merchant
       */
      transaction_id: string | null;
    }

    export interface Getflex {}

    export interface GiftCard {
      /**
       * The balance of the gift card after the transaction.
       */
      balance: GiftCard.Balance | null;

      /**
       * The brand of the gift card.
       */
      brand: GiftCard.Brand | null;

      /**
       * The expiration month of the gift card.
       */
      exp_month: number | null;

      /**
       * The expiration year of the gift card.
       */
      exp_year: number | null;

      /**
       * Uniquely identifies this particular gift card number. You can use this attribute to check whether two transactions were made using the same gift card.
       */
      fingerprint: string | null;

      /**
       * The first six digits of the gift card number.
       */
      first6: string | null;

      /**
       * The last four digits of the gift card number.
       */
      last4: string | null;

      /**
       * ID of the [location](https://docs.stripe.com/api/terminal/locations) that this transaction's reader is assigned to.
       */
      location?: string;

      /**
       * ID of the [reader](https://docs.stripe.com/api/terminal/readers) this transaction was made on.
       */
      reader?: string;

      /**
       * The transaction ID from the gift card processor.
       */
      transaction_id: string | null;
    }

    export interface Giropay {
      /**
       * Bank code of bank associated with the bank account.
       */
      bank_code: string | null;

      /**
       * Name of the bank associated with the bank account.
       */
      bank_name: string | null;

      /**
       * Bank Identifier Code of the bank associated with the bank account.
       */
      bic: string | null;

      /**
       * Owner's verified full name. Values are verified or provided by Giropay directly (if supported) at the time of authorization or settlement. They cannot be set or mutated. Giropay rarely provides this information so the attribute is usually empty.
       */
      verified_name: string | null;
    }

    export interface Gopay {}

    export interface Grabpay {
      /**
       * Unique transaction id generated by GrabPay
       */
      transaction_id: string | null;
    }

    export interface IdBankTransfer {
      /**
       * Account number of the bank account to transfer funds to.
       */
      account_number: string;

      /**
       * Bank where the account is located.
       */
      bank: IdBankTransfer.Bank;

      /**
       * Local bank code of the bank.
       */
      bank_code?: string;

      /**
       * Name of the bank associated with the bank account.
       */
      bank_name?: string;

      /**
       * Merchant name and billing details name, for the customer to check for the correct merchant when performing the bank transfer.
       */
      display_name?: string;
    }

    export interface Ideal {
      /**
       * The customer's bank. Can be one of `abn_amro`, `adyen`, `asn_bank`, `bunq`, `buut`, `finom`, `handelsbanken`, `ing`, `knab`, `mollie`, `moneyou`, `n26`, `nn`, `rabobank`, `regiobank`, `revolut`, `sns_bank`, `triodos_bank`, `van_lanschot`, or `yoursafe`.
       */
      bank: Ideal.Bank | null;

      /**
       * The Bank Identifier Code of the customer's bank.
       */
      bic: Ideal.Bic | null;

      /**
       * The ID of the SEPA Direct Debit PaymentMethod which was generated by this Charge.
       */
      generated_sepa_debit: string | PaymentMethod | null;

      /**
       * The mandate for the SEPA Direct Debit PaymentMethod which was generated by this Charge.
       */
      generated_sepa_debit_mandate: string | Mandate | null;

      /**
       * Last four characters of the IBAN.
       */
      iban_last4: string | null;

      /**
       * Unique transaction ID generated by iDEAL.
       */
      transaction_id: string | null;

      /**
       * Owner's verified full name. Values are verified or provided by iDEAL directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.
       */
      verified_name: string | null;
    }

    export interface InteracPresent {
      /**
       * Card brand. Can be `interac`, `mastercard` or `visa`.
       */
      brand: string | null;

      /**
       * The cardholder name as read from the card, in [ISO 7813](https://en.wikipedia.org/wiki/ISO/IEC_7813) format. May include alphanumeric characters, special characters and first/last name separator (`/`). In some cases, the cardholder name may not be available depending on how the issuer has configured the card. Cardholder name is typically not available on swipe or contactless payments, such as those made with Apple Pay and Google Pay.
       */
      cardholder_name: string | null;

      /**
       * Two-letter ISO code representing the country of the card. You could use this attribute to get a sense of the international breakdown of cards you've collected.
       */
      country: string | null;

      /**
       * A high-level description of the type of cards issued in this range. (For internal use only and not typically available in standard API requests.)
       */
      description?: string | null;

      /**
       * Authorization response cryptogram.
       */
      emv_auth_data: string | null;

      /**
       * Two-digit number representing the card's expiration month.
       */
      exp_month: number;

      /**
       * Four-digit number representing the card's expiration year.
       */
      exp_year: number;

      /**
       * Uniquely identifies this particular card number. You can use this attribute to check whether two customers who've signed up with you are using the same card number, for example. For payment methods that tokenize card information (Apple Pay, Google Pay), the tokenized number might be provided instead of the underlying card number.
       *
       * *As of May 1, 2021, card fingerprint in India for Connect changed to allow two fingerprints for the same card---one for India and one for the rest of the world.*
       */
      fingerprint: string | null;

      /**
       * Card funding type. Can be `credit`, `debit`, `prepaid`, or `unknown`.
       */
      funding: string | null;

      /**
       * ID of a card PaymentMethod generated from the card_present PaymentMethod that may be attached to a Customer for future transactions. Only present if it was possible to generate a card PaymentMethod.
       */
      generated_card: string | null;

      /**
       * Issuer identification number of the card. (For internal use only and not typically available in standard API requests.)
       */
      iin?: string | null;

      /**
       * The name of the card's issuing bank. (For internal use only and not typically available in standard API requests.)
       */
      issuer?: string | null;

      /**
       * The last four digits of the card.
       */
      last4: string | null;

      /**
       * ID of the [location](https://docs.stripe.com/api/terminal/locations) that this transaction's reader is assigned to.
       */
      location?: string;

      /**
       * Identifies which network this charge was processed on. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `interac`, `jcb`, `link`, `mastercard`, `unionpay`, `visa`, or `unknown`.
       */
      network: string | null;

      /**
       * This is used by the financial networks to identify a transaction. Visa calls this the Transaction ID, Mastercard calls this the Trace ID, and American Express calls this the Acquirer Reference Data. This value will be present if it is returned by the financial network in the authorization response, and null otherwise.
       */
      network_transaction_id: string | null;

      /**
       * The languages that the issuing bank recommends using for localizing any customer-facing text, as read from the card. Referenced from EMV tag 5F2D, data encoded on the card's chip.
       */
      preferred_locales: Array<string> | null;

      /**
       * How card details were read in this transaction.
       */
      read_method: InteracPresent.ReadMethod | null;

      /**
       * ID of the [reader](https://docs.stripe.com/api/terminal/readers) this transaction was made on.
       */
      reader?: string;

      /**
       * A collection of fields required to be displayed on receipts. Only required for EMV transactions.
       */
      receipt: InteracPresent.Receipt | null;
    }

    export interface KakaoPay {
      /**
       * A unique identifier for the buyer as determined by the local payment processor.
       */
      buyer_id: string | null;

      /**
       * The Kakao Pay transaction ID associated with this payment.
       */
      transaction_id: string | null;
    }

    export interface Klarna {
      /**
       * ID of the [location](https://docs.stripe.com/api/terminal/locations) that this transaction's reader is assigned to.
       */
      location?: string;

      /**
       * The payer details for this transaction.
       */
      payer_details: Klarna.PayerDetails | null;

      /**
       * The Klarna payment method used for this transaction. Can be one of `pay_later`, `pay_now`, `pay_with_financing`, or `pay_in_installments`
       */
      payment_method_category: string | null;

      /**
       * Preferred language of the Klarna authorization page that the customer is redirected to. Can be one of `de-AT`, `en-AT`, `nl-BE`, `fr-BE`, `en-BE`, `de-DE`, `en-DE`, `da-DK`, `en-DK`, `es-ES`, `en-ES`, `fi-FI`, `sv-FI`, `en-FI`, `en-GB`, `en-IE`, `it-IT`, `en-IT`, `nl-NL`, `en-NL`, `nb-NO`, `en-NO`, `sv-SE`, `en-SE`, `en-US`, `es-US`, `fr-FR`, `en-FR`, `cs-CZ`, `en-CZ`, `ro-RO`, `en-RO`, `el-GR`, `en-GR`, `en-AU`, `en-NZ`, `en-CA`, `fr-CA`, `pl-PL`, `en-PL`, `pt-PT`, `en-PT`, `de-CH`, `fr-CH`, `it-CH`, or `en-CH`
       */
      preferred_locale: string | null;

      /**
       * ID of the [reader](https://docs.stripe.com/api/terminal/readers) this transaction was made on.
       */
      reader?: string;
    }

    export interface Konbini {
      /**
       * If the payment succeeded, this contains the details of the convenience store where the payment was completed.
       */
      store: Konbini.Store | null;
    }

    export interface KrCard {
      /**
       * The local credit or debit card brand.
       */
      brand: KrCard.Brand | null;

      /**
       * A unique identifier for the buyer as determined by the local payment processor.
       */
      buyer_id: string | null;

      /**
       * The last four digits of the card. This may not be present for American Express cards.
       */
      last4: string | null;

      /**
       * The Korean Card transaction ID associated with this payment.
       */
      transaction_id: string | null;
    }

    export interface Link {
      /**
       * Two-letter ISO code representing the funding source country beneath the Link payment. You could use this attribute to get a sense of international fees.
       */
      country: string | null;

      /**
       * The [funding source group code](https://docs.stripe.com/payments/link/link-payment-methods) applied to this Link payment at confirmation time.
       */
      funding_source_group?: string;

      /**
       * The underlying funding sources used to fund the Link payment.
       */
      funding_sources?: Array<Link.FundingSource>;
    }

    export interface MbWay {}

    export interface Merpay {}

    export interface Mobilepay {
      /**
       * Internal card details
       */
      card: Mobilepay.Card | null;
    }

    export interface Momo {
      /**
       * Uniquely identifies this particular MoMo account. You can use this attribute to check whether two MoMo accounts are the same.
       */
      fingerprint: string | null;

      /**
       * ID of the multi-use Mandate created by, or used to make, this MoMo payment.
       */
      mandate?: string;
    }

    export interface Multibanco {
      /**
       * Entity number associated with this Multibanco payment.
       */
      entity: string | null;

      /**
       * Reference number associated with this Multibanco payment.
       */
      reference: string | null;
    }

    export interface NaverPay {
      /**
       * A unique identifier for the buyer as determined by the local payment processor.
       */
      buyer_id: string | null;

      /**
       * The Naver Pay transaction ID associated with this payment.
       */
      transaction_id: string | null;
    }

    export interface NzBankAccount {
      /**
       * The name on the bank account. Only present if the account holder name is different from the name of the authorized signatory collected in the PaymentMethod's billing details.
       */
      account_holder_name: string | null;

      /**
       * The numeric code for the bank account's bank.
       */
      bank_code: string;

      /**
       * The name of the bank.
       */
      bank_name: string;

      /**
       * The numeric code for the bank account's bank branch.
       */
      branch_code: string;

      /**
       * Estimated date to debit the customer's bank account. A date string in YYYY-MM-DD format.
       */
      expected_debit_date?: string;

      /**
       * Last four digits of the bank account number.
       */
      last4: string;

      /**
       * The payment reference for this transaction. Your customer's bank can use it to locate the payment.
       */
      payment_reference: string | null;

      /**
       * The suffix of the bank account number.
       */
      suffix: string | null;
    }

    export interface Oxxo {
      /**
       * OXXO reference number
       */
      number: string | null;
    }

    export interface P24 {
      /**
       * The customer's bank. Can be one of `ing`, `citi_handlowy`, `tmobile_usbugi_bankowe`, `plus_bank`, `etransfer_pocztowy24`, `banki_spbdzielcze`, `bank_nowy_bfg_sa`, `getin_bank`, `velobank`, `blik`, `noble_pay`, `ideabank`, `envelobank`, `santander_przelew24`, `nest_przelew`, `mbank_mtransfer`, `inteligo`, `pbac_z_ipko`, `bnp_paribas`, `credit_agricole`, `toyota_bank`, `bank_pekao_sa`, `volkswagen_bank`, `bank_millennium`, `alior_bank`, or `boz`.
       */
      bank: P24.Bank | null;

      /**
       * Unique reference for this Przelewy24 payment.
       */
      reference: string | null;

      /**
       * Owner's verified full name. Values are verified or provided by Przelewy24 directly (if supported) at the time of authorization or settlement. They cannot be set or mutated. Przelewy24 rarely provides this information so the attribute is usually empty.
       */
      verified_name: string | null;
    }

    export interface PayByBank {}

    export interface Payco {
      /**
       * A unique identifier for the buyer as determined by the local payment processor.
       */
      buyer_id: string | null;

      /**
       * The Payco transaction ID associated with this payment.
       */
      transaction_id: string | null;
    }

    export interface Paynow {
      /**
       * ID of the [location](https://docs.stripe.com/api/terminal/locations) that this transaction's reader is assigned to.
       */
      location?: string;

      /**
       * ID of the [reader](https://docs.stripe.com/api/terminal/readers) this transaction was made on.
       */
      reader?: string;

      /**
       * Reference number associated with this PayNow payment
       */
      reference: string | null;
    }

    export interface Paypal {
      /**
       * Two-letter ISO code representing the buyer's country. Values are provided by PayPal directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.
       */
      country: string | null;

      /**
       * Owner's email. Values are provided by PayPal directly
       * (if supported) at the time of authorization or settlement. They cannot be set or mutated.
       */
      payer_email: string | null;

      /**
       * PayPal account PayerID. This identifier uniquely identifies the PayPal customer.
       */
      payer_id: string | null;

      /**
       * Owner's full name. Values provided by PayPal directly
       * (if supported) at the time of authorization or settlement. They cannot be set or mutated.
       */
      payer_name: string | null;

      /**
       * The level of protection offered as defined by PayPal Seller Protection for Merchants, for this transaction.
       */
      seller_protection: Paypal.SellerProtection | null;

      /**
       * The shipping address for the customer, as supplied by the merchant at the point of payment
       * execution. This shipping address will not be updated if the merchant updates the shipping
       * address on the PaymentIntent after the PaymentIntent was successfully confirmed.
       */
      shipping?: Address | null;

      /**
       * A unique ID generated by PayPal for this transaction.
       */
      transaction_id: string | null;

      /**
       * The shipping address for the customer, as supplied by the merchant at the point of payment
       * execution. This shipping address will not be updated if the merchant updates the shipping
       * address on the PaymentIntent after the PaymentIntent was successfully confirmed.
       */
      verified_address?: Address | null;

      /**
       * Owner's verified email. Values are verified or provided by PayPal directly
       * (if supported) at the time of authorization or settlement. They cannot be set or mutated.
       */
      verified_email?: string | null;

      /**
       * Owner's verified full name. Values are verified or provided by PayPal directly
       * (if supported) at the time of authorization or settlement. They cannot be set or mutated.
       */
      verified_name?: string | null;
    }

    export interface Paypay {
      /**
       * Uniquely identifies this particular PayPay account. You can use this attribute to check whether two PayPay accounts are the same.
       */
      fingerprint?: string;

      /**
       * ID of the multi-use Mandate created by, or used to make, this PayPay payment.
       */
      mandate?: string;
    }

    export interface Payto {
      /**
       * Bank-State-Branch number of the bank account.
       */
      bsb_number: string | null;

      /**
       * Last four digits of the bank account number.
       */
      last4: string | null;

      /**
       * ID of the mandate used to make this payment.
       */
      mandate?: string;

      /**
       * The PayID alias for the bank account.
       */
      pay_id: string | null;
    }

    export interface Pix {
      /**
       * Unique transaction id generated by BCB
       */
      bank_transaction_id: string | null;

      /**
       * ID of the multi use Mandate generated by the PaymentIntent or SetupIntent.
       */
      mandate?: string;
    }

    export interface Promptpay {
      /**
       * Bill reference generated by PromptPay
       */
      reference: string | null;
    }

    export interface Qris {}

    export interface RakutenPay {}

    export interface Rechnung {
      /**
       * Payment portal URL.
       */
      payment_portal_url: string | null;
    }

    export interface RevolutPay {
      funding?: RevolutPay.Funding;

      /**
       * The Revolut Pay transaction ID associated with this payment.
       */
      transaction_id: string | null;
    }

    export interface SamsungPay {
      /**
       * A unique identifier for the buyer as determined by the local payment processor.
       */
      buyer_id: string | null;

      /**
       * The Samsung Pay transaction ID associated with this payment.
       */
      transaction_id: string | null;
    }

    export interface Satispay {
      /**
       * The Satispay transaction ID associated with this payment.
       */
      transaction_id: string | null;
    }

    export interface Scalapay {
      /**
       * The Scalapay transaction ID associated with this payment.
       */
      transaction_id: string | null;
    }

    export interface SepaCreditTransfer {
      /**
       * Name of the bank associated with the bank account.
       */
      bank_name: string | null;

      /**
       * Bank Identifier Code of the bank associated with the bank account.
       */
      bic: string | null;

      /**
       * IBAN of the bank account to transfer funds to.
       */
      iban: string | null;
    }

    export interface SepaDebit {
      /**
       * Bank code of bank associated with the bank account.
       */
      bank_code: string | null;

      /**
       * Branch code of bank associated with the bank account.
       */
      branch_code: string | null;

      /**
       * Two-letter ISO code representing the country the bank account is located in.
       */
      country: string | null;

      /**
       * Estimated date to debit the customer's bank account. A date string in YYYY-MM-DD format.
       */
      expected_debit_date?: string;

      /**
       * Uniquely identifies this particular bank account. You can use this attribute to check whether two bank accounts are the same.
       */
      fingerprint: string | null;

      /**
       * Last four characters of the IBAN.
       */
      last4: string | null;

      /**
       * Find the ID of the mandate used for this payment under the [payment_method_details.sepa_debit.mandate](https://docs.stripe.com/api/charges/object#charge_object-payment_method_details-sepa_debit-mandate) property on the Charge. Use this mandate ID to [retrieve the Mandate](https://docs.stripe.com/api/mandates/retrieve).
       */
      mandate: string | null;

      /**
       * The payment reference for this transaction. Your customer's bank can use it to locate the payment.
       */
      payment_reference: string | null;
    }

    export interface Sequra {
      /**
       * The SeQura transaction ID associated with this payment.
       */
      transaction_id: string | null;
    }

    export interface Sezzle {}

    export interface Shopeepay {}

    export interface Sofort {
      /**
       * Bank code of bank associated with the bank account.
       */
      bank_code: string | null;

      /**
       * Name of the bank associated with the bank account.
       */
      bank_name: string | null;

      /**
       * Bank Identifier Code of the bank associated with the bank account.
       */
      bic: string | null;

      /**
       * Two-letter ISO code representing the country the bank account is located in.
       */
      country: string | null;

      /**
       * The ID of the SEPA Direct Debit PaymentMethod which was generated by this Charge.
       */
      generated_sepa_debit: string | PaymentMethod | null;

      /**
       * The mandate for the SEPA Direct Debit PaymentMethod which was generated by this Charge.
       */
      generated_sepa_debit_mandate: string | Mandate | null;

      /**
       * Last four characters of the IBAN.
       */
      iban_last4: string | null;

      /**
       * Preferred language of the SOFORT authorization page that the customer is redirected to. Can be one of `de`, `en`, `es`, `fr`, `it`, `nl`, or `pl`
       */
      preferred_language: Sofort.PreferredLanguage | null;

      /**
       * Owner's verified full name. Values are verified or provided by SOFORT directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.
       */
      verified_name: string | null;
    }

    export interface StripeAccount {}

    export interface StripeBalance {
      /**
       * The connected account ID whose Stripe balance to use as the source of payment
       */
      account?: string | null;
    }

    export interface Sunbit {
      /**
       * The Sunbit transaction ID associated with this payment.
       */
      transaction_id: string | null;
    }

    export interface Swish {
      /**
       * Uniquely identifies the payer's Swish account. You can use this attribute to check whether two Swish transactions were paid for by the same payer
       */
      fingerprint: string | null;

      /**
       * ID of the [location](https://docs.stripe.com/api/terminal/locations) that this transaction's reader is assigned to.
       */
      location?: string;

      /**
       * Payer bank reference number for the payment
       */
      payment_reference: string | null;

      /**
       * ID of the [reader](https://docs.stripe.com/api/terminal/readers) this transaction was made on.
       */
      reader?: string;

      /**
       * The last four digits of the Swish account phone number
       */
      verified_phone_last4: string | null;
    }

    export interface Tamara {
      /**
       * The Tamara transaction ID associated with this payment.
       */
      transaction_id: string | null;
    }

    export interface TossPay {
      /**
       * The buyer identifier provided by NICE for this Toss Pay account, when available.
       */
      buyer_id: string | null;
    }

    export interface Twint {
      /**
       * ID of the multi use Mandate generated by the PaymentIntent or SetupIntent.
       */
      mandate?: string;
    }

    export interface Upi {
      /**
       * Customer's unique Virtual Payment Address.
       */
      vpa: string | null;
    }

    export interface UsBankAccount {
      /**
       * The type of entity that holds the account. This can be either 'individual' or 'company'.
       */
      account_holder_type: UsBankAccount.AccountHolderType | null;

      /**
       * The type of the bank account. This can be either 'checking' or 'savings'.
       */
      account_type: UsBankAccount.AccountType | null;

      /**
       * Name of the bank associated with the bank account.
       */
      bank_name: string | null;

      /**
       * Estimated date to debit the customer's bank account. A date string in YYYY-MM-DD format.
       */
      expected_debit_date?: string;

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
       * The ACH payment reference for this transaction.
       */
      payment_reference: string | null;

      /**
       * NACHA ACH return code for a failed US bank account payment.
       */
      return_code?: string | null;

      /**
       * The routing number for the bank account.
       */
      routing_number: string | null;
    }

    export interface Vipps {
      /**
       * Internal card details
       */
      card: Vipps.Card | null;

      /**
       * The order reference that will be displayed to customers in the Vipps application
       */
      reference: string | null;
    }

    export interface Wechat {}

    export interface WechatPay {
      /**
       * Uniquely identifies this particular WeChat Pay account. You can use this attribute to check whether two WeChat accounts are the same.
       */
      fingerprint: string | null;

      /**
       * ID of the [location](https://docs.stripe.com/api/terminal/locations) that this transaction's reader is assigned to.
       */
      location?: string;

      /**
       * ID of the [reader](https://docs.stripe.com/api/terminal/readers) this transaction was made on.
       */
      reader?: string;

      /**
       * Transaction ID of this particular WeChat Pay transaction.
       */
      transaction_id: string | null;
    }

    export interface Zip {}

    export namespace AchDebit {
      export type AccountHolderType = 'company' | 'individual' | OtherString;
    }

    export namespace Alma {
      export interface Installments {
        /**
         * The number of installments.
         */
        count: number;
      }
    }

    export namespace AmazonPay {
      export interface Funding {
        card?: Funding.Card;

        /**
         * funding type of the underlying payment method.
         */
        type: Funding.Type | null;
      }

      export namespace Funding {
        export interface Card {
          /**
           * Card brand. Can be `American Express`, `Cartes Bancaires`, `Diners Club`, `Discover`, `Eftpos Australia`, `Girocard`, `JCB`, `MasterCard`, `UnionPay`, `Visa`, or `Unknown`.
           */
          brand: string | null;

          /**
           * The [product code](https://stripe.com/docs/card-product-codes) that identifies the specific program or product associated with a card. (For internal use only and not typically available in standard API requests.)
           */
          brand_product?: string | null;

          /**
           * Two-letter ISO code representing the country of the card. You could use this attribute to get a sense of the international breakdown of cards you've collected.
           */
          country: string | null;

          /**
           * Two-digit number representing the card's expiration month.
           */
          exp_month: number | null;

          /**
           * Four-digit number representing the card's expiration year.
           */
          exp_year: number | null;

          /**
           * Card funding type. Can be `credit`, `debit`, `prepaid`, or `unknown`.
           */
          funding: string | null;

          /**
           * The last four digits of the card.
           */
          last4: string | null;
        }

        export type Type = 'card' | OtherString;
      }
    }

    export namespace Bancontact {
      export type PreferredLanguage = 'de' | 'en' | 'fr' | 'nl' | OtherString;
    }

    export namespace Card {
      export type Brand =
        | 'amex'
        | 'cartes_bancaires'
        | 'diners'
        | 'discover'
        | 'eftpos_au'
        | 'interac'
        | 'jcb'
        | 'link'
        | 'mastercard'
        | 'unionpay'
        | 'unknown'
        | 'visa'
        | OtherString;

      export interface Checks {
        /**
         * If you provide a value for `address.line1`, the check result is one of `pass`, `fail`, `unavailable`, or `unchecked`.
         */
        address_line1_check: Checks.AddressLine1Check | null;

        /**
         * If you provide an address postal code, the check result is one of `pass`, `fail`, `unavailable`, or `unchecked`.
         */
        address_postal_code_check: Checks.AddressPostalCodeCheck | null;

        /**
         * If you provide a CVC, the check results is one of `pass`, `fail`, `unavailable`, or `unchecked`.
         */
        cvc_check: Checks.CvcCheck | null;
      }

      export type Funding =
        | 'credit'
        | 'debit'
        | 'prepaid'
        | 'unknown'
        | OtherString;

      export interface Installments {
        /**
         * Installment plan selected for the payment.
         */
        plan: Installments.Plan | null;
      }

      export type Network =
        | 'amex'
        | 'cartes_bancaires'
        | 'diners'
        | 'discover'
        | 'eftpos_au'
        | 'interac'
        | 'jcb'
        | 'link'
        | 'mastercard'
        | 'unionpay'
        | 'unknown'
        | 'visa'
        | OtherString;

      export interface NetworkToken {
        /**
         * Indicates if Stripe used a network token, either user provided or Stripe managed when processing the transaction.
         */
        used: boolean;
      }

      export type StoredCredentialUsage =
        | 'installment'
        | 'recurring'
        | 'unscheduled'
        | OtherString;

      export interface ThreeDSecure {
        /**
         * For authenticated transactions: Indicates how the issuing bank authenticated the customer.
         */
        authentication_flow: ThreeDSecure.AuthenticationFlow | null;

        /**
         * The Electronic Commerce Indicator (ECI). A protocol-level field indicating what degree of authentication was performed.
         */
        electronic_commerce_indicator: ThreeDSecure.ElectronicCommerceIndicator | null;

        /**
         * The exemption requested via 3DS and accepted by the issuer at authentication time.
         */
        exemption_indicator: ThreeDSecure.ExemptionIndicator | null;

        /**
         * Whether Stripe requested the value of `exemption_indicator` in the transaction. This will depend on the outcome of Stripe's internal risk assessment.
         */
        exemption_indicator_applied: boolean | null;

        /**
         * Indicates the outcome of 3D Secure authentication.
         */
        result: ThreeDSecure.Result | null;

        /**
         * Additional information about why 3D Secure succeeded or failed, based on the `result`.
         */
        result_reason: ThreeDSecure.ResultReason | null;

        /**
         * The version of 3D Secure that was used.
         */
        version: ThreeDSecure.Version | null;
      }

      export interface Wallet {
        apple_pay?: Wallet.ApplePay;

        /**
         * (For tokenized numbers only.) The last four digits of the device account number.
         */
        dynamic_last4?: string;

        google_pay?: Wallet.GooglePay;

        link?: Wallet.Link;

        /**
         * The type of the card wallet, one of `apple_pay`, `google_pay`, or `link`. An additional hash is included on the Wallet subhash with a name matching this value. It contains additional information specific to the card wallet type.
         */
        type: string;
      }

      export namespace Checks {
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

      export namespace Installments {
        export interface Plan {
          /**
           * For `fixed_count` installment plans, this is the number of installment payments your customer will make to their credit card.
           */
          count: number | null;

          /**
           * For `fixed_count` installment plans, this is the interval between installment payments your customer will make to their credit card. One of `month`.
           */
          interval: 'month' | null;

          /**
           * Type of installment plan, one of `fixed_count`, `revolving`, or `bonus`.
           */
          type: Plan.Type;
        }

        export namespace Plan {
          export type Type =
            | 'bonus'
            | 'fixed_count'
            | 'revolving'
            | OtherString;
        }
      }

      export namespace ThreeDSecure {
        export type AuthenticationFlow =
          | 'challenge'
          | 'frictionless'
          | OtherString;

        export type ElectronicCommerceIndicator =
          | '01'
          | '02'
          | '03'
          | '04'
          | '05'
          | '06'
          | '07'
          | OtherString;

        export type ExemptionIndicator = 'low_risk' | 'none' | OtherString;

        export type Result =
          | 'attempt_acknowledged'
          | 'authenticated'
          | 'data_share_only'
          | 'exempted'
          | 'failed'
          | 'not_supported'
          | 'processing_error'
          | OtherString;

        export type ResultReason =
          | 'abandoned'
          | 'bypassed'
          | 'canceled'
          | 'card_not_enrolled'
          | 'network_not_supported'
          | 'protocol_error'
          | 'rejected'
          | OtherString;

        export type Version =
          | '1.0.2'
          | '2.1.0'
          | '2.2.0'
          | '2.3.0'
          | '2.3.1'
          | OtherString;
      }

      export namespace Wallet {
        export interface ApplePay {
          /**
           * Type of the apple_pay transaction, one of `apple_pay` or `apple_pay_later`.
           */
          type: string;
        }

        export interface GooglePay {}

        export interface Link {
          /**
           * The [funding source group code](https://docs.stripe.com/payments/link/link-payment-methods) applied to this Link payment at confirmation time.
           */
          funding_source_group: string | null;
        }
      }
    }

    export namespace CardPresent {
      export interface Benefits {
        fr_meal_voucher?: Benefits.FrMealVoucher;

        /**
         * Issuer of the benefit card utilized on this payment
         */
        issuer: string | null;
      }

      export interface Fleet {
        /**
         * Fleet prompts and values collected for this transaction.
         */
        transaction_data: Array<Fleet.TransactionDatum>;
      }

      export interface Multicapture {
        /**
         * Indicates whether or not multiple captures are supported.
         */
        status: Multicapture.Status;
      }

      export interface Offline {
        /**
         * Time at which the payment was collected while offline
         */
        stored_at: number | null;

        /**
         * The method used to process this payment method offline. Only deferred is allowed.
         */
        type: 'deferred' | null;
      }

      export type ReadMethod =
        | 'contact_emv'
        | 'contactless_emv'
        | 'contactless_magstripe_mode'
        | 'magnetic_stripe_fallback'
        | 'magnetic_stripe_track2'
        | OtherString;

      export interface Reauthorization {
        /**
         * Indicates whether or not the reauthorization feature is supported.
         */
        status: Reauthorization.Status;
      }

      export interface Receipt {
        /**
         * The type of account being debited or credited
         */
        account_type?: Receipt.AccountType;

        /**
         * The Application Cryptogram, a unique value generated by the card to authenticate the transaction with issuers.
         */
        application_cryptogram: string | null;

        /**
         * The Application Identifier (AID) on the card used to determine which networks are eligible to process the transaction. Referenced from EMV tag 9F12, data encoded on the card's chip.
         */
        application_preferred_name: string | null;

        /**
         * Identifier for this transaction.
         */
        authorization_code: string | null;

        /**
         * EMV tag 8A. A code returned by the card issuer.
         */
        authorization_response_code: string | null;

        /**
         * A message from the card issuer to show to the cardholder, and where it must be shown.
         */
        cardholder_message?: Receipt.CardholderMessage | null;

        /**
         * Describes the method used by the cardholder to verify ownership of the card. One of the following: `approval`, `failure`, `none`, `offline_pin`, `offline_pin_and_signature`, `online_pin`, or `signature`.
         */
        cardholder_verification_method: string | null;

        /**
         * Similar to the application_preferred_name, identifying the applications (AIDs) available on the card. Referenced from EMV tag 84.
         */
        dedicated_file_name: string | null;

        /**
         * A 5-byte string that records the checks and validations that occur between the card and the terminal. These checks determine how the terminal processes the transaction and what risk tolerance is acceptable. Referenced from EMV Tag 95.
         */
        terminal_verification_results: string | null;

        /**
         * An indication of which steps were completed during the card read process. Referenced from EMV Tag 9B.
         */
        transaction_status_information: string | null;
      }

      export interface Wallet {
        /**
         * The type of mobile wallet, one of `apple_pay`, `google_pay`, `samsung_pay`, or `unknown`.
         */
        type: Wallet.Type;
      }

      export namespace Benefits {
        export interface FrMealVoucher {
          /**
           * The 14-digit SIRET of the meal voucher acceptor used for this charge.
           */
          siret: string;
        }
      }

      export namespace Fleet {
        export interface TransactionDatum {
          /**
           * The prompt that the Terminal SDK displays to collect this Fleet value.
           */
          prompt: TransactionDatum.Prompt;

          /**
           * Whether the collected value is printed on the receipt.
           */
          receipt_behavior: TransactionDatum.ReceiptBehavior;

          /**
           * The value collected for this Fleet prompt.
           */
          value: string;
        }

        export namespace TransactionDatum {
          export type Prompt =
            | 'additional_fleet_data_1'
            | 'additional_fleet_data_2'
            | 'driver_id'
            | 'employee_number'
            | 'entered_data_alphanumeric'
            | 'entered_data_numeric'
            | 'generic_id'
            | 'invoice_number'
            | 'odometer'
            | 'postal_code'
            | 'reefer_hours'
            | 'replacement_car'
            | 'trailer_number'
            | 'trip_number'
            | 'unit_number'
            | 'vehicle_id'
            | 'vehicle_tag'
            | 'work_order';

          export type ReceiptBehavior = 'omit' | 'print';
        }
      }

      export namespace Multicapture {
        export type Status = 'available' | 'unavailable';
      }

      export namespace Reauthorization {
        export type Status = 'available' | 'unavailable' | OtherString;
      }

      export namespace Receipt {
        export type AccountType =
          | 'checking'
          | 'credit'
          | 'prepaid'
          | 'unknown'
          | OtherString;

        export interface CardholderMessage {
          /**
           * Where the message must be printed or displayed. An empty list means the message must not be shown.
           */
          destinations: Array<CardholderMessage.Destination>;

          /**
           * The message from the card issuer, such as the remaining balance.
           */
          value: string;
        }

        export namespace CardholderMessage {
          export type Destination =
            | 'cardholder_receipt'
            | 'merchant_receipt'
            | 'point_of_sale'
            | OtherString;
        }
      }

      export namespace Wallet {
        export type Type =
          | 'apple_pay'
          | 'google_pay'
          | 'samsung_pay'
          | 'unknown'
          | OtherString;
      }
    }

    export namespace Crypto {
      export type Network =
        | 'base'
        | 'ethereum'
        | 'polygon'
        | 'solana'
        | 'sui'
        | 'tempo'
        | 'tron'
        | OtherString;

      export type TokenCurrency =
        | 'ousd'
        | 'phantom_cash'
        | 'usdc'
        | 'usdg'
        | 'usdp'
        | 'usdsui'
        | 'usdt'
        | OtherString;
    }

    export namespace Eps {
      export type Bank =
        | 'arzte_und_apotheker_bank'
        | 'austrian_anadi_bank_ag'
        | 'bank_austria'
        | 'bankhaus_carl_spangler'
        | 'bankhaus_schelhammer_und_schattera_ag'
        | 'bawag_psk_ag'
        | 'bks_bank_ag'
        | 'brull_kallmus_bank_ag'
        | 'btv_vier_lander_bank'
        | 'capital_bank_grawe_gruppe_ag'
        | 'deutsche_bank_ag'
        | 'dolomitenbank'
        | 'easybank_ag'
        | 'erste_bank_und_sparkassen'
        | 'hypo_alpeadriabank_international_ag'
        | 'hypo_bank_burgenland_aktiengesellschaft'
        | 'hypo_noe_lb_fur_niederosterreich_u_wien'
        | 'hypo_oberosterreich_salzburg_steiermark'
        | 'hypo_tirol_bank_ag'
        | 'hypo_vorarlberg_bank_ag'
        | 'marchfelder_bank'
        | 'oberbank_ag'
        | 'raiffeisen_bankengruppe_osterreich'
        | 'schoellerbank_ag'
        | 'sparda_bank_wien'
        | 'volksbank_gruppe'
        | 'volkskreditbank_ag'
        | 'vr_bank_braunau'
        | OtherString;
    }

    export namespace Fpx {
      export type AccountHolderType = 'company' | 'individual' | OtherString;

      export type Bank =
        | 'affin_bank'
        | 'agrobank'
        | 'alliance_bank'
        | 'ambank'
        | 'bank_islam'
        | 'bank_muamalat'
        | 'bank_of_china'
        | 'bank_rakyat'
        | 'bnp_paribas'
        | 'bsn'
        | 'cimb'
        | 'citibank'
        | 'deutsche_bank'
        | 'hong_leong_bank'
        | 'hsbc'
        | 'kfh'
        | 'maybank2e'
        | 'maybank2u'
        | 'mbsb_bank'
        | 'ocbc'
        | 'pb_enterprise'
        | 'public_bank'
        | 'rhb'
        | 'standard_chartered'
        | 'uob'
        | OtherString;
    }

    export namespace GiftCard {
      export interface Balance {
        /**
         * The balance amount in the smallest currency unit.
         */
        amount: number | null;

        /**
         * The currency of the balance.
         */
        currency: string | null;
      }

      export type Brand = 'fiserv_valuelink' | 'givex' | 'svs' | OtherString;
    }

    export namespace IdBankTransfer {
      export type Bank =
        | 'bca'
        | 'bni'
        | 'bri'
        | 'cimb'
        | 'mandiri'
        | 'permata'
        | OtherString;
    }

    export namespace Ideal {
      export type Bank =
        | 'abn_amro'
        | 'adyen'
        | 'asn_bank'
        | 'bunq'
        | 'buut'
        | 'finom'
        | 'handelsbanken'
        | 'ing'
        | 'knab'
        | 'mollie'
        | 'moneyou'
        | 'n26'
        | 'nn'
        | 'rabobank'
        | 'regiobank'
        | 'revolut'
        | 'sns_bank'
        | 'triodos_bank'
        | 'van_lanschot'
        | 'yoursafe'
        | OtherString;

      export type Bic =
        | 'ABNANL2A'
        | 'ADYBNL2A'
        | 'ASNBNL21'
        | 'BITSNL2A'
        | 'BUNQNL2A'
        | 'BUUTNL2A'
        | 'FNOMNL22'
        | 'FVLBNL22'
        | 'HANDNL2A'
        | 'INGBNL2A'
        | 'KNABNL2H'
        | 'MLLENL2A'
        | 'MOYONL21'
        | 'NNBANL2G'
        | 'NTSBDEB1'
        | 'RABONL2U'
        | 'RBRBNL21'
        | 'REVOIE23'
        | 'REVOLT21'
        | 'SNSBNL2A'
        | 'TRIONL2U'
        | OtherString;
    }

    export namespace InteracPresent {
      export type ReadMethod =
        | 'contact_emv'
        | 'contactless_emv'
        | 'contactless_magstripe_mode'
        | 'magnetic_stripe_fallback'
        | 'magnetic_stripe_track2'
        | OtherString;

      export interface Receipt {
        /**
         * The type of account being debited or credited
         */
        account_type?: Receipt.AccountType;

        /**
         * The Application Cryptogram, a unique value generated by the card to authenticate the transaction with issuers.
         */
        application_cryptogram: string | null;

        /**
         * The Application Identifier (AID) on the card used to determine which networks are eligible to process the transaction. Referenced from EMV tag 9F12, data encoded on the card's chip.
         */
        application_preferred_name: string | null;

        /**
         * Identifier for this transaction.
         */
        authorization_code: string | null;

        /**
         * EMV tag 8A. A code returned by the card issuer.
         */
        authorization_response_code: string | null;

        /**
         * Describes the method used by the cardholder to verify ownership of the card. One of the following: `approval`, `failure`, `none`, `offline_pin`, `offline_pin_and_signature`, `online_pin`, or `signature`.
         */
        cardholder_verification_method: string | null;

        /**
         * Similar to the application_preferred_name, identifying the applications (AIDs) available on the card. Referenced from EMV tag 84.
         */
        dedicated_file_name: string | null;

        /**
         * A 5-byte string that records the checks and validations that occur between the card and the terminal. These checks determine how the terminal processes the transaction and what risk tolerance is acceptable. Referenced from EMV Tag 95.
         */
        terminal_verification_results: string | null;

        /**
         * An indication of which steps were completed during the card read process. Referenced from EMV Tag 9B.
         */
        transaction_status_information: string | null;
      }

      export namespace Receipt {
        export type AccountType =
          | 'checking'
          | 'savings'
          | 'unknown'
          | OtherString;
      }
    }

    export namespace Klarna {
      export interface PayerDetails {
        /**
         * The payer's address
         */
        address: PayerDetails.Address | null;
      }

      export namespace PayerDetails {
        export interface Address {
          /**
           * The payer address country
           */
          country: string | null;
        }
      }
    }

    export namespace Konbini {
      export interface Store {
        /**
         * The name of the convenience store chain where the payment was completed.
         */
        chain: Store.Chain | null;
      }

      export namespace Store {
        export type Chain =
          | 'familymart'
          | 'lawson'
          | 'ministop'
          | 'seicomart'
          | OtherString;
      }
    }

    export namespace KrCard {
      export type Brand =
        | 'bc'
        | 'citi'
        | 'hana'
        | 'hyundai'
        | 'jeju'
        | 'jeonbuk'
        | 'kakaobank'
        | 'kbank'
        | 'kdbbank'
        | 'kookmin'
        | 'kwangju'
        | 'lotte'
        | 'mg'
        | 'nh'
        | 'post'
        | 'samsung'
        | 'savingsbank'
        | 'shinhan'
        | 'shinhyup'
        | 'suhyup'
        | 'tossbank'
        | 'woori'
        | OtherString;
    }

    export namespace Link {
      export interface FundingSource {
        card?: FundingSource.Card;

        /**
         * The type of the underlying funding source.
         */
        type: FundingSource.Type | null;
      }

      export namespace FundingSource {
        export interface Card {
          /**
           * The authorization code of the payment.
           */
          authorization_code: string | null;

          /**
           * Card brand. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `jcb`, `link`, `mastercard`, `unionpay`, `visa` or `unknown`.
           */
          brand: Card.Brand | null;

          /**
           * Check results by Card networks on Card address and CVC at time of payment.
           */
          checks: Card.Checks | null;

          /**
           * Two-letter ISO code representing the country of the card. You could use this attribute to get a sense of the international breakdown of cards you've collected.
           */
          country: string | null;

          /**
           * A high-level description of the type of cards issued in this range.
           */
          description?: string | null;

          /**
           * Two-digit number representing the card's expiration month.
           */
          exp_month: number | null;

          /**
           * Four-digit number representing the card's expiration year.
           */
          exp_year: number | null;

          /**
           * Uniquely identifies this particular card number. You can use this attribute to check whether two customers who've signed up with you are using the same card number, for example. For payment methods that tokenize card information (Apple Pay, Google Pay), the tokenized number might be provided instead of the underlying card number.
           *
           * *As of May 1, 2021, card fingerprint in India for Connect changed to allow two fingerprints for the same card---one for India and one for the rest of the world.*
           */
          fingerprint?: string | null;

          /**
           * Card funding type. Can be `credit`, `debit`, `prepaid`, or `unknown`.
           */
          funding: Card.Funding | null;

          /**
           * Issuer identification number of the card.
           */
          iin?: string | null;

          /**
           * The name of the card's issuing bank.
           */
          issuer?: string | null;

          /**
           * The last four digits of the card.
           */
          last4: string | null;

          /**
           * Identifies which network this charge was processed on. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `interac`, `jcb`, `link`, `mastercard`, `unionpay`, `visa`, or `unknown`.
           */
          network: Card.Network | null;

          /**
           * Advice code from the card network for the failed payment.
           */
          network_advice_code: string | null;

          /**
           * Decline code from the card network for the failed payment.
           */
          network_decline_code: string | null;

          /**
           * If this card has network token credentials, this contains the details of the network token credentials.
           */
          network_token?: Card.NetworkToken | null;

          /**
           * This is used by the financial networks to identify a transaction. Visa calls this the Transaction ID, Mastercard calls this the Trace ID, and American Express calls this the Acquirer Reference Data. This value will be present if it is returned by the financial network in the authorization response, and null otherwise.
           */
          network_transaction_id: string | null;

          /**
           * Populated if this transaction used 3D Secure authentication.
           */
          three_d_secure: Card.ThreeDSecure | null;
        }

        export type Type = 'card' | OtherString;

        export namespace Card {
          export type Brand =
            | 'amex'
            | 'cartes_bancaires'
            | 'diners'
            | 'discover'
            | 'eftpos_au'
            | 'interac'
            | 'jcb'
            | 'link'
            | 'mastercard'
            | 'unionpay'
            | 'unknown'
            | 'visa'
            | OtherString;

          export interface Checks {
            /**
             * If you provide a value for `address.line1`, the check result is one of `pass`, `fail`, `unavailable`, or `unchecked`.
             */
            address_line1_check: Checks.AddressLine1Check | null;

            /**
             * If you provide an address postal code, the check result is one of `pass`, `fail`, `unavailable`, or `unchecked`.
             */
            address_postal_code_check: Checks.AddressPostalCodeCheck | null;

            /**
             * If you provide a CVC, the check results is one of `pass`, `fail`, `unavailable`, or `unchecked`.
             */
            cvc_check: Checks.CvcCheck | null;
          }

          export type Funding =
            | 'credit'
            | 'debit'
            | 'prepaid'
            | 'unknown'
            | OtherString;

          export type Network =
            | 'amex'
            | 'cartes_bancaires'
            | 'diners'
            | 'discover'
            | 'eftpos_au'
            | 'interac'
            | 'jcb'
            | 'link'
            | 'mastercard'
            | 'unionpay'
            | 'unknown'
            | 'visa'
            | OtherString;

          export interface NetworkToken {
            /**
             * Indicates if Stripe used a network token, either user provided or Stripe managed when processing the transaction.
             */
            used: boolean;
          }

          export interface ThreeDSecure {
            /**
             * For authenticated transactions: Indicates how the issuing bank authenticated the customer.
             */
            authentication_flow: ThreeDSecure.AuthenticationFlow | null;

            /**
             * The Electronic Commerce Indicator (ECI). A protocol-level field indicating what degree of authentication was performed.
             */
            electronic_commerce_indicator: ThreeDSecure.ElectronicCommerceIndicator | null;

            /**
             * The exemption requested via 3DS and accepted by the issuer at authentication time.
             */
            exemption_indicator: ThreeDSecure.ExemptionIndicator | null;

            /**
             * Whether Stripe requested the value of `exemption_indicator` in the transaction. This will depend on the outcome of Stripe's internal risk assessment.
             */
            exemption_indicator_applied: boolean | null;

            /**
             * Indicates the outcome of 3D Secure authentication.
             */
            result: ThreeDSecure.Result | null;

            /**
             * Additional information about why 3D Secure succeeded or failed, based on the `result`.
             */
            result_reason: ThreeDSecure.ResultReason | null;

            /**
             * The version of 3D Secure that was used.
             */
            version: ThreeDSecure.Version | null;
          }

          export namespace Checks {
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

          export namespace ThreeDSecure {
            export type AuthenticationFlow =
              | 'challenge'
              | 'frictionless'
              | OtherString;

            export type ElectronicCommerceIndicator =
              | '01'
              | '02'
              | '03'
              | '04'
              | '05'
              | '06'
              | '07'
              | OtherString;

            export type ExemptionIndicator = 'low_risk' | 'none' | OtherString;

            export type Result =
              | 'attempt_acknowledged'
              | 'authenticated'
              | 'data_share_only'
              | 'exempted'
              | 'failed'
              | 'not_supported'
              | 'processing_error'
              | OtherString;

            export type ResultReason =
              | 'abandoned'
              | 'bypassed'
              | 'canceled'
              | 'card_not_enrolled'
              | 'network_not_supported'
              | 'protocol_error'
              | 'rejected'
              | OtherString;

            export type Version =
              | '1.0.2'
              | '2.1.0'
              | '2.2.0'
              | '2.3.0'
              | '2.3.1'
              | OtherString;
          }
        }
      }
    }

    export namespace Mobilepay {
      export interface Card {
        /**
         * Brand of the card used in the transaction
         */
        brand: string | null;

        /**
         * Two-letter ISO code representing the country of the card
         */
        country: string | null;

        /**
         * Two digit number representing the card's expiration month
         */
        exp_month: number | null;

        /**
         * Two digit number representing the card's expiration year
         */
        exp_year: number | null;

        /**
         * The last 4 digits of the card
         */
        last4: string | null;
      }
    }

    export namespace P24 {
      export type Bank =
        | 'alior_bank'
        | 'bank_millennium'
        | 'bank_nowy_bfg_sa'
        | 'bank_pekao_sa'
        | 'banki_spbdzielcze'
        | 'blik'
        | 'bnp_paribas'
        | 'boz'
        | 'citi_handlowy'
        | 'credit_agricole'
        | 'envelobank'
        | 'etransfer_pocztowy24'
        | 'getin_bank'
        | 'ideabank'
        | 'ing'
        | 'inteligo'
        | 'mbank_mtransfer'
        | 'nest_przelew'
        | 'noble_pay'
        | 'pbac_z_ipko'
        | 'plus_bank'
        | 'santander_przelew24'
        | 'tmobile_usbugi_bankowe'
        | 'toyota_bank'
        | 'velobank'
        | 'volkswagen_bank'
        | OtherString;
    }

    export namespace Paypal {
      export interface SellerProtection {
        /**
         * An array of conditions that are covered for the transaction, if applicable.
         */
        dispute_categories: Array<SellerProtection.DisputeCategory> | null;

        /**
         * Indicates whether the transaction is eligible for PayPal's seller protection.
         */
        status: SellerProtection.Status;
      }

      export namespace SellerProtection {
        export type DisputeCategory =
          | 'fraudulent'
          | 'product_not_received'
          | OtherString;

        export type Status =
          | 'eligible'
          | 'not_eligible'
          | 'partially_eligible'
          | OtherString;
      }
    }

    export namespace RevolutPay {
      export interface Funding {
        card?: Funding.Card;

        /**
         * Funding type of the underlying payment method.
         */
        type: Funding.Type | null;
      }

      export namespace Funding {
        export interface Card {
          /**
           * Card brand. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `jcb`, `link`, `mastercard`, `unionpay`, `visa` or `unknown`.
           */
          brand: string | null;

          /**
           * The [product code](https://stripe.com/docs/card-product-codes) that identifies the specific program or product associated with a card. (For internal use only and not typically available in standard API requests.)
           */
          brand_product?: string | null;

          /**
           * Two-letter ISO code representing the country of the card. You could use this attribute to get a sense of the international breakdown of cards you've collected.
           */
          country: string | null;

          /**
           * Two-digit number representing the card's expiration month.
           */
          exp_month: number | null;

          /**
           * Four-digit number representing the card's expiration year.
           */
          exp_year: number | null;

          /**
           * Card funding type. Can be `credit`, `debit`, `prepaid`, or `unknown`.
           */
          funding: string | null;

          /**
           * The last four digits of the card.
           */
          last4: string | null;
        }

        export type Type = 'card' | OtherString;
      }
    }

    export namespace Sofort {
      export type PreferredLanguage =
        | 'de'
        | 'en'
        | 'es'
        | 'fr'
        | 'it'
        | 'nl'
        | 'pl'
        | OtherString;
    }

    export namespace UsBankAccount {
      export type AccountHolderType = 'company' | 'individual' | OtherString;

      export type AccountType = 'checking' | 'savings' | OtherString;
    }

    export namespace Vipps {
      export interface Card {
        /**
         * Brand of the card used in the transaction
         */
        brand: string | null;

        /**
         * Two-letter ISO code representing the country of the card
         */
        country: string | null;

        /**
         * Two digit number representing the card's expiration month
         */
        exp_month: number | null;

        /**
         * Two digit number representing the card's expiration year
         */
        exp_year: number | null;

        /**
         * The last 4 digits of the card
         */
        last4: string | null;
      }
    }
  }

  export namespace ProcessorDetails {
    export interface Custom {
      /**
       * An opaque string for manual reconciliation of this payment, for example a check number or a payment processor ID.
       */
      payment_reference: string | null;
    }

    export interface FiservValuelink {
      /**
       * An opaque string for manual reconciliation of this payment, for example a check number or a payment processor ID.
       */
      payment_reference: string;
    }

    export interface Givex {
      /**
       * An opaque string for manual reconciliation of this payment, for example a check number or a payment processor ID.
       */
      payment_reference: string;
    }

    export interface Stripe {
      /**
       * Stripe balance transactions associated with this attempt, in no guaranteed order. References can appear at submission or after success. On a PaymentRecord, these references follow the latest attempt.
       */
      derived_balance_transactions?: Array<string> | null;

      /**
       * Stripe transfers associated with this attempt, in no guaranteed order. On a PaymentRecord, these references follow the latest attempt.
       */
      derived_transfers?: Array<string> | null;
    }

    export interface Svs {
      /**
       * An opaque string for manual reconciliation of this payment, for example a check number or a payment processor ID.
       */
      payment_reference: string;
    }

    export type Type =
      | 'custom'
      | 'fiserv_valuelink'
      | 'givex'
      | 'stripe'
      | 'svs'
      | OtherString;
  }
}
export interface PaymentRecordRetrieveParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface PaymentRecordListParams extends PaginationParams {
  /**
   * Only return Payment Records that were created after this unix timestamp.
   */
  created_after?: number;

  /**
   * Only return Payment Records that were created before this unix timestamp.
   */
  created_before?: number;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface PaymentRecordReportDisputeParams {
  /**
   * The amount that has been lost to the customer due to disputes on this payment.
   */
  amount: PaymentRecordReportDisputeParams.Amount;

  /**
   * Processor information for this payment.
   */
  processor_details: PaymentRecordReportDisputeParams.ProcessorDetails;

  /**
   * Information about the dispute closing.
   */
  closed?: PaymentRecordReportDisputeParams.Closed;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Information about the dispute funding event.
   */
  funded?: PaymentRecordReportDisputeParams.Funded;

  /**
   * When the reported payment was initiated. Measured in seconds since the Unix epoch.
   */
  initiated_at?: number;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: Emptyable<MetadataParam>;

  /**
   * The reason the payment was disputed.
   */
  reason?: PaymentRecordReportDisputeParams.Reason;
}
export namespace PaymentRecordReportDisputeParams {
  export interface Amount {
    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    currency: string;

    /**
     * A positive integer representing the amount in the currency's [minor unit](https://docs.stripe.com/currencies#zero-decimal). For example, `100` can represent 1 USD or 100 JPY.
     */
    value: number;
  }

  export interface ProcessorDetails {
    /**
     * Information about the custom processor used to make this payment.
     */
    custom?: ProcessorDetails.Custom;

    /**
     * The type of the processor details. An additional hash is included on processor_details with a name matching this value. It contains additional information specific to the processor.
     */
    type: 'custom';
  }

  export interface Closed {
    /**
     * When the dispute was closed. Measured in seconds since the Unix epoch.
     */
    closed_at: number;
  }

  export interface Funded {
    /**
     * The amount that has been lost to the customer due to disputes on this payment.
     */
    amount: Funded.Amount;

    /**
     * When the dispute funding event occurred. Measured in seconds since the Unix epoch.
     */
    funded_at: number;

    /**
     * The type of dispute funding event.
     */
    type: 'withdrawn';
  }

  export type Reason =
    | 'bank_cannot_process'
    | 'check_returned'
    | 'credit_not_processed'
    | 'customer_initiated'
    | 'debit_not_authorized'
    | 'duplicate'
    | 'fraudulent'
    | 'general'
    | 'incorrect_account_details'
    | 'insufficient_funds'
    | 'noncompliant'
    | 'product_not_received'
    | 'product_unacceptable'
    | 'subscription_canceled'
    | 'unrecognized'
    | OtherString;

  export namespace Funded {
    export interface Amount {
      /**
       * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
       */
      currency: string;

      /**
       * A positive integer representing the amount in the currency's [minor unit](https://docs.stripe.com/currencies#zero-decimal). For example, `100` can represent 1 USD or 100 JPY.
       */
      value: number;
    }
  }

  export namespace ProcessorDetails {
    export interface Custom {
      /**
       * A reference to the external dispute. This field must be unique across all disputes.
       */
      dispute_reference: string;
    }
  }
}
export interface PaymentRecordReportPaymentParams {
  /**
   * The amount you initially requested for this payment.
   */
  amount_requested: PaymentRecordReportPaymentParams.AmountRequested;

  /**
   * When the reported payment was initiated. Measured in seconds since the Unix epoch.
   */
  initiated_at: number;

  /**
   * Information about the Payment Method debited for this payment.
   */
  payment_method_details: PaymentRecordReportPaymentParams.PaymentMethodDetails;

  /**
   * Information about the payment attempt cancelation.
   */
  canceled?: PaymentRecordReportPaymentParams.Canceled;

  /**
   * Customer information for this payment.
   */
  customer_details?: PaymentRecordReportPaymentParams.CustomerDetails;

  /**
   * Indicates whether the customer was present in your checkout flow during this payment.
   */
  customer_presence?: PaymentRecordReportPaymentParams.CustomerPresence;

  /**
   * An arbitrary string attached to the object. Often useful for displaying to users.
   */
  description?: string;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Information about the payment attempt failure.
   */
  failed?: PaymentRecordReportPaymentParams.Failed;

  /**
   * Information about the payment attempt guarantee.
   */
  guaranteed?: PaymentRecordReportPaymentParams.Guaranteed;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: Emptyable<MetadataParam>;

  /**
   * The outcome of the reported payment.
   */
  outcome?: PaymentRecordReportPaymentParams.Outcome;

  /**
   * Processor information for this payment.
   */
  processor_details?: PaymentRecordReportPaymentParams.ProcessorDetails;

  /**
   * Shipping information for this payment.
   */
  shipping_details?: PaymentRecordReportPaymentParams.ShippingDetails;
}
export namespace PaymentRecordReportPaymentParams {
  export interface AmountRequested {
    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    currency: string;

    /**
     * A positive integer representing the amount in the currency's [minor unit](https://docs.stripe.com/currencies#zero-decimal). For example, `100` can represent 1 USD or 100 JPY.
     */
    value: number;
  }

  export interface PaymentMethodDetails {
    /**
     * The billing details associated with the method of payment.
     */
    billing_details?: PaymentMethodDetails.BillingDetails;

    /**
     * Information about the card payment method used to make this payment.
     */
    card?: PaymentMethodDetails.Card;

    /**
     * Information about the custom (user-defined) payment method used to make this payment.
     */
    custom?: PaymentMethodDetails.Custom;

    /**
     * ID of the Stripe Payment Method used to make this payment.
     */
    payment_method?: string;

    /**
     * The type of the payment method details. An additional hash is included on the payment_method_details with a name matching this value. It contains additional information specific to the type.
     */
    type?: PaymentMethodDetails.Type;

    /**
     * Details about the US bank account payment method.
     */
    us_bank_account?: PaymentMethodDetails.UsBankAccount;
  }

  export interface Canceled {
    /**
     * When the reported payment was canceled. Measured in seconds since the Unix epoch.
     */
    canceled_at?: number;

    /**
     * Payment evaluations associated with this reported payment.
     */
    payment_evaluations?: Array<string>;

    /**
     * The reason the payment attempt was canceled.
     */
    reason?: Canceled.Reason;
  }

  export interface CustomerDetails {
    /**
     * The customer who made the payment.
     */
    customer?: string;

    /**
     * The customer's email address.
     */
    email?: string;

    /**
     * The customer's name.
     */
    name?: string;

    /**
     * The customer's phone number.
     */
    phone?: string;
  }

  export type CustomerPresence = 'off_session' | 'on_session' | OtherString;

  export interface Failed {
    /**
     * When the reported payment failed. Measured in seconds since the Unix epoch.
     */
    failed_at?: number;

    /**
     * The failure code for this payment attempt. Must be one of `payment_method_customer_decline`, `payment_method_provider_unknown_outcome`, `authentication_failure`, `expired_payment_method`, `incorrect_cvc`, `incorrect_number`, `incorrect_postal_code`, `insufficient_funds`, `processing_error`, or `payment_method_restricted`.
     */
    failure_code?: Failed.FailureCode;

    /**
     * Payment evaluations associated with this reported payment.
     */
    payment_evaluations?: Array<string>;

    /**
     * Processor information for this payment.
     */
    processor_details?: Failed.ProcessorDetails;
  }

  export interface Guaranteed {
    /**
     * When the reported payment was guaranteed. Measured in seconds since the Unix epoch.
     */
    guaranteed_at?: number;

    /**
     * Payment evaluations associated with this reported payment.
     */
    payment_evaluations?: Array<string>;

    /**
     * Processor information for this payment.
     */
    processor_details?: Guaranteed.ProcessorDetails;
  }

  export type Outcome = 'canceled' | 'failed' | 'guaranteed' | OtherString;

  export interface ProcessorDetails {
    /**
     * Information about the custom processor used to make this payment.
     */
    custom?: ProcessorDetails.Custom;

    /**
     * The type of the processor details. An additional hash is included on processor_details with a name matching this value. It contains additional information specific to the processor.
     */
    type: 'custom';
  }

  export interface ShippingDetails {
    /**
     * The physical shipping address.
     */
    address?: AddressParam;

    /**
     * The shipping recipient's name.
     */
    name?: string;

    /**
     * The shipping recipient's phone number.
     */
    phone?: string;
  }

  export namespace Canceled {
    export type Reason =
      | 'blocked_for_fraud'
      | 'merchant_canceled'
      | 'rerouted'
      | OtherString;
  }

  export namespace Failed {
    export type FailureCode =
      | 'authentication_failure'
      | 'expired_payment_method'
      | 'incorrect_cvc'
      | 'incorrect_number'
      | 'incorrect_postal_code'
      | 'insufficient_funds'
      | 'payment_method_customer_decline'
      | 'payment_method_provider_unknown_outcome'
      | 'payment_method_restricted'
      | 'processing_error'
      | OtherString;

    export interface ProcessorDetails {
      /**
       * Information about the custom processor used to make this payment.
       */
      custom?: ProcessorDetails.Custom;

      /**
       * The type of the processor details. An additional hash is included on processor_details with a name matching this value. It contains additional information specific to the processor.
       */
      type: 'custom';
    }

    export namespace ProcessorDetails {
      export interface Custom {
        /**
         * An opaque string for manual reconciliation of this payment, for example a check number or a payment processor ID.
         */
        payment_reference: string;
      }
    }
  }

  export namespace Guaranteed {
    export interface ProcessorDetails {
      /**
       * Information about the custom processor used to make this payment.
       */
      custom?: ProcessorDetails.Custom;

      /**
       * The type of the processor details. An additional hash is included on processor_details with a name matching this value. It contains additional information specific to the processor.
       */
      type: 'custom';
    }

    export namespace ProcessorDetails {
      export interface Custom {
        /**
         * An opaque string for manual reconciliation of this payment, for example a check number or a payment processor ID.
         */
        payment_reference: string;
      }
    }
  }

  export namespace PaymentMethodDetails {
    export interface BillingDetails {
      /**
       * The billing address associated with the method of payment.
       */
      address?: AddressParam;

      /**
       * The billing email associated with the method of payment.
       */
      email?: string;

      /**
       * The billing name associated with the method of payment.
       */
      name?: string;

      /**
       * The billing phone number associated with the method of payment.
       */
      phone?: string;
    }

    export interface Card {
      /**
       * Verification checks performed on the card.
       */
      checks?: Card.Checks;

      /**
       * The merchant category code (MCC) for this payment attempt, as a four-digit string. For example, `5812`.
       */
      mcc?: string;

      /**
       * Identifies which network this charge was processed on. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `interac`, `jcb`, `link`, `mastercard`, `unionpay`, `visa`, or `unknown`.
       */
      network?: Card.Network;

      /**
       * Advice code from the card network for the failed payment.
       */
      network_advice_code?: string;

      /**
       * Decline code from the card network for the failed payment.
       */
      network_decline_code?: string;

      /**
       * Populated if this transaction used 3D Secure authentication.
       */
      three_d_secure?: Card.ThreeDSecure;
    }

    export interface Custom {
      /**
       * Display name for the custom (user-defined) payment method type used to make this payment.
       */
      display_name?: string;

      /**
       * The custom payment method type associated with this payment.
       */
      type?: string;
    }

    export type Type = 'card' | 'custom' | 'us_bank_account' | OtherString;

    export interface UsBankAccount {
      /**
       * NACHA ACH return code for a failed US bank account payment.
       */
      return_code?: string;
    }

    export namespace Card {
      export interface Checks {
        /**
         * The result of the check on the cardholder's address line 1.
         */
        address_line1_check?: Checks.AddressLine1Check;

        /**
         * The result of the check on the cardholder's postal code.
         */
        address_postal_code_check?: Checks.AddressPostalCodeCheck;

        /**
         * The result of the check on the card's CVC.
         */
        cvc_check?: Checks.CvcCheck;
      }

      export type Network =
        | 'amex'
        | 'cartes_bancaires'
        | 'diners'
        | 'discover'
        | 'eftpos_au'
        | 'interac'
        | 'jcb'
        | 'link'
        | 'mastercard'
        | 'unionpay'
        | 'unknown'
        | 'visa'
        | OtherString;

      export interface ThreeDSecure {
        /**
         * For authenticated transactions: Indicates how the issuing bank authenticated the customer.
         */
        authentication_flow?: ThreeDSecure.AuthenticationFlow;

        /**
         * The Electronic Commerce Indicator (ECI). A protocol-level field indicating what degree of authentication was performed.
         */
        electronic_commerce_indicator?: ThreeDSecure.ElectronicCommerceIndicator;

        /**
         * The exemption requested via 3DS and accepted by the issuer at authentication time.
         */
        exemption_indicator?: ThreeDSecure.ExemptionIndicator;

        /**
         * Indicates the outcome of 3D Secure authentication.
         */
        result: ThreeDSecure.Result;

        /**
         * Additional information about why 3D Secure succeeded or failed, based on the `result`.
         */
        result_reason?: ThreeDSecure.ResultReason;

        /**
         * The version of 3D Secure that was used.
         */
        version: ThreeDSecure.Version;
      }

      export namespace Checks {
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

      export namespace ThreeDSecure {
        export type AuthenticationFlow =
          | 'challenge'
          | 'frictionless'
          | OtherString;

        export type ElectronicCommerceIndicator =
          | '01'
          | '02'
          | '05'
          | '06'
          | '07'
          | OtherString;

        export type ExemptionIndicator = 'low_risk' | 'none' | OtherString;

        export type Result =
          | 'attempt_acknowledged'
          | 'authenticated'
          | 'exempted'
          | 'failed'
          | 'not_supported'
          | 'processing_error'
          | OtherString;

        export type ResultReason =
          | 'abandoned'
          | 'canceled'
          | 'card_not_enrolled'
          | 'network_not_supported'
          | 'protocol_error'
          | 'rejected'
          | OtherString;

        export type Version =
          | '1.0.2'
          | '2.1.0'
          | '2.2.0'
          | '2.3.0'
          | '2.3.1'
          | OtherString;
      }
    }
  }

  export namespace ProcessorDetails {
    export interface Custom {
      /**
       * An opaque string for manual reconciliation of this payment, for example a check number or a payment processor ID.
       */
      payment_reference: string;
    }
  }
}
export interface PaymentRecordReportPaymentAttemptParams {
  /**
   * When the reported payment was initiated. Measured in seconds since the Unix epoch.
   */
  initiated_at: number;

  /**
   * Information about the payment attempt cancelation.
   */
  canceled?: PaymentRecordReportPaymentAttemptParams.Canceled;

  /**
   * Indicates whether the customer was present in your checkout flow during this payment.
   */
  customer_presence?: PaymentRecordReportPaymentAttemptParams.CustomerPresence;

  /**
   * An arbitrary string attached to the object. Often useful for displaying to users.
   */
  description?: string;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Information about the payment attempt failure.
   */
  failed?: PaymentRecordReportPaymentAttemptParams.Failed;

  /**
   * Information about the payment attempt guarantee.
   */
  guaranteed?: PaymentRecordReportPaymentAttemptParams.Guaranteed;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: Emptyable<MetadataParam>;

  /**
   * The outcome of the reported payment.
   */
  outcome?: PaymentRecordReportPaymentAttemptParams.Outcome;

  /**
   * Information about the Payment Method debited for this payment.
   */
  payment_method_details?: PaymentRecordReportPaymentAttemptParams.PaymentMethodDetails;

  /**
   * Shipping information for this payment.
   */
  shipping_details?: PaymentRecordReportPaymentAttemptParams.ShippingDetails;
}
export namespace PaymentRecordReportPaymentAttemptParams {
  export interface Canceled {
    /**
     * When the reported payment was canceled. Measured in seconds since the Unix epoch.
     */
    canceled_at?: number;

    /**
     * Payment evaluations associated with this reported payment.
     */
    payment_evaluations?: Array<string>;

    /**
     * The reason the payment attempt was canceled.
     */
    reason?: Canceled.Reason;
  }

  export type CustomerPresence = 'off_session' | 'on_session' | OtherString;

  export interface Failed {
    /**
     * When the reported payment failed. Measured in seconds since the Unix epoch.
     */
    failed_at?: number;

    /**
     * The failure code for this payment attempt. Must be one of `payment_method_customer_decline`, `payment_method_provider_unknown_outcome`, `authentication_failure`, `expired_payment_method`, `incorrect_cvc`, `incorrect_number`, `incorrect_postal_code`, `insufficient_funds`, `processing_error`, or `payment_method_restricted`.
     */
    failure_code?: Failed.FailureCode;

    /**
     * Payment evaluations associated with this reported payment.
     */
    payment_evaluations?: Array<string>;

    /**
     * Processor information for this payment.
     */
    processor_details?: Failed.ProcessorDetails;
  }

  export interface Guaranteed {
    /**
     * When the reported payment was guaranteed. Measured in seconds since the Unix epoch.
     */
    guaranteed_at?: number;

    /**
     * Payment evaluations associated with this reported payment.
     */
    payment_evaluations?: Array<string>;

    /**
     * Processor information for this payment.
     */
    processor_details?: Guaranteed.ProcessorDetails;
  }

  export type Outcome = 'canceled' | 'failed' | 'guaranteed' | OtherString;

  export interface PaymentMethodDetails {
    /**
     * The billing details associated with the method of payment.
     */
    billing_details?: PaymentMethodDetails.BillingDetails;

    /**
     * Information about the card payment method used to make this payment.
     */
    card?: PaymentMethodDetails.Card;

    /**
     * Information about the custom (user-defined) payment method used to make this payment.
     */
    custom?: PaymentMethodDetails.Custom;

    /**
     * ID of the Stripe Payment Method used to make this payment.
     */
    payment_method?: string;

    /**
     * The type of the payment method details. An additional hash is included on the payment_method_details with a name matching this value. It contains additional information specific to the type.
     */
    type?: PaymentMethodDetails.Type;

    /**
     * Details about the US bank account payment method.
     */
    us_bank_account?: PaymentMethodDetails.UsBankAccount;
  }

  export interface ShippingDetails {
    /**
     * The physical shipping address.
     */
    address?: AddressParam;

    /**
     * The shipping recipient's name.
     */
    name?: string;

    /**
     * The shipping recipient's phone number.
     */
    phone?: string;
  }

  export namespace Canceled {
    export type Reason =
      | 'blocked_for_fraud'
      | 'merchant_canceled'
      | 'rerouted'
      | OtherString;
  }

  export namespace Failed {
    export type FailureCode =
      | 'authentication_failure'
      | 'expired_payment_method'
      | 'incorrect_cvc'
      | 'incorrect_number'
      | 'incorrect_postal_code'
      | 'insufficient_funds'
      | 'payment_method_customer_decline'
      | 'payment_method_provider_unknown_outcome'
      | 'payment_method_restricted'
      | 'processing_error'
      | OtherString;

    export interface ProcessorDetails {
      /**
       * Information about the custom processor used to make this payment.
       */
      custom?: ProcessorDetails.Custom;

      /**
       * The type of the processor details. An additional hash is included on processor_details with a name matching this value. It contains additional information specific to the processor.
       */
      type: 'custom';
    }

    export namespace ProcessorDetails {
      export interface Custom {
        /**
         * An opaque string for manual reconciliation of this payment, for example a check number or a payment processor ID.
         */
        payment_reference: string;
      }
    }
  }

  export namespace Guaranteed {
    export interface ProcessorDetails {
      /**
       * Information about the custom processor used to make this payment.
       */
      custom?: ProcessorDetails.Custom;

      /**
       * The type of the processor details. An additional hash is included on processor_details with a name matching this value. It contains additional information specific to the processor.
       */
      type: 'custom';
    }

    export namespace ProcessorDetails {
      export interface Custom {
        /**
         * An opaque string for manual reconciliation of this payment, for example a check number or a payment processor ID.
         */
        payment_reference: string;
      }
    }
  }

  export namespace PaymentMethodDetails {
    export interface BillingDetails {
      /**
       * The billing address associated with the method of payment.
       */
      address?: AddressParam;

      /**
       * The billing email associated with the method of payment.
       */
      email?: string;

      /**
       * The billing name associated with the method of payment.
       */
      name?: string;

      /**
       * The billing phone number associated with the method of payment.
       */
      phone?: string;
    }

    export interface Card {
      /**
       * Verification checks performed on the card.
       */
      checks?: Card.Checks;

      /**
       * The merchant category code (MCC) for this payment attempt, as a four-digit string. For example, `5812`.
       */
      mcc?: string;

      /**
       * Identifies which network this charge was processed on. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `interac`, `jcb`, `link`, `mastercard`, `unionpay`, `visa`, or `unknown`.
       */
      network?: Card.Network;

      /**
       * Advice code from the card network for the failed payment.
       */
      network_advice_code?: string;

      /**
       * Decline code from the card network for the failed payment.
       */
      network_decline_code?: string;

      /**
       * Populated if this transaction used 3D Secure authentication.
       */
      three_d_secure?: Card.ThreeDSecure;
    }

    export interface Custom {
      /**
       * Display name for the custom (user-defined) payment method type used to make this payment.
       */
      display_name?: string;

      /**
       * The custom payment method type associated with this payment.
       */
      type?: string;
    }

    export type Type = 'card' | 'custom' | 'us_bank_account' | OtherString;

    export interface UsBankAccount {
      /**
       * NACHA ACH return code for a failed US bank account payment.
       */
      return_code?: string;
    }

    export namespace Card {
      export interface Checks {
        /**
         * The result of the check on the cardholder's address line 1.
         */
        address_line1_check?: Checks.AddressLine1Check;

        /**
         * The result of the check on the cardholder's postal code.
         */
        address_postal_code_check?: Checks.AddressPostalCodeCheck;

        /**
         * The result of the check on the card's CVC.
         */
        cvc_check?: Checks.CvcCheck;
      }

      export type Network =
        | 'amex'
        | 'cartes_bancaires'
        | 'diners'
        | 'discover'
        | 'eftpos_au'
        | 'interac'
        | 'jcb'
        | 'link'
        | 'mastercard'
        | 'unionpay'
        | 'unknown'
        | 'visa'
        | OtherString;

      export interface ThreeDSecure {
        /**
         * For authenticated transactions: Indicates how the issuing bank authenticated the customer.
         */
        authentication_flow?: ThreeDSecure.AuthenticationFlow;

        /**
         * The Electronic Commerce Indicator (ECI). A protocol-level field indicating what degree of authentication was performed.
         */
        electronic_commerce_indicator?: ThreeDSecure.ElectronicCommerceIndicator;

        /**
         * The exemption requested via 3DS and accepted by the issuer at authentication time.
         */
        exemption_indicator?: ThreeDSecure.ExemptionIndicator;

        /**
         * Indicates the outcome of 3D Secure authentication.
         */
        result: ThreeDSecure.Result;

        /**
         * Additional information about why 3D Secure succeeded or failed, based on the `result`.
         */
        result_reason?: ThreeDSecure.ResultReason;

        /**
         * The version of 3D Secure that was used.
         */
        version: ThreeDSecure.Version;
      }

      export namespace Checks {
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

      export namespace ThreeDSecure {
        export type AuthenticationFlow =
          | 'challenge'
          | 'frictionless'
          | OtherString;

        export type ElectronicCommerceIndicator =
          | '01'
          | '02'
          | '05'
          | '06'
          | '07'
          | OtherString;

        export type ExemptionIndicator = 'low_risk' | 'none' | OtherString;

        export type Result =
          | 'attempt_acknowledged'
          | 'authenticated'
          | 'exempted'
          | 'failed'
          | 'not_supported'
          | 'processing_error'
          | OtherString;

        export type ResultReason =
          | 'abandoned'
          | 'canceled'
          | 'card_not_enrolled'
          | 'network_not_supported'
          | 'protocol_error'
          | 'rejected'
          | OtherString;

        export type Version =
          | '1.0.2'
          | '2.1.0'
          | '2.2.0'
          | '2.3.0'
          | '2.3.1'
          | OtherString;
      }
    }
  }
}
export interface PaymentRecordReportPaymentAttemptCanceledParams {
  /**
   * When the reported payment was canceled. Measured in seconds since the Unix epoch.
   */
  canceled_at?: number;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: Emptyable<MetadataParam>;

  /**
   * Payment evaluations associated with this reported payment.
   */
  payment_evaluations?: Array<string>;

  /**
   * The reason the payment attempt was canceled.
   */
  reason?: PaymentRecordReportPaymentAttemptCanceledParams.Reason;
}
export namespace PaymentRecordReportPaymentAttemptCanceledParams {
  export type Reason =
    | 'blocked_for_fraud'
    | 'merchant_canceled'
    | 'rerouted'
    | OtherString;
}
export interface PaymentRecordReportPaymentAttemptFailedParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * When the reported payment failed. Measured in seconds since the Unix epoch.
   */
  failed_at?: number;

  /**
   * The failure code for this payment attempt. Must be one of `payment_method_customer_decline`, `payment_method_provider_unknown_outcome`, `authentication_failure`, `expired_payment_method`, `incorrect_cvc`, `incorrect_number`, `incorrect_postal_code`, `insufficient_funds`, `processing_error`, or `payment_method_restricted`.
   */
  failure_code?: PaymentRecordReportPaymentAttemptFailedParams.FailureCode;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: Emptyable<MetadataParam>;

  /**
   * Payment evaluations associated with this reported payment.
   */
  payment_evaluations?: Array<string>;

  /**
   * Information about the Payment Method debited for this payment.
   */
  payment_method_details?: PaymentRecordReportPaymentAttemptFailedParams.PaymentMethodDetails;

  /**
   * Processor information for this payment.
   */
  processor_details?: PaymentRecordReportPaymentAttemptFailedParams.ProcessorDetails;
}
export namespace PaymentRecordReportPaymentAttemptFailedParams {
  export type FailureCode =
    | 'authentication_failure'
    | 'expired_payment_method'
    | 'incorrect_cvc'
    | 'incorrect_number'
    | 'incorrect_postal_code'
    | 'insufficient_funds'
    | 'payment_method_customer_decline'
    | 'payment_method_provider_unknown_outcome'
    | 'payment_method_restricted'
    | 'processing_error'
    | OtherString;

  export interface PaymentMethodDetails {
    /**
     * Information about the card payment method used to make this payment.
     */
    card?: PaymentMethodDetails.Card;

    /**
     * The type of the payment method details. An additional hash is included on the payment_method_details with a name matching this value. It contains additional information specific to the type.
     */
    type: PaymentMethodDetails.Type;

    /**
     * Details about the US bank account payment method.
     */
    us_bank_account?: PaymentMethodDetails.UsBankAccount;
  }

  export interface ProcessorDetails {
    /**
     * Information about the custom processor used to make this payment.
     */
    custom?: ProcessorDetails.Custom;

    /**
     * The type of the processor details. An additional hash is included on processor_details with a name matching this value. It contains additional information specific to the processor.
     */
    type: 'custom';
  }

  export namespace PaymentMethodDetails {
    export interface Card {
      /**
       * Verification checks performed on the card.
       */
      checks?: Card.Checks;

      /**
       * Decline code from the card network for the failed payment.
       */
      network_decline_code?: string;

      /**
       * Populated if this transaction used 3D Secure authentication.
       */
      three_d_secure?: Card.ThreeDSecure;
    }

    export type Type = 'card' | 'us_bank_account' | OtherString;

    export interface UsBankAccount {
      /**
       * NACHA ACH return code for a failed US bank account payment.
       */
      return_code?: string;
    }

    export namespace Card {
      export interface Checks {
        /**
         * The result of the check on the cardholder's address line 1.
         */
        address_line1_check?: Checks.AddressLine1Check;

        /**
         * The result of the check on the cardholder's postal code.
         */
        address_postal_code_check?: Checks.AddressPostalCodeCheck;

        /**
         * The result of the check on the card's CVC.
         */
        cvc_check?: Checks.CvcCheck;
      }

      export interface ThreeDSecure {
        /**
         * For authenticated transactions: Indicates how the issuing bank authenticated the customer.
         */
        authentication_flow?: ThreeDSecure.AuthenticationFlow;

        /**
         * The Electronic Commerce Indicator (ECI). A protocol-level field indicating what degree of authentication was performed.
         */
        electronic_commerce_indicator?: ThreeDSecure.ElectronicCommerceIndicator;

        /**
         * The exemption requested via 3DS and accepted by the issuer at authentication time.
         */
        exemption_indicator?: ThreeDSecure.ExemptionIndicator;

        /**
         * Indicates the outcome of 3D Secure authentication.
         */
        result: ThreeDSecure.Result;

        /**
         * Additional information about why 3D Secure succeeded or failed, based on the `result`.
         */
        result_reason?: ThreeDSecure.ResultReason;

        /**
         * The version of 3D Secure that was used.
         */
        version: ThreeDSecure.Version;
      }

      export namespace Checks {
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

      export namespace ThreeDSecure {
        export type AuthenticationFlow =
          | 'challenge'
          | 'frictionless'
          | OtherString;

        export type ElectronicCommerceIndicator =
          | '01'
          | '02'
          | '05'
          | '06'
          | '07'
          | OtherString;

        export type ExemptionIndicator = 'low_risk' | 'none' | OtherString;

        export type Result =
          | 'attempt_acknowledged'
          | 'authenticated'
          | 'exempted'
          | 'failed'
          | 'not_supported'
          | 'processing_error'
          | OtherString;

        export type ResultReason =
          | 'abandoned'
          | 'canceled'
          | 'card_not_enrolled'
          | 'network_not_supported'
          | 'protocol_error'
          | 'rejected'
          | OtherString;

        export type Version =
          | '1.0.2'
          | '2.1.0'
          | '2.2.0'
          | '2.3.0'
          | '2.3.1'
          | OtherString;
      }
    }
  }

  export namespace ProcessorDetails {
    export interface Custom {
      /**
       * An opaque string for manual reconciliation of this payment, for example a check number or a payment processor ID.
       */
      payment_reference: string;
    }
  }
}
export interface PaymentRecordReportPaymentAttemptGuaranteedParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * When the reported payment was guaranteed. Measured in seconds since the Unix epoch.
   */
  guaranteed_at?: number;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: Emptyable<MetadataParam>;

  /**
   * Payment evaluations associated with this reported payment.
   */
  payment_evaluations?: Array<string>;

  /**
   * Information about the Payment Method debited for this payment.
   */
  payment_method_details?: PaymentRecordReportPaymentAttemptGuaranteedParams.PaymentMethodDetails;

  /**
   * Processor information for this payment.
   */
  processor_details?: PaymentRecordReportPaymentAttemptGuaranteedParams.ProcessorDetails;
}
export namespace PaymentRecordReportPaymentAttemptGuaranteedParams {
  export interface PaymentMethodDetails {
    /**
     * Information about the card payment method used to make this payment.
     */
    card?: PaymentMethodDetails.Card;

    /**
     * The type of the payment method details. An additional hash is included on the payment_method_details with a name matching this value. It contains additional information specific to the type.
     */
    type: PaymentMethodDetails.Type;
  }

  export interface ProcessorDetails {
    /**
     * Information about the custom processor used to make this payment.
     */
    custom?: ProcessorDetails.Custom;

    /**
     * The type of the processor details. An additional hash is included on processor_details with a name matching this value. It contains additional information specific to the processor.
     */
    type: 'custom';
  }

  export namespace PaymentMethodDetails {
    export interface Card {
      /**
       * Verification checks performed on the card.
       */
      checks?: Card.Checks;

      /**
       * Populated if this transaction used 3D Secure authentication.
       */
      three_d_secure?: Card.ThreeDSecure;
    }

    export type Type = 'card' | 'us_bank_account' | OtherString;

    export namespace Card {
      export interface Checks {
        /**
         * The result of the check on the cardholder's address line 1.
         */
        address_line1_check?: Checks.AddressLine1Check;

        /**
         * The result of the check on the cardholder's postal code.
         */
        address_postal_code_check?: Checks.AddressPostalCodeCheck;

        /**
         * The result of the check on the card's CVC.
         */
        cvc_check?: Checks.CvcCheck;
      }

      export interface ThreeDSecure {
        /**
         * For authenticated transactions: Indicates how the issuing bank authenticated the customer.
         */
        authentication_flow?: ThreeDSecure.AuthenticationFlow;

        /**
         * The Electronic Commerce Indicator (ECI). A protocol-level field indicating what degree of authentication was performed.
         */
        electronic_commerce_indicator?: ThreeDSecure.ElectronicCommerceIndicator;

        /**
         * The exemption requested via 3DS and accepted by the issuer at authentication time.
         */
        exemption_indicator?: ThreeDSecure.ExemptionIndicator;

        /**
         * Indicates the outcome of 3D Secure authentication.
         */
        result: ThreeDSecure.Result;

        /**
         * Additional information about why 3D Secure succeeded or failed, based on the `result`.
         */
        result_reason?: ThreeDSecure.ResultReason;

        /**
         * The version of 3D Secure that was used.
         */
        version: ThreeDSecure.Version;
      }

      export namespace Checks {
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

      export namespace ThreeDSecure {
        export type AuthenticationFlow =
          | 'challenge'
          | 'frictionless'
          | OtherString;

        export type ElectronicCommerceIndicator =
          | '01'
          | '02'
          | '05'
          | '06'
          | '07'
          | OtherString;

        export type ExemptionIndicator = 'low_risk' | 'none' | OtherString;

        export type Result =
          | 'attempt_acknowledged'
          | 'authenticated'
          | 'exempted'
          | 'failed'
          | 'not_supported'
          | 'processing_error'
          | OtherString;

        export type ResultReason =
          | 'abandoned'
          | 'canceled'
          | 'card_not_enrolled'
          | 'network_not_supported'
          | 'protocol_error'
          | 'rejected'
          | OtherString;

        export type Version =
          | '1.0.2'
          | '2.1.0'
          | '2.2.0'
          | '2.3.0'
          | '2.3.1'
          | OtherString;
      }
    }
  }

  export namespace ProcessorDetails {
    export interface Custom {
      /**
       * An opaque string for manual reconciliation of this payment, for example a check number or a payment processor ID.
       */
      payment_reference: string;
    }
  }
}
export interface PaymentRecordReportPaymentAttemptInformationalParams {
  /**
   * Customer information for this payment.
   */
  customer_details?: PaymentRecordReportPaymentAttemptInformationalParams.CustomerDetails;

  /**
   * An arbitrary string attached to the object. Often useful for displaying to users.
   */
  description?: Emptyable<string>;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: Emptyable<MetadataParam>;

  /**
   * Shipping information for this payment.
   */
  shipping_details?: Emptyable<
    PaymentRecordReportPaymentAttemptInformationalParams.ShippingDetails
  >;
}
export namespace PaymentRecordReportPaymentAttemptInformationalParams {
  export interface CustomerDetails {
    /**
     * The customer who made the payment.
     */
    customer?: string;

    /**
     * The customer's email address.
     */
    email?: string;

    /**
     * The customer's name.
     */
    name?: string;

    /**
     * The customer's phone number.
     */
    phone?: string;
  }

  export interface ShippingDetails {
    /**
     * The physical shipping address.
     */
    address?: AddressParam;

    /**
     * The shipping recipient's name.
     */
    name?: string;

    /**
     * The shipping recipient's phone number.
     */
    phone?: string;
  }
}
export interface PaymentRecordReportRefundParams {
  /**
   * Processor information for this refund.
   */
  processor_details: PaymentRecordReportRefundParams.ProcessorDetails;

  /**
   * The amount to refund, as an object with `currency` and a positive integer `value` in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). Can refund only up to the remaining, unrefunded amount of the payment.
   */
  amount?: PaymentRecordReportRefundParams.Amount;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Information about the refund failure.
   */
  failed?: PaymentRecordReportRefundParams.Failed;

  /**
   * When the reported refund was initiated. Measured in seconds since the Unix epoch.
   */
  initiated_at?: number;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: Emptyable<MetadataParam>;

  /**
   * The outcome of the reported refund.
   */
  outcome?: PaymentRecordReportRefundParams.Outcome;

  /**
   * The reason for the refund. One of `duplicate`, `fraudulent`, or `requested_by_customer`.
   */
  reason?: PaymentRecordReportRefundParams.Reason;

  /**
   * A key to group refunds together.
   */
  refund_group?: string;

  /**
   * Information about the payment attempt refund.
   */
  refunded?: PaymentRecordReportRefundParams.Refunded;
}
export namespace PaymentRecordReportRefundParams {
  export interface ProcessorDetails {
    /**
     * Information about the custom processor used to make this refund.
     */
    custom?: ProcessorDetails.Custom;

    /**
     * The type of the processor details. An additional hash is included on processor_details with a name matching this value. It contains additional information specific to the processor.
     */
    type: 'custom';
  }

  export interface Amount {
    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    currency: string;

    /**
     * A positive integer representing the amount in the currency's [minor unit](https://docs.stripe.com/currencies#zero-decimal). For example, `100` can represent 1 USD or 100 JPY.
     */
    value: number;
  }

  export interface Failed {
    /**
     * When the reported refund failed. Measured in seconds since the Unix epoch.
     */
    failed_at?: number;

    /**
     * Provides the reason for the refund failure. Possible values are: `lost_or_stolen_card`, `expired_or_canceled_card`, `charge_for_pending_refund_disputed`, `insufficient_funds`, `declined`, `merchant_request`, or `unknown`.
     */
    failure_reason?: Failed.FailureReason;
  }

  export type Outcome = 'failed' | 'refunded' | OtherString;

  export type Reason =
    | 'duplicate'
    | 'fraudulent'
    | 'requested_by_customer'
    | OtherString;

  export interface Refunded {
    /**
     * When the reported refund completed. Measured in seconds since the Unix epoch.
     */
    refunded_at?: number;
  }

  export namespace Failed {
    export type FailureReason =
      | 'charge_for_pending_refund_disputed'
      | 'declined'
      | 'expired_or_canceled_card'
      | 'insufficient_funds'
      | 'lost_or_stolen_card'
      | 'merchant_request'
      | 'unknown'
      | OtherString;
  }

  export namespace ProcessorDetails {
    export interface Custom {
      /**
       * A reference to the external refund. This field must be unique across all refunds.
       */
      refund_reference: string;
    }
  }
}
export interface PaymentRecordSearchParams {
  /**
   * The search query string. See [search query language](https://docs.stripe.com/search#search-query-language) and the list of supported [query fields for payment records](https://docs.stripe.com/search#query-fields-for-paymentrecords).
   */
  query: string;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.
   */
  limit?: number;

  /**
   * A cursor for pagination across multiple pages of results. Don't include this parameter on the first call. Use the next_page value returned in a previous response to request subsequent results.
   */
  page?: string;
}
