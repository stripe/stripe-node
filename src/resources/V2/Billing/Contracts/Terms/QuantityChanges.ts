// File generated from our OpenAPI spec

import {StripeResource} from '../../../../../StripeResource.js';
import {ContractTermQuantityChange} from './../../../../V2/Billing/ContractTermQuantityChanges.js';
import {RequestOptions, V2ListPromise, Response} from '../../../../../lib.js';

export class QuantityChangeResource extends StripeResource {
  /**
   * Returns the quantity history of a `recurring_price` term that uses a licensed (per-seat) price.
   * Each entry shows a quantity and the time it takes effect, ordered by `effective_at`. For example, a term that
   * started with 50 seats and later grew to 60 seats has two entries.
   */
  listContractTermQuantityChanges(
    contractId: string,
    term: string,
    params?: V2.Billing.Contracts.Terms.QuantityChangeListContractTermQuantityChangesParams,
    options?: RequestOptions
  ): V2ListPromise<ContractTermQuantityChange> {
    return this._makeRequest(
      'GET',
      `/v2/billing/contracts/${encodeURIComponent(
        contractId
      )}/terms/${encodeURIComponent(term)}/quantity_changes`,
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
                fields: {quantity: {kind: 'decimal_string'}},
              },
            },
          },
        },
      }
    ) as any;
  }
}
export namespace V2 {
  export namespace Billing {
    export namespace Contracts {
      export namespace Terms {
        export interface QuantityChangeListContractTermQuantityChangesParams {
          /**
           * The maximum number of quantity changes to return on one page.
           */
          limit?: number;
        }
      }
    }
  }
}
