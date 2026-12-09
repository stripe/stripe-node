// File generated from our OpenAPI spec

import {StripeResource} from '../../StripeResource.js';
import {PaginationParams, OtherString} from '../../shared.js';
import {RequestOptions, ApiListPromise, Response} from '../../lib.js';

export class InstitutionResource extends StripeResource {
  /**
   * Returns a list of Financial Connections Institution objects.
   */
  list(
    params?: FinancialConnections.InstitutionListParams,
    options?: RequestOptions
  ): ApiListPromise<Institution> {
    return this._makeRequest(
      'GET',
      '/v1/financial_connections/institutions',
      params,
      options,
      {
        methodType: 'list',
      }
    ) as any;
  }
  /**
   * Retrieves the details of a Financial Connections Institution.
   */
  retrieve(
    id: string,
    params?: FinancialConnections.InstitutionRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<Institution>> {
    return this._makeRequest(
      'GET',
      `/v1/financial_connections/institutions/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
}
export interface Institution {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'financial_connections.institution';

  /**
   * The list of countries supported by this institution, formatted as ISO country codes.
   */
  countries: Array<string>;

  features: Institution.Features;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * The name of this institution.
   */
  name: string;

  /**
   * A list of routing numbers which are known to correspond to this institution. Due to the many to many relationship between institutions and routing numbers, this list may not be comprehensive and routing numbers may also be shared between institutions.
   */
  routing_numbers: Array<string>;

  /**
   * The status of this institution in the Financial Connections authentication flow.
   */
  status: Institution.Status;

  /**
   * A URL corresponding to this institution. This URL is also displayed in the authentication flow to help end users confirm that they are authenticating with the right institution.
   */
  url: string | null;
}
export namespace Institution {
  export interface Features {
    balances: Features.Balances;

    ownership: Features.Ownership;

    payment_method: Features.PaymentMethod;

    transactions: Features.Transactions;
  }

  export type Status = 'active' | 'degraded' | 'inactive' | OtherString;

  export namespace Features {
    export interface Balances {
      /**
       * Whether the given feature is supported by this institution.
       */
      supported: boolean;
    }

    export interface Ownership {
      /**
       * Whether the given feature is supported by this institution.
       */
      supported: boolean;
    }

    export interface PaymentMethod {
      /**
       * Whether the given feature is supported by this institution.
       */
      supported: boolean;
    }

    export interface Transactions {
      /**
       * Whether the given feature is supported by this institution.
       */
      supported: boolean;
    }
  }
}
export namespace FinancialConnections {
  export interface InstitutionRetrieveParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
export namespace FinancialConnections {
  export interface InstitutionListParams extends PaginationParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
