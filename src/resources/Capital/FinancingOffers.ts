// File generated from our OpenAPI spec

import {StripeResource} from '../../StripeResource.js';
import {File} from './../Files.js';
import {
  PaginationParams,
  RangeQueryParam,
  OtherString,
  Metadata,
} from '../../shared.js';
import {RequestOptions, ApiListPromise, Response} from '../../lib.js';

export class FinancingOfferResource extends StripeResource {
  /**
   * Retrieves the financing offers available for Connected accounts that belong to your platform.
   */
  list(
    params?: Capital.FinancingOfferListParams,
    options?: RequestOptions
  ): ApiListPromise<FinancingOffer> {
    return this._makeRequest(
      'GET',
      '/v1/capital/financing_offers',
      params,
      options,
      {
        methodType: 'list',
      }
    ) as any;
  }
  /**
   * Get the details of the financing offer
   */
  retrieve(
    id: string,
    params?: Capital.FinancingOfferRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<FinancingOffer>> {
    return this._makeRequest(
      'GET',
      `/v1/capital/financing_offers/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Acknowledges that platform has received and delivered the financing_offer to
   * the intended merchant recipient.
   */
  markDelivered(
    id: string,
    params?: Capital.FinancingOfferMarkDeliveredParams,
    options?: RequestOptions
  ): Promise<Response<FinancingOffer>> {
    return this._makeRequest(
      'POST',
      `/v1/capital/financing_offers/${encodeURIComponent(id)}/mark_delivered`,
      params,
      options
    ) as any;
  }
}
export interface FinancingOffer {
  /**
   * A unique identifier for the financing object.
   */
  id: string;

  /**
   * The object type: financing_offer.
   */
  object: 'capital.financing_offer';

  /**
   * This is an object representing the terms of an offer of financing from
   * Stripe Capital to a Connected account. This resource represents
   * the terms accepted by the Connected account, which may differ from those
   * offered.
   */
  accepted_terms?: FinancingOffer.AcceptedTerms;

  /**
   * The ID of the merchant associated with this financing object.
   */
  account: string;

  /**
   * The time at which this financing offer was charged off, if applicable. Given in seconds since unix epoch.
   */
  charged_off_at?: number;

  /**
   * Two-letter ISO 3166-1 alpha-2 country code of the connected account when the financing offer was created.
   */
  country?: string;

  /**
   * Time at which the offer was created. Given in seconds since unix epoch.
   */
  created: number;

  /**
   * The type of disclaimer to use for a financing offer in user-facing surfaces. The corresponding disclaimer text to use for each disclaimer_variant value can be found in the [marketing docs](https://docs.stripe.com/capital/marketing).
   */
  disclaimer_variant?: FinancingOffer.DisclaimerVariant;

  /**
   * Time at which the offer expires. Given in seconds since unix epoch.
   */
  expires_after: number;

  /**
   * Documents associated with a financing offer.
   */
  financing_documents?: FinancingOffer.FinancingDocuments;

  /**
   * The type of financing being offered.
   */
  financing_type?: FinancingOffer.FinancingType;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
   */
  metadata?: Metadata;

  /**
   * This is an object representing the terms of an offer of financing from
   * Stripe Capital to a Connected account. This resource represents
   * both the terms offered to the Connected account.
   */
  offered_terms?: FinancingOffer.OfferedTerms;

  /**
   * Financing product identifier.
   */
  product_type?: FinancingOffer.ProductType;

  /**
   * The ID of the financing offer that replaced this offer.
   */
  replacement?: string;

  /**
   * The ID of the financing offer that this offer is a replacement for.
   */
  replacement_for?: string;

  /**
   * The current status of the offer.
   */
  status: FinancingOffer.Status;

  /**
   * See [financing_type](https://docs.stripe.com/api/capital/connect_financing_object#financing_offer_object-financing_type).
   */
  type?: FinancingOffer.Type;
}
export namespace FinancingOffer {
  export interface AcceptedTerms {
    /**
     * Amount of financing offered, in minor units. For example, 1,000 USD is represented as 100000.
     */
    advance_amount: number;

    /**
     * Currency that the financing offer is transacted in. For example, `usd`.
     */
    currency: string;

    /**
     * Fixed fee amount, in minor units. For example, 100 USD is represented as 10000.
     */
    fee_amount: number;

    /**
     * Populated when the `product_type` of the `financingoffer` is `refill`.
     * Represents the discount amount on remaining premium for the existing loan at payout time.
     */
    previous_financing_fee_discount_amount: number | null;

    /**
     * Total amount due for the financing independent of what's already been paid, in minor units. For example, 100 USD is represented as 10000.
     */
    total_due_amount?: number;

    /**
     * Per-transaction rate at which Stripe withholds funds to repay the financing.
     */
    withhold_rate: number;
  }

  export type DisclaimerVariant =
    | 'celtic_us_loan'
    | 'fundbox_au_financing'
    | 'fundbox_ca_financing'
    | 'youlend_de_financing'
    | 'youlend_fr_financing'
    | 'youlend_uk_mca'
    | 'youlend_us_mca'
    | OtherString;

  export interface FinancingDocuments {
    /**
     * The primary contract that defines the financing provided to the connected account, including the funded amount, repayment terms, fees, and each party's obligations. Only available once the financing offer has been paid out.
     */
    financing_agreement: string | File | null;

    /**
     * A state-specific disclosure required by certain US states for sales-based financing. It supplements the main financing agreement and may be generated by Stripe or supplied by a financing partner, depending on the product.
     */
    state_sales_based_financing_agreement: string | File | null;

    /**
     * A partner-provided contract documenting the transfer or assignment of rights associated with the financing. It is separate from the main financing agreement, and a single financing may have multiple transfer agreements.
     */
    transfer_agreements: Array<string | File> | null;
  }

  export type FinancingType = 'cash_advance' | 'flex_loan' | OtherString;

  export interface OfferedTerms {
    /**
     * Amount of financing offered, in minor units. For example, 1,000 USD is represented as 100000.
     */
    advance_amount: number;

    /**
     * Describes the type of user the offer is being extended to.
     */
    campaign_type: OfferedTerms.CampaignType;

    /**
     * Currency that the financing offer is transacted in. For example, `usd`.
     */
    currency: string;

    /**
     * Fixed fee amount, in minor units. For example, 100 USD is represented as 10000.
     */
    fee_amount: number;

    /**
     * Populated when the `product_type` of the `financingoffer` is `refill`.
     * Represents the discount rate percentage on remaining fee on the existing loan. When the `financing_offer`
     * is paid out, the `previous_financing_fee_discount_amount` will be computed as the multiple of this rate
     * and the remaining fee.
     */
    previous_financing_fee_discount_rate: number | null;

    /**
     * Per-transaction rate at which Stripe withholds funds to repay the financing.
     */
    withhold_rate: number;
  }

  export type ProductType = 'refill' | 'standard' | OtherString;

  export type Status =
    | 'accepted'
    | 'canceled'
    | 'completed'
    | 'delivered'
    | 'expired'
    | 'fully_repaid'
    | 'paid_out'
    | 'rejected'
    | 'replaced'
    | 'undelivered'
    | OtherString;

  export type Type =
    | 'cash_advance'
    | 'fixed_term_loan'
    | 'flex_loan'
    | OtherString;

  export namespace OfferedTerms {
    export type CampaignType =
      | 'newly_eligible_user'
      | 'previously_eligible_user'
      | 'repeat_user'
      | OtherString;
  }
}
export namespace Capital {
  export interface FinancingOfferRetrieveParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
export namespace Capital {
  export interface FinancingOfferListParams extends PaginationParams {
    /**
     * limit list to offers belonging to given connected account
     */
    connected_account?: string;

    /**
     * Only return offers that were created during the given date interval.
     */
    created?: RangeQueryParam | number;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * limit list to offers with given status
     */
    status?: FinancingOfferListParams.Status;
  }

  export namespace FinancingOfferListParams {
    export type Status =
      | 'accepted'
      | 'canceled'
      | 'completed'
      | 'delivered'
      | 'expired'
      | 'fully_repaid'
      | 'paid_out'
      | 'rejected'
      | 'revoked'
      | 'undelivered'
      | OtherString;
  }
}
export namespace Capital {
  export interface FinancingOfferMarkDeliveredParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
