// File generated from our OpenAPI spec

import {StripeResource} from '../../StripeResource.js';
import {OtherString} from '../../shared.js';
import {RequestOptions, Response} from '../../lib.js';

export class AccountEvaluationResource extends StripeResource {
  /**
   * Retrieves an AccountEvaluation object.
   */
  retrieve(
    id: string,
    params?: Radar.AccountEvaluationRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<AccountEvaluation>> {
    return this._makeRequest(
      'GET',
      `/v1/radar/account_evaluations/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Creates a new AccountEvaluation object.
   */
  create(
    params: Radar.AccountEvaluationCreateParams,
    options?: RequestOptions
  ): Promise<Response<AccountEvaluation>> {
    return this._makeRequest(
      'POST',
      '/v1/radar/account_evaluations',
      params,
      options
    ) as any;
  }
  /**
   * Reports an event on an AccountEvaluation object.
   */
  update(
    id: string,
    params: Radar.AccountEvaluationUpdateParams,
    options?: RequestOptions
  ): Promise<Response<AccountEvaluation>> {
    return this._makeRequest(
      'POST',
      `/v1/radar/account_evaluations/${encodeURIComponent(id)}/report_event`,
      params,
      options
    ) as any;
  }
}
export interface AccountEvaluation {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'radar.account_evaluation';

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created_at: number;

  /**
   * The ID of the Stripe customer the account evaluation is associated with.
   */
  customer: string;

  /**
   * The list of events that were reported for this Account Evaluation object via the report API.
   */
  events: Array<AccountEvaluation.Event> | null;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * A hash of signal objects providing Radar's evaluation for the lifecycle event.
   */
  signals: AccountEvaluation.Signals | null;

  /**
   * The type of evaluation returned, based on the user's request.
   */
  type: string;
}
export namespace AccountEvaluation {
  export interface Event {
    /**
     * Data about a failed login event.
     */
    login_failed?: Event.LoginFailed;

    /**
     * Data about a succeeded login event.
     */
    login_succeeded?: Event.LoginSucceeded;

    /**
     * Time at which the event occurred. Measured in seconds since the Unix epoch.
     */
    occurred_at: number;

    /**
     * Data about a failed registration event.
     */
    registration_failed?: Event.RegistrationFailed;

    /**
     * Data about a succeeded registration event.
     */
    registration_succeeded?: Event.RegistrationSucceeded;

    /**
     * The type of event that occurred.
     */
    type: string;
  }

  export interface Signals {
    account_sharing?: Signals.AccountSharing;

    multi_accounting?: Signals.MultiAccounting;
  }

  export namespace Event {
    export interface LoginFailed {
      /**
       * The reason why this login failed.
       */
      reason: string;
    }

    export interface LoginSucceeded {
      /**
       * The qualification for a login success.
       */
      qualification: string | null;
    }

    export interface RegistrationFailed {
      /**
       * The reason why this registration failed.
       */
      reason: string;
    }

    export interface RegistrationSucceeded {
      /**
       * The qualification for a registration success.
       */
      qualification: string | null;
    }
  }

  export namespace Signals {
    export interface AccountSharing {
      additional_details?: AccountSharing.AdditionalDetails;

      /**
       * Score for this signal (float between 0.0-100.0).
       */
      score: number;
    }

    export interface MultiAccounting {
      additional_details?: MultiAccounting.AdditionalDetails;

      /**
       * Score for this signal (float between 0.0-100.0).
       */
      score: number;
    }

    export namespace AccountSharing {
      export interface AdditionalDetails {
        /**
         * Whether the email address is disposable.
         */
        is_disposable_email: boolean | null;
      }
    }

    export namespace MultiAccounting {
      export interface AdditionalDetails {
        /**
         * Whether the device fingerprint is reused.
         */
        is_device_fingerprint_reuse: boolean | null;

        /**
         * Whether the email address is disposable.
         */
        is_disposable_email: boolean | null;

        /**
         * Whether the email address is reused.
         */
        is_email_reuse: boolean | null;

        /**
         * Whether the IP address is reused.
         */
        is_ip_reuse: boolean | null;
      }
    }
  }
}
export namespace Radar {
  export interface AccountEvaluationCreateParams {
    /**
     * The type of evaluation requested.
     */
    type: AccountEvaluationCreateParams.Type;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * Event payload for login_initiated.
     */
    login_initiated?: AccountEvaluationCreateParams.LoginInitiated;

    /**
     * Event payload for registration_initiated.
     */
    registration_initiated?: AccountEvaluationCreateParams.RegistrationInitiated;
  }

  export namespace AccountEvaluationCreateParams {
    export type Type =
      | 'login_initiated'
      | 'registration_initiated'
      | OtherString;

    export interface LoginInitiated {
      /**
       * Client device metadata details (e.g., radar_session).
       */
      client_device_metadata_details: LoginInitiated.ClientDeviceMetadataDetails;

      /**
       * Stripe customer ID
       */
      customer: string;
    }

    export interface RegistrationInitiated {
      /**
       * Client device metadata details (e.g., radar_session).
       */
      client_device_metadata_details: RegistrationInitiated.ClientDeviceMetadataDetails;

      /**
       * Stripe customer ID
       */
      customer?: string;

      /**
       * Customer data
       */
      customer_data?: RegistrationInitiated.CustomerData;
    }

    export namespace LoginInitiated {
      export interface ClientDeviceMetadataDetails {
        /**
         * Raw client metadata fallback when Stripe.js is blocked. Required unless radar_session is provided.
         */
        data?: ClientDeviceMetadataDetails.Data;

        /**
         * ID for the Radar Session. Required unless data is provided.
         */
        radar_session?: string;
      }

      export namespace ClientDeviceMetadataDetails {
        export interface Data {
          /**
           * The end user's IP address. Used for proxy detection and IP-clustering signals.
           */
          ip: string;

          /**
           * The referring URL of the login or registration page.
           */
          referrer?: string;

          /**
           * The User-Agent HTTP header.
           */
          user_agent?: string;
        }
      }
    }

    export namespace RegistrationInitiated {
      export interface ClientDeviceMetadataDetails {
        /**
         * Raw client metadata fallback when Stripe.js is blocked. Required unless radar_session is provided.
         */
        data?: ClientDeviceMetadataDetails.Data;

        /**
         * ID for the Radar Session. Required unless data is provided.
         */
        radar_session?: string;
      }

      export interface CustomerData {
        /**
         * Customer email
         */
        email?: string;

        /**
         * Customer name
         */
        name?: string;

        /**
         * Customer phone
         */
        phone?: string;
      }

      export namespace ClientDeviceMetadataDetails {
        export interface Data {
          /**
           * The end user's IP address. Used for proxy detection and IP-clustering signals.
           */
          ip: string;

          /**
           * The referring URL of the login or registration page.
           */
          referrer?: string;

          /**
           * The User-Agent HTTP header.
           */
          user_agent?: string;
        }
      }
    }
  }
}
export namespace Radar {
  export interface AccountEvaluationRetrieveParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
export namespace Radar {
  export interface AccountEvaluationUpdateParams {
    /**
     * The type of event to report.
     */
    type: AccountEvaluationUpdateParams.Type;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * Event payload for login_failed.
     */
    login_failed?: AccountEvaluationUpdateParams.LoginFailed;

    /**
     * Event payload for login_succeeded.
     */
    login_succeeded?: AccountEvaluationUpdateParams.LoginSucceeded;

    /**
     * Event payload for registration_failed.
     */
    registration_failed?: AccountEvaluationUpdateParams.RegistrationFailed;

    /**
     * Event payload for registration_succeeded.
     */
    registration_succeeded?: AccountEvaluationUpdateParams.RegistrationSucceeded;
  }

  export namespace AccountEvaluationUpdateParams {
    export type Type =
      | 'login_failed'
      | 'login_succeeded'
      | 'registration_failed'
      | 'registration_succeeded'
      | OtherString;

    export interface LoginFailed {
      /**
       * The reason why this login failed.
       */
      reason: LoginFailed.Reason;
    }

    export interface LoginSucceeded {
      /**
       * An optional qualification for a login success.
       */
      qualification?: 'suspected_account_sharing';
    }

    export interface RegistrationFailed {
      /**
       * The reason why this registration failed.
       */
      reason: RegistrationFailed.Reason;
    }

    export interface RegistrationSucceeded {
      /**
       * An optional qualification for a registration success.
       */
      qualification?: 'suspected_multi_accounting';
    }

    export namespace LoginFailed {
      export type Reason = 'other' | 'suspected_account_sharing' | OtherString;
    }

    export namespace RegistrationFailed {
      export type Reason = 'other' | 'suspected_multi_accounting' | OtherString;
    }
  }
}
