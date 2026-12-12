// File generated from our OpenAPI spec

import {StripeResource} from '../../../StripeResource.js';
import {OtherString, Decimal} from '../../../shared.js';
import {RequestOptions, V2ListPromise, Response} from '../../../lib.js';

export class AccountSignalResource extends StripeResource {
  /**
   * Lists AccountSignals for a given account or customer, newest first. Signals more than 180 days old are omitted.
   * By default, returns only the latest matching AccountSignal for each requested signal type.
   * Set latest_per_type to false to include matching historical signals. Filtering and latest-per-type selection occur before pagination.
   */
  list(
    params: V2.Signals.AccountSignalListParams,
    options?: RequestOptions
  ): V2ListPromise<AccountSignal> {
    return this._makeRequest(
      'GET',
      '/v2/signals/account_signals',
      params,
      options,
      {
        methodType: 'list',
        responseSchema: {
          kind: 'object',
          fields: {
            data: {
              kind: 'array',
              element: {
                kind: 'object',
                fields: {
                  fraudulent_merchant: {
                    kind: 'object',
                    fields: {probability: {kind: 'decimal_string'}},
                  },
                  merchant_delinquency: {
                    kind: 'object',
                    fields: {probability: {kind: 'decimal_string'}},
                  },
                  payment_delinquency_exposure: {
                    kind: 'object',
                    fields: {
                      additional_details: {
                        kind: 'object',
                        fields: {
                          gross_exposure_amount: {
                            kind: 'object',
                            fields: {value: {kind: 'int64_string'}},
                          },
                        },
                      },
                      exposure_amount: {
                        kind: 'object',
                        fields: {value: {kind: 'int64_string'}},
                      },
                    },
                  },
                  user_account_sharing: {
                    kind: 'object',
                    fields: {score: {kind: 'decimal_string'}},
                  },
                  user_affinity: {
                    kind: 'object',
                    fields: {score: {kind: 'decimal_string'}},
                  },
                  user_buyer_classification: {
                    kind: 'object',
                    fields: {buyer_type_score: {kind: 'decimal_string'}},
                  },
                  user_multi_accounting: {
                    kind: 'object',
                    fields: {score: {kind: 'decimal_string'}},
                  },
                },
              },
            },
          },
        },
      }
    ) as any;
  }
  /**
   * Retrieves an AccountSignal by its ID for up to 180 days after creation. Signals more than 180 days old are inaccessible.
   */
  retrieve(
    id: string,
    params?: V2.Signals.AccountSignalRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<AccountSignal>> {
    return this._makeRequest(
      'GET',
      `/v2/signals/account_signals/${encodeURIComponent(id)}`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            fraudulent_merchant: {
              kind: 'object',
              fields: {probability: {kind: 'decimal_string'}},
            },
            merchant_delinquency: {
              kind: 'object',
              fields: {probability: {kind: 'decimal_string'}},
            },
            payment_delinquency_exposure: {
              kind: 'object',
              fields: {
                additional_details: {
                  kind: 'object',
                  fields: {
                    gross_exposure_amount: {
                      kind: 'object',
                      fields: {value: {kind: 'int64_string'}},
                    },
                  },
                },
                exposure_amount: {
                  kind: 'object',
                  fields: {value: {kind: 'int64_string'}},
                },
              },
            },
            user_account_sharing: {
              kind: 'object',
              fields: {score: {kind: 'decimal_string'}},
            },
            user_affinity: {
              kind: 'object',
              fields: {score: {kind: 'decimal_string'}},
            },
            user_buyer_classification: {
              kind: 'object',
              fields: {buyer_type_score: {kind: 'decimal_string'}},
            },
            user_multi_accounting: {
              kind: 'object',
              fields: {score: {kind: 'decimal_string'}},
            },
          },
        },
      }
    ) as any;
  }
}
export interface AccountSignal {
  /**
   * Unique identifier for the account signal.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value of the object field.
   */
  object: 'v2.signals.account_signal';

  /**
   * The account or customer this signal is associated with.
   */
  account_details?: AccountSignal.AccountDetails;

  /**
   * The account evaluation that produced this signal, if applicable.
   */
  account_evaluation?: string;

  /**
   * Data for the account takeover signal. Present only when type is account_takeover.
   */
  account_takeover?: AccountSignal.AccountTakeover;

  /**
   * Timestamp at which the signal was created.
   */
  created: string;

  /**
   * Data for the customer risk signal. Present only when type is customer_risk.
   */
  customer_risk?: AccountSignal.CustomerRisk;

  /**
   * Data for the fraudulent merchant signal. Present only when type is fraudulent_merchant.
   */
  fraudulent_merchant?: AccountSignal.FraudulentMerchant;

