// File generated from our OpenAPI spec

import {StripeResource} from '../StripeResource.js';
import {PaymentMethodBalance} from './PaymentMethodBalances.js';
import {Customer} from './Customers.js';
import {Mandate} from './Mandates.js';
import {SetupAttempt} from './SetupAttempts.js';
import {Charge} from './Charges.js';
import {
  MetadataParam,
  OtherString,
  Emptyable,
  AddressParam,
  PaginationParams,
  Metadata,
  Address,
} from '../shared.js';
import {RequestOptions, ApiListPromise, Response} from '../lib.js';

export class PaymentMethodResource extends StripeResource {
  /**
   * Returns a list of all PaymentMethods.
   */
  list(
    params?: PaymentMethodListParams,
    options?: RequestOptions
  ): ApiListPromise<PaymentMethod> {
    return this._makeRequest('GET', '/v1/payment_methods', params, options, {
      methodType: 'list',
    }) as any;
  }
  /**
   * Creates a PaymentMethod object. Read the [Stripe.js reference](https://docs.stripe.com/docs/stripe-js/reference#stripe-create-payment-method) to learn how to create PaymentMethods via Stripe.js.
   *
   * Instead of creating a PaymentMethod directly, we recommend using the [PaymentIntents API to accept a payment immediately or the <a href="/docs/payments/save-and-reuse">SetupIntent](https://docs.stripe.com/docs/payments/accept-a-payment) API to collect payment method details ahead of a future payment.
   */
  create(
    params?: PaymentMethodCreateParams,
    options?: RequestOptions
  ): Promise<Response<PaymentMethod>> {
    return this._makeRequest(
      'POST',
      '/v1/payment_methods',
      params,
      options
    ) as any;
  }
  /**
   * Retrieves a PaymentMethod object attached to the StripeAccount. To retrieve a payment method attached to a Customer, you should use [Retrieve a Customer's PaymentMethods](https://docs.stripe.com/docs/api/payment_methods/customer)
   */
  retrieve(
    id: string,
    params?: PaymentMethodRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<PaymentMethod>> {
    return this._makeRequest(
      'GET',
      `/v1/payment_methods/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Updates a PaymentMethod object. A PaymentMethod must be attached to a customer to be updated.
   */
  update(
    id: string,
    params?: PaymentMethodUpdateParams,
    options?: RequestOptions
  ): Promise<Response<PaymentMethod>> {
    return this._makeRequest(
      'POST',
      `/v1/payment_methods/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Attaches a PaymentMethod object to a Customer.
   *
   * To attach a new PaymentMethod to a customer for future payments, we recommend you use a [SetupIntent](https://docs.stripe.com/docs/api/setup_intents)
   * or a PaymentIntent with [setup_future_usage](https://docs.stripe.com/docs/api/payment_intents/create#create_payment_intent-setup_future_usage).
   * These approaches will perform any necessary steps to set up the PaymentMethod for future payments. Using the /v1/payment_methods/:id/attach
   * endpoint without first using a SetupIntent or PaymentIntent with setup_future_usage does not optimize the PaymentMethod for
   * future use, which makes later declines and payment friction more likely.
   * See [Optimizing cards for future payments](https://docs.stripe.com/docs/payments/payment-intents#future-usage) for more information about setting up
   * future payments.
   *
   * To use this PaymentMethod as the default for invoice or subscription payments,
   * set [invoice_settings.default_payment_method](https://docs.stripe.com/docs/api/customers/update#update_customer-invoice_settings-default_payment_method),
   * on the Customer to the PaymentMethod's ID.
   */
  attach(
    id: string,
    params?: PaymentMethodAttachParams,
    options?: RequestOptions
  ): Promise<Response<PaymentMethod>> {
    return this._makeRequest(
      'POST',
      `/v1/payment_methods/${encodeURIComponent(id)}/attach`,
      params,
      options
    ) as any;
  }
  /**
   * Retrieves a PaymentMethod's Balance.
   */
  checkBalance(
    id: string,
    params?: PaymentMethodCheckBalanceParams,
    options?: RequestOptions
  ): Promise<Response<PaymentMethodBalance>> {
    return this._makeRequest(
      'POST',
      `/v1/payment_methods/${encodeURIComponent(id)}/check_balance`,
      params,
      options
    ) as any;
  }
  /**
   * Detaches a PaymentMethod object from a Customer. Detachment is permanent and irreversible — once detached, a PaymentMethod can no longer be used for payments or re-attached to a Customer.
   */
  detach(
    id: string,
    params?: PaymentMethodDetachParams,
    options?: RequestOptions
  ): Promise<Response<PaymentMethod>> {
    return this._makeRequest(
      'POST',
      `/v1/payment_methods/${encodeURIComponent(id)}/detach`,
      params,
      options
    ) as any;
  }
  serializeBatchAttach(
    paymentMethod: string,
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
    entry.path_params = {payment_method: paymentMethod};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
}
export interface PaymentMethod {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'payment_method';

  acss_debit?: PaymentMethod.AcssDebit;

  aeon_pay?: PaymentMethod.AeonPay;

  affirm?: PaymentMethod.Affirm;

  afterpay_clearpay?: PaymentMethod.AfterpayClearpay;

  alipay?: PaymentMethod.Alipay;

  /**
   * This field indicates whether this payment method can be shown again to its customer in a checkout flow. Stripe products such as Checkout and Elements use this field to determine whether a payment method can be shown as a saved payment method in a checkout flow. The field defaults to “unspecified”.
   */
  allow_redisplay?: PaymentMethod.AllowRedisplay;

  alma?: PaymentMethod.Alma;

  amazon_pay?: PaymentMethod.AmazonPay;

  au_becs_debit?: PaymentMethod.AuBecsDebit;

  au_pay?: PaymentMethod.AuPay;

  bacs_debit?: PaymentMethod.BacsDebit;

  bancontact?: PaymentMethod.Bancontact;

  billie?: PaymentMethod.Billie;

  billing_details: PaymentMethod.BillingDetails;

  bizum?: PaymentMethod.Bizum;

  blik?: PaymentMethod.Blik;

  boleto?: PaymentMethod.Boleto;

  card?: PaymentMethod.Card;

  card_present?: PaymentMethod.CardPresent;

  carecredit?: PaymentMethod.Carecredit;

  cashapp?: PaymentMethod.Cashapp;

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created: number;

  crypto?: PaymentMethod.Crypto;

  custom?: PaymentMethod.Custom;

  /**
   * The ID of the Customer to which this PaymentMethod is saved. This will not be set when the PaymentMethod has not been saved to a Customer.
   */
  customer: string | Customer | null;

  customer_account: string | null;

  customer_balance?: PaymentMethod.CustomerBalance;

  dbarai?: PaymentMethod.Dbarai;

  eps?: PaymentMethod.Eps;

  fpx?: PaymentMethod.Fpx;

  getflex?: PaymentMethod.Getflex;

  gift_card?: PaymentMethod.GiftCard;

  giropay?: PaymentMethod.Giropay;

  gopay?: PaymentMethod.Gopay;

  grabpay?: PaymentMethod.Grabpay;

  id_bank_transfer?: PaymentMethod.IdBankTransfer;

  ideal?: PaymentMethod.Ideal;

  interac_present?: PaymentMethod.InteracPresent;

  kakao_pay?: PaymentMethod.KakaoPay;

  klarna?: PaymentMethod.Klarna;

  konbini?: PaymentMethod.Konbini;

  kr_card?: PaymentMethod.KrCard;

  /**
   * The Mandate object of the most recently created Mandate associated with this payment method
   */
  latest_active_mandate?: Mandate | null;

  link?: PaymentMethod.Link;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  mb_way?: PaymentMethod.MbWay;

  merpay?: PaymentMethod.Merpay;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
   */
  metadata: Metadata | null;

  mobilepay?: PaymentMethod.Mobilepay;

  multibanco?: PaymentMethod.Multibanco;

  naver_pay?: PaymentMethod.NaverPay;

  nz_bank_account?: PaymentMethod.NzBankAccount;

  oxxo?: PaymentMethod.Oxxo;

  p24?: PaymentMethod.P24;

  pay_by_bank?: PaymentMethod.PayByBank;

  payco?: PaymentMethod.Payco;

  paynow?: PaymentMethod.Paynow;

  paypal?: PaymentMethod.Paypal;

  paypay?: PaymentMethod.Paypay;

  payto?: PaymentMethod.Payto;

  pix?: PaymentMethod.Pix;

  promptpay?: PaymentMethod.Promptpay;

  qris?: PaymentMethod.Qris;

  /**
   * Options to configure Radar. See [Radar Session](https://docs.stripe.com/radar/radar-session) for more information.
   */
  radar_options?: PaymentMethod.RadarOptions;

  rakuten_pay?: PaymentMethod.RakutenPay;

  rechnung?: PaymentMethod.Rechnung;

  /**
   * Redaction status of this PaymentMethod. If the PaymentMethod is not redacted, this field will be null.
   */
  redaction?: PaymentMethod.Redaction | null;

  revolut_pay?: PaymentMethod.RevolutPay;

  samsung_pay?: PaymentMethod.SamsungPay;

  satispay?: PaymentMethod.Satispay;

  scalapay?: PaymentMethod.Scalapay;

  sepa_debit?: PaymentMethod.SepaDebit;

  sequra?: PaymentMethod.Sequra;

  sezzle?: PaymentMethod.Sezzle;

  /**
   * ID of the shared payment granted token used in the creation of this PaymentMethod.
   */
  shared_payment_granted_token?: string | null;

  shopeepay?: PaymentMethod.Shopeepay;

  sofort?: PaymentMethod.Sofort;

  stripe_balance?: PaymentMethod.StripeBalance;

  sunbit?: PaymentMethod.Sunbit;

  swish?: PaymentMethod.Swish;

  tamara?: PaymentMethod.Tamara;

  toss_pay?: PaymentMethod.TossPay;

  twint?: PaymentMethod.Twint;

  /**
   * The type of the PaymentMethod. An additional hash is included on the PaymentMethod with a name matching this value. It contains additional information specific to the PaymentMethod type.
   */
  type: PaymentMethod.Type;

  upi?: PaymentMethod.Upi;

  us_bank_account?: PaymentMethod.UsBankAccount;

  vipps?: PaymentMethod.Vipps;

  wechat_pay?: PaymentMethod.WechatPay;

  zip?: PaymentMethod.Zip;
}
export namespace PaymentMethod {
  export interface AcssDebit {
    /**
     * Account number of the bank account.
     */
    account_number?: string | null;

    /**
     * Name of the bank associated with the bank account.
     */
    bank_name: string | null;

    /**
     * Uniquely identifies this particular bank account. You can use this attribute to check whether two bank accounts are the same.
     */
    fingerprint: string | null;

    /**
     * Institution number of the bank account.
     */
    institution_number: string | null;

    /**
     * Last four digits of the bank account number.
     */
    last4: string | null;

    /**
     * Transit number of the bank account.
     */
    transit_number: string | null;
  }

  export interface AeonPay {}

  export interface Affirm {}

  export interface AfterpayClearpay {}

  export interface Alipay {}

  export type AllowRedisplay =
    | 'always'
    | 'limited'
    | 'unspecified'
    | OtherString;

  export interface Alma {}

  export interface AmazonPay {}

  export interface AuBecsDebit {
    /**
     * Six-digit number identifying bank and branch associated with this bank account.
     */
    bsb_number: string | null;

    /**
     * Uniquely identifies this particular bank account. You can use this attribute to check whether two bank accounts are the same.
     */
    fingerprint: string | null;

    /**
     * Last four digits of the bank account number.
     */
    last4: string | null;
  }

  export interface AuPay {}

  export interface BacsDebit {
    /**
     * Uniquely identifies this particular bank account. You can use this attribute to check whether two bank accounts are the same.
     */
    fingerprint: string | null;

    /**
     * Last four digits of the bank account number.
     */
    last4: string | null;

    /**
     * Sort code of the bank account. (e.g., `10-20-30`)
     */
    sort_code: string | null;
  }

  export interface Bancontact {}

  export interface Billie {}

  export interface BillingDetails {
    /**
     * Billing address.
     */
    address: Address | null;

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

    /**
     * Taxpayer identification number. Used only for transactions between LATAM buyers and non-LATAM sellers.
     */
    tax_id: string | null;
  }

  export interface Bizum {
    /**
     * A unique identifier for the buyer as determined by the local payment processor.
     */
    buyer_id?: string | null;
  }

  export interface Blik {
    /**
     * A unique and immutable identifier assigned by BLIK to every buyer.
     */
    buyer_id?: string | null;
  }

  export interface Boleto {
    /**
     * Uniquely identifies the customer tax id (CNPJ or CPF)
     */
    tax_id: string;
  }

  export interface Card {
    benefits?: Card.Benefits;

    /**
     * Card brand. Can be `amex`, `cartes_bancaires`, `diners`, `discover`, `eftpos_au`, `jcb`, `link`, `mastercard`, `unionpay`, `visa` or `unknown`.
     */
    brand: string;

    /**
     * Checks on Card address and CVC if provided.
     */
    checks: Card.Checks | null;

    /**
     * Two-letter ISO code representing the country of the card. You could use this attribute to get a sense of the international breakdown of cards you've collected.
     */
    country: string | null;

    /**
     * A high-level description of the type of cards issued in this range. (For internal use only and not typically available in standard API requests.)
     */
    description?: string | null;

    /**
     * The brand to use when displaying the card, this accounts for customer's brand choice on dual-branded cards. Can be `american_express`, `cartes_bancaires`, `diners_club`, `discover`, `eftpos_australia`, `interac`, `jcb`, `mastercard`, `union_pay`, `visa`, or `other` and may contain more values in the future.
     */
    display_brand: string | null;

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
    fingerprint?: string | null;

    /**
     * Card funding type. Can be `credit`, `debit`, `prepaid`, or `unknown`.
     */
    funding: string;

    /**
     * Details of the original PaymentMethod that created this object.
     */
    generated_from: Card.GeneratedFrom | null;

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
    last4: string;

    /**
     * If this card has a network token credential, this contains the details of the network token credential.
     */
    network_token?: Card.NetworkToken | null;

    /**
     * Contains information about card networks that can be used to process the payment.
     */
    networks: Card.Networks | null;

    /**
     * Status of a card based on the card issuer.
     */
    regulated_status: Card.RegulatedStatus | null;

    /**
     * Contains details on how this Card may be used for 3D Secure authentication.
     */
    three_d_secure_usage: Card.ThreeDSecureUsage | null;

    /**
     * If this Card is part of a card wallet, this contains the details of the card wallet.
     */
    wallet: Card.Wallet | null;
  }

  export interface CardPresent {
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
     * Contains information about card networks that can be used to process the payment.
     */
    networks: CardPresent.Networks | null;

    /**
     * Details about payment methods collected offline.
     */
    offline: CardPresent.Offline | null;

    /**
     * The languages that the issuing bank recommends using for localizing any customer-facing text, as read from the card. Referenced from EMV tag 5F2D, data encoded on the card's chip.
     */
    preferred_locales: Array<string> | null;

    /**
     * How card details were read in this transaction.
     */
    read_method: CardPresent.ReadMethod | null;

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
  }

  export interface Crypto {}

  export interface Custom {
    /**
     * Display name of the Dashboard-only CustomPaymentMethodType.
     */
    display_name: string | null;

    /**
     * Contains information about the Dashboard-only CustomPaymentMethodType logo.
     */
    logo: Custom.Logo | null;

    /**
     * A reference to an external payment method, such as a PayPal Billing Agreement ID.
     */
    payment_method_reference?: string | null;

    /**
     * ID of the Dashboard-only CustomPaymentMethodType. Not expandable.
     */
    type: string;

    /**
     * Indicates whether the payment method supports off-session payments.
     */
    usage?: 'off_session' | null;
  }

  export interface CustomerBalance {}

  export interface Dbarai {}

  export interface Eps {
    /**
     * The customer's bank. Should be one of `arzte_und_apotheker_bank`, `austrian_anadi_bank_ag`, `bank_austria`, `bankhaus_carl_spangler`, `bankhaus_schelhammer_und_schattera_ag`, `bawag_psk_ag`, `bks_bank_ag`, `brull_kallmus_bank_ag`, `btv_vier_lander_bank`, `capital_bank_grawe_gruppe_ag`, `deutsche_bank_ag`, `dolomitenbank`, `easybank_ag`, `erste_bank_und_sparkassen`, `hypo_alpeadriabank_international_ag`, `hypo_noe_lb_fur_niederosterreich_u_wien`, `hypo_oberosterreich_salzburg_steiermark`, `hypo_tirol_bank_ag`, `hypo_vorarlberg_bank_ag`, `hypo_bank_burgenland_aktiengesellschaft`, `marchfelder_bank`, `oberbank_ag`, `raiffeisen_bankengruppe_osterreich`, `schoellerbank_ag`, `sparda_bank_wien`, `volksbank_gruppe`, `volkskreditbank_ag`, or `vr_bank_braunau`.
     */
    bank: Eps.Bank | null;
  }

  export interface Fpx {
    /**
     * Account holder type, if provided. Can be one of `individual` or `company`.
     */
    account_holder_type: Fpx.AccountHolderType | null;

    /**
     * The customer's bank, if provided. Can be one of `affin_bank`, `agrobank`, `alliance_bank`, `ambank`, `bank_islam`, `bank_muamalat`, `bnp_paribas`, `bank_rakyat`, `bsn`, `cimb`, `citibank`, `hong_leong_bank`, `hsbc`, `kfh`, `maybank2u`, `ocbc`, `public_bank`, `rhb`, `standard_chartered`, `uob`, `deutsche_bank`, `maybank2e`, `mbsb_bank`, `pb_enterprise`, or `bank_of_china`.
     */
    bank: Fpx.Bank;
  }

  export interface Getflex {}

  export interface GiftCard {
    /**
     * The brand of the gift card.
     */
    brand: GiftCard.Brand;

    /**
     * The expiration month of the gift card.
     */
    exp_month: number | null;

    /**
     * The expiration year of the gift card.
     */
    exp_year: number | null;

    /**
     * Uniquely identifies the gift card.
     */
    fingerprint?: string;

    /**
     * The last four digits of the gift card number.
     */
    last4: string | null;
  }

  export interface Giropay {}

  export interface Gopay {}

  export interface Grabpay {}

  export interface IdBankTransfer {
    bank: IdBankTransfer.Bank | null;

    bank_code: string | null;

    bank_name: string | null;

    display_name: string | null;
  }

  export interface Ideal {
    /**
     * The customer's bank, if provided. Can be one of `abn_amro`, `adyen`, `asn_bank`, `bunq`, `buut`, `finom`, `handelsbanken`, `ing`, `knab`, `mollie`, `moneyou`, `n26`, `nn`, `rabobank`, `regiobank`, `revolut`, `sns_bank`, `triodos_bank`, `van_lanschot`, or `yoursafe`.
     */
    bank: Ideal.Bank | null;

    /**
     * The Bank Identifier Code of the customer's bank, if the bank was provided.
     */
    bic: Ideal.Bic | null;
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
     * Contains information about card networks that can be used to process the payment.
     */
    networks: InteracPresent.Networks | null;

    /**
     * The languages that the issuing bank recommends using for localizing any customer-facing text, as read from the card. Referenced from EMV tag 5F2D, data encoded on the card's chip.
     */
    preferred_locales: Array<string> | null;

    /**
     * How card details were read in this transaction.
     */
    read_method: InteracPresent.ReadMethod | null;
  }

  export interface KakaoPay {}

  export interface Klarna {
    /**
     * The customer's date of birth, if provided.
     */
    dob?: Klarna.Dob | null;
  }

  export interface Konbini {}

  export interface KrCard {
    /**
     * The local credit or debit card brand.
     */
    brand: KrCard.Brand | null;

    /**
     * The last four digits of the card. This may not be present for American Express cards.
     */
    last4: string | null;
  }

  export interface Link {
    /**
     * Account owner's email address.
     */
    email: string | null;

    /**
     * [Deprecated] This is a legacy parameter that no longer has any function.
     * @deprecated
     */
    persistent_token?: string;
  }

  export interface MbWay {}

  export interface Merpay {}

  export interface Mobilepay {}

  export interface Multibanco {}

  export interface NaverPay {
    /**
     * Uniquely identifies this particular Naver Pay account. You can use this attribute to check whether two Naver Pay accounts are the same.
     */
    buyer_id: string | null;

    /**
     * Whether to fund this transaction with Naver Pay points or a card.
     */
    funding: NaverPay.Funding;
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
     * Last four digits of the bank account number.
     */
    last4: string;

    /**
     * The suffix of the bank account number.
     */
    suffix: string | null;
  }

  export interface Oxxo {}

  export interface P24 {
    /**
     * The customer's bank, if provided.
     */
    bank: P24.Bank | null;
  }

  export interface PayByBank {}

  export interface Payco {}

  export interface Paynow {}

  export interface Paypal {
    /**
     * Two-letter ISO code representing the buyer's country. Values are provided by PayPal directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.
     */
    country: string | null;

    /**
     * Uniquely identifies this particular PayPal account. You can use this attribute to check whether two PayPal accounts are the same.
     */
    fingerprint?: string | null;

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
     * Owner's verified email. Values are verified or provided by PayPal directly
     * (if supported) at the time of authorization or settlement. They cannot be set or mutated.
     */
    verified_email?: string | null;
  }

  export interface Paypay {}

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
     * The PayID alias for the bank account.
     */
    pay_id: string | null;
  }

  export interface Pix {
    /**
     * Uniquely identifies this particular Pix account. You can use this attribute to check whether two Pix accounts are the same.
     */
    fingerprint?: string | null;
  }

  export interface Promptpay {}

  export interface Qris {}

  export interface RadarOptions {
    /**
     * A [Radar Session](https://docs.stripe.com/radar/radar-session) is a snapshot of the browser metadata and device details that help Radar make more accurate predictions on your payments.
     */
    session?: string;
  }

  export interface RakutenPay {}

  export interface Rechnung {
    dob?: Rechnung.Dob;
  }

  export interface Redaction {
    /**
     * Indicates whether this object and its related objects have been redacted or not.
     */
    status: Redaction.Status;
  }

  export interface RevolutPay {}

  export interface SamsungPay {}

  export interface Satispay {}

  export interface Scalapay {}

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
     * Uniquely identifies this particular bank account. You can use this attribute to check whether two bank accounts are the same.
     */
    fingerprint: string | null;

    /**
     * Information about the object that generated this PaymentMethod.
     */
    generated_from: SepaDebit.GeneratedFrom | null;

    /**
     * Last four characters of the IBAN.
     */
    last4: string | null;
  }

  export interface Sequra {}

  export interface Sezzle {}

  export interface Shopeepay {}

  export interface Sofort {
    /**
     * Two-letter ISO code representing the country the bank account is located in.
     */
    country: string | null;
  }

  export interface StripeBalance {
    /**
     * The connected account ID whose Stripe balance to use as the source of payment
     */
    account?: string | null;
  }

  export interface Sunbit {}

  export interface Swish {}

  export interface Tamara {}

  export interface TossPay {
    /**
     * The buyer identifier provided by NICE for this Toss Pay account, when available.
     */
    buyer_id: string | null;
  }

  export interface Twint {}

  export type Type =
    | 'acss_debit'
    | 'aeon_pay'
    | 'affirm'
    | 'afterpay_clearpay'
    | 'alipay'
    | 'alma'
    | 'amazon_pay'
    | 'au_becs_debit'
    | 'au_pay'
    | 'bacs_debit'
    | 'bancontact'
    | 'billie'
    | 'bizum'
    | 'blik'
    | 'boleto'
    | 'card'
    | 'card_present'
    | 'carecredit'
    | 'cashapp'
    | 'crypto'
    | 'custom'
    | 'customer_balance'
    | 'dbarai'
    | 'eps'
    | 'fpx'
    | 'getflex'
    | 'gift_card'
    | 'giropay'
    | 'gopay'
    | 'grabpay'
    | 'id_bank_transfer'
    | 'ideal'
    | 'interac_present'
    | 'kakao_pay'
    | 'klarna'
    | 'konbini'
    | 'kr_card'
    | 'link'
    | 'mb_way'
    | 'merpay'
    | 'mobilepay'
    | 'multibanco'
    | 'naver_pay'
    | 'nz_bank_account'
    | 'oxxo'
    | 'p24'
    | 'pay_by_bank'
    | 'payco'
    | 'paynow'
    | 'paypal'
    | 'paypay'
    | 'payto'
    | 'pix'
    | 'promptpay'
    | 'qris'
    | 'rakuten_pay'
    | 'rechnung'
    | 'revolut_pay'
    | 'samsung_pay'
    | 'satispay'
    | 'scalapay'
    | 'sepa_debit'
    | 'sequra'
    | 'sezzle'
    | 'shopeepay'
    | 'sofort'
    | 'stripe_balance'
    | 'sunbit'
    | 'swish'
    | 'tamara'
    | 'toss_pay'
    | 'twint'
    | 'upi'
    | 'us_bank_account'
    | 'vipps'
    | 'wechat_pay'
    | 'zip'
    | OtherString;

  export interface Upi {
    /**
     * Customer's unique Virtual Payment Address
     */
    vpa: string | null;
  }

  export interface UsBankAccount {
    /**
     * Account holder type: individual or company.
     */
    account_holder_type: UsBankAccount.AccountHolderType | null;

    /**
     * Account number of the bank account.
     */
    account_number?: string | null;

    /**
     * Account type: checkings or savings. Defaults to checking if omitted.
     */
    account_type: UsBankAccount.AccountType | null;

    /**
     * The name of the bank.
     */
    bank_name: string | null;

    /**
     * The ID of the Financial Connections Account used to create the payment method.
     */
    financial_connections_account: string | null;

    /**
     * Uniquely identifies this particular bank account. You can use this attribute to check whether two bank accounts are the same.
     */
    fingerprint: string | null;

    /**
     * Last four digits of the bank account number.
     */
    last4: string | null;

    /**
     * Contains information about US bank account networks that can be used.
     */
    networks: UsBankAccount.Networks | null;

    /**
     * Routing number of the bank account.
     */
    routing_number: string | null;

    /**
     * Contains information about the future reusability of this PaymentMethod.
     */
    status_details: UsBankAccount.StatusDetails | null;
  }

  export interface Vipps {}

  export interface WechatPay {}

  export interface Zip {}

  export namespace Card {
    export interface Benefits {
      /**
       * Issuer of this benefit card
       */
      issuer: string | null;

      /**
       * Available benefit programs for this card
       */
      programs: Array<string> | null;
    }

    export interface Checks {
      /**
       * If an address line1 was provided, results of the check, one of `pass`, `fail`, `unavailable`, or `unchecked`.
       */
      address_line1_check: string | null;

      /**
       * If an address postal code was provided, results of the check, one of `pass`, `fail`, `unavailable`, or `unchecked`.
       */
      address_postal_code_check: string | null;

      /**
       * If a CVC was provided, results of the check, one of `pass`, `fail`, `unavailable`, or `unchecked`.
       */
      cvc_check: string | null;
    }

    export interface GeneratedFrom {
      /**
       * The charge that created this object.
       */
      charge: string | null;

      /**
       * Transaction-specific details of the payment method used in the payment.
       */
      payment_method_details: GeneratedFrom.PaymentMethodDetails | null;

      /**
       * The ID of the SetupAttempt that generated this PaymentMethod, if any.
       */
      setup_attempt: string | SetupAttempt | null;
    }

    export interface NetworkToken {
      /**
       * Two-digit number representing the network token's expiration month.
       */
      exp_month: number | null;

      /**
       * Four-digit number representing the network token's expiration year.
       */
      exp_year: number | null;

      /**
       * Uniquely identifies this particular network token number.
       */
      fingerprint: string | null;

      /**
       * The last four digits of the network token.
       */
      last4: string | null;

      /**
       * The source integration type of the network token.
       */
      source: NetworkToken.Source | null;

      /**
       * The status of the network token.
       */
      status: NetworkToken.Status | null;
    }

    export interface Networks {
      /**
       * All networks available for selection via [payment_method_options.card.network](https://docs.stripe.com/api/payment_intents/confirm#confirm_payment_intent-payment_method_options-card-network).
       */
      available: Array<string>;

      /**
       * The preferred network for co-branded cards. Can be `cartes_bancaires`, `mastercard`, `visa` or `invalid_preference` if requested network is not valid for the card.
       */
      preferred: string | null;
    }

    export type RegulatedStatus = 'regulated' | 'unregulated' | OtherString;

    export interface ThreeDSecureUsage {
      /**
       * Whether 3D Secure is supported on this card.
       */
      supported: boolean;
    }

    export interface Wallet {
      amex_express_checkout?: Wallet.AmexExpressCheckout;

      apple_pay?: Wallet.ApplePay;

      /**
       * (For tokenized numbers only.) The last four digits of the device account number.
       */
      dynamic_last4: string | null;

      google_pay?: Wallet.GooglePay;

      link?: Wallet.Link;

      masterpass?: Wallet.Masterpass;

      samsung_pay?: Wallet.SamsungPay;

      /**
       * The type of the card wallet, one of `amex_express_checkout`, `apple_pay`, `google_pay`, `masterpass`, `samsung_pay`, `visa_checkout`, or `link`. An additional hash is included on the Wallet subhash with a name matching this value. It contains additional information specific to the card wallet type.
       */
      type: Wallet.Type;

      visa_checkout?: Wallet.VisaCheckout;
    }

    export namespace GeneratedFrom {
      export interface PaymentMethodDetails {
        card_present?: PaymentMethodDetails.CardPresent;

        /**
         * The type of payment method transaction-specific details from the transaction that generated this `card` payment method. Always `card_present`.
         */
        type: string;
      }

      export namespace PaymentMethodDetails {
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
      }
    }

    export namespace NetworkToken {
      export type Source = 'stripe_managed' | 'user_provided' | OtherString;

      export type Status =
        | 'active'
        | 'failed'
        | 'inactive'
        | 'provisioning'
        | 'revoked'
        | OtherString;
    }

    export namespace Wallet {
      export interface AmexExpressCheckout {}

      export interface ApplePay {}

      export interface GooglePay {}

      export interface Link {}

      export interface Masterpass {
        /**
         * Owner's verified billing address. Values are verified or provided by the wallet directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.
         */
        billing_address: Address | null;

        /**
         * Owner's verified email. Values are verified or provided by the wallet directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.
         */
        email: string | null;

        /**
         * Owner's verified full name. Values are verified or provided by the wallet directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.
         */
        name: string | null;

        /**
         * Owner's verified shipping address. Values are verified or provided by the wallet directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.
         */
        shipping_address: Address | null;
      }

      export interface SamsungPay {}

      export type Type =
        | 'amex_express_checkout'
        | 'apple_pay'
        | 'google_pay'
        | 'link'
        | 'masterpass'
        | 'samsung_pay'
        | 'visa_checkout'
        | OtherString;

      export interface VisaCheckout {
        /**
         * Owner's verified billing address. Values are verified or provided by the wallet directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.
         */
        billing_address: Address | null;

        /**
         * Owner's verified email. Values are verified or provided by the wallet directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.
         */
        email: string | null;

        /**
         * Owner's verified full name. Values are verified or provided by the wallet directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.
         */
        name: string | null;

        /**
         * Owner's verified shipping address. Values are verified or provided by the wallet directly (if supported) at the time of authorization or settlement. They cannot be set or mutated.
         */
        shipping_address: Address | null;
      }
    }
  }

  export namespace CardPresent {
    export interface Benefits {
      /**
       * Issuer of this benefit card
       */
      issuer: string | null;

      /**
       * Available benefit programs for this card
       */
      programs: Array<string> | null;
    }

    export interface Networks {
      /**
       * All networks available for selection via [payment_method_options.card.network](https://docs.stripe.com/api/payment_intents/confirm#confirm_payment_intent-payment_method_options-card-network).
       */
      available: Array<string>;

      /**
       * The preferred network for the card.
       */
      preferred: string | null;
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

    export interface Wallet {
      /**
       * The type of mobile wallet, one of `apple_pay`, `google_pay`, `samsung_pay`, or `unknown`.
       */
      type: Wallet.Type;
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

  export namespace Custom {
    export interface Logo {
      /**
       * Content type of the Dashboard-only CustomPaymentMethodType logo.
       */
      content_type: string | null;

      /**
       * URL of the Dashboard-only CustomPaymentMethodType logo.
       */
      url: string;
    }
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
    export type Brand = 'fiserv_valuelink' | 'svs' | OtherString;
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
    export interface Networks {
      /**
       * All networks available for selection via [payment_method_options.card.network](https://docs.stripe.com/api/payment_intents/confirm#confirm_payment_intent-payment_method_options-card-network).
       */
      available: Array<string>;

      /**
       * The preferred network for the card.
       */
      preferred: string | null;
    }

    export type ReadMethod =
      | 'contact_emv'
      | 'contactless_emv'
      | 'contactless_magstripe_mode'
      | 'magnetic_stripe_fallback'
      | 'magnetic_stripe_track2'
      | OtherString;
  }

  export namespace Klarna {
    export interface Dob {
      /**
       * The day of birth, between 1 and 31.
       */
      day: number | null;

      /**
       * The month of birth, between 1 and 12.
       */
      month: number | null;

      /**
       * The four-digit year of birth.
       */
      year: number | null;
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

  export namespace NaverPay {
    export type Funding = 'card' | 'points' | OtherString;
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

  export namespace Rechnung {
    export interface Dob {
      /**
       * The day of birth, between 1 and 31.
       */
      day: number;

      /**
       * The month of birth, between 1 and 12.
       */
      month: number;

      /**
       * The four-digit year of birth.
       */
      year: number;
    }
  }

  export namespace Redaction {
    export type Status = 'processing' | 'redacted' | 'validated' | OtherString;
  }

  export namespace SepaDebit {
    export interface GeneratedFrom {
      /**
       * The ID of the Charge that generated this PaymentMethod, if any.
       */
      charge: string | Charge | null;

      /**
       * The ID of the PaymentMethod that generated this PaymentMethod, if any.
       */
      payment_method?: string | PaymentMethod | null;

      /**
       * The ID of the SetupAttempt that generated this PaymentMethod, if any.
       */
      setup_attempt: string | SetupAttempt | null;
    }
  }

  export namespace UsBankAccount {
    export type AccountHolderType = 'company' | 'individual' | OtherString;

    export type AccountType = 'checking' | 'savings' | OtherString;

    export interface Networks {
      /**
       * The preferred network.
       */
      preferred: string | null;

      /**
       * All supported networks.
       */
      supported: Array<Networks.Supported>;
    }

    export interface StatusDetails {
      blocked?: StatusDetails.Blocked;
    }

    export namespace Networks {
      export type Supported = 'ach' | 'us_domestic_wire' | OtherString;
    }

    export namespace StatusDetails {
      export interface Blocked {
        /**
         * The ACH network code that resulted in this block.
         */
        network_code: Blocked.NetworkCode | null;

        /**
         * The reason why this PaymentMethod's fingerprint has been blocked
         */
        reason: Blocked.Reason | null;
      }

      export namespace Blocked {
        export type NetworkCode =
          | 'R02'
          | 'R03'
          | 'R04'
          | 'R05'
          | 'R07'
          | 'R08'
          | 'R10'
          | 'R11'
          | 'R16'
          | 'R20'
          | 'R29'
          | 'R31'
          | OtherString;

        export type Reason =
          | 'bank_account_closed'
          | 'bank_account_frozen'
          | 'bank_account_invalid_details'
          | 'bank_account_restricted'
          | 'bank_account_unusable'
          | 'debit_not_authorized'
          | 'tokenized_account_number_deactivated'
          | OtherString;
      }
    }
  }
}
export interface PaymentMethodCreateParams {
  /**
   * If this is an `acss_debit` PaymentMethod, this hash contains details about the ACSS Debit payment method.
   */
  acss_debit?: PaymentMethodCreateParams.AcssDebit;

  /**
   * If this is a `aeon_pay` PaymentMethod, this hash contains details about the AEON Pay payment method.
   */
  aeon_pay?: PaymentMethodCreateParams.AeonPay;

  /**
   * If this is an `affirm` PaymentMethod, this hash contains details about the Affirm payment method.
   */
  affirm?: PaymentMethodCreateParams.Affirm;

  /**
   * If this is an `AfterpayClearpay` PaymentMethod, this hash contains details about the AfterpayClearpay payment method.
   */
  afterpay_clearpay?: PaymentMethodCreateParams.AfterpayClearpay;

  /**
   * If this is an `Alipay` PaymentMethod, this hash contains details about the Alipay payment method.
   */
  alipay?: PaymentMethodCreateParams.Alipay;

  /**
   * This field indicates whether this payment method can be shown again to its customer in a checkout flow. Stripe products such as Checkout and Elements use this field to determine whether a payment method can be shown as a saved payment method in a checkout flow. The field defaults to `unspecified`.
   */
  allow_redisplay?: PaymentMethodCreateParams.AllowRedisplay;

  /**
   * If this is an Alma PaymentMethod, this hash contains details about the Alma payment method.
   */
  alma?: PaymentMethodCreateParams.Alma;

  /**
   * If this is an AmazonPay PaymentMethod, this hash contains details about the AmazonPay payment method.
   */
  amazon_pay?: PaymentMethodCreateParams.AmazonPay;

  /**
   * If this is an `au_becs_debit` PaymentMethod, this hash contains details about the bank account.
   */
  au_becs_debit?: PaymentMethodCreateParams.AuBecsDebit;

  /**
   * If this is a `au_pay` PaymentMethod, this hash contains details about the au PAY payment method.
   */
  au_pay?: PaymentMethodCreateParams.AuPay;

  /**
   * If this is a `bacs_debit` PaymentMethod, this hash contains details about the Bacs Direct Debit bank account.
   */
  bacs_debit?: PaymentMethodCreateParams.BacsDebit;

  /**
   * If this is a `bancontact` PaymentMethod, this hash contains details about the Bancontact payment method.
   */
  bancontact?: PaymentMethodCreateParams.Bancontact;

  /**
   * If this is a `billie` PaymentMethod, this hash contains details about the Billie payment method.
   */
  billie?: PaymentMethodCreateParams.Billie;

  /**
   * Billing information associated with the PaymentMethod that may be used or required by particular types of payment methods.
   */
  billing_details?: PaymentMethodCreateParams.BillingDetails;

  /**
   * If this is a `bizum` PaymentMethod, this hash contains details about the Bizum payment method.
   */
  bizum?: PaymentMethodCreateParams.Bizum;

  /**
   * If this is a `blik` PaymentMethod, this hash contains details about the BLIK payment method.
   */
  blik?: PaymentMethodCreateParams.Blik;

  /**
   * If this is a `boleto` PaymentMethod, this hash contains details about the Boleto payment method.
   */
  boleto?: PaymentMethodCreateParams.Boleto;

  /**
   * If this is a `card` PaymentMethod, this hash contains the user's card details. For backwards compatibility, you can alternatively provide a Stripe token (e.g., for Apple Pay, Amex Express Checkout, or legacy Checkout) into the card hash with format `card: {token: "tok_visa"}`. When providing a card number, you must meet the requirements for [PCI compliance](https://stripe.com/docs/security#validating-pci-compliance). We strongly recommend using Stripe.js instead of interacting with this API directly.
   */
  card?: PaymentMethodCreateParams.Card;

  /**
   * If this is a `carecredit` PaymentMethod, this hash contains details about the CareCredit payment method.
   */
  carecredit?: PaymentMethodCreateParams.Carecredit;

  /**
   * If this is a `cashapp` PaymentMethod, this hash contains details about the Cash App Pay payment method.
   */
  cashapp?: PaymentMethodCreateParams.Cashapp;

  /**
   * If this is a Crypto PaymentMethod, this hash contains details about the Crypto payment method.
   */
  crypto?: PaymentMethodCreateParams.Crypto;

  /**
   * If this is a `custom` PaymentMethod, this hash contains details about the Custom payment method.
   */
  custom?: PaymentMethodCreateParams.Custom;

  /**
   * The `Customer` to whom the original PaymentMethod is attached.
   */
  customer?: string;

  /**
   * If this is a `customer_balance` PaymentMethod, this hash contains details about the CustomerBalance payment method.
   */
  customer_balance?: PaymentMethodCreateParams.CustomerBalance;

  /**
   * If this is a `dbarai` PaymentMethod, this hash contains details about the d-Barai payment method.
   */
  dbarai?: PaymentMethodCreateParams.Dbarai;

  /**
   * If this is an `eps` PaymentMethod, this hash contains details about the EPS payment method.
   */
  eps?: PaymentMethodCreateParams.Eps;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * If this is an `fpx` PaymentMethod, this hash contains details about the FPX payment method.
   */
  fpx?: PaymentMethodCreateParams.Fpx;

  /**
   * If this is a `getflex` PaymentMethod, this hash contains details about the GetFlex payment method.
   */
  getflex?: PaymentMethodCreateParams.Getflex;

  /**
   * If this is a `gift_card` PaymentMethod, this hash contains details about the gift card payment method.
   */
  gift_card?: PaymentMethodCreateParams.GiftCard;

  /**
   * If this is a `giropay` PaymentMethod, this hash contains details about the Giropay payment method.
   */
  giropay?: PaymentMethodCreateParams.Giropay;

  /**
   * If this is a Gopay PaymentMethod, this hash contains details about the Gopay payment method.
   */
  gopay?: PaymentMethodCreateParams.Gopay;

  /**
   * If this is a `grabpay` PaymentMethod, this hash contains details about the GrabPay payment method.
   */
  grabpay?: PaymentMethodCreateParams.Grabpay;

  /**
   * If this is an `IdBankTransfer` PaymentMethod, this hash contains details about the IdBankTransfer payment method.
   */
  id_bank_transfer?: PaymentMethodCreateParams.IdBankTransfer;

  /**
   * If this is an `ideal` PaymentMethod, this hash contains details about the iDEAL payment method.
   */
  ideal?: PaymentMethodCreateParams.Ideal;

  /**
   * If this is an `interac_present` PaymentMethod, this hash contains details about the Interac Present payment method.
   */
  interac_present?: PaymentMethodCreateParams.InteracPresent;

  /**
   * If this is a `kakao_pay` PaymentMethod, this hash contains details about the Kakao Pay payment method.
   */
  kakao_pay?: PaymentMethodCreateParams.KakaoPay;

  /**
   * If this is a `klarna` PaymentMethod, this hash contains details about the Klarna payment method.
   */
  klarna?: PaymentMethodCreateParams.Klarna;

  /**
   * If this is a `konbini` PaymentMethod, this hash contains details about the Konbini payment method.
   */
  konbini?: PaymentMethodCreateParams.Konbini;

  /**
   * If this is a `kr_card` PaymentMethod, this hash contains details about the Korean Card payment method.
   */
  kr_card?: PaymentMethodCreateParams.KrCard;

  /**
   * If this is an `Link` PaymentMethod, this hash contains details about the Link payment method (Link is also known as Onelink in the UK).
   */
  link?: PaymentMethodCreateParams.Link;

  /**
   * If this is a MB WAY PaymentMethod, this hash contains details about the MB WAY payment method.
   */
  mb_way?: PaymentMethodCreateParams.MbWay;

  /**
   * If this is a `merpay` PaymentMethod, this hash contains details about the Merpay payment method.
   */
  merpay?: PaymentMethodCreateParams.Merpay;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: MetadataParam;

  /**
   * If this is a `mobilepay` PaymentMethod, this hash contains details about the MobilePay payment method.
   */
  mobilepay?: PaymentMethodCreateParams.Mobilepay;

  /**
   * If this is a `multibanco` PaymentMethod, this hash contains details about the Multibanco payment method.
   */
  multibanco?: PaymentMethodCreateParams.Multibanco;

  /**
   * If this is a `naver_pay` PaymentMethod, this hash contains details about the Naver Pay payment method.
   */
  naver_pay?: PaymentMethodCreateParams.NaverPay;

  /**
   * If this is an nz_bank_account PaymentMethod, this hash contains details about the nz_bank_account payment method.
   */
  nz_bank_account?: PaymentMethodCreateParams.NzBankAccount;

  /**
   * If this is an `oxxo` PaymentMethod, this hash contains details about the OXXO payment method.
   */
  oxxo?: PaymentMethodCreateParams.Oxxo;

  /**
   * If this is a `p24` PaymentMethod, this hash contains details about the P24 payment method.
   */
  p24?: PaymentMethodCreateParams.P24;

  /**
   * If this is a `pay_by_bank` PaymentMethod, this hash contains details about the PayByBank payment method.
   */
  pay_by_bank?: PaymentMethodCreateParams.PayByBank;

  /**
   * If this is a `payco` PaymentMethod, this hash contains details about the PAYCO payment method.
   */
  payco?: PaymentMethodCreateParams.Payco;

  /**
   * The PaymentMethod to share.
   */
  payment_method?: string;

  /**
   * If this is a `paynow` PaymentMethod, this hash contains details about the PayNow payment method.
   */
  paynow?: PaymentMethodCreateParams.Paynow;

  /**
   * If this is a `paypal` PaymentMethod, this hash contains details about the PayPal payment method.
   */
  paypal?: PaymentMethodCreateParams.Paypal;

  /**
   * If this is a `paypay` PaymentMethod, this hash contains details about the PayPay payment method.
   */
  paypay?: PaymentMethodCreateParams.Paypay;

  /**
   * If this is a `payto` PaymentMethod, this hash contains details about the PayTo payment method.
   */
  payto?: PaymentMethodCreateParams.Payto;

  /**
   * If this is a `pix` PaymentMethod, this hash contains details about the Pix payment method.
   */
  pix?: PaymentMethodCreateParams.Pix;

  /**
   * If this is a `promptpay` PaymentMethod, this hash contains details about the PromptPay payment method.
   */
  promptpay?: PaymentMethodCreateParams.Promptpay;

  /**
   * If this is a `qris` PaymentMethod, this hash contains details about the QRIS payment method.
   */
  qris?: PaymentMethodCreateParams.Qris;

  /**
   * Options to configure Radar. See [Radar Session](https://docs.stripe.com/radar/radar-session) for more information.
   */
  radar_options?: PaymentMethodCreateParams.RadarOptions;

  /**
   * If this is a `rakuten_pay` PaymentMethod, this hash contains details about the Rakuten Pay payment method.
   */
  rakuten_pay?: PaymentMethodCreateParams.RakutenPay;

  /**
   * If this is a `rechnung` PaymentMethod, this hash contains details about the Rechnung payment method.
   */
  rechnung?: PaymentMethodCreateParams.Rechnung;

  /**
   * If this is a `revolut_pay` PaymentMethod, this hash contains details about the Revolut Pay payment method.
   */
  revolut_pay?: PaymentMethodCreateParams.RevolutPay;

  /**
   * If this is a `samsung_pay` PaymentMethod, this hash contains details about the SamsungPay payment method.
   */
  samsung_pay?: PaymentMethodCreateParams.SamsungPay;

  /**
   * If this is a `satispay` PaymentMethod, this hash contains details about the Satispay payment method.
   */
  satispay?: PaymentMethodCreateParams.Satispay;

  /**
   * If this is a Scalapay PaymentMethod, this hash contains details about the Scalapay payment method.
   */
  scalapay?: PaymentMethodCreateParams.Scalapay;

  /**
   * If this is a `sepa_debit` PaymentMethod, this hash contains details about the SEPA debit bank account.
   */
  sepa_debit?: PaymentMethodCreateParams.SepaDebit;

  /**
   * If this is a SeQura PaymentMethod, this hash contains details about the SeQura payment method.
   */
  sequra?: PaymentMethodCreateParams.Sequra;

  /**
   * If this is a `sezzle` PaymentMethod, this hash contains details about the Sezzle payment method.
   */
  sezzle?: PaymentMethodCreateParams.Sezzle;

  /**
   * If this is a Shopeepay PaymentMethod, this hash contains details about the Shopeepay payment method.
   */
  shopeepay?: PaymentMethodCreateParams.Shopeepay;

  /**
   * If this is a `sofort` PaymentMethod, this hash contains details about the SOFORT payment method.
   */
  sofort?: PaymentMethodCreateParams.Sofort;

  /**
   * This hash contains details about the Stripe balance payment method.
   */
  stripe_balance?: PaymentMethodCreateParams.StripeBalance;

  /**
   * If this is a `sunbit` PaymentMethod, this hash contains details about the Sunbit payment method.
   */
  sunbit?: PaymentMethodCreateParams.Sunbit;

  /**
   * If this is a `swish` PaymentMethod, this hash contains details about the Swish payment method.
   */
  swish?: PaymentMethodCreateParams.Swish;

  /**
   * If this is a `tamara` PaymentMethod, this hash contains details about the Tamara payment method.
   */
  tamara?: PaymentMethodCreateParams.Tamara;

  /**
   * If this is a `toss_pay` PaymentMethod, this hash contains details about the Toss Pay payment method.
   */
  toss_pay?: PaymentMethodCreateParams.TossPay;

  /**
   * If this is a TWINT PaymentMethod, this hash contains details about the TWINT payment method.
   */
  twint?: PaymentMethodCreateParams.Twint;

  /**
   * The type of the PaymentMethod. An additional hash is included on the PaymentMethod with a name matching this value. It contains additional information specific to the PaymentMethod type.
   */
  type?: PaymentMethodCreateParams.Type;

  /**
   * If this is a `upi` PaymentMethod, this hash contains details about the UPI payment method.
   */
  upi?: PaymentMethodCreateParams.Upi;

  /**
   * If this is an `us_bank_account` PaymentMethod, this hash contains details about the US bank account payment method.
   */
  us_bank_account?: PaymentMethodCreateParams.UsBankAccount;

  /**
   * If this is a `vipps` PaymentMethod, this hash contains details about the Vipps payment method.
   */
  vipps?: PaymentMethodCreateParams.Vipps;

  /**
   * If this is an `wechat_pay` PaymentMethod, this hash contains details about the wechat_pay payment method.
   */
  wechat_pay?: PaymentMethodCreateParams.WechatPay;

  /**
   * If this is a `zip` PaymentMethod, this hash contains details about the Zip payment method.
   */
  zip?: PaymentMethodCreateParams.Zip;
}
export namespace PaymentMethodCreateParams {
  export interface AcssDebit {
    /**
     * Customer's bank account number.
     */
    account_number: string;

    /**
     * Institution number of the customer's bank.
     */
    institution_number: string;

    /**
     * Transit number of the customer's bank.
     */
    transit_number: string;
  }

  export interface AeonPay {}

  export interface Affirm {}

  export interface AfterpayClearpay {}

  export interface Alipay {}

  export type AllowRedisplay =
    | 'always'
    | 'limited'
    | 'unspecified'
    | OtherString;

  export interface Alma {}

  export interface AmazonPay {}

  export interface AuBecsDebit {
    /**
     * The account number for the bank account.
     */
    account_number: string;

    /**
     * Bank-State-Branch number of the bank account.
     */
    bsb_number: string;
  }

  export interface AuPay {}

  export interface BacsDebit {
    /**
     * Account number of the bank account that the funds will be debited from.
     */
    account_number?: string;

    /**
     * Sort code of the bank account. (e.g., `10-20-30`)
     */
    sort_code?: string;
  }

  export interface Bancontact {}

  export interface Billie {}

  export interface BillingDetails {
    /**
     * Billing address.
     */
    address?: Emptyable<AddressParam>;

    /**
     * Email address.
     */
    email?: Emptyable<string>;

    /**
     * Full name.
     */
    name?: Emptyable<string>;

    /**
     * Billing phone number (including extension).
     */
    phone?: Emptyable<string>;

    /**
     * Taxpayer identification number. Used only for transactions between LATAM buyers and non-LATAM sellers.
     */
    tax_id?: string;
  }

  export interface Bizum {}

  export interface Blik {}

  export interface Boleto {
    /**
     * The tax ID of the customer (CPF for individual consumers or CNPJ for businesses consumers)
     */
    tax_id: string;
  }

  export interface Card {
    /**
     * The card's CVC. It is highly recommended to always include this value.
     */
    cvc?: string;

    /**
     * Two-digit number representing the card's expiration month.
     */
    exp_month?: number;

    /**
     * Four-digit number representing the card's expiration year.
     */
    exp_year?: number;

    /**
     * The last 4 digits of the underlying card. Required if `number` is not provided, since Stripe can't derive the last 4 digits from a network token alone.
     */
    last4?: string;

    /**
     * Credentials for an externally managed network token. If provided without `number`, this card is network token-only. If provided alongside `number`, Stripe can use the underlying card number, including as a fallback.
     */
    network_token?: Card.NetworkToken;

    /**
     * Contains information about card networks used to process the payment.
     */
    networks?: Card.Networks;

    /**
     * The card number, as a string without any separators.
     */
    number?: string;

    /**
     * For backwards compatibility, you can alternatively provide a Stripe token (e.g., for Apple Pay, Amex Express Checkout, or legacy Checkout) into the card hash with format card: {token: "tok_visa"}.
     */
    token?: string;
  }

  export interface Carecredit {}

  export interface Cashapp {}

  export interface Crypto {}

  export interface Custom {
    /**
     * ID of the Dashboard-only CustomPaymentMethodType. This field is used by Stripe products' internal code to support CPMs.
     */
    type: string;
  }

  export interface CustomerBalance {}

  export interface Dbarai {}

  export interface Eps {
    /**
     * The customer's bank.
     */
    bank?: Eps.Bank;
  }

  export interface Fpx {
    /**
     * Account holder type for FPX transaction
     */
    account_holder_type?: Fpx.AccountHolderType;

    /**
     * The customer's bank.
     */
    bank: Fpx.Bank;
  }

  export interface Getflex {}

  export interface GiftCard {
    /**
     * The gift card ID to redeem
     */
    gift_card: string;
  }

  export interface Giropay {}

  export interface Gopay {}

  export interface Grabpay {}

  export interface IdBankTransfer {
    /**
     * Bank where the account is held.
     */
    bank?: IdBankTransfer.Bank;
  }

  export interface Ideal {
    /**
     * The customer's bank. Only use this parameter for existing customers. Don't use it for new customers.
     */
    bank?: Ideal.Bank;
  }

  export interface InteracPresent {}

  export interface KakaoPay {}

  export interface Klarna {
    /**
     * Customer's date of birth
     */
    dob?: Klarna.Dob;
  }

  export interface Konbini {}

  export interface KrCard {}

  export interface Link {}

  export interface MbWay {}

  export interface Merpay {}

  export interface Mobilepay {}

  export interface Multibanco {}

  export interface NaverPay {
    /**
     * Whether to use Naver Pay points or a card to fund this transaction. If not provided, this defaults to `card`.
     */
    funding?: NaverPay.Funding;
  }

  export interface NzBankAccount {
    /**
     * The name on the bank account. Only required if the account holder name is different from the name of the authorized signatory collected in the PaymentMethod's billing details.
     */
    account_holder_name?: string;

    /**
     * The account number for the bank account.
     */
    account_number: string;

    /**
     * The numeric code for the bank account's bank.
     */
    bank_code: string;

    /**
     * The numeric code for the bank account's bank branch.
     */
    branch_code: string;

    reference?: string;

    /**
     * The suffix of the bank account number.
     */
    suffix: string;
  }

  export interface Oxxo {}

  export interface P24 {
    /**
     * The customer's bank.
     */
    bank?: P24.Bank;
  }

  export interface PayByBank {}

  export interface Payco {}

  export interface Paynow {}

  export interface Paypal {}

  export interface Paypay {}

  export interface Payto {
    /**
     * The account number for the bank account.
     */
    account_number?: string;

    /**
     * Bank-State-Branch number of the bank account.
     */
    bsb_number?: string;

    /**
     * The PayID alias for the bank account.
     */
    pay_id?: string;
  }

  export interface Pix {}

  export interface Promptpay {}

  export interface Qris {}

  export interface RadarOptions {
    /**
     * A [Radar Session](https://docs.stripe.com/radar/radar-session) is a snapshot of the browser metadata and device details that help Radar make more accurate predictions on your payments.
     */
    session?: string;
  }

  export interface RakutenPay {}

  export interface Rechnung {
    /**
     * Customer's date of birth
     */
    dob: Rechnung.Dob;
  }

  export interface RevolutPay {}

  export interface SamsungPay {}

  export interface Satispay {}

  export interface Scalapay {}

  export interface SepaDebit {
    /**
     * IBAN of the bank account.
     */
    iban: string;
  }

  export interface Sequra {}

  export interface Sezzle {}

  export interface Shopeepay {}

  export interface Sofort {
    /**
     * Two-letter ISO code representing the country the bank account is located in.
     */
    country: Sofort.Country;
  }

  export interface StripeBalance {
    /**
     * The connected account ID whose Stripe balance to use as the source of payment
     */
    account?: string;
  }

  export interface Sunbit {}

  export interface Swish {}

  export interface Tamara {}

  export interface TossPay {}

  export interface Twint {}

  export type Type =
    | 'acss_debit'
    | 'aeon_pay'
    | 'affirm'
    | 'afterpay_clearpay'
    | 'alipay'
    | 'alma'
    | 'amazon_pay'
    | 'au_becs_debit'
    | 'au_pay'
    | 'bacs_debit'
    | 'bancontact'
    | 'billie'
    | 'bizum'
    | 'blik'
    | 'boleto'
    | 'card'
    | 'carecredit'
    | 'cashapp'
    | 'crypto'
    | 'custom'
    | 'customer_balance'
    | 'dbarai'
    | 'eps'
    | 'fpx'
    | 'getflex'
    | 'gift_card'
    | 'giropay'
    | 'gopay'
    | 'grabpay'
    | 'id_bank_transfer'
    | 'ideal'
    | 'kakao_pay'
    | 'klarna'
    | 'konbini'
    | 'kr_card'
    | 'link'
    | 'mb_way'
    | 'merpay'
    | 'mobilepay'
    | 'multibanco'
    | 'naver_pay'
    | 'nz_bank_account'
    | 'oxxo'
    | 'p24'
    | 'pay_by_bank'
    | 'payco'
    | 'paynow'
    | 'paypal'
    | 'paypay'
    | 'payto'
    | 'pix'
    | 'promptpay'
    | 'qris'
    | 'rakuten_pay'
    | 'rechnung'
    | 'revolut_pay'
    | 'samsung_pay'
    | 'satispay'
    | 'scalapay'
    | 'sepa_debit'
    | 'sequra'
    | 'sezzle'
    | 'shopeepay'
    | 'sofort'
    | 'stripe_balance'
    | 'sunbit'
    | 'swish'
    | 'tamara'
    | 'toss_pay'
    | 'twint'
    | 'upi'
    | 'us_bank_account'
    | 'vipps'
    | 'wechat_pay'
    | 'zip'
    | OtherString;

  export interface Upi {
    /**
     * Configuration options for setting up an eMandate
     */
    mandate_options?: Upi.MandateOptions;
  }

  export interface UsBankAccount {
    /**
     * Account holder type: individual or company.
     */
    account_holder_type?: UsBankAccount.AccountHolderType;

    /**
     * Account number of the bank account.
     */
    account_number?: string;

    /**
     * Account type: checkings or savings. Defaults to checking if omitted.
     */
    account_type?: UsBankAccount.AccountType;

    /**
     * An external token used to create a payment method.
     */
    external_token?: UsBankAccount.ExternalToken;

    /**
     * The ID of a Financial Connections Account to use as a payment method.
     */
    financial_connections_account?: string;

    /**
     * Routing number of the bank account.
     */
    routing_number?: string;

    /**
     * The ID of a bank account [Token](https://docs.stripe.com/api/tokens/object) to use as a payment method.
     */
    token?: string;
  }

  export interface Vipps {}

  export interface WechatPay {}

  export interface Zip {}

  export namespace Card {
    export interface NetworkToken {
      /**
       * Two-digit number representing the card's expiration month.
       */
      exp_month?: number;

      /**
       * Four-digit number representing the card's expiration year.
       */
      exp_year?: number;

      /**
       * The card number, as a string without any separators.
       */
      number?: string;

      /**
       * Payment Account Reference
       */
      payment_account_reference?: string;
    }

    export interface Networks {
      /**
       * The customer's preferred card network for co-branded cards. Supports `cartes_bancaires`, `mastercard`, or `visa`. Selection of a network that does not apply to the card will be stored as `invalid_preference` on the card.
       */
      preferred?: Networks.Preferred;
    }

    export namespace Networks {
      export type Preferred =
        | 'cartes_bancaires'
        | 'mastercard'
        | 'visa'
        | OtherString;
    }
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
  }

  export namespace Klarna {
    export interface Dob {
      /**
       * The day of birth, between 1 and 31.
       */
      day: number;

      /**
       * The month of birth, between 1 and 12.
       */
      month: number;

      /**
       * The four-digit year of birth.
       */
      year: number;
    }
  }

  export namespace NaverPay {
    export type Funding = 'card' | 'points' | OtherString;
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

  export namespace Rechnung {
    export interface Dob {
      /**
       * The day of birth, between 1 and 31.
       */
      day: number;

      /**
       * The month of birth, between 1 and 12.
       */
      month: number;

      /**
       * The four-digit year of birth.
       */
      year: number;
    }
  }

  export namespace Sofort {
    export type Country = 'AT' | 'BE' | 'DE' | 'ES' | 'IT' | 'NL' | OtherString;
  }

  export namespace Upi {
    export interface MandateOptions {
      /**
       * Amount to be charged for future payments.
       */
      amount?: number;

      /**
       * One of `fixed` or `maximum`. If `fixed`, the `amount` param refers to the exact amount to be charged in future payments. If `maximum`, the amount charged can be up to the value passed for the `amount` param.
       */
      amount_type?: MandateOptions.AmountType;

      /**
       * A description of the mandate or subscription that is meant to be displayed to the customer.
       */
      description?: string;

      /**
       * End date of the mandate or subscription.
       */
      end_date?: number;
    }

    export namespace MandateOptions {
      export type AmountType = 'fixed' | 'maximum' | OtherString;
    }
  }

  export namespace UsBankAccount {
    export type AccountHolderType = 'company' | 'individual' | OtherString;

    export type AccountType = 'checking' | 'savings' | OtherString;

    export interface ExternalToken {
      /**
       * The Plaid processor token to use for this bank account.
       */
      plaid_processor_token?: string;

      /**
       * The type of external token.
       */
      type: ExternalToken.Type;
    }

    export namespace ExternalToken {
      export type Type = 'plaid_processor_token' | OtherString;
    }
  }
}
export interface PaymentMethodRetrieveParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface PaymentMethodUpdateParams {
  /**
   * This field indicates whether this payment method can be shown again to its customer in a checkout flow. Stripe products such as Checkout and Elements use this field to determine whether a payment method can be shown as a saved payment method in a checkout flow. The field defaults to `unspecified`.
   */
  allow_redisplay?: PaymentMethodUpdateParams.AllowRedisplay;

  /**
   * Billing information associated with the PaymentMethod that may be used or required by particular types of payment methods.
   */
  billing_details?: PaymentMethodUpdateParams.BillingDetails;

  /**
   * If this is a `card` PaymentMethod, this hash contains the user's card details.
   */
  card?: PaymentMethodUpdateParams.Card;

  /**
   * If this is a `custom` PaymentMethod, this hash contains details about the Custom payment method.
   */
  custom?: PaymentMethodUpdateParams.Custom;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: Emptyable<MetadataParam>;

  /**
   * If this is an `us_bank_account` PaymentMethod, this hash contains details about the US bank account payment method.
   */
  us_bank_account?: PaymentMethodUpdateParams.UsBankAccount;
}
export namespace PaymentMethodUpdateParams {
  export type AllowRedisplay =
    | 'always'
    | 'limited'
    | 'unspecified'
    | OtherString;

  export interface BillingDetails {
    /**
     * Billing address.
     */
    address?: Emptyable<AddressParam>;

    /**
     * Email address.
     */
    email?: Emptyable<string>;

    /**
     * Full name.
     */
    name?: Emptyable<string>;

    /**
     * Billing phone number (including extension).
     */
    phone?: Emptyable<string>;

    /**
     * Taxpayer identification number. Used only for transactions between LATAM buyers and non-LATAM sellers.
     */
    tax_id?: string;
  }

  export interface Card {
    /**
     * Two-digit number representing the card's expiration month.
     */
    exp_month?: number;

    /**
     * Four-digit number representing the card's expiration year.
     */
    exp_year?: number;

    /**
     * Updates the network token's expiration. The network token number can't be updated; create a new PaymentMethod instead.
     */
    network_token?: Card.NetworkToken;

    /**
     * Contains information about card networks used to process the payment.
     */
    networks?: Card.Networks;
  }

  export interface Custom {
    /**
     * A reference to an external payment method, such as a PayPal Billing Agreement ID.
     */
    payment_method_reference?: string;

    /**
     * Indicates whether the payment method supports off-session payments.
     */
    usage?: 'off_session';
  }

  export interface UsBankAccount {
    /**
     * Bank account holder type.
     */
    account_holder_type?: UsBankAccount.AccountHolderType;

    /**
     * Bank account type.
     */
    account_type?: UsBankAccount.AccountType;
  }

  export namespace Card {
    export interface NetworkToken {
      /**
       * Two-digit number representing the card's expiration month.
       */
      exp_month?: number;

      /**
       * Four-digit number representing the card's expiration year.
       */
      exp_year?: number;
    }

    export interface Networks {
      /**
       * The customer's preferred card network for co-branded cards. Supports `cartes_bancaires`, `mastercard`, or `visa`. Selection of a network that does not apply to the card will be stored as `invalid_preference` on the card.
       */
      preferred?: Emptyable<Networks.Preferred>;
    }

    export namespace Networks {
      export type Preferred =
        | 'cartes_bancaires'
        | 'mastercard'
        | 'visa'
        | OtherString;
    }
  }

  export namespace UsBankAccount {
    export type AccountHolderType = 'company' | 'individual' | OtherString;

    export type AccountType = 'checking' | 'savings' | OtherString;
  }
}
export interface PaymentMethodListParams extends PaginationParams {
  /**
   * This field indicates whether this payment method can be shown again to its customer in a checkout flow. Stripe products such as Checkout and Elements use this field to determine whether a payment method can be shown as a saved payment method in a checkout flow.
   */
  allow_redisplay?: PaymentMethodListParams.AllowRedisplay;

  /**
   * The ID of the customer whose PaymentMethods will be retrieved.
   */
  customer?: string;

  /**
   * The ID of the Account whose PaymentMethods will be retrieved.
   */
  customer_account?: string;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Filters the list by the object `type` field. Unfiltered, the list returns all payment method types except `custom`. If your integration expects only one type of payment method in the response, specify that type value in the request to reduce your payload.
   */
  type?: PaymentMethodListParams.Type;
}
export namespace PaymentMethodListParams {
  export type AllowRedisplay =
    | 'always'
    | 'limited'
    | 'unspecified'
    | OtherString;

  export type Type =
    | 'acss_debit'
    | 'aeon_pay'
    | 'affirm'
    | 'afterpay_clearpay'
    | 'alipay'
    | 'alma'
    | 'amazon_pay'
    | 'au_becs_debit'
    | 'au_pay'
    | 'bacs_debit'
    | 'bancontact'
    | 'billie'
    | 'bizum'
    | 'blik'
    | 'boleto'
    | 'card'
    | 'carecredit'
    | 'cashapp'
    | 'crypto'
    | 'custom'
    | 'customer_balance'
    | 'dbarai'
    | 'eps'
    | 'fpx'
    | 'getflex'
    | 'gift_card'
    | 'giropay'
    | 'gopay'
    | 'grabpay'
    | 'id_bank_transfer'
    | 'ideal'
    | 'kakao_pay'
    | 'klarna'
    | 'konbini'
    | 'kr_card'
    | 'link'
    | 'mb_way'
    | 'merpay'
    | 'mobilepay'
    | 'multibanco'
    | 'naver_pay'
    | 'nz_bank_account'
    | 'oxxo'
    | 'p24'
    | 'pay_by_bank'
    | 'payco'
    | 'paynow'
    | 'paypal'
    | 'paypay'
    | 'payto'
    | 'pix'
    | 'promptpay'
    | 'qris'
    | 'rakuten_pay'
    | 'rechnung'
    | 'revolut_pay'
    | 'samsung_pay'
    | 'satispay'
    | 'scalapay'
    | 'sepa_debit'
    | 'sequra'
    | 'sezzle'
    | 'shopeepay'
    | 'sofort'
    | 'stripe_balance'
    | 'sunbit'
    | 'swish'
    | 'tamara'
    | 'toss_pay'
    | 'twint'
    | 'upi'
    | 'us_bank_account'
    | 'vipps'
    | 'wechat_pay'
    | 'zip'
    | OtherString;
}
export interface PaymentMethodAttachParams {
  /**
   * The ID of the customer to which to attach the PaymentMethod.
   */
  customer?: string;

  /**
   * The ID of the Account representing the customer to which to attach the PaymentMethod.
   */
  customer_account?: string;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface PaymentMethodCheckBalanceParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface PaymentMethodDetachParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface PaymentMethodSerializeBatchAttachParams {}
