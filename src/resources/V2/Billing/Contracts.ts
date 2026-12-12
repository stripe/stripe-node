// File generated from our OpenAPI spec

import {StripeResource} from '../../../StripeResource.js';
import {ContractTerm} from './ContractTerms.js';
import {
  MetadataParam,
  OtherString,
  Decimal,
  Metadata,
} from '../../../shared.js';
import {
  RequestOptions,
  V2ListPromise,
  Response,
  ApiList,
} from '../../../lib.js';
import {DeletedObject} from './../../V2/DeletedObject.js';
import {TermResource} from './Contracts/Terms.js';
import {Stripe} from '../../../stripe.core.js';
export class ContractResource extends StripeResource {
  terms: TermResource;

  constructor(private readonly stripe: Stripe) {
    super(stripe);
    this.terms = new TermResource(stripe);
  }
  /**
   * Returns a list of your contracts, with the most recently created contracts first. To get the contracts of one
   * customer, pass the customer's ID in `customer`.
   * By default, the response doesn't contain the terms or billing settings of the contracts. To get them, pass `terms`
   * or `billing_settings` in the `include` parameter.
   */
  list(
    params?: V2.Billing.ContractListParams,
    options?: RequestOptions
  ): V2ListPromise<Contract> {
    return this._makeRequest('GET', '/v2/billing/contracts', params, options, {
      methodType: 'list',
      responseSchema: {
        kind: 'object',
        fields: {
          data: {
            kind: 'array',
            element: {
              kind: 'object',
              fields: {
                terms: {
                  kind: 'object',
                  fields: {
                    data: {
                      kind: 'array',
                      element: {
                        kind: 'object',
                        fields: {
                          pricing_override: {
                            kind: 'object',
                            fields: {
                              multiply: {
                                kind: 'object',
                                fields: {factor: {kind: 'decimal_string'}},
                              },
                              overwrite: {
                                kind: 'object',
                                fields: {
                                  tiers: {
                                    kind: 'array',
                                    element: {
                                      kind: 'object',
                                      fields: {
                                        flat_amount_decimal: {
                                          kind: 'decimal_string',
                                        },
                                        unit_amount_decimal: {
                                          kind: 'decimal_string',
                                        },
                                        up_to: {kind: 'int64_string'},
                                      },
                                    },
                                  },
                                  unit_amount_decimal: {kind: 'decimal_string'},
                                },
                              },
                            },
                          },
                          recurring_price: {
                            kind: 'object',
                            fields: {quantity: {kind: 'decimal_string'}},
                          },
                          scheduled_fee: {
                            kind: 'object',
                            fields: {
                              bill_schedule: {
                                kind: 'object',
                                fields: {
                                  custom: {
                                    kind: 'array',
                                    element: {
                                      kind: 'object',
                                      fields: {
                                        quantity: {kind: 'decimal_string'},
                                        unit_amount_decimal: {
                                          kind: 'decimal_string',
                                        },
                                      },
                                    },
                                  },
                                },
                              },
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    }) as any;
  }
  /**
   * Creates a contract in `draft` status.
   * A contract records what you agreed to sell a customer: which prices they pay, how much, and for how long. You
   * describe the agreement with `terms`, and each term is one part of the deal. For example, a contract can have three
   * terms: a `recurring_price` term that bills 50 seats of a monthly price for one year, a `scheduled_fee` term that
   * bills a one-time setup fee, and a `pricing_override` term of type `multiply` that gives the customer 20% off for
   * the first three months.
   * A draft contract doesn't bill the customer. You can review it, change it, or delete it. When it's ready, activate
   * it to start billing.
   * @throws Stripe.AlreadyExistsError
   */
  create(
    params: V2.Billing.ContractCreateParams,
    options?: RequestOptions
  ): Promise<Response<Contract>> {
    return this._makeRequest('POST', '/v2/billing/contracts', params, options, {
      requestSchema: {
        kind: 'object',
        fields: {
          terms: {
            kind: 'array',
            element: {
              kind: 'object',
              fields: {
                pricing_override: {
                  kind: 'object',
                  fields: {
                    multiply: {
                      kind: 'object',
                      fields: {factor: {kind: 'decimal_string'}},
                    },
                    overwrite: {
                      kind: 'object',
                      fields: {
                        tiers: {
                          kind: 'array',
                          element: {
                            kind: 'object',
                            fields: {
                              flat_amount_decimal: {kind: 'decimal_string'},
                              unit_amount_decimal: {kind: 'decimal_string'},
                              up_to: {kind: 'int64_string'},
                            },
                          },
                        },
                        unit_amount_decimal: {kind: 'decimal_string'},
                      },
                    },
                  },
                },
                recurring_price: {
                  kind: 'object',
                  fields: {quantity: {kind: 'decimal_string'}},
                },
                scheduled_fee: {
                  kind: 'object',
                  fields: {
                    bill_schedule: {
                      kind: 'object',
                      fields: {
                        custom: {
                          kind: 'array',
                          element: {
                            kind: 'object',
                            fields: {
                              quantity: {kind: 'decimal_string'},
                              unit_amount_decimal: {kind: 'decimal_string'},
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
      responseSchema: {
        kind: 'object',
        fields: {
          terms: {
            kind: 'object',
            fields: {
              data: {
                kind: 'array',
                element: {
                  kind: 'object',
                  fields: {
                    pricing_override: {
                      kind: 'object',
                      fields: {
                        multiply: {
                          kind: 'object',
                          fields: {factor: {kind: 'decimal_string'}},
                        },
                        overwrite: {
                          kind: 'object',
                          fields: {
                            tiers: {
                              kind: 'array',
                              element: {
                                kind: 'object',
                                fields: {
                                  flat_amount_decimal: {kind: 'decimal_string'},
                                  unit_amount_decimal: {kind: 'decimal_string'},
                                  up_to: {kind: 'int64_string'},
                                },
                              },
                            },
                            unit_amount_decimal: {kind: 'decimal_string'},
                          },
                        },
                      },
                    },
                    recurring_price: {
                      kind: 'object',
                      fields: {quantity: {kind: 'decimal_string'}},
                    },
                    scheduled_fee: {
                      kind: 'object',
                      fields: {
                        bill_schedule: {
                          kind: 'object',
                          fields: {
                            custom: {
                              kind: 'array',
                              element: {
                                kind: 'object',
                                fields: {
                                  quantity: {kind: 'decimal_string'},
                                  unit_amount_decimal: {kind: 'decimal_string'},
                                },
                              },
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    }) as any;
  }
  /**
   * Permanently deletes a contract. You can delete a contract only when its status is `draft`. You can't undo this.
   * To stop billing an `active` contract, cancel it instead.
   * @throws Stripe.RateLimitError
   * @throws Stripe.CannotProceedError
   */
  del(
    id: string,
    params?: V2.Billing.ContractDeleteParams,
    options?: RequestOptions
  ): Promise<Response<DeletedObject>> {
    return this._makeRequest(
      'DELETE',
      `/v2/billing/contracts/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Retrieves a contract by its ID.
   * By default, the response doesn't contain the contract's terms. To get them, pass `terms` in the `include`
   * parameter.
   */
  retrieve(
    id: string,
    params?: V2.Billing.ContractRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<Contract>> {
    return this._makeRequest(
      'GET',
      `/v2/billing/contracts/${encodeURIComponent(id)}`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            terms: {
              kind: 'object',
              fields: {
                data: {
                  kind: 'array',
                  element: {
                    kind: 'object',
                    fields: {
                      pricing_override: {
                        kind: 'object',
                        fields: {
                          multiply: {
                            kind: 'object',
                            fields: {factor: {kind: 'decimal_string'}},
                          },
                          overwrite: {
                            kind: 'object',
                            fields: {
                              tiers: {
                                kind: 'array',
                                element: {
                                  kind: 'object',
                                  fields: {
                                    flat_amount_decimal: {
                                      kind: 'decimal_string',
                                    },
                                    unit_amount_decimal: {
                                      kind: 'decimal_string',
                                    },
                                    up_to: {kind: 'int64_string'},
                                  },
                                },
                              },
                              unit_amount_decimal: {kind: 'decimal_string'},
                            },
                          },
                        },
                      },
                      recurring_price: {
                        kind: 'object',
                        fields: {quantity: {kind: 'decimal_string'}},
                      },
                      scheduled_fee: {
                        kind: 'object',
                        fields: {
                          bill_schedule: {
                            kind: 'object',
                            fields: {
                              custom: {
                                kind: 'array',
                                element: {
                                  kind: 'object',
                                  fields: {
                                    quantity: {kind: 'decimal_string'},
                                    unit_amount_decimal: {
                                      kind: 'decimal_string',
                                    },
                                  },
                                },
                              },
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      }
    ) as any;
  }
  /**
   * Updates a `draft` or `active` contract.
   * You can change the contract's details (such as `metadata` or `billing_settings`) and change its terms with
   * `actions`. For example, you can add a recurring price term, change a seat quantity, or end a pricing override term
   * early. Stripe applies all actions in one request together: if one action fails, Stripe applies none of them.
   * Updating a term is more limited than adding one. You can change some attributes of a term but not others. For
   * example, you can change the `quantity` of a `recurring_price` term, but not its `price`. For details, see
   * `update_term`.
   * Stripe prorates changes to an `active` contract. You can't update a contract that is `ended` or `canceled`.
   * @throws Stripe.RateLimitError
   * @throws Stripe.AlreadyExistsError
   * @throws Stripe.CannotProceedError
   */
  update(
    id: string,
    params?: V2.Billing.ContractUpdateParams,
    options?: RequestOptions
  ): Promise<Response<Contract>> {
    return this._makeRequest(
      'POST',
      `/v2/billing/contracts/${encodeURIComponent(id)}`,
      params,
      options,
      {
        requestSchema: {
          kind: 'object',
          fields: {
            actions: {
              kind: 'array',
              element: {
                kind: 'object',
                fields: {
                  add_term: {
                    kind: 'object',
                    fields: {
                      pricing_override: {
                        kind: 'object',
                        fields: {
                          multiply: {
                            kind: 'object',
                            fields: {factor: {kind: 'decimal_string'}},
                          },
                          overwrite: {
                            kind: 'object',
                            fields: {
                              tiers: {
                                kind: 'array',
                                element: {
                                  kind: 'object',
                                  fields: {
                                    flat_amount_decimal: {
                                      kind: 'decimal_string',
                                    },
                                    unit_amount_decimal: {
                                      kind: 'decimal_string',
                                    },
                                    up_to: {kind: 'int64_string'},
                                  },
                                },
                              },
                              unit_amount_decimal: {kind: 'decimal_string'},
                            },
                          },
                        },
                      },
                      recurring_price: {
                        kind: 'object',
                        fields: {quantity: {kind: 'decimal_string'}},
                      },
                      scheduled_fee: {
                        kind: 'object',
                        fields: {
                          bill_schedule: {
                            kind: 'object',
                            fields: {
                              custom: {
                                kind: 'array',
                                element: {
                                  kind: 'object',
                                  fields: {
                                    quantity: {kind: 'decimal_string'},
                                    unit_amount_decimal: {
                                      kind: 'decimal_string',
                                    },
                                  },
                                },
                              },
                            },
                          },
                        },
                      },
                    },
                  },
                  update_term: {
                    kind: 'object',
                    fields: {
                      recurring_price: {
                        kind: 'object',
                        fields: {quantity: {kind: 'decimal_string'}},
                      },
                      scheduled_fee: {
                        kind: 'object',
                        fields: {
                          bill_schedule: {
                            kind: 'object',
                            fields: {
                              custom: {
                                kind: 'array',
                                element: {
                                  kind: 'object',
                                  fields: {
                                    quantity: {kind: 'decimal_string'},
                                    unit_amount_decimal: {
                                      kind: 'decimal_string',
                                    },
                                  },
                                },
                              },
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        responseSchema: {
          kind: 'object',
          fields: {
            terms: {
              kind: 'object',
              fields: {
                data: {
                  kind: 'array',
                  element: {
                    kind: 'object',
                    fields: {
                      pricing_override: {
                        kind: 'object',
                        fields: {
                          multiply: {
                            kind: 'object',
                            fields: {factor: {kind: 'decimal_string'}},
                          },
                          overwrite: {
                            kind: 'object',
                            fields: {
                              tiers: {
                                kind: 'array',
                                element: {
                                  kind: 'object',
                                  fields: {
                                    flat_amount_decimal: {
                                      kind: 'decimal_string',
                                    },
                                    unit_amount_decimal: {
                                      kind: 'decimal_string',
                                    },
                                    up_to: {kind: 'int64_string'},
                                  },
                                },
                              },
                              unit_amount_decimal: {kind: 'decimal_string'},
                            },
                          },
                        },
                      },
                      recurring_price: {
                        kind: 'object',
                        fields: {quantity: {kind: 'decimal_string'}},
                      },
                      scheduled_fee: {
                        kind: 'object',
                        fields: {
                          bill_schedule: {
                            kind: 'object',
                            fields: {
                              custom: {
                                kind: 'array',
                                element: {
                                  kind: 'object',
                                  fields: {
                                    quantity: {kind: 'decimal_string'},
                                    unit_amount_decimal: {
                                      kind: 'decimal_string',
                                    },
                                  },
                                },
                              },
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      }
    ) as any;
  }
  /**
   * Activates a `draft` contract so that it starts billing the customer.
   * After activation, the contract status changes to `active` and Stripe creates invoices on the schedule that the
   * contract's terms define. You can only activate a contract in `draft` status, and the contract must have at least
   * one `recurring_price` or `scheduled_fee` term.
   * @throws Stripe.RateLimitError
   * @throws Stripe.CannotProceedError
   */
  activate(
    id: string,
    params?: V2.Billing.ContractActivateParams,
    options?: RequestOptions
  ): Promise<Response<Contract>> {
    return this._makeRequest(
      'POST',
      `/v2/billing/contracts/${encodeURIComponent(id)}/activate`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            terms: {
              kind: 'object',
              fields: {
                data: {
                  kind: 'array',
                  element: {
                    kind: 'object',
                    fields: {
                      pricing_override: {
                        kind: 'object',
                        fields: {
                          multiply: {
                            kind: 'object',
                            fields: {factor: {kind: 'decimal_string'}},
                          },
                          overwrite: {
                            kind: 'object',
                            fields: {
                              tiers: {
                                kind: 'array',
                                element: {
                                  kind: 'object',
                                  fields: {
                                    flat_amount_decimal: {
                                      kind: 'decimal_string',
                                    },
                                    unit_amount_decimal: {
                                      kind: 'decimal_string',
                                    },
                                    up_to: {kind: 'int64_string'},
                                  },
                                },
                              },
                              unit_amount_decimal: {kind: 'decimal_string'},
                            },
                          },
                        },
                      },
                      recurring_price: {
                        kind: 'object',
                        fields: {quantity: {kind: 'decimal_string'}},
                      },
                      scheduled_fee: {
                        kind: 'object',
                        fields: {
                          bill_schedule: {
                            kind: 'object',
                            fields: {
                              custom: {
                                kind: 'array',
                                element: {
                                  kind: 'object',
                                  fields: {
                                    quantity: {kind: 'decimal_string'},
                                    unit_amount_decimal: {
                                      kind: 'decimal_string',
                                    },
                                  },
                                },
                              },
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      }
    ) as any;
  }
  /**
   * Cancels an `active` contract. The contract status changes to `canceled`, and the contract stops billing.
   * By default, Stripe prorates partial service periods when the cancellation takes effect. For example, it credits the
   * unused part of a period that the customer already paid for. Use `proration_behavior` to turn off proration for the
   * whole contract or for specific terms.
   * @throws Stripe.RateLimitError
   * @throws Stripe.CannotProceedError
   */
  cancel(
    id: string,
    params?: V2.Billing.ContractCancelParams,
    options?: RequestOptions
  ): Promise<Response<Contract>> {
    return this._makeRequest(
      'POST',
      `/v2/billing/contracts/${encodeURIComponent(id)}/cancel`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            terms: {
              kind: 'object',
              fields: {
                data: {
                  kind: 'array',
                  element: {
                    kind: 'object',
                    fields: {
                      pricing_override: {
                        kind: 'object',
                        fields: {
                          multiply: {
                            kind: 'object',
                            fields: {factor: {kind: 'decimal_string'}},
                          },
                          overwrite: {
                            kind: 'object',
                            fields: {
                              tiers: {
                                kind: 'array',
                                element: {
                                  kind: 'object',
                                  fields: {
                                    flat_amount_decimal: {
                                      kind: 'decimal_string',
                                    },
                                    unit_amount_decimal: {
                                      kind: 'decimal_string',
                                    },
                                    up_to: {kind: 'int64_string'},
                                  },
                                },
                              },
                              unit_amount_decimal: {kind: 'decimal_string'},
                            },
                          },
                        },
                      },
                      recurring_price: {
                        kind: 'object',
                        fields: {quantity: {kind: 'decimal_string'}},
                      },
                      scheduled_fee: {
                        kind: 'object',
                        fields: {
                          bill_schedule: {
                            kind: 'object',
                            fields: {
                              custom: {
                                kind: 'array',
                                element: {
                                  kind: 'object',
                                  fields: {
                                    quantity: {kind: 'decimal_string'},
                                    unit_amount_decimal: {
                                      kind: 'decimal_string',
                                    },
                                  },
                                },
                              },
                            },
                          },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      }
    ) as any;
  }
}
export interface Contract {
  /**
   * Unique identifier for the contract, for example `cntrct_123`.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value of the object field.
   */
  object: 'v2.billing.contract';

  /**
   * The reference time that sets the billing times of the contract's recurring prices. For example, a monthly price with
   * an anchor on the 15th bills on the 15th of each month. If this is empty, each recurring price term anchors to its
   * own start time.
   */
  billing_cycle_anchor?: Contract.BillingCycleAnchor;

  /**
   * How Stripe creates and collects the contract's invoices, such as the payment method and the tax settings.
   */
  billing_settings?: Contract.BillingSettings;

  /**
   * Details around the contract's cancellation, if applicable.
   */
  cancellation: Contract.Cancellation;

  /**
   * Whether the customer is up to date with payments for the contract's invoices.
   */
  collection_status: Contract.CollectionStatus;

  /**
   * The times at which `collection_status` last changed to each value.
   */
  collection_status_transitions: Contract.CollectionStatusTransitions;

  /**
   * Your own reference number for the contract, for example `C-2026-0001`. It's unique among your `draft` and `active`
   * contracts.
   */
  contract_number: string;

  /**
   * Time at which the contract was created.
   */
  created: string;

  /**
   * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase, for example
   * `usd`. All prices and amounts on the contract use this currency.
   */
  currency: string;

  /**
   * The ID of the contract's customer, for example `cus_123`.
   */
  customer: string;

  /**
   * Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
   */
  livemode: boolean;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/docs/api/metadata) that you can attach to an object.
   */
  metadata?: Metadata;

  /**
   * The lifecycle status of the contract: `draft`, `active`, `ended`, or `canceled`. Stripe bills the customer only
   * while the contract is `active`.
   */
  status: Contract.Status;

  /**
   * The times at which the contract changed status, for example when it was activated.
   */
  status_transitions?: Contract.StatusTransitions;

  /**
   * The terms of the contract. Each term is one part of the agreement, such as a recurring price or a pricing override.
   * Present only when you include `terms` in the `include` parameter. If the contract has more terms than the response
   * contains, use the List contract terms endpoint to get all terms.
   */
  terms?: ApiList<ContractTerm>;

  /**
   * The test clock this contract's customer is attached to, if any.
   */
  test_clock?: string;
}
export namespace Contract {
  export interface BillingCycleAnchor {
    /**
     * The anchor time. Recurring prices bill at this time of day, on the same day of each interval. For example, a monthly
     * price with an anchor on the 15th bills on the 15th of each month.
     */
    timestamp: string;
  }

  export interface BillingSettings {
    /**
     * How Stripe collects payment. With `charge_automatically`, Stripe charges the customer's payment method. With
     * `send_invoice`, Stripe emails the invoice and the customer pays it by the due date.
     */
    collection_method: BillingSettings.CollectionMethod;

    /**
     * The ID of the payment method that Stripe charges for the contract's invoices, for example `pm_123`. This is the
     * contract's own payment method, or the customer's default payment method if the contract doesn't set one. Empty if
     * neither is set.
     */
    default_payment_method?: string;

    /**
     * How long the customer has to pay an invoice before it's past due. For example, `{interval: "day", interval_count:
     * 30}` gives the customer 30 days. Applies when `collection_method` is `send_invoice`.
     */
    invoice_time_until_due?: BillingSettings.InvoiceTimeUntilDue;

    /**
     * The ID of the payment method configuration that controls which payment methods the customer can use to pay
     * invoices, for example `pmc_123`. This is the contract's own configuration, or the one that the contract inherits
     * from the customer or your account.
     */
    payment_method_configuration?: string;

    /**
     * How Stripe calculates tax on the contract's invoices.
     */
    tax?: BillingSettings.Tax;
  }

  export interface Cancellation {
    /**
     * Cancellation comment supplied by the user.
     */
    comment?: string;

    /**
     * When cancellation takes effect.
     */
    effective_at?: Cancellation.EffectiveAt;

    /**
     * Feedback supplied by the user.
     */
    feedback?: Cancellation.Feedback;

    /**
     * Why the contract was canceled or scheduled for cancellation.
     */
    reason?: Cancellation.Reason;

    /**
     * When cancellation was requested.
     */
    requested_at?: Cancellation.RequestedAt;
  }

  export type CollectionStatus =
    | 'blocked'
    | 'current'
    | 'past_due'
    | 'unpaid'
    | OtherString;

  export interface CollectionStatusTransitions {
    /**
     * Time at which `collection_status` last changed to `blocked`, meaning that Stripe couldn't finalize an invoice, so
     * payment collection required a manual action.
     */
    blocked_at?: string;

    /**
     * Time at which `collection_status` last changed to `current`, meaning that the customer paid all invoices that were
     * due.
     */
    current_at?: string;

    /**
     * Time at which `collection_status` last changed to `past_due`, meaning that an invoice remained unpaid after a
     * failed payment attempt or after its due date.
     */
    past_due_at?: string;

    /**
     * Time at which `collection_status` last changed to `unpaid`, meaning that all attempts to collect an invoice failed.
     */
    unpaid_at?: string;
  }

  export type Status = 'active' | 'canceled' | 'draft' | 'ended' | OtherString;

  export interface StatusTransitions {
    /**
     * Time at which the contract was activated and started billing. Empty while the contract is a `draft`.
     */
    activated_at?: string;

    /**
     * Time at which the contract was canceled. Empty if the contract isn't canceled.
     */
    canceled_at?: string;

    /**
     * Time at which the contract ended because nothing was left to bill. Empty if the contract hasn't ended.
     */
    ended_at?: string;
  }

  export namespace BillingSettings {
    export type CollectionMethod = 'charge_automatically' | 'send_invoice';

    export interface InvoiceTimeUntilDue {
      /**
       * The unit of time: `day`, `week`, `month`, or `year`.
       */
      interval: InvoiceTimeUntilDue.Interval;

      /**
       * The number of units. For example, `30` with an `interval` of `day` is 30 days.
       */
      interval_count: number;
    }

    export interface Tax {
      /**
       * How Stripe calculates tax. With `automatic`, Stripe Tax calculates tax automatically based on the customer's
       * information.
       */
      type: Tax.Type;
    }

    export namespace InvoiceTimeUntilDue {
      export type Interval = 'day' | 'month' | 'week' | 'year';
    }

    export namespace Tax {
      export type Type = 'automatic' | 'off';
    }
  }

  export namespace Cancellation {
    export interface EffectiveAt {
      /**
       * The effective timestamp.
       */
      timestamp: string;
    }

    export type Feedback =
      | 'customer_service'
      | 'low_quality'
      | 'missing_features'
      | 'other'
      | 'switched_service'
      | 'too_complex'
      | 'too_expensive'
      | 'unused'
      | OtherString;

    export type Reason =
      | 'canceled_by_retention_policy'
      | 'cancellation_requested'
      | OtherString;

    export interface RequestedAt {
      /**
       * The requested timestamp.
       */
      timestamp: string;
    }
  }
}
export namespace V2 {
  export namespace Billing {
    export interface ContractCreateParams {
      /**
       * Your own reference number for the contract, for example `C-2026-0001`. It must be unique among your `draft` and
       * `active` contracts. When a contract ends or is canceled, you can use its number again. Maximum length of 200
       * characters.
       */
      contract_number: string;

      /**
       * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase, for example
       * `usd`. All prices on the contract must support this currency. You can't change it later.
       */
      currency: string;

      /**
       * The contract's customer ID, for example `cus_123`.
       */
      customer: string;

      /**
       * The reference time that sets the billing times of the contract's recurring prices. For example, use `{type:
       * "config", config: {day_of_month: 1}}` to bill on the first day of each month. If you omit it, each recurring price
       * term bills from its own start time. The anchor applies to all `recurring_price` terms of the contract.
       */
      billing_cycle_anchor?: ContractCreateParams.BillingCycleAnchor;

      /**
       * Customize how Stripe calculates and collects the contract's invoices. All settings are optional. If you omit
       * `collection_method`, Stripe charges the customer's payment method automatically (`charge_automatically`). Settings
       * that you omit fall back to the defaults of the customer and your account, where they apply. If you omit `tax`,
       * Stripe doesn't calculate tax (`off`).
       */
      billing_settings?: ContractCreateParams.BillingSettings;

      /**
       * Extra data to add to the response. The response doesn't contain the contract's terms or billing settings unless you
       * include them. For example, pass `include: ["terms"]` to get the terms.
       */
      include?: Array<ContractCreateParams.Include>;

      /**
       * Set of [key-value pairs](https://docs.stripe.com/docs/api/metadata) that you can attach to an object.
       */
      metadata?: MetadataParam;

      /**
       * The terms of the agreement. Each term is one part of the deal. For example, to bill 50 seats at a monthly price for
       * one year with 20% off the first three months, send two terms: a `recurring_price` term with a `quantity` of `"50"`
       * that ends one year after it starts, and a `pricing_override` term of type `multiply` with a `factor` of `"0.8"`
       * that ends three months after it starts. You can add, change, and remove terms later with the Update contract
       * endpoint.
       */
      terms?: Array<ContractCreateParams.Term>;
    }

    export namespace ContractCreateParams {
      export interface BillingCycleAnchor {
        /**
         * Calendar values for the anchor, for example `{day_of_month: 1}` to bill on the first day of each month. Required
         * when `type` is `config`.
         */
        config?: BillingCycleAnchor.Config;

        /**
         * The exact anchor time. It must be within one billing interval of the contract's start. Required when `type` is
         * `timestamp`.
         */
        timestamp?: string;

        /**
         * How you set the anchor: `timestamp` for an exact time, or `config` for calendar values.
         */
        type: BillingCycleAnchor.Type;
      }

      export interface BillingSettings {
        /**
         * How Stripe collects payment. With `charge_automatically`, Stripe charges the customer's payment method, so the
         * contract or the customer must have a default payment method. With `send_invoice`, Stripe emails the invoice and the
         * customer pays it by the due date. Defaults to `charge_automatically`.
         */
        collection_method?: BillingSettings.CollectionMethod;

        /**
         * The ID of the payment method to charge for the contract's invoices, for example `pm_123`. It must belong to the
         * contract's customer. If you omit it, Stripe uses the customer's default payment method.
         */
        default_payment_method?: string;

        /**
         * How long the customer has to pay an invoice before it's past due. For example, `{interval: "day", interval_count:
         * 30}` gives the customer 30 days. You can set this only when `collection_method` is `send_invoice`.
         */
        invoice_time_until_due?: BillingSettings.InvoiceTimeUntilDue;

        /**
         * The ID of a payment method configuration, for example `pmc_123`. It controls which payment methods the customer can
         * use to pay invoices.
         */
        payment_method_configuration?: string;

        /**
         * How Stripe calculates tax on the contract's invoices. For example, use `{type: "automatic"}` to let Stripe Tax
         * calculate tax. Defaults to `off` when omitted.
         */
        tax?: BillingSettings.Tax;
      }

      export type Include = 'billing_settings' | 'terms' | OtherString;

      export interface Term {
        /**
         * Your own unique name for the term, for example `platform_fee`. It must be unique among all terms on the contract.
         * You can use it instead of the term ID to refer to the term in later requests, such as in an `update_term` action or
         * in pricing override `criteria`. You can't change it after you create the term.
         */
        lookup_key?: string;

        /**
         * Set of [key-value pairs](https://docs.stripe.com/docs/api/metadata) that you can attach to an object.
         */
        metadata?: MetadataParam;

        /**
         * Details of the pricing override. Required when `type` is `pricing_override`.
         */
        pricing_override?: Term.PricingOverride;

        /**
         * Details of the recurring price. Required when `type` is `recurring_price`.
         */
        recurring_price?: Term.RecurringPrice;

        /**
         * Details of the scheduled fee. Required when `type` is `scheduled_fee`.
         */
        scheduled_fee?: Term.ScheduledFee;

        /**
         * Required when `type` is `time_commitment`.
         */
        time_commitment?: Term.TimeCommitment;

        /**
         * The kind of term. You must also send the attribute with the same name. For example, if `type` is `scheduled_fee`,
         * send `scheduled_fee`. You can't change it after you create the term.
         */
        type: Term.Type;
      }

      export namespace BillingCycleAnchor {
        export interface Config {
          /**
           * The day of the month to bill on, from 1 to 31. In months with fewer days, Stripe bills on the last day of the
           * month. For example, `31` bills on February 28 in a non-leap year.
           */
          day_of_month: number;

          /**
           * The hour of the day to bill at, from 0 to 23, in UTC.
           */
          hour?: number;

          /**
           * The minute of the hour to bill at, from 0 to 59.
           */
          minute?: number;

          /**
           * The month of the year to bill on, from 1 (January) to 12 (December). Use this for yearly prices.
           */
          month_of_year?: number;

          /**
           * The second of the minute to bill at, from 0 to 59.
           */
          second?: number;
        }

        export type Type = 'config' | 'timestamp';
      }

      export namespace BillingSettings {
        export type CollectionMethod = 'charge_automatically' | 'send_invoice';

        export interface InvoiceTimeUntilDue {
          /**
           * The unit of time: `day`, `week`, `month`, or `year`.
           */
          interval: InvoiceTimeUntilDue.Interval;

          /**
           * The number of units. For example, `30` with an `interval` of `day` is 30 days.
           */
          interval_count: number;
        }

        export interface Tax {
          /**
           * How Stripe calculates tax. Use `automatic` to let Stripe Tax calculate tax based on the customer's information.
           */
          type: Tax.Type;
        }

        export namespace InvoiceTimeUntilDue {
          export type Interval = 'day' | 'month' | 'week' | 'year';
        }

        export namespace Tax {
          export type Type = 'automatic' | 'off';
        }
      }

      export namespace Term {
        export interface PricingOverride {
          /**
           * Rules that choose which terms the override applies to. For example, `[{type: "include", terms: [{type:
           * "lookup_key", lookup_key: "seats"}]}]` applies the override to the term with the lookup key `seats` only. If you
           * omit it, the override applies to all `recurring_price` and `scheduled_fee` terms on the contract. You can't change
           * it after you create the term.
           */
          criteria?: Array<PricingOverride.Criterion>;

          /**
           * When the override stops changing prices. For example, to give a discount for the first three months, set a
           * timestamp three months after `starts_at`. If you omit it, the override is open-ended.
           */
          ends_at?: PricingOverride.EndsAt;

          /**
           * How much to multiply the price by. Required when `type` is `multiply`. You can't change it after you create the
           * term.
           */
          multiply?: PricingOverride.Multiply;

          /**
           * The new price. Required when `type` is `overwrite`. You can't change it after you create the term.
           */
          overwrite?: PricingOverride.Overwrite;

          /**
           * Decides which override wins when more than one override applies to the same term at the same time. Lower numbers
           * win, so `1` wins over `50`. Must be from 0 to 100. If you omit it, Stripe treats the override as having the lowest
           * priority: it loses to any override that has a priority. Overrides don't combine: only the winning override changes
           * the price. You can't change it after you create the term.
           */
          priority?: number;

          /**
           * When the override starts to change prices. Use `now` or `timestamp`.
           */
          starts_at: PricingOverride.StartsAt;

          /**
           * How the override changes the price: `multiply` or `overwrite`. You must also send the attribute with the same name.
           * You can't change it after you create the term.
           */
          type: PricingOverride.Type;
        }

        export interface RecurringPrice {
          /**
           * When the term ends. If you omit it, the term is open-ended and continues until you manually end it or cancel the
           * contract.
           */
          ends_at?: RecurringPrice.EndsAt;

          /**
           * The ID of a recurring price, for example `price_123`. The price sets the amount and the billing interval, such as
           * $20 per seat each month. The price must support the contract's currency. You can't change the price after you
           * create the term. To bill a different price, add a new term and end this one.
           */
          price: string;

          /**
           * The number of units, for example `"50"` for 50 seats. Defaults to `"1"`.
           */
          quantity?: Decimal;

          /**
           * When the term starts. Use `now` to start at the current time, or `timestamp` to start at a specific time.
           */
          starts_at: RecurringPrice.StartsAt;
        }

        export interface ScheduledFee {
          /**
           * The payments of the fee, with the amount and bill time of each.
           */
          bill_schedule: ScheduledFee.BillSchedule;

          /**
           * The ID of the product to bill, for example `prod_123`. You can't change the product after you create the term.
           */
          product: string;

          /**
           * The period that the fee pays for, for example the year of onboarding support that a setup fee covers. Stripe shows
           * this period on the invoice and uses it for revenue recognition.
           */
          service_period?: ScheduledFee.ServicePeriod;
        }

        export interface TimeCommitment {
          /**
           * When the commitment ends. Omission means no end.
           */
          ends_at?: TimeCommitment.EndsAt;

          /**
           * Required when `type` is `notice_period`.
           */
          notice_period?: TimeCommitment.NoticePeriod;

          /**
           * Required when `type` is `recurring_interval`.
           */
          recurring_interval?: TimeCommitment.RecurringInterval;

          /**
           * When the commitment starts.
           */
          starts_at: TimeCommitment.StartsAt;

          /**
           * The type of cancellation restriction to impose.
           */
          type: TimeCommitment.Type;
        }

        export type Type =
          | 'pricing_override'
          | 'recurring_price'
          | 'scheduled_fee'
          | 'time_commitment'
          | OtherString;

        export namespace PricingOverride {
          export interface Criterion {
            /**
             * The terms that the rule names, by ID or `lookup_key`. For example, `[{type: "lookup_key", lookup_key: "seats"}]`.
             * Each entry must name a `recurring_price` or `scheduled_fee` term. A pricing override can't apply to another pricing
             * override. If you omit it, the rule selects all `recurring_price` and `scheduled_fee` terms.
             */
            terms?: Array<Criterion.Term>;

            /**
             * Whether the rule selects terms (`include`) or removes them from the selection (`exclude`).
             */
            type: Criterion.Type;
          }

          export interface EndsAt {
            /**
             * The end time. The term stops immediately before this time. Required when `type` is `timestamp`.
             */
            timestamp?: string;

            /**
             * How to set the end time. Use `timestamp` to end at a specific time, `now` to end at the current time, or `never`
             * for no end date.
             */
            type: EndsAt.Type;
          }

          export interface Multiply {
            /**
             * The number to multiply the original price by, as a decimal string. For example, `"0.85"` gives 15% off, `"1.1"`
             * adds 10%, and `"0"` makes the item free. Must not be negative.
             */
            factor: Decimal;
          }

          export interface Overwrite {
            /**
             * How the new price calculates the amount. With `per_unit`, each unit costs `unit_amount_decimal`. With `tiered`, the
             * price depends on the quantity, as set in `tiers`.
             */
            billing_scheme?: Overwrite.BillingScheme;

            /**
             * The price tiers, from the lowest quantity to the highest. Leave out `up_to` on the last tier.
             */
            tiers?: Array<Overwrite.Tier>;

            /**
             * How Stripe uses `tiers`: `graduated` or `volume`. Required when `billing_scheme` is `tiered`. For more information,
             * see [tiered pricing](https://docs.stripe.com/docs/subscriptions/pricing-models/tiered-pricing).
             */
            tiers_mode?: Overwrite.TiersMode;

            /**
             * The new price of one unit in the smallest currency unit, as a decimal string. For example, `"1500"` in `usd` is
             * $15.00 per unit. Must not be negative.
             */
            unit_amount_decimal?: Decimal;
          }

          export interface StartsAt {
            /**
             * The start time. Required when `type` is `timestamp`.
             */
            timestamp?: string;

            /**
             * How to set the start time. Use `now` to start at the current time, or `timestamp` to start at a specific time.
             */
            type: StartsAt.Type;
          }

          export type Type = 'multiply' | 'overwrite' | OtherString;

          export namespace Criterion {
            export interface Term {
              /**
               * The ID of the term, for example `ctrm_123`. Required when `type` is `id`.
               */
              id?: string;

              /**
               * The `lookup_key` of the term, for example `seats`. Required when `type` is `lookup_key`.
               */
              lookup_key?: string;

              /**
               * How you identify the term: `id` or `lookup_key`.
               */
              type: Term.Type;
            }

            export type Type = 'exclude' | 'include' | OtherString;

            export namespace Term {
              export type Type = 'id' | 'lookup_key';
            }
          }

          export namespace EndsAt {
            export type Type = 'never' | 'now' | 'timestamp' | OtherString;
          }

          export namespace Overwrite {
            export type BillingScheme = 'per_unit' | 'tiered';

            export interface Tier {
              /**
               * A fixed amount for the tier in the smallest currency unit, as a decimal string. With `graduated`, Stripe adds the
               * flat amount of each tier that the quantity reaches. With `volume`, Stripe adds only the flat amount of the selected
               * tier. Must not be negative.
               */
              flat_amount_decimal?: Decimal;

              /**
               * The price of each unit in this tier in the smallest currency unit, as a decimal string. Must not be negative.
               */
              unit_amount_decimal?: Decimal;

              /**
               * The largest quantity in this tier, as a positive whole number. The tier includes this quantity. Leave it out on the
               * last tier, which has no upper limit.
               */
              up_to?: bigint;
            }

            export type TiersMode = 'graduated' | 'volume';
          }

          export namespace StartsAt {
            export type Type = 'now' | 'timestamp' | OtherString;
          }
        }

        export namespace RecurringPrice {
          export interface EndsAt {
            /**
             * The end time. The term stops immediately before this time. Required when `type` is `timestamp`.
             */
            timestamp?: string;

            /**
             * How to set the end time. Use `timestamp` to end at a specific time, `now` to end at the current time, or `never`
             * for no end date.
             */
            type: EndsAt.Type;
          }

          export interface StartsAt {
            /**
             * The start time. Required when `type` is `timestamp`.
             */
            timestamp?: string;

            /**
             * How to set the start time. Use `now` to start at the current time, or `timestamp` to start at a specific time.
             */
            type: StartsAt.Type;
          }

          export namespace EndsAt {
            export type Type = 'never' | 'now' | 'timestamp' | OtherString;
          }

          export namespace StartsAt {
            export type Type = 'now' | 'timestamp' | OtherString;
          }
        }

        export namespace ScheduledFee {
          export interface BillSchedule {
            /**
             * The payments, from 1 to 10. Each payment has an amount and a bill time.
             */
            custom?: Array<BillSchedule.Custom>;

            /**
             * The kind of schedule. Use `custom` and list each payment in `custom`.
             */
            type: BillSchedule.Type;
          }

          export interface ServicePeriod {
            /**
             * The exclusive end of the service period. Must be after `starts_at`.
             */
            ends_at: ServicePeriod.EndsAt;

            /**
             * The inclusive start of the service period.
             */
            starts_at: ServicePeriod.StartsAt;
          }

          export namespace BillSchedule {
            export interface Custom {
              /**
               * When Stripe bills this payment. Use type `now` to bill at the current time, or provide a specific timestamp.
               * Stripe sets the time once per request, so a retry with the same idempotency key keeps the same time.
               */
              bill_at: Custom.BillAt;

              /**
               * The number of units, as a decimal string. Must be greater than zero. Defaults to `"1"`.
               */
              quantity?: Decimal;

              /**
               * The price of one unit in the smallest currency unit, as a decimal string. For example, `"250000"` in `usd` is
               * $2,500.00. Must be greater than zero.
               */
              unit_amount_decimal: Decimal;
            }

            export type Type = 'custom' | OtherString;

            export namespace Custom {
              export interface BillAt {
                /**
                 * The timestamp at which the entry should be billed. Required if `type` is `timestamp`.
                 */
                timestamp?: string;

                /**
                 * How to set the bill time. Use `now` to bill at the current time, or `timestamp` to bill at a specific time.
                 */
                type: BillAt.Type;
              }

              export namespace BillAt {
                export type Type = 'now' | 'timestamp' | OtherString;
              }
            }
          }

          export namespace ServicePeriod {
            export interface EndsAt {
              /**
               * The start time. Required when `type` is `timestamp`.
               */
              timestamp?: string;

              /**
               * How to set the start time. Use `now` to start at the current time, or `timestamp` to start at a specific time.
               */
              type: EndsAt.Type;
            }

            export interface StartsAt {
              /**
               * The start time. Required when `type` is `timestamp`.
               */
              timestamp?: string;

              /**
               * How to set the start time. Use `now` to start at the current time, or `timestamp` to start at a specific time.
               */
              type: StartsAt.Type;
            }

            export namespace EndsAt {
              export type Type = 'now' | 'timestamp' | OtherString;
            }

            export namespace StartsAt {
              export type Type = 'now' | 'timestamp' | OtherString;
            }
          }
        }

        export namespace TimeCommitment {
          export interface EndsAt {
            /**
             * The end timestamp. Required only when `type` is `timestamp`.
             */
            timestamp?: string;

            /**
             * The type of `ends_at`.
             */
            type: EndsAt.Type;
          }

          export interface NoticePeriod {
            /**
             * The interval type of notice period commitment.
             */
            interval: NoticePeriod.Interval;

            /**
             * The number of intervals in the notice period. Defaults to 1 when omitted.
             */
            interval_count?: number;
          }

          export interface RecurringInterval {
            /**
             * The interval type of recurring interval commitment.
             */
            interval: RecurringInterval.Interval;

            /**
             * The number of intervals in the recurring interval. Defaults to 1 when omitted.
             */
            interval_count?: number;
          }

          export interface StartsAt {
            /**
             * The start timestamp. Required only when `type` is `timestamp`.
             */
            timestamp?: string;

            /**
             * The type of `starts_at`.
             */
            type: StartsAt.Type;
          }

          export type Type =
            | 'billing_period'
            | 'full_term'
            | 'notice_period'
            | 'recurring_interval'
            | OtherString;

          export namespace EndsAt {
            export type Type = 'never' | 'timestamp' | OtherString;
          }

          export namespace NoticePeriod {
            export type Interval = 'day' | 'month' | 'week' | 'year';
          }

          export namespace RecurringInterval {
            export type Interval = 'day' | 'month' | 'week' | 'year';
          }

          export namespace StartsAt {
            export type Type = 'activation' | 'now' | 'timestamp' | OtherString;
          }
        }
      }
    }
  }
}
export namespace V2 {
  export namespace Billing {
    export interface ContractRetrieveParams {
      /**
       * Extra data to add to the response. The response doesn't contain the contract's terms or billing settings unless you
       * include them. For example, pass `include: ["terms"]` to get the terms.
       */
      include?: Array<ContractRetrieveParams.Include>;
    }

    export namespace ContractRetrieveParams {
      export type Include = 'billing_settings' | 'terms' | OtherString;
    }
  }
}
export namespace V2 {
  export namespace Billing {
    export interface ContractUpdateParams {
      /**
       * Changes to the contract's terms. Stripe applies all actions together: if one action fails, Stripe applies none of
       * them. For example, to add 10 seats and end a pricing override term early in one request, send two `update_term`
       * actions: one that sets the seat term's `recurring_price.quantity` to the new total, and one that sets the pricing
       * override term's `pricing_override.ends_at` to `{type: "now"}`.
       */
      actions?: Array<ContractUpdateParams.Action>;

      /**
       * Changes to how Stripe calculates and collects the contract's invoices. Omitted settings stay unchanged.
       */
      billing_settings?: ContractUpdateParams.BillingSettings;

      /**
       * Update scheduled cancellation. Applies before term actions.
       */
      cancellation?: ContractUpdateParams.Cancellation;

      /**
       * Your own reference number for the contract, for example `C-2026-0001`. You can change it only while the contract is
       * a `draft`. It must be unique among your `draft` and `active` contracts. Maximum length of 200 characters.
       */
      contract_number?: string;

      /**
       * Extra data to add to the response. The response doesn't contain the contract's terms or billing settings unless you
       * include them. For example, pass `include: ["terms"]` to get the terms.
       */
      include?: Array<ContractUpdateParams.Include>;

      /**
       * Set of [key-value pairs](https://docs.stripe.com/docs/api/metadata) that you can attach to an object. To remove a key, set its value to `null`. Omitted keys stay unchanged.
       */
      metadata?: MetadataParam;
    }

    export namespace ContractUpdateParams {
      export interface Action {
        /**
         * A new term to add.
         */
        add_term?: Action.AddTerm;

        /**
         * A term to remove. On a `draft` contract, you can remove any `recurring_price`, `pricing_override`, or
         * `scheduled_fee` term. On an `active` contract, you can remove a `recurring_price` or `pricing_override` term only
         * before it starts, and a `scheduled_fee` term only before its first bill time.
         */
        remove_term?: Action.RemoveTerm;

        /**
         * The kind of change: `add_term`, `update_term`, or `remove_term`. You must also send the attribute with the same
         * name.
         */
        type: Action.Type;

        /**
         * Changes to an existing term.
         */
        update_term?: Action.UpdateTerm;
      }

      export interface BillingSettings {
        /**
         * How Stripe collects payment. With `charge_automatically`, Stripe charges the customer's payment method. With
         * `send_invoice`, Stripe emails the invoice and the customer pays it by the due date.
         */
        collection_method?: BillingSettings.CollectionMethod;

        /**
         * The ID of the payment method to charge for the contract's invoices, for example `pm_123`. To fall back to the
         * customer's default payment method, set this to `null` or an empty string. Omitted values stay unchanged.
         */
        default_payment_method?: string;

        /**
         * How long the customer has to pay an invoice before it's past due. For example, `{interval: "day", interval_count:
         * 30}` gives the customer 30 days. You can set this only when `collection_method` is `send_invoice`.
         */
        invoice_time_until_due?: BillingSettings.InvoiceTimeUntilDue;

        /**
         * The ID of a payment method configuration, for example `pmc_123`. It controls which payment methods the customer can
         * use to pay invoices. To fall back to the customer's setting or your account's default, set this to `null` or an
         * empty string.
         */
        payment_method_configuration?: string;

        /**
         * How Stripe calculates tax on the contract's invoices. For example, use `{type: "automatic"}` to let Stripe Tax
         * calculate tax.
         */
        tax?: BillingSettings.Tax;
      }

      export interface Cancellation {
        /**
         * Set `type` to `none` to remove a pending cancellation. Omission leaves it unchanged.
         */
        effective_at?: Cancellation.EffectiveAt;
      }

      export type Include = 'billing_settings' | 'terms' | OtherString;

      export namespace Action {
        export interface AddTerm {
          /**
           * Your own unique name for the term, for example `platform_fee`. It must be unique among all terms on the contract.
           * You can use it instead of the term ID to refer to the term in later requests, such as in an `update_term` action or
           * in pricing override `criteria`. You can't change it after you create the term.
           */
          lookup_key?: string;

          /**
           * Set of [key-value pairs](https://docs.stripe.com/docs/api/metadata) that you can attach to an object.
           */
          metadata?: MetadataParam;

          /**
           * Details of the pricing override. Required when `type` is `pricing_override`.
           */
          pricing_override?: AddTerm.PricingOverride;

          /**
           * Details of the recurring price. Required when `type` is `recurring_price`.
           */
          recurring_price?: AddTerm.RecurringPrice;

          /**
           * Details of the scheduled fee. Required when `type` is `scheduled_fee`.
           */
          scheduled_fee?: AddTerm.ScheduledFee;

          /**
           * Required when `type` is `time_commitment`.
           */
          time_commitment?: AddTerm.TimeCommitment;

          /**
           * The kind of term. You must also send the attribute with the same name. For example, if `type` is `scheduled_fee`,
           * send `scheduled_fee`. You can't change it after you create the term.
           */
          type: AddTerm.Type;
        }

        export interface RemoveTerm {
          /**
           * The term to remove, by ID or `lookup_key`. On a `draft` contract, you can remove any `recurring_price`,
           * `pricing_override`, or `scheduled_fee` term. On an `active` contract, you can remove a `recurring_price` or
           * `pricing_override` term only before it starts, and a `scheduled_fee` term only before its first bill time.
           */
          term: RemoveTerm.Term;
        }

        export type Type =
          | 'add_term'
          | 'remove_term'
          | 'update_term'
          | OtherString;

        export interface UpdateTerm {
          /**
           * Set of [key-value pairs](https://docs.stripe.com/docs/api/metadata) that you can attach to an object. To remove a key, set its value to `null`. Omitted keys stay unchanged.
           */
          metadata?: MetadataParam;

          /**
           * Changes to a `pricing_override` term. You can change only its dates. To change the price, criteria, or priority
           * of an override that hasn't started, remove it and add a new one. For an override that has started, set its
           * `ends_at` to `{type: "now"}` and add a new override.
           */
          pricing_override?: UpdateTerm.PricingOverride;

          /**
           * Changes to a `recurring_price` term.
           */
          recurring_price?: UpdateTerm.RecurringPrice;

          /**
           * Changes to a `scheduled_fee` term.
           */
          scheduled_fee?: UpdateTerm.ScheduledFee;

          /**
           * The term to update, by ID or `lookup_key`.
           */
          term: UpdateTerm.Term;

          /**
           * Must match the existing term's type. The time commitment type is immutable.
           */
          time_commitment?: UpdateTerm.TimeCommitment;
        }

        export namespace AddTerm {
          export interface PricingOverride {
            /**
             * Rules that choose which terms the override applies to. For example, `[{type: "include", terms: [{type:
             * "lookup_key", lookup_key: "seats"}]}]` applies the override to the term with the lookup key `seats` only. If you
             * omit it, the override applies to all `recurring_price` and `scheduled_fee` terms on the contract. You can't change
             * it after you create the term.
             */
            criteria?: Array<PricingOverride.Criterion>;

            /**
             * When the override stops changing prices. For example, to give a discount for the first three months, set a
             * timestamp three months after `starts_at`. If you omit it, the override has no end date.
             */
            ends_at?: PricingOverride.EndsAt;

            /**
             * How much to multiply the price by. Required when `type` is `multiply`. You can't change it after you create the
             * term.
             */
            multiply?: PricingOverride.Multiply;

            /**
             * The new price. Required when `type` is `overwrite`. You can't change it after you create the term.
             */
            overwrite?: PricingOverride.Overwrite;

            /**
             * Decides which override wins when more than one override applies to the same term at the same time. Lower numbers
             * win, so `1` wins over `50`. Must be from 0 to 100. If you omit it, Stripe treats the override as having the lowest
             * priority: it loses to any override that has a priority. Overrides don't combine: only the winning override changes
             * the price. You can't change it after you create the term.
             */
            priority?: number;

            /**
             * When the override starts to change prices. Use `now` or `timestamp`.
             */
            starts_at: PricingOverride.StartsAt;

            /**
             * How the override changes the price: `multiply` or `overwrite`. You must also send the attribute with the same name.
             * You can't change it after you create the term.
             */
            type: PricingOverride.Type;
          }

          export interface RecurringPrice {
            /**
             * When the term ends. If you omit it, the term is open-ended and continues until you manually end it or cancel the
             * contract.
             */
            ends_at?: RecurringPrice.EndsAt;

            /**
             * The ID of a recurring price, for example `price_123`. The price sets the amount and the billing interval, such as
             * $20 per seat each month. The price must support the contract's currency. You can't change the price after you
             * create the term. To bill a different price, add a new term and end this one.
             */
            price: string;

            /**
             * The number of units, for example `"50"` for 50 seats. Defaults to `"1"`.
             */
            quantity?: Decimal;

            /**
             * When the term starts. Use `now` to start at the current time, or `timestamp` to start at a specific time.
             */
            starts_at: RecurringPrice.StartsAt;
          }

          export interface ScheduledFee {
            /**
             * The payments of the fee, with the amount and bill time of each.
             */
            bill_schedule: ScheduledFee.BillSchedule;

            /**
             * The ID of the product to bill, for example `prod_123`. You can't change the product after you create the term.
             */
            product: string;

            /**
             * The period that the fee pays for, for example the year of onboarding support that a setup fee covers. Stripe shows
             * this period on the invoice and uses it for revenue recognition.
             */
            service_period?: ScheduledFee.ServicePeriod;
          }

          export interface TimeCommitment {
            /**
             * When the commitment ends. Omission means no end.
             */
            ends_at?: TimeCommitment.EndsAt;

            /**
             * Required when `type` is `notice_period`.
             */
            notice_period?: TimeCommitment.NoticePeriod;

            /**
             * Required when `type` is `recurring_interval`.
             */
            recurring_interval?: TimeCommitment.RecurringInterval;

            /**
             * When the commitment starts.
             */
            starts_at: TimeCommitment.StartsAt;

            /**
             * The type of cancellation restriction to impose.
             */
            type: TimeCommitment.Type;
          }

          export type Type =
            | 'pricing_override'
            | 'recurring_price'
            | 'scheduled_fee'
            | 'time_commitment'
            | OtherString;

          export namespace PricingOverride {
            export interface Criterion {
              /**
               * The terms that the rule names, by ID or `lookup_key`. For example, `[{type: "lookup_key", lookup_key: "seats"}]`.
               * Each entry must name a `recurring_price` or `scheduled_fee` term. A pricing override can't apply to another pricing
               * override. If you omit it, the rule selects all `recurring_price` and `scheduled_fee` terms.
               */
              terms?: Array<Criterion.Term>;

              /**
               * Whether the rule selects terms (`include`) or removes them from the selection (`exclude`).
               */
              type: Criterion.Type;
            }

            export interface EndsAt {
              /**
               * The end time. The term stops immediately before this time. Required when `type` is `timestamp`.
               */
              timestamp?: string;

              /**
               * How to set the end time. Use `timestamp` to end at a specific time, `now` to end at the current time, or `never`
               * for no end date.
               */
              type: EndsAt.Type;
            }

            export interface Multiply {
              /**
               * The number to multiply the original price by, as a decimal string. For example, `"0.85"` gives 15% off, `"1.1"`
               * adds 10%, and `"0"` makes the item free. Must not be negative.
               */
              factor: Decimal;
            }

            export interface Overwrite {
              /**
               * How the new price calculates the amount. With `per_unit`, each unit costs `unit_amount_decimal`. With `tiered`, the
               * price depends on the quantity, as set in `tiers`.
               */
              billing_scheme?: Overwrite.BillingScheme;

              /**
               * The price tiers, from the lowest quantity to the highest. Leave out `up_to` on the last tier.
               */
              tiers?: Array<Overwrite.Tier>;

              /**
               * How Stripe uses `tiers`: `graduated` or `volume`. Required when `billing_scheme` is `tiered`. For more information,
               * see [tiered pricing](https://docs.stripe.com/docs/subscriptions/pricing-models/tiered-pricing).
               */
              tiers_mode?: Overwrite.TiersMode;

              /**
               * The new price of one unit in the smallest currency unit, as a decimal string. For example, `"1500"` in `usd` is
               * $15.00 per unit. Must not be negative.
               */
              unit_amount_decimal?: Decimal;
            }

            export interface StartsAt {
              /**
               * The start time. Required when `type` is `timestamp`.
               */
              timestamp?: string;

              /**
               * How to set the start time. Use `now` to start at the current time, or `timestamp` to start at a specific time.
               */
              type: StartsAt.Type;
            }

            export type Type = 'multiply' | 'overwrite' | OtherString;

            export namespace Criterion {
              export interface Term {
                /**
                 * The ID of the term, for example `ctrm_123`. Required when `type` is `id`.
                 */
                id?: string;

                /**
                 * The `lookup_key` of the term, for example `seats`. Required when `type` is `lookup_key`.
                 */
                lookup_key?: string;

                /**
                 * How you identify the term: `id` or `lookup_key`.
                 */
                type: Term.Type;
              }

              export type Type = 'exclude' | 'include' | OtherString;

              export namespace Term {
                export type Type = 'id' | 'lookup_key';
              }
            }

            export namespace EndsAt {
              export type Type = 'never' | 'now' | 'timestamp' | OtherString;
            }

            export namespace Overwrite {
              export type BillingScheme = 'per_unit' | 'tiered';

              export interface Tier {
                /**
                 * A fixed amount for the tier in the smallest currency unit, as a decimal string. With `graduated`, Stripe adds the
                 * flat amount of each tier that the quantity reaches. With `volume`, Stripe adds only the flat amount of the selected
                 * tier. Must not be negative.
                 */
                flat_amount_decimal?: Decimal;

                /**
                 * The price of each unit in this tier in the smallest currency unit, as a decimal string. Must not be negative.
                 */
                unit_amount_decimal?: Decimal;

                /**
                 * The largest quantity in this tier, as a positive whole number. The tier includes this quantity. Leave it out on the
                 * last tier, which has no upper limit.
                 */
                up_to?: bigint;
              }

              export type TiersMode = 'graduated' | 'volume';
            }

            export namespace StartsAt {
              export type Type = 'now' | 'timestamp' | OtherString;
            }
          }

          export namespace RecurringPrice {
            export interface EndsAt {
              /**
               * The end time. The term stops immediately before this time. Required when `type` is `timestamp`.
               */
              timestamp?: string;

              /**
               * How to set the end time. Use `timestamp` to end at a specific time, `now` to end at the current time, or `never`
               * for no end date.
               */
              type: EndsAt.Type;
            }

            export interface StartsAt {
              /**
               * The start time. Required when `type` is `timestamp`.
               */
              timestamp?: string;

              /**
               * How to set the start time. Use `now` to start at the current time, or `timestamp` to start at a specific time.
               */
              type: StartsAt.Type;
            }

            export namespace EndsAt {
              export type Type = 'never' | 'now' | 'timestamp' | OtherString;
            }

            export namespace StartsAt {
              export type Type = 'now' | 'timestamp' | OtherString;
            }
          }

          export namespace ScheduledFee {
            export interface BillSchedule {
              /**
               * The payments, from 1 to 10. Each payment has an amount and a bill time.
               */
              custom?: Array<BillSchedule.Custom>;

              /**
               * The kind of schedule. Use `custom` and list each payment in `custom`.
               */
              type: BillSchedule.Type;
            }

            export interface ServicePeriod {
              /**
               * The exclusive end of the service period. Must be after `starts_at`.
               */
              ends_at: ServicePeriod.EndsAt;

              /**
               * The inclusive start of the service period.
               */
              starts_at: ServicePeriod.StartsAt;
            }

            export namespace BillSchedule {
              export interface Custom {
                /**
                 * When Stripe bills this payment. Use type `now` to bill at the current time, or provide a specific timestamp.
                 * Stripe sets the time once per request, so a retry with the same idempotency key keeps the same time.
                 */
                bill_at: Custom.BillAt;

                /**
                 * The number of units, as a decimal string. Must be greater than zero. Defaults to `"1"`.
                 */
                quantity?: Decimal;

                /**
                 * The price of one unit in the smallest currency unit, as a decimal string. For example, `"250000"` in `usd` is
                 * $2,500.00. Must be greater than zero.
                 */
                unit_amount_decimal: Decimal;
              }

              export type Type = 'custom' | OtherString;

              export namespace Custom {
                export interface BillAt {
                  /**
                   * The timestamp at which the entry should be billed. Required if `type` is `timestamp`.
                   */
                  timestamp?: string;

                  /**
                   * How to set the bill time. Use `now` to bill at the current time, or `timestamp` to bill at a specific time.
                   */
                  type: BillAt.Type;
                }

                export namespace BillAt {
                  export type Type = 'now' | 'timestamp' | OtherString;
                }
              }
            }

            export namespace ServicePeriod {
              export interface EndsAt {
                /**
                 * The start time. Required when `type` is `timestamp`.
                 */
                timestamp?: string;

                /**
                 * How to set the start time. Use `now` to start at the current time, or `timestamp` to start at a specific time.
                 */
                type: EndsAt.Type;
              }

              export interface StartsAt {
                /**
                 * The start time. Required when `type` is `timestamp`.
                 */
                timestamp?: string;

                /**
                 * How to set the start time. Use `now` to start at the current time, or `timestamp` to start at a specific time.
                 */
                type: StartsAt.Type;
              }

              export namespace EndsAt {
                export type Type = 'now' | 'timestamp' | OtherString;
              }

              export namespace StartsAt {
                export type Type = 'now' | 'timestamp' | OtherString;
              }
            }
          }

          export namespace TimeCommitment {
            export interface EndsAt {
              /**
               * The end timestamp. Required only when `type` is `timestamp`.
               */
              timestamp?: string;

              /**
               * The type of `ends_at`.
               */
              type: EndsAt.Type;
            }

            export interface NoticePeriod {
              /**
               * The interval type of notice period commitment.
               */
              interval: NoticePeriod.Interval;

              /**
               * The number of intervals in the notice period. Defaults to 1 when omitted.
               */
              interval_count?: number;
            }

            export interface RecurringInterval {
              /**
               * The interval type of recurring interval commitment.
               */
              interval: RecurringInterval.Interval;

              /**
               * The number of intervals in the recurring interval. Defaults to 1 when omitted.
               */
              interval_count?: number;
            }

            export interface StartsAt {
              /**
               * The start timestamp. Required only when `type` is `timestamp`.
               */
              timestamp?: string;

              /**
               * The type of `starts_at`.
               */
              type: StartsAt.Type;
            }

            export type Type =
              | 'billing_period'
              | 'full_term'
              | 'notice_period'
              | 'recurring_interval'
              | OtherString;

            export namespace EndsAt {
              export type Type = 'never' | 'timestamp' | OtherString;
            }

            export namespace NoticePeriod {
              export type Interval = 'day' | 'month' | 'week' | 'year';
            }

            export namespace RecurringInterval {
              export type Interval = 'day' | 'month' | 'week' | 'year';
            }

            export namespace StartsAt {
              export type Type =
                | 'activation'
                | 'now'
                | 'timestamp'
                | OtherString;
            }
          }
        }

        export namespace RemoveTerm {
          export interface Term {
            /**
             * The ID of the term, for example `ctrm_123`. Required when `type` is `id`.
             */
            id?: string;

            /**
             * The `lookup_key` of the term, for example `seats`. Required when `type` is `lookup_key`.
             */
            lookup_key?: string;

            /**
             * How you identify the term: `id` or `lookup_key`.
             */
            type: Term.Type;
          }

          export namespace Term {
            export type Type = 'id' | 'lookup_key';
          }
        }

        export namespace UpdateTerm {
          export interface PricingOverride {
            /**
             * A new end time. For example, use `{type: "now"}` to end a pricing override term early, or `{type: "never"}` to
             * remove its end date.
             */
            ends_at?: PricingOverride.EndsAt;

            /**
             * A new start time: `now` or `timestamp`. You can change it only before the override starts.
             */
            starts_at?: PricingOverride.StartsAt;
          }

          export interface RecurringPrice {
            /**
             * A new end time. For example, use `{type: "now"}` to end the term at the current time, or `{type: "never"}` to
             * remove its end date.
             */
            ends_at?: RecurringPrice.EndsAt;

            /**
             * The new number of units, for example `"60"` for 60 seats. For a term that has started, the new quantity takes
             * effect at the current time, and Stripe prorates the change. For a term that hasn't started, this changes its
             * starting quantity. You can't change the quantity of a term that has ended.
             */
            quantity?: Decimal;

            /**
             * A new start time. You can change it only before the term starts.
             */
            starts_at?: RecurringPrice.StartsAt;
          }

          export interface ScheduledFee {
            /**
             * A new list of the payments that Stripe hasn't billed yet. It replaces all unbilled payments. Payments that Stripe
             * already billed can't change.
             */
            bill_schedule?: ScheduledFee.BillSchedule;

            /**
             * A new service period.
             */
            service_period?: ScheduledFee.ServicePeriod;
          }

          export interface Term {
            /**
             * The ID of the term, for example `ctrm_123`. Required when `type` is `id`.
             */
            id?: string;

            /**
             * The `lookup_key` of the term, for example `seats`. Required when `type` is `lookup_key`.
             */
            lookup_key?: string;

            /**
             * How you identify the term: `id` or `lookup_key`.
             */
            type: Term.Type;
          }

          export interface TimeCommitment {
            /**
             * When the commitment ends. `null` means the commitment has no end.
             */
            ends_at?: TimeCommitment.EndsAt;

            /**
             * Update the `notice_period` commitment.
             */
            notice_period?: TimeCommitment.NoticePeriod;

            /**
             * Update the `recurring_interval` commitment.
             */
            recurring_interval?: TimeCommitment.RecurringInterval;

            /**
             * When the commitment starts.
             */
            starts_at?: TimeCommitment.StartsAt;
          }

          export namespace PricingOverride {
            export interface EndsAt {
              /**
               * The end time. The term stops immediately before this time. Required when `type` is `timestamp`.
               */
              timestamp?: string;

              /**
               * How to set the end time. Use `timestamp` to end at a specific time, `now` to end at the current time, or `never`
               * for no end date.
               */
              type: EndsAt.Type;
            }

            export interface StartsAt {
              /**
               * The start time. Required when `type` is `timestamp`.
               */
              timestamp?: string;

              /**
               * How to set the start time. Use `now` to start at the current time, or `timestamp` to start at a specific time.
               */
              type: StartsAt.Type;
            }

            export namespace EndsAt {
              export type Type = 'never' | 'now' | 'timestamp' | OtherString;
            }

            export namespace StartsAt {
              export type Type = 'now' | 'timestamp' | OtherString;
            }
          }

          export namespace RecurringPrice {
            export interface EndsAt {
              /**
               * The end time. The term stops immediately before this time. Required when `type` is `timestamp`.
               */
              timestamp?: string;

              /**
               * How to set the end time. Use `timestamp` to end at a specific time, `now` to end at the current time, or `never`
               * for no end date.
               */
              type: EndsAt.Type;
            }

            export interface StartsAt {
              /**
               * The start time. Required when `type` is `timestamp`.
               */
              timestamp?: string;

              /**
               * How to set the start time. Use `now` to start at the current time, or `timestamp` to start at a specific time.
               */
              type: StartsAt.Type;
            }

            export namespace EndsAt {
              export type Type = 'never' | 'now' | 'timestamp' | OtherString;
            }

            export namespace StartsAt {
              export type Type = 'now' | 'timestamp' | OtherString;
            }
          }

          export namespace ScheduledFee {
            export interface BillSchedule {
              /**
               * Up to 10 payments that replace all unbilled payments. Payments that Stripe already billed stay unchanged. To cancel
               * all unbilled payments, send an empty list.
               */
              custom?: Array<BillSchedule.Custom>;

              /**
               * The kind of schedule. Use `custom` and list each payment in `custom`.
               */
              type: BillSchedule.Type;
            }

            export interface ServicePeriod {
              /**
               * The exclusive end of the service period. Must be after `starts_at`.
               */
              ends_at: ServicePeriod.EndsAt;

              /**
               * The inclusive start of the service period.
               */
              starts_at: ServicePeriod.StartsAt;
            }

            export namespace BillSchedule {
              export interface Custom {
                /**
                 * When Stripe bills this payment. Use type `now` to bill at the current time, or provide a specific timestamp.
                 * Stripe sets the time once per request, so a retry with the same idempotency key keeps the same time.
                 */
                bill_at: Custom.BillAt;

                /**
                 * The number of units, as a decimal string. Must be greater than zero. Defaults to `"1"`.
                 */
                quantity?: Decimal;

                /**
                 * The price of one unit in the smallest currency unit, as a decimal string. For example, `"250000"` in `usd` is
                 * $2,500.00. Must be greater than zero.
                 */
                unit_amount_decimal: Decimal;
              }

              export type Type = 'custom' | OtherString;

              export namespace Custom {
                export interface BillAt {
                  /**
                   * The timestamp at which the entry should be billed. Required if `type` is `timestamp`.
                   */
                  timestamp?: string;

                  /**
                   * How to set the bill time. Use `now` to bill at the current time, or `timestamp` to bill at a specific time.
                   */
                  type: BillAt.Type;
                }

                export namespace BillAt {
                  export type Type = 'now' | 'timestamp' | OtherString;
                }
              }
            }

            export namespace ServicePeriod {
              export interface EndsAt {
                /**
                 * The start time. Required when `type` is `timestamp`.
                 */
                timestamp?: string;

                /**
                 * How to set the start time. Use `now` to start at the current time, or `timestamp` to start at a specific time.
                 */
                type: EndsAt.Type;
              }

              export interface StartsAt {
                /**
                 * The start time. Required when `type` is `timestamp`.
                 */
                timestamp?: string;

                /**
                 * How to set the start time. Use `now` to start at the current time, or `timestamp` to start at a specific time.
                 */
                type: StartsAt.Type;
              }

              export namespace EndsAt {
                export type Type = 'now' | 'timestamp' | OtherString;
              }

              export namespace StartsAt {
                export type Type = 'now' | 'timestamp' | OtherString;
              }
            }
          }

          export namespace Term {
            export type Type = 'id' | 'lookup_key';
          }

          export namespace TimeCommitment {
            export interface EndsAt {
              /**
               * The end timestamp. Required only when `type` is `timestamp`.
               */
              timestamp?: string;

              /**
               * The type of `ends_at`.
               */
              type: EndsAt.Type;
            }

            export interface NoticePeriod {
              /**
               * The interval type of notice period commitment.
               */
              interval: NoticePeriod.Interval;

              /**
               * The number of intervals in the notice period. Defaults to 1 when omitted.
               */
              interval_count?: number;
            }

            export interface RecurringInterval {
              /**
               * The interval type of recurring interval commitment.
               */
              interval: RecurringInterval.Interval;

              /**
               * The number of intervals in the recurring interval. Defaults to 1 when omitted.
               */
              interval_count?: number;
            }

            export interface StartsAt {
              /**
               * The start timestamp. Required only when `type` is `timestamp`.
               */
              timestamp?: string;

              /**
               * The type of `starts_at`.
               */
              type: StartsAt.Type;
            }

            export namespace EndsAt {
              export type Type = 'never' | 'now' | 'timestamp' | OtherString;
            }

            export namespace NoticePeriod {
              export type Interval = 'day' | 'month' | 'week' | 'year';
            }

            export namespace RecurringInterval {
              export type Interval = 'day' | 'month' | 'week' | 'year';
            }

            export namespace StartsAt {
              export type Type =
                | 'activation'
                | 'now'
                | 'timestamp'
                | OtherString;
            }
          }
        }
      }

      export namespace BillingSettings {
        export type CollectionMethod = 'charge_automatically' | 'send_invoice';

        export interface InvoiceTimeUntilDue {
          /**
           * The unit of time: `day`, `week`, `month`, or `year`.
           */
          interval: InvoiceTimeUntilDue.Interval;

          /**
           * The number of units. For example, `30` with an `interval` of `day` is 30 days.
           */
          interval_count: number;
        }

        export interface Tax {
          /**
           * How Stripe calculates tax. Use `automatic` to let Stripe Tax calculate tax based on the customer's information.
           */
          type: Tax.Type;
        }

        export namespace InvoiceTimeUntilDue {
          export type Interval = 'day' | 'month' | 'week' | 'year';
        }

        export namespace Tax {
          export type Type = 'automatic' | 'off';
        }
      }

      export namespace Cancellation {
        export interface EffectiveAt {
          /**
           * The cancellation update to apply.
           */
          type: EffectiveAt.Type;
        }

        export namespace EffectiveAt {
          export type Type = 'none' | OtherString;
        }
      }
    }
  }
}
export namespace V2 {
  export namespace Billing {
    export interface ContractListParams {
      /**
       * Only return contracts for this customer, for example `cus_123`.
       */
      customer?: string;

      /**
       * Extra data to add to the response. The response doesn't contain the contract's terms or billing settings unless you
       * include them. For example, pass `include: ["terms"]` to get the terms.
       */
      include?: Array<ContractListParams.Include>;

      /**
       * The maximum number of contracts to return on one page.
       */
      limit?: number;
    }

    export namespace ContractListParams {
      export type Include = 'billing_settings' | 'terms' | OtherString;
    }
  }
}
export namespace V2 {
  export namespace Billing {
    export interface ContractDeleteParams {}
  }
}
export namespace V2 {
  export namespace Billing {
    export interface ContractActivateParams {
      /**
       * Extra data to add to the response. The response doesn't contain the contract's terms or billing settings unless you
       * include them. For example, pass `include: ["terms"]` to get the terms.
       */
      include?: Array<ContractActivateParams.Include>;
    }

    export namespace ContractActivateParams {
      export type Include = 'billing_settings' | 'terms' | OtherString;
    }
  }
}
export namespace V2 {
  export namespace Billing {
    export interface ContractCancelParams {
      /**
       * Optional cancellation comment.
       */
      comment?: string;

      /**
       * When cancellation takes effect. Requests immediate cancellation if omitted.
       */
      effective_at?: ContractCancelParams.EffectiveAt;

      /**
       * Optional cancellation feedback.
       */
      feedback?: ContractCancelParams.Feedback;

      /**
       * Extra data to add to the response. The response doesn't contain the contract's terms or billing settings unless you
       * include them. For example, pass `include: ["terms"]` to get the terms.
       */
      include?: Array<ContractCancelParams.Include>;

      /**
       * Whether Stripe prorates charges for partial service periods when the cancellation takes effect. With `prorated`,
       * Stripe credits the unused part of a period that the customer already paid for. With `none`, Stripe doesn't create
       * debits or credits. Defaults to `prorated`. To specify per-term proration behavior, use `terms`.
       */
      proration_behavior?: ContractCancelParams.ProrationBehavior;

      /**
       * Proration settings for specific terms. Each entry overrides the top-level `proration_behavior` for one term. For
       * example, set `proration_behavior: "none"` for a term to not give a credit for that term only.
       */
      terms?: Array<ContractCancelParams.Term>;
    }

    export namespace ContractCancelParams {
      export interface EffectiveAt {
        /**
         * The cancellation timestamp. Required only when `type` is `timestamp`.
         */
        timestamp?: string;

        /**
         * How to determine the cancellation timestamp.
         */
        type: EffectiveAt.Type;
      }

      export type Feedback =
        | 'customer_service'
        | 'low_quality'
        | 'missing_features'
        | 'other'
        | 'switched_service'
        | 'too_complex'
        | 'too_expensive'
        | 'unused'
        | OtherString;

      export type Include = 'billing_settings' | 'terms' | OtherString;

      export type ProrationBehavior = 'none' | 'prorated' | OtherString;

      export interface Term {
        /**
         * Whether Stripe prorates charges for partial service periods of this term: `prorated` or `none`. If you omit it,
         * Stripe uses the top-level `proration_behavior` of the request.
         */
        proration_behavior?: Term.ProrationBehavior;

        /**
         * The term that this setting applies to, by ID or `lookup_key`.
         */
        term: Term.Term;
      }

      export namespace EffectiveAt {
        export type Type =
          | 'billing_period_end'
          | 'now'
          | 'timestamp'
          | 'time_commitment_end'
          | OtherString;
      }

      export namespace Term {
        export type ProrationBehavior = 'none' | 'prorated' | OtherString;

        export interface Term {
          /**
           * The ID of the term, for example `ctrm_123`. Required when `type` is `id`.
           */
          id?: string;

          /**
           * The `lookup_key` of the term, for example `seats`. Required when `type` is `lookup_key`.
           */
          lookup_key?: string;

          /**
           * How you identify the term: `id` or `lookup_key`.
           */
          type: Term.Type;
        }

        export namespace Term {
          export type Type = 'id' | 'lookup_key';
        }
      }
    }
  }
}