  /**
   * Data for the fraudulent website signal. Present only when type is fraudulent_website.
   */
  fraudulent_website?: AccountSignal.FraudulentWebsite;

  /**
   * Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
   */
  livemode: boolean;

  /**
   * Data for the merchant delinquency signal. Present only when type is merchant_delinquency.
   */
  merchant_delinquency?: AccountSignal.MerchantDelinquency;

  /**
   * Data for the payment delinquency exposure signal. Present only when type is payment_delinquency_exposure.
   */
  payment_delinquency_exposure?: AccountSignal.PaymentDelinquencyExposure;

  /**
   * The type of signal.
   */
  type: AccountSignal.Type;

  /**
   * Data for the user account-sharing signal. Present only when type is user_account_sharing.
   */
  user_account_sharing?: AccountSignal.UserAccountSharing;

  /**
   * Data for the user affinity signal. Present only when type is user_affinity.
   */
  user_affinity?: AccountSignal.UserAffinity;

  /**
   * Data for the user buyer classification signal. Present only when type is user_buyer_classification.
   */
  user_buyer_classification?: AccountSignal.UserBuyerClassification;

  /**
   * Data for the user multi-accounting signal. Present only when type is user_multi_accounting.
   */
  user_multi_accounting?: AccountSignal.UserMultiAccounting;
}
export namespace AccountSignal {
  export interface AccountDetails {
    /**
     * The v2 account ID of the account.
     */
    account?: string;

    /**
     * The v1 customer ID of the account, for users not yet migrated to v2/accounts.
     */
    customer?: string;
  }

  export interface AccountTakeover {
    /**
     * Categorical assessment of the account takeover risk.
     */
    risk_level: AccountTakeover.RiskLevel;
  }

  export interface CustomerRisk {
    /**
     * Supplementary contextual data for the signal, including indicators. Absent when no indicators are available.
     */
    additional_details?: CustomerRisk.AdditionalDetails;

    /**
     * Categorical assessment of the customer's risk of fraudulent or abusive activity.
     */
    risk_level: CustomerRisk.RiskLevel;
  }

  export interface FraudulentMerchant {
    /**
     * Supplementary contextual data for the signal, including indicators.
     */
    additional_details?: FraudulentMerchant.AdditionalDetails;

    /**
     * The probability of the merchant being fraudulent. Can be between 0.00 and 100.00. Absent when risk level is unknown,
     * or when the user is not on a product tier that includes numeric scores.
     */
    probability?: Decimal;

    /**
     * Categorical assessment of the fraudulent merchant risk based on probability.
     */
    risk_level: FraudulentMerchant.RiskLevel;
  }

  export interface FraudulentWebsite {
    /**
     * Additional information about the fraudulent website evaluation, when available.
     */
    additional_details?: FraudulentWebsite.AdditionalDetails;

    /**
     * Categorical assessment of the fraudulent website risk.
     */
    risk_level: FraudulentWebsite.RiskLevel;
  }

  export interface MerchantDelinquency {
    /**
     * Supplementary contextual data for the signal, including indicators.
     */
    additional_details?: MerchantDelinquency.AdditionalDetails;

    /**
     * The probability of delinquency. Can be between 0.00 and 100.00. Absent when risk level is unknown,
     * or when the user is not on a product tier that includes numeric scores.
     */
    probability?: Decimal;

    /**
     * Categorical assessment of the delinquency risk based on probability.
     */
    risk_level: MerchantDelinquency.RiskLevel;
  }

  export interface PaymentDelinquencyExposure {
    /**
     * Additional details about the exposure assessment.
     */
    additional_details: PaymentDelinquencyExposure.AdditionalDetails;

    /**
     * The exposure amount if this account becomes delinquent.
     */
    exposure_amount: PaymentDelinquencyExposure.ExposureAmount;
  }

  export type Type =
    | 'account_takeover'
    | 'customer_risk'
    | 'fraudulent_merchant'
    | 'fraudulent_website'
    | 'merchant_delinquency'
    | 'payment_delinquency_exposure'
    | 'user_account_sharing'
    | 'user_affinity'
    | 'user_buyer_classification'
    | 'user_multi_accounting'
    | OtherString;

  export interface UserAccountSharing {
    /**
     * Categorical assessment of the account-sharing risk.
     */
    risk_level: UserAccountSharing.RiskLevel;

    /**
     * The specific risk score for the account, between 0.00 and 100.00. Absent when risk level is
     * not_assessed or unknown, or when the user is not on a product tier that includes numeric scores.
     */
    score?: Decimal;
  }

  export interface UserAffinity {
    /**
     * Categorical assessment of the user affinity.
     */
    level: UserAffinity.Level;

    /**
     * The specific affinity score for the user, between 0.00 and 100.00. Absent when level is unknown.
     */
    score?: Decimal;
  }

