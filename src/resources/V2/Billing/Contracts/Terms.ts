// File generated from our OpenAPI spec

import {StripeResource} from '../../../../StripeResource.js';
import {ContractTerm} from './../../../V2/Billing/ContractTerms.js';
import {OtherString} from '../../../../shared.js';
import {RequestOptions, V2ListPromise, Response} from '../../../../lib.js';
import {QuantityChangeResource} from './Terms/QuantityChanges.js';
import {Stripe} from '../../../../stripe.core.js';
export class TermResource extends StripeResource {
  quantityChanges: QuantityChangeResource;

  constructor(private readonly stripe: Stripe) {
    super(stripe);
    this.quantityChanges = new QuantityChangeResource(stripe);
  }
  /**
   * Returns the terms of a contract. To list only one kind of term, set `type`. For example, set `type` to
   * `pricing_override` to list only the pricing override terms.
   */
  listContractTerms(
    contractId: string,
    params?: V2.Billing.Contracts.TermListContractTermsParams,
    options?: RequestOptions
  ): V2ListPromise<ContractTerm> {
    return this._makeRequest(
      'GET',
      `/v2/billing/contracts/${encodeURIComponent(contractId)}/terms`,
      params,
      options,
      {
        methodType: 'list',
        responseSchema: {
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
      }
    ) as any;
  }
  /**
   * Retrieves a term of a contract by its ID.
   */
  retrieveContractTerm(
    contractId: string,
    id: string,
    params?: V2.Billing.Contracts.TermRetrieveContractTermParams,
    options?: RequestOptions
  ): Promise<Response<ContractTerm>> {
    return this._makeRequest(
      'GET',
      `/v2/billing/contracts/${encodeURIComponent(
        contractId
      )}/terms/${encodeURIComponent(id)}`,
      params,
      options,
      {
        responseSchema: {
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
      }
    ) as any;
  }
}
export namespace V2 {
  export namespace Billing {
    export namespace Contracts {
      export interface TermListContractTermsParams {
        /**
         * The maximum number of terms to return on one page.
         */
        limit?: number;

        /**
         * Only return terms of this type, for example `pricing_override`.
         */
        type?: TermListContractTermsParams.Type;
      }

      export namespace TermListContractTermsParams {
        export type Type =
          | 'pricing_override'
          | 'recurring_price'
          | 'scheduled_fee'
          | 'time_commitment'
          | OtherString;
      }
    }
  }
}
export namespace V2 {
  export namespace Billing {
    export namespace Contracts {
      export interface TermRetrieveContractTermParams {}
    }
  }
}
