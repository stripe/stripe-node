// File generated from our OpenAPI spec

import {StripeResource} from '../../StripeResource.js';
import {DeviceAssetVersion} from './DeviceAssetVersions.js';
import {OtherString, PaginationParams} from '../../shared.js';
import {RequestOptions, Response, ApiListPromise} from '../../lib.js';

export class DeviceDeployGroupResource extends StripeResource {
  /**
   * Deletes a DeviceDeployGroup object. Remove all location assignments from the deploy group before deleting it.
   */
  del(
    id: string,
    params?: Terminal.DeviceDeployGroupDeleteParams,
    options?: RequestOptions
  ): Promise<Response<DeletedDeviceDeployGroup>> {
    return this._makeRequest(
      'DELETE',
      `/v1/terminal/device_deploy_groups/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Retrieves a DeviceDeployGroup object.
   */
  retrieve(
    id: string,
    params?: Terminal.DeviceDeployGroupRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<DeviceDeployGroup>> {
    return this._makeRequest(
      'GET',
      `/v1/terminal/device_deploy_groups/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Updates a new DeviceDeployGroup object.
   */
  update(
    id: string,
    params?: Terminal.DeviceDeployGroupUpdateParams,
    options?: RequestOptions
  ): Promise<Response<DeviceDeployGroup>> {
    return this._makeRequest(
      'POST',
      `/v1/terminal/device_deploy_groups/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Returns a list of DeviceDeployGroup objects.
   */
  list(
    params?: Terminal.DeviceDeployGroupListParams,
    options?: RequestOptions
  ): ApiListPromise<DeviceDeployGroup> {
    return this._makeRequest(
      'GET',
      '/v1/terminal/device_deploy_groups',
      params,
      options,
      {
        methodType: 'list',
      }
    ) as any;
  }
  /**
   * Creates a new DeviceDeployGroup object.
   */
  create(
    params: Terminal.DeviceDeployGroupCreateParams,
    options?: RequestOptions
  ): Promise<Response<DeviceDeployGroup>> {
    return this._makeRequest(
      'POST',
      '/v1/terminal/device_deploy_groups',
      params,
      options
    ) as any;
  }
}
export interface DeviceDeployGroup {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'terminal.device_deploy_group';

  /**
   * List of compatible device types for this deploy group
   */
  compatible_device_types: Array<DeviceDeployGroup.CompatibleDeviceType>;

  /**
   * Number of devices served assets from this device deploy group within the last 24 hours.
   */
  connected_devices_last_24_hours_count: number;

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created: number;

  /**
   * A list of device asset versions currently in this device deploy group
   */
  current_device_asset_versions: Array<string | DeviceAssetVersion>;

  /**
   * Always true for a deleted object
   */
  deleted?: void;

  /**
   * Whether or not this is the default device deploy group
   */
  is_default: boolean;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * Name of this device deploy group
   */
  name: string;

  /**
   * Preferred device assets to use for the deployment
   */
  preferred_device_assets: DeviceDeployGroup.PreferredDeviceAssets;

  /**
   * Number of devices assigned to this device deploy group.
   */
  total_device_count: number;
}
export interface DeletedDeviceDeployGroup {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'terminal.device_deploy_group';

  /**
   * Always true for a deleted object
   */
  deleted: true;
}
export namespace DeviceDeployGroup {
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

  export interface PreferredDeviceAssets {
    /**
     * Preferred Android APK device assets
     */
    android_apk: PreferredDeviceAssets.AndroidApk;
  }

  export namespace PreferredDeviceAssets {
    export interface AndroidApk {
      /**
       * ID of the DeviceAsset for the app that launches automatically when the device starts
       */
      default_launch_app: string | null;
    }
  }
}
export namespace Terminal {
  export interface DeviceDeployGroupCreateParams {
    /**
     * List of compatible device types for this device deploy group.
     */
    compatible_device_types: Array<
      DeviceDeployGroupCreateParams.CompatibleDeviceType
    >;

    /**
     * Name of the device deploy group.
     */
    name: string;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * Whether or not this is the default device deploy group.
     */
    is_default?: boolean;
  }

  export namespace DeviceDeployGroupCreateParams {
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
  }
}
export namespace Terminal {
  export interface DeviceDeployGroupRetrieveParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
export namespace Terminal {
  export interface DeviceDeployGroupUpdateParams {
    /**
     * List of compatible device types for this device deploy group.
     */
    compatible_device_types?: Array<
      DeviceDeployGroupUpdateParams.CompatibleDeviceType
    >;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * Name of the device deploy group.
     */
    name?: string;
  }

  export namespace DeviceDeployGroupUpdateParams {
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
  }
}
export namespace Terminal {
  export interface DeviceDeployGroupListParams extends PaginationParams {
    /**
     * Device type that maps to a deploy group
     */
    device_type?: DeviceDeployGroupListParams.DeviceType;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * Whether or not to return default device deploy groups
     */
    is_default?: boolean;
  }

  export namespace DeviceDeployGroupListParams {
    export type DeviceType =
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
  }
}
export namespace Terminal {
  export interface DeviceDeployGroupDeleteParams {}
}