  export interface UserBuyerClassification {
    /**
     * Predicted type of buyer behind the user.
     */
    buyer_type: UserBuyerClassification.BuyerType;

    /**
     * The score for the predicted buyer type, between 0.00 and 100.00. Absent when buyer_type is unknown.
     */
    buyer_type_score?: Decimal;
  }

  export interface UserMultiAccounting {
    /**
     * Categorical assessment of the multi-accounting risk.
     */
    risk_level: UserMultiAccounting.RiskLevel;

    /**
     * The specific risk score for the account, between 0.00 and 100.00. Absent when risk level is
     * not_assessed or unknown, or when the user is not on a product tier that includes numeric scores.
     */
    score?: Decimal;
  }

  export namespace AccountTakeover {
    export type RiskLevel =
      | 'elevated'
      | 'highest'
      | 'low'
      | 'normal'
      | 'unknown';
  }

  export namespace CustomerRisk {
    export interface AdditionalDetails {
      /**
       * Indicators providing risk context. Not all indicators directly contribute to the overall risk level.
       */
      indicators: Array<AdditionalDetails.Indicator>;
    }

    export type RiskLevel =
      | 'elevated'
      | 'highest'
      | 'low'
      | 'normal'
      | 'unknown';

    export namespace AdditionalDetails {
      export interface Indicator {
        /**
         * The name of the customer risk indicator.
         */
        indicator: Indicator.Indicator;
      }

      export namespace Indicator {
        export type Indicator =
          | 'card_testing_on_stripe'
          | 'customer_recently_created'
          | 'disposable_email_use_on_stripe'
          | 'distributed_fraud_on_stripe'
          | 'high_distinct_card_count_on_stripe'
          | 'high_distinct_email_count_on_stripe'
          | 'high_distinct_ip_count_on_stripe'
          | 'high_distinct_phone_count_on_stripe'
          | 'high_fraudulent_dispute_count_on_stripe'
          | 'high_name_verification_failure_count_on_stripe'
          | 'high_refund_count_on_stripe'
          | 'low_auth_rate_on_stripe'
          | 'new_identity_on_stripe'
          | 'proxy_ip_usage_on_stripe'
          | 'shared_browser_fingerprint_many_customers'
          | 'shared_card_many_customers';
      }
    }
  }

  export namespace FraudulentMerchant {
    export interface AdditionalDetails {
      /**
       * Array of objects representing individual factors that contributed to the calculated probability. Absent when risk level is unknown,
       * or when the user is not on a product tier that includes indicators.
       */
      indicators: Array<AdditionalDetails.Indicator>;
    }

    export type RiskLevel =
      | 'elevated'
      | 'highest'
      | 'low'
      | 'normal'
      | 'unknown';

    export namespace AdditionalDetails {
      export interface Indicator {
        /**
         * A brief explanation of how this indicator contributed to the fraudulent merchant probability.
         */
        explanation: string;

        /**
         * The effect this indicator had on the overall risk level.
         */
        impact: Indicator.Impact;

        /**
         * The name of the specific indicator used in the risk assessment.
         */
        indicator: Indicator.Indicator;
      }

      export namespace Indicator {
        export type Impact =
          | 'decrease'
          | 'neutral'
          | 'slight_increase'
          | 'strong_increase';

        export type Indicator =
          | 'bank_account'
          | 'business_information_and_account_activity'
          | 'disputes'
          | 'failures'
          | 'geolocation'
          | 'other'
          | 'other_related_accounts'
          | 'other_transaction_activity'
          | 'owner_email';
      }
    }
  }

  export namespace FraudulentWebsite {
    export interface AdditionalDetails {
      /**
       * Human-readable explanation of the fraudulent website evaluation.
       */
      explanation: string;
    }

    export type RiskLevel =
      | 'elevated'
      | 'highest'
      | 'low'
      | 'normal'
      | 'unknown';
  }

  export namespace MerchantDelinquency {
    export interface AdditionalDetails {
      /**
       * Array of objects representing individual factors that contributed to the calculated probability of delinquency. Absent when risk level is unknown,
       * or when the user is not on a product tier that includes indicators.
       */
      indicators: Array<AdditionalDetails.Indicator>;
    }

    export type RiskLevel =
      | 'elevated'
      | 'highest'
      | 'low'
      | 'normal'
      | 'unknown';

    export namespace AdditionalDetails {
      export interface Indicator {
        /**
         * A brief explanation of how this indicator contributed to the delinquency probability.
         */
        explanation: string;

        /**
         * The effect this indicator had on the overall risk level.
         */
        impact: Indicator.Impact;

        /**
         * The name of the specific indicator used in the risk assessment.
         */
        indicator: Indicator.Indicator;
      }

