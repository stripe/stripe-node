// File generated from our OpenAPI spec

import {StripeResource} from '../../StripeResource.js';
import {OtherString, Emptyable, PaginationParams} from '../../shared.js';
import {RequestOptions, ApiListPromise, Response} from '../../lib.js';

export class DeviceAssetVersionResource extends StripeResource {
  /**
   * Returns a list of DeviceAssetVersion objects.
   */
  list(
    params: Terminal.DeviceAssetVersionListParams,
    options?: RequestOptions
  ): ApiListPromise<DeviceAssetVersion> {
    return this._makeRequest(
      'GET',
      '/v1/terminal/device_asset_versions',
      params,
      options,
      {
        methodType: 'list',
      }
    ) as any;
  }
  /**
   * Creates a new DeviceAssetVersion object.
   */
  create(
    params: Terminal.DeviceAssetVersionCreateParams,
    options?: RequestOptions
  ): Promise<Response<DeviceAssetVersion>> {
    return this._makeRequest(
      'POST',
      '/v1/terminal/device_asset_versions',
      params,
      options
    ) as any;
  }
  /**
   * Retrieve a DeviceAssetVersion object.
   */
  retrieve(
    id: string,
    params?: Terminal.DeviceAssetVersionRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<DeviceAssetVersion>> {
    return this._makeRequest(
      'GET',
      `/v1/terminal/device_asset_versions/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Update a DeviceAssetVersion object.
   */
  update(
    id: string,
    params?: Terminal.DeviceAssetVersionUpdateParams,
    options?: RequestOptions
  ): Promise<Response<DeviceAssetVersion>> {
    return this._makeRequest(
      'POST',
      `/v1/terminal/device_asset_versions/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Archives a DeviceAssetVersion object.
   */
  archive(
    id: string,
    params?: Terminal.DeviceAssetVersionArchiveParams,
    options?: RequestOptions
  ): Promise<Response<DeviceAssetVersion>> {
    return this._makeRequest(
      'POST',
      `/v1/terminal/device_asset_versions/${encodeURIComponent(id)}/archive`,
      params,
      options
    ) as any;
  }
  /**
   * Unarchives a DeviceAssetVersion object.
   */
  unarchive(
    id: string,
    params?: Terminal.DeviceAssetVersionUnarchiveParams,
    options?: RequestOptions
  ): Promise<Response<DeviceAssetVersion>> {
    return this._makeRequest(
      'POST',
      `/v1/terminal/device_asset_versions/${encodeURIComponent(id)}/unarchive`,
      params,
      options
    ) as any;
  }
}
export interface DeviceAssetVersion {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'terminal.device_asset_version';

  android_apk?: DeviceAssetVersion.AndroidApk;

  /**
   * List of compatible device types for this object
   */
  compatible_device_types: Array<DeviceAssetVersion.CompatibleDeviceType>;

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created: number;

  /**
   * ID of this object's DeviceAsset
   */
  device_asset: string;

  /**
   * ID of the File containing the APK used to create this DeviceAssetVersion.
   */
  file: string | null;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * The status of this device asset version.
   */
  status: DeviceAssetVersion.Status;

  /**
   * The asset type of the File object used when creating this object
   */
  type: DeviceAssetVersion.Type;
}
export namespace DeviceAssetVersion {
  export interface AndroidApk {
    app_review: AndroidApk.AppReview;

    /**
     * Positive integer used to determine whether one version is more recent than another, with higher numbers indicating more recent versions
     */
    version_code: number | null;

    /**
     * String version number shown to users
     */
    version_name: string | null;
  }

  export type CompatibleDeviceType =
    | 'stripe_s700'
    | 'stripe_s700_devkit'
    | 'stripe_s710'
    | 'stripe_s710_devkit'
    | 'stripe_t600'
    | 'stripe_t600_devkit'
    | 'verifone_ux700'
    | 'verifone_ux700_devkit'
    | 'verifone_v660p'
    | 'verifone_v660p_devkit'
    | OtherString;

  export type Status =
    | 'approved'
    | 'archived'
    | 'awaiting_review'
    | 'rejected'
    | OtherString;

  export type Type = 'android_apk' | OtherString;

  export namespace AndroidApk {
    export interface AppReview {
      /**
       * Optional instructions and test credentials for the app reviewer to complete review
       */
      instructions?: string;

      /**
       * Current P2PE compliance status.
       */
      p2pe_compliance_status: AppReview.P2peComplianceStatus;
    }

    export namespace AppReview {
      export type P2peComplianceStatus =
        | 'compliant'
        | 'non_compliant'
        | 'unverified'
        | OtherString;
    }
  }
}
export namespace Terminal {
  export interface DeviceAssetVersionCreateParams {
    /**
     * List of compatible device types for this object
     */
    compatible_device_types: Array<
      DeviceAssetVersionCreateParams.CompatibleDeviceType
    >;

    /**
     * ID of this object's DeviceAsset
     */
    device_asset: string;

    /**
     * ID of File object used to create this object
     */
    file: string;

    /**
     * Field that contains app review related data
     */
    app_review?: DeviceAssetVersionCreateParams.AppReview;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }

  export namespace DeviceAssetVersionCreateParams {
    export type CompatibleDeviceType =
      | 'stripe_s700'
      | 'stripe_s700_devkit'
      | 'stripe_s710'
      | 'stripe_s710_devkit'
      | 'stripe_t600'
      | 'stripe_t600_devkit'
      | 'verifone_ux700'
      | 'verifone_ux700_devkit'
      | 'verifone_v660p'
      | 'verifone_v660p_devkit'
      | OtherString;

    export interface AppReview {
      /**
       * Optional instructions and test credentials for the app reviewer to complete review
       */
      instructions?: Emptyable<string>;
    }
  }
}
export namespace Terminal {
  export interface DeviceAssetVersionRetrieveParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
export namespace Terminal {
  export interface DeviceAssetVersionUpdateParams {
    /**
     * Field that contains app review related data
     */
    app_review?: DeviceAssetVersionUpdateParams.AppReview;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }

  export namespace DeviceAssetVersionUpdateParams {
    export interface AppReview {
      /**
       * Optional instructions and test credentials for the app reviewer to complete review
       */
      instructions?: Emptyable<string>;
    }
  }
}
export namespace Terminal {
  export interface DeviceAssetVersionListParams extends PaginationParams {
    /**
     * ID of this object's DeviceAsset
     */
    device_asset: string;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
export namespace Terminal {
  export interface DeviceAssetVersionArchiveParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
export namespace Terminal {
  export interface DeviceAssetVersionUnarchiveParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
