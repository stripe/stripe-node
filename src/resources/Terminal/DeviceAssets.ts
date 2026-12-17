// File generated from our OpenAPI spec

import {StripeResource} from '../../StripeResource.js';
import {OtherString, PaginationParams} from '../../shared.js';
import {RequestOptions, ApiListPromise, Response} from '../../lib.js';

export class DeviceAssetResource extends StripeResource {
  /**
   * Returns a list of DeviceAsset objects.
   */
  list(
    params?: Terminal.DeviceAssetListParams,
    options?: RequestOptions
  ): ApiListPromise<DeviceAsset> {
    return this._makeRequest(
      'GET',
      '/v1/terminal/device_assets',
      params,
      options,
      {
        methodType: 'list',
      }
    ) as any;
  }
  /**
   * Creates a new DeviceAsset object.
   */
  create(
    params: Terminal.DeviceAssetCreateParams,
    options?: RequestOptions
  ): Promise<Response<DeviceAsset>> {
    return this._makeRequest(
      'POST',
      '/v1/terminal/device_assets',
      params,
      options
    ) as any;
  }
  /**
   * Retrieve a DeviceAsset object.
   */
  retrieve(
    id: string,
    params?: Terminal.DeviceAssetRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<DeviceAsset>> {
    return this._makeRequest(
      'GET',
      `/v1/terminal/device_assets/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Archives a DeviceAsset object.
   */
  archive(
    id: string,
    params?: Terminal.DeviceAssetArchiveParams,
    options?: RequestOptions
  ): Promise<Response<DeviceAsset>> {
    return this._makeRequest(
      'POST',
      `/v1/terminal/device_assets/${encodeURIComponent(id)}/archive`,
      params,
      options
    ) as any;
  }
  /**
   * Unarchives a DeviceAsset object.
   */
  unarchive(
    id: string,
    params?: Terminal.DeviceAssetUnarchiveParams,
    options?: RequestOptions
  ): Promise<Response<DeviceAsset>> {
    return this._makeRequest(
      'POST',
      `/v1/terminal/device_assets/${encodeURIComponent(id)}/unarchive`,
      params,
      options
    ) as any;
  }
}
export interface DeviceAsset {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'terminal.device_asset';

  android_apk?: DeviceAsset.AndroidApk;

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created: number;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * Name of this device asset
   */
  name: string;

  /**
   * Status of this device asset
   */
  status: DeviceAsset.Status;

  /**
   * Type of this device asset
   */
  type: DeviceAsset.Type;
}
export namespace DeviceAsset {
  export interface AndroidApk {
    /**
     * Package name of this Android APK
     */
    package_name: string;
  }

  export type Status = 'active' | 'archived' | OtherString;

  export type Type = 'android_apk' | OtherString;
}
export namespace Terminal {
  export interface DeviceAssetCreateParams {
    /**
     * Name of this DeviceAsset
     */
    name: string;

    /**
     * Type of this DeviceAsset
     */
    type: DeviceAssetCreateParams.Type;

    /**
     * Metadata about the DeviceAsset if the type is android_apk
     */
    android_apk?: DeviceAssetCreateParams.AndroidApk;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }

  export namespace DeviceAssetCreateParams {
    export type Type = 'android_apk' | OtherString;

    export interface AndroidApk {
      /**
       * The app's Android application ID. Must contain at least two dot-separated segments, each starting with an ASCII letter and containing only ASCII letters, digits, or underscores. Must be 95 characters or fewer.
       */
      package_name: string;
    }
  }
}
export namespace Terminal {
  export interface DeviceAssetRetrieveParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
export namespace Terminal {
  export interface DeviceAssetListParams extends PaginationParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * The type of DeviceAssets to list
     */
    type?: DeviceAssetListParams.Type;
  }

  export namespace DeviceAssetListParams {
    export type Type = 'android_apk' | OtherString;
  }
}
export namespace Terminal {
  export interface DeviceAssetArchiveParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
export namespace Terminal {
  export interface DeviceAssetUnarchiveParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
