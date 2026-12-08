// File generated from our OpenAPI spec

import {OtherString} from '../shared.js';
export interface CustomerTaxExemption {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'customer_tax_exemption';

  ca?: CustomerTaxExemption.Ca;

  /**
   * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
   */
  country: string;

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created: number;

  /**
   * How was the exemption created
   */
  creation_source?: CustomerTaxExemption.CreationSource;

  /**
   * ID of the customer this tax exemption belongs to.
   */
  customer: string;

  /**
   * Present and true when the exemption has been deleted.
   */
  deleted?: boolean;

  /**
   * ISO 8601 date (YYYY-MM-DD) when the exemption becomes effective.
   */
  effective_date: string;

  es?: CustomerTaxExemption.Es;

  /**
   * ISO 8601 date (YYYY-MM-DD) when the exemption expires.
   */
  expiration_date: string | null;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * The reason the customer is exempt.
   */
  reason?: CustomerTaxExemption.Reason | null;

  /**
   * Additional details about the exemption reason.
   */
  reason_details?: CustomerTaxExemption.ReasonDetails | null;

  us?: CustomerTaxExemption.Us;
}
export interface DeletedCustomerTaxExemption {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'customer_tax_exemption';

  /**
   * Always true for a deleted object
   */
  deleted: true;
}
export namespace CustomerTaxExemption {
  export interface Ca {
    /**
     * Two-letter Canadian province code (ISO 3166-2). Null for country-wide GST/HST exemptions.
     */
    state: string | null;

    /**
     * The type of Canadian tax (gst_hst, PST, QST, RST).
     */
    tax_type: string;
  }

  export type CreationSource =
    | 'automatic_customer_liability_shift'
    | 'manual'
    | OtherString;

  export interface Es {
    /**
     * Two-letter Spanish subdivision code (ISO 3166-2). Absent for country-wide Spain exemptions.
     */
    state?: string;
  }

  export type Reason =
    | 'direct_pay_permit'
    | 'legacy_contract'
    | 'other'
    | OtherString;

  export interface ReasonDetails {
    other?: ReasonDetails.Other;
  }

  export interface Us {
    /**
     * Two-letter US state code (ISO 3166-2).
     */
    state: string;

    /**
     * The group of tax codes this exemption applies to. Exemptions created without one have `all`.
     */
    tax_code_group?: Us.TaxCodeGroup;
  }

  export namespace ReasonDetails {
    export interface Other {
      /**
       * A free-text description of the exemption reason.
       */
      reason_text?: string;
    }
  }

  export namespace Us {
    export type TaxCodeGroup = 'all' | 'saas' | OtherString;
  }
}
