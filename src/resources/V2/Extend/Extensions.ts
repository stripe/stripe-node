// File generated from our OpenAPI spec

import {StripeResource} from '../../../StripeResource.js';
import {RequestOptions, V2ListPromise, Response} from '../../../lib.js';
import {VersionResource} from './Extensions/Versions.js';
import {Stripe} from '../../../stripe.core.js';
export class ExtensionResource extends StripeResource {
  versions: VersionResource;

  constructor(private readonly stripe: Stripe) {
    super(stripe);
    this.versions = new VersionResource(stripe);
  }
  /**
   * List Extensions visible to the target account. Optionally filter by interface.
   */
  list(
    params?: V2.Extend.ExtensionListParams,
    options?: RequestOptions
  ): V2ListPromise<Extension> {
    return this._makeRequest('GET', '/v2/extend/extensions', params, options, {
      methodType: 'list',
    }) as any;
  }
  /**
   * Retrieve the current details of an Extension visible to the target account.
   */
  retrieve(
    extensionId: string,
    params?: V2.Extend.ExtensionRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<Extension>> {
    return this._makeRequest(
      'GET',
      `/v2/extend/extensions/${encodeURIComponent(extensionId)}`,
      params,
      options
    ) as any;
  }
}
export interface Extension {
  /**
   * Unique identifier of the Extension.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value of the object field.
   */
  object: 'v2.extend.extension';

  /**
   * Details of the App and its installation, or null when the Extension is not provided by an App.
   */
  app_details?: Extension.AppDetails;

  /**
   * Time at which the object was created.
   */
  created: string;

  /**
   * Current description of the Extension.
   */
  description?: string;

  /**
   * Whether an existing usage in this account references the Extension.
   */
  in_use: boolean;

  /**
   * Interface implemented by the Extension.
   */
  interface_id: string;

  /**
   * Composite identifier of the newest available version, or null when none is available.
   */
  latest_available_version?: string;

  /**
   * Whether the object belongs to live mode or test mode.
   */
  livemode: boolean;

  /**
   * Current display name of the Extension.
   */
  name: string;
}
export namespace Extension {
  export interface AppDetails {
    /**
     * Unique identifier of the App installation in the target account.
     */
    app_install?: string;

    /**
     * Public identifier of the App.
     */
    app_public_id?: string;

    /**
     * Unique identifier of the App.
     */
    id?: string;
  }
}
export namespace V2 {
  export namespace Extend {
    export interface ExtensionRetrieveParams {}
  }
}
export namespace V2 {
  export namespace Extend {
    export interface ExtensionListParams {
      /**
       * Only return Extensions implementing this interface.
       */
      interface_id?: string;

      /**
       * Maximum number of results to return, from 1 to 100. Defaults to 10.
       */
      limit?: number;
    }
  }
}
