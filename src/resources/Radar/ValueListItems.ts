// File generated from our OpenAPI spec

import {StripeResource} from '../../StripeResource.js';
import {PaginationParams, RangeQueryParam, OtherString} from '../../shared.js';
import {RequestOptions, Response, ApiListPromise} from '../../lib.js';

export class ValueListItemResource extends StripeResource {
  /**
   * Deletes a ValueListItem object, removing it from its parent value list.
   */
  del(
    id: string,
    params?: Radar.ValueListItemDeleteParams,
    options?: RequestOptions
  ): Promise<Response<DeletedValueListItem>> {
    return this._makeRequest(
      'DELETE',
      `/v1/radar/value_list_items/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Retrieves a ValueListItem object.
   */
  retrieve(
    id: string,
    params?: Radar.ValueListItemRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<ValueListItem>> {
    return this._makeRequest(
      'GET',
      `/v1/radar/value_list_items/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Returns a list of ValueListItem objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.
   */
  list(
    params: Radar.ValueListItemListParams,
    options?: RequestOptions
  ): ApiListPromise<ValueListItem> {
    return this._makeRequest(
      'GET',
      '/v1/radar/value_list_items',
      params,
      options,
      {
        methodType: 'list',
      }
    ) as any;
  }
  /**
   * Creates a new ValueListItem object, which is added to the specified parent value list.
   */
  create(
    params: Radar.ValueListItemCreateParams,
    options?: RequestOptions
  ): Promise<Response<ValueListItem>> {
    return this._makeRequest(
      'POST',
      '/v1/radar/value_list_items',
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
}
export interface ValueListItem {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'radar.value_list_item';

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created: number;

  /**
   * The name or email address of the user who added this item to the value list.
   */
  created_by: string;

  /**
   * Always true for a deleted object
   */
  deleted?: void;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * Redaction status of this item. If not null, this item is associated to a redaction job.
   */
  redaction?: ValueListItem.Redaction | null;

  /**
   * The value of the item.
   */
  value: string;

  /**
   * The identifier of the value list this item belongs to.
   */
  value_list: string;
}
export interface DeletedValueListItem {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'radar.value_list_item';

  /**
   * Always true for a deleted object
   */
  deleted: true;

  /**
   * Redaction status of this item. If not null, this item is associated to a redaction job.
   */
  redaction?: DeletedValueListItem.Redaction | null;
}
export namespace DeletedValueListItem {
  export interface Redaction {
    /**
     * Indicates whether this object and its related objects have been redacted or not.
     */
    status: Redaction.Status;
  }

  export namespace Redaction {
    export type Status = 'processing' | 'redacted' | 'validated' | OtherString;
  }
}
export namespace ValueListItem {
  export interface Redaction {
    /**
     * Indicates whether this object and its related objects have been redacted or not.
     */
    status: Redaction.Status;
  }

  export namespace Redaction {
    export type Status = 'processing' | 'redacted' | 'validated' | OtherString;
  }
}
export namespace Radar {
  export interface ValueListItemCreateParams {
    /**
     * The value of the item (whose type must match the type of the parent value list).
     */
    value: string;

    /**
     * The identifier of the value list which the created item will be added to.
     */
    value_list: string;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
export namespace Radar {
  export interface ValueListItemRetrieveParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
export namespace Radar {
  export interface ValueListItemListParams extends PaginationParams {
    /**
     * Identifier for the parent value list this item belongs to.
     */
    value_list: string;

    /**
     * Only return items that were created during the given date interval.
     */
    created?: RangeQueryParam | number;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * Return items belonging to the parent list whose value matches the specified value (using an "is like" match).
     */
    value?: string;
  }
}
export namespace Radar {
  export interface ValueListItemDeleteParams {}
}
export namespace Radar {
  export interface ValueListItemSerializeBatchCreateParams {}
}
