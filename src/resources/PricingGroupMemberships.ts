// File generated from our OpenAPI spec

import {PricingGroup} from './PricingGroups.js';
export interface PricingGroupMembership {
  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'pricing_group_membership';

  /**
   * Effective instant payouts pricing group. Null for custom pricing or when no default group exists.
   */
  instant_payouts_pricing_group: string | PricingGroup | null;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * Effective payments pricing group. Null for custom pricing or when no default group exists.
   */
  payments_pricing_group: string | PricingGroup | null;
}
