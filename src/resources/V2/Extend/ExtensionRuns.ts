// File generated from our OpenAPI spec

import {OtherString} from '../../../shared.js';
export interface ExtensionRun {
  /**
   * Unique identifier of the Run.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value of the object field.
   */
  object: 'v2.extend.extension_run';

  /**
   * Account in which the invocation executed.
   */
  account: string;

  /**
   * Time at which execution completed.
   */
  completed_at: string;

  /**
   * Time at which the object was created.
   */
  created: string;

  /**
   * Composite identifier of the Extension Version invoked by this Run.
   */
  extension_version: string;

  /**
   * Input provided to the invocation.
   */
  input: ExtensionRun.Input;

  /**
   * Whether the object belongs to live mode or test mode.
   */
  livemode: boolean;

  /**
   * Output returned by a successful invocation, or null when the Run has no successful output.
   */
  output?: ExtensionRun.Output;

  /**
   * Time at which execution started.
   */
  started_at: string;

  /**
   * Execution status of the Run.
   */
  status: ExtensionRun.Status;

  /**
   * Additional status details. The failed detail is null when the Run has succeeded.
   */
  status_details: ExtensionRun.StatusDetails;
}
export namespace ExtensionRun {
  export type Input = {
    [key: string]: unknown;
  };

  export type Output = {
    [key: string]: unknown;
  };

  export type Status = 'failed' | 'succeeded' | OtherString;

  export interface StatusDetails {
    /**
     * Failure details, or null when the Run has not failed.
     */
    failed?: StatusDetails.Failed;
  }

  export namespace StatusDetails {
    export interface Failed {
      /**
       * Safe failure message without provider diagnostics or caller data.
       */
      error_message: string;
    }
  }
}
