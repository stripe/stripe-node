// File generated from our OpenAPI spec

import {StripeResource} from '../../StripeResource.js';
import {Configuration} from './Configurations.js';
import {OtherString} from '../../shared.js';
import {RequestOptions, Response} from '../../lib.js';

export class SessionResource extends StripeResource {
  /**
   * Creates a session of the customer portal.
   */
  create(
    params?: BillingPortal.SessionCreateParams,
    options?: RequestOptions
  ): Promise<Response<Session>> {
    return this._makeRequest(
      'POST',
      '/v1/billing_portal/sessions',
      params,
      options
    ) as any;
  }
}
export interface Session {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'billing_portal.session';

  /**
   * Behavior after the portal session expires.
   */
  after_expiration?: Session.AfterExpiration | null;

  /**
   * The configuration used by this session, describing the features available.
   */
  configuration: string | Configuration;

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created: number;

  /**
   * The ID of the customer for this session.
   */
  customer: string;

  /**
   * The ID of the account for this session.
   */
  customer_account: string | null;

  /**
   * Information about a specific flow for the customer to go through. See the [docs](https://docs.stripe.com/customer-management/portal-deep-links) to learn more about using customer portal deep links and flows.
   */
  flow: Session.Flow | null;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * The IETF language tag of the locale Customer Portal is displayed in. If blank or auto, the customer's `preferred_locales` or browser's locale is used.
   */
  locale: Session.Locale | null;

  /**
   * The account for which the session was created on behalf of. When specified, only subscriptions and invoices with this `on_behalf_of` account appear in the portal. For more information, see the [docs](https://docs.stripe.com/connect/separate-charges-and-transfers#settlement-merchant). Use the [Accounts API](https://docs.stripe.com/api/accounts/object#account_object-settings-branding) to modify the `on_behalf_of` account's branding settings, which the portal displays.
   */
  on_behalf_of: string | null;

  /**
   * The URL to redirect customers to when they click on the portal's link to return to your website.
   */
  return_url: string | null;

  /**
   * The short-lived URL of the session that gives customers access to the customer portal.
   */
  url: string;
}
export namespace Session {
  export interface AfterExpiration {
    /**
     * Configuration for authenticating the customer after the session expires.
     */
    customer_login: AfterExpiration.CustomerLogin | null;

    /**
     * The behavior to apply when the session expires.
     */
    type: AfterExpiration.Type;
  }

  export interface Flow {
    after_completion: Flow.AfterCompletion;

    /**
     * Configuration when `flow.type=customer_update`.
     */
    customer_update: Flow.CustomerUpdate | null;

    /**
     * Configuration when `flow.type=payment_method_update`.
     */
    payment_method_update?: Flow.PaymentMethodUpdate | null;

    /**
     * Configuration when `flow.type=subscription_cancel`.
     */
    subscription_cancel: Flow.SubscriptionCancel | null;

    /**
     * Configuration when `flow.type=subscription_pause`.
     */
    subscription_pause: Flow.SubscriptionPause | null;

    /**
     * Configuration when `flow.type=subscription_update`.
     */
    subscription_update: Flow.SubscriptionUpdate | null;

    /**
     * Configuration when `flow.type=subscription_update_confirm`.
     */
    subscription_update_confirm: Flow.SubscriptionUpdateConfirm | null;

    /**
     * Type of flow that the customer will go through.
     */
    type: Flow.Type;
  }

  export type Locale =
    | 'auto'
    | 'bg'
    | 'cs'
    | 'da'
    | 'de'
    | 'el'
    | 'en'
    | 'en-AU'
    | 'en-CA'
    | 'en-GB'
    | 'en-IE'
    | 'en-IN'
    | 'en-NZ'
    | 'en-SG'
    | 'es'
    | 'es-419'
    | 'et'
    | 'fi'
    | 'fil'
    | 'fr'
    | 'fr-CA'
    | 'hr'
    | 'hu'
    | 'id'
    | 'it'
    | 'ja'
    | 'ko'
    | 'lt'
    | 'lv'
    | 'ms'
    | 'mt'
    | 'nb'
    | 'nl'
    | 'pl'
    | 'pt'
    | 'pt-BR'
    | 'ro'
    | 'ru'
    | 'sk'
    | 'sl'
    | 'sv'
    | 'th'
    | 'tr'
    | 'vi'
    | 'zh'
    | 'zh-HK'
    | 'zh-TW'
    | OtherString;

