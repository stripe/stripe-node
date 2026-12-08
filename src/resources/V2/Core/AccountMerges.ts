// File generated from our OpenAPI spec

import {OtherString} from '../../../shared.js';
export interface AccountMerge {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value of the object field.
   */
  object: 'v2.core.account_merge';

  /**
   * The ID of the target [Account](https://docs.stripe.com/api/v2/core/accounts) for the merge.
   */
  account: string;

  /**
   * Time at which the object was created. Represented as an RFC 3339 date and time in UTC with millisecond precision, for example, `2022-09-18T13:22:18.123Z`.
   */
  created: string;

  /**
   * Errors recorded for the latest merge submission. Stripe can compute errors during submission or asynchronously afterward.
   * To recompute the errors for a failed merge, resubmit it with the same source and target.
   * Retrieving the merge or updating the source or target doesn't recompute the errors.
   * When listing, `errors` is `null` unless requested with `include=errors`; when included and no errors are recorded, it's an empty array.
   */
  errors?: Array<AccountMerge.Error>;

  /**
   * Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
   */
  livemode: boolean;

  /**
   * Whether the merge uses values from the source to fill otherwise conflicting `null` fields on the target Account.
   */
  populate_null_target_fields_from_source: boolean;

  /**
   * Time at which the merge was reverted. Represented as an RFC 3339 date and time in UTC with millisecond precision. `null` if the merge hasn't been reverted.
   */
  reverted_at?: string;

  /**
   * The source resource for the merge.
   */
  source: AccountMerge.Source;

  /**
   * The current status of the merge.
   */
  status: AccountMerge.Status;

  /**
   * Details about the current status and any action the user can take. `null` if the merge succeeded or was reverted.
   */
  status_details?: AccountMerge.StatusDetails;
}
export namespace AccountMerge {
  export interface Error {
    /**
     * A machine-readable code identifying the error. Stripe can add new codes over time.
     */
    code: Error.Code;

    /**
     * A list of Account configurations associated with the error. `null` if the error doesn't identify any impacted configurations.
     */
    impacted_configurations?: Array<Error.ImpactedConfiguration>;

    /**
     * A reference to the pair of field paths or metadata keys on the source and target associated with the error. `null` if the error doesn't identify a pair.
     */
    impacted_fields?: Error.ImpactedFields;

    /**
     * Whether or not the user can take an action to resolve the error.
     */
    resolvable: boolean;
  }

  export interface Source {
    /**
     * ID of the [Customer](https://docs.stripe.com/api/customers/object).
     */
    customer: string;

    /**
     * The type of source resource.
     */
    type: Source.Type;
  }

  export type Status = 'failed' | 'pending' | 'reverted' | 'succeeded';

  export interface StatusDetails {
    /**
     * A machine-readable code that explains the current merge status.
     */
    code: StatusDetails.Code;

    /**
     * The action the user can take, if any, to proceed with the merge.
     */
    resolution: StatusDetails.Resolution;
  }

  export namespace Error {
    export type Code =
      | 'deleted_source'
      | 'deleted_target'
      | 'field_conflict'
      | 'field_conflict_with_null_target'
      | 'key_conflict'
      | 'metadata_union_exceeds_limit'
      | 'source_address_country_invalid'
      | 'source_address_country_invalid_postal_code'
      | 'source_address_country_invalid_state'
      | 'source_address_field_empty_string'
      | 'source_address_state_postal_code_mismatch'
      | 'source_customer_exists_as_v2_account'
      | 'source_customer_is_shared'
      | 'source_invalid_email'
      | 'source_invalid_phone'
      | 'source_unsupported_address_postal_code'
      | 'target_has_additional_configurations'
      | 'target_has_existing_deactivated_source_configuration'
      | 'target_has_existing_source_configuration'
      | 'target_has_no_eligible_configuration'
      | 'target_is_not_cbsp'
      | OtherString;

    export type ImpactedConfiguration =
      | 'borrower'
      | 'cardholder'
      | 'card_creator'
      | 'custom'
      | 'customer'
      | 'developer'
      | 'merchant'
      | 'recipient'
      | 'money_manager'
      | OtherString;

    export interface ImpactedFields {
      /**
       * The field path or metadata key on the source.
       */
      source_field: string;

      /**
       * The field path or metadata key on the target Account.
       */
      target_field: string;
    }
  }

  export namespace Source {
    export type Type = 'customer' | OtherString;
  }

  export namespace StatusDetails {
    export type Code =
      | 'determining_status'
      | 'ineligible'
      | 'preparing_credentials'
      | 'unresolved_errors'
      | OtherString;

    export type Resolution = 'no_resolution' | 'resolve_errors' | OtherString;
  }
}
