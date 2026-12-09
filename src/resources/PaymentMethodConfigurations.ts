// File generated from our OpenAPI spec

import {StripeResource} from '../StripeResource.js';
import {OtherString, PaginationParams, Emptyable} from '../shared.js';
import {RequestOptions, ApiListPromise, Response} from '../lib.js';

export class PaymentMethodConfigurationResource extends StripeResource {
  /**
   * List payment method configurations
   */
  list(
    params?: PaymentMethodConfigurationListParams,
    options?: RequestOptions
  ): ApiListPromise<PaymentMethodConfiguration> {
    return this._makeRequest(
      'GET',
      '/v1/payment_method_configurations',
      params,
      options,
      {
        methodType: 'list',
      }
    ) as any;
  }
  /**
   * Creates a payment method configuration
   */
  create(
    params?: PaymentMethodConfigurationCreateParams,
    options?: RequestOptions
  ): Promise<Response<PaymentMethodConfiguration>> {
    return this._makeRequest(
      'POST',
      '/v1/payment_method_configurations',
      params,
      options
    ) as any;
  }
  /**
   * Retrieve payment method configuration
   */
  retrieve(
    id: string,
    params?: PaymentMethodConfigurationRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<PaymentMethodConfiguration>> {
    return this._makeRequest(
      'GET',
      `/v1/payment_method_configurations/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Update payment method configuration
   */
  update(
    id: string,
    params?: PaymentMethodConfigurationUpdateParams,
    options?: RequestOptions
  ): Promise<Response<PaymentMethodConfiguration>> {
    return this._makeRequest(
      'POST',
      `/v1/payment_method_configurations/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
}
export interface PaymentMethodConfiguration {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'payment_method_configuration';

  acss_debit?: PaymentMethodConfiguration.AcssDebit;

  /**
   * Whether the configuration can be used for new payments.
   */
  active: boolean;

  aeon_pay?: PaymentMethodConfiguration.AeonPay;

  affirm?: PaymentMethodConfiguration.Affirm;

  afterpay_clearpay?: PaymentMethodConfiguration.AfterpayClearpay;

  alipay?: PaymentMethodConfiguration.Alipay;

  alma?: PaymentMethodConfiguration.Alma;

  amazon_pay?: PaymentMethodConfiguration.AmazonPay;

  apple_pay?: PaymentMethodConfiguration.ApplePay;

  /**
   * For child configs, the Connect application associated with the configuration.
   */
  application: string | null;

  au_becs_debit?: PaymentMethodConfiguration.AuBecsDebit;

  au_pay?: PaymentMethodConfiguration.AuPay;

  bacs_debit?: PaymentMethodConfiguration.BacsDebit;

  bancontact?: PaymentMethodConfiguration.Bancontact;

  billie?: PaymentMethodConfiguration.Billie;

  bizum?: PaymentMethodConfiguration.Bizum;

  blik?: PaymentMethodConfiguration.Blik;

  boleto?: PaymentMethodConfiguration.Boleto;

  card?: PaymentMethodConfiguration.Card;

  carecredit?: PaymentMethodConfiguration.Carecredit;

  cartes_bancaires?: PaymentMethodConfiguration.CartesBancaires;

  cashapp?: PaymentMethodConfiguration.Cashapp;

  crypto?: PaymentMethodConfiguration.Crypto;

  customer_balance?: PaymentMethodConfiguration.CustomerBalance;

  dbarai?: PaymentMethodConfiguration.Dbarai;

  eps?: PaymentMethodConfiguration.Eps;

  fpx?: PaymentMethodConfiguration.Fpx;

  getflex?: PaymentMethodConfiguration.Getflex;

  giropay?: PaymentMethodConfiguration.Giropay;

  google_pay?: PaymentMethodConfiguration.GooglePay;

  gopay?: PaymentMethodConfiguration.Gopay;

  grabpay?: PaymentMethodConfiguration.Grabpay;

  id_bank_transfer?: PaymentMethodConfiguration.IdBankTransfer;

  ideal?: PaymentMethodConfiguration.Ideal;

  /**
   * The default configuration is used whenever a payment method configuration is not specified.
   */
  is_default: boolean;

  jcb?: PaymentMethodConfiguration.Jcb;

  kakao_pay?: PaymentMethodConfiguration.KakaoPay;

  klarna?: PaymentMethodConfiguration.Klarna;

  konbini?: PaymentMethodConfiguration.Konbini;

  kr_card?: PaymentMethodConfiguration.KrCard;

  link?: PaymentMethodConfiguration.Link;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  mb_way?: PaymentMethodConfiguration.MbWay;

  merpay?: PaymentMethodConfiguration.Merpay;

  mobilepay?: PaymentMethodConfiguration.Mobilepay;

  multibanco?: PaymentMethodConfiguration.Multibanco;

  /**
   * The configuration's name.
   */
  name: string;

  naver_pay?: PaymentMethodConfiguration.NaverPay;

  nz_bank_account?: PaymentMethodConfiguration.NzBankAccount;

  oxxo?: PaymentMethodConfiguration.Oxxo;

  p24?: PaymentMethodConfiguration.P24;

  /**
   * For child configs, the configuration's parent configuration.
   */
  parent: string | null;

  pay_by_bank?: PaymentMethodConfiguration.PayByBank;

  payco?: PaymentMethodConfiguration.Payco;

  paynow?: PaymentMethodConfiguration.Paynow;

  paypal?: PaymentMethodConfiguration.Paypal;

  paypay?: PaymentMethodConfiguration.Paypay;

  payto?: PaymentMethodConfiguration.Payto;

  pix?: PaymentMethodConfiguration.Pix;

  promptpay?: PaymentMethodConfiguration.Promptpay;

  qris?: PaymentMethodConfiguration.Qris;

  rakuten_pay?: PaymentMethodConfiguration.RakutenPay;

  revolut_pay?: PaymentMethodConfiguration.RevolutPay;

  samsung_pay?: PaymentMethodConfiguration.SamsungPay;

  satispay?: PaymentMethodConfiguration.Satispay;

  scalapay?: PaymentMethodConfiguration.Scalapay;

  sepa_debit?: PaymentMethodConfiguration.SepaDebit;

  sequra?: PaymentMethodConfiguration.Sequra;

  sezzle?: PaymentMethodConfiguration.Sezzle;

  shopeepay?: PaymentMethodConfiguration.Shopeepay;

  sofort?: PaymentMethodConfiguration.Sofort;

  sunbit?: PaymentMethodConfiguration.Sunbit;

  swish?: PaymentMethodConfiguration.Swish;

  toss_pay?: PaymentMethodConfiguration.TossPay;

  twint?: PaymentMethodConfiguration.Twint;

  upi?: PaymentMethodConfiguration.Upi;

  us_bank_account?: PaymentMethodConfiguration.UsBankAccount;

  vipps?: PaymentMethodConfiguration.Vipps;

  wechat_pay?: PaymentMethodConfiguration.WechatPay;

  zip?: PaymentMethodConfiguration.Zip;
}
export namespace PaymentMethodConfiguration {
  export interface AcssDebit {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: AcssDebit.DisplayPreference;
  }

  export interface AeonPay {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: AeonPay.DisplayPreference;
  }

  export interface Affirm {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Affirm.DisplayPreference;
  }

  export interface AfterpayClearpay {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: AfterpayClearpay.DisplayPreference;
  }

  export interface Alipay {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Alipay.DisplayPreference;
  }

  export interface Alma {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Alma.DisplayPreference;
  }

  export interface AmazonPay {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: AmazonPay.DisplayPreference;
  }

  export interface ApplePay {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: ApplePay.DisplayPreference;
  }

  export interface AuBecsDebit {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: AuBecsDebit.DisplayPreference;
  }

  export interface AuPay {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: AuPay.DisplayPreference;
  }

  export interface BacsDebit {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: BacsDebit.DisplayPreference;
  }

  export interface Bancontact {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Bancontact.DisplayPreference;
  }

  export interface Billie {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Billie.DisplayPreference;
  }

  export interface Bizum {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Bizum.DisplayPreference;
  }

  export interface Blik {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Blik.DisplayPreference;
  }

  export interface Boleto {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Boleto.DisplayPreference;
  }

  export interface Card {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Card.DisplayPreference;
  }

  export interface Carecredit {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Carecredit.DisplayPreference;
  }

  export interface CartesBancaires {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: CartesBancaires.DisplayPreference;
  }

  export interface Cashapp {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Cashapp.DisplayPreference;
  }

  export interface Crypto {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Crypto.DisplayPreference;
  }

  export interface CustomerBalance {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: CustomerBalance.DisplayPreference;
  }

  export interface Dbarai {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Dbarai.DisplayPreference;
  }

  export interface Eps {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Eps.DisplayPreference;
  }

  export interface Fpx {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Fpx.DisplayPreference;
  }

  export interface Getflex {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Getflex.DisplayPreference;
  }

  export interface Giropay {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Giropay.DisplayPreference;
  }

  export interface GooglePay {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: GooglePay.DisplayPreference;
  }

  export interface Gopay {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Gopay.DisplayPreference;
  }

  export interface Grabpay {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Grabpay.DisplayPreference;
  }

  export interface IdBankTransfer {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: IdBankTransfer.DisplayPreference;
  }

  export interface Ideal {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Ideal.DisplayPreference;
  }

  export interface Jcb {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Jcb.DisplayPreference;
  }

  export interface KakaoPay {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: KakaoPay.DisplayPreference;
  }

  export interface Klarna {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Klarna.DisplayPreference;
  }

  export interface Konbini {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Konbini.DisplayPreference;
  }

  export interface KrCard {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: KrCard.DisplayPreference;
  }

  export interface Link {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Link.DisplayPreference;
  }

  export interface MbWay {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: MbWay.DisplayPreference;
  }

  export interface Merpay {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Merpay.DisplayPreference;
  }

  export interface Mobilepay {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Mobilepay.DisplayPreference;
  }

  export interface Multibanco {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Multibanco.DisplayPreference;
  }

  export interface NaverPay {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: NaverPay.DisplayPreference;
  }

  export interface NzBankAccount {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: NzBankAccount.DisplayPreference;
  }

  export interface Oxxo {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Oxxo.DisplayPreference;
  }

  export interface P24 {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: P24.DisplayPreference;
  }

  export interface PayByBank {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: PayByBank.DisplayPreference;
  }

  export interface Payco {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Payco.DisplayPreference;
  }

  export interface Paynow {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Paynow.DisplayPreference;
  }

  export interface Paypal {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Paypal.DisplayPreference;
  }

  export interface Paypay {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Paypay.DisplayPreference;
  }

  export interface Payto {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Payto.DisplayPreference;
  }

  export interface Pix {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Pix.DisplayPreference;
  }

  export interface Promptpay {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Promptpay.DisplayPreference;
  }

  export interface Qris {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Qris.DisplayPreference;
  }

  export interface RakutenPay {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: RakutenPay.DisplayPreference;
  }

  export interface RevolutPay {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: RevolutPay.DisplayPreference;
  }

  export interface SamsungPay {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: SamsungPay.DisplayPreference;
  }

  export interface Satispay {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Satispay.DisplayPreference;
  }

  export interface Scalapay {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Scalapay.DisplayPreference;
  }

  export interface SepaDebit {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: SepaDebit.DisplayPreference;
  }

  export interface Sequra {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Sequra.DisplayPreference;
  }

  export interface Sezzle {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Sezzle.DisplayPreference;
  }

  export interface Shopeepay {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Shopeepay.DisplayPreference;
  }

  export interface Sofort {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Sofort.DisplayPreference;
  }

  export interface Sunbit {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Sunbit.DisplayPreference;
  }

  export interface Swish {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Swish.DisplayPreference;
  }

  export interface TossPay {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: TossPay.DisplayPreference;
  }

  export interface Twint {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Twint.DisplayPreference;
  }

  export interface Upi {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Upi.DisplayPreference;
  }

  export interface UsBankAccount {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: UsBankAccount.DisplayPreference;
  }

  export interface Vipps {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Vipps.DisplayPreference;
  }

  export interface WechatPay {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: WechatPay.DisplayPreference;
  }

  export interface Zip {
    /**
     * Whether this payment method may be offered at checkout. True if `display_preference` is `on` and the payment method's capability is active.
     */
    available: boolean;

    display_preference: Zip.DisplayPreference;
  }

  export namespace AcssDebit {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace AeonPay {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Affirm {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace AfterpayClearpay {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Alipay {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Alma {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace AmazonPay {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace ApplePay {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace AuBecsDebit {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace AuPay {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace BacsDebit {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Bancontact {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Billie {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Bizum {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Blik {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Boleto {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Card {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Carecredit {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace CartesBancaires {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Cashapp {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Crypto {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace CustomerBalance {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Dbarai {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Eps {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Fpx {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Getflex {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Giropay {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace GooglePay {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Gopay {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Grabpay {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace IdBankTransfer {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Ideal {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Jcb {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace KakaoPay {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Klarna {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Konbini {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace KrCard {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Link {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace MbWay {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Merpay {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Mobilepay {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Multibanco {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace NaverPay {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace NzBankAccount {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Oxxo {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace P24 {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace PayByBank {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Payco {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Paynow {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Paypal {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Paypay {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Payto {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Pix {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Promptpay {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Qris {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace RakutenPay {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace RevolutPay {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace SamsungPay {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Satispay {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Scalapay {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace SepaDebit {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Sequra {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Sezzle {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Shopeepay {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Sofort {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Sunbit {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Swish {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace TossPay {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Twint {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Upi {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace UsBankAccount {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Vipps {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace WechatPay {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }

  export namespace Zip {
    export interface DisplayPreference {
      /**
       * For child configs, whether or not the account's preference will be observed. If `false`, the parent configuration's default is used.
       */
      overridable: boolean | null;

      /**
       * The account's display preference.
       */
      preference: DisplayPreference.Preference;

      /**
       * The effective display preference value.
       */
      value: DisplayPreference.Value;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;

      export type Value = 'off' | 'on' | OtherString;
    }
  }
}
export interface PaymentMethodConfigurationCreateParams {
  /**
   * Canadian pre-authorized debit payments, check this [page](https://docs.stripe.com/payments/acss-debit) for more details like country availability.
   */
  acss_debit?: PaymentMethodConfigurationCreateParams.AcssDebit;

  /**
   * AEON Pay is a single-use payment method that requires customers to authenticate their payment. Customers pay by being redirected from your website or app, authorizing the payment with AEON Pay, then returning to your website or app. You get immediate notification of whether the payment succeeded or failed.
   */
  aeon_pay?: PaymentMethodConfigurationCreateParams.AeonPay;

  /**
   * [Affirm](https://www.affirm.com/) gives your customers a way to split purchases over a series of payments. Depending on the purchase, they can pay with four interest-free payments (Split Pay) or pay over a longer term (Installments), which might include interest. Check this [page](https://docs.stripe.com/payments/affirm) for more details like country availability.
   */
  affirm?: PaymentMethodConfigurationCreateParams.Affirm;

  /**
   * Afterpay gives your customers a way to pay for purchases in installments, check this [page](https://docs.stripe.com/payments/afterpay-clearpay) for more details like country availability. Afterpay is particularly popular among businesses selling fashion, beauty, and sports products.
   */
  afterpay_clearpay?: PaymentMethodConfigurationCreateParams.AfterpayClearpay;

  /**
   * Alipay is a digital wallet in China that has more than a billion active users worldwide. Alipay users can pay on the web or on a mobile device using login credentials or their Alipay app. Alipay has a low dispute rate and reduces fraud by authenticating payments using the customer's login credentials. Check this [page](https://docs.stripe.com/payments/alipay) for more details.
   */
  alipay?: PaymentMethodConfigurationCreateParams.Alipay;

  /**
   * Alma is a Buy Now, Pay Later payment method that offers customers the ability to pay in 2, 3, or 4 installments.
   */
  alma?: PaymentMethodConfigurationCreateParams.Alma;

  /**
   * Amazon Pay is a wallet payment method that lets your customers check out the same way as on Amazon.
   */
  amazon_pay?: PaymentMethodConfigurationCreateParams.AmazonPay;

  /**
   * Stripe users can accept [Apple Pay](https://stripe.com/payments/apple-pay) in iOS applications in iOS 9 and later, and on the web in Safari starting with iOS 10 or macOS Sierra. There are no additional fees to process Apple Pay payments, and the [pricing](https://stripe.com/pricing) is the same as other card transactions. Check this [page](https://docs.stripe.com/apple-pay) for more details.
   */
  apple_pay?: PaymentMethodConfigurationCreateParams.ApplePay;

  /**
   * Apple Pay Later, a payment method for customers to buy now and pay later, gives your customers a way to split purchases into four installments across six weeks.
   */
  apple_pay_later?: PaymentMethodConfigurationCreateParams.ApplePayLater;

  /**
   * Stripe users in Australia can accept Bulk Electronic Clearing System (BECS) direct debit payments from customers with an Australian bank account. Check this [page](https://docs.stripe.com/payments/au-becs-debit) for more details.
   */
  au_becs_debit?: PaymentMethodConfigurationCreateParams.AuBecsDebit;

  /**
   * au PAY is a single-use payment method that requires customers to authenticate their payment. Customers pay by being redirected from your website or app, authorizing the payment with au PAY, then returning to your website or app. You get immediate notification of whether the payment succeeded or failed.
   */
  au_pay?: PaymentMethodConfigurationCreateParams.AuPay;

  /**
   * Stripe users in the UK can accept Bacs Direct Debit payments from customers with a UK bank account, check this [page](https://docs.stripe.com/payments/payment-methods/bacs-debit) for more details.
   */
  bacs_debit?: PaymentMethodConfigurationCreateParams.BacsDebit;

  /**
   * Bancontact is the most popular online payment method in Belgium, with over 15 million cards in circulation. [Customers](https://docs.stripe.com/api/customers) use a Bancontact card or mobile app linked to a Belgian bank account to make online payments that are secure, guaranteed, and confirmed immediately. Check this [page](https://docs.stripe.com/payments/bancontact) for more details.
   */
  bancontact?: PaymentMethodConfigurationCreateParams.Bancontact;

  /**
   * Billie is a [single-use](https://docs.stripe.com/payments/payment-methods#usage) payment method that offers businesses Pay by Invoice where they offer payment terms ranging from 7-120 days. Customers are redirected from your website or app, authorize the payment with Billie, then return to your website or app. You get [immediate notification](https://docs.stripe.com/payments/payment-methods#payment-notification) of whether the payment succeeded or failed.
   */
  billie?: PaymentMethodConfigurationCreateParams.Billie;

  /**
   * To enable Bizum, buyers need a Spanish IBAN from a bank connected to Bizum. Within their banking app, they can enable Bizum and link their mobile number to their IBAN.
   */
  bizum?: PaymentMethodConfigurationCreateParams.Bizum;

  /**
   * BLIK is a [single use](https://docs.stripe.com/payments/payment-methods#usage) payment method that requires customers to authenticate their payments. When customers want to pay online using BLIK, they request a six-digit code from their banking application and enter it into the payment collection form. Check this [page](https://docs.stripe.com/payments/blik) for more details.
   */
  blik?: PaymentMethodConfigurationCreateParams.Blik;

  /**
   * Boleto is an official (regulated by the Central Bank of Brazil) payment method in Brazil. Check this [page](https://docs.stripe.com/payments/boleto) for more details.
   */
  boleto?: PaymentMethodConfigurationCreateParams.Boleto;

  /**
   * Cards are a popular way for consumers and businesses to pay online or in person. Stripe supports global and local card networks.
   */
  card?: PaymentMethodConfigurationCreateParams.Card;

  /**
   * CareCredit is a health and wellness credit card that customers can use to pay for eligible purchases, including with promotional financing. Customers are redirected from your website or app, authorize the payment with CareCredit, then return to your website or app. You get [immediate notification](https://docs.stripe.com/payments/payment-methods#payment-notification) of whether the payment succeeded or failed.
   */
  carecredit?: PaymentMethodConfigurationCreateParams.Carecredit;

  /**
   * Cartes Bancaires is France's local card network. More than 95% of these cards are co-branded with either Visa or Mastercard, meaning you can process these cards over either Cartes Bancaires or the Visa or Mastercard networks. Check this [page](https://docs.stripe.com/payments/cartes-bancaires) for more details.
   */
  cartes_bancaires?: PaymentMethodConfigurationCreateParams.CartesBancaires;

  /**
   * Cash App is a popular consumer app in the US that allows customers to bank, invest, send, and receive money using their digital wallet. Check this [page](https://docs.stripe.com/payments/cash-app-pay) for more details.
   */
  cashapp?: PaymentMethodConfigurationCreateParams.Cashapp;

  /**
   * [Stablecoin payments](https://docs.stripe.com/payments/stablecoin-payments) enable customers to pay in stablecoins like USDC from 100s of wallets including Phantom and Metamask.
   */
  crypto?: PaymentMethodConfigurationCreateParams.Crypto;

  /**
   * Uses a customer's [cash balance](https://docs.stripe.com/payments/customer-balance) for the payment. The cash balance can be funded via a bank transfer. Check this [page](https://docs.stripe.com/payments/bank-transfers) for more details.
   */
  customer_balance?: PaymentMethodConfigurationCreateParams.CustomerBalance;

  /**
   * d-Barai is a single-use payment method that requires customers to authenticate their payment. Customers pay by being redirected from your website or app, authorizing the payment with d-Barai, then returning to your website or app. You get immediate notification of whether the payment succeeded or failed.
   */
  dbarai?: PaymentMethodConfigurationCreateParams.Dbarai;

  /**
   * EPS is an Austria-based payment method that allows customers to complete transactions online using their bank credentials. EPS is supported by all Austrian banks and is accepted by over 80% of Austrian online retailers. Check this [page](https://docs.stripe.com/payments/eps) for more details.
   */
  eps?: PaymentMethodConfigurationCreateParams.Eps;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Financial Process Exchange (FPX) is a Malaysia-based payment method that allows customers to complete transactions online using their bank credentials. Bank Negara Malaysia (BNM), the Central Bank of Malaysia, and eleven other major Malaysian financial institutions are members of the PayNet Group, which owns and operates FPX. It is one of the most popular online payment methods in Malaysia, with nearly 90 million transactions in 2018 according to BNM. Check this [page](https://docs.stripe.com/payments/fpx) for more details.
   */
  fpx?: PaymentMethodConfigurationCreateParams.Fpx;

  /**
   * Meal vouchers in France, or “titres-restaurant”, is a local benefits program commonly offered by employers for their employees to purchase prepared food and beverages on working days. Check this [page](https://docs.stripe.com/payments/meal-vouchers/fr-meal-vouchers) for more details.
   */
  fr_meal_voucher_conecs?: PaymentMethodConfigurationCreateParams.FrMealVoucherConecs;

  /**
   * Flex is a buy now, pay later payment method for recurring bills, such as rent, where customers split a bill into smaller payments. Customers are redirected from your website or app, authorize the payment with Flex, then return to your website or app. You get [immediate notification](https://docs.stripe.com/payments/payment-methods#payment-notification) of whether the payment succeeded or failed.
   */
  getflex?: PaymentMethodConfigurationCreateParams.Getflex;

  /**
   * giropay is a German payment method based on online banking, introduced in 2006. It allows customers to complete transactions online using their online banking environment, with funds debited from their bank account. Depending on their bank, customers confirm payments on giropay using a second factor of authentication or a PIN. giropay accounts for 10% of online checkouts in Germany. Check this [page](https://docs.stripe.com/payments/giropay) for more details.
   */
  giropay?: PaymentMethodConfigurationCreateParams.Giropay;

  /**
   * Google Pay allows customers to make payments in your app or website using any credit or debit card saved to their Google Account, including those from Google Play, YouTube, Chrome, or an Android device. Use the Google Pay API to request any credit or debit card stored in your customer's Google account. Check this [page](https://docs.stripe.com/google-pay) for more details.
   */
  google_pay?: PaymentMethodConfigurationCreateParams.GooglePay;

  /**
   * GoPay is a [single use](https://docs.stripe.com/payments/payment-methods#usage) digital wallet payment method popular in Indonesia. When paying with GoPay, customers authenticate and approve payments using the Gojek app. Desktop checkout is performed by scanning a QR code. When checking out on mobile, customers are redirected to the Gojek app to confirm payment.
   */
  gopay?: PaymentMethodConfigurationCreateParams.Gopay;

  /**
   * GrabPay is a payment method developed by [Grab](https://www.grab.com/sg/consumer/finance/pay/). GrabPay is a digital wallet - customers maintain a balance in their wallets that they pay out with. Check this [page](https://docs.stripe.com/payments/grabpay) for more details.
   */
  grabpay?: PaymentMethodConfigurationCreateParams.Grabpay;

  /**
   * Stripe users in Indonesia can receive bank transfers from customers in Indonesia. Bank transfers are a popular B2C and B2B payment method in Indonesia.
   */
  id_bank_transfer?: PaymentMethodConfigurationCreateParams.IdBankTransfer;

  /**
   * iDEAL is a Netherlands-based payment method that allows customers to complete transactions online using their bank credentials. All major Dutch banks are members of Currence, the scheme that operates iDEAL, making it the most popular online payment method in the Netherlands with a share of online transactions close to 55%. Check this [page](https://docs.stripe.com/payments/ideal) for more details.
   */
  ideal?: PaymentMethodConfigurationCreateParams.Ideal;

  /**
   * JCB is a credit card company based in Japan. JCB is currently available in Japan to businesses approved by JCB, and available to all businesses in Australia, Canada, Hong Kong, Japan, New Zealand, Singapore, Switzerland, United Kingdom, United States, and all countries in the European Economic Area except Iceland. Check this [page](https://support.stripe.com/questions/accepting-japan-credit-bureau-%28jcb%29-payments) for more details.
   */
  jcb?: PaymentMethodConfigurationCreateParams.Jcb;

  /**
   * Kakao Pay is a popular local wallet available in South Korea.
   */
  kakao_pay?: PaymentMethodConfigurationCreateParams.KakaoPay;

  /**
   * Klarna gives customers a range of [payment options](https://docs.stripe.com/payments/klarna#payment-options) during checkout. Available payment options vary depending on the customer's billing address and the transaction amount. These payment options make it convenient for customers to purchase items in all price ranges. Check this [page](https://docs.stripe.com/payments/klarna) for more details.
   */
  klarna?: PaymentMethodConfigurationCreateParams.Klarna;

  /**
   * Konbini allows customers in Japan to pay for bills and online purchases at convenience stores with cash. Check this [page](https://docs.stripe.com/payments/konbini) for more details.
   */
  konbini?: PaymentMethodConfigurationCreateParams.Konbini;

  /**
   * Korean cards let users pay using locally issued cards from South Korea.
   */
  kr_card?: PaymentMethodConfigurationCreateParams.KrCard;

  /**
   * [Link](https://docs.stripe.com/payments/link) is a payment method network. With Link, users save their payment details once, then reuse that information to pay with one click for any business on the network.
   */
  link?: PaymentMethodConfigurationCreateParams.Link;

  /**
   * MB WAY is the most popular wallet in Portugal. After entering their phone number in your checkout, customers approve the payment directly in their MB WAY app. Check this [page](https://docs.stripe.com/payments/mb-way) for more details.
   */
  mb_way?: PaymentMethodConfigurationCreateParams.MbWay;

  /**
   * Merpay is a single-use payment method that requires customers to authenticate their payment. Customers pay by being redirected from your website or app, authorizing the payment with Merpay, then returning to your website or app. You get immediate notification of whether the payment succeeded or failed.
   */
  merpay?: PaymentMethodConfigurationCreateParams.Merpay;

  /**
   * MobilePay is a [single-use](https://docs.stripe.com/payments/payment-methods#usage) card wallet payment method used in Denmark and Finland. It allows customers to [authenticate and approve](https://docs.stripe.com/payments/payment-methods#customer-actions) payments using the MobilePay app. Check this [page](https://docs.stripe.com/payments/mobilepay) for more details.
   */
  mobilepay?: PaymentMethodConfigurationCreateParams.Mobilepay;

  /**
   * Stripe users in Europe and the United States can accept Multibanco payments from customers in Portugal using [Sources](https://stripe.com/docs/sources)—a single integration path for creating payments using any supported method.
   */
  multibanco?: PaymentMethodConfigurationCreateParams.Multibanco;

  /**
   * Configuration name.
   */
  name?: string;

  /**
   * Naver Pay is a popular local wallet available in South Korea.
   */
  naver_pay?: PaymentMethodConfigurationCreateParams.NaverPay;

  /**
   * Stripe users in New Zealand can accept Bulk Electronic Clearing System (BECS) direct debit payments from customers with a New Zeland bank account. Check this [page](https://docs.stripe.com/payments/nz-bank-account) for more details.
   */
  nz_bank_account?: PaymentMethodConfigurationCreateParams.NzBankAccount;

  /**
   * OXXO is a Mexican chain of convenience stores with thousands of locations across Latin America and represents nearly 20% of online transactions in Mexico. OXXO allows customers to pay bills and online purchases in-store with cash. Check this [page](https://docs.stripe.com/payments/oxxo) for more details.
   */
  oxxo?: PaymentMethodConfigurationCreateParams.Oxxo;

  /**
   * Przelewy24 is a Poland-based payment method aggregator that allows customers to complete transactions online using bank transfers and other methods. Bank transfers account for 30% of online payments in Poland and Przelewy24 provides a way for customers to pay with over 165 banks. Check this [page](https://docs.stripe.com/payments/p24) for more details.
   */
  p24?: PaymentMethodConfigurationCreateParams.P24;

  /**
   * Configuration's parent configuration. Specify to create a child configuration.
   */
  parent?: string;

  /**
   * Pay by bank is a redirect payment method backed by bank transfers. A customer is redirected to their bank to authorize a bank transfer for a given amount. This removes a lot of the error risks inherent in waiting for the customer to initiate a transfer themselves, and is less expensive than card payments.
   */
  pay_by_bank?: PaymentMethodConfigurationCreateParams.PayByBank;

  /**
   * PAYCO is a [single-use](https://docs.stripe.com/payments/payment-methods#usage local wallet available in South Korea.
   */
  payco?: PaymentMethodConfigurationCreateParams.Payco;

  /**
   * PayNow is a Singapore-based payment method that allows customers to make a payment using their preferred app from participating banks and participating non-bank financial institutions. Check this [page](https://docs.stripe.com/payments/paynow) for more details.
   */
  paynow?: PaymentMethodConfigurationCreateParams.Paynow;

  /**
   * PayPal, a digital wallet popular with customers in Europe, allows your customers worldwide to pay using their PayPal account. Check this [page](https://docs.stripe.com/payments/paypal) for more details.
   */
  paypal?: PaymentMethodConfigurationCreateParams.Paypal;

  /**
   * Customers can pay with PayPay online or using the PayPay app.
   */
  paypay?: PaymentMethodConfigurationCreateParams.Paypay;

  /**
   * PayTo is a [real-time](https://docs.stripe.com/payments/real-time) payment method that enables customers in Australia to pay by providing their bank account details. Customers must accept a mandate authorizing you to debit their account. Check this [page](https://docs.stripe.com/payments/payto) for more details.
   */
  payto?: PaymentMethodConfigurationCreateParams.Payto;

  /**
   * Pix is a payment method popular in Brazil. When paying with Pix, customers authenticate and approve payments by scanning a QR code in their preferred banking app. Check this [page](https://docs.stripe.com/payments/pix) for more details.
   */
  pix?: PaymentMethodConfigurationCreateParams.Pix;

  /**
   * PromptPay is a Thailand-based payment method that allows customers to make a payment using their preferred app from participating banks. Check this [page](https://docs.stripe.com/payments/promptpay) for more details.
   */
  promptpay?: PaymentMethodConfigurationCreateParams.Promptpay;

  /**
   * QRIS is a [real-time](https://docs.stripe.com/payments/real-time) payment method popular in Indonesia. When paying with QRIS, customers authenticate and approve payments by scanning a QR code in their preferred digital wallet app.
   */
  qris?: PaymentMethodConfigurationCreateParams.Qris;

  /**
   * Rakuten Pay is a single-use payment method that requires customers to authenticate their payment. Customers pay by being redirected from your website or app, authorizing the payment with Rakuten Pay, then returning to your website or app. You get immediate notification of whether the payment succeeded or failed.
   */
  rakuten_pay?: PaymentMethodConfigurationCreateParams.RakutenPay;

  /**
   * Revolut Pay, developed by Revolut, a global finance app, is a digital wallet payment method. Revolut Pay uses the customer's stored balance or cards to fund the payment, and offers the option for non-Revolut customers to save their details after their first purchase.
   */
  revolut_pay?: PaymentMethodConfigurationCreateParams.RevolutPay;

  /**
   * Samsung Pay is a [single-use](https://docs.stripe.com/payments/payment-methods#usage local wallet available in South Korea.
   */
  samsung_pay?: PaymentMethodConfigurationCreateParams.SamsungPay;

  /**
   * Satispay is a [single-use](https://docs.stripe.com/payments/payment-methods#usage) payment method where customers are required to [authenticate](https://docs.stripe.com/payments/payment-methods#customer-actions) their payment. Customers pay by being redirected from your website or app, authorizing the payment with Satispay, then returning to your website or app. You get [immediate notification](https://docs.stripe.com/payments/payment-methods#payment-notification) of whether the payment succeeded or failed.
   */
  satispay?: PaymentMethodConfigurationCreateParams.Satispay;

  /**
   * Scalapay is a [single-use](https://docs.stripe.com/payments/payment-methods#usage) payment method that lets customers pay in 3 or 4 installments. Customers are redirected from your website or app, authorize the payment with Scalapay, then return to your website or app. You get [immediate notification](https://docs.stripe.com/payments/payment-methods#payment-notification) of whether the payment succeeded or failed.
   */
  scalapay?: PaymentMethodConfigurationCreateParams.Scalapay;

  /**
   * The [Single Euro Payments Area (SEPA)](https://en.wikipedia.org/wiki/Single_Euro_Payments_Area) is an initiative of the European Union to simplify payments within and across member countries. SEPA established and enforced banking standards to allow for the direct debiting of every EUR-denominated bank account within the SEPA region, check this [page](https://docs.stripe.com/payments/sepa-debit) for more details.
   */
  sepa_debit?: PaymentMethodConfigurationCreateParams.SepaDebit;

  /**
   * SeQura is a [single-use](https://docs.stripe.com/payments/payment-methods#usage) payment method that offers customers payment terms ranging from 7-120 days. Customers are redirected from your website or app, authorize the payment with SeQura, then return to your website or app. You get [immediate notification](https://docs.stripe.com/payments/payment-methods#payment-notification) of whether the payment succeeded or failed.
   */
  sequra?: PaymentMethodConfigurationCreateParams.Sequra;

  /**
   * Sezzle is a buy now, pay later payment method where customers split their purchase into installments. Customers are redirected from your website or app, authorize the payment with Sezzle, then return to your website or app. You get [immediate notification](https://docs.stripe.com/payments/payment-methods#payment-notification) of whether the payment succeeded or failed.
   */
  sezzle?: PaymentMethodConfigurationCreateParams.Sezzle;

  /**
   * The payment method displayed as ShopeePay / SPayLater supports [single use](https://docs.stripe.com/payments/payment-methods#usage) payments through the ShopeePay digital wallet popular in Indonesia. When paying with this payment method, customers authenticate and approve payments using the Shopee app. Desktop checkout is performed by scanning a QR code. When checking out on mobile, customers are redirected to the Shopee app to confirm payment.
   */
  shopeepay?: PaymentMethodConfigurationCreateParams.Shopeepay;

  /**
   * Stripe users in Europe and the United States can use the [Payment Intents API](https://stripe.com/docs/payments/payment-intents)—a single integration path for creating payments using any supported method—to accept [Sofort](https://www.sofort.com/) payments from customers. Check this [page](https://docs.stripe.com/payments/sofort) for more details.
   */
  sofort?: PaymentMethodConfigurationCreateParams.Sofort;

  /**
   * Sunbit is a [single-use](https://docs.stripe.com/payments/payment-methods#usage) payment method where customers choose to pay in 3, 6, or 12 installments. Customers are redirected from your website or app, authorize the payment with Sunbit, then return to your website or app. You get [immediate notification](https://docs.stripe.com/payments/payment-methods#payment-notification) of whether the payment succeeded or failed.
   */
  sunbit?: PaymentMethodConfigurationCreateParams.Sunbit;

  /**
   * Swish is a [real-time](https://docs.stripe.com/payments/real-time) payment method popular in Sweden. It allows customers to [authenticate and approve](https://docs.stripe.com/payments/payment-methods#customer-actions) payments using the Swish mobile app and the Swedish BankID mobile app. Check this [page](https://docs.stripe.com/payments/swish) for more details.
   */
  swish?: PaymentMethodConfigurationCreateParams.Swish;

  /**
   * Customers are redirected to Toss Pay to authenticate their payment, then return to your website or app. You receive immediate notification of whether the payment succeeded or failed. With recurring access, customers can authorize a reusable mandate for future off-session payments.
   */
  toss_pay?: PaymentMethodConfigurationCreateParams.TossPay;

  /**
   * Twint is a payment method popular in Switzerland. It allows customers to pay using their mobile phone. Check this [page](https://docs.stripe.com/payments/twint) for more details.
   */
  twint?: PaymentMethodConfigurationCreateParams.Twint;

  /**
   * Unified Payment Interface (UPI) is India's leading payment method with exponential growth since it launched in 2016.
   */
  upi?: PaymentMethodConfigurationCreateParams.Upi;

  /**
   * Stripe users in the United States can accept ACH direct debit payments from customers with a US bank account using the Automated Clearing House (ACH) payments system operated by Nacha. Check this [page](https://docs.stripe.com/payments/ach-direct-debit) for more details.
   */
  us_bank_account?: PaymentMethodConfigurationCreateParams.UsBankAccount;

  /**
   * Vipps is a [single-use](https://docs.stripe.com/payments/payment-methods#usage) card wallet payment method used in Norway. It allows customers to [authenticate and approve](https://docs.stripe.com/payments/payment-methods#customer-actions) payments using the Vipps app. Check this [page](https://docs.stripe.com/payments/vipps) for more details.
   */
  vipps?: PaymentMethodConfigurationCreateParams.Vipps;

  /**
   * WeChat, owned by Tencent, is China's leading mobile app with over 1 billion monthly active users. Chinese consumers can use WeChat Pay to pay for goods and services inside of businesses' apps and websites. WeChat Pay users buy most frequently in gaming, e-commerce, travel, online education, and food/nutrition. Check this [page](https://docs.stripe.com/payments/wechat-pay) for more details.
   */
  wechat_pay?: PaymentMethodConfigurationCreateParams.WechatPay;

  /**
   * Zip gives your customers a way to split purchases over a series of payments. Check this [page](https://docs.stripe.com/payments/zip) for more details like country availability.
   */
  zip?: PaymentMethodConfigurationCreateParams.Zip;
}
export namespace PaymentMethodConfigurationCreateParams {
  export interface AcssDebit {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: AcssDebit.DisplayPreference;
  }

  export interface AeonPay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: AeonPay.DisplayPreference;
  }

  export interface Affirm {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Affirm.DisplayPreference;
  }

  export interface AfterpayClearpay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: AfterpayClearpay.DisplayPreference;
  }

  export interface Alipay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Alipay.DisplayPreference;
  }

  export interface Alma {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Alma.DisplayPreference;
  }

  export interface AmazonPay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: AmazonPay.DisplayPreference;
  }

  export interface ApplePay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: ApplePay.DisplayPreference;
  }

  export interface ApplePayLater {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: ApplePayLater.DisplayPreference;
  }

  export interface AuBecsDebit {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: AuBecsDebit.DisplayPreference;
  }

  export interface AuPay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: AuPay.DisplayPreference;
  }

  export interface BacsDebit {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: BacsDebit.DisplayPreference;
  }

  export interface Bancontact {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Bancontact.DisplayPreference;
  }

  export interface Billie {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Billie.DisplayPreference;
  }

  export interface Bizum {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Bizum.DisplayPreference;
  }

  export interface Blik {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Blik.DisplayPreference;
  }

  export interface Boleto {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Boleto.DisplayPreference;
  }

  export interface Card {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Card.DisplayPreference;
  }

  export interface Carecredit {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Carecredit.DisplayPreference;
  }

  export interface CartesBancaires {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: CartesBancaires.DisplayPreference;
  }

  export interface Cashapp {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Cashapp.DisplayPreference;
  }

  export interface Crypto {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Crypto.DisplayPreference;
  }

  export interface CustomerBalance {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: CustomerBalance.DisplayPreference;
  }

  export interface Dbarai {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Dbarai.DisplayPreference;
  }

  export interface Eps {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Eps.DisplayPreference;
  }

  export interface Fpx {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Fpx.DisplayPreference;
  }

  export interface FrMealVoucherConecs {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: FrMealVoucherConecs.DisplayPreference;
  }

  export interface Getflex {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Getflex.DisplayPreference;
  }

  export interface Giropay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Giropay.DisplayPreference;
  }

  export interface GooglePay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: GooglePay.DisplayPreference;
  }

  export interface Gopay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Gopay.DisplayPreference;
  }

  export interface Grabpay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Grabpay.DisplayPreference;
  }

  export interface IdBankTransfer {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: IdBankTransfer.DisplayPreference;
  }

  export interface Ideal {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Ideal.DisplayPreference;
  }

  export interface Jcb {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Jcb.DisplayPreference;
  }

  export interface KakaoPay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: KakaoPay.DisplayPreference;
  }

  export interface Klarna {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Klarna.DisplayPreference;
  }

  export interface Konbini {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Konbini.DisplayPreference;
  }

  export interface KrCard {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: KrCard.DisplayPreference;
  }

  export interface Link {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Link.DisplayPreference;
  }

  export interface MbWay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: MbWay.DisplayPreference;
  }

  export interface Merpay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Merpay.DisplayPreference;
  }

  export interface Mobilepay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Mobilepay.DisplayPreference;
  }

  export interface Multibanco {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Multibanco.DisplayPreference;
  }

  export interface NaverPay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: NaverPay.DisplayPreference;
  }

  export interface NzBankAccount {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: NzBankAccount.DisplayPreference;
  }

  export interface Oxxo {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Oxxo.DisplayPreference;
  }

  export interface P24 {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: P24.DisplayPreference;
  }

  export interface PayByBank {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: PayByBank.DisplayPreference;
  }

  export interface Payco {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Payco.DisplayPreference;
  }

  export interface Paynow {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Paynow.DisplayPreference;
  }

  export interface Paypal {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Paypal.DisplayPreference;
  }

  export interface Paypay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Paypay.DisplayPreference;
  }

  export interface Payto {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Payto.DisplayPreference;
  }

  export interface Pix {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Pix.DisplayPreference;
  }

  export interface Promptpay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Promptpay.DisplayPreference;
  }

  export interface Qris {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Qris.DisplayPreference;
  }

  export interface RakutenPay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: RakutenPay.DisplayPreference;
  }

  export interface RevolutPay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: RevolutPay.DisplayPreference;
  }

  export interface SamsungPay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: SamsungPay.DisplayPreference;
  }

  export interface Satispay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Satispay.DisplayPreference;
  }

  export interface Scalapay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Scalapay.DisplayPreference;
  }

  export interface SepaDebit {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: SepaDebit.DisplayPreference;
  }

  export interface Sequra {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Sequra.DisplayPreference;
  }

  export interface Sezzle {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Sezzle.DisplayPreference;
  }

  export interface Shopeepay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Shopeepay.DisplayPreference;
  }

  export interface Sofort {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Sofort.DisplayPreference;
  }

  export interface Sunbit {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Sunbit.DisplayPreference;
  }

  export interface Swish {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Swish.DisplayPreference;
  }

  export interface TossPay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: TossPay.DisplayPreference;
  }

  export interface Twint {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Twint.DisplayPreference;
  }

  export interface Upi {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Upi.DisplayPreference;
  }

  export interface UsBankAccount {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: UsBankAccount.DisplayPreference;
  }

  export interface Vipps {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Vipps.DisplayPreference;
  }

  export interface WechatPay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: WechatPay.DisplayPreference;
  }

  export interface Zip {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Zip.DisplayPreference;
  }

  export namespace AcssDebit {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace AeonPay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Affirm {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace AfterpayClearpay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Alipay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Alma {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace AmazonPay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace ApplePay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace ApplePayLater {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace AuBecsDebit {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace AuPay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace BacsDebit {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Bancontact {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Billie {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Bizum {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Blik {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Boleto {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Card {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Carecredit {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace CartesBancaires {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Cashapp {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Crypto {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace CustomerBalance {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Dbarai {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Eps {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Fpx {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace FrMealVoucherConecs {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Getflex {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Giropay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace GooglePay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Gopay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Grabpay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace IdBankTransfer {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Ideal {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Jcb {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace KakaoPay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Klarna {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Konbini {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace KrCard {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Link {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace MbWay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Merpay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Mobilepay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Multibanco {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace NaverPay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace NzBankAccount {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Oxxo {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace P24 {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace PayByBank {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Payco {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Paynow {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Paypal {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Paypay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Payto {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Pix {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Promptpay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Qris {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace RakutenPay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace RevolutPay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace SamsungPay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Satispay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Scalapay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace SepaDebit {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Sequra {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Sezzle {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Shopeepay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Sofort {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Sunbit {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Swish {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace TossPay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Twint {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Upi {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace UsBankAccount {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Vipps {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace WechatPay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Zip {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }
}
export interface PaymentMethodConfigurationRetrieveParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface PaymentMethodConfigurationUpdateParams {
  /**
   * Canadian pre-authorized debit payments, check this [page](https://docs.stripe.com/payments/acss-debit) for more details like country availability.
   */
  acss_debit?: PaymentMethodConfigurationUpdateParams.AcssDebit;

  /**
   * Whether the configuration can be used for new payments.
   */
  active?: boolean;

  /**
   * AEON Pay is a single-use payment method that requires customers to authenticate their payment. Customers pay by being redirected from your website or app, authorizing the payment with AEON Pay, then returning to your website or app. You get immediate notification of whether the payment succeeded or failed.
   */
  aeon_pay?: PaymentMethodConfigurationUpdateParams.AeonPay;

  /**
   * [Affirm](https://www.affirm.com/) gives your customers a way to split purchases over a series of payments. Depending on the purchase, they can pay with four interest-free payments (Split Pay) or pay over a longer term (Installments), which might include interest. Check this [page](https://docs.stripe.com/payments/affirm) for more details like country availability.
   */
  affirm?: PaymentMethodConfigurationUpdateParams.Affirm;

  /**
   * Afterpay gives your customers a way to pay for purchases in installments, check this [page](https://docs.stripe.com/payments/afterpay-clearpay) for more details like country availability. Afterpay is particularly popular among businesses selling fashion, beauty, and sports products.
   */
  afterpay_clearpay?: PaymentMethodConfigurationUpdateParams.AfterpayClearpay;

  /**
   * Alipay is a digital wallet in China that has more than a billion active users worldwide. Alipay users can pay on the web or on a mobile device using login credentials or their Alipay app. Alipay has a low dispute rate and reduces fraud by authenticating payments using the customer's login credentials. Check this [page](https://docs.stripe.com/payments/alipay) for more details.
   */
  alipay?: PaymentMethodConfigurationUpdateParams.Alipay;

  /**
   * Alma is a Buy Now, Pay Later payment method that offers customers the ability to pay in 2, 3, or 4 installments.
   */
  alma?: PaymentMethodConfigurationUpdateParams.Alma;

  /**
   * Amazon Pay is a wallet payment method that lets your customers check out the same way as on Amazon.
   */
  amazon_pay?: PaymentMethodConfigurationUpdateParams.AmazonPay;

  /**
   * Stripe users can accept [Apple Pay](https://stripe.com/payments/apple-pay) in iOS applications in iOS 9 and later, and on the web in Safari starting with iOS 10 or macOS Sierra. There are no additional fees to process Apple Pay payments, and the [pricing](https://stripe.com/pricing) is the same as other card transactions. Check this [page](https://docs.stripe.com/apple-pay) for more details.
   */
  apple_pay?: PaymentMethodConfigurationUpdateParams.ApplePay;

  /**
   * Apple Pay Later, a payment method for customers to buy now and pay later, gives your customers a way to split purchases into four installments across six weeks.
   */
  apple_pay_later?: PaymentMethodConfigurationUpdateParams.ApplePayLater;

  /**
   * Stripe users in Australia can accept Bulk Electronic Clearing System (BECS) direct debit payments from customers with an Australian bank account. Check this [page](https://docs.stripe.com/payments/au-becs-debit) for more details.
   */
  au_becs_debit?: PaymentMethodConfigurationUpdateParams.AuBecsDebit;

  /**
   * au PAY is a single-use payment method that requires customers to authenticate their payment. Customers pay by being redirected from your website or app, authorizing the payment with au PAY, then returning to your website or app. You get immediate notification of whether the payment succeeded or failed.
   */
  au_pay?: PaymentMethodConfigurationUpdateParams.AuPay;

  /**
   * Stripe users in the UK can accept Bacs Direct Debit payments from customers with a UK bank account, check this [page](https://docs.stripe.com/payments/payment-methods/bacs-debit) for more details.
   */
  bacs_debit?: PaymentMethodConfigurationUpdateParams.BacsDebit;

  /**
   * Bancontact is the most popular online payment method in Belgium, with over 15 million cards in circulation. [Customers](https://docs.stripe.com/api/customers) use a Bancontact card or mobile app linked to a Belgian bank account to make online payments that are secure, guaranteed, and confirmed immediately. Check this [page](https://docs.stripe.com/payments/bancontact) for more details.
   */
  bancontact?: PaymentMethodConfigurationUpdateParams.Bancontact;

  /**
   * Billie is a [single-use](https://docs.stripe.com/payments/payment-methods#usage) payment method that offers businesses Pay by Invoice where they offer payment terms ranging from 7-120 days. Customers are redirected from your website or app, authorize the payment with Billie, then return to your website or app. You get [immediate notification](https://docs.stripe.com/payments/payment-methods#payment-notification) of whether the payment succeeded or failed.
   */
  billie?: PaymentMethodConfigurationUpdateParams.Billie;

  /**
   * To enable Bizum, buyers need a Spanish IBAN from a bank connected to Bizum. Within their banking app, they can enable Bizum and link their mobile number to their IBAN.
   */
  bizum?: PaymentMethodConfigurationUpdateParams.Bizum;

  /**
   * BLIK is a [single use](https://docs.stripe.com/payments/payment-methods#usage) payment method that requires customers to authenticate their payments. When customers want to pay online using BLIK, they request a six-digit code from their banking application and enter it into the payment collection form. Check this [page](https://docs.stripe.com/payments/blik) for more details.
   */
  blik?: PaymentMethodConfigurationUpdateParams.Blik;

  /**
   * Boleto is an official (regulated by the Central Bank of Brazil) payment method in Brazil. Check this [page](https://docs.stripe.com/payments/boleto) for more details.
   */
  boleto?: PaymentMethodConfigurationUpdateParams.Boleto;

  /**
   * Cards are a popular way for consumers and businesses to pay online or in person. Stripe supports global and local card networks.
   */
  card?: PaymentMethodConfigurationUpdateParams.Card;

  /**
   * CareCredit is a health and wellness credit card that customers can use to pay for eligible purchases, including with promotional financing. Customers are redirected from your website or app, authorize the payment with CareCredit, then return to your website or app. You get [immediate notification](https://docs.stripe.com/payments/payment-methods#payment-notification) of whether the payment succeeded or failed.
   */
  carecredit?: PaymentMethodConfigurationUpdateParams.Carecredit;

  /**
   * Cartes Bancaires is France's local card network. More than 95% of these cards are co-branded with either Visa or Mastercard, meaning you can process these cards over either Cartes Bancaires or the Visa or Mastercard networks. Check this [page](https://docs.stripe.com/payments/cartes-bancaires) for more details.
   */
  cartes_bancaires?: PaymentMethodConfigurationUpdateParams.CartesBancaires;

  /**
   * Cash App is a popular consumer app in the US that allows customers to bank, invest, send, and receive money using their digital wallet. Check this [page](https://docs.stripe.com/payments/cash-app-pay) for more details.
   */
  cashapp?: PaymentMethodConfigurationUpdateParams.Cashapp;

  /**
   * [Stablecoin payments](https://docs.stripe.com/payments/stablecoin-payments) enable customers to pay in stablecoins like USDC from 100s of wallets including Phantom and Metamask.
   */
  crypto?: PaymentMethodConfigurationUpdateParams.Crypto;

  /**
   * Uses a customer's [cash balance](https://docs.stripe.com/payments/customer-balance) for the payment. The cash balance can be funded via a bank transfer. Check this [page](https://docs.stripe.com/payments/bank-transfers) for more details.
   */
  customer_balance?: PaymentMethodConfigurationUpdateParams.CustomerBalance;

  /**
   * d-Barai is a single-use payment method that requires customers to authenticate their payment. Customers pay by being redirected from your website or app, authorizing the payment with d-Barai, then returning to your website or app. You get immediate notification of whether the payment succeeded or failed.
   */
  dbarai?: PaymentMethodConfigurationUpdateParams.Dbarai;

  /**
   * EPS is an Austria-based payment method that allows customers to complete transactions online using their bank credentials. EPS is supported by all Austrian banks and is accepted by over 80% of Austrian online retailers. Check this [page](https://docs.stripe.com/payments/eps) for more details.
   */
  eps?: PaymentMethodConfigurationUpdateParams.Eps;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Financial Process Exchange (FPX) is a Malaysia-based payment method that allows customers to complete transactions online using their bank credentials. Bank Negara Malaysia (BNM), the Central Bank of Malaysia, and eleven other major Malaysian financial institutions are members of the PayNet Group, which owns and operates FPX. It is one of the most popular online payment methods in Malaysia, with nearly 90 million transactions in 2018 according to BNM. Check this [page](https://docs.stripe.com/payments/fpx) for more details.
   */
  fpx?: PaymentMethodConfigurationUpdateParams.Fpx;

  /**
   * Meal vouchers in France, or “titres-restaurant”, is a local benefits program commonly offered by employers for their employees to purchase prepared food and beverages on working days. Check this [page](https://docs.stripe.com/payments/meal-vouchers/fr-meal-vouchers) for more details.
   */
  fr_meal_voucher_conecs?: PaymentMethodConfigurationUpdateParams.FrMealVoucherConecs;

  /**
   * Flex is a buy now, pay later payment method for recurring bills, such as rent, where customers split a bill into smaller payments. Customers are redirected from your website or app, authorize the payment with Flex, then return to your website or app. You get [immediate notification](https://docs.stripe.com/payments/payment-methods#payment-notification) of whether the payment succeeded or failed.
   */
  getflex?: PaymentMethodConfigurationUpdateParams.Getflex;

  /**
   * giropay is a German payment method based on online banking, introduced in 2006. It allows customers to complete transactions online using their online banking environment, with funds debited from their bank account. Depending on their bank, customers confirm payments on giropay using a second factor of authentication or a PIN. giropay accounts for 10% of online checkouts in Germany. Check this [page](https://docs.stripe.com/payments/giropay) for more details.
   */
  giropay?: PaymentMethodConfigurationUpdateParams.Giropay;

  /**
   * Google Pay allows customers to make payments in your app or website using any credit or debit card saved to their Google Account, including those from Google Play, YouTube, Chrome, or an Android device. Use the Google Pay API to request any credit or debit card stored in your customer's Google account. Check this [page](https://docs.stripe.com/google-pay) for more details.
   */
  google_pay?: PaymentMethodConfigurationUpdateParams.GooglePay;

  /**
   * GoPay is a [single use](https://docs.stripe.com/payments/payment-methods#usage) digital wallet payment method popular in Indonesia. When paying with GoPay, customers authenticate and approve payments using the Gojek app. Desktop checkout is performed by scanning a QR code. When checking out on mobile, customers are redirected to the Gojek app to confirm payment.
   */
  gopay?: PaymentMethodConfigurationUpdateParams.Gopay;

  /**
   * GrabPay is a payment method developed by [Grab](https://www.grab.com/sg/consumer/finance/pay/). GrabPay is a digital wallet - customers maintain a balance in their wallets that they pay out with. Check this [page](https://docs.stripe.com/payments/grabpay) for more details.
   */
  grabpay?: PaymentMethodConfigurationUpdateParams.Grabpay;

  /**
   * Stripe users in Indonesia can receive bank transfers from customers in Indonesia. Bank transfers are a popular B2C and B2B payment method in Indonesia.
   */
  id_bank_transfer?: PaymentMethodConfigurationUpdateParams.IdBankTransfer;

  /**
   * iDEAL is a Netherlands-based payment method that allows customers to complete transactions online using their bank credentials. All major Dutch banks are members of Currence, the scheme that operates iDEAL, making it the most popular online payment method in the Netherlands with a share of online transactions close to 55%. Check this [page](https://docs.stripe.com/payments/ideal) for more details.
   */
  ideal?: PaymentMethodConfigurationUpdateParams.Ideal;

  /**
   * JCB is a credit card company based in Japan. JCB is currently available in Japan to businesses approved by JCB, and available to all businesses in Australia, Canada, Hong Kong, Japan, New Zealand, Singapore, Switzerland, United Kingdom, United States, and all countries in the European Economic Area except Iceland. Check this [page](https://support.stripe.com/questions/accepting-japan-credit-bureau-%28jcb%29-payments) for more details.
   */
  jcb?: PaymentMethodConfigurationUpdateParams.Jcb;

  /**
   * Kakao Pay is a popular local wallet available in South Korea.
   */
  kakao_pay?: PaymentMethodConfigurationUpdateParams.KakaoPay;

  /**
   * Klarna gives customers a range of [payment options](https://docs.stripe.com/payments/klarna#payment-options) during checkout. Available payment options vary depending on the customer's billing address and the transaction amount. These payment options make it convenient for customers to purchase items in all price ranges. Check this [page](https://docs.stripe.com/payments/klarna) for more details.
   */
  klarna?: PaymentMethodConfigurationUpdateParams.Klarna;

  /**
   * Konbini allows customers in Japan to pay for bills and online purchases at convenience stores with cash. Check this [page](https://docs.stripe.com/payments/konbini) for more details.
   */
  konbini?: PaymentMethodConfigurationUpdateParams.Konbini;

  /**
   * Korean cards let users pay using locally issued cards from South Korea.
   */
  kr_card?: PaymentMethodConfigurationUpdateParams.KrCard;

  /**
   * [Link](https://docs.stripe.com/payments/link) is a payment method network. With Link, users save their payment details once, then reuse that information to pay with one click for any business on the network.
   */
  link?: PaymentMethodConfigurationUpdateParams.Link;

  /**
   * MB WAY is the most popular wallet in Portugal. After entering their phone number in your checkout, customers approve the payment directly in their MB WAY app. Check this [page](https://docs.stripe.com/payments/mb-way) for more details.
   */
  mb_way?: PaymentMethodConfigurationUpdateParams.MbWay;

  /**
   * Merpay is a single-use payment method that requires customers to authenticate their payment. Customers pay by being redirected from your website or app, authorizing the payment with Merpay, then returning to your website or app. You get immediate notification of whether the payment succeeded or failed.
   */
  merpay?: PaymentMethodConfigurationUpdateParams.Merpay;

  /**
   * MobilePay is a [single-use](https://docs.stripe.com/payments/payment-methods#usage) card wallet payment method used in Denmark and Finland. It allows customers to [authenticate and approve](https://docs.stripe.com/payments/payment-methods#customer-actions) payments using the MobilePay app. Check this [page](https://docs.stripe.com/payments/mobilepay) for more details.
   */
  mobilepay?: PaymentMethodConfigurationUpdateParams.Mobilepay;

  /**
   * Stripe users in Europe and the United States can accept Multibanco payments from customers in Portugal using [Sources](https://stripe.com/docs/sources)—a single integration path for creating payments using any supported method.
   */
  multibanco?: PaymentMethodConfigurationUpdateParams.Multibanco;

  /**
   * Configuration name.
   */
  name?: string;

  /**
   * Naver Pay is a popular local wallet available in South Korea.
   */
  naver_pay?: PaymentMethodConfigurationUpdateParams.NaverPay;

  /**
   * Stripe users in New Zealand can accept Bulk Electronic Clearing System (BECS) direct debit payments from customers with a New Zeland bank account. Check this [page](https://docs.stripe.com/payments/nz-bank-account) for more details.
   */
  nz_bank_account?: PaymentMethodConfigurationUpdateParams.NzBankAccount;

  /**
   * OXXO is a Mexican chain of convenience stores with thousands of locations across Latin America and represents nearly 20% of online transactions in Mexico. OXXO allows customers to pay bills and online purchases in-store with cash. Check this [page](https://docs.stripe.com/payments/oxxo) for more details.
   */
  oxxo?: PaymentMethodConfigurationUpdateParams.Oxxo;

  /**
   * Przelewy24 is a Poland-based payment method aggregator that allows customers to complete transactions online using bank transfers and other methods. Bank transfers account for 30% of online payments in Poland and Przelewy24 provides a way for customers to pay with over 165 banks. Check this [page](https://docs.stripe.com/payments/p24) for more details.
   */
  p24?: PaymentMethodConfigurationUpdateParams.P24;

  /**
   * Pay by bank is a redirect payment method backed by bank transfers. A customer is redirected to their bank to authorize a bank transfer for a given amount. This removes a lot of the error risks inherent in waiting for the customer to initiate a transfer themselves, and is less expensive than card payments.
   */
  pay_by_bank?: PaymentMethodConfigurationUpdateParams.PayByBank;

  /**
   * PAYCO is a [single-use](https://docs.stripe.com/payments/payment-methods#usage local wallet available in South Korea.
   */
  payco?: PaymentMethodConfigurationUpdateParams.Payco;

  /**
   * PayNow is a Singapore-based payment method that allows customers to make a payment using their preferred app from participating banks and participating non-bank financial institutions. Check this [page](https://docs.stripe.com/payments/paynow) for more details.
   */
  paynow?: PaymentMethodConfigurationUpdateParams.Paynow;

  /**
   * PayPal, a digital wallet popular with customers in Europe, allows your customers worldwide to pay using their PayPal account. Check this [page](https://docs.stripe.com/payments/paypal) for more details.
   */
  paypal?: PaymentMethodConfigurationUpdateParams.Paypal;

  /**
   * Customers can pay with PayPay online or using the PayPay app.
   */
  paypay?: PaymentMethodConfigurationUpdateParams.Paypay;

  /**
   * PayTo is a [real-time](https://docs.stripe.com/payments/real-time) payment method that enables customers in Australia to pay by providing their bank account details. Customers must accept a mandate authorizing you to debit their account. Check this [page](https://docs.stripe.com/payments/payto) for more details.
   */
  payto?: PaymentMethodConfigurationUpdateParams.Payto;

  /**
   * Pix is a payment method popular in Brazil. When paying with Pix, customers authenticate and approve payments by scanning a QR code in their preferred banking app. Check this [page](https://docs.stripe.com/payments/pix) for more details.
   */
  pix?: PaymentMethodConfigurationUpdateParams.Pix;

  /**
   * PromptPay is a Thailand-based payment method that allows customers to make a payment using their preferred app from participating banks. Check this [page](https://docs.stripe.com/payments/promptpay) for more details.
   */
  promptpay?: PaymentMethodConfigurationUpdateParams.Promptpay;

  /**
   * QRIS is a [real-time](https://docs.stripe.com/payments/real-time) payment method popular in Indonesia. When paying with QRIS, customers authenticate and approve payments by scanning a QR code in their preferred digital wallet app.
   */
  qris?: PaymentMethodConfigurationUpdateParams.Qris;

  /**
   * Rakuten Pay is a single-use payment method that requires customers to authenticate their payment. Customers pay by being redirected from your website or app, authorizing the payment with Rakuten Pay, then returning to your website or app. You get immediate notification of whether the payment succeeded or failed.
   */
  rakuten_pay?: PaymentMethodConfigurationUpdateParams.RakutenPay;

  /**
   * Revolut Pay, developed by Revolut, a global finance app, is a digital wallet payment method. Revolut Pay uses the customer's stored balance or cards to fund the payment, and offers the option for non-Revolut customers to save their details after their first purchase.
   */
  revolut_pay?: PaymentMethodConfigurationUpdateParams.RevolutPay;

  /**
   * Samsung Pay is a [single-use](https://docs.stripe.com/payments/payment-methods#usage local wallet available in South Korea.
   */
  samsung_pay?: PaymentMethodConfigurationUpdateParams.SamsungPay;

  /**
   * Satispay is a [single-use](https://docs.stripe.com/payments/payment-methods#usage) payment method where customers are required to [authenticate](https://docs.stripe.com/payments/payment-methods#customer-actions) their payment. Customers pay by being redirected from your website or app, authorizing the payment with Satispay, then returning to your website or app. You get [immediate notification](https://docs.stripe.com/payments/payment-methods#payment-notification) of whether the payment succeeded or failed.
   */
  satispay?: PaymentMethodConfigurationUpdateParams.Satispay;

  /**
   * Scalapay is a [single-use](https://docs.stripe.com/payments/payment-methods#usage) payment method that lets customers pay in 3 or 4 installments. Customers are redirected from your website or app, authorize the payment with Scalapay, then return to your website or app. You get [immediate notification](https://docs.stripe.com/payments/payment-methods#payment-notification) of whether the payment succeeded or failed.
   */
  scalapay?: PaymentMethodConfigurationUpdateParams.Scalapay;

  /**
   * The [Single Euro Payments Area (SEPA)](https://en.wikipedia.org/wiki/Single_Euro_Payments_Area) is an initiative of the European Union to simplify payments within and across member countries. SEPA established and enforced banking standards to allow for the direct debiting of every EUR-denominated bank account within the SEPA region, check this [page](https://docs.stripe.com/payments/sepa-debit) for more details.
   */
  sepa_debit?: PaymentMethodConfigurationUpdateParams.SepaDebit;

  /**
   * SeQura is a [single-use](https://docs.stripe.com/payments/payment-methods#usage) payment method that offers customers payment terms ranging from 7-120 days. Customers are redirected from your website or app, authorize the payment with SeQura, then return to your website or app. You get [immediate notification](https://docs.stripe.com/payments/payment-methods#payment-notification) of whether the payment succeeded or failed.
   */
  sequra?: PaymentMethodConfigurationUpdateParams.Sequra;

  /**
   * Sezzle is a buy now, pay later payment method where customers split their purchase into installments. Customers are redirected from your website or app, authorize the payment with Sezzle, then return to your website or app. You get [immediate notification](https://docs.stripe.com/payments/payment-methods#payment-notification) of whether the payment succeeded or failed.
   */
  sezzle?: PaymentMethodConfigurationUpdateParams.Sezzle;

  /**
   * The payment method displayed as ShopeePay / SPayLater supports [single use](https://docs.stripe.com/payments/payment-methods#usage) payments through the ShopeePay digital wallet popular in Indonesia. When paying with this payment method, customers authenticate and approve payments using the Shopee app. Desktop checkout is performed by scanning a QR code. When checking out on mobile, customers are redirected to the Shopee app to confirm payment.
   */
  shopeepay?: PaymentMethodConfigurationUpdateParams.Shopeepay;

  /**
   * Stripe users in Europe and the United States can use the [Payment Intents API](https://stripe.com/docs/payments/payment-intents)—a single integration path for creating payments using any supported method—to accept [Sofort](https://www.sofort.com/) payments from customers. Check this [page](https://docs.stripe.com/payments/sofort) for more details.
   */
  sofort?: PaymentMethodConfigurationUpdateParams.Sofort;

  /**
   * Sunbit is a [single-use](https://docs.stripe.com/payments/payment-methods#usage) payment method where customers choose to pay in 3, 6, or 12 installments. Customers are redirected from your website or app, authorize the payment with Sunbit, then return to your website or app. You get [immediate notification](https://docs.stripe.com/payments/payment-methods#payment-notification) of whether the payment succeeded or failed.
   */
  sunbit?: PaymentMethodConfigurationUpdateParams.Sunbit;

  /**
   * Swish is a [real-time](https://docs.stripe.com/payments/real-time) payment method popular in Sweden. It allows customers to [authenticate and approve](https://docs.stripe.com/payments/payment-methods#customer-actions) payments using the Swish mobile app and the Swedish BankID mobile app. Check this [page](https://docs.stripe.com/payments/swish) for more details.
   */
  swish?: PaymentMethodConfigurationUpdateParams.Swish;

  /**
   * Customers are redirected to Toss Pay to authenticate their payment, then return to your website or app. You receive immediate notification of whether the payment succeeded or failed. With recurring access, customers can authorize a reusable mandate for future off-session payments.
   */
  toss_pay?: PaymentMethodConfigurationUpdateParams.TossPay;

  /**
   * Twint is a payment method popular in Switzerland. It allows customers to pay using their mobile phone. Check this [page](https://docs.stripe.com/payments/twint) for more details.
   */
  twint?: PaymentMethodConfigurationUpdateParams.Twint;

  /**
   * Unified Payment Interface (UPI) is India's leading payment method with exponential growth since it launched in 2016.
   */
  upi?: PaymentMethodConfigurationUpdateParams.Upi;

  /**
   * Stripe users in the United States can accept ACH direct debit payments from customers with a US bank account using the Automated Clearing House (ACH) payments system operated by Nacha. Check this [page](https://docs.stripe.com/payments/ach-direct-debit) for more details.
   */
  us_bank_account?: PaymentMethodConfigurationUpdateParams.UsBankAccount;

  /**
   * Vipps is a [single-use](https://docs.stripe.com/payments/payment-methods#usage) card wallet payment method used in Norway. It allows customers to [authenticate and approve](https://docs.stripe.com/payments/payment-methods#customer-actions) payments using the Vipps app. Check this [page](https://docs.stripe.com/payments/vipps) for more details.
   */
  vipps?: PaymentMethodConfigurationUpdateParams.Vipps;

  /**
   * WeChat, owned by Tencent, is China's leading mobile app with over 1 billion monthly active users. Chinese consumers can use WeChat Pay to pay for goods and services inside of businesses' apps and websites. WeChat Pay users buy most frequently in gaming, e-commerce, travel, online education, and food/nutrition. Check this [page](https://docs.stripe.com/payments/wechat-pay) for more details.
   */
  wechat_pay?: PaymentMethodConfigurationUpdateParams.WechatPay;

  /**
   * Zip gives your customers a way to split purchases over a series of payments. Check this [page](https://docs.stripe.com/payments/zip) for more details like country availability.
   */
  zip?: PaymentMethodConfigurationUpdateParams.Zip;
}
export namespace PaymentMethodConfigurationUpdateParams {
  export interface AcssDebit {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: AcssDebit.DisplayPreference;
  }

  export interface AeonPay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: AeonPay.DisplayPreference;
  }

  export interface Affirm {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Affirm.DisplayPreference;
  }

  export interface AfterpayClearpay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: AfterpayClearpay.DisplayPreference;
  }

  export interface Alipay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Alipay.DisplayPreference;
  }

  export interface Alma {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Alma.DisplayPreference;
  }

  export interface AmazonPay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: AmazonPay.DisplayPreference;
  }

  export interface ApplePay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: ApplePay.DisplayPreference;
  }

  export interface ApplePayLater {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: ApplePayLater.DisplayPreference;
  }

  export interface AuBecsDebit {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: AuBecsDebit.DisplayPreference;
  }

  export interface AuPay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: AuPay.DisplayPreference;
  }

  export interface BacsDebit {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: BacsDebit.DisplayPreference;
  }

  export interface Bancontact {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Bancontact.DisplayPreference;
  }

  export interface Billie {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Billie.DisplayPreference;
  }

  export interface Bizum {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Bizum.DisplayPreference;
  }

  export interface Blik {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Blik.DisplayPreference;
  }

  export interface Boleto {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Boleto.DisplayPreference;
  }

  export interface Card {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Card.DisplayPreference;
  }

  export interface Carecredit {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Carecredit.DisplayPreference;
  }

  export interface CartesBancaires {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: CartesBancaires.DisplayPreference;
  }

  export interface Cashapp {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Cashapp.DisplayPreference;
  }

  export interface Crypto {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Crypto.DisplayPreference;
  }

  export interface CustomerBalance {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: CustomerBalance.DisplayPreference;
  }

  export interface Dbarai {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Dbarai.DisplayPreference;
  }

  export interface Eps {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Eps.DisplayPreference;
  }

  export interface Fpx {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Fpx.DisplayPreference;
  }

  export interface FrMealVoucherConecs {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: FrMealVoucherConecs.DisplayPreference;
  }

  export interface Getflex {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Getflex.DisplayPreference;
  }

  export interface Giropay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Giropay.DisplayPreference;
  }

  export interface GooglePay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: GooglePay.DisplayPreference;
  }

  export interface Gopay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Gopay.DisplayPreference;
  }

  export interface Grabpay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Grabpay.DisplayPreference;
  }

  export interface IdBankTransfer {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: IdBankTransfer.DisplayPreference;
  }

  export interface Ideal {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Ideal.DisplayPreference;
  }

  export interface Jcb {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Jcb.DisplayPreference;
  }

  export interface KakaoPay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: KakaoPay.DisplayPreference;
  }

  export interface Klarna {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Klarna.DisplayPreference;
  }

  export interface Konbini {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Konbini.DisplayPreference;
  }

  export interface KrCard {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: KrCard.DisplayPreference;
  }

  export interface Link {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Link.DisplayPreference;
  }

  export interface MbWay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: MbWay.DisplayPreference;
  }

  export interface Merpay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Merpay.DisplayPreference;
  }

  export interface Mobilepay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Mobilepay.DisplayPreference;
  }

  export interface Multibanco {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Multibanco.DisplayPreference;
  }

  export interface NaverPay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: NaverPay.DisplayPreference;
  }

  export interface NzBankAccount {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: NzBankAccount.DisplayPreference;
  }

  export interface Oxxo {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Oxxo.DisplayPreference;
  }

  export interface P24 {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: P24.DisplayPreference;
  }

  export interface PayByBank {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: PayByBank.DisplayPreference;
  }

  export interface Payco {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Payco.DisplayPreference;
  }

  export interface Paynow {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Paynow.DisplayPreference;
  }

  export interface Paypal {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Paypal.DisplayPreference;
  }

  export interface Paypay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Paypay.DisplayPreference;
  }

  export interface Payto {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Payto.DisplayPreference;
  }

  export interface Pix {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Pix.DisplayPreference;
  }

  export interface Promptpay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Promptpay.DisplayPreference;
  }

  export interface Qris {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Qris.DisplayPreference;
  }

  export interface RakutenPay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: RakutenPay.DisplayPreference;
  }

  export interface RevolutPay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: RevolutPay.DisplayPreference;
  }

  export interface SamsungPay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: SamsungPay.DisplayPreference;
  }

  export interface Satispay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Satispay.DisplayPreference;
  }

  export interface Scalapay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Scalapay.DisplayPreference;
  }

  export interface SepaDebit {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: SepaDebit.DisplayPreference;
  }

  export interface Sequra {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Sequra.DisplayPreference;
  }

  export interface Sezzle {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Sezzle.DisplayPreference;
  }

  export interface Shopeepay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Shopeepay.DisplayPreference;
  }

  export interface Sofort {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Sofort.DisplayPreference;
  }

  export interface Sunbit {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Sunbit.DisplayPreference;
  }

  export interface Swish {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Swish.DisplayPreference;
  }

  export interface TossPay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: TossPay.DisplayPreference;
  }

  export interface Twint {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Twint.DisplayPreference;
  }

  export interface Upi {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Upi.DisplayPreference;
  }

  export interface UsBankAccount {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: UsBankAccount.DisplayPreference;
  }

  export interface Vipps {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Vipps.DisplayPreference;
  }

  export interface WechatPay {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: WechatPay.DisplayPreference;
  }

  export interface Zip {
    /**
     * Whether or not the payment method should be displayed.
     */
    display_preference?: Zip.DisplayPreference;
  }

  export namespace AcssDebit {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace AeonPay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Affirm {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace AfterpayClearpay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Alipay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Alma {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace AmazonPay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace ApplePay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace ApplePayLater {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace AuBecsDebit {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace AuPay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace BacsDebit {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Bancontact {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Billie {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Bizum {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Blik {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Boleto {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Card {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Carecredit {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace CartesBancaires {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Cashapp {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Crypto {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace CustomerBalance {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Dbarai {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Eps {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Fpx {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace FrMealVoucherConecs {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Getflex {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Giropay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace GooglePay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Gopay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Grabpay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace IdBankTransfer {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Ideal {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Jcb {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace KakaoPay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Klarna {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Konbini {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace KrCard {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Link {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace MbWay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Merpay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Mobilepay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Multibanco {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace NaverPay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace NzBankAccount {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Oxxo {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace P24 {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace PayByBank {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Payco {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Paynow {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Paypal {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Paypay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Payto {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Pix {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Promptpay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Qris {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace RakutenPay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace RevolutPay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace SamsungPay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Satispay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Scalapay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace SepaDebit {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Sequra {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Sezzle {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Shopeepay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Sofort {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Sunbit {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Swish {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace TossPay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Twint {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Upi {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace UsBankAccount {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Vipps {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace WechatPay {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }

  export namespace Zip {
    export interface DisplayPreference {
      /**
       * The account's preference for whether or not to display this payment method.
       */
      preference?: DisplayPreference.Preference;
    }

    export namespace DisplayPreference {
      export type Preference = 'none' | 'off' | 'on' | OtherString;
    }
  }
}
export interface PaymentMethodConfigurationListParams extends PaginationParams {
  /**
   * Whether the configuration is active.
   */
  active?: boolean;

  /**
   * The Connect application to filter by.
   */
  application?: Emptyable<string>;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
