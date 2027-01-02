// File generated from our OpenAPI spec

import {StripeResource} from '../../StripeResource.js';
import {OtherString} from '../../shared.js';
import {RequestOptions, Response} from '../../lib.js';

export class IssuedTokenResource extends StripeResource {
  /**
   * Retrieves an existing SharedPaymentIssuedToken object
   */
  retrieve(
    id: string,
    params?: SharedPayment.IssuedTokenRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<IssuedToken>> {
    return this._makeRequest(
      'GET',
      `/v1/shared_payment/issued_tokens/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Creates a SharedPaymentIssuedToken.
   */
  create(
    params?: SharedPayment.IssuedTokenCreateParams,
    options?: RequestOptions
  ): Promise<Response<IssuedToken>> {
    return this._makeRequest(
      'POST',
      '/v1/shared_payment/issued_tokens',
      params,
      options
    ) as any;
  }
  /**
   * Revokes a SharedPaymentIssuedToken
   */
  revoke(
    id: string,
    params?: SharedPayment.IssuedTokenRevokeParams,
    options?: RequestOptions
  ): Promise<Response<IssuedToken>> {
    return this._makeRequest(
      'POST',
      `/v1/shared_payment/issued_tokens/${encodeURIComponent(id)}/revoke`,
      params,
      options
    ) as any;
  }
}
export interface IssuedToken {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'shared_payment.issued_token';

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created: number;

  /**
   * Time at which this SharedPaymentIssuedToken was deactivated.
   */
  deactivated_at: number | null;

  /**
   * The reason why the SharedPaymentIssuedToken has been deactivated.
   */
  deactivated_reason: IssuedToken.DeactivatedReason | null;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * If present, describes the action required to make this `SharedPaymentIssuedToken` usable for payments. Present when the token is in `requires_action` state.
   */
  next_action: IssuedToken.NextAction | null;

  /**
   * ID of an existing PaymentMethod.
   */
  payment_method: string;

  /**
   * Referral fee details of the SharedPaymentIssuedToken.
   */
  referral_fee_details?: IssuedToken.ReferralFeeDetails | null;

  /**
   * If the customer does not exit their browser while authenticating, they will be redirected to this specified URL after completion.
   */
  return_url?: string | null;

  /**
   * Risk details of the SharedPaymentIssuedToken.
   */
  risk_details?: IssuedToken.RiskDetails | null;

  /**
   * Seller details of the SharedPaymentIssuedToken, including network_id and external_id.
   */
  seller_details: IssuedToken.SellerDetails | null;

  /**
   * Indicates that you intend to save the PaymentMethod of this SharedPaymentToken to a customer later.
   */
  setup_future_usage: 'on_session' | null;

  /**
   * Metadata about the SharedPaymentIssuedToken.
   */
  shared_metadata: {
    [key: string]: string;
  } | null;

  /**
   * Status of this SharedPaymentIssuedToken, one of `active`, `requires_action`, or `deactivated`.
   */
  status: IssuedToken.Status | null;

  /**
   * Usage details of the SharedPaymentIssuedToken
   */
  usage_details: IssuedToken.UsageDetails | null;

  /**
   * Usage limits of the SharedPaymentIssuedToken.
   */
  usage_limits: IssuedToken.UsageLimits | null;

  /**
   * Set to true when using Stripe.js, iOS, or Android client-side SDKs to handle next actions.
   */
  use_stripe_sdk: boolean | null;
}
export namespace IssuedToken {
  export type DeactivatedReason =
    | 'consumed'
    | 'expired'
    | 'resolved'
    | 'revoked'
    | OtherString;

  export interface NextAction {
    /**
     * The selected verification method when `next_action.type` is `confirm_otp`.
     */
    confirm_otp?: NextAction.ConfirmOtp | null;

    /**
     * Available verification methods when `next_action.type` is `initiate_otp`.
     */
    initiate_otp?: NextAction.InitiateOtp | null;

    /**
     * Contains details for handling the next action by redirecting the customer. Present when `next_action.type` is `redirect_to_url`.
     */
    redirect_to_url: NextAction.RedirectToUrl | null;

    /**
     * Specifies the type of next action required. Determines which child attribute contains action details.
     */
    type: NextAction.Type;

    /**
     * Contains details for handling the next action using Stripe.js, iOS, or Android SDKs. Present when `next_action.type` is `use_stripe_sdk`.
     */
    use_stripe_sdk: NextAction.UseStripeSdk | null;
  }

  export interface ReferralFeeDetails {
    /**
     * The Customer to be invoiced for fees assessed.
     */
    customer: string;

    /**
     * The account to be invoiced for fees assessed.
     */
    customer_account: string | null;

    /**
     * The percentage of the payment charged as a referral fee.
     */
    referral_fee_percent: number;
  }

  export interface RiskDetails {
    /**
     * Risk insights for this token, including scores and recommended actions for each risk type.
     */
    insights: RiskDetails.Insights;
  }

  export interface SellerDetails {
    /**
     * A unique id within a network that identifies a logical seller. This should usually be the merchant id on the seller platform.
     */
    external_id: string;

    /**
     * The unique and logical string that identifies the seller platform that this SharedToken is being created for.
     */
    network_business_profile: string;
  }

  export type Status =
    | 'active'
    | 'deactivated'
    | 'requires_action'
    | OtherString;

  export interface UsageDetails {
    /**
     * The total amount captured using this SharedPaymentToken.
     */
    amount_captured: UsageDetails.AmountCaptured | null;
  }

  export interface UsageLimits {
    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    currency: string;

    /**
     * Time at which this SharedPaymentToken expires and can no longer be used to confirm a PaymentIntent.
     */
    expires_at: number | null;

    /**
     * Max amount that can be captured using this SharedPaymentToken.
     */
    max_amount: number;

    /**
     * The recurring schedule for the shared payment token's amount usage restrictions.
     */
    recurring?: UsageLimits.Recurring | null;

    /**
     * The recurring interval at which the shared payment token's amount usage restrictions reset.
     */
    recurring_interval?: UsageLimits.RecurringInterval | null;
  }

  export namespace NextAction {
    export interface ConfirmOtp {
      /**
       * The selected authentication method ID.
       */
      auth_method_id: string;
    }

    export interface InitiateOtp {
      /**
       * The available issuer-provided methods for receiving a verification code.
       */
      auth_methods: Array<InitiateOtp.AuthMethod>;
    }

    export interface RedirectToUrl {
      /**
       * If the customer does not exit their browser while authenticating, they will be redirected to this specified URL after completion.
       */
      return_url: string;

      /**
       * The URL you must redirect your customer to in order to authenticate the payment.
       */
      url: string;
    }

    export type Type =
      | 'confirm_otp'
      | 'initiate_otp'
      | 'redirect_to_url'
      | 'use_stripe_sdk'
      | OtherString;

    export interface UseStripeSdk {
      /**
       * A base64-encoded string used by Stripe.js and the iOS and Android client SDKs to handle the next action. Its content is subject to change.
       */
      value: string;
    }

    export namespace InitiateOtp {
      export interface AuthMethod {
        /**
         * The opaque partner authentication method ID.
         */
        id: string;

        /**
         * The masked phone number or email address supplied by the issuer.
         */
        masked_destination: string | null;

        /**
         * The verification code delivery channel.
         */
        type: AuthMethod.Type;
      }

      export namespace AuthMethod {
        export type Type = 'email' | 'sms' | OtherString;
      }
    }
  }

  export namespace RiskDetails {
    export interface Insights {
      /**
       * Bot risk insight.
       */
      bot?: Insights.Bot | null;

      /**
       * Card issuer decline risk insight.
       */
      card_issuer_decline?: Insights.CardIssuerDecline | null;

      /**
       * Card testing risk insight.
       */
      card_testing?: Insights.CardTesting | null;

      /**
       * Fraudulent dispute risk insight.
       */
      fraudulent_dispute: Insights.FraudulentDispute | null;

      /**
       * Stolen card risk insight.
       */
      stolen_card?: Insights.StolenCard | null;
    }

    export namespace Insights {
      export interface Bot {
        /**
         * Recommended action for this insight.
         */
        recommended_action: string;

        /**
         * Risk score for this insight.
         */
        score: number;
      }

      export interface CardIssuerDecline {
        /**
         * Recommended action for this insight.
         */
        recommended_action: string;

        /**
         * Risk score for this insight.
         */
        score: number;
      }

      export interface CardTesting {
        /**
         * Recommended action for this insight.
         */
        recommended_action: string;

        /**
         * Risk score for this insight.
         */
        score: number;
      }

      export interface FraudulentDispute {
        /**
         * Recommended action for this insight.
         */
        recommended_action: string;

        /**
         * Risk score for this insight.
         */
        score: number;
      }

      export interface StolenCard {
        /**
         * Recommended action for this insight.
         */
        recommended_action: string;

        /**
         * Risk score for this insight.
         */
        score: number;
      }
    }
  }

  export namespace UsageDetails {
    export interface AmountCaptured {
      /**
       * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
       */
      currency: string;

      /**
       * Integer value of the amount in the smallest currency unit.
       */
      value: number;
    }
  }

  export namespace UsageLimits {
    export interface Recurring {
      /**
       * The interval at which the shared payment token's amount usage restrictions reset.
       */
      interval: Recurring.Interval;

      /**
       * The number of intervals between each reset.
       */
      interval_count: number;
    }

    export type RecurringInterval = 'month' | 'week' | 'year' | OtherString;

    export namespace Recurring {
      export type Interval =
        | 'day'
        | 'hour'
        | 'month'
        | 'week'
        | 'year'
        | OtherString;
    }
  }
}
export namespace SharedPayment {
  export interface IssuedTokenCreateParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * The ID of an Issuing card (`ic_...`) associated with this SharedPaymentToken.
     */
    issuing_card?: string;

    /**
     * The PaymentMethod that is going to be shared by the SharedPaymentIssuedToken.
     */
    payment_method?: string;

    /**
     * Referral fee details for this SharedPaymentToken.
     */
    referral_fee_details?: IssuedTokenCreateParams.ReferralFeeDetails;

    /**
     * If the customer does not exit their browser while authenticating, they will be redirected to this specified URL after completion.
     */
    return_url?: string;

    /**
     * {% if $features.spt_issuer_scoped_creation_lifecycle %}
     * The recipient of the SharedPaymentIssuedToken. Omit this parameter or set `seller_details.network_business_profile` to your account's own business profile to create a token that you resolve yourself.
     * {% else /%}
     * Seller details of the SharedPaymentIssuedToken, including network_id and external_id.
     * {% /if %}
     */
    seller_details?: IssuedTokenCreateParams.SellerDetails;

    /**
     * Indicates that you intend to save the PaymentMethod of this SharedPaymentToken to a customer later.
     */
    setup_future_usage?: 'on_session';

    /**
     * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to the SharedPaymentIssuedToken. The values here are visible by default with the party that you share this SharedPaymentIssuedToken with.
     */
    shared_metadata?: {
      [key: string]: string;
    };

    /**
     * {% if $features.spt_issuer_scoped_creation_lifecycle %}
     * Limits on how this SharedPaymentToken can be used. Tokens created without usage limits expire after 10 minutes. You can't resolve these tokens.
     * {% else /%}
     * Limits on how this SharedPaymentToken can be used.
     * {% /if %}
     */
    usage_limits?: IssuedTokenCreateParams.UsageLimits;

    /**
     * Set to true when using Stripe.js, iOS, or Android client-side SDKs to handle next actions.
     */
    use_stripe_sdk?: boolean;
  }

  export namespace IssuedTokenCreateParams {
    export interface ReferralFeeDetails {
      /**
       * The Customer to be invoiced for fees assessed.
       */
      customer?: string;

      /**
       * The account with a Customer configuration to be invoiced for fees assessed.
       */
      customer_account?: string;

      /**
       * The percentage of the payment to charge as a referral fee, from 0 through 50 with at most two decimal places.
       */
      referral_fee_percent: number;
    }

    export interface SellerDetails {
      /**
       * A unique id within a network that identifies a logical seller, usually this would be the unique merchant id.
       */
      external_id?: string;

      /**
       * A string that identifies the network that this SharedToken is being created for.
       */
      network_business_profile?: string;
    }

    export interface UsageLimits {
      /**
       * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
       */
      currency: string;

      /**
       * Time at which this SharedPaymentToken expires and can no longer be used to confirm a PaymentIntent.
       */
      expires_at?: number;

      /**
       * Max amount that can be captured using this SharedPaymentToken
       */
      max_amount: number;

      /**
       * The recurring schedule for the shared payment token's amount usage restrictions.
       */
      recurring?: UsageLimits.Recurring;

      /**
       * The recurring interval at which the shared payment token's amount usage restrictions reset.
       */
      recurring_interval?: UsageLimits.RecurringInterval;
    }

    export namespace UsageLimits {
      export interface Recurring {
        /**
         * The interval at which the shared payment token's amount usage restrictions reset.
         */
        interval: Recurring.Interval;

        /**
         * The number of intervals between each reset. Defaults to 1.
         */
        interval_count?: number;
      }

      export type RecurringInterval = 'month' | 'week' | 'year' | OtherString;

      export namespace Recurring {
        export type Interval =
          | 'day'
          | 'hour'
          | 'month'
          | 'week'
          | 'year'
          | OtherString;
      }
    }
  }
}
export namespace SharedPayment {
  export interface IssuedTokenRetrieveParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
export namespace SharedPayment {
  export interface IssuedTokenRevokeParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
