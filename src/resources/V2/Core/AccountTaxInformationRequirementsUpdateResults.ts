// File generated from our OpenAPI spec

export interface AccountTaxInformationRequirementsUpdateResult {
  /**
   * String representing the object's type. Objects of the same type share the same value of the object field.
   */
  object: 'v2.core.account_tax_information_requirements_update_result';

  /**
   * Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
   */
  livemode: boolean;

  /**
   * Whether the update completed successfully. This does not indicate that tax information collection is complete.
   */
  success: boolean;
}
