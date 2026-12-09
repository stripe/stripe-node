// File generated from our OpenAPI spec

import {StripeResource} from '../../../../StripeResource.js';
import {AccountMerge} from './../../../V2/Core/AccountMerges.js';
import {OtherString} from '../../../../shared.js';
import {RequestOptions, Response} from '../../../../lib.js';

export class MergeResource extends StripeResource {
  /**
   * Submits a request to merge a source resource onto a target Account. The merge runs asynchronously.
   * To resubmit a failed merge, call this endpoint again with the same source and target.
   * Returns the Account Merge object, not the merged Account. The response includes any merge errors
   * Stripe found during submission. If the merge is `pending`, later validation can add errors to the object.
   * @throws Stripe.RateLimitError
   */
  create(
    accountId: string,
    params: V2.Core.Accounts.MergeCreateParams,
    options?: RequestOptions
  ): Promise<Response<AccountMerge>> {
    return this._makeRequest(
      'POST',
      `/v2/core/accounts/${encodeURIComponent(accountId)}/merges`,
      params,
      options
    ) as any;
  }
  /**
   * Retrieves an Account Merge associated with an Account.
   * Returns the Account Merge object with its current status and any recorded errors.
   * Retrieving the merge doesn't recompute its errors.
   * @throws Stripe.RateLimitError
   */
  retrieve(
    accountId: string,
    id: string,
    params?: V2.Core.Accounts.MergeRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<AccountMerge>> {
    return this._makeRequest(
      'GET',
      `/v2/core/accounts/${encodeURIComponent(
        accountId
      )}/merges/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
}
export namespace V2 {
  export namespace Core {
    export namespace Accounts {
      export interface MergeCreateParams {
        /**
         * The source resource to merge onto the target Account.
         */
        source: MergeCreateParams.Source;

        /**
         * Whether to fill `null` fields on the target Account with corresponding values from the source when those fields would otherwise cause a conflict.
         * If `true`, Stripe uses the source values, which may change the status of capabilities on the target Account.
         * If `false`, Stripe reports those conflicts instead. Defaults to `false` for a new merge.
         * If omitted when resubmitting a failed merge, Stripe uses the previously set value.
         */
        populate_null_target_fields_from_source?: boolean;
      }

      export namespace MergeCreateParams {
        export interface Source {
          /**
           * ID of the [Customer](https://docs.stripe.com/api/customers/object). Required when `source.type` is `customer`.
           */
          customer?: string;

          /**
           * The type of source resource to merge.
           */
          type: Source.Type;
        }

        export namespace Source {
          export type Type = 'customer' | OtherString;
        }
      }
    }
  }
}
export namespace V2 {
  export namespace Core {
    export namespace Accounts {
      export interface MergeRetrieveParams {}
    }
  }
}