  export namespace AfterExpiration {
    export interface CustomerLogin {
      /**
       * The time after which the customer can no longer recover this session.
       */
      expires_at: number | null;
    }

    export type Type = 'customer_login' | OtherString;
  }

  export namespace Flow {
    export interface AfterCompletion {
      /**
       * Configuration when `after_completion.type=hosted_confirmation`.
       */
      hosted_confirmation: AfterCompletion.HostedConfirmation | null;

      /**
       * Configuration when `after_completion.type=redirect`.
       */
      redirect: AfterCompletion.Redirect | null;

      /**
       * The specified type of behavior after the flow is completed.
       */
      type: AfterCompletion.Type;
    }

    export interface CustomerUpdate {}

    export interface PaymentMethodUpdate {
      /**
       * The ID of the subscription whose payment method the customer will update.
       */
      subscription: string | null;
    }

    export interface SubscriptionCancel {
      /**
       * Specify a retention strategy to be used in the cancellation flow.
       */
      retention: SubscriptionCancel.Retention | null;

      /**
       * The ID of the subscription to be canceled.
       */
      subscription: string;
    }

    export interface SubscriptionPause {
      /**
       * The ID of the subscription to be paused.
       */
      subscription: string;
    }

    export interface SubscriptionUpdate {
      /**
       * The ID of the subscription to be updated.
       */
      subscription: string;
    }

    export interface SubscriptionUpdateConfirm {
      /**
       * The coupon or promotion code to apply to this subscription update.
       */
      discounts: Array<SubscriptionUpdateConfirm.Discount> | null;

      /**
       * The [subscription item](https://docs.stripe.com/api/subscription_items) to be updated through this flow. Currently, only up to one may be specified and subscriptions with multiple items are not updatable.
       */
      items: Array<SubscriptionUpdateConfirm.Item>;

      /**
       * The ID of the subscription to be updated.
       */
      subscription: string;
    }

    export type Type =
      | 'customer_update'
      | 'payment_method_update'
      | 'subscription_cancel'
      | 'subscription_pause'
      | 'subscription_update'
      | 'subscription_update_confirm'
      | OtherString;

    export namespace AfterCompletion {
      export interface HostedConfirmation {
        /**
         * A custom message to display to the customer after the flow is completed.
         */
        custom_message: string | null;
      }

      export interface Redirect {
        /**
         * The URL the customer will be redirected to after the flow is completed.
         */
        return_url: string;
      }

      export type Type =
        | 'hosted_confirmation'
        | 'portal_homepage'
        | 'redirect'
        | OtherString;
    }

    export namespace SubscriptionCancel {
      export interface Retention {
        /**
         * Configuration when `retention.type=coupon_offer`.
         */
        coupon_offer: Retention.CouponOffer | null;

        /**
         * Type of retention strategy that will be used.
         */
        type: 'coupon_offer';
      }

      export namespace Retention {
        export interface CouponOffer {
          /**
           * The ID of the coupon to be offered.
           */
          coupon: string;
        }
      }
    }

    export namespace SubscriptionUpdateConfirm {
      export interface Discount {
        /**
         * The ID of the coupon to apply to this subscription update.
         */
        coupon: string | null;

        /**
         * The ID of a promotion code to apply to this subscription update.
         */
        promotion_code: string | null;
      }

      export interface Item {
        /**
         * The ID of the [subscription item](https://docs.stripe.com/api/subscriptions/object#subscription_object-items-data-id) to be updated.
         */
        id: string | null;

        /**
         * The price the customer should subscribe to through this flow. The price must also be included in the configuration's [`features.subscription_update.products`](https://docs.stripe.com/api/customer_portal/configuration#portal_configuration_object-features-subscription_update-products).
         */
        price: string | null;

