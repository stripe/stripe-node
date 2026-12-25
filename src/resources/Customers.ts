// File generated from our OpenAPI spec

import {StripeResource} from '../StripeResource.js';
import {DeletedDiscount, Discount} from './Discounts.js';
import {CustomerBalanceTransaction} from './CustomerBalanceTransactions.js';
import {CashBalance} from './CashBalances.js';
import {CustomerCashBalanceTransaction} from './CustomerCashBalanceTransactions.js';
import {FundingInstructions} from './FundingInstructions.js';
import {PaymentMethod} from './PaymentMethods.js';
import {CustomerSource, DeletedCustomerSource} from './CustomerSources.js';
import {BankAccount} from './BankAccounts.js';
import {
  DeletedCustomerTaxExemption,
  CustomerTaxExemption,
} from './CustomerTaxExemptions.js';
import {DeletedTaxId, TaxId} from './TaxIds.js';
import {Subscription} from './Subscriptions.js';
import * as TestHelpers from './TestHelpers/index.js';
import {
  Emptyable,
  AddressParam,
  MetadataParam,
  OtherString,
  PaginationParams,
  RangeQueryParam,
  Address,
  Metadata,
} from '../shared.js';
import {
  RequestOptions,
  Response,
  ApiListPromise,
  ApiList,
  ApiSearchResultPromise,
} from '../lib.js';

