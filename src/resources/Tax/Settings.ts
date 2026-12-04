// File generated from our OpenAPI spec

import {StripeResource} from '../../StripeResource.js';
import {OtherString, AddressParam, Address} from '../../shared.js';
import {RequestOptions, Response} from '../../lib.js';

export class SettingResource extends StripeResource {
  /**
   * Retrieves Tax Settings for a merchant.
   */
  retrieve(
    params?: Tax.SettingsRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<Settings>> {
    return this._makeRequest('GET', '/v1/tax/settings', params, options) as any;
  }
  /**
   * Updates Tax Settings parameters used in tax calculations. All parameters are editable but none can be removed once set. Check the returned Tax Settings object and validate that its status is active.
   */
  update(
    params?: Tax.SettingsUpdateParams,
    options?: RequestOptions
  ): Promise<Response<Settings>> {
    return this._makeRequest(
      'POST',
      '/v1/tax/settings',
      params,
      options
    ) as any;
  }
  serializeBatchUpdate(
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
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
}
export interface Settings {
  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'tax.settings';

  defaults: Settings.Defaults;

  /**
   * The place where your business is located.
   */
  head_office: Settings.HeadOffice | null;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * Whether these settings have the information Stripe Tax needs to calculate tax. It doesn't reflect whether your integration is ready to collect tax.
   */
  status: Settings.Status;

  status_details: Settings.StatusDetails;
}
export namespace Settings {
  export interface Defaults {
    /**
     * The tax calculation provider this account uses. Defaults to `stripe` when not using a [third-party provider](https://docs.stripe.com/tax/third-party-apps).
     */
    provider: Defaults.Provider;

    /**
     * Default [tax behavior](https://stripe.com/docs/tax/products-prices-tax-categories-tax-behavior#tax-behavior) used to specify whether the price is considered inclusive of taxes or exclusive of taxes. If the item's price has a tax behavior set, it will take precedence over the default tax behavior.
     */
    tax_behavior: Defaults.TaxBehavior | null;

    /**
     * Default [tax code](https://stripe.com/docs/tax/tax-categories) used to classify your products and prices.
     */
    tax_code: string | null;
  }

  export interface HeadOffice {
    address: Address;
  }

  export type Status = 'active' | 'pending' | OtherString;

  export interface StatusDetails {
    active?: StatusDetails.Active;

    pending?: StatusDetails.Pending;
  }

  export namespace Defaults {
    export type Provider =
      | 'anrok'
      | 'avalara'
      | 'sphere'
      | 'stripe'
      | OtherString;

    export type TaxBehavior =
      | 'exclusive'
      | 'inclusive'
      | 'inferred_by_currency'
      | OtherString;
  }

  export namespace StatusDetails {
    export interface Active {}

    export interface Pending {
      /**
       * The list of missing fields that are required to perform calculations. It includes the entry `head_office` when the status is `pending`. It is recommended to set the optional values even if they aren't listed as required for calculating taxes. Calculations can fail if missing fields aren't explicitly provided on every call.
       */
      missing_fields: Array<string> | null;
    }
  }
}
export namespace Tax {
  export interface SettingsRetrieveParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
export namespace Tax {
  export interface SettingsUpdateParams {
    /**
     * Default configuration to be used on Stripe Tax calculations.
     */
    defaults?: SettingsUpdateParams.Defaults;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * The place where your business is located.
     */
    head_office?: SettingsUpdateParams.HeadOffice;
  }

  export namespace SettingsUpdateParams {
    export interface Defaults {
      /**
       * Specifies the default [tax behavior](https://stripe.com/docs/tax/products-prices-tax-categories-tax-behavior#tax-behavior) to be used when the item's price has unspecified tax behavior. One of inclusive, exclusive, or inferred_by_currency. Once specified, it cannot be changed back to null.
       */
      tax_behavior?: Defaults.TaxBehavior;

      /**
       * A [tax code](https://docs.stripe.com/tax/tax-categories) ID.
       */
      tax_code?: string;
    }

    export interface HeadOffice {
      /**
       * The location of the business for tax purposes.
       */
      address: AddressParam;
    }

    export namespace Defaults {
      export type TaxBehavior =
        | 'exclusive'
        | 'inclusive'
        | 'inferred_by_currency'
        | OtherString;
    }
  }
}
export namespace Tax {
  export interface SettingsSerializeBatchUpdateParams {}
}
