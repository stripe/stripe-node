// File generated from our OpenAPI spec

import {StripeResource} from '../../StripeResource.js';
import {OtherString, PaginationParams} from '../../shared.js';
import {RequestOptions, ApiListPromise, Response} from '../../lib.js';

export class DeployPlanResource extends StripeResource {
  /**
   * Returns a list of DeployPlan objects.
   */
  list(
    params?: Terminal.DeployPlanListParams,
    options?: RequestOptions
  ): ApiListPromise<DeployPlan> {
    return this._makeRequest(
      'GET',
      '/v1/terminal/deploy_plans',
      params,
      options,
      {
        methodType: 'list',
      }
    ) as any;
  }
  /**
   * Creates a new DeployPlan object.
   */
  create(
    params: Terminal.DeployPlanCreateParams,
    options?: RequestOptions
  ): Promise<Response<DeployPlan>> {
    return this._makeRequest(
      'POST',
      '/v1/terminal/deploy_plans',
      params,
      options
    ) as any;
  }
  /**
   * Retrieve a DeployPlan object.
   */
  retrieve(
    id: string,
    params?: Terminal.DeployPlanRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<DeployPlan>> {
    return this._makeRequest(
      'GET',
      `/v1/terminal/deploy_plans/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Moving DeployPlan to activated state.
   */
  activate(
    id: string,
    params?: Terminal.DeployPlanActivateParams,
    options?: RequestOptions
  ): Promise<Response<DeployPlan>> {
    return this._makeRequest(
      'POST',
      `/v1/terminal/deploy_plans/${encodeURIComponent(id)}/activate`,
      params,
      options
    ) as any;
  }
  /**
   * Advancing progress DeployPlan object to next rollout stage.
   */
  advance(
    id: string,
    params: Terminal.DeployPlanAdvanceParams,
    options?: RequestOptions
  ): Promise<Response<DeployPlan>> {
    return this._makeRequest(
      'POST',
      `/v1/terminal/deploy_plans/${encodeURIComponent(id)}/advance`,
      params,
      options
    ) as any;
  }
  /**
   * Moving DeployPlan to paused state.
   */
  pause(
    id: string,
    params?: Terminal.DeployPlanPauseParams,
    options?: RequestOptions
  ): Promise<Response<DeployPlan>> {
    return this._makeRequest(
      'POST',
      `/v1/terminal/deploy_plans/${encodeURIComponent(id)}/pause`,
      params,
      options
    ) as any;
  }
}
export interface DeployPlan {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'terminal.deploy_plan';

  /**
   * List of activated rollout stages and device counts. For non-progressive plans, `rollout_percent` defaults to `100` and device counts default to `0`. `0` means the count is unavailable, not that no devices checked for or received updates. To see device counts by stage for your next deployment, create a new plan with progressive rollout.
   */
  activated_rollout_stages: Array<DeployPlan.ActivatedRolloutStage>;

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created: number;

  /**
   * Rollout state info
   */
  current_rollout_stage: DeployPlan.CurrentRolloutStage;

  /**
   * Detailed explanation about changes brought by this deploy plan
   */
  description: string | null;

  /**
   * A list of IDs of DeviceAssetVersion objects to install.
   */
  device_asset_versions_to_install: Array<string>;

  /**
   * A list of IDs of DeviceAsset objects to uninstall. Any version of this asset will be uninstalled.
   */
  device_assets_to_uninstall: Array<string>;

  /**
   * The ID of DeviceDeployGroup this deploy plan points to
   */
  device_deploy_group: string;

  /**
   * Aggregate installation status for each DeviceAssetVersion in this deploy plan. Defaults to an empty array when stats are unavailable.
   */
  install_deploy_statuses: Array<DeployPlan.InstallDeployStatus>;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * Mandatory update configuration for a deploy plan.
   */
  mandatory_update_configuration: DeployPlan.MandatoryUpdateConfiguration;

  /**
   * Brief explanation about changes brought by this deploy plan
   */
  name: string;

  /**
   * Preferred device assets to use for the deployment
   */
  preferred_device_assets: DeployPlan.PreferredDeviceAssets;

  /**
   * List of stages in percentages which deploy plan should follow
   */
  rollout_percentages: Array<number>;

  /**
   * The current status of the deploy plan.
   */
  status: DeployPlan.Status;

  /**
   * Total device count affected by this deploy plan. Defaults to 0 when stats are unavailable.
   */
  total_device_count: number;

  /**
   * Aggregate uninstallation status for each DeviceAsset in this deploy plan. Defaults to an empty array when stats are unavailable.
   */
  uninstall_deploy_statuses: Array<DeployPlan.UninstallDeployStatus>;
}
export namespace DeployPlan {
  export interface ActivatedRolloutStage {
    /**
     * Time at which the rollout stage completed. Measured in seconds since the Unix epoch.
     */
    completed_at?: number;

    /**
     * Total number of devices in deploy group checking for updates since this stage was activated
     */
    connected_device_count: number;

    /**
     * Total number of devices served for this deploy plan
     */
    cumulative_served_device_count: number;

    /**
     * Percent value of stage from rollout plan
     */
    rollout_percent: number;

    /**
     * Total number of devices in deploy group served updates from this deploy plan since the stage was activated
     */
    served_device_count: number;

    /**
     * Time at which the rollout stage started. Measured in seconds since the Unix epoch.
     */
    started_at: number;
  }

  export interface CurrentRolloutStage {
    /**
     * Time at which the rollout stage completed. Measured in seconds since the Unix epoch.
     */
    completed_at?: number;

    /**
     * Total number of devices in deploy group checking for updates since this stage was activated
     */
    connected_device_count: number;

    /**
     * Total number of devices served for this deploy plan
     */
    cumulative_served_device_count: number;

    /**
     * Percent value of stage from rollout plan
     */
    rollout_percent: number;

    /**
     * Total number of devices in deploy group served updates from this deploy plan since the stage was activated
     */
    served_device_count: number;

    /**
     * Time at which the rollout stage started. Measured in seconds since the Unix epoch.
     */
    started_at: number;
  }

  export interface InstallDeployStatus {
    /**
     * Device asset version id this status associated to
     */
    device_asset_version: string;

    progress: InstallDeployStatus.Progress;
  }

  export interface MandatoryUpdateConfiguration {
    /**
     * Configuration for updates that become mandatory at a specified future time.
     */
    deferred?: MandatoryUpdateConfiguration.Deferred;

    /**
     * Configuration for updates that become mandatory immediately.
     */
    immediate?: MandatoryUpdateConfiguration.Immediate;

    /**
     * Configuration for updates that never become mandatory.
     */
    never?: MandatoryUpdateConfiguration.Never;

    /**
     * The type of mandatory update configuration.
     */
    type: MandatoryUpdateConfiguration.Type;
  }

  export interface PreferredDeviceAssets {
    /**
     * Preferred Android APK device assets
     */
    android_apk: PreferredDeviceAssets.AndroidApk;
  }

  export type Status =
    | 'active'
    | 'canceled'
    | 'completed'
    | 'paused'
    | 'submitted'
    | OtherString;

  export interface UninstallDeployStatus {
    /**
     * Device asset id this status associated to
     */
    device_asset: string;

    progress: UninstallDeployStatus.Progress;
  }

  export namespace InstallDeployStatus {
    export interface Progress {
      /**
       * The number of devices on which the asset version was successfully installed.
       */
      applied: number;

      /**
       * The number of devices on which the asset version failed to install.
       */
      error: number;

      /**
       * The number of devices that have not yet checked the Terminal backend for updates.
       */
      pending: number;

      /**
       * The number of devices to which the asset version has been served.
       */
      served: number;
    }
  }

  export namespace MandatoryUpdateConfiguration {
    export interface Deferred {
      /**
       * A timestamp (measured in seconds since the Unix epoch) representing when the updates should be enforced.
       */
      mandatory_at: number;
    }

    export type Immediate = {
      [key: string]: unknown;
    };

    export type Never = {
      [key: string]: unknown;
    };

    export type Type = 'deferred' | 'immediate' | 'never' | OtherString;
  }

  export namespace PreferredDeviceAssets {
    export interface AndroidApk {
      /**
       * ID of the DeviceAsset for the app that launches automatically when the device starts
       */
      default_launch_app: string | null;
    }
  }

  export namespace UninstallDeployStatus {
    export interface Progress {
      /**
       * The number of devices on which the asset was successfully uninstalled.
       */
      applied: number;

      /**
       * The number of devices on which the asset failed to uninstall.
       */
      error: number;

      /**
       * The number of devices that have not yet checked the Terminal backend for the asset uninstallation request.
       */
      pending: number;

      /**
       * The number of devices to which the asset uninstallation request has been served.
       */
      served: number;
    }
  }
}
export namespace Terminal {
  export interface DeployPlanCreateParams {
    /**
     * The ID of DeviceDeployGroup to deploy asset versions to
     */
    device_deploy_group: string;

    /**
     * An object representing when updates should be enforced. Set `type` to `immediate`, `deferred`, or `never`.
     */
    mandatory_update_configuration: DeployPlanCreateParams.MandatoryUpdateConfiguration;

    /**
     * Detailed explanation about changes introduced in the deploy plan
     */
    description?: string;

    /**
     * A list of IDs of DeviceAssetVersion objects to install.
     */
    device_asset_versions_to_install?: Array<string>;

    /**
     * A list of IDs of DeviceAsset objects to uninstall. Any version of this asset will be uninstalled.
     */
    device_assets_to_uninstall?: Array<string>;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * Brief explanation about changes introduced in the deploy plan
     */
    name?: string;

    /**
     * Preferred device assets to use for the deployment
     */
    preferred_device_assets?: DeployPlanCreateParams.PreferredDeviceAssets;

    /**
     * Percentages that deploy plan should go through during rollout
     */
    rollout_percentages?: Array<number>;
  }

  export namespace DeployPlanCreateParams {
    export interface MandatoryUpdateConfiguration {
      /**
       * Configuration for updates that become mandatory at a specified future time.
       */
      deferred?: MandatoryUpdateConfiguration.Deferred;

      /**
       * Configuration for updates that become mandatory immediately.
       */
      immediate?: MandatoryUpdateConfiguration.Immediate;

      /**
       * Configuration for updates that never become mandatory.
       */
      never?: MandatoryUpdateConfiguration.Never;

      /**
       * The type of mandatory update configuration.
       */
      type: MandatoryUpdateConfiguration.Type;
    }

    export interface PreferredDeviceAssets {
      /**
       * Preferred Android APK device assets
       */
      android_apk: PreferredDeviceAssets.AndroidApk;
    }

    export namespace MandatoryUpdateConfiguration {
      export interface Deferred {
        /**
         * A timestamp (measured in seconds since the Unix epoch) representing when the updates should be enforced.
         */
        mandatory_at: number;
      }

      export interface Immediate {}

      export interface Never {}

      export type Type = 'deferred' | 'immediate' | 'never' | OtherString;
    }

    export namespace PreferredDeviceAssets {
      export interface AndroidApk {
        /**
         * ID of the DeviceAsset for the app that launches automatically when the device starts
         */
        default_launch_app?: string;
      }
    }
  }
}
export namespace Terminal {
  export interface DeployPlanRetrieveParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
export namespace Terminal {
  export interface DeployPlanListParams extends PaginationParams {
    /**
     * The ID of DeviceDeployGroup that attaches with DeployPlans
     */
    device_deploy_group?: string;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * One or more current statuses of DeployPlans.
     */
    status?: Array<DeployPlanListParams.Status>;
  }

  export namespace DeployPlanListParams {
    export type Status =
      | 'active'
      | 'canceled'
      | 'completed'
      | 'paused'
      | 'submitted'
      | OtherString;
  }
}
export namespace Terminal {
  export interface DeployPlanActivateParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
export namespace Terminal {
  export interface DeployPlanAdvanceParams {
    /**
     * Rollout percentage to which the deploy plan should advance.
     */
    target_rollout_percentage: number;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
export namespace Terminal {
  export interface DeployPlanPauseParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