      export namespace Indicator {
        export type Impact =
          | 'decrease'
          | 'neutral'
          | 'slight_increase'
          | 'strong_increase';

        export type Indicator =
          | 'account_balance'
          | 'aov'
          | 'charge_concentration'
          | 'disputes'
          | 'dispute_window'
          | 'exposure'
          | 'firmographic'
          | 'lifetime_metrics'
          | 'other'
          | 'payment_processing'
          | 'payment_volume'
          | 'payouts'
          | 'refunds'
          | 'related_accounts'
          | 'tenure'
          | 'transfers';
      }
    }
  }

  export namespace PaymentDelinquencyExposure {
    export interface AdditionalDetails {
      /**
       * Total payments still exposed to dispute or refund risk in the event of delinquency.
       */
      gross_exposure_amount?: AdditionalDetails.GrossExposureAmount;

      /**
       * Percentage of Gross Exposure expected to be disputed or refunded and materialize as a loss in the event of delinquency.
       */
      loss_given_default_in_percentages?: number;

      /**
       * Predicted window size in days until dispute is raised.
       */
      predicted_dispute_window_in_days?: number;
    }

    export interface ExposureAmount {
      /**
       * ISO 4217 currency code.
       */
      currency: string;

      /**
       * Amount in minor units for the given currency.
       */
      value: bigint;
    }

    export namespace AdditionalDetails {
      export interface GrossExposureAmount {
        /**
         * ISO 4217 currency code.
         */
        currency: string;

        /**
         * Amount in minor units for the given currency.
         */
        value: bigint;
      }
    }
  }

  export namespace UserAccountSharing {
    export type RiskLevel =
      | 'elevated'
      | 'highest'
      | 'low'
      | 'normal'
      | 'unknown';
  }

  export namespace UserAffinity {
    export type Level =
      | 'standard'
      | 'strong'
      | 'unknown'
      | 'very_strong'
      | OtherString;
  }

  export namespace UserBuyerClassification {
    export type BuyerType = 'business' | 'unknown' | OtherString;
  }

  export namespace UserMultiAccounting {
    export type RiskLevel =
      | 'elevated'
      | 'highest'
      | 'low'
      | 'normal'
      | 'unknown';
  }
}
export namespace V2 {
  export namespace Signals {
    export interface AccountSignalRetrieveParams {}
  }
}
export namespace V2 {
  export namespace Signals {
    export interface AccountSignalListParams {
      /**
       * The account or customer to list signals for. Exactly one of account_details.account or
       * account_details.customer must be provided.
       */
      account_details: AccountSignalListParams.AccountDetails;

      /**
       * Signal types to filter by.
       */
      type: Array<AccountSignalListParams.Type>;

      /**
       * Filter signals by their creation timestamp before latest-per-type selection and pagination.
       */
      created?: AccountSignalListParams.Created;

      /**
       * Whether to return only the latest matching signal for each requested type. Defaults to true.
       * Set to false to include matching historical signals.
       */
      latest_per_type?: boolean;

      /**
       * Maximum number of results to return per page. Defaults to 10.
       */
      limit?: number;
    }

    export namespace AccountSignalListParams {
      export interface AccountDetails {
        /**
         * The v2 account ID of the account.
         */
        account?: string;

        /**
         * The v1 customer ID of the account, for users not yet migrated to v2/accounts.
         */
        customer?: string;
      }

      export type Type =
        | 'account_takeover'
        | 'customer_risk'
        | 'fraudulent_merchant'
        | 'fraudulent_website'
        | 'merchant_delinquency'
        | 'payment_delinquency_exposure'
        | 'user_account_sharing'
        | 'user_affinity'
        | 'user_buyer_classification'
        | 'user_multi_accounting'
        | OtherString;

      export interface Created {
        /**
         * Only return signals created after this RFC 3339 timestamp.
         *
         * Numeric values are deprecated and are included only for backwards compatibility. The API does not accept them; use an RFC 3339 string instead.
         */
        gt?: string | number;

        /**
         * Only return signals created at or after this RFC 3339 timestamp.
         *
         * Numeric values are deprecated and are included only for backwards compatibility. The API does not accept them; use an RFC 3339 string instead.
         */
        gte?: string | number;

        /**
         * Only return signals created before this RFC 3339 timestamp.
         *
         * Numeric values are deprecated and are included only for backwards compatibility. The API does not accept them; use an RFC 3339 string instead.
         */
        lt?: string | number;

        /**
         * Only return signals created at or before this RFC 3339 timestamp.
         *
         * Numeric values are deprecated and are included only for backwards compatibility. The API does not accept them; use an RFC 3339 string instead.
         */
        lte?: string | number;
      }
    }
  }
}