        /**
         * [Quantity](https://docs.stripe.com/subscriptions/quantities) for this item that the customer should subscribe to through this flow.
         */
        quantity?: number;
      }
    }
  }
}
export namespace BillingPortal {
  export interface SessionCreateParams {
    /**
     * Behavior after the portal session expires.
     */
    after_expiration?: SessionCreateParams.AfterExpiration;

    /**
     * The ID of an existing [configuration](https://docs.stripe.com/api/customer_portal/configurations) to use for this session, describing its functionality and features. If not specified, the session uses the default configuration.
     */
    configuration?: string;

    /**
     * The ID of an existing customer.
     */
    customer?: string;

    /**
     * The ID of an existing account.
     */
    customer_account?: string;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * Information about a specific flow for the customer to go through. See the [docs](https://docs.stripe.com/customer-management/portal-deep-links) to learn more about using customer portal deep links and flows.
     */
    flow_data?: SessionCreateParams.FlowData;

    /**
     * The IETF language tag of the locale customer portal is displayed in. If blank or auto, the customer's `preferred_locales` or browser's locale is used.
     */
    locale?: SessionCreateParams.Locale;

    /**
     * The `on_behalf_of` account to use for this session. When specified, only subscriptions and invoices with this `on_behalf_of` account appear in the portal. For more information, see the [docs](https://docs.stripe.com/connect/separate-charges-and-transfers#settlement-merchant). Use the [Accounts API](https://docs.stripe.com/api/accounts/object#account_object-settings-branding) to modify the `on_behalf_of` account's branding settings, which the portal displays.
     */
    on_behalf_of?: string;

    /**
     * The default URL to redirect customers to when they click on the portal's link to return to your website.
     */
    return_url?: string;
  }

  export namespace SessionCreateParams {
    export interface AfterExpiration {
      /**
       * Configuration for authenticating the customer after the session expires.
       */
      customer_login?: AfterExpiration.CustomerLogin;

      /**
       * The behavior to apply when the session expires.
       */
      type: AfterExpiration.Type;
    }

    export interface FlowData {
      /**
       * Behavior after the flow is completed.
       */
      after_completion?: FlowData.AfterCompletion;

      /**
       * Configuration when `flow_data.type=payment_method_update`.
       */
      payment_method_update?: FlowData.PaymentMethodUpdate;

      /**
       * Configuration when `flow_data.type=subscription_cancel`.
       */
      subscription_cancel?: FlowData.SubscriptionCancel;

      /**
       * Configuration when `flow_data.type=subscription_pause`.
       */
      subscription_pause?: FlowData.SubscriptionPause;

      /**
       * Configuration when `flow_data.type=subscription_update`.
       */
      subscription_update?: FlowData.SubscriptionUpdate;

      /**
       * Configuration when `flow_data.type=subscription_update_confirm`.
       */
      subscription_update_confirm?: FlowData.SubscriptionUpdateConfirm;

      /**
       * Type of flow that the customer will go through.
       */
      type: FlowData.Type;
    }

    export type Locale =
      | 'auto'
      | 'bg'
      | 'cs'
      | 'da'
      | 'de'
      | 'el'
      | 'en'
      | 'en-AU'
      | 'en-CA'
      | 'en-GB'
      | 'en-IE'
      | 'en-IN'
      | 'en-NZ'
      | 'en-SG'
      | 'es'
      | 'es-419'
      | 'et'
      | 'fi'
      | 'fil'
      | 'fr'
      | 'fr-CA'
      | 'hr'
      | 'hu'
      | 'id'
      | 'it'
      | 'ja'
      | 'ko'
      | 'lt'
      | 'lv'
      | 'ms'
      | 'mt'
      | 'nb'
      | 'nl'
      | 'pl'
      | 'pt'
      | 'pt-BR'
      | 'ro'
      | 'ru'
      | 'sk'
      | 'sl'
      | 'sv'
      | 'th'
      | 'tr'
      | 'vi'
      | 'zh'
      | 'zh-HK'
      | 'zh-TW'
      | OtherString;

