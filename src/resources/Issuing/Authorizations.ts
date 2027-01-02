// File generated from our OpenAPI spec

import {StripeResource} from '../../StripeResource.js';
import {BalanceTransaction} from './../BalanceTransactions.js';
import {Card} from './Cards.js';
import {Cardholder} from './Cardholders.js';
import {Token} from './Tokens.js';
import {Transaction} from './Transactions.js';
import {
  Emptyable,
  MetadataParam,
  PaginationParams,
  RangeQueryParam,
  OtherString,
  Metadata,
  Address,
  Decimal,
} from '../../shared.js';
import {RequestOptions, ApiListPromise, Response} from '../../lib.js';

export class AuthorizationResource extends StripeResource {
  /**
   * Returns a list of Issuing Authorization objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.
   */
  list(
    params?: Issuing.AuthorizationListParams,
    options?: RequestOptions
  ): ApiListPromise<Authorization> {
    return this._makeRequest(
      'GET',
      '/v1/issuing/authorizations',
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
                  fleet: {
                    kind: 'nullable',
                    inner: {
                      kind: 'object',
                      fields: {
                        reported_breakdown: {
                          kind: 'nullable',
                          inner: {
                            kind: 'object',
                            fields: {
                              fuel: {
                                kind: 'nullable',
                                inner: {
                                  kind: 'object',
                                  fields: {
                                    gross_amount_decimal: {
                                      kind: 'nullable',
                                      inner: {kind: 'decimal_string'},
                                    },
                                  },
                                },
                              },
                              non_fuel: {
                                kind: 'nullable',
                                inner: {
                                  kind: 'object',
                                  fields: {
                                    gross_amount_decimal: {
                                      kind: 'nullable',
                                      inner: {kind: 'decimal_string'},
                                    },
                                  },
                                },
                              },
                              tax: {
                                kind: 'nullable',
                                inner: {
                                  kind: 'object',
                                  fields: {
                                    local_amount_decimal: {
                                      kind: 'nullable',
                                      inner: {kind: 'decimal_string'},
                                    },
                                    national_amount_decimal: {
                                      kind: 'nullable',
                                      inner: {kind: 'decimal_string'},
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
                  fuel: {
                    kind: 'nullable',
                    inner: {
                      kind: 'object',
                      fields: {
                        quantity_decimal: {
                          kind: 'nullable',
                          inner: {kind: 'decimal_string'},
                        },
                        unit_cost_decimal: {
                          kind: 'nullable',
                          inner: {kind: 'decimal_string'},
                        },
                      },
                    },
                  },
                  fuels: {
                    kind: 'nullable',
                    inner: {
                      kind: 'array',
                      element: {
                        kind: 'object',
                        fields: {
                          quantity_decimal: {
                            kind: 'nullable',
                            inner: {kind: 'decimal_string'},
                          },
                          unit_cost_decimal: {
                            kind: 'nullable',
                            inner: {kind: 'decimal_string'},
                          },
                        },
                      },
                    },
                  },
                  transactions: {
                    kind: 'array',
                    element: {
                      kind: 'object',
                      fields: {
                        purchase_details: {
                          kind: 'nullable',
                          inner: {
                            kind: 'object',
                            fields: {
                              fleet: {
                                kind: 'nullable',
                                inner: {
                                  kind: 'object',
                                  fields: {
                                    reported_breakdown: {
                                      kind: 'nullable',
                                      inner: {
                                        kind: 'object',
                                        fields: {
                                          fuel: {
                                            kind: 'nullable',
                                            inner: {
                                              kind: 'object',
                                              fields: {
                                                gross_amount_decimal: {
                                                  kind: 'nullable',
                                                  inner: {
                                                    kind: 'decimal_string',
                                                  },
                                                },
                                              },
                                            },
                                          },
                                          non_fuel: {
                                            kind: 'nullable',
                                            inner: {
                                              kind: 'object',
                                              fields: {
                                                gross_amount_decimal: {
                                                  kind: 'nullable',
                                                  inner: {
                                                    kind: 'decimal_string',
                                                  },
                                                },
                                              },
                                            },
                                          },
                                          tax: {
                                            kind: 'nullable',
                                            inner: {
                                              kind: 'object',
                                              fields: {
                                                local_amount_decimal: {
                                                  kind: 'nullable',
                                                  inner: {
                                                    kind: 'decimal_string',
                                                  },
                                                },
                                                national_amount_decimal: {
                                                  kind: 'nullable',
                                                  inner: {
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
                              fuel: {
                                kind: 'nullable',
                                inner: {
                                  kind: 'object',
                                  fields: {
                                    quantity_decimal: {
                                      kind: 'nullable',
                                      inner: {kind: 'decimal_string'},
                                    },
                                    unit_cost_decimal: {kind: 'decimal_string'},
                                  },
                                },
                              },
                              fuels: {
                                kind: 'nullable',
                                inner: {
                                  kind: 'array',
                                  element: {
                                    kind: 'object',
                                    fields: {
                                      quantity_decimal: {
                                        kind: 'nullable',
                                        inner: {kind: 'decimal_string'},
                                      },
                                      unit_cost_decimal: {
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
      }
    ) as any;
  }
  /**
   * Retrieves an Issuing Authorization object.
   */
  retrieve(
    id: string,
    params?: Issuing.AuthorizationRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<Authorization>> {
    return this._makeRequest(
      'GET',
      `/v1/issuing/authorizations/${encodeURIComponent(id)}`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            fleet: {
              kind: 'nullable',
              inner: {
                kind: 'object',
                fields: {
                  reported_breakdown: {
                    kind: 'nullable',
                    inner: {
                      kind: 'object',
                      fields: {
                        fuel: {
                          kind: 'nullable',
                          inner: {
                            kind: 'object',
                            fields: {
                              gross_amount_decimal: {
                                kind: 'nullable',
                                inner: {kind: 'decimal_string'},
                              },
                            },
                          },
                        },
                        non_fuel: {
                          kind: 'nullable',
                          inner: {
                            kind: 'object',
                            fields: {
                              gross_amount_decimal: {
                                kind: 'nullable',
                                inner: {kind: 'decimal_string'},
                              },
                            },
                          },
                        },
                        tax: {
                          kind: 'nullable',
                          inner: {
                            kind: 'object',
                            fields: {
                              local_amount_decimal: {
                                kind: 'nullable',
                                inner: {kind: 'decimal_string'},
                              },
                              national_amount_decimal: {
                                kind: 'nullable',
                                inner: {kind: 'decimal_string'},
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
            fuel: {
              kind: 'nullable',
              inner: {
                kind: 'object',
                fields: {
                  quantity_decimal: {
                    kind: 'nullable',
                    inner: {kind: 'decimal_string'},
                  },
                  unit_cost_decimal: {
                    kind: 'nullable',
                    inner: {kind: 'decimal_string'},
                  },
                },
              },
            },
            fuels: {
              kind: 'nullable',
              inner: {
                kind: 'array',
                element: {
                  kind: 'object',
                  fields: {
                    quantity_decimal: {
                      kind: 'nullable',
                      inner: {kind: 'decimal_string'},
                    },
                    unit_cost_decimal: {
                      kind: 'nullable',
                      inner: {kind: 'decimal_string'},
                    },
                  },
                },
              },
            },
            transactions: {
              kind: 'array',
              element: {
                kind: 'object',
                fields: {
                  purchase_details: {
                    kind: 'nullable',
                    inner: {
                      kind: 'object',
                      fields: {
                        fleet: {
                          kind: 'nullable',
                          inner: {
                            kind: 'object',
                            fields: {
                              reported_breakdown: {
                                kind: 'nullable',
                                inner: {
                                  kind: 'object',
                                  fields: {
                                    fuel: {
                                      kind: 'nullable',
                                      inner: {
                                        kind: 'object',
                                        fields: {
                                          gross_amount_decimal: {
                                            kind: 'nullable',
                                            inner: {kind: 'decimal_string'},
                                          },
                                        },
                                      },
                                    },
                                    non_fuel: {
                                      kind: 'nullable',
                                      inner: {
                                        kind: 'object',
                                        fields: {
                                          gross_amount_decimal: {
                                            kind: 'nullable',
                                            inner: {kind: 'decimal_string'},
                                          },
                                        },
                                      },
                                    },
                                    tax: {
                                      kind: 'nullable',
                                      inner: {
                                        kind: 'object',
                                        fields: {
                                          local_amount_decimal: {
                                            kind: 'nullable',
                                            inner: {kind: 'decimal_string'},
                                          },
                                          national_amount_decimal: {
                                            kind: 'nullable',
                                            inner: {kind: 'decimal_string'},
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
                        fuel: {
                          kind: 'nullable',
                          inner: {
                            kind: 'object',
                            fields: {
                              quantity_decimal: {
                                kind: 'nullable',
                                inner: {kind: 'decimal_string'},
                              },
                              unit_cost_decimal: {kind: 'decimal_string'},
                            },
                          },
                        },
                        fuels: {
                          kind: 'nullable',
                          inner: {
                            kind: 'array',
                            element: {
                              kind: 'object',
                              fields: {
                                quantity_decimal: {
                                  kind: 'nullable',
                                  inner: {kind: 'decimal_string'},
                                },
                                unit_cost_decimal: {kind: 'decimal_string'},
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
   * Updates the specified Issuing Authorization object by setting the values of the parameters passed. Any parameters not provided will be left unchanged.
   */
  update(
    id: string,
    params?: Issuing.AuthorizationUpdateParams,
    options?: RequestOptions
  ): Promise<Response<Authorization>> {
    return this._makeRequest(
      'POST',
      `/v1/issuing/authorizations/${encodeURIComponent(id)}`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            fleet: {
              kind: 'nullable',
              inner: {
                kind: 'object',
                fields: {
                  reported_breakdown: {
                    kind: 'nullable',
                    inner: {
                      kind: 'object',
                      fields: {
                        fuel: {
                          kind: 'nullable',
                          inner: {
                            kind: 'object',
                            fields: {
                              gross_amount_decimal: {
                                kind: 'nullable',
                                inner: {kind: 'decimal_string'},
                              },
                            },
                          },
                        },
                        non_fuel: {
                          kind: 'nullable',
                          inner: {
                            kind: 'object',
                            fields: {
                              gross_amount_decimal: {
                                kind: 'nullable',
                                inner: {kind: 'decimal_string'},
                              },
                            },
                          },
                        },
                        tax: {
                          kind: 'nullable',
                          inner: {
                            kind: 'object',
                            fields: {
                              local_amount_decimal: {
                                kind: 'nullable',
                                inner: {kind: 'decimal_string'},
                              },
                              national_amount_decimal: {
                                kind: 'nullable',
                                inner: {kind: 'decimal_string'},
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
            fuel: {
              kind: 'nullable',
              inner: {
                kind: 'object',
                fields: {
                  quantity_decimal: {
                    kind: 'nullable',
                    inner: {kind: 'decimal_string'},
                  },
                  unit_cost_decimal: {
                    kind: 'nullable',
                    inner: {kind: 'decimal_string'},
                  },
                },
              },
            },
            fuels: {
              kind: 'nullable',
              inner: {
                kind: 'array',
                element: {
                  kind: 'object',
                  fields: {
                    quantity_decimal: {
                      kind: 'nullable',
                      inner: {kind: 'decimal_string'},
                    },
                    unit_cost_decimal: {
                      kind: 'nullable',
                      inner: {kind: 'decimal_string'},
                    },
                  },
                },
              },
            },
            transactions: {
              kind: 'array',
              element: {
                kind: 'object',
                fields: {
                  purchase_details: {
                    kind: 'nullable',
                    inner: {
                      kind: 'object',
                      fields: {
                        fleet: {
                          kind: 'nullable',
                          inner: {
                            kind: 'object',
                            fields: {
                              reported_breakdown: {
                                kind: 'nullable',
                                inner: {
                                  kind: 'object',
                                  fields: {
                                    fuel: {
                                      kind: 'nullable',
                                      inner: {
                                        kind: 'object',
                                        fields: {
                                          gross_amount_decimal: {
                                            kind: 'nullable',
                                            inner: {kind: 'decimal_string'},
                                          },
                                        },
                                      },
                                    },
                                    non_fuel: {
                                      kind: 'nullable',
                                      inner: {
                                        kind: 'object',
                                        fields: {
                                          gross_amount_decimal: {
                                            kind: 'nullable',
                                            inner: {kind: 'decimal_string'},
                                          },
                                        },
                                      },
                                    },
                                    tax: {
                                      kind: 'nullable',
                                      inner: {
                                        kind: 'object',
                                        fields: {
                                          local_amount_decimal: {
                                            kind: 'nullable',
                                            inner: {kind: 'decimal_string'},
                                          },
                                          national_amount_decimal: {
                                            kind: 'nullable',
                                            inner: {kind: 'decimal_string'},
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
                        fuel: {
                          kind: 'nullable',
                          inner: {
                            kind: 'object',
                            fields: {
                              quantity_decimal: {
                                kind: 'nullable',
                                inner: {kind: 'decimal_string'},
                              },
                              unit_cost_decimal: {kind: 'decimal_string'},
                            },
                          },
                        },
                        fuels: {
                          kind: 'nullable',
                          inner: {
                            kind: 'array',
                            element: {
                              kind: 'object',
                              fields: {
                                quantity_decimal: {
                                  kind: 'nullable',
                                  inner: {kind: 'decimal_string'},
                                },
                                unit_cost_decimal: {kind: 'decimal_string'},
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
   * [Deprecated] Approves a pending Issuing Authorization object. This request should be made within the timeout window of the [real-time authorization](https://docs.stripe.com/docs/issuing/controls/real-time-authorizations) flow.
   * This method is deprecated. Instead, [respond directly to the webhook request to approve an authorization](https://docs.stripe.com/docs/issuing/controls/real-time-authorizations#authorization-handling).
   * @deprecated
   */
  approve(
    id: string,
    params?: Issuing.AuthorizationApproveParams,
    options?: RequestOptions
  ): Promise<Response<Authorization>> {
    return this._makeRequest(
      'POST',
      `/v1/issuing/authorizations/${encodeURIComponent(id)}/approve`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            fleet: {
              kind: 'nullable',
              inner: {
                kind: 'object',
                fields: {
                  reported_breakdown: {
                    kind: 'nullable',
                    inner: {
                      kind: 'object',
                      fields: {
                        fuel: {
                          kind: 'nullable',
                          inner: {
                            kind: 'object',
                            fields: {
                              gross_amount_decimal: {
                                kind: 'nullable',
                                inner: {kind: 'decimal_string'},
                              },
                            },
                          },
                        },
                        non_fuel: {
                          kind: 'nullable',
                          inner: {
                            kind: 'object',
                            fields: {
                              gross_amount_decimal: {
                                kind: 'nullable',
                                inner: {kind: 'decimal_string'},
                              },
                            },
                          },
                        },
                        tax: {
                          kind: 'nullable',
                          inner: {
                            kind: 'object',
                            fields: {
                              local_amount_decimal: {
                                kind: 'nullable',
                                inner: {kind: 'decimal_string'},
                              },
                              national_amount_decimal: {
                                kind: 'nullable',
                                inner: {kind: 'decimal_string'},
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
            fuel: {
              kind: 'nullable',
              inner: {
                kind: 'object',
                fields: {
                  quantity_decimal: {
                    kind: 'nullable',
                    inner: {kind: 'decimal_string'},
                  },
                  unit_cost_decimal: {
                    kind: 'nullable',
                    inner: {kind: 'decimal_string'},
                  },
                },
              },
            },
            fuels: {
              kind: 'nullable',
              inner: {
                kind: 'array',
                element: {
                  kind: 'object',
                  fields: {
                    quantity_decimal: {
                      kind: 'nullable',
                      inner: {kind: 'decimal_string'},
                    },
                    unit_cost_decimal: {
                      kind: 'nullable',
                      inner: {kind: 'decimal_string'},
                    },
                  },
                },
              },
            },
            transactions: {
              kind: 'array',
              element: {
                kind: 'object',
                fields: {
                  purchase_details: {
                    kind: 'nullable',
                    inner: {
                      kind: 'object',
                      fields: {
                        fleet: {
                          kind: 'nullable',
                          inner: {
                            kind: 'object',
                            fields: {
                              reported_breakdown: {
                                kind: 'nullable',
                                inner: {
                                  kind: 'object',
                                  fields: {
                                    fuel: {
                                      kind: 'nullable',
                                      inner: {
                                        kind: 'object',
                                        fields: {
                                          gross_amount_decimal: {
                                            kind: 'nullable',
                                            inner: {kind: 'decimal_string'},
                                          },
                                        },
                                      },
                                    },
                                    non_fuel: {
                                      kind: 'nullable',
                                      inner: {
                                        kind: 'object',
                                        fields: {
                                          gross_amount_decimal: {
                                            kind: 'nullable',
                                            inner: {kind: 'decimal_string'},
                                          },
                                        },
                                      },
                                    },
                                    tax: {
                                      kind: 'nullable',
                                      inner: {
                                        kind: 'object',
                                        fields: {
                                          local_amount_decimal: {
                                            kind: 'nullable',
                                            inner: {kind: 'decimal_string'},
                                          },
                                          national_amount_decimal: {
                                            kind: 'nullable',
                                            inner: {kind: 'decimal_string'},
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
                        fuel: {
                          kind: 'nullable',
                          inner: {
                            kind: 'object',
                            fields: {
                              quantity_decimal: {
                                kind: 'nullable',
                                inner: {kind: 'decimal_string'},
                              },
                              unit_cost_decimal: {kind: 'decimal_string'},
                            },
                          },
                        },
                        fuels: {
                          kind: 'nullable',
                          inner: {
                            kind: 'array',
                            element: {
                              kind: 'object',
                              fields: {
                                quantity_decimal: {
                                  kind: 'nullable',
                                  inner: {kind: 'decimal_string'},
                                },
                                unit_cost_decimal: {kind: 'decimal_string'},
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
   * [Deprecated] Declines a pending Issuing Authorization object. This request should be made within the timeout window of the [real time authorization](https://docs.stripe.com/docs/issuing/controls/real-time-authorizations) flow.
   * This method is deprecated. Instead, [respond directly to the webhook request to decline an authorization](https://docs.stripe.com/docs/issuing/controls/real-time-authorizations#authorization-handling).
   * @deprecated
   */
  decline(
    id: string,
    params?: Issuing.AuthorizationDeclineParams,
    options?: RequestOptions
  ): Promise<Response<Authorization>> {
    return this._makeRequest(
      'POST',
      `/v1/issuing/authorizations/${encodeURIComponent(id)}/decline`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            fleet: {
              kind: 'nullable',
              inner: {
                kind: 'object',
                fields: {
                  reported_breakdown: {
                    kind: 'nullable',
                    inner: {
                      kind: 'object',
                      fields: {
                        fuel: {
                          kind: 'nullable',
                          inner: {
                            kind: 'object',
                            fields: {
                              gross_amount_decimal: {
                                kind: 'nullable',
                                inner: {kind: 'decimal_string'},
                              },
                            },
                          },
                        },
                        non_fuel: {
                          kind: 'nullable',
                          inner: {
                            kind: 'object',
                            fields: {
                              gross_amount_decimal: {
                                kind: 'nullable',
                                inner: {kind: 'decimal_string'},
                              },
                            },
                          },
                        },
                        tax: {
                          kind: 'nullable',
                          inner: {
                            kind: 'object',
                            fields: {
                              local_amount_decimal: {
                                kind: 'nullable',
                                inner: {kind: 'decimal_string'},
                              },
                              national_amount_decimal: {
                                kind: 'nullable',
                                inner: {kind: 'decimal_string'},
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
            fuel: {
              kind: 'nullable',
              inner: {
                kind: 'object',
                fields: {
                  quantity_decimal: {
                    kind: 'nullable',
                    inner: {kind: 'decimal_string'},
                  },
                  unit_cost_decimal: {
                    kind: 'nullable',
                    inner: {kind: 'decimal_string'},
                  },
                },
              },
            },
            fuels: {
              kind: 'nullable',
              inner: {
                kind: 'array',
                element: {
                  kind: 'object',
                  fields: {
                    quantity_decimal: {
                      kind: 'nullable',
                      inner: {kind: 'decimal_string'},
                    },
                    unit_cost_decimal: {
                      kind: 'nullable',
                      inner: {kind: 'decimal_string'},
                    },
                  },
                },
              },
            },
            transactions: {
              kind: 'array',
              element: {
                kind: 'object',
                fields: {
                  purchase_details: {
                    kind: 'nullable',
                    inner: {
                      kind: 'object',
                      fields: {
                        fleet: {
                          kind: 'nullable',
                          inner: {
                            kind: 'object',
                            fields: {
                              reported_breakdown: {
                                kind: 'nullable',
                                inner: {
                                  kind: 'object',
                                  fields: {
                                    fuel: {
                                      kind: 'nullable',
                                      inner: {
                                        kind: 'object',
                                        fields: {
                                          gross_amount_decimal: {
                                            kind: 'nullable',
                                            inner: {kind: 'decimal_string'},
                                          },
                                        },
                                      },
                                    },
                                    non_fuel: {
                                      kind: 'nullable',
                                      inner: {
                                        kind: 'object',
                                        fields: {
                                          gross_amount_decimal: {
                                            kind: 'nullable',
                                            inner: {kind: 'decimal_string'},
                                          },
                                        },
                                      },
                                    },
                                    tax: {
                                      kind: 'nullable',
                                      inner: {
                                        kind: 'object',
                                        fields: {
                                          local_amount_decimal: {
                                            kind: 'nullable',
                                            inner: {kind: 'decimal_string'},
                                          },
                                          national_amount_decimal: {
                                            kind: 'nullable',
                                            inner: {kind: 'decimal_string'},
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
                        fuel: {
                          kind: 'nullable',
                          inner: {
                            kind: 'object',
                            fields: {
                              quantity_decimal: {
                                kind: 'nullable',
                                inner: {kind: 'decimal_string'},
                              },
                              unit_cost_decimal: {kind: 'decimal_string'},
                            },
                          },
                        },
                        fuels: {
                          kind: 'nullable',
                          inner: {
                            kind: 'array',
                            element: {
                              kind: 'object',
                              fields: {
                                quantity_decimal: {
                                  kind: 'nullable',
                                  inner: {kind: 'decimal_string'},
                                },
                                unit_cost_decimal: {kind: 'decimal_string'},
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
export interface Authorization {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'issuing.authorization';

  /**
   * The total amount that was authorized or rejected. This amount is in `currency` and in the [smallest currency unit](https://stripe.com/docs/currencies#zero-decimal). `amount` should be the same as `merchant_amount`, unless `currency` and `merchant_currency` are different.
   */
  amount: number;

  /**
   * Detailed breakdown of amount components. These amounts are denominated in `currency` and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).
   */
  amount_details: Authorization.AmountDetails | null;

  /**
   * Whether the authorization has been approved.
   */
  approved: boolean;

  /**
   * Details about ATM activity, such as the ATM name and location. Present only for ATM transactions (MCC 6011) on supported networks; null otherwise.
   */
  atm_data?: Authorization.AtmData | null;

  /**
   * How the card details were provided.
   */
  authorization_method: Authorization.AuthorizationMethod;

  balance_response?: Authorization.BalanceResponse;

  /**
   * List of balance transactions associated with this authorization.
   */
  balance_transactions: Array<BalanceTransaction>;

  /**
   * You can [create physical or virtual cards](https://docs.stripe.com/issuing) that are issued to cardholders.
   */
  card: Card;

  /**
   * Whether the card was present at the point of sale for the authorization.
   */
  card_presence: Authorization.CardPresence | null;

  /**
   * The cardholder to whom this authorization belongs.
   */
  cardholder: string | Cardholder | null;

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created: number;

  /**
   * Array of onchain crypto transactions linked to this resource.
   */
  crypto_transactions?: Array<Authorization.CryptoTransaction> | null;

  /**
   * The currency of the cardholder. This currency can be different from the currency presented at authorization and the `merchant_currency` field on this authorization. Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
   */
  currency: string;

  /**
   * Enriched merchant data for this authorization.
   */
  enriched_merchant_data?: Authorization.EnrichedMerchantData | null;

  /**
   * Fleet-specific information for authorizations using Fleet cards.
   */
  fleet: Authorization.Fleet | null;

  /**
   * Details about the flexible credential options for this authorization. This is only populated when enrolled to flex credentials
   */
  flexible_credential?: Authorization.FlexibleCredential | null;

  /**
   * Fraud challenges sent to the cardholder, if this authorization was declined for fraud risk reasons.
   */
  fraud_challenges?: Array<Authorization.FraudChallenge> | null;

  /**
   * Information about fuel that was purchased with this transaction. Typically this information is received from the merchant after the authorization has been approved and the fuel dispensed.
   */
  fuel: Authorization.Fuel | null;

  /**
   * Information about the list of fuel items that were purchased with this transaction. Typically this information is received from the merchant after the authorization has been approved and the fuel dispensed.
   */
  fuels?: Array<Authorization.Fuels> | null;

  /**
   * Details about the IIAS FSA/HSA healthcare amounts on this authorization.
   */
  healthcare?: Authorization.Healthcare | null;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * The total amount that was authorized or rejected. This amount is in the `merchant_currency` and in the [smallest currency unit](https://stripe.com/docs/currencies#zero-decimal). `merchant_amount` should be the same as `amount`, unless `merchant_currency` and `currency` are different.
   */
  merchant_amount: number;

  /**
   * The exchange rate used by the network to convert the `merchant_amount` to `amount`. The `merchant_amount` multiplied with this rate will equal to the `amount`.
   */
  merchant_amount_exchange_rate?: number | null;

  /**
   * The local currency that was presented to the cardholder for the authorization. This currency can be different from the cardholder currency and the `currency` field on this authorization. Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
   */
  merchant_currency: string;

  merchant_data: Authorization.MerchantData;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
   */
  metadata: Metadata;

  /**
   * Details about the authorization, such as identifiers, set by the card network.
   */
  network_data: Authorization.NetworkData | null;

  /**
   * The pending authorization request. This field will only be non-null during an `issuing_authorization.request` webhook.
   */
  pending_request: Authorization.PendingRequest | null;

  /**
   * The point-of-sale initiation condition. This is null when the card network did not provide one.
   */
  pos_condition?: Authorization.PosCondition | null;

  /**
   * Details about the authorization specific to product eligibility inquiries. This field is only populated for `product_eligibility_inquiry` type authorizations.
   */
  product_eligibility_inquiry?: Authorization.ProductEligibilityInquiry | null;

  /**
   * Redaction status of this authorization. If the authorization is not redacted, this field will be null.
   */
  redaction?: Authorization.Redaction | null;

  /**
   * History of every time a `pending_request` authorization was approved/declined, either by you directly or by Stripe (e.g. based on your spending_controls). If the merchant changes the authorization by performing an incremental authorization, you can look at this field to see the previous requests for the authorization. This field can be helpful in determining why a given authorization was approved/declined.
   */
  request_history: Array<Authorization.RequestHistory>;

  /**
   * The current status of the authorization in its lifecycle.
   */
  status: Authorization.Status;

  /**
   * Details about the cardholder verification outcome at the terminal.
   */
  terminal_data?: Authorization.TerminalData | null;

  /**
   * [Token](https://docs.stripe.com/api/issuing/tokens/object) object used for this authorization. If a network token was not used for this authorization, this field will be null.
   */
  token?: string | Token | null;

  token_details?: Authorization.TokenDetails;

  /**
   * List of [transactions](https://docs.stripe.com/api/issuing/transactions) associated with this authorization.
   */
  transactions: Array<Transaction>;

  /**
   * [Treasury](https://docs.stripe.com/api/treasury) details related to this authorization if it was created on a [FinancialAccount](https://docs.stripe.com/api/treasury/financial_accounts).
   */
  treasury?: Authorization.Treasury | null;

  /**
   * The type of the authorization, whether it is for a payment or another type.
   */
  type?: Authorization.Type;

  verification_data: Authorization.VerificationData;

  /**
   * Whether the authorization bypassed fraud risk checks because the cardholder has previously completed a fraud challenge on a similar high-risk authorization from the same merchant.
   */
  verified_by_fraud_challenge: boolean | null;

  /**
   * The digital wallet used for this transaction. One of `apple_pay`, `google_pay`, or `samsung_pay`. Will populate as `null` when no digital wallet was utilized.
   */
  wallet: string | null;
}
export namespace Authorization {
  export interface AmountDetails {
    /**
     * The fee charged by the ATM for the cash withdrawal.
     */
    atm_fee: number | null;

    /**
     * The amount of cash requested by the cardholder.
     */
    cashback_amount: number | null;
  }

  export interface AtmData {
    /**
     * The ATM location as provided by the card network, such as a street address or branch descriptor. Not a validated postal address.
     */
    location_descriptor?: string | null;

    /**
     * The ATM institution or operator name, label, or identifier as provided by the card network. Not guaranteed to be human-readable.
     */
    name_descriptor?: string | null;
  }

  export type AuthorizationMethod =
    | 'chip'
    | 'contactless'
    | 'keyed_in'
    | 'online'
    | 'swipe'
    | OtherString;

  export interface BalanceResponse {
    /**
     * The cardholder account type affected by this authorization.
     */
    account_type: BalanceResponse.AccountType;

    /**
     * The available balance or credit limit in the cardholder's account after the authorization, in the smallest currency unit.
     */
    available_balance: number;

    /**
     * The currency of the remaining balances in the cardholder's account after the authorization.
     */
    currency: string;

    /**
     * The current ledger balance or remaining credit amount in the cardholder's account after the authorization, in the smallest currency unit.
     */
    current_balance: number;
  }

  export type CardPresence = 'not_present' | 'present' | OtherString;

  export interface CryptoTransaction {
    /**
     * The confirmed crypto transaction details when `type` is `crypto_transaction_confirmed`; otherwise null.
     */
    crypto_transaction_confirmed: CryptoTransaction.CryptoTransactionConfirmed | null;

    /**
     * The failed crypto transaction details when `type` is `crypto_transaction_failed`; otherwise null.
     */
    crypto_transaction_failed: CryptoTransaction.CryptoTransactionFailed | null;

    /**
     * The crypto transaction variant for this array entry.
     */
    type: string;
  }

  export interface EnrichedMerchantData {
    /**
     * Additional details about the seller (grocery store, e-commerce website, and so on) where the card authorization happened.
     */
    merchant: EnrichedMerchantData.Merchant | null;

    /**
     * An array of third parties involved in the card authorization, when applicable.
     */
    third_parties: Array<EnrichedMerchantData.ThirdParty> | null;
  }

  export interface Fleet {
    /**
     * Answers to prompts presented to the cardholder at the point of sale. Prompted fields vary depending on the configuration of your physical fleet cards. Typical points of sale support only numeric entry.
     */
    cardholder_prompt_data: Fleet.CardholderPromptData | null;

    /**
     * The type of purchase.
     */
    purchase_type: Fleet.PurchaseType | null;

    /**
     * More information about the total amount. Typically this information is received from the merchant after the authorization has been approved and the fuel dispensed. This information is not guaranteed to be accurate as some merchants may provide unreliable data.
     */
    reported_breakdown: Fleet.ReportedBreakdown | null;

    /**
     * The type of fuel service.
     */
    service_type: Fleet.ServiceType | null;
  }

  export interface FlexibleCredential {
    /**
     * The authorization identifier of a prior product eligibility inquiry that selected the credential for this authorization, if exists.
     */
    product_eligibility_inquiry?: string | null;

    /**
     * Details about the eligible secondary credentials for this authorization.
     */
    secondary_credentials?: Array<FlexibleCredential.SecondaryCredential>;

    /**
     * The `key` of the selected secondary credential for this authorization. Null if the card's primary credential was selected.
     */
    selected_secondary?: string | null;
  }

  export interface FraudChallenge {
    /**
     * The method by which the fraud challenge was delivered to the cardholder.
     */
    channel: 'sms';

    /**
     * The status of the fraud challenge.
     */
    status: FraudChallenge.Status;

    /**
     * If the challenge is not deliverable, the reason why.
     */
    undeliverable_reason: FraudChallenge.UndeliverableReason | null;
  }

  export interface Fuel {
    /**
     * [Conexxus Payment System Product Code](https://www.conexxus.org/conexxus-payment-system-product-codes) identifying the primary fuel product purchased.
     */
    industry_product_code: string | null;

    /**
     * The quantity of `unit`s of fuel that was dispensed, represented as a decimal string with at most 12 decimal places.
     */
    quantity_decimal: Decimal | null;

    /**
     * The type of fuel that was purchased.
     */
    type: Fuel.Type | null;

    /**
     * The units for `quantity_decimal`.
     */
    unit: Fuel.Unit | null;

    /**
     * The cost in cents per each unit of fuel, represented as a decimal string with at most 12 decimal places.
     */
    unit_cost_decimal: Decimal | null;
  }

  export interface Fuels {
    /**
     * [Conexxus Payment System Product Code](https://www.conexxus.org/conexxus-payment-system-product-codes) identifying the primary fuel product purchased.
     */
    industry_product_code: string | null;

    /**
     * The quantity of `unit`s of fuel that was dispensed, represented as a decimal string with at most 12 decimal places.
     */
    quantity_decimal: Decimal | null;

    /**
     * The type of fuel that was purchased.
     */
    type: Fuels.Type | null;

    /**
     * The units for `quantity_decimal`.
     */
    unit: Fuels.Unit | null;

    /**
     * The cost in cents per each unit of fuel, represented as a decimal string with at most 12 decimal places.
     */
    unit_cost_decimal: Decimal | null;
  }

  export interface Healthcare {
    /**
     * Clinic and urgent care sub-amount for Visa only. Null if the merchant did not include this amount.
     */
    clinic_amount?: number | null;

    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    currency?: string;

    /**
     * Dental care sub-amount for Visa only. Null if the merchant did not include this amount.
     */
    dental_amount?: number | null;

    /**
     * Prescription drug sub-amount. Null if the merchant did not include this amount.
     */
    prescription_amount?: number | null;

    /**
     * The type of healthcare transaction. `medical` for FSA/HSA-eligible healthcare purchases; `transit_for_healthcare` for FSA/HSA-eligible transit for healthcare purchases.
     */
    purchase_type?: Healthcare.PurchaseType | null;

    /**
     * Total FSA/HSA-eligible amount in the smallest currency unit.
     */
    total_qualified_amount?: number;

    /**
     * IIAS verification status from the merchant terminal. For Visa, this value will always be iias_verified. Defaults to not_verified when the network does not provide IIAS status.
     */
    verification_status?: Healthcare.VerificationStatus;

    /**
     * Vision/optical sub-amount. Null if the merchant did not include this amount.
     */
    vision_amount?: number | null;
  }

  export interface MerchantData {
    /**
     * A categorization of the seller's type of business. See our [merchant categories guide](https://docs.stripe.com/issuing/merchant-categories) for a list of possible values.
     */
    category: string;

    /**
     * The merchant category code for the seller's business
     */
    category_code: string;

    /**
     * City where the seller is located
     */
    city: string | null;

    /**
     * Country where the seller is located
     */
    country: string | null;

    /**
     * Name of the seller
     */
    name: string | null;

    /**
     * Identifier assigned to the seller by the card network. Different card networks may assign different network_id fields to the same merchant.
     */
    network_id: string;

    /**
     * The identifier of the payment facilitator (PayFac) that processed this authorization, as assigned by the card network. Null when the transaction was not processed through a PayFac.
     */
    payment_facilitator_id?: string | null;

    /**
     * Postal code where the seller is located
     */
    postal_code: string | null;

    /**
     * State where the seller is located
     */
    state: string | null;

    /**
     * The identifier of the sub-merchant involved in this authorization, as assigned by the payment facilitator. Null when the transaction was not processed through a PayFac or when no sub-merchant ID was provided.
     */
    sub_merchant_id?: string | null;

    /**
     * The seller's tax identification number. Currently populated for French merchants only.
     */
    tax_id: string | null;

    /**
     * An ID assigned by the seller to the location of the sale.
     */
    terminal_id: string | null;

    /**
     * URL provided by the merchant on a 3DS request
     */
    url: string | null;
  }

  export interface NetworkData {
    /**
     * Country code of the acquirer assigned by the card network.
     */
    acquiring_institution_country?: string | null;

    /**
     * Identifier assigned to the acquirer by the card network. Sometimes this value is not provided by the network; in this case, the value will be `null`.
     */
    acquiring_institution_id: string | null;

    /**
     * Identifier assigned by the acquirer to track all messages related to this transaction.
     */
    retrieval_reference_number?: string | null;

    /**
     * The System Trace Audit Number (STAN) is a 6-digit identifier assigned by the acquirer. Prefer `network_data.transaction_id` if present, unless you have special requirements.
     */
    system_trace_audit_number: string | null;

    /**
     * Unique identifier for the authorization assigned by the card network used to match subsequent messages, disputes, and transactions.
     */
    transaction_id: string | null;
  }

  export interface PendingRequest {
    /**
     * The additional amount Stripe will hold if the authorization is approved, in the card's [currency](https://docs.stripe.com/api#issuing_authorization_object-pending-request-currency) and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).
     */
    amount: number;

    /**
     * Detailed breakdown of amount components. These amounts are denominated in `currency` and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).
     */
    amount_details: PendingRequest.AmountDetails | null;

    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    currency: string;

    /**
     * The total amount to be held for this authorization request.
     */
    hold_amount?: PendingRequest.HoldAmount | null;

    /**
     * Breakdown of the amounts contributing to hold_amount.
     */
    hold_amount_details?: PendingRequest.HoldAmountDetails | null;

    /**
     * If set `true`, you may provide [amount](https://docs.stripe.com/api/issuing/authorizations/approve#approve_issuing_authorization-amount) to approve a lower amount than requested. You can't approve more than the requested amount, except for [fuel dispenser status checks](https://docs.stripe.com/issuing/purchases/authorizations#fuel-dispenser-authorizations).
     */
    is_amount_controllable: boolean;

    /**
     * The amount the merchant is requesting to be authorized in the `merchant_currency`. The amount is in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).
     */
    merchant_amount: number;

    /**
     * The local currency the merchant is requesting to authorize.
     */
    merchant_currency: string;

    /**
     * The card network's estimate of the likelihood that an authorization is fraudulent. Takes on values between 1 and 99.
     */
    network_risk_score: number | null;
  }

  export type PosCondition =
    | 'account_verification'
    | 'card_not_present'
    | 'card_present'
    | 'e_commerce'
    | 'key_entered_pos'
    | 'other'
    | 'pin_entered'
    | 'recurring_or_moto';

  export interface ProductEligibilityInquiry {
    /**
     * The anticipated amount that merchants can send before a payment authorization, in the smallest currency unit.
     */
    anticipated_amount: number | null;

    /**
     * The currency of the anticipated amount that merchants can send before a payment authorization.
     */
    anticipated_currency: string | null;
  }

  export interface Redaction {
    /**
     * Indicates whether this object and its related objects have been redacted or not.
     */
    status: Redaction.Status;
  }

  export interface RequestHistory {
    /**
     * The `pending_request.amount` at the time of the request, presented in your card's currency and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). Stripe held this amount from your account to fund the authorization if the request was approved.
     */
    amount: number;

    /**
     * Detailed breakdown of amount components. These amounts are denominated in `currency` and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).
     */
    amount_details: RequestHistory.AmountDetails | null;

    /**
     * Whether this request was approved.
     */
    approved: boolean;

    /**
     * A code created by Stripe which is shared with the merchant to validate the authorization. This field will be populated if the authorization message was approved. The code typically starts with the letter "S", followed by a six-digit number. For example, "S498162". Please note that the code is not guaranteed to be unique across authorizations.
     */
    authorization_code: string | null;

    /**
     * Time at which the object was created. Measured in seconds since the Unix epoch.
     */
    created: number;

    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    currency: string;

    /**
     * The total amount that was held for this authorization request.
     */
    hold_amount?: RequestHistory.HoldAmount | null;

    /**
     * Breakdown of the amounts contributing to hold_amount.
     */
    hold_amount_details?: RequestHistory.HoldAmountDetails | null;

    /**
     * The `pending_request.merchant_amount` at the time of the request, presented in the `merchant_currency` and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).
     */
    merchant_amount: number;

    /**
     * The currency that was collected by the merchant and presented to the cardholder for the authorization. Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    merchant_currency: string;

    /**
     * Details about the authorization request, such as identifiers, set by the card network.
     */
    network_data?: RequestHistory.NetworkData | null;

    /**
     * The network-specific response code associated with the authorization decision for this authorization request. The value is a Visa or Mastercard response code depending on the network over which the authorization was routed.
     */
    network_response_code?: string | null;

    /**
     * The card network's estimate of the likelihood that an authorization is fraudulent. Takes on values between 1 and 99.
     */
    network_risk_score: number | null;

    /**
     * When an authorization is approved or declined by you or by Stripe, this field provides additional detail on the reason for the outcome.
     */
    reason: RequestHistory.Reason;

    /**
     * If the `request_history.reason` is `webhook_error` because the direct webhook response is invalid (for example, parsing errors or missing parameters), we surface a more detailed error message via this field.
     */
    reason_message: string | null;

    /**
     * Time when the card network received an authorization request from the acquirer in UTC. Referred to by networks as transmission time.
     */
    requested_at: number | null;
  }

  export type Status =
    | 'closed'
    | 'expired'
    | 'pending'
    | 'reversed'
    | OtherString;

  export interface TerminalData {
    /**
     * The method used to confirm the cardholder's identity.
     */
    cardholder_verification_result: TerminalData.CardholderVerificationResult | null;
  }

  export interface TokenDetails {
    /**
     * The card associated with this token.
     */
    card: string;

    /**
     * Time at which the object was created. Measured in seconds since the Unix epoch.
     */
    created: number;

    /**
     * The hashed ID derived from the device ID from the card network associated with the token.
     */
    device_fingerprint?: string;

    network_data?: TokenDetails.NetworkData;

    /**
     * The decision made during token provisioning.
     */
    provisioning_decision?: TokenDetails.ProvisioningDecision | null;

    /**
     * The type of the token, indicating how it is used.
     */
    token_type?: TokenDetails.TokenType | null;
  }

  export interface Treasury {
    /**
     * The array of [ReceivedCredits](https://docs.stripe.com/api/treasury/received_credits) associated with this authorization
     */
    received_credits: Array<string>;

    /**
     * The array of [ReceivedDebits](https://docs.stripe.com/api/treasury/received_debits) associated with this authorization
     */
    received_debits: Array<string>;

    /**
     * The Treasury [Transaction](https://docs.stripe.com/api/treasury/transactions) associated with this authorization
     */
    transaction: string | null;
  }

  export type Type =
    | 'balance_inquiry'
    | 'payment'
    | 'product_eligibility_inquiry'
    | OtherString;

  export interface VerificationData {
    /**
     * Whether the cardholder provided an address first line and if it matched the cardholder's `billing.address.line1`.
     */
    address_line1_check: VerificationData.AddressLine1Check;

    /**
     * Whether the cardholder provided a postal code and if it matched the cardholder's `billing.address.postal_code`.
     */
    address_postal_code_check: VerificationData.AddressPostalCodeCheck;

    /**
     * The exemption applied to this authorization.
     */
    authentication_exemption: VerificationData.AuthenticationExemption | null;

    /**
     * Whether the cardholder provided a CVC and if it matched Stripe's record.
     */
    cvc_check: VerificationData.CvcCheck;

    /**
     * Whether the cardholder provided an expiry date and if it matched Stripe's record.
     */
    expiry_check: VerificationData.ExpiryCheck;

    /**
     * The postal code submitted as part of the authorization used for postal code verification.
     */
    postal_code: string | null;

    /**
     * 3D Secure details.
     */
    three_d_secure: VerificationData.ThreeDSecure | null;
  }

  export namespace BalanceResponse {
    export type AccountType =
      | 'checking'
      | 'credit'
      | 'default'
      | 'other'
      | 'savings'
      | 'universal'
      | OtherString;
  }

  export namespace CryptoTransaction {
    export interface CryptoTransactionConfirmed {
      /**
       * The crypto amount for the confirmed transaction.
       */
      amount: string;

      /**
       * The upcharged MCC amount, if one was applied.
       */
      amount_mcc_upcharged: string | null;

      /**
       * The blockchain network for the confirmed transaction.
       */
      chain: string;

      /**
       * When the transaction was confirmed onchain.
       */
      confirmed_at: number;

      /**
       * The currency of the crypto transaction amount.
       */
      currency: string;

      /**
       * Fees associated with the transaction.
       */
      fees: Array<CryptoTransactionConfirmed.Fee>;

      /**
       * The source wallet address for the transaction.
       */
      from_address: string;

      /**
       * Memo metadata attached to the transaction, if present.
       */
      memo: string | null;

      /**
       * The destination wallet address for the transaction.
       */
      to_address: string;

      /**
       * The blockchain transaction hash.
       */
      transaction_hash: string;
    }

    export interface CryptoTransactionFailed {
      /**
       * The crypto amount for the failed transaction.
       */
      amount: string;

      /**
       * The upcharged MCC amount, if one was applied.
       */
      amount_mcc_upcharged: string | null;

      /**
       * The blockchain network for the failed transaction.
       */
      chain: string;

      /**
       * The currency of the crypto transaction amount.
       */
      currency: string;

      /**
       * When the transaction failed.
       */
      failed_at: number;

      /**
       * The reason the transaction failed.
       */
      failure_reason: string;

      /**
       * Fees associated with the transaction.
       */
      fees: Array<CryptoTransactionFailed.Fee>;

      /**
       * The source wallet address for the attempted transaction.
       */
      from_address: string;

      /**
       * Memo metadata attached to the transaction, if present.
       */
      memo: string | null;

      /**
       * The destination wallet address for the attempted transaction when one exists.
       */
      to_address: string | null;

      /**
       * The blockchain transaction hash when one exists.
       */
      transaction_hash: string | null;
    }

    export namespace CryptoTransactionConfirmed {
      export interface Fee {
        /**
         * The fee amount.
         */
        amount: string;

        /**
         * The fee currency.
         */
        currency: string;

        /**
         * The fee type.
         */
        type: string;
      }
    }

    export namespace CryptoTransactionFailed {
      export interface Fee {
        /**
         * The fee amount.
         */
        amount: string;

        /**
         * The fee currency.
         */
        currency: string;

        /**
         * The fee type.
         */
        type: string;
      }
    }
  }

  export namespace EnrichedMerchantData {
    export interface Merchant {
      data_sources: Array<'spade'>;

      industry: Merchant.Industry;

      /**
       * Location data of the seller.
       */
      location: Merchant.Location | null;

      /**
       * Image link to the seller's logo.
       */
      logo: string | null;

      /**
       * The name of the seller.
       */
      name: string | null;

      /**
       * Phone number of the seller.
       */
      phone: string | null;

      /**
       * If `spade` is a data source, this hash contains details provided by Spade.
       */
      spade: Merchant.Spade | null;

      /**
       * URL of the seller's website.
       */
      url: string | null;
    }

    export interface ThirdParty {
      data_sources: Array<'spade'>;

      /**
       * Image link to the third party's logo.
       */
      logo: string | null;

      /**
       * Name of the third party.
       */
      name: string | null;

      /**
       * If `spade` is a data source, this hash contains details provided by Spade.
       */
      spade: ThirdParty.Spade | null;

      /**
       * Category of the third party.
       */
      type: ThirdParty.Type;
    }

    export namespace Merchant {
      export interface Industry {
        /**
         * Most specific value of the seller's category.
         */
        id: Industry.Id;

        /**
         * Increasingly specific textual representations of the seller's category.
         */
        names: Array<string>;
      }

      export interface Location {
        /**
         * Address details of the seller.
         */
        address: Address | null;

        /**
         * Coordinates of the seller.
         */
        coordinates: Location.Coordinates | null;
      }

      export interface Spade {
        /**
         * Unified identifier for the seller.
         */
        counterparty_id: string | null;

        /**
         * Unified identifier for the seller's location.
         */
        location_id: string | null;
      }

      export namespace Industry {
        export type Id =
          | 'accessories'
          | 'accounting_and_bookkeeping'
          | 'acupuncture'
          | 'administrative_services'
          | 'adult_entertainment'
          | 'adult_retail'
          | 'advertising_and_marketing'
          | 'advertising_technology'
          | 'agricultural_technology'
          | 'agriculture_and_forestry'
          | 'airlines_and_aviation'
          | 'alternative_medicine'
          | 'alternative_rentals'
          | 'anesthesiologists'
          | 'antiques'
          | 'aquatic_transportation'
          | 'arcades_and_amusement_parks'
          | 'art_dealers_and_galleries'
          | 'arts_and_hobbies'
          | 'atms'
          | 'auctions'
          | 'auto_parts_and_supplies'
          | 'auto_smog_checks'
          | 'auto_tires'
          | 'auto_transmission'
          | 'automotive_dealerships'
          | 'automotive_retail'
          | 'automotive_services'
          | 'bakeries'
          | 'banking_and_finance'
          | 'bars'
          | 'beauty_spas_and_salons'
          | 'beer_wine_and_spirits'
          | 'benefits'
          | 'bicycles'
          | 'billiards_and_pool'
          | 'biotechnology'
          | 'blood_banks_and_centers'
          | 'boat_dealers'
          | 'bookstores'
          | 'bowling'
          | 'breweries_distilleries_and_wineries'
          | 'business_brokers_and_franchises'
          | 'business_services'
          | 'butchers'
          | 'buy_now_pay_later'
          | 'cafes'
          | 'candy_shops'
          | 'cannabis_dispensary'
          | 'car_appraisers'
          | 'car_wash_and_detail'
          | 'cardiologists'
          | 'cards_and_stationery'
          | 'casinos_and_gambling'
          | 'catering'
          | 'charity'
          | 'childcare'
          | 'children_s_clothing'
          | 'children_s_retail'
          | 'chiropractors'
          | 'circuses_and_carnivals'
          | 'cleaning'
          | 'clothing_and_accessories'
          | 'clothing_services'
          | 'commercial_supplies'
          | 'communication_software'
          | 'computers_and_electronics'
          | 'construction_and_home_improvement'
          | 'construction_supplies'
          | 'contractors'
          | 'convenience_stores'
          | 'cosmetics'
          | 'costumes'
          | 'counseling_and_therapy'
          | 'couriers'
          | 'coworking_spaces'
          | 'creative'
          | 'creative_software'
          | 'credit_reporting'
          | 'crm'
          | 'crowdfunding'
          | 'cryptocurrency'
          | 'dance_halls_and_saloons'
          | 'delivery_services'
          | 'dentists'
          | 'department_stores'
          | 'dermatologists'
          | 'design_technology'
          | 'developer_tools'
          | 'digital_money_movement'
          | 'discount_stores'
          | 'education'
          | 'educational_technology'
          | 'electric_vehicle_charging'
          | 'emergency_services'
          | 'employment_services'
          | 'enterprise_software'
          | 'entertainment'
          | 'ents'
          | 'environmental_technology'
          | 'equipment_rentals'
          | 'events_and_event_planning'
          | 'eyewear'
          | 'fairgrounds_and_rodeos'
          | 'family_medicine'
          | 'fast_food'
          | 'fertility'
          | 'financial_management_software'
          | 'financial_planning_and_investments'
          | 'financial_technology'
          | 'fishmongers'
          | 'flea_markets'
          | 'fleet'
          | 'florists'
          | 'food_and_drink'
          | 'food_delivery_services'
          | 'food_trucks'
          | 'fuel_dealers'
          | 'funeral_services'
          | 'furniture'
          | 'gas_stations'
          | 'gastroenterologists'
          | 'general_goods'
          | 'general_surgery'
          | 'gift_and_novelty'
          | 'government'
          | 'grocery_delivery_services'
          | 'gyms_health_and_fitness_centers'
          | 'hair_removal'
          | 'hair_salons_and_barbers'
          | 'hardware'
          | 'hardware_and_home_improvement'
          | 'hospitals_clinics_and_medical_centers'
          | 'household_services'
          | 'hr_platform'
          | 'immigration'
          | 'import_and_export'
          | 'industrial_and_energy'
          | 'inflight_internet_and_entertainment'
          | 'insurance'
          | 'internal_medicine'
          | 'internet'
          | 'jewelry_and_watches'
          | 'landmarks'
          | 'laundry_and_garment_services'
          | 'lawn_and_garden'
          | 'legal_services'
          | 'legal_technology'
          | 'lending'
          | 'lingerie'
          | 'lodging'
          | 'luggage'
          | 'maintenance_and_repair'
          | 'manicures_and_pedicures'
          | 'manufacturing'
          | 'marina'
          | 'marine_supplies'
          | 'marketing_software'
          | 'massage_clinics_and_therapists'
          | 'media'
          | 'medical_and_healthcare_services'
          | 'medical_supplies_and_labs'
          | 'men_s_clothing'
          | 'mental_health_professionals'
          | 'mobile_applications'
          | 'motorcycle_moped_and_scooter_repair'
          | 'museums'
          | 'musical_instruments'
          | 'neurologists'
          | 'news_and_magazines'
          | 'newsstands'
          | 'nutritionists'
          | 'obstetricians_and_gynecologists'
          | 'office_supplies'
          | 'oil_and_gas'
          | 'oncologists'
          | 'online_marketplace'
          | 'ophthalmologists'
          | 'optometrists'
          | 'organizations'
          | 'orthopedic_surgeons'
          | 'other'
          | 'outlets'
          | 'packaging'
          | 'paper'
          | 'parking'
          | 'parks_and_outdoors'
          | 'party_centers'
          | 'pathologists'
          | 'pawn_shops'
          | 'pediatricians'
          | 'pet_grooming'
          | 'pet_services'
          | 'pets'
          | 'pharmacies'
          | 'photography'
          | 'physical_therapy'
          | 'piercings'
          | 'plastic_surgeons'
          | 'podiatrists'
          | 'pregnancy_and_sexual_health'
          | 'professional_services'
          | 'property_management'
          | 'psychiatrists'
          | 'psychics_and_astrologers'
          | 'psychologists'
          | 'public_services'
          | 'public_transportation'
          | 'publishing_software'
          | 'radiologists'
          | 'rails'
          | 'real_estate'
          | 'recreation'
          | 'religious'
          | 'renewable_energy'
          | 'respiratory'
          | 'restaurants'
          | 'retail'
          | 'ride_shares'
          | 'sales_enablement_software'
          | 'security_and_privacy'
          | 'security_and_safety'
          | 'services'
          | 'shipping_and_freight'
          | 'shoes'
          | 'skin_care'
          | 'social_clubs'
          | 'software'
          | 'software_engineering'
          | 'spas'
          | 'specialist_physicans'
          | 'specialty_clothing_and_accessories'
          | 'specialty_foods'
          | 'specialty_groceries'
          | 'specialty_retail'
          | 'sporting_goods'
          | 'storage'
          | 'streaming_services'
          | 'supermarkets_and_grocery_stores'
          | 'swimwear'
          | 'tailors'
          | 'tanning_salons'
          | 'tattoos'
          | 'taxes'
          | 'taxi_and_limousines'
          | 'technology'
          | 'telecommunications'
          | 'television'
          | 'textiles'
          | 'theater_and_cinema'
          | 'tickets_and_reservations'
          | 'tobacco_smoke_and_vape_shops'
          | 'tolls_and_fees'
          | 'tourist_information_and_services'
          | 'towing_and_roadside_assistance'
          | 'toy_stores'
          | 'transportation'
          | 'travel'
          | 'travel_services'
          | 'travel_software'
          | 'urologists'
          | 'utilities'
          | 'vehicle_rentals'
          | 'vending_machine'
          | 'venues'
          | 'veterinarians'
          | 'video_games'
          | 'vintage_and_thrift'
          | 'warehouses_and_wholesale_stores'
          | 'water_and_waste_management_services'
          | 'web_infrastructure'
          | 'wedding_and_bridal'
          | 'women_s_clothing'
          | 'zoos_and_aquariums'
          | OtherString;
      }

      export namespace Location {
        export interface Coordinates {
          /**
           * Latitude of the seller's location.
           */
          latitude: number | null;

          /**
           * Longitude of the seller's location.
           */
          longitude: number | null;
        }
      }
    }

    export namespace ThirdParty {
      export interface Spade {
        /**
         * Unified identifier for the third party.
         */
        third_party_id: string | null;
      }

      export type Type =
        | 'buy_now_pay_later'
        | 'delivery_service'
        | 'marketplace'
        | 'other'
        | 'payment_processor'
        | 'platform'
        | OtherString;
    }
  }

  export namespace Fleet {
    export interface CardholderPromptData {
      /**
       * [Deprecated] An alphanumeric ID, though typical point of sales only support numeric entry. The card program can be configured to prompt for a vehicle ID, driver ID, or generic ID.
       * @deprecated
       */
      alphanumeric_id: string | null;

      /**
       * Driver ID.
       */
      driver_id: string | null;

      /**
       * Odometer reading.
       */
      odometer: number | null;

      /**
       * An alphanumeric ID. This field is used when a vehicle ID, driver ID, or generic ID is entered by the cardholder, but the merchant or card network did not specify the prompt type.
       */
      unspecified_id: string | null;

      /**
       * User ID.
       */
      user_id: string | null;

      /**
       * Vehicle number.
       */
      vehicle_number: string | null;
    }

    export type PurchaseType =
      | 'fuel_and_non_fuel_purchase'
      | 'fuel_purchase'
      | 'non_fuel_purchase'
      | OtherString;

    export interface ReportedBreakdown {
      /**
       * Breakdown of fuel portion of the purchase.
       */
      fuel: ReportedBreakdown.Fuel | null;

      /**
       * Breakdown of non-fuel portion of the purchase.
       */
      non_fuel: ReportedBreakdown.NonFuel | null;

      /**
       * Information about tax included in this transaction.
       */
      tax: ReportedBreakdown.Tax | null;
    }

    export type ServiceType =
      | 'full_service'
      | 'non_fuel_transaction'
      | 'self_service'
      | OtherString;

    export namespace ReportedBreakdown {
      export interface Fuel {
        /**
         * Gross fuel amount that should equal Fuel Quantity multiplied by Fuel Unit Cost, inclusive of taxes.
         */
        gross_amount_decimal: Decimal | null;
      }

      export interface NonFuel {
        /**
         * Gross non-fuel amount that should equal the sum of the line items, inclusive of taxes.
         */
        gross_amount_decimal: Decimal | null;
      }

      export interface Tax {
        /**
         * Amount of state or provincial Sales Tax included in the transaction amount. `null` if not reported by merchant or not subject to tax.
         */
        local_amount_decimal: Decimal | null;

        /**
         * Amount of national Sales Tax or VAT included in the transaction amount. `null` if not reported by merchant or not subject to tax.
         */
        national_amount_decimal: Decimal | null;
      }
    }
  }

  export namespace FlexibleCredential {
    export interface SecondaryCredential {
      /**
       * The funding source that this credential can support.
       */
      funding?: SecondaryCredential.Funding;

      /**
       * Unique reference of this credential within this array.
       */
      key?: string;
    }

    export namespace SecondaryCredential {
      export type Funding = 'credit' | 'debit' | 'prepaid' | OtherString;
    }
  }

  export namespace FraudChallenge {
    export type Status =
      | 'expired'
      | 'pending'
      | 'rejected'
      | 'undeliverable'
      | 'verified'
      | OtherString;

    export type UndeliverableReason =
      | 'no_phone_number'
      | 'unsupported_phone_number'
      | OtherString;
  }

  export namespace Fuel {
    export type Type =
      | 'diesel'
      | 'other'
      | 'unleaded_plus'
      | 'unleaded_regular'
      | 'unleaded_super'
      | OtherString;

    export type Unit =
      | 'charging_minute'
      | 'imperial_gallon'
      | 'kilogram'
      | 'kilowatt_hour'
      | 'liter'
      | 'other'
      | 'pound'
      | 'us_gallon'
      | OtherString;
  }

  export namespace Fuels {
    export type Type =
      | 'diesel'
      | 'other'
      | 'unleaded_plus'
      | 'unleaded_regular'
      | 'unleaded_super'
      | OtherString;

    export type Unit =
      | 'charging_minute'
      | 'imperial_gallon'
      | 'kilogram'
      | 'kilowatt_hour'
      | 'liter'
      | 'other'
      | 'pound'
      | 'us_gallon'
      | OtherString;
  }

  export namespace Healthcare {
    export type PurchaseType = 'medical' | 'transit_for_healthcare';

    export type VerificationStatus =
      | 'iias_merchant_exempt'
      | 'iias_merchant_not_certified'
      | 'iias_verified'
      | 'not_verified';
  }

  export namespace PendingRequest {
    export interface AmountDetails {
      /**
       * The fee charged by the ATM for the cash withdrawal.
       */
      atm_fee: number | null;

      /**
       * The amount of cash requested by the cardholder.
       */
      cashback_amount: number | null;
    }

    export interface HoldAmount {
      /**
       * Three-letter ISO currency code.
       */
      currency: string;

      /**
       * The amount in the smallest currency unit.
       */
      value: number;
    }

    export interface HoldAmountDetails {
      /**
       * Advisory estimate of total fees for this authorization request.
       */
      estimated_fee: HoldAmountDetails.EstimatedFee | null;

      /**
       * Per-fee-type breakdown of the estimated fees for this authorization request.
       */
      estimated_fee_details: Array<HoldAmountDetails.EstimatedFeeDetail> | null;

      network: HoldAmountDetails.Network;

      /**
       * The reserve amount held for this authorization. Present for certain MCCs that may have overcaptures.
       */
      reserve: HoldAmountDetails.Reserve | null;
    }

    export namespace HoldAmountDetails {
      export interface EstimatedFee {
        /**
         * Three-letter ISO currency code.
         */
        currency: string;

        /**
         * The amount in the smallest currency unit.
         */
        value: number;
      }

      export interface EstimatedFeeDetail {
        amount: EstimatedFeeDetail.Amount;

        charged_by: EstimatedFeeDetail.ChargedBy;

        /**
         * The category of this fee.
         */
        type: string;
      }

      export interface Network {
        /**
         * Three-letter ISO currency code.
         */
        currency: string;

        /**
         * The amount in the smallest currency unit.
         */
        value: number;
      }

      export interface Reserve {
        /**
         * Three-letter ISO currency code.
         */
        currency: string;

        /**
         * The amount in the smallest currency unit.
         */
        value: number;
      }

      export namespace EstimatedFeeDetail {
        export interface Amount {
          /**
           * Three-letter ISO currency code.
           */
          currency: string;

          /**
           * The amount in the smallest currency unit.
           */
          value: number;
        }

        export interface ChargedBy {
          /**
           * Details for a fee charged by a Connect application.
           */
          application: ChargedBy.Application | null;

          /**
           * The type of entity that charged this fee.
           */
          type: string;
        }

        export namespace ChargedBy {
          export interface Application {
            /**
             * Human-readable product name.
             */
            feature_name: string;
          }
        }
      }
    }
  }

  export namespace Redaction {
    export type Status = 'processing' | 'redacted' | 'validated' | OtherString;
  }

  export namespace RequestHistory {
    export interface AmountDetails {
      /**
       * The fee charged by the ATM for the cash withdrawal.
       */
      atm_fee: number | null;

      /**
       * The amount of cash requested by the cardholder.
       */
      cashback_amount: number | null;
    }

    export interface HoldAmount {
      /**
       * Three-letter ISO currency code.
       */
      currency: string;

      /**
       * The amount in the smallest currency unit.
       */
      value: number;
    }

    export interface HoldAmountDetails {
      /**
       * Advisory estimate of total fees for this authorization request.
       */
      estimated_fee: HoldAmountDetails.EstimatedFee | null;

      /**
       * Per-fee-type breakdown of the estimated fees for this authorization request.
       */
      estimated_fee_details: Array<HoldAmountDetails.EstimatedFeeDetail> | null;

      network: HoldAmountDetails.Network;

      /**
       * The reserve amount held for this authorization. Present for certain MCCs that may have overcaptures.
       */
      reserve: HoldAmountDetails.Reserve | null;
    }

    export interface NetworkData {
      /**
       * Mastercard identifier for each authorization request.
       */
      trace_id: NetworkData.TraceId | null;
    }

    export type Reason =
      | 'account_disabled'
      | 'card_active'
      | 'card_canceled'
      | 'card_expired'
      | 'card_inactive'
      | 'cardholder_blocked'
      | 'cardholder_inactive'
      | 'cardholder_verification_required'
      | 'insecure_authorization_method'
      | 'insufficient_funds'
      | 'network_fallback'
      | 'not_allowed'
      | 'pin_blocked'
      | 'spending_controls'
      | 'stripe_internal_error'
      | 'suspected_fraud'
      | 'verification_failed'
      | 'webhook_approved'
      | 'webhook_declined'
      | 'webhook_error'
      | 'webhook_timeout'
      | OtherString;

    export namespace HoldAmountDetails {
      export interface EstimatedFee {
        /**
         * Three-letter ISO currency code.
         */
        currency: string;

        /**
         * The amount in the smallest currency unit.
         */
        value: number;
      }

      export interface EstimatedFeeDetail {
        amount: EstimatedFeeDetail.Amount;

        charged_by: EstimatedFeeDetail.ChargedBy;

        /**
         * The category of this fee.
         */
        type: string;
      }

      export interface Network {
        /**
         * Three-letter ISO currency code.
         */
        currency: string;

        /**
         * The amount in the smallest currency unit.
         */
        value: number;
      }

      export interface Reserve {
        /**
         * Three-letter ISO currency code.
         */
        currency: string;

        /**
         * The amount in the smallest currency unit.
         */
        value: number;
      }

      export namespace EstimatedFeeDetail {
        export interface Amount {
          /**
           * Three-letter ISO currency code.
           */
          currency: string;

          /**
           * The amount in the smallest currency unit.
           */
          value: number;
        }

        export interface ChargedBy {
          /**
           * Details for a fee charged by a Connect application.
           */
          application: ChargedBy.Application | null;

          /**
           * The type of entity that charged this fee.
           */
          type: string;
        }

        export namespace ChargedBy {
          export interface Application {
            /**
             * Human-readable product name.
             */
            feature_name: string;
          }
        }
      }
    }

    export namespace NetworkData {
      export interface TraceId {
        /**
         * The unique reference number within the specified financial network on the specified network date.
         */
        banknet_reference_number: string | null;

        /**
         * The identifier of the program or service.
         */
        financial_network_code: string | null;

        /**
         * The card network's record date for this authorization.
         */
        network_date: string | null;
      }
    }
  }

  export namespace TerminalData {
    export type CardholderVerificationResult =
      | 'failed'
      | 'none'
      | 'pin'
      | 'pin_and_signature'
      | 'signature'
      | 'unknown'
      | OtherString;
  }

  export namespace TokenDetails {
    export interface NetworkData {
      device?: NetworkData.Device;

      mastercard?: NetworkData.Mastercard;

      /**
       * The card network for this token.
       */
      type: NetworkData.Type;

      visa?: NetworkData.Visa;

      wallet_provider?: NetworkData.WalletProvider;
    }

    export type ProvisioningDecision =
      | 'approve'
      | 'approve_pending_id_and_v'
      | 'decline'
      | OtherString;

    export type TokenType =
      | 'card_on_file'
      | 'cloud_based'
      | 'commerce_platform'
      | 'commercial_virtual_account'
      | 'secure_element'
      | 'static_credential'
      | OtherString;

    export namespace NetworkData {
      export interface Device {
        /**
         * An identifier for the device used during wallet provisioning.
         */
        device_id?: string | null;

        /**
         * The IP address of the device at provisioning time.
         */
        ip_address?: string;

        /**
         * The ISO 639-1 language code of the device associated with the tokenization request.
         */
        language?: Device.Language;

        /**
         * The phone number of the device used for tokenization.
         */
        phone_number?: string;
      }

      export interface Mastercard {
        /**
         * A unique reference ID from the network to represent the card account number.
         */
        card_reference_id?: string;

        /**
         * The network-unique identifier for the token.
         */
        token_reference_id: string;

        /**
         * The ID of the entity requesting tokenization.
         */
        token_requestor_id: string;
      }

      export type Type = 'mastercard' | 'visa' | OtherString;

      export interface Visa {
        /**
         * A unique reference ID from the network to represent the card account number.
         */
        card_reference_id?: string;

        /**
         * The network's recommendation to Stripe for this token activation request.
         */
        token_decision_recommendation?: Visa.TokenDecisionRecommendation | null;

        /**
         * The network-unique identifier for the token.
         */
        token_reference_id: string;

        /**
         * The ID of the entity requesting tokenization.
         */
        token_requestor_id: string;

        /**
         * Degree of risk associated with the token between `01` and `99`, with higher number indicating higher risk. A `00` value indicates the token was not scored by Visa.
         */
        token_risk_score?: string;

        /**
         * The ID of the token service provider, specific to Visa.
         */
        token_service_provider_id?: string | null;
      }

      export interface WalletProvider {
        /**
         * An evaluation on the trustworthiness of the wallet account between 1 and 5. A higher score indicates more trustworthy.
         */
        account_trust_score?: number;

        /**
         * The method used for tokenizing a card.
         */
        card_number_source?: WalletProvider.CardNumberSource;

        /**
         * An evaluation on the trustworthiness of the device. A higher score indicates more trustworthy.
         */
        device_trust_score?: number;

        /**
         * The reasons for suggested tokenization given by the card network.
         */
        reason_codes?: Array<WalletProvider.ReasonCode>;

        /**
         * The recommendation on responding to the tokenization request.
         */
        suggested_decision?: WalletProvider.SuggestedDecision;
      }

      export namespace Device {
        export type Language =
          | 'aa'
          | 'ab'
          | 'ae'
          | 'af'
          | 'ak'
          | 'am'
          | 'an'
          | 'ar'
          | 'as'
          | 'av'
          | 'ay'
          | 'az'
          | 'ba'
          | 'be'
          | 'bg'
          | 'bi'
          | 'bm'
          | 'bn'
          | 'bo'
          | 'br'
          | 'bs'
          | 'ca'
          | 'ce'
          | 'ch'
          | 'co'
          | 'cr'
          | 'cs'
          | 'cu'
          | 'cv'
          | 'cy'
          | 'da'
          | 'de'
          | 'dv'
          | 'dz'
          | 'ee'
          | 'el'
          | 'en'
          | 'eo'
          | 'es'
          | 'et'
          | 'eu'
          | 'fa'
          | 'ff'
          | 'fi'
          | 'fj'
          | 'fo'
          | 'fr'
          | 'fy'
          | 'ga'
          | 'gd'
          | 'gl'
          | 'gn'
          | 'gu'
          | 'gv'
          | 'ha'
          | 'he'
          | 'hi'
          | 'ho'
          | 'hr'
          | 'ht'
          | 'hu'
          | 'hy'
          | 'hz'
          | 'ia'
          | 'id'
          | 'ie'
          | 'ig'
          | 'ii'
          | 'ik'
          | 'io'
          | 'is'
          | 'it'
          | 'iu'
          | 'ja'
          | 'jv'
          | 'ka'
          | 'kg'
          | 'ki'
          | 'kj'
          | 'kk'
          | 'kl'
          | 'km'
          | 'kn'
          | 'ko'
          | 'kr'
          | 'ks'
          | 'ku'
          | 'kv'
          | 'kw'
          | 'ky'
          | 'la'
          | 'lb'
          | 'lg'
          | 'li'
          | 'ln'
          | 'lo'
          | 'lt'
          | 'lu'
          | 'lv'
          | 'mg'
          | 'mh'
          | 'mi'
          | 'mk'
          | 'ml'
          | 'mn'
          | 'mr'
          | 'ms'
          | 'mt'
          | 'my'
          | 'na'
          | 'nb'
          | 'nd'
          | 'ne'
          | 'ng'
          | 'nl'
          | 'nn'
          | 'no'
          | 'nr'
          | 'nv'
          | 'ny'
          | 'oc'
          | 'oj'
          | 'om'
          | 'or'
          | 'os'
          | 'pa'
          | 'pi'
          | 'pl'
          | 'ps'
          | 'pt'
          | 'qu'
          | 'rm'
          | 'rn'
          | 'ro'
          | 'ru'
          | 'rw'
          | 'sa'
          | 'sc'
          | 'sd'
          | 'se'
          | 'sg'
          | 'si'
          | 'sk'
          | 'sl'
          | 'sm'
          | 'sn'
          | 'so'
          | 'sq'
          | 'sr'
          | 'ss'
          | 'st'
          | 'su'
          | 'sv'
          | 'sw'
          | 'ta'
          | 'te'
          | 'tg'
          | 'th'
          | 'ti'
          | 'tk'
          | 'tl'
          | 'tn'
          | 'to'
          | 'tr'
          | 'ts'
          | 'tt'
          | 'tw'
          | 'ty'
          | 'ug'
          | 'uk'
          | 'ur'
          | 'uz'
          | 've'
          | 'vi'
          | 'vo'
          | 'wa'
          | 'wo'
          | 'xh'
          | 'yi'
          | 'yo'
          | 'za'
          | 'zh'
          | 'zu'
          | OtherString;
      }

      export namespace Visa {
        export type TokenDecisionRecommendation =
          | 'approve'
          | 'decline'
          | 'recommend_id_and_v'
          | OtherString;
      }

      export namespace WalletProvider {
        export type CardNumberSource =
          | 'app'
          | 'manual'
          | 'on_file'
          | 'other'
          | OtherString;

        export type ReasonCode =
          | 'account_card_too_new'
          | 'account_recently_changed'
          | 'account_too_new'
          | 'account_too_new_since_launch'
          | 'additional_device'
          | 'data_expired'
          | 'defer_id_v_decision'
          | 'device_recently_lost'
          | 'good_activity_history'
          | 'has_suspended_tokens'
          | 'high_risk'
          | 'inactive_account'
          | 'long_account_tenure'
          | 'low_account_score'
          | 'low_device_score'
          | 'low_phone_number_score'
          | 'network_service_error'
          | 'outside_home_territory'
          | 'provisioning_cardholder_mismatch'
          | 'provisioning_device_and_cardholder_mismatch'
          | 'provisioning_device_mismatch'
          | 'same_device_no_prior_authentication'
          | 'same_device_successful_prior_authentication'
          | 'software_update'
          | 'suspicious_activity'
          | 'too_many_different_cardholders'
          | 'too_many_recent_attempts'
          | 'too_many_recent_tokens'
          | OtherString;

        export type SuggestedDecision =
          | 'approve'
          | 'decline'
          | 'require_auth'
          | OtherString;
      }
    }
  }

  export namespace VerificationData {
    export type AddressLine1Check =
      | 'match'
      | 'mismatch'
      | 'not_provided'
      | OtherString;

    export type AddressPostalCodeCheck =
      | 'match'
      | 'mismatch'
      | 'not_provided'
      | OtherString;

    export interface AuthenticationExemption {
      /**
       * The entity that requested the exemption, either the acquiring merchant or the Issuing user.
       */
      claimed_by: AuthenticationExemption.ClaimedBy;

      /**
       * The specific exemption claimed for this authorization.
       */
      type: AuthenticationExemption.Type;
    }

    export type CvcCheck = 'match' | 'mismatch' | 'not_provided' | OtherString;

    export type ExpiryCheck =
      | 'match'
      | 'mismatch'
      | 'not_provided'
      | OtherString;

    export interface ThreeDSecure {
      /**
       * The outcome of the 3D Secure authentication request.
       */
      result: ThreeDSecure.Result;
    }

    export namespace AuthenticationExemption {
      export type ClaimedBy = 'acquirer' | 'issuer' | OtherString;

      export type Type =
        | 'low_value_transaction'
        | 'transaction_risk_analysis'
        | 'unknown'
        | OtherString;
    }

    export namespace ThreeDSecure {
      export type Result =
        | 'attempt_acknowledged'
        | 'authenticated'
        | 'failed'
        | 'required'
        | OtherString;
    }
  }
}
export namespace Issuing {
  export interface AuthorizationRetrieveParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
export namespace Issuing {
  export interface AuthorizationUpdateParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
     */
    metadata?: Emptyable<MetadataParam>;
  }
}
export namespace Issuing {
  export interface AuthorizationListParams extends PaginationParams {
    /**
     * Only return authorizations that belong to the given card.
     */
    card?: string;

    /**
     * Only return authorizations that belong to the given cardholder.
     */
    cardholder?: string;

    /**
     * Only return authorizations that were created during the given date interval.
     */
    created?: RangeQueryParam | number;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * Only return authorizations with the given status. One of `pending`, `closed`, or `reversed`.
     */
    status?: AuthorizationListParams.Status;
  }

  export namespace AuthorizationListParams {
    export type Status =
      | 'closed'
      | 'expired'
      | 'pending'
      | 'reversed'
      | OtherString;
  }
}
export namespace Issuing {
  export interface AuthorizationApproveParams {
    /**
     * If the authorization's `pending_request.is_amount_controllable` property is `true`, you may provide this value to approve a lower amount than `pending_request.amount`. Must be positive (use [`decline`](https://docs.stripe.com/api/issuing/authorizations/decline) to decline an authorization request). If you provide a higher amount, Stripe approves the requested amount, except for [fuel dispenser status checks](https://docs.stripe.com/issuing/purchases/authorizations#fuel-dispenser-authorizations).
     */
    amount?: number;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
     */
    metadata?: Emptyable<MetadataParam>;
  }
}
export namespace Issuing {
  export interface AuthorizationDeclineParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
     */
    metadata?: Emptyable<MetadataParam>;
  }
}
