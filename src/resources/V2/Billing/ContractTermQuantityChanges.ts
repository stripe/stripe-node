// File generated from our OpenAPI spec

import {Decimal} from '../../../shared.js';
export interface ContractTermQuantityChange {
  /**
   * Unique identifier for the quantity change.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value of the object field.
   */
  object: 'v2.billing.contract_term_quantity_change';

  /**
   * The ID of the contract that the term belongs to.
   */
  contract: string;

  /**
   * Time at which the quantity change was created.
   */
  created: string;

  /**
   * The time from which `quantity` applies.
   */
  effective_at: string;

  /**
   * Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
   */
  livemode: boolean;

  /**
   * The number of units from `effective_at`, as a decimal string. For example, `"60"` for 60 seats.
   */
  quantity: Decimal;

  /**
   * The ID of the `recurring_price` term that the quantity change belongs to.
   */
  term: string;
}
