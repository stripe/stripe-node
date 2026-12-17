// File generated from our OpenAPI spec

export interface ExtensionVersion {
  /**
   * Composite identifier formed from the Extension ID, @, and the complete semantic version.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value of the object field.
   */
  object: 'v2.extend.extension_version';

  /**
   * Time at which the object was created.
   */
  created: string;

  /**
   * Reason this version cannot accept a new invocation, or null when it is available.
   */
  eligibility_reason?: ExtensionVersion.EligibilityReason;

  /**
   * Unique identifier of the parent Extension.
   */
  extension: string;

  /**
   * Whether an existing usage in this account references this version.
   */
  in_use: boolean;

  /**
   * Whether the object belongs to live mode or test mode.
   */
  livemode: boolean;

  /**
   * Current details of the parent Extension.
   */
  parent_details: ExtensionVersion.ParentDetails;

  /**
   * Schemas for configuration and method input and output.
   */
  schemas: ExtensionVersion.Schemas;

  /**
   * Lifecycle status of this version.
   */
  status: ExtensionVersion.Status;

  /**
   * Complete semantic version, including any prerelease and build metadata.
   */
  version: string;
}
export namespace ExtensionVersion {
  export type EligibilityReason = 'version_archived' | 'version_deprecated';

  export interface ParentDetails {
    /**
     * Details of the App and its installation, or null when the Extension is not provided by an App.
     */
    app_details?: ParentDetails.AppDetails;

    /**
     * Current description of the parent Extension.
     */
    description?: string;

    /**
     * Unique identifier of the parent Extension.
     */
    id: string;

    /**
     * Interface implemented by the parent Extension.
     */
    interface_id: string;

    /**
     * Current display name of the parent Extension.
     */
    name: string;
  }

  export interface Schemas {
    /**
     * Configuration schema for product consumers such as Billing, not API invocation.
     */
    configuration: Schemas.Configuration;

    /**
     * Schema for all caller-provided invocation arguments.
     */
    input: Schemas.Input;

    /**
     * Schema for the invocation result.
     */
    output: Schemas.Output;
  }

  export type Status = 'archived' | 'available' | 'deprecated';

  export namespace ParentDetails {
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

  export namespace Schemas {
    export interface Configuration {
      /**
       * JSON Schema defining the accepted shape of the value.
       */
      json_schema: Configuration.JsonSchema;

      /**
       * Format of the schema definition.
       */
      type: 'json_schema';
    }

    export interface Input {
      /**
       * JSON Schema defining the accepted shape of the value.
       */
      json_schema: Input.JsonSchema;

      /**
       * Format of the schema definition.
       */
      type: 'json_schema';
    }

    export interface Output {
      /**
       * JSON Schema defining the accepted shape of the value.
       */
      json_schema: Output.JsonSchema;

      /**
       * Format of the schema definition.
       */
      type: 'json_schema';
    }

    export namespace Configuration {
      export type JsonSchema = {
        [key: string]: unknown;
      };
    }

    export namespace Input {
      export type JsonSchema = {
        [key: string]: unknown;
      };
    }

    export namespace Output {
      export type JsonSchema = {
        [key: string]: unknown;
      };
    }
  }
}
