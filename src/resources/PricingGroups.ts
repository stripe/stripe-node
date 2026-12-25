// File generated from our OpenAPI spec

import {OtherString} from '../shared.js';
export interface PricingGroup {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'pricing_group';

  /**
   * Name of the group. Default groups are named Default.
   */
  display_name: string;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * Product pricing governed by this group.
   */
  pricing_type: PricingGroup.PricingType;

  /**
   * ID of the pricing configuration assigned to this group. Null if no configuration is assigned or its ID is unavailable.
   */
  profile_config: string | null;

  /**
   * Kind of pricing group.
   */
  type: PricingGroup.Type;
}
export namespace PricingGroup {
  export type PricingType = 'instant_payouts' | 'payments' | OtherString;

  export type Type = 'default' | 'named' | OtherString;
}
