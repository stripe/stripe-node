// File generated from our OpenAPI spec

import {StripeResource} from '../../../StripeResource.js';
import {V2Amount} from './../V2Amounts.js';
import {MetadataParam, Metadata, OtherString} from '../../../shared.js';
import {RequestOptions, V2ListPromise, Response} from '../../../lib.js';

export class FinancialAccountResource extends StripeResource {
  /**
   * Returns a list of FinancialAccounts in your account that match the provided filters.
   */
  list(
    params?: V2.MoneyManagement.FinancialAccountListParams,
    options?: RequestOptions
  ): V2ListPromise<FinancialAccount> {
    return this._makeRequest(
      'GET',
      '/v2/money_management/financial_accounts',
      params,
      options,
      {
        methodType: 'list',
      }
    ) as any;
  }
  /**
   * Creates a new FinancialAccount.
   * @throws Stripe.AlreadyExistsError
   * @throws Stripe.FeatureNotEnabledError
   */
  create(
    params: V2.MoneyManagement.FinancialAccountCreateParams,
    options?: RequestOptions
  ): Promise<Response<FinancialAccount>> {
    return this._makeRequest(
      'POST',
      '/v2/money_management/financial_accounts',
      params,
      options
    ) as any;
  }
  /**
   * Retrieves the details of an existing FinancialAccount.
   */
  retrieve(
    id: string,
    params?: V2.MoneyManagement.FinancialAccountRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<FinancialAccount>> {
    return this._makeRequest(
      'GET',
      `/v2/money_management/financial_accounts/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Updates an existing FinancialAccount using the provided parameters.
   */
  update(
    id: string,
    params?: V2.MoneyManagement.FinancialAccountUpdateParams,
    options?: RequestOptions
  ): Promise<Response<FinancialAccount>> {
    return this._makeRequest(
      'POST',
      `/v2/money_management/financial_accounts/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Closes a FinancialAccount. You must provide forwarding settings if it has a non-zero balance.
   * @throws Stripe.NonZeroBalanceError
   */
  close(
    id: string,
    params?: V2.MoneyManagement.FinancialAccountCloseParams,
    options?: RequestOptions
  ): Promise<Response<FinancialAccount>> {
    return this._makeRequest(
      'POST',
      `/v2/money_management/financial_accounts/${encodeURIComponent(id)}/close`,
      params,
      options
    ) as any;
  }
}
export interface FinancialAccount {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value of the object field.
   */
  object: 'v2.money_management.financial_account';

  /**
   * The FinancialAccount's balance, split into `available`, `inbound_pending`, and `outbound_pending` balances.
   * Each balance is a hash keyed by lowercase currency codes, with an amount for each currency.
   */
  balance: FinancialAccount.Balance;

  /**
   * Open Enum. The country where the LegalEntity associated with the FinancialAccount is based, represented as a two-letter country code.
   */
  country: string;

  /**
   * Time at which the object was created. Represented as an RFC 3339 timestamp in UTC with millisecond precision, for example `2022-09-18T13:22:18.123Z`.
   */
  created: string;

  /**
   * A descriptive name for the FinancialAccount, up to 50 characters long. This name appears in the Stripe Dashboard and embedded components.
   */
  display_name?: string;

  /**
   * Settings that control behavior for money movement flows.
   */
  flow_settings?: FinancialAccount.FlowSettings;

  /**
   * Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
   */
  livemode: boolean;

  /**
   * Set of key-value pairs that you can attach to an object. This can be useful for storing additional information
   * about the object in a structured format.
   */
  metadata?: Metadata;

  /**
   * If the FinancialAccount's `type` is `other`, this hash identifies its actual type.
   * Upgrade your API version to see that type in `type`.
   */
  other?: FinancialAccount.Other;

  /**
   * Closed Enum. An enum representing the status of the FinancialAccount. This indicates whether or not the FinancialAccount can be used for any money movement flows.
   */
  status: FinancialAccount.Status;

  /**
   * Additional details related to the status of the FinancialAccount.
   */
  status_details?: FinancialAccount.StatusDetails;

  /**
   * If the FinancialAccount's `type` is `storage`, this hash contains details specific to that type.
   */
  storage?: FinancialAccount.Storage;

  /**
   * Closed Enum. The type of the FinancialAccount. Details specific to the type appear in the matching hash.
   * For example, a `storage` FinancialAccount includes a `storage` hash.
   */
  type: FinancialAccount.Type;
}
export namespace FinancialAccount {
  export interface Balance {
    /**
     * Balance available for money movement.
     */
    available: {
      [key: string]: V2Amount;
    };

    /**
     * Balance of inbound funds that aren't yet available for money movement and will later move to the `available` balance.
     */
    inbound_pending: {
      [key: string]: V2Amount;
    };

    /**
     * Balance of funds being used for pending outbound money movements.
     */
    outbound_pending: {
      [key: string]: V2Amount;
    };
  }

  export interface FlowSettings {
    /**
     * Settings for received debit flows.
     */
    received_debits?: FlowSettings.ReceivedDebits;
  }

  export interface Other {
    /**
     * The FinancialAccount's actual type, represented as a string.
     * Upgrade your API version to see this value in `financial_account.type`.
     */
    type: string;
  }

  export type Status = 'closed' | 'open' | 'pending';

  export interface StatusDetails {
    /**
     * Details about the FinancialAccount's closure. Only populated when `status` is `closed`.
     */
    closed?: StatusDetails.Closed;
  }

  export interface Storage {
    /**
     * Array of eligibility objects, segmented by bank name and deposit insurance scheme.
     */
    deposit_insurance_eligibility?: Array<Storage.DepositInsuranceEligibility>;

    /**
     * The currencies that this FinancialAccount can hold.
     */
    holds_currencies: Array<string>;
  }

  export type Type = 'other' | 'storage';

  export namespace FlowSettings {
    export interface ReceivedDebits {
      /**
       * Settings for ACH received debits.
       */
      ach?: ReceivedDebits.Ach;
    }

    export namespace ReceivedDebits {
      export interface Ach {
        /**
         * Whether ACH received debits are enabled. Defaults to true.
         */
        enabled: boolean;

        /**
         * Whether ACH debits need a matching active SpendingMandate.
         * If `required`, every non-micro deposit ACH debit without an active SpendingMandate is rejected.
         * If `optional`, ACH debits are allowed with or without one. Defaults to `optional`.
         */
        mandate_behavior: Ach.MandateBehavior;

        /**
         * Account-level per-debit limit. Set to null to clear the limit.
         */
        transaction_limit?: V2Amount;
      }

      export namespace Ach {
        export type MandateBehavior = 'optional' | 'required';
      }
    }
  }

  export namespace StatusDetails {
    export interface Closed {
      /**
       * When configured, the forwarding settings for the closed FinancialAccount.
       */
      forwarding_settings?: Closed.ForwardingSettings;

      /**
       * Closed Enum. The reason the FinancialAccount was closed.
       */
      reason: Closed.Reason;
    }

    export namespace Closed {
      export interface ForwardingSettings {
        /**
         * ID of the FinancialAccount that supplies funds to cover negative balances
         * during or after this FinancialAccount's closure.
         */
        payment_method?: string;

        /**
         * ID of the FinancialAccount that receives funds forwarded from this FinancialAccount when it closes.
         */
        payout_method?: string;
      }

      export type Reason = 'account_closed' | 'closed_by_platform' | 'other';
    }
  }

  export namespace Storage {
    export interface DepositInsuranceEligibility {
      /**
       * The bank where funds are stored.
       */
      bank_name: DepositInsuranceEligibility.BankName;

      /**
       * Currencies eligible for deposit insurance at this bank under this scheme.
       */
      currencies: Array<string>;

      /**
       * The deposit insurance scheme.
       */
      type: DepositInsuranceEligibility.Type;
    }

    export namespace DepositInsuranceEligibility {
      export type BankName = 'fifth_third' | OtherString;

      export type Type = 'fdic' | 'fdic_passthrough' | OtherString;
    }
  }
}
export namespace V2 {
  export namespace MoneyManagement {
    export interface FinancialAccountCreateParams {
      /**
       * The type of FinancialAccount to create.
       */
      type: 'storage';

      /**
       * A descriptive name for the FinancialAccount, up to 50 characters long. This name will be used in the Stripe Dashboard and embedded components.
       */
      display_name?: string;

      /**
       * Metadata associated with the FinancialAccount.
       */
      metadata?: MetadataParam;

      /**
       * Parameters specific to creating `storage` type FinancialAccounts.
       */
      storage?: FinancialAccountCreateParams.Storage;
    }

    export namespace FinancialAccountCreateParams {
      export interface Storage {
        /**
         * The currencies that the storage FinancialAccount can hold a balance in. Three-letter ISO currency code, in lowercase.
         * Must be a subset of the currencies requested in `configuration.storer.features.holds_currencies` of the v2/accounts API.
         */
        holds_currencies: Array<string>;
      }
    }
  }
}
export namespace V2 {
  export namespace MoneyManagement {
    export interface FinancialAccountRetrieveParams {
      /**
       * Additional fields to include in the response.
       */
      include?: Array<'storage.deposit_insurance_eligibility'>;
    }
  }
}
export namespace V2 {
  export namespace MoneyManagement {
    export interface FinancialAccountUpdateParams {
      /**
       * A descriptive name for the FinancialAccount, up to 50 characters long. This name appears in the Stripe Dashboard and embedded components.
       */
      display_name?: string;

      /**
       * Sparse flow setting updates. Omitting a field leaves its current value unchanged.
       */
      flow_settings?: FinancialAccountUpdateParams.FlowSettings;

      /**
       * Set of key-value pairs that you can attach to the FinancialAccount. Individual keys can be unset by posting
       * null to them.
       */
      metadata?: MetadataParam;
    }

    export namespace FinancialAccountUpdateParams {
      export interface FlowSettings {
        /**
         * Settings for received debit flows.
         */
        received_debits?: FlowSettings.ReceivedDebits;
      }

      export namespace FlowSettings {
        export interface ReceivedDebits {
          /**
           * Settings for ACH received debits.
           */
          ach?: ReceivedDebits.Ach;
        }

        export namespace ReceivedDebits {
          export interface Ach {
            /**
             * Whether ACH received debits are enabled. Omit to preserve the current setting, which defaults to true.
             */
            enabled?: boolean;

            /**
             * Whether ACH debits need a matching active SpendingMandate.
             * If `required`, every non-micro deposit ACH debit without an active SpendingMandate is rejected.
             * If `optional`, ACH debits are allowed with or without one.
             */
            mandate_behavior?: Ach.MandateBehavior;

            /**
             * Account-level per-debit limit. Set to null to clear the limit.
             */
            transaction_limit?: V2Amount;
          }

          export namespace Ach {
            export type MandateBehavior = 'optional' | 'required';
          }
        }
      }
    }
  }
}
export namespace V2 {
  export namespace MoneyManagement {
    export interface FinancialAccountListParams {
      /**
       * Additional fields to include in the response.
       */
      include?: Array<'storage.deposit_insurance_eligibility'>;

      /**
       * Maximum number of results to return. Default: 10. Valid range: 1-20.
       */
      limit?: number;

      /**
       * Return FinancialAccounts whose `status` matches any of the provided values.
       * If omitted, closed FinancialAccounts are not returned.
       */
      statuses?: Array<FinancialAccountListParams.Status>;
    }

    export namespace FinancialAccountListParams {
      export type Status = 'closed' | 'open' | 'pending';
    }
  }
}
export namespace V2 {
  export namespace MoneyManagement {
    export interface FinancialAccountCloseParams {
      /**
       * Settings that specify where to send positive balances and how to cover negative balances.
       * You must provide these settings if the FinancialAccount has a non-zero balance.
       */
      forwarding_settings?: FinancialAccountCloseParams.ForwardingSettings;
    }

    export namespace FinancialAccountCloseParams {
      export interface ForwardingSettings {
        /**
         * ID of the FinancialAccount that supplies funds to cover negative balances
         * during or after this FinancialAccount's closure.
         */
        payment_method?: string;

        /**
         * ID of the FinancialAccount that receives funds forwarded from this FinancialAccount when it closes.
         */
        payout_method?: string;
      }
    }
  }
}
