// File generated from our OpenAPI spec

import {OtherString} from '../../shared.js';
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
