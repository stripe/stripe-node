// File generated from our OpenAPI spec

import {StripeResource} from '../../../StripeResource.js';
import {Authorization} from './../../Issuing/Authorizations.js';
import {OtherString, Decimal} from '../../../shared.js';
import {RequestOptions, Response} from '../../../lib.js';

export class AuthorizationResource extends StripeResource {
  /**
   * Create an Authorization in a sandbox.
   */
  create(
    params: TestHelpers.Issuing.AuthorizationCreateParams,
    options?: RequestOptions
  ): Promise<Response<Authorization>> {
    return this._makeRequest(
      'POST',
      '/v1/test_helpers/issuing/authorizations',
      params,
      options,
      {
        requestSchema: {
          kind: 'object',
          fields: {
            fleet: {
              kind: 'object',
              fields: {
                reported_breakdown: {
                  kind: 'object',
                  fields: {
                    fuel: {
                      kind: 'object',
                      fields: {gross_amount_decimal: {kind: 'decimal_string'}},
                    },
                    non_fuel: {
                      kind: 'object',
                      fields: {gross_amount_decimal: {kind: 'decimal_string'}},
                    },
                    tax: {
                      kind: 'object',
                      fields: {
                        local_amount_decimal: {kind: 'decimal_string'},
                        national_amount_decimal: {kind: 'decimal_string'},
                      },
                    },
                  },
                },
              },
            },
            fuel: {
              kind: 'object',
              fields: {
                quantity_decimal: {kind: 'decimal_string'},
                unit_cost_decimal: {kind: 'decimal_string'},
              },
            },
          },
        },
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
   * Capture an Authorization in a sandbox.
   */
  capture(
    id: string,
    params?: TestHelpers.Issuing.AuthorizationCaptureParams,
    options?: RequestOptions
  ): Promise<Response<Authorization>> {
    return this._makeRequest(
      'POST',
      `/v1/test_helpers/issuing/authorizations/${encodeURIComponent(
        id
      )}/capture`,
      params,
      options,
      {
        requestSchema: {
          kind: 'object',
          fields: {
            purchase_details: {
              kind: 'object',
              fields: {
                fleet: {
                  kind: 'object',
                  fields: {
                    reported_breakdown: {
                      kind: 'object',
                      fields: {
                        fuel: {
                          kind: 'object',
                          fields: {
                            gross_amount_decimal: {kind: 'decimal_string'},
                          },
                        },
                        non_fuel: {
                          kind: 'object',
                          fields: {
                            gross_amount_decimal: {kind: 'decimal_string'},
                          },
                        },
                        tax: {
                          kind: 'object',
                          fields: {
                            local_amount_decimal: {kind: 'decimal_string'},
                            national_amount_decimal: {kind: 'decimal_string'},
                          },
                        },
                      },
                    },
                  },
                },
                fuel: {
                  kind: 'object',
                  fields: {
                    quantity_decimal: {kind: 'decimal_string'},
                    unit_cost_decimal: {kind: 'decimal_string'},
                  },
                },
                receipt: {
                  kind: 'array',
                  element: {
                    kind: 'object',
                    fields: {quantity: {kind: 'decimal_string'}},
                  },
                },
              },
            },
          },
        },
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
   * Expire an Authorization in a sandbox.
   */
  expire(
    id: string,
    params?: TestHelpers.Issuing.AuthorizationExpireParams,
    options?: RequestOptions
  ): Promise<Response<Authorization>> {
    return this._makeRequest(
      'POST',
      `/v1/test_helpers/issuing/authorizations/${encodeURIComponent(
        id
      )}/expire`,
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
   * Finalize the amount on an Authorization prior to capture, when the initial authorization was for an estimated amount.
   */
  finalizeAmount(
    id: string,
    params: TestHelpers.Issuing.AuthorizationFinalizeAmountParams,
    options?: RequestOptions
  ): Promise<Response<Authorization>> {
    return this._makeRequest(
      'POST',
      `/v1/test_helpers/issuing/authorizations/${encodeURIComponent(
        id
      )}/finalize_amount`,
      params,
      options,
      {
        requestSchema: {
          kind: 'object',
          fields: {
            fleet: {
              kind: 'object',
              fields: {
                reported_breakdown: {
                  kind: 'object',
                  fields: {
                    fuel: {
                      kind: 'object',
                      fields: {gross_amount_decimal: {kind: 'decimal_string'}},
                    },
                    non_fuel: {
                      kind: 'object',
                      fields: {gross_amount_decimal: {kind: 'decimal_string'}},
                    },
                    tax: {
                      kind: 'object',
                      fields: {
                        local_amount_decimal: {kind: 'decimal_string'},
                        national_amount_decimal: {kind: 'decimal_string'},
                      },
                    },
                  },
                },
              },
            },
            fuel: {
              kind: 'object',
              fields: {
                quantity_decimal: {kind: 'decimal_string'},
                unit_cost_decimal: {kind: 'decimal_string'},
              },
            },
          },
        },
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
   * Respond to a fraud challenge on an Issuing Authorization in a sandbox, simulating either a confirmation of fraud or a correction of legitimacy.
   */
  respond(
    id: string,
    params: TestHelpers.Issuing.AuthorizationRespondParams,
    options?: RequestOptions
  ): Promise<Response<Authorization>> {
    return this._makeRequest(
      'POST',
      `/v1/test_helpers/issuing/authorizations/${encodeURIComponent(
        id
      )}/fraud_challenges/respond`,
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
   * Increment an Authorization in a sandbox.
   */
  increment(
    id: string,
    params: TestHelpers.Issuing.AuthorizationIncrementParams,
    options?: RequestOptions
  ): Promise<Response<Authorization>> {
    return this._makeRequest(
      'POST',
      `/v1/test_helpers/issuing/authorizations/${encodeURIComponent(
        id
      )}/increment`,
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
   * Reverse an Authorization in a sandbox.
   */
  reverse(
    id: string,
    params?: TestHelpers.Issuing.AuthorizationReverseParams,
    options?: RequestOptions
  ): Promise<Response<Authorization>> {
    return this._makeRequest(
      'POST',
      `/v1/test_helpers/issuing/authorizations/${encodeURIComponent(
        id
      )}/reverse`,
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
export namespace TestHelpers {
  export namespace Issuing {
    export interface AuthorizationCreateParams {
      /**
       * Card associated with this authorization.
       */
      card: string;

      /**
       * The total amount to attempt to authorize. This amount is in the provided currency, or defaults to the card's currency, and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).
       */
      amount?: number;

      /**
       * Detailed breakdown of amount components. These amounts are denominated in `currency` and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).
       */
      amount_details?: AuthorizationCreateParams.AmountDetails;

      /**
       * Details about ATM activity to simulate. Only allowed when `merchant_data.category` is `automated_cash_disburse`.
       */
      atm_data?: AuthorizationCreateParams.AtmData;

      /**
       * How the card details were provided. Defaults to online.
       */
      authorization_method?: AuthorizationCreateParams.AuthorizationMethod;

      /**
       * The currency of the authorization. If not provided, defaults to the currency of the card. Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
       */
      currency?: string;

      /**
       * Specifies which fields in the response should be expanded.
       */
      expand?: Array<string>;

      /**
       * Fleet-specific information for authorizations using Fleet cards.
       */
      fleet?: AuthorizationCreateParams.Fleet;

      /**
       * Probability that this transaction can be disputed in the event of fraud. Assessed by comparing the characteristics of the authorization to card network rules.
       */
      fraud_disputability_likelihood?: AuthorizationCreateParams.FraudDisputabilityLikelihood;

      /**
       * Information about fuel that was purchased with this transaction.
       */
      fuel?: AuthorizationCreateParams.Fuel;

      /**
       * Healthcare-specific information for IIAS-eligible authorizations.
       */
      healthcare?: AuthorizationCreateParams.Healthcare;

      /**
       * If set `true`, you may provide [amount](https://docs.stripe.com/api/issuing/authorizations/approve#approve_issuing_authorization-amount) to approve a lower amount than requested. You can't approve more than the requested amount, except for [fuel dispenser status checks](https://docs.stripe.com/issuing/purchases/authorizations#fuel-dispenser-authorizations).
       */
      is_amount_controllable?: boolean;

      /**
       * The total amount to attempt to authorize. This amount is in the provided merchant currency, and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).
       */
      merchant_amount?: number;

      /**
       * Exchange rate from merchant amount to cardholder amount, expressed in minor units. Must be finite and positive for different currencies. Matching currencies ignore the supplied numeric rate and use 1.0.
       */
      merchant_amount_exchange_rate?: number;

      /**
       * The currency of the authorization. If not provided, defaults to the currency of the card. Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
       */
      merchant_currency?: string;

      /**
       * Details about the seller (grocery store, e-commerce website, etc.) where the card authorization happened. Provide `merchant_data.state` and `merchant_data.postal_code` only if `merchant_data.country` is `US` or `CA`, or they will be ignored.
       */
      merchant_data?: AuthorizationCreateParams.MerchantData;

      /**
       * Details about the authorization, such as identifiers, set by the card network.
       */
      network_data?: AuthorizationCreateParams.NetworkData;

      /**
       * The point-of-sale initiation condition for this test authorization.
       */
      pos_condition?: AuthorizationCreateParams.PosCondition;

      /**
       * Stripe's assessment of the fraud risk for this authorization.
       */
      risk_assessment?: AuthorizationCreateParams.RiskAssessment;

      /**
       * The type of the authorization object, for example a payment authorization, an original credit authorization, or a refund authorization.
       */
      type?: 'payment';

      /**
       * Verifications that Stripe performed on information that the cardholder provided to the merchant.
       */
      verification_data?: AuthorizationCreateParams.VerificationData;

      /**
       * The digital wallet used for this transaction. One of `apple_pay`, `google_pay`, or `samsung_pay`. Will populate as `null` when no digital wallet was utilized.
       */
      wallet?: AuthorizationCreateParams.Wallet;
    }

    export namespace AuthorizationCreateParams {
      export interface AmountDetails {
        /**
         * The ATM withdrawal fee.
         */
        atm_fee?: number;

        /**
         * The amount of cash requested by the cardholder.
         */
        cashback_amount?: number;
      }

      export interface AtmData {
        /**
         * The ATM location to simulate, such as a street address or branch descriptor.
         */
        location_descriptor?: string;

        /**
         * The ATM institution or operator name, label, or identifier to simulate.
         */
        name_descriptor?: string;
      }

      export type AuthorizationMethod =
        | 'chip'
        | 'contactless'
        | 'keyed_in'
        | 'online'
        | 'swipe'
        | OtherString;

      export interface Fleet {
        /**
         * Answers to prompts presented to the cardholder at the point of sale. Prompted fields vary depending on the configuration of your physical fleet cards. Typical points of sale support only numeric entry.
         */
        cardholder_prompt_data?: Fleet.CardholderPromptData;

        /**
         * The type of purchase. One of `fuel_purchase`, `non_fuel_purchase`, or `fuel_and_non_fuel_purchase`.
         */
        purchase_type?: Fleet.PurchaseType;

        /**
         * More information about the total amount. This information is not guaranteed to be accurate as some merchants may provide unreliable data.
         */
        reported_breakdown?: Fleet.ReportedBreakdown;

        /**
         * The type of fuel service. One of `non_fuel_transaction`, `full_service`, or `self_service`.
         */
        service_type?: Fleet.ServiceType;
      }

      export type FraudDisputabilityLikelihood =
        | 'neutral'
        | 'unknown'
        | 'very_likely'
        | 'very_unlikely'
        | OtherString;

      export interface Fuel {
        /**
         * [Conexxus Payment System Product Code](https://www.conexxus.org/conexxus-payment-system-product-codes) identifying the primary fuel product purchased.
         */
        industry_product_code?: string;

        /**
         * The quantity of `unit`s of fuel that was dispensed, represented as a decimal string with at most 12 decimal places.
         */
        quantity_decimal?: Decimal;

        /**
         * The type of fuel that was purchased. One of `diesel`, `unleaded_plus`, `unleaded_regular`, `unleaded_super`, or `other`.
         */
        type?: Fuel.Type;

        /**
         * The units for `quantity_decimal`. One of `charging_minute`, `imperial_gallon`, `kilogram`, `kilowatt_hour`, `liter`, `pound`, `us_gallon`, or `other`.
         */
        unit?: Fuel.Unit;

        /**
         * The cost in cents per each unit of fuel, represented as a decimal string with at most 12 decimal places.
         */
        unit_cost_decimal?: Decimal;
      }

      export interface Healthcare {
        /**
         * Clinic and urgent care sub-amount for Visa only.
         */
        clinic_amount?: number;

        /**
         * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
         */
        currency: string;

        /**
         * Dental care sub-amount for Visa only.
         */
        dental_amount?: number;

        /**
         * Prescription drug sub-amount. Null if the merchant did not send this amount.
         */
        prescription_amount?: number;

        /**
         * The type of healthcare transaction. `medical` for FSA/HSA-eligible healthcare purchases; `transit_for_healthcare` for FSA/HSA-eligible transit for healthcare purchases.
         */
        purchase_type?: Healthcare.PurchaseType;

        /**
         * Total FSA/HSA-eligible amount in the smallest currency unit.
         */
        total_qualified_amount: number;

        /**
         * IIAS verification status from the merchant terminal. For Visa, this is always iias_verified.
         */
        verification_status: Healthcare.VerificationStatus;

        /**
         * Vision/optical sub-amount. Null if the merchant did not send this amount.
         */
        vision_amount?: number;
      }

      export interface MerchantData {
        /**
         * A categorization of the seller's type of business. See our [merchant categories guide](https://docs.stripe.com/issuing/merchant-categories) for a list of possible values.
         */
        category?: MerchantData.Category;

        /**
         * City where the seller is located
         */
        city?: string;

        /**
         * Country where the seller is located
         */
        country?: string;

        /**
         * Name of the seller
         */
        name?: string;

        /**
         * Identifier assigned to the seller by the card network. Different card networks may assign different network_id fields to the same merchant.
         */
        network_id?: string;

        /**
         * The identifier of the payment facilitator (PayFac) that processed this authorization, as assigned by the card network.
         */
        payment_facilitator_id?: string;

        /**
         * Postal code where the seller is located
         */
        postal_code?: string;

        /**
         * State where the seller is located
         */
        state?: string;

        /**
         * The identifier of the sub-merchant involved in this authorization, as assigned by the payment facilitator.
         */
        sub_merchant_id?: string;

        /**
         * An ID assigned by the seller to the location of the sale.
         */
        terminal_id?: string;

        /**
         * URL provided by the merchant on a 3DS request
         */
        url?: string;
      }

      export interface NetworkData {
        /**
         * Identifier assigned to the acquirer by the card network.
         */
        acquiring_institution_id?: string;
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

      export interface RiskAssessment {
        /**
         * Stripe's assessment of this authorization's likelihood of being card testing activity.
         */
        card_testing_risk?: RiskAssessment.CardTestingRisk;

        /**
         * Stripe's assessment of this authorization's likelihood to be fraudulent.
         */
        fraud_risk?: RiskAssessment.FraudRisk;

        /**
         * The dispute risk of the merchant (the seller on a purchase) on an authorization based on all Stripe Issuing activity.
         */
        merchant_dispute_risk?: RiskAssessment.MerchantDisputeRisk;
      }

      export interface VerificationData {
        /**
         * Whether the cardholder provided an address first line and if it matched the cardholder's `billing.address.line1`.
         */
        address_line1_check?: VerificationData.AddressLine1Check;

        /**
         * Whether the cardholder provided a postal code and if it matched the cardholder's `billing.address.postal_code`.
         */
        address_postal_code_check?: VerificationData.AddressPostalCodeCheck;

        /**
         * The exemption applied to this authorization.
         */
        authentication_exemption?: VerificationData.AuthenticationExemption;

        /**
         * Whether the cardholder provided a CVC and if it matched Stripe's record.
         */
        cvc_check?: VerificationData.CvcCheck;

        /**
         * Whether the cardholder provided an expiry date and if it matched Stripe's record.
         */
        expiry_check?: VerificationData.ExpiryCheck;

        /**
         * 3D Secure details.
         */
        three_d_secure?: VerificationData.ThreeDSecure;
      }

      export type Wallet =
        | 'apple_pay'
        | 'google_pay'
        | 'samsung_pay'
        | OtherString;

      export namespace Fleet {
        export interface CardholderPromptData {
          /**
           * Driver ID.
           */
          driver_id?: string;

          /**
           * Odometer reading.
           */
          odometer?: number;

          /**
           * An alphanumeric ID. This field is used when a vehicle ID, driver ID, or generic ID is entered by the cardholder, but the merchant or card network did not specify the prompt type.
           */
          unspecified_id?: string;

          /**
           * User ID.
           */
          user_id?: string;

          /**
           * Vehicle number.
           */
          vehicle_number?: string;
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
          fuel?: ReportedBreakdown.Fuel;

          /**
           * Breakdown of non-fuel portion of the purchase.
           */
          non_fuel?: ReportedBreakdown.NonFuel;

          /**
           * Information about tax included in this transaction.
           */
          tax?: ReportedBreakdown.Tax;
        }

        export type ServiceType =
          | 'full_service'
          | 'non_fuel_transaction'
          | 'self_service'
          | OtherString;

        export namespace ReportedBreakdown {
          export interface Fuel {
            /**
             * Gross fuel amount that should equal Fuel Volume multiplied by Fuel Unit Cost, inclusive of taxes.
             */
            gross_amount_decimal?: Decimal;
          }

          export interface NonFuel {
            /**
             * Gross non-fuel amount that should equal the sum of the line items, inclusive of taxes.
             */
            gross_amount_decimal?: Decimal;
          }

          export interface Tax {
            /**
             * Amount of state or provincial Sales Tax included in the transaction amount. Null if not reported by merchant or not subject to tax.
             */
            local_amount_decimal?: Decimal;

            /**
             * Amount of national Sales Tax or VAT included in the transaction amount. Null if not reported by merchant or not subject to tax.
             */
            national_amount_decimal?: Decimal;
          }
        }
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

      export namespace Healthcare {
        export type PurchaseType = 'medical' | 'transit_for_healthcare';

        export type VerificationStatus =
          | 'iias_merchant_exempt'
          | 'iias_merchant_not_certified'
          | 'iias_verified'
          | 'not_verified';
      }

      export namespace MerchantData {
        export type Category =
          | 'ac_refrigeration_repair'
          | 'accounting_bookkeeping_services'
          | 'advertising_services'
          | 'agricultural_cooperative'
          | 'airlines_air_carriers'
          | 'airports_flying_fields'
          | 'ambulance_services'
          | 'amusement_parks_carnivals'
          | 'antique_reproductions'
          | 'antique_shops'
          | 'aquariums'
          | 'architectural_surveying_services'
          | 'art_dealers_and_galleries'
          | 'artists_supply_and_craft_shops'
          | 'auto_and_home_supply_stores'
          | 'auto_body_repair_shops'
          | 'auto_paint_shops'
          | 'auto_service_shops'
          | 'automated_cash_disburse'
          | 'automated_fuel_dispensers'
          | 'automobile_associations'
          | 'automotive_parts_and_accessories_stores'
          | 'automotive_tire_stores'
          | 'bail_and_bond_payments'
          | 'bakeries'
          | 'bands_orchestras'
          | 'barber_and_beauty_shops'
          | 'betting_casino_gambling'
          | 'bicycle_shops'
          | 'billiard_pool_establishments'
          | 'boat_dealers'
          | 'boat_rentals_and_leases'
          | 'book_stores'
          | 'books_periodicals_and_newspapers'
          | 'bowling_alleys'
          | 'bus_lines'
          | 'business_secretarial_schools'
          | 'buying_shopping_services'
          | 'cable_satellite_and_other_pay_television_and_radio'
          | 'camera_and_photographic_supply_stores'
          | 'candy_nut_and_confectionery_stores'
          | 'car_and_truck_dealers_new_used'
          | 'car_and_truck_dealers_used_only'
          | 'car_rental_agencies'
          | 'car_washes'
          | 'carpentry_services'
          | 'carpet_upholstery_cleaning'
          | 'caterers'
          | 'charitable_and_social_service_organizations_fundraising'
          | 'chemicals_and_allied_products'
          | 'child_care_services'
          | 'childrens_and_infants_wear_stores'
          | 'chiropodists_podiatrists'
          | 'chiropractors'
          | 'cigar_stores_and_stands'
          | 'civic_social_fraternal_associations'
          | 'cleaning_and_maintenance'
          | 'clothing_rental'
          | 'colleges_universities'
          | 'commercial_equipment'
          | 'commercial_footwear'
          | 'commercial_photography_art_and_graphics'
          | 'commuter_transport_and_ferries'
          | 'computer_network_services'
          | 'computer_programming'
          | 'computer_repair'
          | 'computer_software_stores'
          | 'computers_peripherals_and_software'
          | 'concrete_work_services'
          | 'construction_materials'
          | 'consulting_public_relations'
          | 'correspondence_schools'
          | 'cosmetic_stores'
          | 'counseling_services'
          | 'country_clubs'
          | 'courier_services'
          | 'court_costs'
          | 'credit_reporting_agencies'
          | 'cruise_lines'
          | 'dairy_products_stores'
          | 'dance_hall_studios_schools'
          | 'dating_escort_services'
          | 'dentists_orthodontists'
          | 'department_stores'
          | 'detective_agencies'
          | 'digital_goods_applications'
          | 'digital_goods_games'
          | 'digital_goods_large_volume'
          | 'digital_goods_media'
          | 'direct_marketing_catalog_merchant'
          | 'direct_marketing_combination_catalog_and_retail_merchant'
          | 'direct_marketing_inbound_telemarketing'
          | 'direct_marketing_insurance_services'
          | 'direct_marketing_other'
          | 'direct_marketing_outbound_telemarketing'
          | 'direct_marketing_subscription'
          | 'direct_marketing_travel'
          | 'discount_stores'
          | 'doctors'
          | 'door_to_door_sales'
          | 'drapery_window_covering_and_upholstery_stores'
          | 'drinking_places'
          | 'drug_stores_and_pharmacies'
          | 'drugs_drug_proprietaries_and_druggist_sundries'
          | 'dry_cleaners'
          | 'durable_goods'
          | 'duty_free_stores'
          | 'eating_places_restaurants'
          | 'educational_services'
          | 'electric_razor_stores'
          | 'electric_vehicle_charging'
          | 'electrical_parts_and_equipment'
          | 'electrical_services'
          | 'electronics_repair_shops'
          | 'electronics_stores'
          | 'elementary_secondary_schools'
          | 'emergency_services_gcas_visa_use_only'
          | 'employment_temp_agencies'
          | 'equipment_rental'
          | 'exterminating_services'
          | 'family_clothing_stores'
          | 'fast_food_restaurants'
          | 'financial_institutions'
          | 'fines_government_administrative_entities'
          | 'fireplace_fireplace_screens_and_accessories_stores'
          | 'floor_covering_stores'
          | 'florists'
          | 'florists_supplies_nursery_stock_and_flowers'
          | 'freezer_and_locker_meat_provisioners'
          | 'fuel_dealers_non_automotive'
          | 'funeral_services_crematories'
          | 'furniture_home_furnishings_and_equipment_stores_except_appliances'
          | 'furniture_repair_refinishing'
          | 'furriers_and_fur_shops'
          | 'general_services'
          | 'gift_card_novelty_and_souvenir_shops'
          | 'glass_paint_and_wallpaper_stores'
          | 'glassware_crystal_stores'
          | 'golf_courses_public'
          | 'government_licensed_horse_dog_racing_us_region_only'
          | 'government_licensed_online_casions_online_gambling_us_region_only'
          | 'government_owned_lotteries_non_us_region'
          | 'government_owned_lotteries_us_region_only'
          | 'government_services'
          | 'grocery_stores_supermarkets'
          | 'hardware_equipment_and_supplies'
          | 'hardware_stores'
          | 'health_and_beauty_spas'
          | 'hearing_aids_sales_and_supplies'
          | 'heating_plumbing_a_c'
          | 'hobby_toy_and_game_shops'
          | 'home_supply_warehouse_stores'
          | 'hospitals'
          | 'hotels_motels_and_resorts'
          | 'household_appliance_stores'
          | 'industrial_supplies'
          | 'information_retrieval_services'
          | 'insurance_default'
          | 'insurance_underwriting_premiums'
          | 'intra_company_purchases'
          | 'jewelry_stores_watches_clocks_and_silverware_stores'
          | 'landscaping_services'
          | 'laundries'
          | 'laundry_cleaning_services'
          | 'legal_services_attorneys'
          | 'luggage_and_leather_goods_stores'
          | 'lumber_building_materials_stores'
          | 'manual_cash_disburse'
          | 'marinas_service_and_supplies'
          | 'marketplaces'
          | 'masonry_stonework_and_plaster'
          | 'massage_parlors'
          | 'medical_and_dental_labs'
          | 'medical_dental_ophthalmic_and_hospital_equipment_and_supplies'
          | 'medical_services'
          | 'membership_organizations'
          | 'mens_and_boys_clothing_and_accessories_stores'
          | 'mens_womens_clothing_stores'
          | 'metal_service_centers'
          | 'miscellaneous_apparel_and_accessory_shops'
          | 'miscellaneous_auto_dealers'
          | 'miscellaneous_business_services'
          | 'miscellaneous_food_stores'
          | 'miscellaneous_general_merchandise'
          | 'miscellaneous_general_services'
          | 'miscellaneous_home_furnishing_specialty_stores'
          | 'miscellaneous_publishing_and_printing'
          | 'miscellaneous_recreation_services'
          | 'miscellaneous_repair_shops'
          | 'miscellaneous_specialty_retail'
          | 'mobile_home_dealers'
          | 'motion_picture_theaters'
          | 'motor_freight_carriers_and_trucking'
          | 'motor_homes_dealers'
          | 'motor_vehicle_supplies_and_new_parts'
          | 'motorcycle_shops_and_dealers'
          | 'motorcycle_shops_dealers'
          | 'music_stores_musical_instruments_pianos_and_sheet_music'
          | 'news_dealers_and_newsstands'
          | 'non_fi_money_orders'
          | 'non_fi_stored_value_card_purchase_load'
          | 'nondurable_goods'
          | 'nurseries_lawn_and_garden_supply_stores'
          | 'nursing_personal_care'
          | 'office_and_commercial_furniture'
          | 'opticians_eyeglasses'
          | 'optometrists_ophthalmologist'
          | 'orthopedic_goods_prosthetic_devices'
          | 'osteopaths'
          | 'package_stores_beer_wine_and_liquor'
          | 'paints_varnishes_and_supplies'
          | 'parking_lots_garages'
          | 'passenger_railways'
          | 'pawn_shops'
          | 'pet_shops_pet_food_and_supplies'
          | 'petroleum_and_petroleum_products'
          | 'photo_developing'
          | 'photographic_photocopy_microfilm_equipment_and_supplies'
          | 'photographic_studios'
          | 'picture_video_production'
          | 'piece_goods_notions_and_other_dry_goods'
          | 'plumbing_heating_equipment_and_supplies'
          | 'political_organizations'
          | 'postal_services_government_only'
          | 'precious_stones_and_metals_watches_and_jewelry'
          | 'professional_services'
          | 'public_warehousing_and_storage'
          | 'quick_copy_repro_and_blueprint'
          | 'railroads'
          | 'real_estate_agents_and_managers_rentals'
          | 'record_stores'
          | 'recreational_vehicle_rentals'
          | 'religious_goods_stores'
          | 'religious_organizations'
          | 'roofing_siding_sheet_metal'
          | 'secretarial_support_services'
          | 'security_brokers_dealers'
          | 'service_stations'
          | 'sewing_needlework_fabric_and_piece_goods_stores'
          | 'shoe_repair_hat_cleaning'
          | 'shoe_stores'
          | 'small_appliance_repair'
          | 'snowmobile_dealers'
          | 'special_trade_services'
          | 'specialty_cleaning'
          | 'sporting_goods_stores'
          | 'sporting_recreation_camps'
          | 'sports_and_riding_apparel_stores'
          | 'sports_clubs_fields'
          | 'stamp_and_coin_stores'
          | 'stationary_office_supplies_printing_and_writing_paper'
          | 'stationery_stores_office_and_school_supply_stores'
          | 'swimming_pools_sales'
          | 't_ui_travel_germany'
          | 'tailors_alterations'
          | 'tax_payments_government_agencies'
          | 'tax_preparation_services'
          | 'taxicabs_limousines'
          | 'telecommunication_equipment_and_telephone_sales'
          | 'telecommunication_services'
          | 'telegraph_services'
          | 'tent_and_awning_shops'
          | 'testing_laboratories'
          | 'theatrical_ticket_agencies'
          | 'timeshares'
          | 'tire_retreading_and_repair'
          | 'tolls_bridge_fees'
          | 'tourist_attractions_and_exhibits'
          | 'towing_services'
          | 'trailer_parks_campgrounds'
          | 'transportation_services'
          | 'travel_agencies_tour_operators'
          | 'truck_stop_iteration'
          | 'truck_utility_trailer_rentals'
          | 'typesetting_plate_making_and_related_services'
          | 'typewriter_stores'
          | 'u_s_federal_government_agencies_or_departments'
          | 'uniforms_commercial_clothing'
          | 'used_merchandise_and_secondhand_stores'
          | 'utilities'
          | 'variety_stores'
          | 'veterinary_services'
          | 'video_amusement_game_supplies'
          | 'video_game_arcades'
          | 'video_tape_rental_stores'
          | 'vocational_trade_schools'
          | 'watch_jewelry_repair'
          | 'welding_repair'
          | 'wholesale_clubs'
          | 'wig_and_toupee_stores'
          | 'wires_money_orders'
          | 'womens_accessory_and_specialty_shops'
          | 'womens_ready_to_wear_stores'
          | 'wrecking_and_salvage_yards'
          | OtherString;
      }

      export namespace RiskAssessment {
        export interface CardTestingRisk {
          /**
           * The % of declines due to a card number not existing in the past hour, taking place at the same merchant. Higher rates correspond to a greater probability of card testing activity, meaning bad actors may be attempting different card number combinations to guess a correct one. Takes on values between 0 and 100.
           */
          invalid_account_number_decline_rate_past_hour?: number;

          /**
           * The % of declines due to incorrect verification data (like CVV or expiry) in the past hour, taking place at the same merchant. Higher rates correspond to a greater probability of bad actors attempting to utilize valid card credentials at merchants with verification requirements. Takes on values between 0 and 100.
           */
          invalid_credentials_decline_rate_past_hour?: number;

          /**
           * The likelihood that this authorization is associated with card testing activity. This is assessed by evaluating decline activity over the last hour.
           */
          level: CardTestingRisk.Level;
        }

        export interface FraudRisk {
          /**
           * Stripe's assessment of the likelihood of fraud on an authorization.
           */
          level: FraudRisk.Level;

          /**
           * Stripe's numerical model score assessing the likelihood of fraudulent activity. A higher score means a higher likelihood of fraudulent activity, and anything above 25 is considered high risk.
           */
          score?: number;
        }

        export interface MerchantDisputeRisk {
          /**
           * The dispute rate observed across all Stripe Issuing authorizations for this merchant. For example, a value of 50 means 50% of authorizations from this merchant on Stripe Issuing have resulted in a dispute. Higher values mean a higher likelihood the authorization is disputed. Takes on values between 0 and 100.
           */
          dispute_rate?: number;

          /**
           * The likelihood that authorizations from this merchant will result in a dispute based on their history on Stripe Issuing.
           */
          level: MerchantDisputeRisk.Level;
        }

        export namespace CardTestingRisk {
          export type Level =
            | 'elevated'
            | 'highest'
            | 'low'
            | 'normal'
            | 'not_assessed'
            | 'unknown'
            | OtherString;
        }

        export namespace FraudRisk {
          export type Level =
            | 'elevated'
            | 'highest'
            | 'low'
            | 'normal'
            | 'not_assessed'
            | 'unknown'
            | OtherString;
        }

        export namespace MerchantDisputeRisk {
          export type Level =
            | 'elevated'
            | 'highest'
            | 'low'
            | 'normal'
            | 'not_assessed'
            | 'unknown'
            | OtherString;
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

        export type CvcCheck =
          | 'match'
          | 'mismatch'
          | 'not_provided'
          | OtherString;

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
  }
}
export namespace TestHelpers {
  export namespace Issuing {
    export interface AuthorizationCaptureParams {
      /**
       * Details about ATM activity to simulate on the capture Transaction. Omitted or null fields fall back to the Authorization's `atm_data`. Only allowed when the Authorization's `merchant_data.category` is `automated_cash_disburse`.
       */
      atm_data?: AuthorizationCaptureParams.AtmData;

      /**
       * The amount to capture from the authorization. If not provided, the full amount of the authorization will be captured. This amount is in the authorization currency and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).
       */
      capture_amount?: number;

      /**
       * Whether to close the authorization after capture. Defaults to true. Set to false to enable multi-capture flows.
       */
      close_authorization?: boolean;

      /**
       * Specifies which fields in the response should be expanded.
       */
      expand?: Array<string>;

      /**
       * Exchange rate from merchant amount to capture amount, expressed in minor units. Must be finite and positive for different currencies. Matching currencies ignore the supplied numeric rate and use 1.0. The capture amount remains authoritative.
       */
      merchant_amount_exchange_rate?: number;

      /**
       * Details about the transaction, such as processing dates, set by the card network.
       */
      network_data?: AuthorizationCaptureParams.NetworkData;

      /**
       * Additional purchase information that is optionally provided by the merchant.
       */
      purchase_details?: AuthorizationCaptureParams.PurchaseDetails;

      /**
       * Synthetic settlement values for this purchase capture. If omitted, defaults to the final signed transaction amount, transaction currency, and effective merchant-to-cardholder exchange rate. Supply all three fields to override. This does not create a settlement or change funding.
       */
      settlement_details?: AuthorizationCaptureParams.SettlementDetails;
    }

    export namespace AuthorizationCaptureParams {
      export interface AtmData {
        /**
         * The ATM location to simulate, such as a street address or branch descriptor.
         */
        location_descriptor?: string;

        /**
         * The ATM institution or operator name, label, or identifier to simulate.
         */
        name_descriptor?: string;
      }

      export interface NetworkData {
        /**
         * Optional. A test value to populate network_data.acquirer_reference_number on the resulting Issuing Transaction. Must contain only digits and be at most 23 characters long. This value is intended only for integration validation in a sandbox and doesn't need to correspond to a real network-assigned acquirer reference number.
         */
        acquirer_reference_number?: string;
      }

      export interface PurchaseDetails {
        /**
         * Fleet-specific information for transactions using Fleet cards.
         */
        fleet?: PurchaseDetails.Fleet;

        /**
         * Information about the flight that was purchased with this transaction.
         */
        flight?: PurchaseDetails.Flight;

        /**
         * Information about fuel that was purchased with this transaction.
         */
        fuel?: PurchaseDetails.Fuel;

        /**
         * Information about lodging that was purchased with this transaction.
         */
        lodging?: PurchaseDetails.Lodging;

        /**
         * The line items in the purchase.
         */
        receipt?: Array<PurchaseDetails.Receipt>;

        /**
         * A merchant-specific order number.
         */
        reference?: string;
      }

      export interface SettlementDetails {
        /**
         * Positive settlement amount magnitude in the smallest currency unit. Must match the converted merchant amount and, when settlement and cardholder currencies are the same, this capture's finalized transaction amount magnitude. The transaction type determines the output sign.
         */
        amount: number;

        /**
         * Settlement currency.
         */
        currency: string;

        /**
         * Exchange rate from merchant amount to settlement amount, expressed in minor units. Must be finite and positive for different currencies. Matching currencies ignore the supplied numeric rate and use 1.0.
         */
        exchange_rate: number;
      }

      export namespace PurchaseDetails {
        export interface Fleet {
          /**
           * Answers to prompts presented to the cardholder at the point of sale. Prompted fields vary depending on the configuration of your physical fleet cards. Typical points of sale support only numeric entry.
           */
          cardholder_prompt_data?: Fleet.CardholderPromptData;

          /**
           * The type of purchase. One of `fuel_purchase`, `non_fuel_purchase`, or `fuel_and_non_fuel_purchase`.
           */
          purchase_type?: Fleet.PurchaseType;

          /**
           * More information about the total amount. This information is not guaranteed to be accurate as some merchants may provide unreliable data.
           */
          reported_breakdown?: Fleet.ReportedBreakdown;

          /**
           * The type of fuel service. One of `non_fuel_transaction`, `full_service`, or `self_service`.
           */
          service_type?: Fleet.ServiceType;
        }

        export interface Flight {
          /**
           * The time that the flight departed.
           */
          departure_at?: number;

          /**
           * The name of the passenger.
           */
          passenger_name?: string;

          /**
           * Whether the ticket is refundable.
           */
          refundable?: boolean;

          /**
           * The legs of the trip.
           */
          segments?: Array<Flight.Segment>;

          /**
           * The travel agency that issued the ticket.
           */
          travel_agency?: string;
        }

        export interface Fuel {
          /**
           * [Conexxus Payment System Product Code](https://www.conexxus.org/conexxus-payment-system-product-codes) identifying the primary fuel product purchased.
           */
          industry_product_code?: string;

          /**
           * The quantity of `unit`s of fuel that was dispensed, represented as a decimal string with at most 12 decimal places.
           */
          quantity_decimal?: Decimal;

          /**
           * The type of fuel that was purchased. One of `diesel`, `unleaded_plus`, `unleaded_regular`, `unleaded_super`, or `other`.
           */
          type?: Fuel.Type;

          /**
           * The units for `quantity_decimal`. One of `charging_minute`, `imperial_gallon`, `kilogram`, `kilowatt_hour`, `liter`, `pound`, `us_gallon`, or `other`.
           */
          unit?: Fuel.Unit;

          /**
           * The cost in cents per each unit of fuel, represented as a decimal string with at most 12 decimal places.
           */
          unit_cost_decimal?: Decimal;
        }

        export interface Lodging {
          /**
           * The time of checking into the lodging.
           */
          check_in_at?: number;

          /**
           * The number of nights stayed at the lodging.
           */
          nights?: number;
        }

        export interface Receipt {
          description?: string;

          quantity?: Decimal;

          total?: number;

          unit_cost?: number;
        }

        export namespace Fleet {
          export interface CardholderPromptData {
            /**
             * Driver ID.
             */
            driver_id?: string;

            /**
             * Odometer reading.
             */
            odometer?: number;

            /**
             * An alphanumeric ID. This field is used when a vehicle ID, driver ID, or generic ID is entered by the cardholder, but the merchant or card network did not specify the prompt type.
             */
            unspecified_id?: string;

            /**
             * User ID.
             */
            user_id?: string;

            /**
             * Vehicle number.
             */
            vehicle_number?: string;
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
            fuel?: ReportedBreakdown.Fuel;

            /**
             * Breakdown of non-fuel portion of the purchase.
             */
            non_fuel?: ReportedBreakdown.NonFuel;

            /**
             * Information about tax included in this transaction.
             */
            tax?: ReportedBreakdown.Tax;
          }

          export type ServiceType =
            | 'full_service'
            | 'non_fuel_transaction'
            | 'self_service'
            | OtherString;

          export namespace ReportedBreakdown {
            export interface Fuel {
              /**
               * Gross fuel amount that should equal Fuel Volume multiplied by Fuel Unit Cost, inclusive of taxes.
               */
              gross_amount_decimal?: Decimal;
            }

            export interface NonFuel {
              /**
               * Gross non-fuel amount that should equal the sum of the line items, inclusive of taxes.
               */
              gross_amount_decimal?: Decimal;
            }

            export interface Tax {
              /**
               * Amount of state or provincial Sales Tax included in the transaction amount. Null if not reported by merchant or not subject to tax.
               */
              local_amount_decimal?: Decimal;

              /**
               * Amount of national Sales Tax or VAT included in the transaction amount. Null if not reported by merchant or not subject to tax.
               */
              national_amount_decimal?: Decimal;
            }
          }
        }

        export namespace Flight {
          export interface Segment {
            /**
             * The three-letter IATA airport code of the flight's destination.
             */
            arrival_airport_code?: string;

            /**
             * The airline carrier code.
             */
            carrier?: string;

            /**
             * The three-letter IATA airport code that the flight departed from.
             */
            departure_airport_code?: string;

            /**
             * The flight number.
             */
            flight_number?: string;

            /**
             * The flight's service class.
             */
            service_class?: string;

            /**
             * Whether a stopover is allowed on this flight.
             */
            stopover_allowed?: boolean;
          }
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
      }
    }
  }
}
export namespace TestHelpers {
  export namespace Issuing {
    export interface AuthorizationExpireParams {
      /**
       * Specifies which fields in the response should be expanded.
       */
      expand?: Array<string>;
    }
  }
}
export namespace TestHelpers {
  export namespace Issuing {
    export interface AuthorizationFinalizeAmountParams {
      /**
       * The final authorization amount that will be captured by the merchant. This amount is in the authorization currency and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).
       */
      final_amount: number;

      /**
       * Specifies which fields in the response should be expanded.
       */
      expand?: Array<string>;

      /**
       * Fleet-specific information for authorizations using Fleet cards.
       */
      fleet?: AuthorizationFinalizeAmountParams.Fleet;

      /**
       * Information about fuel that was purchased with this transaction.
       */
      fuel?: AuthorizationFinalizeAmountParams.Fuel;
    }

    export namespace AuthorizationFinalizeAmountParams {
      export interface Fleet {
        /**
         * Answers to prompts presented to the cardholder at the point of sale. Prompted fields vary depending on the configuration of your physical fleet cards. Typical points of sale support only numeric entry.
         */
        cardholder_prompt_data?: Fleet.CardholderPromptData;

        /**
         * The type of purchase. One of `fuel_purchase`, `non_fuel_purchase`, or `fuel_and_non_fuel_purchase`.
         */
        purchase_type?: Fleet.PurchaseType;

        /**
         * More information about the total amount. This information is not guaranteed to be accurate as some merchants may provide unreliable data.
         */
        reported_breakdown?: Fleet.ReportedBreakdown;

        /**
         * The type of fuel service. One of `non_fuel_transaction`, `full_service`, or `self_service`.
         */
        service_type?: Fleet.ServiceType;
      }

      export interface Fuel {
        /**
         * [Conexxus Payment System Product Code](https://www.conexxus.org/conexxus-payment-system-product-codes) identifying the primary fuel product purchased.
         */
        industry_product_code?: string;

        /**
         * The quantity of `unit`s of fuel that was dispensed, represented as a decimal string with at most 12 decimal places.
         */
        quantity_decimal?: Decimal;

        /**
         * The type of fuel that was purchased. One of `diesel`, `unleaded_plus`, `unleaded_regular`, `unleaded_super`, or `other`.
         */
        type?: Fuel.Type;

        /**
         * The units for `quantity_decimal`. One of `charging_minute`, `imperial_gallon`, `kilogram`, `kilowatt_hour`, `liter`, `pound`, `us_gallon`, or `other`.
         */
        unit?: Fuel.Unit;

        /**
         * The cost in cents per each unit of fuel, represented as a decimal string with at most 12 decimal places.
         */
        unit_cost_decimal?: Decimal;
      }

      export namespace Fleet {
        export interface CardholderPromptData {
          /**
           * Driver ID.
           */
          driver_id?: string;

          /**
           * Odometer reading.
           */
          odometer?: number;

          /**
           * An alphanumeric ID. This field is used when a vehicle ID, driver ID, or generic ID is entered by the cardholder, but the merchant or card network did not specify the prompt type.
           */
          unspecified_id?: string;

          /**
           * User ID.
           */
          user_id?: string;

          /**
           * Vehicle number.
           */
          vehicle_number?: string;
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
          fuel?: ReportedBreakdown.Fuel;

          /**
           * Breakdown of non-fuel portion of the purchase.
           */
          non_fuel?: ReportedBreakdown.NonFuel;

          /**
           * Information about tax included in this transaction.
           */
          tax?: ReportedBreakdown.Tax;
        }

        export type ServiceType =
          | 'full_service'
          | 'non_fuel_transaction'
          | 'self_service'
          | OtherString;

        export namespace ReportedBreakdown {
          export interface Fuel {
            /**
             * Gross fuel amount that should equal Fuel Volume multiplied by Fuel Unit Cost, inclusive of taxes.
             */
            gross_amount_decimal?: Decimal;
          }

          export interface NonFuel {
            /**
             * Gross non-fuel amount that should equal the sum of the line items, inclusive of taxes.
             */
            gross_amount_decimal?: Decimal;
          }

          export interface Tax {
            /**
             * Amount of state or provincial Sales Tax included in the transaction amount. Null if not reported by merchant or not subject to tax.
             */
            local_amount_decimal?: Decimal;

            /**
             * Amount of national Sales Tax or VAT included in the transaction amount. Null if not reported by merchant or not subject to tax.
             */
            national_amount_decimal?: Decimal;
          }
        }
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
    }
  }
}
export namespace TestHelpers {
  export namespace Issuing {
    export interface AuthorizationIncrementParams {
      /**
       * The amount to increment the authorization by. This amount is in the authorization currency and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).
       */
      increment_amount: number;

      /**
       * Specifies which fields in the response should be expanded.
       */
      expand?: Array<string>;

      /**
       * If set `true`, you may provide [amount](https://docs.stripe.com/api/issuing/authorizations/approve#approve_issuing_authorization-amount) to approve a lower amount than requested. You can't approve more than the requested amount, except for [fuel dispenser status checks](https://docs.stripe.com/issuing/purchases/authorizations#fuel-dispenser-authorizations).
       */
      is_amount_controllable?: boolean;
    }
  }
}
export namespace TestHelpers {
  export namespace Issuing {
    export interface AuthorizationRespondParams {
      /**
       * Whether to simulate the user confirming that the transaction was legitimate (true) or telling Stripe that it was fraudulent (false).
       */
      confirmed: boolean;

      /**
       * Specifies which fields in the response should be expanded.
       */
      expand?: Array<string>;
    }
  }
}
export namespace TestHelpers {
  export namespace Issuing {
    export interface AuthorizationReverseParams {
      /**
       * Specifies which fields in the response should be expanded.
       */
      expand?: Array<string>;

      /**
       * The amount to reverse from the authorization. If not provided, the full amount of the authorization will be reversed. This amount is in the authorization currency and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).
       */
      reverse_amount?: number;
    }
  }
}