    export namespace AfterExpiration {
      export interface CustomerLogin {
        /**
         * The Unix timestamp after which the customer can no longer recover this session. Leave unset to allow recovery without a deadline.
         */
        expires_at?: number;
      }

      export type Type = 'customer_login' | OtherString;
    }

    export namespace FlowData {
      export interface AfterCompletion {
        /**
         * Configuration when `after_completion.type=hosted_confirmation`.
         */
        hosted_confirmation?: AfterCompletion.HostedConfirmation;

        /**
         * Configuration when `after_completion.type=redirect`.
         */
        redirect?: AfterCompletion.Redirect;

        /**
         * The specified behavior after the flow is completed.
         */
        type: AfterCompletion.Type;
      }

      export interface PaymentMethodUpdate {
        /**
         * The ID of the subscription whose payment method the customer will update. The new payment method is set as the subscription's `default_payment_method` instead of the customer's `invoice_settings.default_payment_method`. Only supported in the redesigned customer portal.
         */
        subscription?: string;
      }

      export interface SubscriptionCancel {
        /**
         * Specify a retention strategy to be used in the cancellation flow.
         */
        retention?: SubscriptionCancel.Retention;

        /**
         * The ID of the subscription to be canceled.
         */
        subscription: string;
      }

      export interface SubscriptionPause {
        /**
         * The ID of the subscription to be paused.
         */
        subscription: string;
      }

      export interface SubscriptionUpdate {
        /**
         * The ID of the subscription to be updated.
         */
        subscription: string;
      }

      export interface SubscriptionUpdateConfirm {
        /**
         * The coupon or promotion code to apply to this subscription update.
         */
        discounts?: Array<SubscriptionUpdateConfirm.Discount>;

        /**
         * The [subscription item](https://docs.stripe.com/api/subscription_items) to be updated through this flow. Currently, only up to one may be specified and subscriptions with multiple items are not updatable.
         */
        items: Array<SubscriptionUpdateConfirm.Item>;

        /**
         * The ID of the subscription to be updated.
         */
        subscription: string;
      }

      export type Type =
        | 'customer_update'
        | 'payment_method_update'
        | 'subscription_cancel'
        | 'subscription_pause'
        | 'subscription_update'
        | 'subscription_update_confirm'
        | OtherString;

      export namespace AfterCompletion {
        export interface HostedConfirmation {
          /**
           * A custom message to display to the customer after the flow is completed.
           */
          custom_message?: string;
        }

        export interface Redirect {
          /**
           * The URL the customer will be redirected to after the flow is completed.
           */
          return_url: string;
        }

        export type Type =
          | 'hosted_confirmation'
          | 'portal_homepage'
          | 'redirect'
          | OtherString;
      }

      export namespace SubscriptionCancel {
        export interface Retention {
          /**
           * Configuration when `retention.type=coupon_offer`.
           */
          coupon_offer: Retention.CouponOffer;

          /**
           * Type of retention strategy to use with the customer.
           */
          type: 'coupon_offer';
        }

        export namespace Retention {
          export interface CouponOffer {
            /**
             * The ID of the coupon to be offered.
             */
            coupon: string;
          }
        }
      }

      export namespace SubscriptionUpdateConfirm {
        export interface Discount {
          /**
           * The ID of the coupon to apply to this subscription update.
           */
          coupon?: string;

          /**
           * The ID of a promotion code to apply to this subscription update.
           */
          promotion_code?: string;
        }

        export interface Item {
          /**
           * The ID of the [subscription item](https://docs.stripe.com/api/subscriptions/object#subscription_object-items-data-id) to be updated.
           */
          id: string;

          /**
           * The price the customer should subscribe to through this flow. The price must also be included in the configuration's [`features.subscription_update.products`](https://docs.stripe.com/api/customer_portal/configuration#portal_configuration_object-features-subscription_update-products).
           */
          price?: string;

          /**
           * [Quantity](https://docs.stripe.com/subscriptions/quantities) for this item that the customer should subscribe to through this flow.
           */
          quantity?: number;
        }
      }
    }
  }
}
