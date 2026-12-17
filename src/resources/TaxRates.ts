// File generated from our OpenAPI spec

import {StripeResource} from '../StripeResource.js';
import {
  MetadataParam,
  OtherString,
  Emptyable,
  PaginationParams,
  RangeQueryParam,
  Metadata,
} from '../shared.js';
import {RequestOptions, ApiListPromise, Response} from '../lib.js';

export class TaxRateResource extends StripeResource {
  /**
   * Returns a list of your tax rates. Tax rates are returned sorted by creation date, with the most recently created tax rates appearing first.
   */
  list(
    params?: TaxRateListParams,
    options?: RequestOptions
  ): ApiListPromise<TaxRate> {
    return this._makeRequest('GET', '/v1/tax_rates', params, options, {
      methodType: 'list',
    }) as any;
  }
  /**
   * Creates a new tax rate.
   */
  create(
    params: TaxRateCreateParams,
    options?: RequestOptions
  ): Promise<Response<TaxRate>> {
    return this._makeRequest('POST', '/v1/tax_rates', params, options) as any;
  }
  /**
   * Retrieves a tax rate with the given ID
   */
  retrieve(
    id: string,
    params?: TaxRateRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<TaxRate>> {
    return this._makeRequest(
      'GET',
      `/v1/tax_rates/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Updates an existing tax rate.
   */
  update(
    id: string,
    params?: TaxRateUpdateParams,
    options?: RequestOptions
  ): Promise<Response<TaxRate>> {
    return this._makeRequest(
      'POST',
      `/v1/tax_rates/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  serializeBatchCreate(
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
  serializeBatchUpdate(
    taxRate: string,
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
    entry.path_params = {tax_rate: taxRate};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
}
export interface TaxRate {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'tax_rate';

  /**
   * Defaults to `true`. When set to `false`, this tax rate cannot be used with new applications or Checkout Sessions, but will still work for subscriptions and invoices that already have it set.
   */
  active: boolean;

  /**
   * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
   */
  country: string | null;

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created: number;

  /**
   * An arbitrary string attached to the tax rate for your internal use only. It will not be visible to your customers.
   */
  description: string | null;

  /**
   * The display name of the tax rates as it will appear to your customer on their receipt email, PDF, and the hosted invoice page.
   */
  display_name: string;

  /**
   * Actual/effective tax rate percentage out of 100. For tax calculations with automatic_tax[enabled]=true,
   * this percentage reflects the rate actually used to calculate tax based on the product's taxability
   * and whether the user is registered to collect taxes in the corresponding jurisdiction.
   */
  effective_percentage: number | null;

  /**
   * The amount of the tax rate when the `rate_type` is `flat_amount`. Tax rates with `rate_type` `percentage` can vary based on the transaction, resulting in this field being `null`. This field exposes the amount and currency of the flat tax rate.
   */
  flat_amount: TaxRate.FlatAmount | null;

  /**
   * This specifies if the tax rate is inclusive or exclusive.
   */
  inclusive: boolean;

  /**
   * The jurisdiction for the tax rate. You can use this label field for tax reporting purposes. It also appears on your customer's invoice.
   */
  jurisdiction: string | null;

  /**
   * The level of the jurisdiction that imposes this tax rate. Will be `null` for manually defined tax rates.
   */
  jurisdiction_level: TaxRate.JurisdictionLevel | null;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
   */
  metadata: Metadata | null;

  /**
   * Tax rate percentage out of 100. For tax calculations with automatic_tax[enabled]=true, this percentage includes the statutory tax rate of non-taxable jurisdictions.
   */
  percentage: number;

  /**
   * Indicates the type of tax rate applied to the taxable amount. For tax rates created by Stripe Tax, this value can be `null` when no tax applies to the location. For all other tax rates, the value is always `percentage`.
   */
  rate_type: TaxRate.RateType | null;

  /**
   * [ISO 3166-2 subdivision code](https://en.wikipedia.org/wiki/ISO_3166-2), without country prefix. For example, "NY" for New York, United States.
   */
  state: string | null;

  /**
   * The high-level tax type, such as `vat` or `sales_tax`.
   */
  tax_type: TaxRate.TaxType | null;
}
export namespace TaxRate {
  export interface FlatAmount {
    /**
     * Amount of the tax when the `rate_type` is `flat_amount`. This positive integer represents how much to charge in the smallest currency unit (e.g., 100 cents to charge $1.00 or 100 to charge ¥100, a zero-decimal currency). The amount value supports up to eight digits (e.g., a value of 99999999 for a USD charge of $999,999.99).
     */
    amount: number;

    /**
     * Three-letter ISO currency code, in lowercase.
     */
    currency: string;
  }

  export type JurisdictionLevel =
    | 'city'
    | 'country'
    | 'county'
    | 'district'
    | 'multiple'
    | 'state'
    | OtherString;

  export type RateType = 'flat_amount' | 'percentage' | OtherString;

  export type TaxType =
    | 'admissions_tax'
    | 'amusement_tax'
    | 'attendance_tax'
    | 'communications_tax'
    | 'digital_excise_tax'
    | 'entertainment_tax'
    | 'get_fund'
    | 'gross_receipts_tax'
    | 'gst'
    | 'hospitality_tax'
    | 'hst'
    | 'igst'
    | 'jct'
    | 'lease_tax'
    | 'luxury_tax'
    | 'mass_transit_parking_tax'
    | 'nhil'
    | 'parking_tax'
    | 'pst'
    | 'qst'
    | 'resort_tax'
    | 'retail_delivery_fee'
    | 'rst'
    | 'sales_tax'
    | 'service_tax'
    | 'tourism_tax'
    | 'utility_users_tax'
    | 'vat'
    | OtherString;
}
export interface TaxRateCreateParams {
  /**
   * The display name of the tax rate, which will be shown to users.
   */
  display_name: string;

  /**
   * This specifies if the tax rate is inclusive or exclusive.
   */
  inclusive: boolean;

  /**
   * This represents the tax rate percent out of 100.
   */
  percentage: number;

  /**
   * Flag determining whether the tax rate is active or inactive (archived). Inactive tax rates cannot be used with new applications or Checkout Sessions, but will still work for subscriptions and invoices that already have it set.
   */
  active?: boolean;

  /**
   * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
   */
  country?: string;

  /**
   * An arbitrary string attached to the tax rate for your internal use only. It will not be visible to your customers.
   */
  description?: string;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * The jurisdiction for the tax rate. You can use this label field for tax reporting purposes. It also appears on your customer's invoice.
   */
  jurisdiction?: string;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: MetadataParam;

  /**
   * [ISO 3166-2 subdivision code](https://en.wikipedia.org/wiki/ISO_3166-2), without country prefix. For example, "NY" for New York, United States.
   */
  state?: string;

  /**
   * The high-level tax type, such as `vat` or `sales_tax`.
   */
  tax_type?: TaxRateCreateParams.TaxType;
}
export namespace TaxRateCreateParams {
  export type TaxType =
    | 'admissions_tax'
    | 'amusement_tax'
    | 'attendance_tax'
    | 'communications_tax'
    | 'digital_excise_tax'
    | 'entertainment_tax'
    | 'get_fund'
    | 'gross_receipts_tax'
    | 'gst'
    | 'hospitality_tax'
    | 'hst'
    | 'igst'
    | 'jct'
    | 'lease_tax'
    | 'luxury_tax'
    | 'mass_transit_parking_tax'
    | 'nhil'
    | 'parking_tax'
    | 'pst'
    | 'qst'
    | 'resort_tax'
    | 'retail_delivery_fee'
    | 'rst'
    | 'sales_tax'
    | 'service_tax'
    | 'tourism_tax'
    | 'utility_users_tax'
    | 'vat'
    | OtherString;
}
export interface TaxRateRetrieveParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface TaxRateUpdateParams {
  /**
   * Flag determining whether the tax rate is active or inactive (archived). Inactive tax rates cannot be used with new applications or Checkout Sessions, but will still work for subscriptions and invoices that already have it set.
   */
  active?: boolean;

  /**
   * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
   */
  country?: string;

  /**
   * An arbitrary string attached to the tax rate for your internal use only. It will not be visible to your customers.
   */
  description?: string;

  /**
   * The display name of the tax rate, which will be shown to users.
   */
  display_name?: string;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * The jurisdiction for the tax rate. You can use this label field for tax reporting purposes. It also appears on your customer's invoice.
   */
  jurisdiction?: string;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: Emptyable<MetadataParam>;

  /**
   * [ISO 3166-2 subdivision code](https://en.wikipedia.org/wiki/ISO_3166-2), without country prefix. For example, "NY" for New York, United States.
   */
  state?: string;

  /**
   * The high-level tax type, such as `vat` or `sales_tax`.
   */
  tax_type?: TaxRateUpdateParams.TaxType;
}
export namespace TaxRateUpdateParams {
  export type TaxType =
    | 'admissions_tax'
    | 'amusement_tax'
    | 'attendance_tax'
    | 'communications_tax'
    | 'digital_excise_tax'
    | 'entertainment_tax'
    | 'get_fund'
    | 'gross_receipts_tax'
    | 'gst'
    | 'hospitality_tax'
    | 'hst'
    | 'igst'
    | 'jct'
    | 'lease_tax'
    | 'luxury_tax'
    | 'mass_transit_parking_tax'
    | 'nhil'
    | 'parking_tax'
    | 'pst'
    | 'qst'
    | 'resort_tax'
    | 'retail_delivery_fee'
    | 'rst'
    | 'sales_tax'
    | 'service_tax'
    | 'tourism_tax'
    | 'utility_users_tax'
    | 'vat'
    | OtherString;
}
export interface TaxRateListParams extends PaginationParams {
  /**
   * Optional flag to filter by tax rates that are either active or inactive (archived).
   */
  active?: boolean;

  /**
   * Optional range for filtering created date.
   */
  created?: RangeQueryParam | number;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Optional flag to filter by tax rates that are inclusive (or those that are not inclusive).
   */
  inclusive?: boolean;
}
export interface TaxRateSerializeBatchCreateParams {}
export interface TaxRateSerializeBatchUpdateParams {}