export class CustomerResource extends StripeResource {
  /**
   * Permanently deletes a customer. It cannot be undone. Also immediately cancels any active subscriptions on the customer.
   */
  del(
    id: string,
    params?: CustomerDeleteParams,
    options?: RequestOptions
  ): Promise<Response<DeletedCustomer>> {
    return this._makeRequest(
      'DELETE',
      `/v1/customers/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Retrieves a Customer object.
   */
  retrieve(
    id: string,
    params?: CustomerRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<Customer | DeletedCustomer>> {
    return this._makeRequest(
      'GET',
      `/v1/customers/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Updates the specified customer by setting the values of the parameters passed. Any parameters not provided are left unchanged. For example, if you pass the source parameter, that becomes the customer's active source (such as a card) to be used for all charges in the future. When you update a customer to a new valid card source by passing the source parameter: for each of the customer's current subscriptions, if the subscription bills automatically and is in the past_due state, then the latest open invoice for the subscription with automatic collection enabled is retried. This retry doesn't count as an automatic retry, and doesn't affect the next regularly scheduled payment for the invoice. Changing the default_source for a customer doesn't trigger this behavior.
   *
   * This request accepts mostly the same arguments as the customer creation call.
   */
  update(
    id: string,
    params?: CustomerUpdateParams,
    options?: RequestOptions
  ): Promise<Response<Customer>> {
    return this._makeRequest(
      'POST',
      `/v1/customers/${encodeURIComponent(id)}`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            subscriptions: {
              kind: 'object',
              fields: {
                data: {
                  kind: 'array',
                  element: {
                    kind: 'object',
                    fields: {
                      items: {
                        kind: 'object',
                        fields: {
                          data: {
                            kind: 'array',
                            element: {
                              kind: 'object',
                              fields: {
                                plan: {
                                  kind: 'object',
                                  fields: {
                                    amount_decimal: {
                                      kind: 'nullable',
                                      inner: {kind: 'decimal_string'},
                                    },
                                    tiers: {
                                      kind: 'array',
                                      element: {
                                        kind: 'object',
                                        fields: {
                                          flat_amount_decimal: {
                                            kind: 'nullable',
                                            inner: {kind: 'decimal_string'},
                                          },
                                          unit_amount_decimal: {
                                            kind: 'nullable',
                                            inner: {kind: 'decimal_string'},
                                          },
                                        },
                                      },
                                    },
                                  },
                                },
                                price: {
                                  kind: 'object',
                                  fields: {
                                    currency_options: {
                                      kind: 'array',
                                      element: {
                                        kind: 'object',
                                        fields: {
                                          tiers: {
                                            kind: 'array',
                                            element: {
                                              kind: 'object',
                                              fields: {
                                                flat_amount_decimal: {
                                                  kind: 'nullable',
                                                  inner: {
                                                    kind: 'decimal_string',
                                                  },
                                                },
                                                unit_amount_decimal: {
                                                  kind: 'nullable',
                                                  inner: {
                                                    kind: 'decimal_string',
                                                  },
                                                },
                                              },
                                            },
                                          },
                                          unit_amount_decimal: {
                                            kind: 'nullable',
                                            inner: {kind: 'decimal_string'},
                                          },
                                        },
                                      },
                                    },
                                    tiers: {
                                      kind: 'array',
                                      element: {
                                        kind: 'object',
                                        fields: {
                                          flat_amount_decimal: {
                                            kind: 'nullable',
                                            inner: {kind: 'decimal_string'},
                                          },
                                          unit_amount_decimal: {
                                            kind: 'nullable',
                                            inner: {kind: 'decimal_string'},
                                          },
                                        },
                                      },
                                    },
                                    unit_amount_decimal: {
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
                },
              },
            },
          },
        },
      }
    ) as any;
  }
  /**
   * Removes the currently applied discount on a customer.
   */
  deleteDiscount(
    id: string,
    params?: CustomerDeleteDiscountParams,
    options?: RequestOptions
  ): Promise<Response<DeletedDiscount>> {
    return this._makeRequest(
      'DELETE',
      `/v1/customers/${encodeURIComponent(id)}/discount`,
      params,
      options
    ) as any;
  }
  /**
   * Returns a list of your customers. The customers are returned sorted by creation date, with the most recent customers appearing first.
   */
  list(
    params?: CustomerListParams,
    options?: RequestOptions
  ): ApiListPromise<Customer> {
    return this._makeRequest('GET', '/v1/customers', params, options, {
      methodType: 'list',
      responseSchema: {
        kind: 'object',
        fields: {
          data: {
            kind: 'array',
            element: {
              kind: 'object',
              fields: {
                subscriptions: {
                  kind: 'object',
                  fields: {
                    data: {
                      kind: 'array',
                      element: {
                        kind: 'object',
                        fields: {
                          items: {
                            kind: 'object',
                            fields: {
                              data: {
                                kind: 'array',
                                element: {
                                  kind: 'object',
                                  fields: {
                                    plan: {
                                      kind: 'object',
                                      fields: {
                                        amount_decimal: {
                                          kind: 'nullable',
                                          inner: {kind: 'decimal_string'},
                                        },
                                        tiers: {
                                          kind: 'array',
                                          element: {
                                            kind: 'object',
                                            fields: {
                                              flat_amount_decimal: {
                                                kind: 'nullable',
                                                inner: {kind: 'decimal_string'},
                                              },
                                              unit_amount_decimal: {
                                                kind: 'nullable',
                                                inner: {kind: 'decimal_string'},
                                              },
                                            },
                                          },
                                        },
                                      },
                                    },
                                    price: {
                                      kind: 'object',
                                      fields: {
                                        currency_options: {
                                          kind: 'array',
                                          element: {
                                            kind: 'object',
                                            fields: {
                                              tiers: {
                                                kind: 'array',
                                                element: {
                                                  kind: 'object',
                                                  fields: {
                                                    flat_amount_decimal: {
                                                      kind: 'nullable',
                                                      inner: {
                                                        kind: 'decimal_string',
                                                      },
                                                    },
                                                    unit_amount_decimal: {
                                                      kind: 'nullable',
                                                      inner: {
                                                        kind: 'decimal_string',
                                                      },
                                                    },
                                                  },
                                                },
                                              },
                                              unit_amount_decimal: {
                                                kind: 'nullable',
                                                inner: {kind: 'decimal_string'},
                                              },
                                            },
                                          },
                                        },
                                        tiers: {
                                          kind: 'array',
                                          element: {
                                            kind: 'object',
                                            fields: {
                                              flat_amount_decimal: {
                                                kind: 'nullable',
                                                inner: {kind: 'decimal_string'},
                                              },
                                              unit_amount_decimal: {
                                                kind: 'nullable',
                                                inner: {kind: 'decimal_string'},
                                              },
                                            },
                                          },
                                        },
                                        unit_amount_decimal: {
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
   * Creates a new customer object.
   */
  create(
    params?: CustomerCreateParams,
    options?: RequestOptions
  ): Promise<Response<Customer>> {
    return this._makeRequest('POST', '/v1/customers', params, options, {
      responseSchema: {
        kind: 'object',
        fields: {
          subscriptions: {
            kind: 'object',
            fields: {
              data: {
                kind: 'array',
                element: {
                  kind: 'object',
                  fields: {
                    items: {
                      kind: 'object',
                      fields: {
                        data: {
                          kind: 'array',
                          element: {
                            kind: 'object',
                            fields: {
                              plan: {
                                kind: 'object',
                                fields: {
                                  amount_decimal: {
                                    kind: 'nullable',
                                    inner: {kind: 'decimal_string'},
                                  },
                                  tiers: {
                                    kind: 'array',
                                    element: {
                                      kind: 'object',
                                      fields: {
                                        flat_amount_decimal: {
                                          kind: 'nullable',
                                          inner: {kind: 'decimal_string'},
                                        },
                                        unit_amount_decimal: {
                                          kind: 'nullable',
                                          inner: {kind: 'decimal_string'},
                                        },
                                      },
                                    },
                                  },
                                },
                              },
                              price: {
                                kind: 'object',
                                fields: {
                                  currency_options: {
                                    kind: 'array',
                                    element: {
                                      kind: 'object',
                                      fields: {
                                        tiers: {
                                          kind: 'array',
                                          element: {
                                            kind: 'object',
                                            fields: {
                                              flat_amount_decimal: {
                                                kind: 'nullable',
                                                inner: {kind: 'decimal_string'},
                                              },
                                              unit_amount_decimal: {
                                                kind: 'nullable',
                                                inner: {kind: 'decimal_string'},
                                              },
                                            },
                                          },
                                        },
                                        unit_amount_decimal: {
                                          kind: 'nullable',
                                          inner: {kind: 'decimal_string'},
                                        },
                                      },
                                    },
                                  },
                                  tiers: {
                                    kind: 'array',
                                    element: {
                                      kind: 'object',
                                      fields: {
                                        flat_amount_decimal: {
                                          kind: 'nullable',
                                          inner: {kind: 'decimal_string'},
                                        },
                                        unit_amount_decimal: {
                                          kind: 'nullable',
                                          inner: {kind: 'decimal_string'},
                                        },
                                      },
                                    },
                                  },
                                  unit_amount_decimal: {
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
              },
            },
          },
        },
      },
    }) as any;
  }
  /**
   * Search for customers you've previously created using Stripe's [Search Query Language](https://docs.stripe.com/docs/search#search-query-language).
   * Don't use search in read-after-write flows where strict consistency is necessary. Under normal operating
   * conditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up
   * to an hour behind during outages. Search functionality is not available to merchants in India.
   */
  search(
    params: CustomerSearchParams,
    options?: RequestOptions
  ): ApiSearchResultPromise<Customer> {
    return this._makeRequest('GET', '/v1/customers/search', params, options, {
      methodType: 'search',
      responseSchema: {
        kind: 'object',
        fields: {
          data: {
            kind: 'array',
            element: {
              kind: 'object',
              fields: {
                subscriptions: {
                  kind: 'object',
                  fields: {
                    data: {
                      kind: 'array',
                      element: {
                        kind: 'object',
                        fields: {
                          items: {
                            kind: 'object',
                            fields: {
                              data: {
                                kind: 'array',
                                element: {
                                  kind: 'object',
                                  fields: {
                                    plan: {
                                      kind: 'object',
                                      fields: {
                                        amount_decimal: {
                                          kind: 'nullable',
                                          inner: {kind: 'decimal_string'},
                                        },
                                        tiers: {
                                          kind: 'array',
                                          element: {
                                            kind: 'object',
                                            fields: {
                                              flat_amount_decimal: {
                                                kind: 'nullable',
                                                inner: {kind: 'decimal_string'},
                                              },
                                              unit_amount_decimal: {
                                                kind: 'nullable',
                                                inner: {kind: 'decimal_string'},
                                              },
                                            },
                                          },
                                        },
                                      },
                                    },
                                    price: {
                                      kind: 'object',
                                      fields: {
                                        currency_options: {
                                          kind: 'array',
                                          element: {
                                            kind: 'object',
                                            fields: {
                                              tiers: {
                                                kind: 'array',
                                                element: {
                                                  kind: 'object',
                                                  fields: {
                                                    flat_amount_decimal: {
                                                      kind: 'nullable',
                                                      inner: {
                                                        kind: 'decimal_string',
                                                      },
                                                    },
                                                    unit_amount_decimal: {
                                                      kind: 'nullable',
                                                      inner: {
                                                        kind: 'decimal_string',
                                                      },
                                                    },
                                                  },
                                                },
                                              },
                                              unit_amount_decimal: {
                                                kind: 'nullable',
                                                inner: {kind: 'decimal_string'},
                                              },
                                            },
                                          },
                                        },
                                        tiers: {
                                          kind: 'array',
                                          element: {
                                            kind: 'object',
                                            fields: {
                                              flat_amount_decimal: {
                                                kind: 'nullable',
                                                inner: {kind: 'decimal_string'},
                                              },
                                              unit_amount_decimal: {
                                                kind: 'nullable',
                                                inner: {kind: 'decimal_string'},
                                              },
                                            },
                                          },
                                        },
                                        unit_amount_decimal: {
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
  serializeBatchDelete(
    customer: string,
    params: Record<string, unknown> = {},
    options: {apiVersion?: string; stripeContext?: string} = {}
  ): string {
    const itemId = this._stripe._platformFunctions.uuid4();
    const stripeVersion =
      options.apiVersion || this._stripe.getApiField('version');

    const entry: Record<string, unknown> = {
      id: itemId,
      params: params,
      stripe_version: stripeVersion,
    };
    entry.path_params = {customer: customer};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
  serializeBatchUpdate(
    customer: string,
    params: Record<string, unknown> = {},
    options: {apiVersion?: string; stripeContext?: string} = {}
  ): string {
    const itemId = this._stripe._platformFunctions.uuid4();
    const stripeVersion =
      options.apiVersion || this._stripe.getApiField('version');

    const entry: Record<string, unknown> = {
      id: itemId,
      params: params,
      stripe_version: stripeVersion,
    };
    entry.path_params = {customer: customer};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
  serializeBatchDeleteDiscount(
    customer: string,
    params: Record<string, unknown> = {},
    options: {apiVersion?: string; stripeContext?: string} = {}
  ): string {
    const itemId = this._stripe._platformFunctions.uuid4();
    const stripeVersion =
      options.apiVersion || this._stripe.getApiField('version');

    const entry: Record<string, unknown> = {
      id: itemId,
      params: params,
      stripe_version: stripeVersion,
    };
    entry.path_params = {customer: customer};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
  serializeBatchCreate(
    params: Record<string, unknown> = {},
    options: {apiVersion?: string; stripeContext?: string} = {}
  ): string {
    const itemId = this._stripe._platformFunctions.uuid4();
    const stripeVersion =
      options.apiVersion || this._stripe.getApiField('version');

    const entry: Record<string, unknown> = {
      id: itemId,
      params: params,
      stripe_version: stripeVersion,
    };
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
  /**
   * Returns a list of transactions that updated the customer's [balances](https://docs.stripe.com/docs/billing/customer/balance).
   */
  listBalanceTransactions(
    id: string,
    params?: CustomerListBalanceTransactionsParams,
    options?: RequestOptions
  ): ApiListPromise<CustomerBalanceTransaction> {
    return this._makeRequest(
      'GET',
      `/v1/customers/${encodeURIComponent(id)}/balance_transactions`,
      params,
      options,
      {
        methodType: 'list',
      }
    ) as any;
  }
  /**
   * Creates an immutable transaction that updates the customer's credit [balance](https://docs.stripe.com/docs/billing/customer/balance).
   */
  createBalanceTransaction(
    id: string,
    params: CustomerCreateBalanceTransactionParams,
    options?: RequestOptions
  ): Promise<Response<CustomerBalanceTransaction>> {
    return this._makeRequest(
      'POST',
      `/v1/customers/${encodeURIComponent(id)}/balance_transactions`,
      params,
      options
    ) as any;
  }
  /**
   * Retrieves a specific customer balance transaction that updated the customer's [balances](https://docs.stripe.com/docs/billing/customer/balance).
   */
  retrieveBalanceTransaction(
    customerId: string,
    id: string,
    params?: CustomerRetrieveBalanceTransactionParams,
    options?: RequestOptions
  ): Promise<Response<CustomerBalanceTransaction>> {
    return this._makeRequest(
      'GET',
      `/v1/customers/${encodeURIComponent(
        customerId
      )}/balance_transactions/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Most credit balance transaction fields are immutable, but you may update its description and metadata.
   */
  updateBalanceTransaction(
    customerId: string,
    id: string,
    params?: CustomerUpdateBalanceTransactionParams,
    options?: RequestOptions
  ): Promise<Response<CustomerBalanceTransaction>> {
    return this._makeRequest(
      'POST',
      `/v1/customers/${encodeURIComponent(
        customerId
      )}/balance_transactions/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  serializeBatchCreateBalanceTransaction(
    customer: string,
    params: Record<string, unknown> = {},
    options: {apiVersion?: string; stripeContext?: string} = {}
  ): string {
    const itemId = this._stripe._platformFunctions.uuid4();
    const stripeVersion =
      options.apiVersion || this._stripe.getApiField('version');

    const entry: Record<string, unknown> = {
      id: itemId,
      params: params,
      stripe_version: stripeVersion,
    };
    entry.path_params = {customer: customer};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
  serializeBatchUpdateBalanceTransaction(
    customer: string,
    transaction: string,
    params: Record<string, unknown> = {},
    options: {apiVersion?: string; stripeContext?: string} = {}
  ): string {
    const itemId = this._stripe._platformFunctions.uuid4();
    const stripeVersion =
      options.apiVersion || this._stripe.getApiField('version');

    const entry: Record<string, unknown> = {
      id: itemId,
      params: params,
      stripe_version: stripeVersion,
    };
    entry.path_params = {customer: customer, transaction: transaction};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
  /**
   * Retrieves a customer's cash balance.
   */
  retrieveCashBalance(
    id: string,
    params?: CustomerRetrieveCashBalanceParams,
    options?: RequestOptions
  ): Promise<Response<CashBalance>> {
    return this._makeRequest(
      'GET',
      `/v1/customers/${encodeURIComponent(id)}/cash_balance`,
      params,
      options
    ) as any;
  }
  /**
   * Changes the settings on a customer's cash balance.
   */
  updateCashBalance(
    id: string,
    params?: CustomerUpdateCashBalanceParams,
    options?: RequestOptions
  ): Promise<Response<CashBalance>> {
    return this._makeRequest(
      'POST',
      `/v1/customers/${encodeURIComponent(id)}/cash_balance`,
      params,
      options
    ) as any;
  }
  serializeBatchUpdateCashBalance(
    customer: string,
    params: Record<string, unknown> = {},
    options: {apiVersion?: string; stripeContext?: string} = {}
  ): string {
    const itemId = this._stripe._platformFunctions.uuid4();
    const stripeVersion =
      options.apiVersion || this._stripe.getApiField('version');

    const entry: Record<string, unknown> = {
      id: itemId,
      params: params,
      stripe_version: stripeVersion,
    };
    entry.path_params = {customer: customer};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
  /**
   * Returns a list of transactions that modified the customer's [cash balance](https://docs.stripe.com/docs/payments/customer-balance).
   */
  listCashBalanceTransactions(
    id: string,
    params?: CustomerListCashBalanceTransactionsParams,
    options?: RequestOptions
  ): ApiListPromise<CustomerCashBalanceTransaction> {
    return this._makeRequest(
      'GET',
      `/v1/customers/${encodeURIComponent(id)}/cash_balance_transactions`,
      params,
      options,
      {
        methodType: 'list',
      }
    ) as any;
  }
  /**
   * Retrieves a specific cash balance transaction, which updated the customer's [cash balance](https://docs.stripe.com/docs/payments/customer-balance).
   */
  retrieveCashBalanceTransaction(
    customerId: string,
    id: string,
    params?: CustomerRetrieveCashBalanceTransactionParams,
    options?: RequestOptions
  ): Promise<Response<CustomerCashBalanceTransaction>> {
    return this._makeRequest(
      'GET',
      `/v1/customers/${encodeURIComponent(
        customerId
      )}/cash_balance_transactions/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Retrieve funding instructions for a customer cash balance. If funding instructions do not yet exist for the customer, new
   * funding instructions will be created. If funding instructions have already been created for a given customer, the same
   * funding instructions will be retrieved. In other words, we will return the same funding instructions each time.
   */
  createFundingInstructions(
    id: string,
    params: CustomerCreateFundingInstructionsParams,
    options?: RequestOptions
  ): Promise<Response<FundingInstructions>> {
    return this._makeRequest(
      'POST',
      `/v1/customers/${encodeURIComponent(id)}/funding_instructions`,
      params,
      options
    ) as any;
  }
  serializeBatchCreateFundingInstructionsFundingInstructions(
    customer: string,
    params: Record<string, unknown> = {},
    options: {apiVersion?: string; stripeContext?: string} = {}
  ): string {
    const itemId = this._stripe._platformFunctions.uuid4();
    const stripeVersion =
      options.apiVersion || this._stripe.getApiField('version');

    const entry: Record<string, unknown> = {
      id: itemId,
      params: params,
      stripe_version: stripeVersion,
    };
    entry.path_params = {customer: customer};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
  /**
   * Returns a list of PaymentMethods for a given Customer
   */
  listPaymentMethods(
    id: string,
    params?: CustomerListPaymentMethodsParams,
    options?: RequestOptions
  ): ApiListPromise<PaymentMethod> {
    return this._makeRequest(
      'GET',
      `/v1/customers/${encodeURIComponent(id)}/payment_methods`,
      params,
      options,
      {
        methodType: 'list',
      }
    ) as any;
  }
  /**
   * Retrieves a PaymentMethod object for a given Customer.
   */
  retrievePaymentMethod(
    customerId: string,
    id: string,
    params?: CustomerRetrievePaymentMethodParams,
    options?: RequestOptions
  ): Promise<Response<PaymentMethod>> {
    return this._makeRequest(
      'GET',
      `/v1/customers/${encodeURIComponent(
        customerId
      )}/payment_methods/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * List sources for a specified customer.
   */
  listSources(
    id: string,
    params?: CustomerListSourcesParams,
    options?: RequestOptions
  ): ApiListPromise<CustomerSource> {
    return this._makeRequest(
      'GET',
      `/v1/customers/${encodeURIComponent(id)}/sources`,
      params,
      options,
      {
        methodType: 'list',
      }
    ) as any;
  }
  /**
   * When you create a new credit card, you must specify a customer or recipient on which to create it.
   *
   * If the card's owner has no default card, then the new card will become the default.
   * However, if the owner already has a default, then it will not change.
   * To change the default, you should [update the customer](https://docs.stripe.com/api/customers/update) to have a new default_source.
   */
  createSource(
    id: string,
    params: CustomerCreateSourceParams,
    options?: RequestOptions
  ): Promise<Response<CustomerSource>> {
    return this._makeRequest(
      'POST',
      `/v1/customers/${encodeURIComponent(id)}/sources`,
      params,
      options
    ) as any;
  }
  /**
   * Retrieve a specified source for a given customer.
   */
  retrieveSource(
    customerId: string,
    id: string,
    params?: CustomerRetrieveSourceParams,
    options?: RequestOptions
  ): Promise<Response<CustomerSource>> {
    return this._makeRequest(
      'GET',
      `/v1/customers/${encodeURIComponent(
        customerId
      )}/sources/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Update a specified source for a given customer.
   */
  updateSource(
    customerId: string,
    id: string,
    params?: CustomerUpdateSourceParams,
    options?: RequestOptions
  ): Promise<Response<CustomerSource>> {
    return this._makeRequest(
      'POST',
      `/v1/customers/${encodeURIComponent(
        customerId
      )}/sources/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Delete a specified source for a given customer.
   */
  deleteSource(
    customerId: string,
    id: string,
    params?: CustomerDeleteSourceParams,
    options?: RequestOptions
  ): Promise<Response<CustomerSource | DeletedCustomerSource>> {
    return this._makeRequest(
      'DELETE',
      `/v1/customers/${encodeURIComponent(
        customerId
      )}/sources/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Verify a specified bank account for a given customer.
   */
  verifySource(
    customerId: string,
    id: string,
    params?: CustomerVerifySourceParams,
    options?: RequestOptions
  ): Promise<Response<BankAccount>> {
    return this._makeRequest(
      'POST',
      `/v1/customers/${encodeURIComponent(
        customerId
      )}/sources/${encodeURIComponent(id)}/verify`,
      params,
      options
    ) as any;
  }
  serializeBatchCreateSource(
    customer: string,
    params: Record<string, unknown> = {},
    options: {apiVersion?: string; stripeContext?: string} = {}
  ): string {
    const itemId = this._stripe._platformFunctions.uuid4();
    const stripeVersion =
      options.apiVersion || this._stripe.getApiField('version');

    const entry: Record<string, unknown> = {
      id: itemId,
      params: params,
      stripe_version: stripeVersion,
    };
    entry.path_params = {customer: customer};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
  serializeBatchUpdateSource(
    customer: string,
    id: string,
    params: Record<string, unknown> = {},
    options: {apiVersion?: string; stripeContext?: string} = {}
  ): string {
    const itemId = this._stripe._platformFunctions.uuid4();
    const stripeVersion =
      options.apiVersion || this._stripe.getApiField('version');

    const entry: Record<string, unknown> = {
      id: itemId,
      params: params,
      stripe_version: stripeVersion,
    };
    entry.path_params = {customer: customer, id: id};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
  serializeBatchDeleteSource(
    customer: string,
    id: string,
    params: Record<string, unknown> = {},
    options: {apiVersion?: string; stripeContext?: string} = {}
  ): string {
    const itemId = this._stripe._platformFunctions.uuid4();
    const stripeVersion =
      options.apiVersion || this._stripe.getApiField('version');

    const entry: Record<string, unknown> = {
      id: itemId,
      params: params,
      stripe_version: stripeVersion,
    };
    entry.path_params = {customer: customer, id: id};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
  serializeBatchVerifySource(
    customer: string,
    id: string,
    params: Record<string, unknown> = {},
    options: {apiVersion?: string; stripeContext?: string} = {}
  ): string {
    const itemId = this._stripe._platformFunctions.uuid4();
    const stripeVersion =
      options.apiVersion || this._stripe.getApiField('version');

    const entry: Record<string, unknown> = {
      id: itemId,
      params: params,
      stripe_version: stripeVersion,
    };
    entry.path_params = {customer: customer, id: id};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
  /**
   * Delete a location specific tax exemption for a customer.
   */
  deleteTaxExemption(
    customerId: string,
    id: string,
    params?: CustomerDeleteTaxExemptionParams,
    options?: RequestOptions
  ): Promise<Response<DeletedCustomerTaxExemption>> {
    return this._makeRequest(
      'DELETE',
      `/v1/customers/${encodeURIComponent(
        customerId
      )}/tax_exemptions/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Retrieve a location specific tax exemption for a customer.
   */
  retrieveTaxExemption(
    customerId: string,
    id: string,
    params?: CustomerRetrieveTaxExemptionParams,
    options?: RequestOptions
  ): Promise<Response<CustomerTaxExemption>> {
    return this._makeRequest(
      'GET',
      `/v1/customers/${encodeURIComponent(
        customerId
      )}/tax_exemptions/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * List all location specific tax exemptions for a customer.
   */
  listTaxExemptions(
    id: string,
    params?: CustomerListTaxExemptionsParams,
    options?: RequestOptions
  ): ApiListPromise<CustomerTaxExemption> {
    return this._makeRequest(
      'GET',
      `/v1/customers/${encodeURIComponent(id)}/tax_exemptions`,
      params,
      options,
      {
        methodType: 'list',
      }
    ) as any;
  }
  /**
   * Create a location specific tax exemption for a customer.
   */
  createTaxExemption(
    id: string,
    params: CustomerCreateTaxExemptionParams,
    options?: RequestOptions
  ): Promise<Response<CustomerTaxExemption>> {
    return this._makeRequest(
      'POST',
      `/v1/customers/${encodeURIComponent(id)}/tax_exemptions`,
      params,
      options
    ) as any;
  }
  /**
   * Deletes an existing tax_id object.
   */
  deleteTaxId(
    customerId: string,
    id: string,
    params?: CustomerDeleteTaxIdParams,
    options?: RequestOptions
  ): Promise<Response<DeletedTaxId>> {
    return this._makeRequest(
      'DELETE',
      `/v1/customers/${encodeURIComponent(
        customerId
      )}/tax_ids/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Retrieves the tax_id object with the given identifier.
   */
  retrieveTaxId(
    customerId: string,
    id: string,
    params?: CustomerRetrieveTaxIdParams,
    options?: RequestOptions
  ): Promise<Response<TaxId>> {
    return this._makeRequest(
      'GET',
      `/v1/customers/${encodeURIComponent(
        customerId
      )}/tax_ids/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Returns a list of tax IDs for a customer.
   */
  listTaxIds(
    id: string,
    params?: CustomerListTaxIdsParams,
    options?: RequestOptions
  ): ApiListPromise<TaxId> {
    return this._makeRequest(
      'GET',
      `/v1/customers/${encodeURIComponent(id)}/tax_ids`,
      params,
      options,
      {
        methodType: 'list',
      }
    ) as any;
  }
  /**
   * Creates a new tax_id object for a customer.
   */
  createTaxId(
    id: string,
    params: CustomerCreateTaxIdParams,
    options?: RequestOptions
  ): Promise<Response<TaxId>> {
    return this._makeRequest(
      'POST',
      `/v1/customers/${encodeURIComponent(id)}/tax_ids`,
      params,
      options
    ) as any;
  }
  serializeBatchDeleteTaxId(
    customer: string,
    id: string,
    params: Record<string, unknown> = {},
    options: {apiVersion?: string; stripeContext?: string} = {}
  ): string {
    const itemId = this._stripe._platformFunctions.uuid4();
    const stripeVersion =
      options.apiVersion || this._stripe.getApiField('version');

    const entry: Record<string, unknown> = {
      id: itemId,
      params: params,
      stripe_version: stripeVersion,
    };
    entry.path_params = {customer: customer, id: id};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
  serializeBatchCreateForCustomerTaxId(
    customer: string,
    params: Record<string, unknown> = {},
    options: {apiVersion?: string; stripeContext?: string} = {}
  ): string {
    const itemId = this._stripe._platformFunctions.uuid4();
    const stripeVersion =
      options.apiVersion || this._stripe.getApiField('version');

    const entry: Record<string, unknown> = {
      id: itemId,
      params: params,
      stripe_version: stripeVersion,
    };
    entry.path_params = {customer: customer};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
}
export interface Customer {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'customer';

  /**
   * The customer's billing address.
   */
  address?: Address | null;

  /**
   * The current balance, if any, that's stored on the customer in their default currency. If negative, the customer has credit to apply to their next invoice. If positive, the customer has an amount owed that's added to their next invoice. The balance only considers amounts that Stripe hasn't successfully applied to any invoice. It doesn't reflect unpaid invoices. This balance is only taken into account after invoices finalize. For multi-currency balances, see [invoice_credit_balance](https://docs.stripe.com/api/customers/object#customer_object-invoice_credit_balance).
   */
  balance: number;

  /**
   * The customer's business name.
   */
  business_name?: string;

  /**
   * The current funds being held by Stripe on behalf of the customer. You can apply these funds towards payment intents when the source is "cash_balance". The `settings[reconciliation_mode]` field describes if these funds apply to these payment intents manually or automatically.
   */
  cash_balance?: CashBalance | null;

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created: number;

  /**
   * Three-letter [ISO code for the currency](https://stripe.com/docs/currencies) the customer can be charged in for recurring billing purposes.
   */
  currency?: string | null;

  /**
   * The ID of an Account representing a customer. You can use this ID with any v1 API that accepts a customer_account parameter.
   */
  customer_account?: string | null;

  /**
   * ID of the default payment source for the customer.
   *
   * If you use payment methods created through the PaymentMethods API, see the [invoice_settings.default_payment_method](https://docs.stripe.com/api/customers/object#customer_object-invoice_settings-default_payment_method) field instead.
   */
  default_source: string | CustomerSource | null;

  /**
   * Always true for a deleted object
   */
  deleted?: void;

  /**
   * Tracks the most recent state change on any invoice belonging to the customer. Paying an invoice or marking it uncollectible via the API will set this field to false. An automatic payment failure or passing the `invoice.due_date` will set this field to `true`.
   *
   * If an invoice becomes uncollectible by [dunning](https://docs.stripe.com/billing/automatic-collection), `delinquent` doesn't reset to `false`.
   *
   * If you care whether the customer has paid their most recent subscription invoice, use `subscription.status` instead. Paying or marking uncollectible any customer invoice regardless of whether it is the latest invoice for a subscription will always set this field to `false`.
   */
  delinquent?: boolean | null;

  /**
   * An arbitrary string attached to the object. Often useful for displaying to users.
   */
  description: string | null;

  /**
   * Describes the current discount active on the customer, if there is one.
   */
  discount?: Discount | null;

  /**
   * The customer's email address.
   */
  email: string | null;

  /**
   * The customer's individual name.
   */
  individual_name?: string;

  /**
   * The current multi-currency balances, if any, that's stored on the customer. If positive in a currency, the customer has a credit to apply to their next invoice denominated in that currency. If negative, the customer has an amount owed that's added to their next invoice denominated in that currency. These balances don't apply to unpaid invoices. They solely track amounts that Stripe hasn't successfully applied to any invoice. Stripe only applies a balance in a specific currency to an invoice after that invoice (which is in the same currency) finalizes.
   */
  invoice_credit_balance?: {
    [key: string]: number;
  };

  /**
   * The prefix for the customer used to generate unique invoice numbers.
   */
  invoice_prefix?: string | null;

  invoice_settings: Customer.InvoiceSettings;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * Advertising attribution information for this customer.
   */
  marketing_attributions?: Array<Customer.MarketingAttribution>;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
   */
  metadata: Metadata;

  /**
   * The customer's full name or business name.
   */
  name?: string | null;

  /**
   * The suffix of the customer's next invoice number (for example, 0001). When the account uses account level sequencing, this parameter is ignored in API requests and the field omitted in API responses.
   */
  next_invoice_sequence?: number;

  /**
   * The customer's phone number.
   */
  phone?: string | null;

  /**
   * The customer's preferred locales (languages), ordered by preference.
   */
  preferred_locales?: Array<string> | null;

  /**
   * Redaction status of this customer. If not null, this customer is associated to a redaction job.
   */
  redaction?: Customer.Redaction | null;

  /**
   * Mailing and shipping address for the customer. Appears on invoices emailed to this customer.
   */
  shipping: Customer.Shipping | null;

  /**
   * The customer's payment sources, if any.
   */
  sources?: ApiList<CustomerSource>;

  /**
   * The customer's current subscriptions, if any.
   */
  subscriptions?: ApiList<Subscription>;

  tax?: Customer.Tax;

  /**
   * Describes the customer's tax exemption status, which is `none`, `exempt`, or `reverse`. When set to `reverse`, invoice and receipt PDFs include the following text: **"Reverse charge"**.
   */
  tax_exempt?: Customer.TaxExempt | null;

  /**
   * The customer's tax IDs.
   */
  tax_ids?: ApiList<TaxId>;

  /**
   * ID of the test clock that this customer belongs to.
   */
  test_clock?: string | TestHelpers.TestClock | null;
}
export interface DeletedCustomer {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'customer';

  /**
   * Always true for a deleted object
   */
  deleted: true;
}
export namespace Customer {
  export interface InvoiceSettings {
    /**
     * Default custom fields to be displayed on invoices for this customer.
     */
    custom_fields: Array<InvoiceSettings.CustomField> | null;

    /**
     * ID of a payment method that's attached to the customer, to be used as the customer's default payment method for subscriptions and invoices.
     */
    default_payment_method: string | PaymentMethod | null;

    /**
     * Default footer to be displayed on invoices for this customer.
     */
    footer: string | null;

    /**
     * Default options for invoice PDF rendering for this customer.
     */
    rendering_options: InvoiceSettings.RenderingOptions | null;
  }

  export interface MarketingAttribution {
    ad_conversion?: MarketingAttribution.AdConversion;

    /**
     * The advertising platform's click identifier.
     */
    click_id: string | null;

    /**
     * The Unix timestamp when the advertising interaction occurred.
     */
    occurred_at: number | null;

    /**
     * The advertising group ID from the `utm_adgroup` parameter.
     */
    utm_adgroup: string | null;

    /**
     * The advertising content identifier from the `utm_content` parameter.
     */
    utm_content: string | null;

    /**
     * The advertising campaign ID from the `utm_id` parameter.
     */
    utm_id: string | null;

    /**
     * The marketing medium from the `utm_medium` parameter.
     */
    utm_medium: string | null;

    /**
     * The referral source from the `utm_source` parameter.
     */
    utm_source: string | null;

    /**
     * The paid search term from the `utm_term` parameter.
     */
    utm_term: string | null;
  }

  export interface Redaction {
    /**
     * Indicates whether this object and its related objects have been redacted or not.
     */
    status: Redaction.Status;
  }

  export interface Shipping {
    address?: Address;

    /**
     * The delivery service that shipped a physical product, such as Fedex, UPS, USPS, etc.
     */
    carrier?: string | null;

    /**
     * Recipient name.
     */
    name?: string;

    /**
     * Recipient phone (including extension).
     */
    phone?: string | null;

    /**
     * The tracking number for a physical product, obtained from the delivery service. If multiple tracking numbers were generated for this purchase, please separate them with commas.
     */
    tracking_number?: string | null;
  }

  export interface Tax {
    /**
     * Surfaces if automatic tax computation is possible given the current customer location information.
     */
    automatic_tax: Tax.AutomaticTax;

    /**
     * A recent IP address of the customer used for tax reporting and tax location inference.
     */
    ip_address: string | null;

    /**
     * The identified tax location of the customer.
     */
    location: Tax.Location | null;

    /**
     * The tax calculation provider used for location resolution. Defaults to `stripe` when not using a [third-party provider](https://docs.stripe.com/tax/third-party-apps).
     */
    provider: Tax.Provider;
  }

  export type TaxExempt = 'exempt' | 'none' | 'reverse' | OtherString;

  export namespace InvoiceSettings {
    export interface CustomField {
      /**
       * The name of the custom field.
       */
      name: string;

      /**
       * The value of the custom field.
       */
      value: string;
    }

    export interface RenderingOptions {
      /**
       * How line-item prices and amounts will be displayed with respect to tax on invoice PDFs.
       */
      amount_tax_display: string | null;

      /**
       * ID of the invoice rendering template to be used for this customer's invoices. If set, the template will be used on all invoices for this customer unless a template is set directly on the invoice.
       */
      template: string | null;
    }
  }

  export namespace MarketingAttribution {
    export interface AdConversion {
      /**
       * Whether the customer consented to sending conversion data to an advertising platform.
       */
      consent_collected: boolean;

      /**
       * The URL of the web page where the customer converted.
       */
      source_url: string | null;

      /**
       * The user agent of the browser where the customer converted.
       */
      user_agent: string | null;
    }
  }

  export namespace Redaction {
    export type Status = 'processing' | 'redacted' | 'validated' | OtherString;
  }

  export namespace Tax {
    export type AutomaticTax =
      | 'failed'
      | 'not_collecting'
      | 'supported'
      | 'unrecognized_location'
      | OtherString;

    export interface Location {
      /**
       * The identified tax country of the customer.
       */
      country: string;

      /**
       * The data source used to infer the customer's location.
       */
      source: Location.Source;

      /**
       * The identified tax state, county, province, or region of the customer.
       */
      state: string | null;
    }

    export type Provider =
      | 'anrok'
      | 'avalara'
      | 'sphere'
      | 'stripe'
      | OtherString;

    export namespace Location {
      export type Source =
        | 'billing_address'
        | 'ip_address'
        | 'payment_method'
        | 'shipping_destination'
        | OtherString;
    }
  }
}
export interface CustomerCreateParams {
  /**
   * The customer's address. Learn about [country-specific requirements for calculating tax](https://docs.stripe.com/invoicing/taxes?dashboard-or-api=dashboard#set-up-customer).
   */
  address?: Emptyable<AddressParam>;

  /**
   * An integer amount in cents (or local equivalent) that represents the customer's current balance, which affect the customer's future invoices. A negative amount represents a credit that decreases the amount due on an invoice; a positive amount increases the amount due on an invoice.
   */
  balance?: number;

  /**
   * The customer's business name. This may be up to *150 characters*.
   */
  business_name?: Emptyable<string>;

  /**
   * Balance information and default balance settings for this customer.
   */
  cash_balance?: CustomerCreateParams.CashBalance;

  /**
   * An arbitrary string that you can attach to a customer object. It is displayed alongside the customer in the dashboard.
   */
  description?: string;

  /**
   * Customer's email address. It's displayed alongside the customer in your dashboard and can be useful for searching and tracking. This may be up to *512 characters*.
   */
  email?: string;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * The customer's full name. This may be up to *150 characters*.
   */
  individual_name?: Emptyable<string>;

  /**
   * The prefix for the customer used to generate unique invoice numbers. Must be 1–12 uppercase letters or numbers.
   */
  invoice_prefix?: string;

  /**
   * Default invoice settings for this customer.
   */
  invoice_settings?: CustomerCreateParams.InvoiceSettings;

  /**
   * Advertising attribution information for this customer. Up to 10 attributions are supported.
   */
  marketing_attributions?: Array<CustomerCreateParams.MarketingAttribution>;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: Emptyable<MetadataParam>;

  /**
   * The customer's full name or business name.
   */
  name?: string;

  /**
   * The sequence to be used on the customer's next invoice. Defaults to 1.
   */
  next_invoice_sequence?: number;

  payment_method?: string;

  /**
   * The customer's phone number.
   */
  phone?: string;

  /**
   * Customer's preferred languages, ordered by preference.
   */
  preferred_locales?: Array<string>;

  /**
   * The customer's shipping information. Appears on invoices emailed to this customer.
   */
  shipping?: Emptyable<CustomerCreateParams.Shipping>;

  source?: string;

  /**
   * Tax details about the customer.
   */
  tax?: CustomerCreateParams.Tax;

  /**
   * The customer's tax exemption. One of `none`, `exempt`, or `reverse`.
   */
  tax_exempt?: Emptyable<CustomerCreateParams.TaxExempt>;

  /**
   * The customer's tax IDs.
   */
  tax_id_data?: Array<CustomerCreateParams.TaxIdDatum>;

  /**
   * ID of the test clock to attach to the customer. By default, you can attach up to three customers to each test clock. See [test clock limits](https://docs.stripe.com/billing/testing/test-clocks/api-advanced-usage#restrictions).
   */
  test_clock?: string;

  validate?: boolean;
}
export namespace CustomerCreateParams {
  export interface CashBalance {
    /**
     * Settings controlling the behavior of the customer's cash balance,
     * such as reconciliation of funds received.
     */
    settings?: CashBalance.Settings;
  }

  export interface InvoiceSettings {
    /**
     * The list of up to 4 default custom fields to be displayed on invoices for this customer. When updating, pass an empty string to remove previously-defined fields.
     */
    custom_fields?: Emptyable<Array<InvoiceSettings.CustomField>>;

    /**
     * ID of a payment method that's attached to the customer, to be used as the customer's default payment method for subscriptions and invoices.
     */
    default_payment_method?: string;

    /**
     * Default footer to be displayed on invoices for this customer.
     */
    footer?: string;

    /**
     * Default options for invoice PDF rendering for this customer.
     */
    rendering_options?: Emptyable<InvoiceSettings.RenderingOptions>;
  }

  export interface MarketingAttribution {
    /**
     * Information used when sending conversions to an advertising platform.
     */
    ad_conversion?: MarketingAttribution.AdConversion;

    /**
     * The advertising platform's click identifier.
     */
    click_id?: string;

    /**
     * The Unix timestamp when the advertising interaction occurred.
     */
    occurred_at?: number;

    /**
     * The advertising group ID from the `utm_adgroup` parameter.
     */
    utm_adgroup?: string;

    /**
     * The advertising content identifier from the `utm_content` parameter.
     */
    utm_content?: string;

    /**
     * The advertising campaign ID from the `utm_id` parameter.
     */
    utm_id?: string;

    /**
     * The marketing medium from the `utm_medium` parameter.
     */
    utm_medium?: string;

    /**
     * The referral source from the `utm_source` parameter.
     */
    utm_source?: string;

    /**
     * The paid search term from the `utm_term` parameter.
     */
    utm_term?: string;
  }

  export interface Shipping {
    /**
     * Customer shipping address.
     */
    address: AddressParam;

    /**
     * Customer name.
     */
    name: string;

    /**
     * Customer phone (including extension).
     */
    phone?: string;
  }

  export interface Tax {
    /**
     * A recent IP address of the customer used for tax reporting and tax location inference. Stripe recommends updating the IP address when a new PaymentMethod is attached or the address field on the customer is updated. We recommend against updating this field more frequently since it could result in unexpected tax location/reporting outcomes.
     */
    ip_address?: Emptyable<string>;

    /**
     * A flag that indicates when Stripe should validate the customer tax location. Defaults to `deferred`.
     */
    validate_location?: Tax.ValidateLocation;
  }

  export type TaxExempt = 'exempt' | 'none' | 'reverse' | OtherString;

  export interface TaxIdDatum {
    /**
     * Type of the tax ID, one of `ad_nrt`, `ae_trn`, `al_tin`, `am_tin`, `ao_tin`, `ar_cuit`, `au_abn`, `au_acn`, `au_arn`, `au_wpn`, `aw_tin`, `az_tin`, `ba_tin`, `bb_tin`, `bd_bin`, `bf_ifu`, `bg_uic`, `bh_vat`, `bj_ifu`, `bo_tin`, `br_cnpj`, `br_cpf`, `bs_tin`, `bw_vat`, `by_tin`, `ca_bn`, `ca_gst_hst`, `ca_pst_bc`, `ca_pst_mb`, `ca_pst_sk`, `ca_qst`, `cd_nif`, `ch_uid`, `ch_vat`, `ci_vat`, `cl_tin`, `cm_niu`, `cn_tin`, `co_nit`, `cr_tin`, `cv_nif`, `cz_dic`, `de_stn`, `do_rcn`, `ec_ruc`, `eg_tin`, `es_cif`, `et_tin`, `eu_oss_vat`, `eu_vat`, `fo_vat`, `fr_siren`, `fr_siret`, `fr_spi`, `gb_vat`, `ge_vat`, `gh_tin`, `gi_tin`, `gn_nif`, `hk_br`, `hr_oib`, `hu_tin`, `ic_nif`, `id_npwp`, `il_vat`, `in_gst`, `is_kt`, `is_vat`, `it_cf`, `jp_cn`, `jp_rn`, `jp_trn`, `ke_pin`, `kg_tin`, `kh_tin`, `kr_brn`, `kz_bin`, `la_tin`, `li_uid`, `li_vat`, `lk_vat`, `ma_vat`, `md_cf`, `md_vat`, `me_pib`, `mk_vat`, `mr_nif`, `mu_vat`, `mx_rfc`, `my_frp`, `my_itn`, `my_sst`, `mz_nuit`, `ng_tin`, `no_vat`, `no_voec`, `np_pan`, `nz_bn`, `nz_gst`, `om_vat`, `pe_ruc`, `ph_tin`, `pl_nip`, `pt_nif`, `py_ruc`, `ro_tin`, `rs_pib`, `ru_inn`, `ru_kpp`, `sa_vat`, `sg_gst`, `sg_uen`, `si_tin`, `sm_coe`, `sn_ninea`, `sr_fin`, `sv_nit`, `th_vat`, `tj_tin`, `tr_tin`, `tt_bir`, `tt_vat`, `tw_vat`, `tz_vat`, `ua_vat`, `ug_tin`, `us_ein`, `uy_ruc`, `uz_tin`, `uz_vat`, `ve_rif`, `vn_tin`, `za_vat`, `zm_tin`, or `zw_tin`
     */
    type: TaxIdDatum.Type;

    /**
     * Value of the tax ID.
     */
    value: string;
  }

  export namespace CashBalance {
    export interface Settings {
      /**
       * Controls how funds transferred by the customer are applied to payment intents and invoices. Valid options are `automatic`, `manual`, or `merchant_default`. For more information about these reconciliation modes, see [Reconciliation](https://docs.stripe.com/payments/customer-balance/reconciliation).
       */
      reconciliation_mode?: Settings.ReconciliationMode;
    }

    export namespace Settings {
      export type ReconciliationMode =
        | 'automatic'
        | 'manual'
        | 'merchant_default'
        | OtherString;
    }
  }

  export namespace InvoiceSettings {
    export interface CustomField {
      /**
       * The name of the custom field. This may be up to 40 characters.
       */
      name: string;

      /**
       * The value of the custom field. This may be up to 140 characters.
       */
      value: string;
    }

    export interface RenderingOptions {
      /**
       * How line-item prices and amounts will be displayed with respect to tax on invoice PDFs. One of `exclude_tax` or `include_inclusive_tax`. `include_inclusive_tax` will include inclusive tax (and exclude exclusive tax) in invoice PDF amounts. `exclude_tax` will exclude all tax (inclusive and exclusive alike) from invoice PDF amounts.
       */
      amount_tax_display?: Emptyable<RenderingOptions.AmountTaxDisplay>;

      /**
       * ID of the invoice rendering template to use for future invoices.
       */
      template?: string;
    }

    export namespace RenderingOptions {
      export type AmountTaxDisplay =
        | 'exclude_tax'
        | 'include_inclusive_tax'
        | OtherString;
    }
  }

  export namespace MarketingAttribution {
    export interface AdConversion {
      /**
       * Whether the customer consented to sending conversion data to an advertising platform.
       */
      consent_collected: boolean;

      /**
       * The URL of the web page where the customer converted.
       */
      source_url?: string;

      /**
       * The user agent of the browser where the customer converted.
       */
      user_agent?: string;
    }
  }

  export namespace Tax {
    export type ValidateLocation = 'deferred' | 'immediately' | OtherString;
  }

  export namespace TaxIdDatum {
    export type Type =
      | 'ad_nrt'
      | 'ae_trn'
      | 'al_tin'
      | 'am_tin'
      | 'ao_tin'
      | 'ar_cuit'
      | 'au_abn'
      | 'au_acn'
      | 'au_arn'
      | 'au_wpn'
      | 'aw_tin'
      | 'az_tin'
      | 'ba_tin'
      | 'bb_tin'
      | 'bd_bin'
      | 'bf_ifu'
      | 'bg_uic'
      | 'bh_vat'
      | 'bj_ifu'
      | 'bo_tin'
      | 'br_cnpj'
      | 'br_cpf'
      | 'bs_tin'
      | 'bw_vat'
      | 'by_tin'
      | 'ca_bn'
      | 'ca_gst_hst'
      | 'ca_pst_bc'
      | 'ca_pst_mb'
      | 'ca_pst_sk'
      | 'ca_qst'
      | 'cd_nif'
      | 'ch_uid'
      | 'ch_vat'
      | 'ci_vat'
      | 'cl_tin'
      | 'cm_niu'
      | 'cn_tin'
      | 'co_nit'
      | 'cr_tin'
      | 'cv_nif'
      | 'cz_dic'
      | 'de_stn'
      | 'do_rcn'
      | 'ec_ruc'
      | 'eg_tin'
      | 'es_cif'
      | 'et_tin'
      | 'eu_oss_vat'
      | 'eu_vat'
      | 'fo_vat'
      | 'fr_siren'
      | 'fr_siret'
      | 'fr_spi'
      | 'gb_vat'
      | 'ge_vat'
      | 'gh_tin'
      | 'gi_tin'
      | 'gn_nif'
      | 'hk_br'
      | 'hr_oib'
      | 'hu_tin'
      | 'ic_nif'
      | 'id_npwp'
      | 'il_vat'
      | 'in_gst'
      | 'is_kt'
      | 'is_vat'
      | 'it_cf'
      | 'jp_cn'
      | 'jp_rn'
      | 'jp_trn'
      | 'ke_pin'
      | 'kg_tin'
      | 'kh_tin'
      | 'kr_brn'
      | 'kz_bin'
      | 'la_tin'
      | 'li_uid'
      | 'li_vat'
      | 'lk_vat'
      | 'ma_vat'
      | 'md_cf'
      | 'md_vat'
      | 'me_pib'
      | 'mk_vat'
      | 'mr_nif'
      | 'mu_vat'
      | 'mx_rfc'
      | 'my_frp'
      | 'my_itn'
      | 'my_sst'
      | 'mz_nuit'
      | 'ng_tin'
      | 'no_vat'
      | 'no_voec'
      | 'np_pan'
      | 'nz_bn'
      | 'nz_gst'
      | 'om_vat'
      | 'pe_ruc'
      | 'ph_tin'
      | 'pl_nip'
      | 'pt_nif'
      | 'py_ruc'
      | 'ro_tin'
      | 'rs_pib'
      | 'ru_inn'
      | 'ru_kpp'
      | 'sa_vat'
      | 'sg_gst'
      | 'sg_uen'
      | 'si_tin'
      | 'sm_coe'
      | 'sn_ninea'
      | 'sr_fin'
      | 'sv_nit'
      | 'th_vat'
      | 'tj_tin'
      | 'tr_tin'
      | 'tt_bir'
      | 'tt_vat'
      | 'tw_vat'
      | 'tz_vat'
      | 'ua_vat'
      | 'ug_tin'
      | 'us_ein'
      | 'uy_ruc'
      | 'uz_tin'
      | 'uz_vat'
      | 've_rif'
      | 'vn_tin'
      | 'za_vat'
      | 'zm_tin'
      | 'zw_tin'
      | OtherString;
  }
}
export interface CustomerRetrieveParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface CustomerUpdateParams {
  /**
   * The customer's address. Learn about [country-specific requirements for calculating tax](https://docs.stripe.com/invoicing/taxes?dashboard-or-api=dashboard#set-up-customer).
   */
  address?: Emptyable<AddressParam>;

  /**
   * An integer amount in cents (or local equivalent) that represents the customer's current balance, which affect the customer's future invoices. A negative amount represents a credit that decreases the amount due on an invoice; a positive amount increases the amount due on an invoice.
   */
  balance?: number;

  /**
   * The customer's business name. This may be up to *150 characters*.
   */
  business_name?: Emptyable<string>;

  /**
   * Balance information and default balance settings for this customer.
   */
  cash_balance?: CustomerUpdateParams.CashBalance;

  /**
   * If you are using payment methods created via the PaymentMethods API, see the [invoice_settings.default_payment_method](https://docs.stripe.com/api/customers/update#update_customer-invoice_settings-default_payment_method) parameter.
   *
   * Provide the ID of a payment source already attached to this customer to make it this customer's default payment source.
   *
   * If you want to add a new payment source and make it the default, see the [source](https://docs.stripe.com/api/customers/update#update_customer-source) property.
   */
  default_source?: string;

  /**
   * An arbitrary string that you can attach to a customer object. It is displayed alongside the customer in the dashboard.
   */
  description?: string;

  /**
   * Customer's email address. It's displayed alongside the customer in your dashboard and can be useful for searching and tracking. This may be up to *512 characters*.
   */
  email?: string;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * The customer's full name. This may be up to *150 characters*.
   */
  individual_name?: Emptyable<string>;

  /**
   * The prefix for the customer used to generate unique invoice numbers. Must be 1–12 uppercase letters or numbers.
   */
  invoice_prefix?: string;

  /**
   * Default invoice settings for this customer.
   */
  invoice_settings?: CustomerUpdateParams.InvoiceSettings;

  /**
   * Advertising attribution information for this customer. Up to 10 attributions are supported, and they can only be set once.
   */
  marketing_attributions?: Array<CustomerUpdateParams.MarketingAttribution>;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: Emptyable<MetadataParam>;

  /**
   * The customer's full name or business name.
   */
  name?: string;

  /**
   * The sequence to be used on the customer's next invoice. Defaults to 1.
   */
  next_invoice_sequence?: number;

  /**
   * The customer's phone number.
   */
  phone?: string;

  /**
   * Customer's preferred languages, ordered by preference.
   */
  preferred_locales?: Array<string>;

  /**
   * The customer's shipping information. Appears on invoices emailed to this customer.
   */
  shipping?: Emptyable<CustomerUpdateParams.Shipping>;

  source?: string;

  /**
   * Tax details about the customer.
   */
  tax?: CustomerUpdateParams.Tax;

  /**
   * The customer's tax exemption. One of `none`, `exempt`, or `reverse`.
   */
  tax_exempt?: Emptyable<CustomerUpdateParams.TaxExempt>;

  validate?: boolean;
}
export namespace CustomerUpdateParams {
  export interface CashBalance {
    /**
     * Settings controlling the behavior of the customer's cash balance,
     * such as reconciliation of funds received.
     */
    settings?: CashBalance.Settings;
  }

  export interface InvoiceSettings {
    /**
     * The list of up to 4 default custom fields to be displayed on invoices for this customer. When updating, pass an empty string to remove previously-defined fields.
     */
    custom_fields?: Emptyable<Array<InvoiceSettings.CustomField>>;

    /**
     * ID of a payment method that's attached to the customer, to be used as the customer's default payment method for subscriptions and invoices.
     */
    default_payment_method?: string;

    /**
     * Default footer to be displayed on invoices for this customer.
     */
    footer?: string;

    /**
     * Default options for invoice PDF rendering for this customer.
     */
    rendering_options?: Emptyable<InvoiceSettings.RenderingOptions>;
  }

  export interface MarketingAttribution {
    /**
     * Information used when sending conversions to an advertising platform.
     */
    ad_conversion?: MarketingAttribution.AdConversion;

    /**
     * The advertising platform's click identifier.
     */
    click_id?: string;

    /**
     * The Unix timestamp when the advertising interaction occurred.
     */
    occurred_at?: number;

    /**
     * The advertising group ID from the `utm_adgroup` parameter.
     */
    utm_adgroup?: string;

    /**
     * The advertising content identifier from the `utm_content` parameter.
     */
    utm_content?: string;

    /**
     * The advertising campaign ID from the `utm_id` parameter.
     */
    utm_id?: string;

    /**
     * The marketing medium from the `utm_medium` parameter.
     */
    utm_medium?: string;

    /**
     * The referral source from the `utm_source` parameter.
     */
    utm_source?: string;

    /**
     * The paid search term from the `utm_term` parameter.
     */
    utm_term?: string;
  }

  export interface Shipping {
    /**
     * Customer shipping address.
     */
    address: AddressParam;

    /**
     * Customer name.
     */
    name: string;

    /**
     * Customer phone (including extension).
     */
    phone?: string;
  }

  export interface Tax {
    /**
     * A recent IP address of the customer used for tax reporting and tax location inference. Stripe recommends updating the IP address when a new PaymentMethod is attached or the address field on the customer is updated. We recommend against updating this field more frequently since it could result in unexpected tax location/reporting outcomes.
     */
    ip_address?: Emptyable<string>;

    /**
     * A flag that indicates when Stripe should validate the customer tax location. Defaults to `auto`.
     */
    validate_location?: Tax.ValidateLocation;
  }

  export type TaxExempt = 'exempt' | 'none' | 'reverse' | OtherString;

  export namespace CashBalance {
    export interface Settings {
      /**
       * Controls how funds transferred by the customer are applied to payment intents and invoices. Valid options are `automatic`, `manual`, or `merchant_default`. For more information about these reconciliation modes, see [Reconciliation](https://docs.stripe.com/payments/customer-balance/reconciliation).
       */
      reconciliation_mode?: Settings.ReconciliationMode;
    }

    export namespace Settings {
      export type ReconciliationMode =
        | 'automatic'
        | 'manual'
        | 'merchant_default'
        | OtherString;
    }
  }

  export namespace InvoiceSettings {
    export interface CustomField {
      /**
       * The name of the custom field. This may be up to 40 characters.
       */
      name: string;

      /**
       * The value of the custom field. This may be up to 140 characters.
       */
      value: string;
    }

    export interface RenderingOptions {
      /**
       * How line-item prices and amounts will be displayed with respect to tax on invoice PDFs. One of `exclude_tax` or `include_inclusive_tax`. `include_inclusive_tax` will include inclusive tax (and exclude exclusive tax) in invoice PDF amounts. `exclude_tax` will exclude all tax (inclusive and exclusive alike) from invoice PDF amounts.
       */
      amount_tax_display?: Emptyable<RenderingOptions.AmountTaxDisplay>;

      /**
       * ID of the invoice rendering template to use for future invoices.
       */
      template?: string;
    }

    export namespace RenderingOptions {
      export type AmountTaxDisplay =
        | 'exclude_tax'
        | 'include_inclusive_tax'
        | OtherString;
    }
  }

  export namespace MarketingAttribution {
    export interface AdConversion {
      /**
       * Whether the customer consented to sending conversion data to an advertising platform.
       */
      consent_collected: boolean;

      /**
       * The URL of the web page where the customer converted.
       */
      source_url?: string;

      /**
       * The user agent of the browser where the customer converted.
       */
      user_agent?: string;
    }
  }

  export namespace Tax {
    export type ValidateLocation =
      | 'auto'
      | 'deferred'
      | 'immediately'
      | OtherString;
  }
}
export interface CustomerListParams extends PaginationParams {
  /**
   * Only return customers that were created during the given date interval.
   */
  created?: RangeQueryParam | number;

  /**
   * A case-sensitive filter on the list based on the customer's `email` field. The value must be a string.
   */
  email?: string;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Provides a list of customers that are associated with the specified test clock. The response will not include customers with test clocks if this parameter is not set.
   */
  test_clock?: string;
}
export interface CustomerDeleteParams {}
export interface CustomerCreateBalanceTransactionParams {
  /**
   * The integer amount in **cents (or local equivalent)** to apply to the customer's credit balance.
   */
  amount: number;

  /**
   * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies). Specifies the [`invoice_credit_balance`](https://docs.stripe.com/api/customers/object#customer_object-invoice_credit_balance) that this transaction will apply to. If the customer's `currency` is not set, it will be updated to this value.
   */
  currency: string;

  /**
   * Required when `type` is `applied_to_invoice`. Identifies the open invoice to apply the customer's balance credit to.
   */
  applied_to_invoice?: CustomerCreateBalanceTransactionParams.AppliedToInvoice;

  /**
   * An arbitrary string attached to the object. Often useful for displaying to users.
   */
  description?: string;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: Emptyable<MetadataParam>;

  /**
   * The type of customer balance transaction. Defaults to `adjustment`, which updates the customer's credit balance directly. Set to `applied_to_invoice` to apply the customer's existing credit balance to a specific open invoice.
   */
  type?: CustomerCreateBalanceTransactionParams.Type;
}
export namespace CustomerCreateBalanceTransactionParams {
  export interface AppliedToInvoice {
    /**
     * The ID of the open invoice to apply the customer's balance credit to.
     */
    invoice: string;
  }

  export type Type = 'adjustment' | 'applied_to_invoice' | OtherString;
}
export interface CustomerCreateFundingInstructionsParams {
  /**
   * Additional parameters for `bank_transfer` funding types
   */
  bank_transfer: CustomerCreateFundingInstructionsParams.BankTransfer;

  /**
   * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
   */
  currency: string;

  /**
   * The `funding_type` to get the instructions for.
   */
  funding_type: 'bank_transfer';

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export namespace CustomerCreateFundingInstructionsParams {
  export interface BankTransfer {
    /**
     * Configuration for eu_bank_transfer funding type.
     */
    eu_bank_transfer?: BankTransfer.EuBankTransfer;

    /**
     * List of address types that should be returned in the financial_addresses response. If not specified, all valid types will be returned.
     *
     * Permitted values include: `sort_code`, `zengin`, `iban`, or `spei`.
     */
    requested_address_types?: Array<BankTransfer.RequestedAddressType>;

    /**
     * The type of the `bank_transfer`
     */
    type: BankTransfer.Type;
  }

  export namespace BankTransfer {
    export interface EuBankTransfer {
      /**
       * The desired country code of the bank account information. Permitted values include: `DE`, `FR`, `IE`, or `NL`.
       */
      country: string;
    }

    export type RequestedAddressType =
      | 'iban'
      | 'sort_code'
      | 'spei'
      | 'zengin'
      | OtherString;

    export type Type =
      | 'eu_bank_transfer'
      | 'gb_bank_transfer'
      | 'jp_bank_transfer'
      | 'mx_bank_transfer'
      | 'us_bank_transfer'
      | OtherString;
  }
}
export interface CustomerCreateSourceParams {
  /**
   * Please refer to full [documentation](https://api.stripe.com) instead.
   */
  source: string;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: MetadataParam;

  validate?: boolean;
}
export interface CustomerCreateTaxExemptionParams {
  /**
   * Two-letter ISO country code for the exemption location.
   */
  country: string;

  /**
   * ISO 8601 date (YYYY-MM-DD) when the exemption becomes effective. Must be no more than one year after today's UTC date (inclusive).
   */
  effective_date: string;

  /**
   * Canada-specific exemption details. Required when country is CA; must be absent otherwise.
   */
  ca?: CustomerCreateTaxExemptionParams.Ca;

  /**
   * Spain-specific exemption details. Optional when country is ES; must be absent otherwise.
   */
  es?: CustomerCreateTaxExemptionParams.Es;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * ISO 8601 date (YYYY-MM-DD) when the exemption expires.
   */
  expiration_date?: string;

  /**
   * The reason the customer is exempt. Required when `us.tax_code_group` is `saas`.
   */
  reason?: CustomerCreateTaxExemptionParams.Reason;

  /**
   * Additional details about the exemption reason.
   */
  reason_details?: CustomerCreateTaxExemptionParams.ReasonDetails;

  /**
   * US-specific exemption details. Required when country is US; must be absent otherwise.
   */
  us?: CustomerCreateTaxExemptionParams.Us;
}
export namespace CustomerCreateTaxExemptionParams {
  export interface Ca {
    /**
     * Two-letter Canadian province code (ISO 3166-2). Required when tax_type is pst, qst, or rst.
     */
    state?: string;

    /**
     * The type of Canadian tax (gst_hst, PST, QST, RST).
     */
    tax_type: Ca.TaxType;
  }

  export interface Es {
    /**
     * Two-letter Spanish subdivision code (ISO 3166-2).
     */
    state: string;
  }

  export type Reason =
    | 'direct_pay_permit'
    | 'legacy_contract'
    | 'other'
    | OtherString;

  export interface ReasonDetails {
    /**
     * Details for the `other` exemption reason.
     */
    other?: ReasonDetails.Other;
  }

  export interface Us {
    /**
     * Two-letter US state code (ISO 3166-2).
     */
    state: string;

    /**
     * The group of tax codes this exemption applies to. Defaults to `all`. `saas` is only available when `state` is `CA`.
     */
    tax_code_group?: Us.TaxCodeGroup;
  }

  export namespace Ca {
    export type TaxType = 'gst_hst' | 'pst' | 'qst' | 'rst' | OtherString;
  }

  export namespace ReasonDetails {
    export interface Other {
      /**
       * A free-text description of the exemption reason. Maximum 5000 characters.
       */
      reason_text: string;
    }
  }

  export namespace Us {
    export type TaxCodeGroup = 'all' | 'saas' | OtherString;
  }
}
export interface CustomerCreateTaxIdParams {
  /**
   * Type of the tax ID, one of `ad_nrt`, `ae_trn`, `al_tin`, `am_tin`, `ao_tin`, `ar_cuit`, `au_abn`, `au_acn`, `au_arn`, `au_wpn`, `aw_tin`, `az_tin`, `ba_tin`, `bb_tin`, `bd_bin`, `bf_ifu`, `bg_uic`, `bh_vat`, `bj_ifu`, `bo_tin`, `br_cnpj`, `br_cpf`, `bs_tin`, `bw_vat`, `by_tin`, `ca_bn`, `ca_gst_hst`, `ca_pst_bc`, `ca_pst_mb`, `ca_pst_sk`, `ca_qst`, `cd_nif`, `ch_uid`, `ch_vat`, `ci_vat`, `cl_tin`, `cm_niu`, `cn_tin`, `co_nit`, `cr_tin`, `cv_nif`, `cz_dic`, `de_stn`, `do_rcn`, `ec_ruc`, `eg_tin`, `es_cif`, `et_tin`, `eu_oss_vat`, `eu_vat`, `fo_vat`, `fr_siren`, `fr_siret`, `fr_spi`, `gb_vat`, `ge_vat`, `gh_tin`, `gi_tin`, `gn_nif`, `hk_br`, `hr_oib`, `hu_tin`, `ic_nif`, `id_npwp`, `il_vat`, `in_gst`, `is_kt`, `is_vat`, `it_cf`, `jp_cn`, `jp_rn`, `jp_trn`, `ke_pin`, `kg_tin`, `kh_tin`, `kr_brn`, `kz_bin`, `la_tin`, `li_uid`, `li_vat`, `lk_vat`, `ma_vat`, `md_cf`, `md_vat`, `me_pib`, `mk_vat`, `mr_nif`, `mu_vat`, `mx_rfc`, `my_frp`, `my_itn`, `my_sst`, `mz_nuit`, `ng_tin`, `no_vat`, `no_voec`, `np_pan`, `nz_bn`, `nz_gst`, `om_vat`, `pe_ruc`, `ph_tin`, `pl_nip`, `pt_nif`, `py_ruc`, `ro_tin`, `rs_pib`, `ru_inn`, `ru_kpp`, `sa_vat`, `sg_gst`, `sg_uen`, `si_tin`, `sm_coe`, `sn_ninea`, `sr_fin`, `sv_nit`, `th_vat`, `tj_tin`, `tr_tin`, `tt_bir`, `tt_vat`, `tw_vat`, `tz_vat`, `ua_vat`, `ug_tin`, `us_ein`, `uy_ruc`, `uz_tin`, `uz_vat`, `ve_rif`, `vn_tin`, `za_vat`, `zm_tin`, or `zw_tin`
   */
  type: CustomerCreateTaxIdParams.Type;

  /**
   * Value of the tax ID.
   */
  value: string;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export namespace CustomerCreateTaxIdParams {
  export type Type =
    | 'ad_nrt'
    | 'ae_trn'
    | 'al_tin'
    | 'am_tin'
    | 'ao_tin'
    | 'ar_cuit'
    | 'au_abn'
    | 'au_acn'
    | 'au_arn'
    | 'au_wpn'
    | 'aw_tin'
    | 'az_tin'
    | 'ba_tin'
    | 'bb_tin'
    | 'bd_bin'
    | 'bf_ifu'
    | 'bg_uic'
    | 'bh_vat'
    | 'bj_ifu'
    | 'bo_tin'
    | 'br_cnpj'
    | 'br_cpf'
    | 'bs_tin'
    | 'bw_vat'
    | 'by_tin'
    | 'ca_bn'
    | 'ca_gst_hst'
    | 'ca_pst_bc'
    | 'ca_pst_mb'
    | 'ca_pst_sk'
    | 'ca_qst'
    | 'cd_nif'
    | 'ch_uid'
    | 'ch_vat'
    | 'ci_vat'
    | 'cl_tin'
    | 'cm_niu'
    | 'cn_tin'
    | 'co_nit'
    | 'cr_tin'
    | 'cv_nif'
    | 'cz_dic'
    | 'de_stn'
    | 'do_rcn'
    | 'ec_ruc'
    | 'eg_tin'
    | 'es_cif'
    | 'et_tin'
    | 'eu_oss_vat'
    | 'eu_vat'
    | 'fo_vat'
    | 'fr_siren'
    | 'fr_siret'
    | 'fr_spi'
    | 'gb_vat'
    | 'ge_vat'
    | 'gh_tin'
    | 'gi_tin'
    | 'gn_nif'
    | 'hk_br'
    | 'hr_oib'
    | 'hu_tin'
    | 'ic_nif'
    | 'id_npwp'
    | 'il_vat'
    | 'in_gst'
    | 'is_kt'
    | 'is_vat'
    | 'it_cf'
    | 'jp_cn'
    | 'jp_rn'
    | 'jp_trn'
    | 'ke_pin'
    | 'kg_tin'
    | 'kh_tin'
    | 'kr_brn'
    | 'kz_bin'
    | 'la_tin'
    | 'li_uid'
    | 'li_vat'
    | 'lk_vat'
    | 'ma_vat'
    | 'md_cf'
    | 'md_vat'
    | 'me_pib'
    | 'mk_vat'
    | 'mr_nif'
    | 'mu_vat'
    | 'mx_rfc'
    | 'my_frp'
    | 'my_itn'
    | 'my_sst'
    | 'mz_nuit'
    | 'ng_tin'
    | 'no_vat'
    | 'no_voec'
    | 'np_pan'
    | 'nz_bn'
    | 'nz_gst'
    | 'om_vat'
    | 'pe_ruc'
    | 'ph_tin'
    | 'pl_nip'
    | 'pt_nif'
    | 'py_ruc'
    | 'ro_tin'
    | 'rs_pib'
    | 'ru_inn'
    | 'ru_kpp'
    | 'sa_vat'
    | 'sg_gst'
    | 'sg_uen'
    | 'si_tin'
    | 'sm_coe'
    | 'sn_ninea'
    | 'sr_fin'
    | 'sv_nit'
    | 'th_vat'
    | 'tj_tin'
    | 'tr_tin'
    | 'tt_bir'
    | 'tt_vat'
    | 'tw_vat'
    | 'tz_vat'
    | 'ua_vat'
    | 'ug_tin'
    | 'us_ein'
    | 'uy_ruc'
    | 'uz_tin'
    | 'uz_vat'
    | 've_rif'
    | 'vn_tin'
    | 'za_vat'
    | 'zm_tin'
    | 'zw_tin'
    | OtherString;
}
export interface CustomerDeleteDiscountParams {}
export interface CustomerDeleteSourceParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface CustomerDeleteTaxExemptionParams {}
export interface CustomerDeleteTaxIdParams {}
export interface CustomerListBalanceTransactionsParams
  extends PaginationParams {
  /**
   * Only return customer balance transactions that were created during the given date interval.
   */
  created?: RangeQueryParam | number;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Only return transactions that are related to the specified invoice.
   */
  invoice?: string;
}
export interface CustomerListCashBalanceTransactionsParams
  extends PaginationParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface CustomerListPaymentMethodsParams extends PaginationParams {
  /**
   * This field indicates whether this payment method can be shown again to its customer in a checkout flow. Stripe products such as Checkout and Elements use this field to determine whether a payment method can be shown as a saved payment method in a checkout flow.
   */
  allow_redisplay?: CustomerListPaymentMethodsParams.AllowRedisplay;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * An optional filter on the list, based on the object `type` field. Without the filter, the list includes all current and future payment method types. If your integration expects only one type of payment method in the response, make sure to provide a type value in the request.
   */
  type?: CustomerListPaymentMethodsParams.Type;
}
export namespace CustomerListPaymentMethodsParams {
  export type AllowRedisplay =
    | 'always'
    | 'limited'
    | 'unspecified'
    | OtherString;

  export type Type =
    | 'acss_debit'
    | 'aeon_pay'
    | 'affirm'
    | 'afterpay_clearpay'
    | 'alipay'
    | 'alma'
    | 'amazon_pay'
    | 'au_becs_debit'
    | 'au_pay'
    | 'bacs_debit'
    | 'bancontact'
    | 'billie'
    | 'bizum'
    | 'blik'
    | 'boleto'
    | 'card'
    | 'carecredit'
    | 'cashapp'
    | 'crypto'
    | 'custom'
    | 'customer_balance'
    | 'dbarai'
    | 'eps'
    | 'fpx'
    | 'getflex'
    | 'gift_card'
    | 'giropay'
    | 'gopay'
    | 'grabpay'
    | 'id_bank_transfer'
    | 'ideal'
    | 'kakao_pay'
    | 'klarna'
    | 'konbini'
    | 'kr_card'
    | 'link'
    | 'mb_way'
    | 'merpay'
    | 'mobilepay'
    | 'multibanco'
    | 'naver_pay'
    | 'nz_bank_account'
    | 'oxxo'
    | 'p24'
    | 'pay_by_bank'
    | 'payco'
    | 'paynow'
    | 'paypal'
    | 'paypay'
    | 'payto'
    | 'pix'
    | 'promptpay'
    | 'qris'
    | 'rakuten_pay'
    | 'rechnung'
    | 'revolut_pay'
    | 'samsung_pay'
    | 'satispay'
    | 'scalapay'
    | 'sepa_debit'
    | 'sequra'
    | 'sezzle'
    | 'shopeepay'
    | 'sofort'
    | 'stripe_balance'
    | 'sunbit'
    | 'swish'
    | 'tamara'
    | 'toss_pay'
    | 'twint'
    | 'upi'
    | 'us_bank_account'
    | 'vipps'
    | 'wechat_pay'
    | 'zip'
    | OtherString;
}
export interface CustomerListSourcesParams extends PaginationParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Filter sources according to a particular object type.
   */
  object?: string;
}
export interface CustomerListTaxExemptionsParams extends PaginationParams {
  /**
   * Filter by two-letter ISO country code (ISO 3166-1 alpha-2).
   */
  country?: string;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface CustomerListTaxIdsParams extends PaginationParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface CustomerRetrieveBalanceTransactionParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface CustomerRetrieveCashBalanceParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface CustomerRetrieveCashBalanceTransactionParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface CustomerRetrievePaymentMethodParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface CustomerRetrieveSourceParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface CustomerRetrieveTaxExemptionParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface CustomerRetrieveTaxIdParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface CustomerSearchParams {
  /**
   * The search query string. See [search query language](https://docs.stripe.com/search#search-query-language) and the list of supported [query fields for customers](https://docs.stripe.com/search#query-fields-for-customers).
   */
  query: string;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * A limit on the number of objects to be returned. Limit can range between 1 and 100, and the default is 10.
   */
  limit?: number;

  /**
   * A cursor for pagination across multiple pages of results. Don't include this parameter on the first call. Use the next_page value returned in a previous response to request subsequent results.
   */
  page?: string;
}
export interface CustomerSerializeBatchCreateParams {}
export interface CustomerSerializeBatchCreateBalanceTransactionParams {}
export interface CustomerSerializeBatchCreateForCustomerTaxIdParams {}
export interface CustomerSerializeBatchCreateFundingInstructionsFundingInstructionsParams {}
export interface CustomerSerializeBatchCreateSourceParams {}
export interface CustomerSerializeBatchDeleteParams {}
export interface CustomerSerializeBatchDeleteDiscountParams {}
export interface CustomerSerializeBatchDeleteSourceParams {}
export interface CustomerSerializeBatchDeleteTaxIdParams {}
export interface CustomerSerializeBatchUpdateParams {}
export interface CustomerSerializeBatchUpdateBalanceTransactionParams {}
export interface CustomerSerializeBatchUpdateCashBalanceParams {}
export interface CustomerSerializeBatchUpdateSourceParams {}
export interface CustomerSerializeBatchVerifySourceParams {}
export interface CustomerUpdateBalanceTransactionParams {
  /**
   * An arbitrary string attached to the object. Often useful for displaying to users.
   */
  description?: string;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: Emptyable<MetadataParam>;
}
export interface CustomerUpdateCashBalanceParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * A hash of settings for this cash balance.
   */
  settings?: CustomerUpdateCashBalanceParams.Settings;
}
export namespace CustomerUpdateCashBalanceParams {
  export interface Settings {
    /**
     * Controls how funds transferred by the customer are applied to payment intents and invoices. Valid options are `automatic`, `manual`, or `merchant_default`. For more information about these reconciliation modes, see [Reconciliation](https://docs.stripe.com/payments/customer-balance/reconciliation).
     */
    reconciliation_mode?: Settings.ReconciliationMode;
  }

  export namespace Settings {
    export type ReconciliationMode =
      | 'automatic'
      | 'manual'
      | 'merchant_default'
      | OtherString;
  }
}
export interface CustomerUpdateSourceParams {
  /**
   * The name of the person or business that owns the bank account.
   */
  account_holder_name?: string;

  /**
   * The type of entity that holds the account. This can be either `individual` or `company`.
   */
  account_holder_type?: CustomerUpdateSourceParams.AccountHolderType;

  /**
   * City/District/Suburb/Town/Village.
   */
  address_city?: string;

  /**
   * Billing address country, if provided when creating card.
   */
  address_country?: string;

  /**
   * Address line 1 (Street address/PO Box/Company name).
   */
  address_line1?: string;

  /**
   * Address line 2 (Apartment/Suite/Unit/Building).
   */
  address_line2?: string;

  /**
   * State/County/Province/Region.
   */
  address_state?: string;

  /**
   * ZIP or postal code.
   */
  address_zip?: string;

  /**
   * Two digit number representing the card's expiration month.
   */
  exp_month?: string;

  /**
   * Four digit number representing the card's expiration year.
   */
  exp_year?: string;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: Emptyable<MetadataParam>;

  /**
   * Cardholder name.
   */
  name?: string;

  owner?: CustomerUpdateSourceParams.Owner;
}
export namespace CustomerUpdateSourceParams {
  export type AccountHolderType = 'company' | 'individual' | OtherString;

  export interface Owner {
    /**
     * Owner's address.
     */
    address?: AddressParam;

    /**
     * Owner's email address.
     */
    email?: string;

    /**
     * Owner's full name.
     */
    name?: string;

    /**
     * Owner's phone number.
     */
    phone?: string;
  }
}
export interface CustomerVerifySourceParams {
  /**
   * Two positive integers, in *cents*, equal to the values of the microdeposits sent to the bank account.
   */
  amounts?: Array<number>;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
