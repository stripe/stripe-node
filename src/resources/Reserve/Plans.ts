// File generated from our OpenAPI spec

import {StripeResource} from '../../StripeResource.js';
import {PaginationParams, OtherString, Metadata} from '../../shared.js';
import {RequestOptions, ApiListPromise, Response} from '../../lib.js';

export class PlanResource extends StripeResource {
  /**
   * Returns a list of ReservePlans on your account or on one of your connected accounts. The ReservePlans are returned in sorted order, with the most recent ReservePlans appearing first.
   */
  list(
    params?: Reserve.PlanListParams,
    options?: RequestOptions
  ): ApiListPromise<Plan> {
    return this._makeRequest('GET', '/v1/reserve/plans', params, options, {
      methodType: 'list',
    }) as any;
  }
  /**
   * Retrieve a ReservePlan on your account or on one of your connected accounts.
   */
  retrieve(
    id: string,
    params?: Reserve.PlanRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<Plan>> {
    return this._makeRequest(
      'GET',
      `/v1/reserve/plans/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
}
export interface Plan {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'reserve.plan';

  /**
   * The amount, in the smallest unit of the plan's currency, at or above which the plan pauses collection. Stripe compares the threshold with the amount in the plan's destination balance in that currency. The plan stays `active` and resumes collection when the balance falls below the threshold. Omitted if no threshold is set. The plan may briefly collect above the threshold while the collection status update propagates.
   */
  collection_threshold?: number;

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created: number;

  /**
   * Indicates which party created this ReservePlan.
   */
  created_by: Plan.CreatedBy;

  /**
   * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies). An unset currency indicates that the plan applies to all currencies.
   */
  currency: string | null;

  /**
   * The balance destination to which the reserved funds are sent.
   */
  destination: Plan.Destination;

  /**
   * Time at which the ReservePlan was disabled.
   */
  disabled_at: number | null;

  fixed_release?: Plan.FixedRelease;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  manual_release?: Plan.ManualRelease;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
   */
  metadata?: Metadata;

  /**
   * The percent of each Charge to reserve.
   */
  percent: number;

  rolling_release?: Plan.RollingRelease;

  /**
   * The current status of the ReservePlan. The ReservePlan only affects charges if it is `active`.
   */
  status: Plan.Status;

  /**
   * The type of the ReservePlan.
   */
  type: Plan.Type;
}
export namespace Plan {
  export type CreatedBy = 'application' | 'stripe' | OtherString;

  export type Destination = 'other' | 'risk_reserved' | 'settlement_reserved';

  export interface FixedRelease {
    /**
     * The time after which all reserved funds are requested for release.
     */
    release_after: number;

    /**
     * The time at which reserved funds are scheduled for release, automatically set to midnight UTC of the day after `release_after`.
     */
    scheduled_release: number;
  }

  export interface ManualRelease {}

  export interface RollingRelease {
    /**
     * The number of days to reserve funds before releasing.
     */
    days_after_charge: number;

    /**
     * The number of days after a payment's `fulfillment_date` to reserve funds before releasing them. The hold releases at midnight UTC that many days after the fulfillment date. Charges without a `fulfillment_date` use `days_after_charge`.
     */
    days_after_fulfillment?: number | null;

    /**
     * The time at which the ReservePlan expires.
     */
    expires_on: number | null;
  }

  export type Status = 'active' | 'disabled' | 'expired' | 'other';

  export type Type =
    | 'fixed_release'
    | 'manual_release'
    | 'other'
    | 'rolling_release';
}
export namespace Reserve {
  export interface PlanRetrieveParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
export namespace Reserve {
  export interface PlanListParams extends PaginationParams {
    /**
     * Only return ReservePlans with the specified destination. If omitted, returns ReservePlans with any destination.
     */
    destination?: PlanListParams.Destination;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * Only return ReservePlans with the specified status. If omitted, returns ReservePlans with any status.
     */
    status?: PlanListParams.Status;
  }

  export namespace PlanListParams {
    export type Destination =
      | 'risk_reserved'
      | 'settlement_reserved'
      | OtherString;

    export type Status = 'active' | 'disabled' | 'expired' | OtherString;
  }
}
