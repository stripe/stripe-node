// File generated from our OpenAPI spec

import {StripeResource} from '../StripeResource.js';
import {InvoiceLineItem} from './InvoiceLineItems.js';
import {Discount, DeletedDiscount} from './Discounts.js';
import {TaxId, DeletedTaxId} from './TaxIds.js';
import {Application, DeletedApplication} from './Applications.js';
import {Customer, DeletedCustomer} from './Customers.js';
import {Margin} from './Margins.js';
import {PaymentMethod} from './PaymentMethods.js';
import {CustomerSource} from './CustomerSources.js';
import {TaxRate} from './TaxRates.js';
import {Account} from './Accounts.js';
import {PaymentPlan} from './PaymentPlans.js';
import {InvoicePayment} from './InvoicePayments.js';
import {GiftCardOperation} from './GiftCardOperations.js';
import {PaymentIntent} from './PaymentIntents.js';
import {SetupIntent} from './SetupIntents.js';
import {Subscription} from './Subscriptions.js';
import {ShippingRate} from './ShippingRates.js';
import * as TestHelpers from './TestHelpers/index.js';
import * as Billing from './Billing/index.js';
import {
  Emptyable,
  MetadataParam,
  OtherString,
  AddressParam,
  PaginationParams,
  RangeQueryParam,
  Decimal,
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

export class InvoiceResource extends StripeResource {
  /**
   * Permanently deletes a one-off invoice draft. This cannot be undone. Attempts to delete invoices that are no longer in a draft state will fail; once an invoice has been finalized or if an invoice is for a subscription, it must be [voided](https://docs.stripe.com/api/invoices/void).
   */
  del(
    id: string,
    params?: InvoiceDeleteParams,
    options?: RequestOptions
  ): Promise<Response<DeletedInvoice>> {
    return this._makeRequest(
      'DELETE',
      `/v1/invoices/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Retrieves the invoice with the given ID.
   */
  retrieve(
    id: string,
    params?: InvoiceRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<Invoice>> {
    return this._makeRequest(
      'GET',
      `/v1/invoices/${encodeURIComponent(id)}`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            lines: {
              kind: 'object',
              fields: {
                data: {
                  kind: 'array',
                  element: {
                    kind: 'object',
                    fields: {
                      pricing: {
                        kind: 'nullable',
                        inner: {
                          kind: 'object',
                          fields: {
                            unit_amount_decimal: {
                              kind: 'nullable',
                              inner: {kind: 'decimal_string'},
                            },
                          },
                        },
                      },
                      quantity_decimal: {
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
      }
    ) as any;
  }
  /**
   * Draft invoices are fully editable. Once an invoice is [finalized](https://docs.stripe.com/docs/billing/invoices/workflow#finalized),
   * you can no longer change most of its details, including monetary values and collection_method. For most invoices,
   * this also includes description.
   *
   * If you would like to stop the Stripe Billing engine from automatically finalizing, reattempting payments on,
   * sending reminders for, or [automatically reconciling](https://docs.stripe.com/docs/billing/invoices/reconciliation) invoices, pass
   * auto_advance=false.
   */
  update(
    id: string,
    params?: InvoiceUpdateParams,
    options?: RequestOptions
  ): Promise<Response<Invoice>> {
    return this._makeRequest(
      'POST',
      `/v1/invoices/${encodeURIComponent(id)}`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            lines: {
              kind: 'object',
              fields: {
                data: {
                  kind: 'array',
                  element: {
                    kind: 'object',
                    fields: {
                      pricing: {
                        kind: 'nullable',
                        inner: {
                          kind: 'object',
                          fields: {
                            unit_amount_decimal: {
                              kind: 'nullable',
                              inner: {kind: 'decimal_string'},
                            },
                          },
                        },
                      },
                      quantity_decimal: {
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
      }
    ) as any;
  }
  /**
   * You can list all invoices, or list the invoices for a specific customer. The invoices are returned sorted by creation date, with the most recently created invoices appearing first.
   */
  list(
    params?: InvoiceListParams,
    options?: RequestOptions
  ): ApiListPromise<Invoice> {
    return this._makeRequest('GET', '/v1/invoices', params, options, {
      methodType: 'list',
      responseSchema: {
        kind: 'object',
        fields: {
          data: {
            kind: 'array',
            element: {
              kind: 'object',
              fields: {
                lines: {
                  kind: 'object',
                  fields: {
                    data: {
                      kind: 'array',
                      element: {
                        kind: 'object',
                        fields: {
                          pricing: {
                            kind: 'nullable',
                            inner: {
                              kind: 'object',
                              fields: {
                                unit_amount_decimal: {
                                  kind: 'nullable',
                                  inner: {kind: 'decimal_string'},
                                },
                              },
                            },
                          },
                          quantity_decimal: {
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
    }) as any;
  }
  /**
   * This endpoint creates a draft invoice for a given customer. The invoice remains a draft until you [finalize the invoice, which allows you to [pay](/api/invoices/pay) or <a href="/api/invoices/send">send](https://docs.stripe.com/api/invoices/finalize) the invoice to your customers.
   */
  create(
    params?: InvoiceCreateParams,
    options?: RequestOptions
  ): Promise<Response<Invoice>> {
    return this._makeRequest('POST', '/v1/invoices', params, options, {
      responseSchema: {
        kind: 'object',
        fields: {
          lines: {
            kind: 'object',
            fields: {
              data: {
                kind: 'array',
                element: {
                  kind: 'object',
                  fields: {
                    pricing: {
                      kind: 'nullable',
                      inner: {
                        kind: 'object',
                        fields: {
                          unit_amount_decimal: {
                            kind: 'nullable',
                            inner: {kind: 'decimal_string'},
                          },
                        },
                      },
                    },
                    quantity_decimal: {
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
    }) as any;
  }
  /**
   * Search for invoices you've previously created using Stripe's [Search Query Language](https://docs.stripe.com/docs/search#search-query-language).
   * Don't use search in read-after-write flows where strict consistency is necessary. Under normal operating
   * conditions, data is searchable in less than a minute. Occasionally, propagation of new or updated data can be up
   * to an hour behind during outages. Search functionality is not available to merchants in India.
   */
  search(
    params: InvoiceSearchParams,
    options?: RequestOptions
  ): ApiSearchResultPromise<Invoice> {
    return this._makeRequest('GET', '/v1/invoices/search', params, options, {
      methodType: 'search',
      responseSchema: {
        kind: 'object',
        fields: {
          data: {
            kind: 'array',
            element: {
              kind: 'object',
              fields: {
                lines: {
                  kind: 'object',
                  fields: {
                    data: {
                      kind: 'array',
                      element: {
                        kind: 'object',
                        fields: {
                          pricing: {
                            kind: 'nullable',
                            inner: {
                              kind: 'object',
                              fields: {
                                unit_amount_decimal: {
                                  kind: 'nullable',
                                  inner: {kind: 'decimal_string'},
                                },
                              },
                            },
                          },
                          quantity_decimal: {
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
    }) as any;
  }
  /**
   * Adds multiple line items to an invoice. This is only possible when an invoice is still a draft.
   */
  addLines(
    id: string,
    params: InvoiceAddLinesParams,
    options?: RequestOptions
  ): Promise<Response<Invoice>> {
    return this._makeRequest(
      'POST',
      `/v1/invoices/${encodeURIComponent(id)}/add_lines`,
      params,
      options,
      {
        requestSchema: {
          kind: 'object',
          fields: {
            lines: {
              kind: 'array',
              element: {
                kind: 'object',
                fields: {
                  price_data: {
                    kind: 'object',
                    fields: {unit_amount_decimal: {kind: 'decimal_string'}},
                  },
                  quantity_decimal: {kind: 'decimal_string'},
                },
              },
            },
          },
        },
        responseSchema: {
          kind: 'object',
          fields: {
            lines: {
              kind: 'object',
              fields: {
                data: {
                  kind: 'array',
                  element: {
                    kind: 'object',
                    fields: {
                      pricing: {
                        kind: 'nullable',
                        inner: {
                          kind: 'object',
                          fields: {
                            unit_amount_decimal: {
                              kind: 'nullable',
                              inner: {kind: 'decimal_string'},
                            },
                          },
                        },
                      },
                      quantity_decimal: {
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
      }
    ) as any;
  }
  /**
   * Attaches a PaymentIntent or an Out of Band Payment to the invoice, adding it to the list of payments.
   *
   * For the PaymentIntent, when the PaymentIntent's status changes to succeeded, the payment is credited
   * to the invoice, increasing its amount_paid. When the invoice is fully paid, the
   * invoice's status becomes paid.
   *
   * If the PaymentIntent's status is already succeeded when it's attached, it's
   * credited to the invoice immediately.
   *
   * See: [Partial payments](https://docs.stripe.com/docs/invoicing/partial-payments) to learn more.
   */
  attachPayment(
    id: string,
    params?: InvoiceAttachPaymentParams,
    options?: RequestOptions
  ): Promise<Response<Invoice>> {
    return this._makeRequest(
      'POST',
      `/v1/invoices/${encodeURIComponent(id)}/attach_payment`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            lines: {
              kind: 'object',
              fields: {
                data: {
                  kind: 'array',
                  element: {
                    kind: 'object',
                    fields: {
                      pricing: {
                        kind: 'nullable',
                        inner: {
                          kind: 'object',
                          fields: {
                            unit_amount_decimal: {
                              kind: 'nullable',
                              inner: {kind: 'decimal_string'},
                            },
                          },
                        },
                      },
                      quantity_decimal: {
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
      }
    ) as any;
  }
  /**
   * Detaches a payment from the invoice, removing it from the list of payments
   */
  detachPayment(
    id: string,
    params?: InvoiceDetachPaymentParams,
    options?: RequestOptions
  ): Promise<Response<Invoice>> {
    return this._makeRequest(
      'POST',
      `/v1/invoices/${encodeURIComponent(id)}/detach_payment`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            lines: {
              kind: 'object',
              fields: {
                data: {
                  kind: 'array',
                  element: {
                    kind: 'object',
                    fields: {
                      pricing: {
                        kind: 'nullable',
                        inner: {
                          kind: 'object',
                          fields: {
                            unit_amount_decimal: {
                              kind: 'nullable',
                              inner: {kind: 'decimal_string'},
                            },
                          },
                        },
                      },
                      quantity_decimal: {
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
      }
    ) as any;
  }
  /**
   * Stripe automatically finalizes drafts before sending and attempting payment on invoices. However, if you'd like to finalize a draft invoice manually, you can do so using this method.
   */
  finalizeInvoice(
    id: string,
    params?: InvoiceFinalizeInvoiceParams,
    options?: RequestOptions
  ): Promise<Response<Invoice>> {
    return this._makeRequest(
      'POST',
      `/v1/invoices/${encodeURIComponent(id)}/finalize`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            lines: {
              kind: 'object',
              fields: {
                data: {
                  kind: 'array',
                  element: {
                    kind: 'object',
                    fields: {
                      pricing: {
                        kind: 'nullable',
                        inner: {
                          kind: 'object',
                          fields: {
                            unit_amount_decimal: {
                              kind: 'nullable',
                              inner: {kind: 'decimal_string'},
                            },
                          },
                        },
                      },
                      quantity_decimal: {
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
      }
    ) as any;
  }
  /**
   * Marking an invoice as uncollectible is useful for keeping track of bad debts that can be written off for accounting purposes.
   */
  markUncollectible(
    id: string,
    params?: InvoiceMarkUncollectibleParams,
    options?: RequestOptions
  ): Promise<Response<Invoice>> {
    return this._makeRequest(
      'POST',
      `/v1/invoices/${encodeURIComponent(id)}/mark_uncollectible`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            lines: {
              kind: 'object',
              fields: {
                data: {
                  kind: 'array',
                  element: {
                    kind: 'object',
                    fields: {
                      pricing: {
                        kind: 'nullable',
                        inner: {
                          kind: 'object',
                          fields: {
                            unit_amount_decimal: {
                              kind: 'nullable',
                              inner: {kind: 'decimal_string'},
                            },
                          },
                        },
                      },
                      quantity_decimal: {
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
      }
    ) as any;
  }
  /**
   * Stripe automatically creates and then attempts to collect payment on invoices for customers on subscriptions according to your [subscriptions settings](https://dashboard.stripe.com/account/billing/automatic). However, if you'd like to attempt payment on an invoice out of the normal collection schedule or for some other reason, you can do so.
   */
  pay(
    id: string,
    params?: InvoicePayParams,
    options?: RequestOptions
  ): Promise<Response<Invoice>> {
    return this._makeRequest(
      'POST',
      `/v1/invoices/${encodeURIComponent(id)}/pay`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            lines: {
              kind: 'object',
              fields: {
                data: {
                  kind: 'array',
                  element: {
                    kind: 'object',
                    fields: {
                      pricing: {
                        kind: 'nullable',
                        inner: {
                          kind: 'object',
                          fields: {
                            unit_amount_decimal: {
                              kind: 'nullable',
                              inner: {kind: 'decimal_string'},
                            },
                          },
                        },
                      },
                      quantity_decimal: {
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
      }
    ) as any;
  }
  /**
   * Removes multiple line items from an invoice. This is only possible when an invoice is still a draft.
   */
  removeLines(
    id: string,
    params: InvoiceRemoveLinesParams,
    options?: RequestOptions
  ): Promise<Response<Invoice>> {
    return this._makeRequest(
      'POST',
      `/v1/invoices/${encodeURIComponent(id)}/remove_lines`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            lines: {
              kind: 'object',
              fields: {
                data: {
                  kind: 'array',
                  element: {
                    kind: 'object',
                    fields: {
                      pricing: {
                        kind: 'nullable',
                        inner: {
                          kind: 'object',
                          fields: {
                            unit_amount_decimal: {
                              kind: 'nullable',
                              inner: {kind: 'decimal_string'},
                            },
                          },
                        },
                      },
                      quantity_decimal: {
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
      }
    ) as any;
  }
  /**
   * Stripe will automatically send invoices to customers according to your [subscriptions settings](https://dashboard.stripe.com/account/billing/automatic). However, if you'd like to manually send an invoice to your customer out of the normal schedule, you can do so. When sending invoices that have already been paid, there will be no reference to the payment in the email.
   *
   * Requests made in a sandbox result in no emails being sent, despite sending an invoice.sent event.
   */
  sendInvoice(
    id: string,
    params?: InvoiceSendInvoiceParams,
    options?: RequestOptions
  ): Promise<Response<Invoice>> {
    return this._makeRequest(
      'POST',
      `/v1/invoices/${encodeURIComponent(id)}/send`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            lines: {
              kind: 'object',
              fields: {
                data: {
                  kind: 'array',
                  element: {
                    kind: 'object',
                    fields: {
                      pricing: {
                        kind: 'nullable',
                        inner: {
                          kind: 'object',
                          fields: {
                            unit_amount_decimal: {
                              kind: 'nullable',
                              inner: {kind: 'decimal_string'},
                            },
                          },
                        },
                      },
                      quantity_decimal: {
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
      }
    ) as any;
  }
  /**
   * Updates multiple line items on an invoice. This is only possible when an invoice is still a draft.
   */
  updateLines(
    id: string,
    params: InvoiceUpdateLinesParams,
    options?: RequestOptions
  ): Promise<Response<Invoice>> {
    return this._makeRequest(
      'POST',
      `/v1/invoices/${encodeURIComponent(id)}/update_lines`,
      params,
      options,
      {
        requestSchema: {
          kind: 'object',
          fields: {
            lines: {
              kind: 'array',
              element: {
                kind: 'object',
                fields: {
                  price_data: {
                    kind: 'object',
                    fields: {unit_amount_decimal: {kind: 'decimal_string'}},
                  },
                  quantity_decimal: {kind: 'decimal_string'},
                },
              },
            },
          },
        },
        responseSchema: {
          kind: 'object',
          fields: {
            lines: {
              kind: 'object',
              fields: {
                data: {
                  kind: 'array',
                  element: {
                    kind: 'object',
                    fields: {
                      pricing: {
                        kind: 'nullable',
                        inner: {
                          kind: 'object',
                          fields: {
                            unit_amount_decimal: {
                              kind: 'nullable',
                              inner: {kind: 'decimal_string'},
                            },
                          },
                        },
                      },
                      quantity_decimal: {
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
      }
    ) as any;
  }
  /**
   * Mark a finalized invoice as void. This cannot be undone. Voiding an invoice is similar to [deletion](https://docs.stripe.com/api/invoices/delete), however it only applies to finalized invoices and maintains a papertrail where the invoice can still be found.
   *
   * Consult with local regulations to determine whether and how an invoice might be amended, canceled, or voided in the jurisdiction you're doing business in. You might need to [issue another invoice or <a href="/api/credit_notes/create">credit note](https://docs.stripe.com/api/invoices/create) instead. Stripe recommends that you consult with your legal counsel for advice specific to your business.
   */
  voidInvoice(
    id: string,
    params?: InvoiceVoidInvoiceParams,
    options?: RequestOptions
  ): Promise<Response<Invoice>> {
    return this._makeRequest(
      'POST',
      `/v1/invoices/${encodeURIComponent(id)}/void`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            lines: {
              kind: 'object',
              fields: {
                data: {
                  kind: 'array',
                  element: {
                    kind: 'object',
                    fields: {
                      pricing: {
                        kind: 'nullable',
                        inner: {
                          kind: 'object',
                          fields: {
                            unit_amount_decimal: {
                              kind: 'nullable',
                              inner: {kind: 'decimal_string'},
                            },
                          },
                        },
                      },
                      quantity_decimal: {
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
      }
    ) as any;
  }
  /**
   * At any time, you can preview the upcoming invoice for a subscription or subscription schedule. This will show you all the charges that are pending, including subscription renewal charges, invoice item charges, etc. It will also show you any discounts that are applicable to the invoice.
   *
   * You can also preview the effects of creating or updating a subscription or subscription schedule, including a preview of any prorations that will take place. To ensure that the actual proration is calculated exactly the same as the previewed proration, you should pass the subscription_details.proration_date parameter when doing the actual subscription update.
   *
   * The recommended way to get only the prorations being previewed on the invoice is to consider line items where parent.subscription_item_details.proration is true.
   *
   * Note that when you are viewing an upcoming invoice, you are simply viewing a preview – the invoice has not yet been created. As such, the upcoming invoice will not show up in invoice listing calls, and you cannot use the API to pay or edit the invoice. If you want to change the amount that your customer will be billed, you can add, remove, or update pending invoice items, or update the customer's discount.
   *
   * Note: Currency conversion calculations use the latest exchange rates. Exchange rates may vary between the time of the preview and the time of the actual invoice creation. [Learn more](https://docs.stripe.com/currencies/conversions)
   */
  createPreview(
    params?: InvoiceCreatePreviewParams,
    options?: RequestOptions
  ): Promise<Response<Invoice>> {
    return this._makeRequest(
      'POST',
      '/v1/invoices/create_preview',
      params,
      options,
      {
        requestSchema: {
          kind: 'object',
          fields: {
            invoice_items: {
              kind: 'array',
              element: {
                kind: 'object',
                fields: {
                  price_data: {
                    kind: 'object',
                    fields: {unit_amount_decimal: {kind: 'decimal_string'}},
                  },
                  quantity_decimal: {kind: 'decimal_string'},
                  unit_amount_decimal: {kind: 'decimal_string'},
                },
              },
            },
            schedule_details: {
              kind: 'object',
              fields: {
                phases: {
                  kind: 'array',
                  element: {
                    kind: 'object',
                    fields: {
                      add_invoice_items: {
                        kind: 'array',
                        element: {
                          kind: 'object',
                          fields: {
                            price_data: {
                              kind: 'object',
                              fields: {
                                unit_amount_decimal: {kind: 'decimal_string'},
                              },
                            },
                          },
                        },
                      },
                      items: {
                        kind: 'array',
                        element: {
                          kind: 'object',
                          fields: {
                            price_data: {
                              kind: 'object',
                              fields: {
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
            subscription_details: {
              kind: 'object',
              fields: {
                items: {
                  kind: 'array',
                  element: {
                    kind: 'object',
                    fields: {
                      price_data: {
                        kind: 'object',
                        fields: {unit_amount_decimal: {kind: 'decimal_string'}},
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
            lines: {
              kind: 'object',
              fields: {
                data: {
                  kind: 'array',
                  element: {
                    kind: 'object',
                    fields: {
                      pricing: {
                        kind: 'nullable',
                        inner: {
                          kind: 'object',
                          fields: {
                            unit_amount_decimal: {
                              kind: 'nullable',
                              inner: {kind: 'decimal_string'},
                            },
                          },
                        },
                      },
                      quantity_decimal: {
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
      }
    ) as any;
  }
  serializeBatchDelete(
    invoice: string,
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
    entry.path_params = {invoice: invoice};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
  serializeBatchUpdate(
    invoice: string,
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
    entry.path_params = {invoice: invoice};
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
  serializeBatchAddLines(
    invoice: string,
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
    entry.path_params = {invoice: invoice};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
  serializeBatchFinalizeInvoice(
    invoice: string,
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
    entry.path_params = {invoice: invoice};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
  serializeBatchMarkUncollectible(
    invoice: string,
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
    entry.path_params = {invoice: invoice};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
  serializeBatchPay(
    invoice: string,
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
    entry.path_params = {invoice: invoice};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
  serializeBatchRemoveLines(
    invoice: string,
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
    entry.path_params = {invoice: invoice};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
  serializeBatchSendInvoice(
    invoice: string,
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
    entry.path_params = {invoice: invoice};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
  serializeBatchUpdateLines(
    invoice: string,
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
    entry.path_params = {invoice: invoice};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
  serializeBatchVoidInvoice(
    invoice: string,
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
    entry.path_params = {invoice: invoice};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
  serializeBatchCreatePreview(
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
   * When retrieving an invoice, you'll get a lines property containing the total count of line items and the first handful of those items. There is also a URL where you can retrieve the full (paginated) list of line items.
   */
  listLineItems(
    id: string,
    params?: InvoiceListLineItemsParams,
    options?: RequestOptions
  ): ApiListPromise<InvoiceLineItem> {
    return this._makeRequest(
      'GET',
      `/v1/invoices/${encodeURIComponent(id)}/lines`,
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
                  pricing: {
                    kind: 'nullable',
                    inner: {
                      kind: 'object',
                      fields: {
                        unit_amount_decimal: {
                          kind: 'nullable',
                          inner: {kind: 'decimal_string'},
                        },
                      },
                    },
                  },
                  quantity_decimal: {
                    kind: 'nullable',
                    inner: {kind: 'decimal_string'},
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
   * Updates an invoice's line item. Some fields, such as tax_amounts, only live on the invoice line item,
   * so they can only be updated through this endpoint. Other fields, such as amount, live on both the invoice
   * item and the invoice line item, so updates on this endpoint will propagate to the invoice item as well.
   * Updating an invoice's line item is only possible before the invoice is finalized.
   */
  updateLineItem(
    invoiceId: string,
    id: string,
    params?: InvoiceUpdateLineItemParams,
    options?: RequestOptions
  ): Promise<Response<InvoiceLineItem>> {
    return this._makeRequest(
      'POST',
      `/v1/invoices/${encodeURIComponent(invoiceId)}/lines/${encodeURIComponent(
        id
      )}`,
      params,
      options,
      {
        requestSchema: {
          kind: 'object',
          fields: {
            price_data: {
              kind: 'object',
              fields: {unit_amount_decimal: {kind: 'decimal_string'}},
            },
            quantity_decimal: {kind: 'decimal_string'},
          },
        },
        responseSchema: {
          kind: 'object',
          fields: {
            pricing: {
              kind: 'nullable',
              inner: {
                kind: 'object',
                fields: {
                  unit_amount_decimal: {
                    kind: 'nullable',
                    inner: {kind: 'decimal_string'},
                  },
                },
              },
            },
            quantity_decimal: {
              kind: 'nullable',
              inner: {kind: 'decimal_string'},
            },
          },
        },
      }
    ) as any;
  }
  serializeBatchUpdateLineItem(
    invoice: string,
    lineItemId: string,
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
    entry.path_params = {invoice: invoice, line_item_id: lineItemId};
    if (options.stripeContext) {
      entry.context = options.stripeContext;
    }
    return JSON.stringify(entry);
  }
}
export interface Invoice {
  /**
   * Unique identifier for the object. For preview invoices created using the [create preview](https://stripe.com/docs/api/invoices/create_preview) endpoint, this id will be prefixed with `upcoming_in`.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'invoice';

  /**
   * The country of the business associated with this invoice, most often the business creating the invoice.
   */
  account_country: string | null;

  /**
   * The public name of the business associated with this invoice, most often the business creating the invoice.
   */
  account_name: string | null;

  /**
   * The account tax IDs associated with the invoice. Only editable when the invoice is a draft.
   */
  account_tax_ids: Array<string | TaxId | DeletedTaxId> | null;

  /**
   * Final amount due at this time for this invoice. If the invoice's total is smaller than the minimum charge amount, for example, or if there is account credit that can be applied to the invoice, the `amount_due` may be 0. If there is a positive `starting_balance` for the invoice (the customer owes money), the `amount_due` will also take that into account. The charge that gets generated for the invoice will be for the amount specified in `amount_due`.
   */
  amount_due: number;

  /**
   * Amount that was overpaid on the invoice. The amount overpaid is credited to the customer's credit balance.
   */
  amount_overpaid: number;

  /**
   * The amount, in cents (or local equivalent), that was paid.
   */
  amount_paid: number;

  /**
   * Amount, in cents (or local equivalent), that was paid on the invoice outside of Stripe.
   */
  amount_paid_off_stripe?: number;

  /**
   * The difference between amount_due and amount_paid, in cents (or local equivalent).
   */
  amount_remaining: number;

  /**
   * This is the sum of all the shipping amounts.
   */
  amount_shipping: number;

  /**
   * List of expected payments and corresponding due dates. This value will be null for invoices where collection_method=charge_automatically.
   */
  amounts_due?: Array<Invoice.AmountsDue> | null;

  /**
   * ID of the Connect Application that created the invoice.
   */
  application: string | Application | DeletedApplication | null;

  /**
   * Number of payment attempts made for this invoice, from the perspective of the payment retry schedule. Any payment attempt counts as the first attempt, and subsequently only automatic retries increment the attempt count. In other words, manual payment attempts after the first attempt do not affect the retry schedule. If a failure is returned with a non-retryable return code, the invoice can no longer be retried unless a new payment method is obtained. Retries will continue to be scheduled, and attempt_count will continue to increment, but retries will only be executed if a new payment method is obtained.
   */
  attempt_count: number;

  /**
   * Whether an attempt has been made to pay the invoice. An invoice is not attempted until 1 hour after the `invoice.created` webhook, for example, so you might not want to display that invoice as unpaid to your users.
   */
  attempted: boolean;

  /**
   * Controls whether Stripe performs [automatic collection](https://docs.stripe.com/invoicing/integration/automatic-advancement-collection) of the invoice. If `false`, the invoice's state doesn't automatically advance without an explicit action.
   */
  auto_advance?: boolean;

  automatic_tax: Invoice.AutomaticTax;

  /**
   * The time when this invoice is currently scheduled to be automatically finalized. The field will be `null` if the invoice is not scheduled to finalize in the future. If the invoice is not in the draft state, this field will always be `null` - see `finalized_at` for the time when an already-finalized invoice was finalized.
   */
  automatically_finalizes_at: number | null;

  /**
   * Indicates the reason why the invoice was created.
   *
   * * `manual`: Unrelated to a subscription, for example, created via the invoice editor.
   * * `subscription`: No longer in use. Applies to subscriptions from before May 2018 where no distinction was made between updates, cycles, and thresholds.
   * * `subscription_create`: A new subscription was created.
   * * `subscription_cycle`: A subscription advanced into a new period.
   * * `subscription_threshold`: A subscription reached a billing threshold.
   * * `subscription_update`: A subscription was updated.
   * * `upcoming`: Reserved for upcoming invoices created through the Create Preview Invoice API or when an `invoice.upcoming` event is generated for an upcoming invoice on a subscription.
   */
  billing_reason: Invoice.BillingReason | null;

  /**
   * Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay this invoice using the default source attached to the customer. When sending an invoice, Stripe will email this invoice to the customer with payment instructions.
   */
  collection_method: Invoice.CollectionMethod;

  /**
   * The confirmation secret associated with this invoice. Currently, this contains the client_secret of the PaymentIntent that Stripe creates during invoice finalization.
   */
  confirmation_secret?: Invoice.ConfirmationSecret | null;

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created: number;

  /**
   * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
   */
  currency: string;

  /**
   * Custom fields displayed on the invoice.
   */
  custom_fields: Array<Invoice.CustomField> | null;

  /**
   * The ID of the customer to bill.
   */
  customer: string | Customer | DeletedCustomer | null;

  /**
   * The ID of the account representing the customer to bill.
   */
  customer_account: string | null;

  /**
   * The customer's address. Until the invoice is finalized, this field will equal `customer.address`. Once the invoice is finalized, this field will no longer be updated.
   */
  customer_address: Address | null;

  /**
   * The customer balance amounts applied to this invoice.
   */
  customer_balance?: Invoice.CustomerBalance | null;

  /**
   * The customer's email. Until the invoice is finalized, this field will equal `customer.email`. Once the invoice is finalized, this field will no longer be updated.
   */
  customer_email: string | null;

  /**
   * The customer's name. Until the invoice is finalized, this field will equal `customer.name`. Once the invoice is finalized, this field will no longer be updated.
   */
  customer_name: string | null;

  /**
   * The customer's phone number. Until the invoice is finalized, this field will equal `customer.phone`. Once the invoice is finalized, this field will no longer be updated.
   */
  customer_phone: string | null;

  /**
   * The customer's shipping information. Until the invoice is finalized, this field will equal `customer.shipping`. Once the invoice is finalized, this field will no longer be updated.
   */
  customer_shipping: Invoice.CustomerShipping | null;

  /**
   * The customer's tax exempt status. Until the invoice is finalized, this field will equal `customer.tax_exempt`. Once the invoice is finalized, this field will no longer be updated.
   */
  customer_tax_exempt: Invoice.CustomerTaxExempt | null;

  /**
   * The customer's tax IDs. Until the invoice is finalized, this field will contain the same tax IDs as `customer.tax_ids`. Once the invoice is finalized, this field will no longer be updated.
   */
  customer_tax_ids?: Array<Invoice.CustomerTaxId> | null;

  /**
   * The margins applied to the invoice. Can be overridden by line item `margins`. Use `expand[]=default_margins` to expand each margin.
   */
  default_margins?: Array<string | Margin> | null;

  /**
   * ID of the default payment method for the invoice. It must belong to the customer associated with the invoice. If not set, defaults to the subscription's default payment method, if any, or to the default payment method in the customer's invoice settings.
   */
  default_payment_method: string | PaymentMethod | null;

  /**
   * ID of the default payment source for the invoice. It must belong to the customer associated with the invoice and be in a chargeable state. If not set, defaults to the subscription's default source, if any, or to the customer's default source.
   */
  default_source: string | CustomerSource | null;

  /**
   * The tax rates applied to this invoice, if any.
   */
  default_tax_rates: Array<TaxRate>;

  /**
   * Always true for a deleted object
   */
  deleted?: void;

  /**
   * An arbitrary string attached to the object. Often useful for displaying to users. Referenced as 'memo' in the Dashboard.
   */
  description: string | null;

  /**
   * The discounts applied to the invoice. Line item discounts are applied before invoice discounts. Use `expand[]=discounts` to expand each discount.
   */
  discounts: Array<string | Discount | DeletedDiscount>;

  /**
   * The date on which payment for this invoice is due. This value will be `null` for invoices where `collection_method=charge_automatically`.
   */
  due_date: number | null;

  /**
   * The date when this invoice is in effect. Same as `finalized_at` unless overwritten. When defined, this value replaces the system-generated 'Date of issue' printed on the invoice PDF and receipt.
   */
  effective_at: number | null;

  /**
   * Ending customer balance after the invoice is finalized. Invoices are finalized approximately an hour after successful webhook delivery or when payment collection is attempted for the invoice. If the invoice has not been finalized yet, this will be null.
   */
  ending_balance: number | null;

  /**
   * Footer displayed on the invoice.
   */
  footer: string | null;

  /**
   * Details of the invoice that was cloned. See the [revision documentation](https://docs.stripe.com/invoicing/invoice-revisions) for more details.
   */
  from_invoice: Invoice.FromInvoice | null;

  /**
   * The URL for the hosted invoice page, which allows customers to view and pay an invoice. If the invoice has not been finalized yet, this will be null.
   */
  hosted_invoice_url?: string | null;

  /**
   * The link to download the PDF for the invoice. If the invoice has not been finalized yet, this will be null.
   */
  invoice_pdf?: string | null;

  issuer: Invoice.Issuer;

  /**
   * The error encountered during the previous attempt to finalize the invoice. This field is cleared when the invoice is successfully finalized.
   */
  last_finalization_error: Invoice.LastFinalizationError | null;

  /**
   * The ID of the most recent non-draft revision of this invoice
   */
  latest_revision: string | Invoice | null;

  /**
   * The individual line items that make up the invoice. `lines` is sorted as follows: (1) pending invoice items (including prorations) in reverse chronological order, (2) subscription items in reverse chronological order, and (3) invoice items added after invoice creation in chronological order.
   */
  lines: ApiList<InvoiceLineItem>;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  managed_payments?: Invoice.ManagedPayments | null;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
   */
  metadata: Metadata | null;

  /**
   * The time at which payment will next be attempted. This value will be `null` for invoices where `collection_method=send_invoice`.
   */
  next_payment_attempt: number | null;

  /**
   * A unique, identifying string that appears on emails sent to the customer for this invoice. This starts with the customer's unique invoice_prefix if it is specified.
   */
  number: string | null;

  /**
   * The account (if any) for which the funds of the invoice payment are intended. If set, the invoice will be presented with the branding and support information of the specified account. See the [Invoices with Connect](https://docs.stripe.com/billing/invoices/connect) documentation for details.
   */
  on_behalf_of: string | Account | null;

  /**
   * The parent that generated this invoice
   */
  parent: Invoice.Parent | null;

  /**
   * The ID of the payment plan associated with this invoice, if any. Use `expand[]=payment_plan` to include the full payment plan object.
   */
  payment_plan?: string | PaymentPlan;

  payment_settings: Invoice.PaymentSettings;

  /**
   * Payments for this invoice. Use [invoice payment](https://docs.stripe.com/api/invoice-payment) to get more details.
   */
  payments?: ApiList<InvoicePayment>;

  /**
   * The latest timestamp at which invoice items can be associated with this invoice. Use the [line item period](https://docs.stripe.com/api/invoices/line_item#invoice_line_item_object-period) to get the service period for each price.
   */
  period_end: number;

  /**
   * The earliest timestamp at which invoice items can be associated with this invoice. Use the [line item period](https://docs.stripe.com/api/invoices/line_item#invoice_line_item_object-period) to get the service period for each price.
   */
  period_start: number;

  /**
   * Total amount of all post-payment credit notes issued for this invoice.
   */
  post_payment_credit_notes_amount: number;

  /**
   * Total amount of all pre-payment credit notes issued for this invoice.
   */
  pre_payment_credit_notes_amount: number;

  /**
   * This is the transaction number that appears on email receipts sent for this invoice.
   */
  receipt_number: string | null;

  /**
   * The rendering-related settings that control how invoices render in customer-facing interfaces such as the PDF or hosted invoice page.
   */
  rendering: Invoice.Rendering | null;

  /**
   * The details of the cost of shipping, including the ShippingRate applied on the invoice.
   */
  shipping_cost: Invoice.ShippingCost | null;

  /**
   * Shipping details for the invoice. The Invoice PDF will use the `shipping_details` value if it is set, otherwise the PDF will render the shipping address from the customer.
   */
  shipping_details: Invoice.ShippingDetails | null;

  /**
   * Starting customer balance before the invoice is finalized. If the invoice has not been finalized yet, this will be the current customer balance. For revision invoices, this also includes any customer balance that was applied to the original invoice.
   */
  starting_balance: number;

  /**
   * Extra information about an invoice for the customer's credit card statement.
   */
  statement_descriptor: string | null;

  /**
   * The status of the invoice, one of `draft`, `open`, `paid`, `uncollectible`, or `void`. [Learn more](https://docs.stripe.com/billing/invoices/workflow#workflow-overview)
   */
  status: Invoice.Status | null;

  status_details?: Invoice.StatusDetails;

  status_transitions: Invoice.StatusTransitions;

  /**
   * Total of all subscriptions, invoice items, and prorations on the invoice before any invoice level discount or exclusive tax is applied. Item discounts are already incorporated
   */
  subtotal: number;

  /**
   * The integer amount in cents (or local equivalent) representing the subtotal of the invoice before any invoice level discount or tax is applied. Item discounts are already incorporated
   */
  subtotal_excluding_tax: number | null;

  /**
   * ID of the test clock this invoice belongs to.
   */
  test_clock: string | TestHelpers.TestClock | null;

  threshold_reason?: Invoice.ThresholdReason;

  /**
   * Total after discounts and taxes.
   */
  total: number;

  /**
   * The aggregate amounts calculated per discount across all line items.
   */
  total_discount_amounts: Array<Invoice.TotalDiscountAmount> | null;

  /**
   * The integer amount in cents (or local equivalent) representing the total amount of the invoice including all discounts but excluding all tax.
   */
  total_excluding_tax: number | null;

  /**
   * The aggregate amounts calculated per margin across all line items.
   */
  total_margin_amounts?: Array<Invoice.TotalMarginAmount> | null;

  /**
   * Contains pretax credit amounts (ex: discount, credit grants, etc) that apply to this invoice. This is a combined list of total_pretax_credit_amounts across all invoice line items.
   */
  total_pretax_credit_amounts: Array<Invoice.TotalPretaxCreditAmount> | null;

  /**
   * The aggregate tax information of all line items.
   */
  total_taxes: Array<Invoice.TotalTax> | null;

  /**
   * Invoices are automatically paid or sent 1 hour after webhooks are delivered, or until all webhook delivery attempts have [been exhausted](https://docs.stripe.com/billing/webhooks#understand). This field tracks the time when webhooks for this invoice were successfully delivered. If the invoice had no webhooks to deliver, this will be set while the invoice is being created.
   */
  webhooks_delivered_at: number | null;
}
export interface DeletedInvoice {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'invoice';

  /**
   * Always true for a deleted object
   */
  deleted: true;
}
export namespace Invoice {
  export interface AmountsDue {
    /**
     * Incremental amount due for this payment in cents (or local equivalent).
     */
    amount: number;

    /**
     * The amount in cents (or local equivalent) that was paid for this payment.
     */
    amount_paid: number;

    /**
     * The difference between the payment's amount and amount_paid, in cents (or local equivalent).
     */
    amount_remaining: number;

    /**
     * Number of days from when invoice is finalized until the payment is due.
     */
    days_until_due: number | null;

    /**
     * An arbitrary string attached to the object. Often useful for displaying to users.
     */
    description: string | null;

    /**
     * Date on which a payment plan's payment is due.
     */
    due_date: number | null;

    /**
     * Timestamp when the payment was paid.
     */
    paid_at: number | null;

    /**
     * The status of the payment, one of `open`, `paid`, or `past_due`
     */
    status: AmountsDue.Status;
  }

  export interface AutomaticTax {
    /**
     * If Stripe disabled automatic tax, this enum describes why.
     */
    disabled_reason: AutomaticTax.DisabledReason | null;

    /**
     * Whether Stripe automatically computes tax on this invoice. Note that incompatible invoice items (invoice items with manually specified [tax rates](https://docs.stripe.com/api/tax_rates), negative amounts, or `tax_behavior=unspecified`) cannot be added to automatic tax invoices.
     */
    enabled: boolean;

    /**
     * How `automatic_tax` was set (`explicit`, `managed_payments`, or `tax_integration_configuration`) and why it may have been disabled.
     */
    enablement_details?: AutomaticTax.EnablementDetails | null;

    /**
     * The account that's liable for tax. If set, the business address and tax registrations required to perform the tax calculation are loaded from this account. The tax transaction is returned in the report of the connected account.
     */
    liability: AutomaticTax.Liability | null;

    /**
     * The tax provider powering automatic tax.
     */
    provider: string | null;

    /**
     * The status of the most recent automated tax calculation for this invoice.
     */
    status: AutomaticTax.Status | null;
  }

  export type BillingReason =
    | 'automatic_pending_invoice_item_invoice'
    | 'manual'
    | 'quote_accept'
    | 'subscription'
    | 'subscription_create'
    | 'subscription_cycle'
    | 'subscription_threshold'
    | 'subscription_update'
    | 'upcoming'
    | OtherString;

  export type CollectionMethod =
    | 'charge_automatically'
    | 'send_invoice'
    | OtherString;

  export interface ConfirmationSecret {
    /**
     * The client_secret of the payment that Stripe creates for the invoice after finalization.
     */
    client_secret: string;

    /**
     * The type of client_secret. Currently this is always payment_intent, referencing the default payment_intent that Stripe creates during invoice finalization
     */
    type: string;
  }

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

  export interface CustomerBalance {
    /**
     * The total amount of customer balance applied to this invoice (automatically + manually).
     */
    applied_balance: number;

    /**
     * The amount of customer balance automatically applied during invoice finalization.
     */
    automatically_applied_balance: number;

    /**
     * The total amount of customer balance manually applied after finalization.
     */
    manually_applied_balance: number;
  }

  export interface CustomerShipping {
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

  export type CustomerTaxExempt = 'exempt' | 'none' | 'reverse' | OtherString;

  export interface CustomerTaxId {
    /**
     * The type of the tax ID, one of `ad_nrt`, `ar_cuit`, `eu_vat`, `bo_tin`, `br_cnpj`, `br_cpf`, `cn_tin`, `co_nit`, `cr_tin`, `do_rcn`, `ec_ruc`, `eu_oss_vat`, `hr_oib`, `pe_ruc`, `ro_tin`, `rs_pib`, `sv_nit`, `uy_ruc`, `ve_rif`, `vn_tin`, `gb_vat`, `nz_gst`, `au_abn`, `au_arn`, `in_gst`, `no_vat`, `no_voec`, `za_vat`, `ch_vat`, `mx_rfc`, `sg_uen`, `ru_inn`, `ru_kpp`, `ca_bn`, `hk_br`, `es_cif`, `pl_nip`, `it_cf`, `fo_vat`, `gi_tin`, `py_ruc`, `tw_vat`, `th_vat`, `jp_cn`, `jp_rn`, `jp_trn`, `li_uid`, `li_vat`, `lk_vat`, `my_itn`, `us_ein`, `kr_brn`, `ca_qst`, `ca_gst_hst`, `ca_pst_bc`, `ca_pst_mb`, `ca_pst_sk`, `my_sst`, `sg_gst`, `ae_trn`, `cl_tin`, `sa_vat`, `id_npwp`, `my_frp`, `il_vat`, `ge_vat`, `ua_vat`, `is_vat`, `bg_uic`, `hu_tin`, `si_tin`, `ke_pin`, `tr_tin`, `eg_tin`, `ph_tin`, `al_tin`, `bh_vat`, `kz_bin`, `ng_tin`, `om_vat`, `de_stn`, `ch_uid`, `tz_vat`, `uz_vat`, `uz_tin`, `md_vat`, `ma_vat`, `by_tin`, `ao_tin`, `bs_tin`, `bb_tin`, `cd_nif`, `mr_nif`, `me_pib`, `zw_tin`, `ba_tin`, `gn_nif`, `mk_vat`, `sr_fin`, `sn_ninea`, `am_tin`, `np_pan`, `tj_tin`, `ug_tin`, `zm_tin`, `kh_tin`, `aw_tin`, `az_tin`, `bd_bin`, `au_acn`, `nz_bn`, `pt_nif`, `cz_dic`, `fr_siret`, `fr_siren`, `fr_spi`, `sm_coe`, `tt_vat`, `tt_bir`, `mu_vat`, `mz_nuit`, `au_wpn`, `md_cf`, `is_kt`, `bj_ifu`, `et_tin`, `kg_tin`, `la_tin`, `cm_niu`, `cv_nif`, `bf_ifu`, `ic_nif`, `gh_tin`, `bw_vat`, `ci_vat`, or `unknown`
     */
    type: CustomerTaxId.Type;

    /**
     * The value of the tax ID.
     */
    value: string | null;
  }

  export interface FromInvoice {
    /**
     * The relation between this invoice and the cloned invoice
     */
    action: string;

    /**
     * The invoice that was cloned.
     */
    invoice: string | Invoice;
  }

  export interface Issuer {
    /**
     * The connected account being referenced when `type` is `account`.
     */
    account?: string | Account;

    /**
     * Type of the account referenced.
     */
    type: Issuer.Type;
  }

  export interface LastFinalizationError {
    /**
     * For card errors resulting from a card issuer decline, a short string indicating [how to proceed with an error](https://docs.stripe.com/declines/card#retrying-issuer-declines) if they provide one.
     */
    advice_code?: string;

    /**
     * For card errors, the ID of the failed charge.
     */
    charge?: string;

    /**
     * For some errors that could be handled programmatically, a short string indicating the [error code](https://docs.stripe.com/error-codes) reported.
     */
    code?: LastFinalizationError.Code;

    /**
     * For card errors resulting from a card issuer decline, a short string indicating the [card issuer's reason for the decline](https://docs.stripe.com/declines#issuer-declines) if they provide one.
     */
    decline_code?: string;

    /**
     * A URL to more information about the [error code](https://docs.stripe.com/error-codes) reported.
     */
    doc_url?: string;

    /**
     * A GiftCardOperation represents an operation performed on a third-party gift card,
     * such as activation, reload, cashout, balance check, or void.
     */
    gift_card_operation?: GiftCardOperation;

    /**
     * A human-readable message providing more details about the error. For card errors, these messages can be shown to your users.
     */
    message?: string;

    /**
     * For card errors resulting from a card issuer decline, a 2 digit code which indicates the advice given to merchant by the card network on how to proceed with an error.
     */
    network_advice_code?: string;

    /**
     * For payments declined by the network, an alphanumeric code which indicates the reason the payment failed.
     */
    network_decline_code?: string;

    /**
     * If the error is parameter-specific, the parameter related to the error. For example, you can use this to display a message near the correct form field.
     */
    param?: string;

    /**
     * A PaymentIntent guides you through the process of collecting a payment from your customer.
     * We recommend that you create exactly one PaymentIntent for each order or
     * customer session in your system. You can reference the PaymentIntent later to
     * see the history of payment attempts for a particular session.
     *
     * A PaymentIntent transitions through
     * [multiple statuses](https://docs.stripe.com/payments/paymentintents/lifecycle)
     * throughout its lifetime as it interfaces with Stripe.js to perform
     * authentication flows and ultimately creates at most one successful charge.
     *
     * Related guide: [Payment Intents API](https://docs.stripe.com/payments/payment-intents)
     */
    payment_intent?: PaymentIntent;

    /**
     * PaymentMethod objects represent your customer's payment instruments.
     * You can use them with [PaymentIntents](https://docs.stripe.com/payments/payment-intents) to collect payments or save them to
     * Customer objects to store instrument details for future payments.
     *
     * Related guides: [Payment Methods](https://docs.stripe.com/payments/payment-methods) and [More Payment Scenarios](https://docs.stripe.com/payments/more-payment-scenarios).
     */
    payment_method?: PaymentMethod;

    /**
     * If the error is specific to the type of payment method, the payment method type that had a problem. This field is only populated for invoice-related errors.
     */
    payment_method_type?: string;

    /**
     * A URL to the request log entry in your dashboard.
     */
    request_log_url?: string;

    /**
     * A SetupIntent guides you through the process of setting up and saving a customer's payment credentials for future payments.
     * For example, you can use a SetupIntent to set up and save your customer's card without immediately collecting a payment.
     * Later, you can use [PaymentIntents](https://docs.stripe.com/api#payment_intents) to drive the payment flow.
     *
     * Create a SetupIntent when you're ready to collect your customer's payment credentials.
     * Don't maintain long-lived, unconfirmed SetupIntents because they might not be valid.
     * The SetupIntent transitions through multiple [statuses](https://docs.stripe.com/payments/intents#intent-statuses) as it guides
     * you through the setup process.
     *
     * Successful SetupIntents result in payment credentials that are optimized for future payments.
     * For example, cardholders in [certain regions](https://stripe.com/guides/strong-customer-authentication) might need to be run through
     * [Strong Customer Authentication](https://docs.stripe.com/strong-customer-authentication) during payment method collection
     * to streamline later [off-session payments](https://docs.stripe.com/payments/setup-intents).
     * If you use the SetupIntent with a [Customer](https://docs.stripe.com/api#setup_intent_object-customer),
     * it automatically attaches the resulting payment method to that Customer after successful setup.
     * We recommend using SetupIntents or [setup_future_usage](https://docs.stripe.com/api#payment_intent_object-setup_future_usage) on
     * PaymentIntents to save payment methods to prevent saving invalid or unoptimized payment methods.
     *
     * By using SetupIntents, you can reduce friction for your customers, even as regulations change over time.
     *
     * Related guide: [Setup Intents API](https://docs.stripe.com/payments/setup-intents)
     */
    setup_intent?: SetupIntent;

    source?: CustomerSource;

    /**
     * The type of error returned. One of `api_error`, `card_error`, `idempotency_error`, or `invalid_request_error`
     */
    type: LastFinalizationError.Type;
  }

  export interface ManagedPayments {
    /**
     * Set to `true` to enable [Managed Payments](https://docs.stripe.com/payments/managed-payments), Stripe's merchant of record solution, for this session.
     */
    enabled: boolean;
  }

  export interface Parent {
    /**
     * Details about the billing group that generated this invoice
     */
    billing_group_details?: Parent.BillingGroupDetails | null;

    /**
     * Details about the contract that generated this invoice
     */
    contract_details?: Parent.ContractDetails | null;

    /**
     * Details about the quote that generated this invoice
     */
    quote_details: Parent.QuoteDetails | null;

    /**
     * Details about the schedule that generated this invoice
     */
    schedule_details?: Parent.ScheduleDetails | null;

    /**
     * Details about the subscription that generated this invoice
     */
    subscription_details: Parent.SubscriptionDetails | null;

    /**
     * The type of parent that generated this invoice
     */
    type: Parent.Type;
  }

  export interface PaymentSettings {
    /**
     * ID of the mandate to be used for this invoice. It must correspond to the payment method used to pay the invoice, including the invoice's default_payment_method or default_source, if set.
     */
    default_mandate: string | null;

    /**
     * Payment-method-specific configuration to provide to the invoice's PaymentIntent.
     */
    payment_method_options: PaymentSettings.PaymentMethodOptions | null;

    /**
     * The list of payment method types (e.g. card) to provide to the invoice's PaymentIntent. If not set, Stripe attempts to automatically determine the types to use by looking at the invoice's default payment method, the subscription's default payment method, the customer's default payment method, and your [invoice template settings](https://dashboard.stripe.com/settings/billing/invoice).
     */
    payment_method_types: Array<PaymentSettings.PaymentMethodType> | null;
  }

  export interface Rendering {
    /**
     * How line-item prices and amounts will be displayed with respect to tax on invoice PDFs.
     */
    amount_tax_display: string | null;

    /**
     * Invoice pdf rendering options
     */
    pdf: Rendering.Pdf | null;

    /**
     * ID of the rendering template that the invoice is formatted by.
     */
    template: string | null;

    /**
     * Version of the rendering template that the invoice is using.
     */
    template_version: number | null;
  }

  export interface ShippingCost {
    /**
     * Total shipping cost before any taxes are applied.
     */
    amount_subtotal: number;

    /**
     * Total tax amount applied due to shipping costs. If no tax was applied, defaults to 0.
     */
    amount_tax: number;

    /**
     * Total shipping cost after taxes are applied.
     */
    amount_total: number;

    /**
     * The ID of the ShippingRate for this invoice.
     */
    shipping_rate: string | ShippingRate | null;

    /**
     * The taxes applied to the shipping rate.
     */
    taxes?: Array<ShippingCost.Tax>;
  }

  export interface ShippingDetails {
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

  export type Status =
    | 'draft'
    | 'open'
    | 'paid'
    | 'uncollectible'
    | 'void'
    | OtherString;

  export interface StatusDetails {
    uncollectible?: StatusDetails.Uncollectible;
  }

  export interface StatusTransitions {
    /**
     * The time that the invoice draft was finalized.
     */
    finalized_at: number | null;

    /**
     * The time that the invoice was marked uncollectible.
     */
    marked_uncollectible_at: number | null;

    /**
     * The time that the invoice was paid.
     */
    paid_at: number | null;

    /**
     * The time that the invoice was voided.
     */
    voided_at: number | null;
  }

  export interface ThresholdReason {
    /**
     * The total invoice amount threshold boundary if it triggered the threshold invoice.
     */
    amount_gte: number | null;

    /**
     * Indicates which line items triggered a threshold invoice.
     */
    item_reasons: Array<ThresholdReason.ItemReason>;
  }

  export interface TotalDiscountAmount {
    /**
     * The amount, in cents (or local equivalent), of the discount.
     */
    amount: number;

    /**
     * The discount that was applied to get this discount amount.
     */
    discount: string | Discount | DeletedDiscount;
  }

  export interface TotalMarginAmount {
    /**
     * The amount, in cents (or local equivalent), of the reduction in line item amount.
     */
    amount: number;

    /**
     * The margin that was applied to get this margin amount.
     */
    margin: string | Margin;
  }

  export interface TotalPretaxCreditAmount {
    /**
     * The amount, in cents (or local equivalent), of the pretax credit amount.
     */
    amount: number;

    /**
     * The credit balance transaction that was applied to get this pretax credit amount.
     */
    credit_balance_transaction?:
      | string
      | Billing.CreditBalanceTransaction
      | null;

    /**
     * The discount that was applied to get this pretax credit amount.
     */
    discount?: string | Discount | DeletedDiscount;

    /**
     * The margin that was applied to get this pretax credit amount.
     */
    margin?: string | Margin;

    /**
     * Type of the pretax credit amount referenced.
     */
    type: TotalPretaxCreditAmount.Type;
  }

  export interface TotalTax {
    /**
     * The amount of the tax, in cents (or local equivalent).
     */
    amount: number;

    /**
     * Whether this tax is inclusive or exclusive.
     */
    tax_behavior: TotalTax.TaxBehavior;

    /**
     * Additional details about the tax rate. Only present when `type` is `tax_rate_details`.
     */
    tax_rate_details: TotalTax.TaxRateDetails | null;

    /**
     * The reasoning behind this tax, for example, if the product is tax exempt. The possible values for this field may be extended as new tax rules are supported.
     */
    taxability_reason: TotalTax.TaxabilityReason;

    /**
     * The amount on which tax is calculated, in cents (or local equivalent).
     */
    taxable_amount: number | null;

    /**
     * The type of tax information.
     */
    type: 'tax_rate_details';
  }

  export namespace AmountsDue {
    export type Status = 'open' | 'paid' | 'past_due' | OtherString;
  }

  export namespace AutomaticTax {
    export type DisabledReason =
      | 'finalization_requires_location_inputs'
      | 'finalization_system_error'
      | OtherString;

    export interface EnablementDetails {
      /**
       * Present when `source=tax_integration_configuration`, `automatic_tax[enabled]=false`, and a conflicting parameter is recorded.
       */
      integration_configuration_disabled_reason: EnablementDetails.IntegrationConfigurationDisabledReason | null;

      /**
       * How `automatic_tax` was set: `explicit`, `managed_payments`, or `tax_integration_configuration`.
       */
      source: EnablementDetails.Source;
    }

    export interface Liability {
      /**
       * The connected account being referenced when `type` is `account`.
       */
      account?: string | Account;

      /**
       * Type of the account referenced.
       */
      type: Liability.Type;
    }

    export type Status =
      | 'complete'
      | 'failed'
      | 'requires_location_inputs'
      | OtherString;

    export namespace EnablementDetails {
      export interface IntegrationConfigurationDisabledReason {
        /**
         * The parameter that prevented `automatic_tax` from being enabled (for example `default_tax_rates`).
         */
        conflicting_field: string;
      }

      export type Source =
        | 'explicit'
        | 'managed_payments'
        | 'tax_integration_configuration';
    }

    export namespace Liability {
      export type Type = 'account' | 'application' | 'self' | OtherString;
    }
  }

  export namespace CustomerTaxId {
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
      | 'unknown'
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

  export namespace Issuer {
    export type Type = 'account' | 'application' | 'self' | OtherString;
  }

  export namespace LastFinalizationError {
    export type Code =
      | 'account_closed'
      | 'account_country_invalid_address'
      | 'account_error_country_change_requires_additional_steps'
      | 'account_information_mismatch'
      | 'account_invalid'
      | 'account_number_invalid'
      | 'account_token_required_for_v2_account'
      | 'acss_debit_session_incomplete'
      | 'action_blocked'
      | 'alipay_upgrade_required'
      | 'amount_too_large'
      | 'amount_too_small'
      | 'anomalous_money_movement_request'
      | 'api_key_expired'
      | 'application_fees_not_allowed'
      | 'approval_required'
      | 'authentication_failure'
      | 'authentication_required'
      | 'balance_insufficient'
      | 'balance_invalid_parameter'
      | 'bank_account_bad_routing_numbers'
      | 'bank_account_declined'
      | 'bank_account_exists'
      | 'bank_account_restricted'
      | 'bank_account_unusable'
      | 'bank_account_unverified'
      | 'bank_account_verification_failed'
      | 'billing_invalid_mandate'
      | 'bitcoin_upgrade_required'
      | 'capability_not_active'
      | 'capture_charge_authorization_expired'
      | 'capture_unauthorized_payment'
      | 'card_decline_rate_limit_exceeded'
      | 'card_declined'
      | 'cardholder_phone_number_required'
      | 'charge_already_captured'
      | 'charge_already_refunded'
      | 'charge_disputed'
      | 'charge_exceeds_source_limit'
      | 'charge_exceeds_transaction_limit'
      | 'charge_expired_for_capture'
      | 'charge_invalid_parameter'
      | 'charge_not_refundable'
      | 'clearing_code_unsupported'
      | 'country_code_invalid'
      | 'country_unsupported'
      | 'coupon_expired'
      | 'customer_max_payment_methods'
      | 'customer_max_subscriptions'
      | 'customer_session_expired'
      | 'customer_tax_location_invalid'
      | 'debit_not_authorized'
      | 'dispute_evidence_page_limit_exceeded'
      | 'email_invalid'
      | 'expired_card'
      | 'expired_payment_method'
      | 'failed_tax_calculation'
      | 'financial_account_balance_does_not_support_currency'
      | 'financial_account_capability_not_enabled'
      | 'financial_account_capability_restricted'
      | 'financial_connections_account_inactive'
      | 'financial_connections_account_pending_account_numbers'
      | 'financial_connections_account_unavailable_account_numbers'
      | 'financial_connections_consent_locale_invalid'
      | 'financial_connections_consent_locale_unsupported'
      | 'financial_connections_institution_unavailable'
      | 'financial_connections_no_successful_transaction_refresh'
      | 'forwarding_api_inactive'
      | 'forwarding_api_invalid_parameter'
      | 'forwarding_api_retryable_upstream_error'
      | 'forwarding_api_upstream_connection_error'
      | 'forwarding_api_upstream_connection_timeout'
      | 'forwarding_api_upstream_error'
      | 'idempotency_key_in_use'
      | 'inactive_api_operation_confirmation_required'
      | 'incorrect_address'
      | 'incorrect_cvc'
      | 'incorrect_number'
      | 'incorrect_postal_code'
      | 'incorrect_zip'
      | 'india_recurring_payment_mandate_canceled'
      | 'instant_payouts_config_disabled'
      | 'instant_payouts_currency_disabled'
      | 'instant_payouts_limit_exceeded'
      | 'instant_payouts_unsupported'
      | 'insufficient_funds'
      | 'intent_invalid_state'
      | 'intent_verification_method_missing'
      | 'invalid_canceled_subscription_fields'
      | 'invalid_card_type'
      | 'invalid_characters'
      | 'invalid_charge_amount'
      | 'invalid_cvc'
      | 'invalid_expiry_month'
      | 'invalid_expiry_year'
      | 'invalid_mandate_reference_prefix_format'
      | 'invalid_number'
      | 'invalid_source_usage'
      | 'invalid_tax_location'
      | 'invoice_no_customer_line_items'
      | 'invoice_no_payment_method_types'
      | 'invoice_no_subscription_line_items'
      | 'invoice_not_editable'
      | 'invoice_on_behalf_of_not_editable'
      | 'invoice_payment_intent_requires_action'
      | 'invoice_upcoming_none'
      | 'livemode_mismatch'
      | 'lock_timeout'
      | 'missing'
      | 'no_account'
      | 'not_allowed_on_standard_account'
      | 'out_of_inventory'
      | 'ownership_declaration_not_allowed'
      | 'parameter_invalid_empty'
      | 'parameter_invalid_integer'
      | 'parameter_invalid_string_blank'
      | 'parameter_invalid_string_empty'
      | 'parameter_missing'
      | 'parameter_unknown'
      | 'parameters_exclusive'
      | 'payment_evaluation_on_api_version_not_supported'
      | 'payment_intent_action_required'
      | 'payment_intent_authentication_failure'
      | 'payment_intent_incompatible_payment_method'
      | 'payment_intent_invalid_parameter'
      | 'payment_intent_konbini_rejected_confirmation_number'
      | 'payment_intent_mandate_invalid'
      | 'payment_intent_payment_attempt_expired'
      | 'payment_intent_payment_attempt_failed'
      | 'payment_intent_rate_limit_exceeded'
      | 'payment_intent_unexpected_state'
      | 'payment_method_bank_account_already_verified'
      | 'payment_method_bank_account_blocked'
      | 'payment_method_billing_details_address_missing'
      | 'payment_method_configuration_failures'
      | 'payment_method_currency_mismatch'
      | 'payment_method_customer_decline'
      | 'payment_method_invalid_parameter'
      | 'payment_method_invalid_parameter_testmode'
      | 'payment_method_microdeposit_failed'
      | 'payment_method_microdeposit_processing_error'
      | 'payment_method_microdeposit_verification_amounts_invalid'
      | 'payment_method_microdeposit_verification_amounts_mismatch'
      | 'payment_method_microdeposit_verification_attempts_exceeded'
      | 'payment_method_microdeposit_verification_descriptor_code_mismatch'
      | 'payment_method_microdeposit_verification_timeout'
      | 'payment_method_not_available'
      | 'payment_method_provider_decline'
      | 'payment_method_provider_timeout'
      | 'payment_method_restricted'
      | 'payment_method_unactivated'
      | 'payment_method_unexpected_state'
      | 'payment_method_unsupported_type'
      | 'payout_reconciliation_not_ready'
      | 'payouts_limit_exceeded'
      | 'payouts_not_allowed'
      | 'platform_account_required'
      | 'platform_api_key_expired'
      | 'postal_code_invalid'
      | 'processing_error'
      | 'product_inactive'
      | 'progressive_onboarding_limit_exceeded'
      | 'rate_limit'
      | 'refer_to_customer'
      | 'refund_disputed_payment'
      | 'request_blocked'
      | 'resource_already_exists'
      | 'resource_missing'
      | 'return_intent_already_processed'
      | 'routing_number_invalid'
      | 'secret_key_required'
      | 'sensitive_data_access_expired'
      | 'sepa_unsupported_account'
      | 'service_period_coupon_with_metered_tiered_item_unsupported'
      | 'setup_attempt_failed'
      | 'setup_intent_authentication_failure'
      | 'setup_intent_invalid_parameter'
      | 'setup_intent_mandate_invalid'
      | 'setup_intent_mobile_wallet_unsupported'
      | 'setup_intent_setup_attempt_expired'
      | 'setup_intent_unexpected_state'
      | 'shipping_address_invalid'
      | 'shipping_calculation_failed'
      | 'siret_invalid'
      | 'sku_inactive'
      | 'smart_disputes_not_available'
      | 'state_unsupported'
      | 'status_transition_invalid'
      | 'storer_capability_missing'
      | 'storer_capability_not_active'
      | 'stripe_tax_inactive'
      | 'subscription_update_trial_after_billing_cycle_anchor'
      | 'tax_id_invalid'
      | 'tax_id_prohibited'
      | 'taxes_calculation_failed'
      | 'terminal_location_country_unsupported'
      | 'terminal_reader_busy'
      | 'terminal_reader_collected_data_invalid'
      | 'terminal_reader_hardware_fault'
      | 'terminal_reader_invalid_location_for_activation'
      | 'terminal_reader_invalid_location_for_payment'
      | 'terminal_reader_offline'
      | 'terminal_reader_timeout'
      | 'testmode_charges_only'
      | 'three_d_secure_authentication_not_supported'
      | 'three_d_secure_authentication_upstream_error'
      | 'tls_version_unsupported'
      | 'token_already_used'
      | 'token_card_network_invalid'
      | 'token_in_use'
      | 'transfer_source_balance_parameters_mismatch'
      | 'transfers_not_allowed'
      | 'url_invalid'
      | 'v2_account_disconnection_unsupported'
      | 'v2_account_missing_configuration'
      | OtherString;

    export type Type =
      | 'api_error'
      | 'card_error'
      | 'idempotency_error'
      | 'invalid_request_error'
      | OtherString;
  }

  export namespace Parent {
    export interface BillingGroupDetails {
      /**
       * The billing group that generated this invoice
       */
      billing_group: string;
    }

    export interface ContractDetails {
      /**
       * The reason the contract generated this invoice.
       */
      billing_reason: ContractDetails.BillingReason;

      /**
       * The contract that generated this invoice
       */
      contract: string;
    }

    export interface QuoteDetails {
      /**
       * The quote that generated this invoice
       */
      quote: string;
    }

    export interface ScheduleDetails {
      /**
       * The schedule that generated this invoice
       */
      schedule: string;

      /**
       * The subscription associated with this schedule
       */
      subscription: string | Subscription | null;
    }

    export interface SubscriptionDetails {
      /**
       * Set of [key-value pairs](https://docs.stripe.com/api/metadata) defined as subscription metadata when an invoice is created. Becomes an immutable snapshot of the subscription metadata at the time of invoice finalization.
       *  *Note: This attribute is populated only for invoices created on or after June 29, 2023.*
       */
      metadata: Metadata | null;

      /**
       * If specified, payment collection for this subscription will be paused. Note that the subscription status will be unchanged and will not be updated to `paused`. Learn more about [pausing collection](https://docs.stripe.com/billing/subscriptions/pause-payment).
       */
      pause_collection?: SubscriptionDetails.PauseCollection | null;

      /**
       * The subscription that generated this invoice
       */
      subscription: string | Subscription;

      /**
       * Only set for upcoming invoices that preview prorations. The time used to calculate prorations.
       */
      subscription_proration_date?: number;
    }

    export type Type =
      | 'billing_group_details'
      | 'contract_details'
      | 'quote_details'
      | 'schedule_details'
      | 'subscription_details'
      | OtherString;

    export namespace ContractDetails {
      export type BillingReason =
        | 'activate'
        | 'cancel'
        | 'cycle'
        | 'update'
        | OtherString;
    }

    export namespace SubscriptionDetails {
      export interface PauseCollection {
        /**
         * The payment collection behavior for this subscription while paused.
         */
        behavior: PauseCollection.Behavior | null;

        /**
         * The time after which the subscription will resume collecting payments.
         */
        resumes_at: number | null;
      }

      export namespace PauseCollection {
        export type Behavior =
          | 'keep_as_draft'
          | 'mark_uncollectible'
          | 'void'
          | OtherString;
      }
    }
  }

  export namespace PaymentSettings {
    export interface PaymentMethodOptions {
      /**
       * If paying by `acss_debit`, this sub-hash contains details about the Canadian pre-authorized debit payment method options to pass to the invoice's PaymentIntent.
       */
      acss_debit: PaymentMethodOptions.AcssDebit | null;

      /**
       * If paying by `bacs_debit`, this sub-hash contains details about the Bacs Direct Debit payment method options to pass to the invoice's PaymentIntent.
       */
      bacs_debit?: PaymentMethodOptions.BacsDebit | null;

      /**
       * If paying by `bancontact`, this sub-hash contains details about the Bancontact payment method options to pass to the invoice's PaymentIntent.
       */
      bancontact: PaymentMethodOptions.Bancontact | null;

      /**
       * If paying by `billie`, this sub-hash contains details about the Billie payment method options to pass to the invoice's PaymentIntent.
       */
      billie?: PaymentMethodOptions.Billie | null;

      /**
       * If paying by `bizum`, this sub-hash contains details about the Bizum payment method options to pass to the invoice's PaymentIntent.
       */
      bizum?: PaymentMethodOptions.Bizum | null;

      /**
       * If paying by `blik`, this sub-hash contains details about the Blik payment method options to pass to the invoice's PaymentIntent.
       */
      blik?: PaymentMethodOptions.Blik | null;

      /**
       * If paying by `card`, this sub-hash contains details about the Card payment method options to pass to the invoice's PaymentIntent.
       */
      card: PaymentMethodOptions.Card | null;

      /**
       * If paying by `check_scan`, this sub-hash contains details about the Check Scan payment method options to pass to the invoice's PaymentIntent.
       */
      check_scan?: PaymentMethodOptions.CheckScan | null;

      /**
       * If paying by `customer_balance`, this sub-hash contains details about the Bank transfer payment method options to pass to the invoice's PaymentIntent.
       */
      customer_balance: PaymentMethodOptions.CustomerBalance | null;

      /**
       * If paying by `id_bank_transfer`, this sub-hash contains details about the Indonesia bank transfer payment method options to pass to the invoice's PaymentIntent.
       */
      id_bank_transfer?: PaymentMethodOptions.IdBankTransfer | null;

      /**
       * If paying by `konbini`, this sub-hash contains details about the Konbini payment method options to pass to the invoice's PaymentIntent.
       */
      konbini: PaymentMethodOptions.Konbini | null;

      /**
       * If paying by `payto`, this sub-hash contains details about the PayTo payment method options to pass to the invoice's PaymentIntent.
       */
      payto: PaymentMethodOptions.Payto | null;

      /**
       * If paying by `pix`, this sub-hash contains details about the Pix payment method options to pass to the invoice's PaymentIntent.
       */
      pix: PaymentMethodOptions.Pix | null;

      /**
       * If paying by `sepa_debit`, this sub-hash contains details about the SEPA Direct Debit payment method options to pass to the invoice's PaymentIntent.
       */
      sepa_debit: PaymentMethodOptions.SepaDebit | null;

      /**
       * If paying by `upi`, this sub-hash contains details about the UPI payment method options to pass to the invoice's PaymentIntent.
       */
      upi: PaymentMethodOptions.Upi | null;

      /**
       * If paying by `us_bank_account`, this sub-hash contains details about the ACH direct debit payment method options to pass to the invoice's PaymentIntent.
       */
      us_bank_account: PaymentMethodOptions.UsBankAccount | null;

      /**
       * If paying by `wechat_pay`, this sub-hash contains details about the WeChat Pay payment method options to pass to the invoice's PaymentIntent.
       */
      wechat_pay?: PaymentMethodOptions.WechatPay | null;
    }

    export type PaymentMethodType =
      | 'ach_credit_transfer'
      | 'ach_debit'
      | 'acss_debit'
      | 'affirm'
      | 'alipay'
      | 'amazon_pay'
      | 'au_becs_debit'
      | 'bacs_debit'
      | 'bancontact'
      | 'billie'
      | 'bizum'
      | 'blik'
      | 'boleto'
      | 'card'
      | 'cashapp'
      | 'check_scan'
      | 'crypto'
      | 'custom'
      | 'customer_balance'
      | 'eps'
      | 'fpx'
      | 'giropay'
      | 'grabpay'
      | 'id_bank_transfer'
      | 'ideal'
      | 'jp_credit_transfer'
      | 'kakao_pay'
      | 'klarna'
      | 'konbini'
      | 'kr_card'
      | 'link'
      | 'mb_way'
      | 'momo'
      | 'multibanco'
      | 'naver_pay'
      | 'nz_bank_account'
      | 'p24'
      | 'pay_by_bank'
      | 'payco'
      | 'paynow'
      | 'paypal'
      | 'paypay'
      | 'payto'
      | 'pix'
      | 'promptpay'
      | 'revolut_pay'
      | 'satispay'
      | 'sepa_credit_transfer'
      | 'sepa_debit'
      | 'sequra'
      | 'sofort'
      | 'stripe_balance'
      | 'swish'
      | 'toss_pay'
      | 'touch_n_go'
      | 'truemoney'
      | 'twint'
      | 'upi'
      | 'us_bank_account'
      | 'vipps'
      | 'wechat_pay'
      | OtherString;

    export namespace PaymentMethodOptions {
      export interface AcssDebit {
        mandate_options?: AcssDebit.MandateOptions;

        /**
         * Bank account verification method. The default value is `automatic`.
         */
        verification_method?: AcssDebit.VerificationMethod;
      }

      export interface BacsDebit {
        /**
         * Controls when Stripe will attempt to debit the funds from the customer's account. The date must be a string in YYYY-MM-DD format. The date must be in the future and between 3 and 15 calendar days from now.
         */
        target_date?: string;

        verification_method?: BacsDebit.VerificationMethod;
      }

      export interface Bancontact {
        /**
         * Preferred language of the Bancontact authorization page that the customer is redirected to.
         */
        preferred_language: Bancontact.PreferredLanguage;
      }

      export interface Billie {
        company_details?: Billie.CompanyDetails;

        /**
         * An identifier or reference that this payment corresponds to.
         */
        reference?: string | null;
      }

      export interface Bizum {}

      export interface Blik {}

      export interface Card {
        installments?: Card.Installments;

        /**
         * We strongly recommend that you rely on our SCA Engine to automatically prompt your customers for authentication based on risk level and [other requirements](https://docs.stripe.com/strong-customer-authentication). However, if you wish to request 3D Secure based on logic from your own fraud engine, provide this option. Read our guide on [manually requesting 3D Secure](https://docs.stripe.com/payments/3d-secure/authentication-flow#manual-three-ds) for more information on how this configuration interacts with Radar and our SCA Engine.
         */
        request_three_d_secure: Card.RequestThreeDSecure | null;
      }

      export interface CheckScan {}

      export interface CustomerBalance {
        bank_transfer?: CustomerBalance.BankTransfer;

        /**
         * The funding method type to be used when there are not enough funds in the customer balance. Permitted values include: `bank_transfer`.
         */
        funding_type: 'bank_transfer' | null;
      }

      export interface IdBankTransfer {}

      export interface Konbini {}

      export interface Payto {
        mandate_options?: Payto.MandateOptions;
      }

      export interface Pix {
        /**
         * Determines if the amount includes the IOF tax.
         */
        amount_includes_iof: Pix.AmountIncludesIof | null;

        /**
         * The number of seconds after PaymentIntent confirmation when the Pix expires (between 60 and 1209600, inclusive). If unspecified, defaults to 14400 seconds (4 hours).
         */
        expires_after_seconds?: number;
      }

      export interface SepaDebit {
        /**
         * Controls when Stripe will attempt to debit the funds from the customer's account. The date must be a string in YYYY-MM-DD format. The date must be in the future and between 3 and 15 calendar days from now.
         */
        target_date?: string;
      }

      export interface Upi {
        mandate_options?: Upi.MandateOptions;
      }

      export interface UsBankAccount {
        financial_connections?: UsBankAccount.FinancialConnections;

        /**
         * Bank account verification method. The default value is `automatic`.
         */
        verification_method?: UsBankAccount.VerificationMethod;
      }

      export interface WechatPay {
        /**
         * The app ID registered with WeChat Pay. Only required when client is `ios` or `android`.
         */
        app_id?: string;

        /**
         * The client type that the end customer will pay from.
         */
        client?: WechatPay.Client;
      }

      export namespace AcssDebit {
        export interface MandateOptions {
          /**
           * Transaction type of the mandate.
           */
          transaction_type: MandateOptions.TransactionType | null;
        }

        export type VerificationMethod =
          | 'automatic'
          | 'instant'
          | 'microdeposits'
          | OtherString;

        export namespace MandateOptions {
          export type TransactionType = 'business' | 'personal' | OtherString;
        }
      }

      export namespace BacsDebit {
        export type VerificationMethod =
          | 'automatic'
          | 'instant'
          | 'payer_name_verification'
          | OtherString;
      }

      export namespace Bancontact {
        export type PreferredLanguage = 'de' | 'en' | 'fr' | 'nl' | OtherString;
      }

      export namespace Billie {
        export interface CompanyDetails {
          registered_address?: Address;

          /**
           * Company or entity name.
           */
          registered_name: string | null;

          /**
           * The official registration number for the given registration type.
           */
          registration_number: string | null;

          /**
           * Type of registration the company or entity holds in their registered country.
           */
          registration_type?: CompanyDetails.RegistrationType;

          /**
           * VAT ID number.
           */
          vat: string | null;
        }

        export namespace CompanyDetails {
          export type RegistrationType =
            | 'ch_ein'
            | 'de_hrb'
            | 'dk_cvr'
            | 'es_cif'
            | 'fi_tunnus'
            | 'fr_siren'
            | 'fr_siret'
            | 'it_rea'
            | 'nl_kvk'
            | 'no_org_number'
            | 'no_pno'
            | 'se_org_number'
            | 'se_pno'
            | 'uk_crn';
        }
      }

      export namespace Card {
        export interface Installments {
          /**
           * Whether Installments are enabled for this Invoice.
           */
          enabled: boolean | null;
        }

        export type RequestThreeDSecure =
          | 'any'
          | 'automatic'
          | 'challenge'
          | OtherString;
      }

      export namespace CustomerBalance {
        export interface BankTransfer {
          eu_bank_transfer?: BankTransfer.EuBankTransfer;

          /**
           * The bank transfer type that can be used for funding. Permitted values include: `eu_bank_transfer`, `gb_bank_transfer`, `jp_bank_transfer`, `mx_bank_transfer`, or `us_bank_transfer`.
           */
          type: string | null;
        }

        export namespace BankTransfer {
          export interface EuBankTransfer {
            /**
             * The desired country code of the bank account information. Permitted values include: `DE`, `FR`, `IE`, or `NL`.
             */
            country: EuBankTransfer.Country;
          }

          export namespace EuBankTransfer {
            export type Country =
              | 'BE'
              | 'DE'
              | 'ES'
              | 'FR'
              | 'IE'
              | 'NL'
              | OtherString;
          }
        }
      }

      export namespace Payto {
        export interface MandateOptions {
          /**
           * The maximum amount that can be collected in a single invoice. If you don't specify a maximum, then there is no limit.
           */
          amount: number | null;

          /**
           * Only `maximum` is supported.
           */
          amount_type: MandateOptions.AmountType | null;

          /**
           * The purpose for which payments are made. Has a default value based on your merchant category code.
           */
          purpose: MandateOptions.Purpose | null;
        }

        export namespace MandateOptions {
          export type AmountType = 'fixed' | 'maximum' | OtherString;

          export type Purpose =
            | 'dependant_support'
            | 'government'
            | 'loan'
            | 'mortgage'
            | 'other'
            | 'pension'
            | 'personal'
            | 'retail'
            | 'salary'
            | 'tax'
            | 'utility'
            | OtherString;
        }
      }

      export namespace Pix {
        export type AmountIncludesIof = 'always' | 'never' | OtherString;
      }

      export namespace Upi {
        export interface MandateOptions {
          /**
           * Amount to be charged for future payments.
           */
          amount: number | null;

          /**
           * One of `fixed` or `maximum`. If `fixed`, the `amount` param refers to the exact amount to be charged in future payments. If `maximum`, the amount charged can be up to the value passed for the `amount` param.
           */
          amount_type: MandateOptions.AmountType | null;

          /**
           * A description of the mandate or subscription that is meant to be displayed to the customer.
           */
          description: string | null;

          /**
           * End date of the mandate or subscription.
           */
          end_date: number | null;
        }

        export namespace MandateOptions {
          export type AmountType = 'fixed' | 'maximum' | OtherString;
        }
      }

      export namespace UsBankAccount {
        export interface FinancialConnections {
          filters?: FinancialConnections.Filters;

          /**
           * The list of permissions to request. The `payment_method` permission must be included.
           */
          permissions?: Array<FinancialConnections.Permission>;

          /**
           * Data features requested to be retrieved upon account creation.
           */
          prefetch: Array<FinancialConnections.Prefetch> | null;
        }

        export type VerificationMethod =
          | 'automatic'
          | 'instant'
          | 'microdeposits'
          | OtherString;

        export namespace FinancialConnections {
          export interface Filters {
            /**
             * The account subcategories to use to filter for possible accounts to link. Valid subcategories are `checking` and `savings`.
             */
            account_subcategories?: Array<Filters.AccountSubcategory>;

            /**
             * The institution to use to filter for possible accounts to link.
             */
            institution?: string;
          }

          export type Permission =
            | 'balances'
            | 'ownership'
            | 'payment_method'
            | 'transactions'
            | OtherString;

          export type Prefetch =
            | 'balances'
            | 'inferred_balances'
            | 'ownership'
            | 'transactions'
            | OtherString;

          export namespace Filters {
            export type AccountSubcategory =
              | 'checking'
              | 'savings'
              | OtherString;
          }
        }
      }

      export namespace WechatPay {
        export type Client =
          | 'android'
          | 'ios'
          | 'mobile_web'
          | 'web'
          | OtherString;
      }
    }
  }

  export namespace Rendering {
    export interface Pdf {
      /**
       * Page size of invoice pdf. Options include a4, letter, and auto. If set to auto, page size will be switched to a4 or letter based on customer locale.
       */
      page_size: Pdf.PageSize | null;
    }

    export namespace Pdf {
      export type PageSize = 'a4' | 'auto' | 'letter' | OtherString;
    }
  }

  export namespace ShippingCost {
    export interface Tax {
      /**
       * Amount of tax applied for this rate.
       */
      amount: number;

      /**
       * Tax rates can be applied to [invoices](https://docs.stripe.com/invoicing/taxes/tax-rates), [subscriptions](https://docs.stripe.com/billing/taxes/tax-rates) and [Checkout Sessions](https://docs.stripe.com/payments/checkout/use-manual-tax-rates) to collect tax.
       *
       * Related guide: [Tax rates](https://docs.stripe.com/billing/taxes/tax-rates)
       */
      rate: TaxRate;

      /**
       * The reasoning behind this tax, for example, if the product is tax exempt. The possible values for this field may be extended as new tax rules are supported.
       */
      taxability_reason: Tax.TaxabilityReason | null;

      /**
       * The amount on which tax is calculated, in cents (or local equivalent).
       */
      taxable_amount: number | null;
    }

    export namespace Tax {
      export type TaxabilityReason =
        | 'customer_exempt'
        | 'not_collecting'
        | 'not_subject_to_tax'
        | 'not_supported'
        | 'portion_product_exempt'
        | 'portion_reduced_rated'
        | 'portion_standard_rated'
        | 'product_exempt'
        | 'product_exempt_holiday'
        | 'proportionally_rated'
        | 'reduced_rated'
        | 'reverse_charge'
        | 'standard_rated'
        | 'taxable_basis_reduced'
        | 'zero_rated'
        | OtherString;
    }
  }

  export namespace StatusDetails {
    export interface Uncollectible {
      /**
       * The reason why the invoice is uncollectible.
       */
      reason: Uncollectible.Reason | null;
    }

    export namespace Uncollectible {
      export type Reason =
        | 'max_payment_attempts'
        | 'payment_not_received'
        | 'subscription_canceled'
        | 'subscription_paused'
        | 'user_forgiven'
        | OtherString;
    }
  }

  export namespace ThresholdReason {
    export interface ItemReason {
      /**
       * The IDs of the line items that triggered the threshold invoice.
       */
      line_item_ids: Array<string>;

      /**
       * The quantity threshold boundary that applied to the given line item.
       */
      usage_gte: number;
    }
  }

  export namespace TotalPretaxCreditAmount {
    export type Type =
      | 'credit_balance_transaction'
      | 'discount'
      | 'margin'
      | OtherString;
  }

  export namespace TotalTax {
    export type TaxBehavior = 'exclusive' | 'inclusive' | OtherString;

    export interface TaxRateDetails {
      /**
       * ID of the tax rate
       */
      tax_rate: string | TaxRate;
    }

    export type TaxabilityReason =
      | 'customer_exempt'
      | 'not_available'
      | 'not_collecting'
      | 'not_subject_to_tax'
      | 'not_supported'
      | 'portion_product_exempt'
      | 'portion_reduced_rated'
      | 'portion_standard_rated'
      | 'product_exempt'
      | 'product_exempt_holiday'
      | 'proportionally_rated'
      | 'reduced_rated'
      | 'reverse_charge'
      | 'standard_rated'
      | 'taxable_basis_reduced'
      | 'zero_rated'
      | OtherString;
  }
}
export interface InvoiceCreateParams {
  /**
   * The account tax IDs associated with the invoice. Only editable when the invoice is a draft.
   */
  account_tax_ids?: Emptyable<Array<string>>;

  /**
   * List of expected payments and corresponding due dates. Valid only for invoices where `collection_method=send_invoice`.
   */
  amounts_due?: Emptyable<Array<InvoiceCreateParams.AmountsDue>>;

  /**
   * A fee in cents (or local equivalent) that will be applied to the invoice and transferred to the application owner's Stripe account. The request must be made with an OAuth key or the Stripe-Account header in order to take an application fee. For more information, see the application fees [documentation](https://docs.stripe.com/billing/invoices/connect#collecting-fees).
   */
  application_fee_amount?: number;

  /**
   * Controls whether Stripe performs [automatic collection](https://docs.stripe.com/invoicing/integration/automatic-advancement-collection) of the invoice. If `false`, the invoice's state doesn't automatically advance without an explicit action. Defaults to false.
   */
  auto_advance?: boolean;

  /**
   * Settings for automatic tax lookup for this invoice.
   */
  automatic_tax?: InvoiceCreateParams.AutomaticTax;

  /**
   * The time when this invoice should be scheduled to finalize (up to 5 years in the future). The invoice is finalized at this time if it's still in draft state.
   */
  automatically_finalizes_at?: number;

  /**
   * Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay this invoice using the default source attached to the customer. When sending an invoice, Stripe will email this invoice to the customer with payment instructions. Defaults to `charge_automatically`.
   */
  collection_method?: InvoiceCreateParams.CollectionMethod;

  /**
   * The currency to create this invoice in. Defaults to that of `customer` if not specified.
   */
  currency?: string;

  /**
   * A list of up to 4 custom fields to be displayed on the invoice.
   */
  custom_fields?: Emptyable<Array<InvoiceCreateParams.CustomField>>;

  /**
   * The ID of the customer to bill.
   */
  customer?: string;

  /**
   * The ID of the account to bill.
   */
  customer_account?: string;

  /**
   * The number of days from when the invoice is created until it is due. Valid only for invoices where `collection_method=send_invoice`.
   */
  days_until_due?: number;

  /**
   * The ids of the margins to apply to the invoice. Can be overridden by line item `margins`.
   */
  default_margins?: Array<string>;

  /**
   * ID of the default payment method for the invoice. It must belong to the customer associated with the invoice. If not set, defaults to the subscription's default payment method, if any, or to the default payment method in the customer's invoice settings.
   */
  default_payment_method?: string;

  /**
   * ID of the default payment source for the invoice. It must belong to the customer associated with the invoice and be in a chargeable state. If not set, defaults to the subscription's default source, if any, or to the customer's default source.
   */
  default_source?: string;

  /**
   * The tax rates that will apply to any line item that does not have `tax_rates` set.
   */
  default_tax_rates?: Array<string>;

  /**
   * An arbitrary string attached to the object. Often useful for displaying to users. Referenced as 'memo' in the Dashboard.
   */
  description?: string;

  /**
   * The coupons and promotion codes to redeem into discounts for the invoice. If not specified, inherits the discount from the invoice's customer. Pass an empty string to avoid inheriting any discounts.
   */
  discounts?: Emptyable<Array<InvoiceCreateParams.Discount>>;

  /**
   * The date on which payment for this invoice is due. Valid only for invoices where `collection_method=send_invoice`.
   */
  due_date?: number;

  /**
   * The date when this invoice is in effect. Same as `finalized_at` unless overwritten. When defined, this value replaces the system-generated 'Date of issue' printed on the invoice PDF and receipt.
   */
  effective_at?: number;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Footer to be displayed on the invoice.
   */
  footer?: string;

  /**
   * Revise an existing invoice. The new invoice will be created in `status=draft`. See the [revision documentation](https://docs.stripe.com/invoicing/invoice-revisions) for more details.
   */
  from_invoice?: InvoiceCreateParams.FromInvoice;

  /**
   * The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.
   */
  issuer?: InvoiceCreateParams.Issuer;

  /**
   * Settings for Managed Payments for this invoice.
   */
  managed_payments?: InvoiceCreateParams.ManagedPayments;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: Emptyable<MetadataParam>;

  /**
   * Set the number for this invoice. If no number is present then a number will be assigned automatically when the invoice is finalized. In many markets, regulations require invoices to be unique, sequential and / or gapless. You are responsible for ensuring this is true across all your different invoicing systems in the event that you edit the invoice number using our API. If you use only Stripe for your invoices and do not change invoice numbers, Stripe handles this aspect of compliance for you automatically.
   */
  number?: string;

  /**
   * The account (if any) for which the funds of the invoice payment are intended. If set, the invoice will be presented with the branding and support information of the specified account. See the [Invoices with Connect](https://docs.stripe.com/billing/invoices/connect) documentation for details.
   */
  on_behalf_of?: string;

  /**
   * Configuration settings for the PaymentIntent that is generated when the invoice is finalized.
   */
  payment_settings?: InvoiceCreateParams.PaymentSettings;

  /**
   * How to handle pending invoice items on invoice creation. Defaults to `exclude` if the parameter is omitted.
   */
  pending_invoice_items_behavior?: InvoiceCreateParams.PendingInvoiceItemsBehavior;

  /**
   * The rendering-related settings that control how invoices render in customer-facing interfaces such as the PDF or hosted invoice page.
   */
  rendering?: InvoiceCreateParams.Rendering;

  /**
   * Settings for the cost of shipping for this invoice.
   */
  shipping_cost?: InvoiceCreateParams.ShippingCost;

  /**
   * Shipping details for the invoice. The Invoice PDF will use the `shipping_details` value if it is set, otherwise the PDF will render the shipping address from the customer.
   */
  shipping_details?: InvoiceCreateParams.ShippingDetails;

  /**
   * Extra information about a charge for the customer's credit card statement. It must contain at least one letter. If not specified and this invoice is part of a subscription, the default `statement_descriptor` will be set to the first subscription item's product's `statement_descriptor`.
   */
  statement_descriptor?: string;

  /**
   * The ID of the subscription to invoice, if any. If set, the created invoice will only include pending invoice items for that subscription. The subscription's billing cycle and regular subscription events won't be affected.
   */
  subscription?: string;

  /**
   * If specified, the funds from the invoice will be transferred to the destination and the ID of the resulting transfer will be found on the invoice's charge.
   */
  transfer_data?: InvoiceCreateParams.TransferData;
}
export namespace InvoiceCreateParams {
  export interface AmountsDue {
    /**
     * The amount in cents (or local equivalent).
     */
    amount: number;

    /**
     * Number of days from when invoice is finalized until the payment is due.
     */
    days_until_due?: number;

    /**
     * An arbitrary string attached to the object. Often useful for displaying to users.
     */
    description: string;

    /**
     * Date on which a payment plan's payment is due.
     */
    due_date?: number;
  }

  export interface AutomaticTax {
    /**
     * Whether Stripe automatically computes tax on this invoice. Note that incompatible invoice items (invoice items with manually specified [tax rates](https://docs.stripe.com/api/tax_rates), negative amounts, or `tax_behavior=unspecified`) cannot be added to automatic tax invoices.
     */
    enabled: boolean;

    /**
     * The account that's liable for tax. If set, the business address and tax registrations required to perform the tax calculation are loaded from this account. The tax transaction is returned in the report of the connected account.
     */
    liability?: AutomaticTax.Liability;
  }

  export type CollectionMethod =
    | 'charge_automatically'
    | 'send_invoice'
    | OtherString;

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

  export interface Discount {
    /**
     * ID of the coupon to create a new discount for.
     */
    coupon?: string;

    /**
     * ID of an existing discount on the object (or one of its ancestors) to reuse.
     */
    discount?: string;

    /**
     * Details to determine how long the discount should be applied for.
     */
    discount_end?: Discount.DiscountEnd;

    /**
     * ID of the promotion code to create a new discount for.
     */
    promotion_code?: string;
  }

  export interface FromInvoice {
    /**
     * The relation between the new invoice and the original invoice. Currently, only 'revision' is permitted
     */
    action: 'revision';

    /**
     * The `id` of the invoice that will be cloned.
     */
    invoice: string;
  }

  export interface Issuer {
    /**
     * The connected account being referenced when `type` is `account`.
     */
    account?: string;

    /**
     * Type of the account referenced in the request.
     */
    type: Issuer.Type;
  }

  export interface ManagedPayments {
    /**
     * Set to `true` to enable [Managed Payments](https://docs.stripe.com/payments/managed-payments), Stripe's merchant of record solution.
     */
    enabled?: boolean;
  }

  export interface PaymentSettings {
    /**
     * ID of the mandate to be used for this invoice. It must correspond to the payment method used to pay the invoice, including the invoice's default_payment_method or default_source, if set.
     */
    default_mandate?: Emptyable<string>;

    /**
     * Payment-method-specific configuration to provide to the invoice's PaymentIntent.
     */
    payment_method_options?: PaymentSettings.PaymentMethodOptions;

    /**
     * The list of payment method types (e.g. card) to provide to the invoice's PaymentIntent. If not set, Stripe attempts to automatically determine the types to use by looking at the invoice's default payment method, the subscription's default payment method, the customer's default payment method, and your [invoice template settings](https://dashboard.stripe.com/settings/billing/invoice).
     */
    payment_method_types?: Emptyable<Array<PaymentSettings.PaymentMethodType>>;
  }

  export type PendingInvoiceItemsBehavior = 'exclude' | 'include' | OtherString;

  export interface Rendering {
    /**
     * How line-item prices and amounts will be displayed with respect to tax on invoice PDFs. One of `exclude_tax` or `include_inclusive_tax`. `include_inclusive_tax` will include inclusive tax (and exclude exclusive tax) in invoice PDF amounts. `exclude_tax` will exclude all tax (inclusive and exclusive alike) from invoice PDF amounts.
     */
    amount_tax_display?: Emptyable<Rendering.AmountTaxDisplay>;

    /**
     * Invoice pdf rendering options
     */
    pdf?: Rendering.Pdf;

    /**
     * ID of the invoice rendering template to use for this invoice.
     */
    template?: string;

    /**
     * The specific version of invoice rendering template to use for this invoice.
     */
    template_version?: Emptyable<number>;
  }

  export interface ShippingCost {
    /**
     * The ID of the shipping rate to use for this order.
     */
    shipping_rate?: string;

    /**
     * Parameters to create a new ad-hoc shipping rate for this order.
     */
    shipping_rate_data?: ShippingCost.ShippingRateData;
  }

  export interface ShippingDetails {
    /**
     * Shipping address
     */
    address: AddressParam;

    /**
     * Recipient name.
     */
    name: string;

    /**
     * Recipient phone (including extension)
     */
    phone?: Emptyable<string>;
  }

  export interface TransferData {
    /**
     * The amount that will be transferred automatically when the invoice is paid. If no amount is set, the full amount is transferred.
     */
    amount?: number;

    /**
     * ID of an existing, connected Stripe account.
     */
    destination: string;
  }

  export namespace AutomaticTax {
    export interface Liability {
      /**
       * The connected account being referenced when `type` is `account`.
       */
      account?: string;

      /**
       * Type of the account referenced in the request.
       */
      type: Liability.Type;
    }

    export namespace Liability {
      export type Type = 'account' | 'application' | 'self' | OtherString;
    }
  }

  export namespace Discount {
    export interface DiscountEnd {
      /**
       * Time span for the redeemed discount.
       */
      duration?: DiscountEnd.Duration;

      /**
       * A precise Unix timestamp for the discount to end. Must be in the future.
       */
      timestamp?: number;

      /**
       * The type of calculation made to determine when the discount ends.
       */
      type: DiscountEnd.Type;
    }

    export namespace DiscountEnd {
      export interface Duration {
        /**
         * Specifies a type of interval unit. Either `day`, `week`, `month` or `year`.
         */
        interval: Duration.Interval;

        /**
         * The number of intervals, as an whole number greater than 0. Stripe multiplies this by the interval type to get the overall duration.
         */
        interval_count: number;
      }

      export type Type = 'duration' | 'timestamp' | OtherString;

      export namespace Duration {
        export type Interval = 'day' | 'month' | 'week' | 'year' | OtherString;
      }
    }
  }

  export namespace Issuer {
    export type Type = 'account' | 'application' | 'self' | OtherString;
  }

  export namespace PaymentSettings {
    export interface PaymentMethodOptions {
      /**
       * If paying by `acss_debit`, this sub-hash contains details about the Canadian pre-authorized debit payment method options to pass to the invoice's PaymentIntent.
       */
      acss_debit?: Emptyable<PaymentMethodOptions.AcssDebit>;

      /**
       * If paying by `bacs_debit`, this sub-hash contains details about the Bacs Direct Debit payment method options to pass to the invoice's PaymentIntent.
       */
      bacs_debit?: Emptyable<PaymentMethodOptions.BacsDebit>;

      /**
       * If paying by `bancontact`, this sub-hash contains details about the Bancontact payment method options to pass to the invoice's PaymentIntent.
       */
      bancontact?: Emptyable<PaymentMethodOptions.Bancontact>;

      /**
       * If paying by `billie`, this sub-hash contains details about the Billie payment method options to pass to the invoice's PaymentIntent.
       */
      billie?: Emptyable<PaymentMethodOptions.Billie>;

      /**
       * If paying by `bizum`, this sub-hash contains details about the Bizum payment method options to pass to the invoice's PaymentIntent.
       */
      bizum?: Emptyable<PaymentMethodOptions.Bizum>;

      /**
       * If paying by `blik`, this sub-hash contains details about the Blik payment method options to pass to the invoice's PaymentIntent.
       */
      blik?: Emptyable<PaymentMethodOptions.Blik>;

      /**
       * If paying by `card`, this sub-hash contains details about the Card payment method options to pass to the invoice's PaymentIntent.
       */
      card?: Emptyable<PaymentMethodOptions.Card>;

      /**
       * If paying by `check_scan`, this sub-hash contains details about the Check Scan payment method options to pass to the invoice's PaymentIntent.
       */
      check_scan?: Emptyable<PaymentMethodOptions.CheckScan>;

      /**
       * If paying by `customer_balance`, this sub-hash contains details about the Bank transfer payment method options to pass to the invoice's PaymentIntent.
       */
      customer_balance?: Emptyable<PaymentMethodOptions.CustomerBalance>;

      /**
       * If paying by `id_bank_transfer`, this sub-hash contains details about the Indonesia bank transfer payment method options to pass to the invoice's PaymentIntent.
       */
      id_bank_transfer?: Emptyable<PaymentMethodOptions.IdBankTransfer>;

      /**
       * If paying by `konbini`, this sub-hash contains details about the Konbini payment method options to pass to the invoice's PaymentIntent.
       */
      konbini?: Emptyable<PaymentMethodOptions.Konbini>;

      /**
       * If paying by `payto`, this sub-hash contains details about the PayTo payment method options to pass to the invoice's PaymentIntent.
       */
      payto?: Emptyable<PaymentMethodOptions.Payto>;

      /**
       * If paying by `pix`, this sub-hash contains details about the Pix payment method options to pass to the invoice's PaymentIntent.
       */
      pix?: Emptyable<PaymentMethodOptions.Pix>;

      /**
       * If paying by `sepa_debit`, this sub-hash contains details about the SEPA Direct Debit payment method options to pass to the invoice's PaymentIntent.
       */
      sepa_debit?: Emptyable<PaymentMethodOptions.SepaDebit>;

      /**
       * If paying by `upi`, this sub-hash contains details about the UPI payment method options to pass to the invoice's PaymentIntent.
       */
      upi?: Emptyable<PaymentMethodOptions.Upi>;

      /**
       * If paying by `us_bank_account`, this sub-hash contains details about the ACH direct debit payment method options to pass to the invoice's PaymentIntent.
       */
      us_bank_account?: Emptyable<PaymentMethodOptions.UsBankAccount>;

      /**
       * If paying by `wechat_pay`, this sub-hash contains details about the WeChat Pay payment method options to pass to the invoice's PaymentIntent.
       */
      wechat_pay?: Emptyable<PaymentMethodOptions.WechatPay>;
    }

    export type PaymentMethodType =
      | 'ach_credit_transfer'
      | 'ach_debit'
      | 'acss_debit'
      | 'affirm'
      | 'alipay'
      | 'amazon_pay'
      | 'au_becs_debit'
      | 'bacs_debit'
      | 'bancontact'
      | 'billie'
      | 'bizum'
      | 'blik'
      | 'boleto'
      | 'card'
      | 'cashapp'
      | 'check_scan'
      | 'crypto'
      | 'custom'
      | 'customer_balance'
      | 'eps'
      | 'fpx'
      | 'giropay'
      | 'grabpay'
      | 'id_bank_transfer'
      | 'ideal'
      | 'jp_credit_transfer'
      | 'kakao_pay'
      | 'klarna'
      | 'konbini'
      | 'kr_card'
      | 'link'
      | 'mb_way'
      | 'momo'
      | 'multibanco'
      | 'naver_pay'
      | 'nz_bank_account'
      | 'p24'
      | 'pay_by_bank'
      | 'payco'
      | 'paynow'
      | 'paypal'
      | 'paypay'
      | 'payto'
      | 'pix'
      | 'promptpay'
      | 'revolut_pay'
      | 'satispay'
      | 'sepa_credit_transfer'
      | 'sepa_debit'
      | 'sequra'
      | 'sofort'
      | 'stripe_balance'
      | 'swish'
      | 'toss_pay'
      | 'touch_n_go'
      | 'truemoney'
      | 'twint'
      | 'upi'
      | 'us_bank_account'
      | 'vipps'
      | 'wechat_pay'
      | OtherString;

    export namespace PaymentMethodOptions {
      export interface AcssDebit {
        /**
         * Additional fields for Mandate creation
         */
        mandate_options?: AcssDebit.MandateOptions;

        /**
         * Verification method for the intent
         */
        verification_method?: AcssDebit.VerificationMethod;
      }

      export interface BacsDebit {
        /**
         * Controls when Stripe will attempt to debit the funds from the customer's account. The date must be a string in YYYY-MM-DD format. The date must be in the future and between 3 and 15 calendar days from now.
         */
        target_date?: string;

        verification_method?: BacsDebit.VerificationMethod;
      }

      export interface Bancontact {
        /**
         * Preferred language of the Bancontact authorization page that the customer is redirected to.
         */
        preferred_language?: Bancontact.PreferredLanguage;
      }

      export interface Billie {
        /**
         * Registration details about the buyer's organization.
         */
        company_details?: Emptyable<Billie.CompanyDetails>;

        /**
         * An identifier or reference that this payment corresponds to.
         */
        reference?: string;
      }

      export interface Bizum {}

      export interface Blik {}

      export interface Card {
        /**
         * Installment configuration for payments attempted on this invoice.
         *
         * For more information, see the [installments integration guide](https://docs.stripe.com/payments/installments).
         */
        installments?: Card.Installments;

        /**
         * We strongly recommend that you rely on our SCA Engine to automatically prompt your customers for authentication based on risk level and [other requirements](https://docs.stripe.com/strong-customer-authentication). However, if you wish to request 3D Secure based on logic from your own fraud engine, provide this option. Read our guide on [manually requesting 3D Secure](https://docs.stripe.com/payments/3d-secure/authentication-flow#manual-three-ds) for more information on how this configuration interacts with Radar and our SCA Engine.
         */
        request_three_d_secure?: Card.RequestThreeDSecure;
      }

      export interface CheckScan {}

      export interface CustomerBalance {
        /**
         * Configuration for the bank transfer funding type, if the `funding_type` is set to `bank_transfer`.
         */
        bank_transfer?: CustomerBalance.BankTransfer;

        /**
         * The funding method type to be used when there are not enough funds in the customer balance. Permitted values include: `bank_transfer`.
         */
        funding_type?: string;
      }

      export interface IdBankTransfer {}

      export interface Konbini {}

      export interface Payto {
        /**
         * Additional fields for Mandate creation.
         */
        mandate_options?: Payto.MandateOptions;
      }

      export interface Pix {
        /**
         * Determines if the amount includes the IOF tax. Defaults to `never`.
         */
        amount_includes_iof?: Pix.AmountIncludesIof;

        /**
         * The number of seconds after PaymentIntent confirmation when the Pix expires (between 60 and 1209600, inclusive). If unspecified, defaults to 14400 seconds (4 hours).
         */
        expires_after_seconds?: number;
      }

      export interface SepaDebit {
        /**
         * Controls when Stripe will attempt to debit the funds from the customer's account. The date must be a string in YYYY-MM-DD format. The date must be in the future and between 3 and 15 calendar days from now.
         */
        target_date?: string;
      }

      export interface Upi {
        /**
         * Configuration options for setting up an eMandate
         */
        mandate_options?: Upi.MandateOptions;
      }

      export interface UsBankAccount {
        /**
         * Additional fields for Financial Connections Session creation
         */
        financial_connections?: UsBankAccount.FinancialConnections;

        /**
         * Verification method for the intent
         */
        verification_method?: UsBankAccount.VerificationMethod;
      }

      export interface WechatPay {
        /**
         * The app ID registered with WeChat Pay. Only required when client is `ios` or `android`.
         */
        app_id?: string;

        /**
         * The client type that the end customer will pay from.
         */
        client?: WechatPay.Client;
      }

      export namespace AcssDebit {
        export interface MandateOptions {
          /**
           * Transaction type of the mandate.
           */
          transaction_type?: MandateOptions.TransactionType;
        }

        export type VerificationMethod =
          | 'automatic'
          | 'instant'
          | 'microdeposits'
          | OtherString;

        export namespace MandateOptions {
          export type TransactionType = 'business' | 'personal' | OtherString;
        }
      }

      export namespace BacsDebit {
        export type VerificationMethod =
          | 'automatic'
          | 'instant'
          | 'payer_name_verification'
          | OtherString;
      }

      export namespace Bancontact {
        export type PreferredLanguage = 'de' | 'en' | 'fr' | 'nl' | OtherString;
      }

      export namespace Billie {
        export interface CompanyDetails {
          /**
           * The address the company or entity is registered with.
           */
          registered_address?: Emptyable<AddressParam>;

          /**
           * Company or entity name.
           */
          registered_name?: string;

          /**
           * The official registration number for the given registration type.
           */
          registration_number?: string;

          /**
           * Type of registration the company or entity holds in their registered country.
           */
          registration_type?: Emptyable<CompanyDetails.RegistrationType>;

          /**
           * VAT ID number.
           */
          vat?: string;
        }

        export namespace CompanyDetails {
          export type RegistrationType =
            | 'ch_ein'
            | 'de_hrb'
            | 'dk_cvr'
            | 'es_cif'
            | 'fi_tunnus'
            | 'fr_siren'
            | 'fr_siret'
            | 'it_rea'
            | 'nl_kvk'
            | 'no_org_number'
            | 'no_pno'
            | 'se_org_number'
            | 'se_pno'
            | 'uk_crn'
            | OtherString;
        }
      }

      export namespace Card {
        export interface Installments {
          /**
           * Setting to true enables installments for this invoice.
           * Setting to false will prevent any selected plan from applying to a payment.
           */
          enabled?: boolean;

          /**
           * The selected installment plan to use for this invoice.
           */
          plan?: Emptyable<Installments.Plan>;
        }

        export type RequestThreeDSecure =
          | 'any'
          | 'automatic'
          | 'challenge'
          | OtherString;

        export namespace Installments {
          export interface Plan {
            /**
             * For `fixed_count` installment plans, this is required. It represents the number of installment payments your customer will make to their credit card.
             */
            count?: number;

            /**
             * For `fixed_count` installment plans, this is required. It represents the interval between installment payments your customer will make to their credit card.
             * One of `month`.
             */
            interval?: 'month';

            /**
             * Type of installment plan, one of `fixed_count`, `bonus`, or `revolving`.
             */
            type: Plan.Type;
          }

          export namespace Plan {
            export type Type =
              | 'bonus'
              | 'fixed_count'
              | 'revolving'
              | OtherString;
          }
        }
      }

      export namespace CustomerBalance {
        export interface BankTransfer {
          /**
           * Configuration for eu_bank_transfer funding type.
           */
          eu_bank_transfer?: BankTransfer.EuBankTransfer;

          /**
           * The bank transfer type that can be used for funding. Permitted values include: `eu_bank_transfer`, `gb_bank_transfer`, `jp_bank_transfer`, `mx_bank_transfer`, or `us_bank_transfer`.
           */
          type?: string;
        }

        export namespace BankTransfer {
          export interface EuBankTransfer {
            /**
             * The desired country code of the bank account information. Permitted values include: `DE`, `FR`, `IE`, or `NL`.
             */
            country: string;
          }
        }
      }

      export namespace Payto {
        export interface MandateOptions {
          /**
           * The maximum amount that can be collected in a single invoice. If you don't specify a maximum, then there is no limit.
           */
          amount?: number;

          /**
           * The purpose for which payments are made. Has a default value based on your merchant category code.
           */
          purpose?: MandateOptions.Purpose;
        }

        export namespace MandateOptions {
          export type Purpose =
            | 'dependant_support'
            | 'government'
            | 'loan'
            | 'mortgage'
            | 'other'
            | 'pension'
            | 'personal'
            | 'retail'
            | 'salary'
            | 'tax'
            | 'utility'
            | OtherString;
        }
      }

      export namespace Pix {
        export type AmountIncludesIof = 'always' | 'never' | OtherString;
      }

      export namespace Upi {
        export interface MandateOptions {
          /**
           * Amount to be charged for future payments.
           */
          amount?: number;

          /**
           * One of `fixed` or `maximum`. If `fixed`, the `amount` param refers to the exact amount to be charged in future payments. If `maximum`, the amount charged can be up to the value passed for the `amount` param.
           */
          amount_type?: MandateOptions.AmountType;

          /**
           * A description of the mandate or subscription that is meant to be displayed to the customer.
           */
          description?: string;

          /**
           * End date of the mandate or subscription.
           */
          end_date?: number;
        }

        export namespace MandateOptions {
          export type AmountType = 'fixed' | 'maximum' | OtherString;
        }
      }

      export namespace UsBankAccount {
        export interface FinancialConnections {
          /**
           * Provide filters for the linked accounts that the customer can select for the payment method.
           */
          filters?: FinancialConnections.Filters;

          /**
           * The list of permissions to request. If this parameter is passed, the `payment_method` permission must be included. Valid permissions include: `balances`, `ownership`, `payment_method`, and `transactions`.
           */
          permissions?: Array<FinancialConnections.Permission>;

          /**
           * List of data features that you would like to retrieve upon account creation.
           */
          prefetch?: Array<FinancialConnections.Prefetch>;
        }

        export type VerificationMethod =
          | 'automatic'
          | 'instant'
          | 'microdeposits'
          | OtherString;

        export namespace FinancialConnections {
          export interface Filters {
            /**
             * The account subcategories to use to filter for selectable accounts. Valid subcategories are `checking` and `savings`.
             */
            account_subcategories?: Array<Filters.AccountSubcategory>;

            /**
             * ID of the institution to use to filter for selectable accounts.
             */
            institution?: string;
          }

          export type Permission =
            | 'balances'
            | 'ownership'
            | 'payment_method'
            | 'transactions'
            | OtherString;

          export type Prefetch =
            | 'balances'
            | 'inferred_balances'
            | 'ownership'
            | 'transactions'
            | OtherString;

          export namespace Filters {
            export type AccountSubcategory =
              | 'checking'
              | 'savings'
              | OtherString;
          }
        }
      }

      export namespace WechatPay {
        export type Client =
          | 'android'
          | 'ios'
          | 'mobile_web'
          | 'web'
          | OtherString;
      }
    }
  }

  export namespace Rendering {
    export type AmountTaxDisplay =
      | 'exclude_tax'
      | 'include_inclusive_tax'
      | OtherString;

    export interface Pdf {
      /**
       * Page size for invoice PDF. Can be set to `a4`, `letter`, or `auto`.
       *  If set to `auto`, invoice PDF page size defaults to `a4` for customers with
       *  Japanese locale and `letter` for customers with other locales.
       */
      page_size?: Pdf.PageSize;
    }

    export namespace Pdf {
      export type PageSize = 'a4' | 'auto' | 'letter' | OtherString;
    }
  }

  export namespace ShippingCost {
    export interface ShippingRateData {
      /**
       * The estimated range for how long shipping will take, meant to be displayable to the customer. This will appear on CheckoutSessions.
       */
      delivery_estimate?: ShippingRateData.DeliveryEstimate;

      /**
       * The name of the shipping rate, meant to be displayable to the customer. This will appear on CheckoutSessions.
       */
      display_name: string;

      /**
       * Describes a fixed amount to charge for shipping. Must be present if type is `fixed_amount`.
       */
      fixed_amount?: ShippingRateData.FixedAmount;

      /**
       * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
       */
      metadata?: MetadataParam;

      /**
       * Specifies whether the rate is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`.
       */
      tax_behavior?: ShippingRateData.TaxBehavior;

      /**
       * A [tax code](https://docs.stripe.com/tax/tax-categories) ID. The Shipping tax code is `txcd_92010001`.
       */
      tax_code?: string;

      /**
       * The type of calculation to use on the shipping rate.
       */
      type?: 'fixed_amount';
    }

    export namespace ShippingRateData {
      export interface DeliveryEstimate {
        /**
         * The upper bound of the estimated range. If empty, represents no upper bound i.e., infinite.
         */
        maximum?: DeliveryEstimate.Maximum;

        /**
         * The lower bound of the estimated range. If empty, represents no lower bound.
         */
        minimum?: DeliveryEstimate.Minimum;
      }

      export interface FixedAmount {
        /**
         * A non-negative integer in cents representing how much to charge.
         */
        amount: number;

        /**
         * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
         */
        currency: string;

        /**
         * Shipping rates defined in each available currency option. Each key must be a three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html) and a [supported currency](https://stripe.com/docs/currencies).
         */
        currency_options?: {
          [key: string]: FixedAmount.CurrencyOptions;
        };
      }

      export type TaxBehavior =
        | 'exclusive'
        | 'inclusive'
        | 'unspecified'
        | OtherString;

      export namespace DeliveryEstimate {
        export interface Maximum {
          /**
           * A unit of time.
           */
          unit: Maximum.Unit;

          /**
           * Must be greater than 0.
           */
          value: number;
        }

        export interface Minimum {
          /**
           * A unit of time.
           */
          unit: Minimum.Unit;

          /**
           * Must be greater than 0.
           */
          value: number;
        }

        export namespace Maximum {
          export type Unit =
            | 'business_day'
            | 'day'
            | 'hour'
            | 'month'
            | 'week'
            | OtherString;
        }

        export namespace Minimum {
          export type Unit =
            | 'business_day'
            | 'day'
            | 'hour'
            | 'month'
            | 'week'
            | OtherString;
        }
      }

      export namespace FixedAmount {
        export interface CurrencyOptions {
          /**
           * A non-negative integer in cents representing how much to charge.
           */
          amount: number;

          /**
           * Specifies whether the rate is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`.
           */
          tax_behavior?: CurrencyOptions.TaxBehavior;
        }

        export namespace CurrencyOptions {
          export type TaxBehavior =
            | 'exclusive'
            | 'inclusive'
            | 'unspecified'
            | OtherString;
        }
      }
    }
  }
}
export interface InvoiceRetrieveParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface InvoiceUpdateParams {
  /**
   * The account tax IDs associated with the invoice. Only editable when the invoice is a draft.
   */
  account_tax_ids?: Emptyable<Array<string>>;

  /**
   * List of expected payments and corresponding due dates. Valid only for invoices where `collection_method=send_invoice`.
   */
  amounts_due?: Emptyable<Array<InvoiceUpdateParams.AmountsDue>>;

  /**
   * A fee in cents (or local equivalent) that will be applied to the invoice and transferred to the application owner's Stripe account. The request must be made with an OAuth key or the Stripe-Account header in order to take an application fee. For more information, see the application fees [documentation](https://docs.stripe.com/billing/invoices/connect#collecting-fees).
   */
  application_fee_amount?: number;

  /**
   * Controls whether Stripe performs [automatic collection](https://docs.stripe.com/invoicing/integration/automatic-advancement-collection) of the invoice.
   */
  auto_advance?: boolean;

  /**
   * Settings for automatic tax lookup for this invoice.
   */
  automatic_tax?: InvoiceUpdateParams.AutomaticTax;

  /**
   * The time when this invoice should be scheduled to finalize (up to 5 years in the future). The invoice is finalized at this time if it's still in draft state. To turn off automatic finalization, set `auto_advance` to false.
   */
  automatically_finalizes_at?: number;

  /**
   * Either `charge_automatically` or `send_invoice`. This field can be updated only on `draft` invoices.
   */
  collection_method?: InvoiceUpdateParams.CollectionMethod;

  /**
   * A list of up to 4 custom fields to be displayed on the invoice. If a value for `custom_fields` is specified, the list specified will replace the existing custom field list on this invoice. Pass an empty string to remove previously-defined fields.
   */
  custom_fields?: Emptyable<Array<InvoiceUpdateParams.CustomField>>;

  /**
   * The number of days from which the invoice is created until it is due. Only valid for invoices where `collection_method=send_invoice`. This field can only be updated on `draft` invoices.
   */
  days_until_due?: number;

  /**
   * The ids of the margins to apply to the invoice. Can be overridden by line item `margins`.
   */
  default_margins?: Emptyable<Array<string>>;

  /**
   * ID of the default payment method for the invoice. It must belong to the customer associated with the invoice. If not set, defaults to the subscription's default payment method, if any, or to the default payment method in the customer's invoice settings.
   */
  default_payment_method?: string;

  /**
   * ID of the default payment source for the invoice. It must belong to the customer associated with the invoice and be in a chargeable state. If not set, defaults to the subscription's default source, if any, or to the customer's default source.
   */
  default_source?: Emptyable<string>;

  /**
   * The tax rates that will apply to any line item that does not have `tax_rates` set. Pass an empty string to remove previously-defined tax rates.
   */
  default_tax_rates?: Emptyable<Array<string>>;

  /**
   * An arbitrary string attached to the object. Often useful for displaying to users. Referenced as 'memo' in the Dashboard.
   */
  description?: string;

  /**
   * The discounts that will apply to the invoice. Pass an empty string to remove previously-defined discounts.
   */
  discounts?: Emptyable<Array<InvoiceUpdateParams.Discount>>;

  /**
   * The date on which payment for this invoice is due. Only valid for invoices where `collection_method=send_invoice`. This field can only be updated on `draft` invoices.
   */
  due_date?: number;

  /**
   * The date when this invoice is in effect. Same as `finalized_at` unless overwritten. When defined, this value replaces the system-generated 'Date of issue' printed on the invoice PDF and receipt.
   */
  effective_at?: Emptyable<number>;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Footer to be displayed on the invoice.
   */
  footer?: string;

  /**
   * The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.
   */
  issuer?: InvoiceUpdateParams.Issuer;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: Emptyable<MetadataParam>;

  /**
   * Set the number for this invoice. If no number is present then a number will be assigned automatically when the invoice is finalized. In many markets, regulations require invoices to be unique, sequential and / or gapless. You are responsible for ensuring this is true across all your different invoicing systems in the event that you edit the invoice number using our API. If you use only Stripe for your invoices and do not change invoice numbers, Stripe handles this aspect of compliance for you automatically.
   */
  number?: Emptyable<string>;

  /**
   * The account (if any) for which the funds of the invoice payment are intended. If set, the invoice will be presented with the branding and support information of the specified account. See the [Invoices with Connect](https://docs.stripe.com/billing/invoices/connect) documentation for details.
   */
  on_behalf_of?: Emptyable<string>;

  /**
   * Configuration settings for the PaymentIntent that is generated when the invoice is finalized.
   */
  payment_settings?: InvoiceUpdateParams.PaymentSettings;

  /**
   * The rendering-related settings that control how invoices render in customer-facing interfaces such as the PDF or hosted invoice page.
   */
  rendering?: InvoiceUpdateParams.Rendering;

  /**
   * Settings for the cost of shipping for this invoice.
   */
  shipping_cost?: Emptyable<InvoiceUpdateParams.ShippingCost>;

  /**
   * Shipping details for the invoice. The Invoice PDF will use the `shipping_details` value if it is set, otherwise the PDF will render the shipping address from the customer.
   */
  shipping_details?: Emptyable<InvoiceUpdateParams.ShippingDetails>;

  /**
   * Extra information about a charge for the customer's credit card statement. It must contain at least one letter. If not specified and this invoice is part of a subscription, the default `statement_descriptor` will be set to the first subscription item's product's `statement_descriptor`.
   */
  statement_descriptor?: string;

  /**
   * If specified, the funds from the invoice will be transferred to the destination and the ID of the resulting transfer will be found on the invoice's charge. This will be unset if you POST an empty value.
   */
  transfer_data?: Emptyable<InvoiceUpdateParams.TransferData>;
}
export namespace InvoiceUpdateParams {
  export interface AmountsDue {
    /**
     * The amount in cents (or local equivalent).
     */
    amount: number;

    /**
     * Number of days from when invoice is finalized until the payment is due.
     */
    days_until_due?: number;

    /**
     * An arbitrary string attached to the object. Often useful for displaying to users.
     */
    description: string;

    /**
     * Date on which a payment plan's payment is due.
     */
    due_date?: number;
  }

  export interface AutomaticTax {
    /**
     * Whether Stripe automatically computes tax on this invoice. Note that incompatible invoice items (invoice items with manually specified [tax rates](https://docs.stripe.com/api/tax_rates), negative amounts, or `tax_behavior=unspecified`) cannot be added to automatic tax invoices.
     */
    enabled: boolean;

    /**
     * The account that's liable for tax. If set, the business address and tax registrations required to perform the tax calculation are loaded from this account. The tax transaction is returned in the report of the connected account.
     */
    liability?: AutomaticTax.Liability;
  }

  export type CollectionMethod =
    | 'charge_automatically'
    | 'send_invoice'
    | OtherString;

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

  export interface Discount {
    /**
     * ID of the coupon to create a new discount for.
     */
    coupon?: string;

    /**
     * ID of an existing discount on the object (or one of its ancestors) to reuse.
     */
    discount?: string;

    /**
     * Details to determine how long the discount should be applied for.
     */
    discount_end?: Discount.DiscountEnd;

    /**
     * ID of the promotion code to create a new discount for.
     */
    promotion_code?: string;
  }

  export interface Issuer {
    /**
     * The connected account being referenced when `type` is `account`.
     */
    account?: string;

    /**
     * Type of the account referenced in the request.
     */
    type: Issuer.Type;
  }

  export interface PaymentSettings {
    /**
     * ID of the mandate to be used for this invoice. It must correspond to the payment method used to pay the invoice, including the invoice's default_payment_method or default_source, if set.
     */
    default_mandate?: Emptyable<string>;

    /**
     * Payment-method-specific configuration to provide to the invoice's PaymentIntent.
     */
    payment_method_options?: PaymentSettings.PaymentMethodOptions;

    /**
     * The list of payment method types (e.g. card) to provide to the invoice's PaymentIntent. If not set, Stripe attempts to automatically determine the types to use by looking at the invoice's default payment method, the subscription's default payment method, the customer's default payment method, and your [invoice template settings](https://dashboard.stripe.com/settings/billing/invoice).
     */
    payment_method_types?: Emptyable<Array<PaymentSettings.PaymentMethodType>>;
  }

  export interface Rendering {
    /**
     * How line-item prices and amounts will be displayed with respect to tax on invoice PDFs. One of `exclude_tax` or `include_inclusive_tax`. `include_inclusive_tax` will include inclusive tax (and exclude exclusive tax) in invoice PDF amounts. `exclude_tax` will exclude all tax (inclusive and exclusive alike) from invoice PDF amounts.
     */
    amount_tax_display?: Emptyable<Rendering.AmountTaxDisplay>;

    /**
     * Invoice pdf rendering options
     */
    pdf?: Rendering.Pdf;

    /**
     * ID of the invoice rendering template to use for this invoice.
     */
    template?: string;

    /**
     * The specific version of invoice rendering template to use for this invoice.
     */
    template_version?: Emptyable<number>;
  }

  export interface ShippingCost {
    /**
     * The ID of the shipping rate to use for this order.
     */
    shipping_rate?: string;

    /**
     * Parameters to create a new ad-hoc shipping rate for this order.
     */
    shipping_rate_data?: ShippingCost.ShippingRateData;
  }

  export interface ShippingDetails {
    /**
     * Shipping address
     */
    address: AddressParam;

    /**
     * Recipient name.
     */
    name: string;

    /**
     * Recipient phone (including extension)
     */
    phone?: Emptyable<string>;
  }

  export interface TransferData {
    /**
     * The amount that will be transferred automatically when the invoice is paid. If no amount is set, the full amount is transferred.
     */
    amount?: number;

    /**
     * ID of an existing, connected Stripe account.
     */
    destination: string;
  }

  export namespace AutomaticTax {
    export interface Liability {
      /**
       * The connected account being referenced when `type` is `account`.
       */
      account?: string;

      /**
       * Type of the account referenced in the request.
       */
      type: Liability.Type;
    }

    export namespace Liability {
      export type Type = 'account' | 'application' | 'self' | OtherString;
    }
  }

  export namespace Discount {
    export interface DiscountEnd {
      /**
       * Time span for the redeemed discount.
       */
      duration?: DiscountEnd.Duration;

      /**
       * A precise Unix timestamp for the discount to end. Must be in the future.
       */
      timestamp?: number;

      /**
       * The type of calculation made to determine when the discount ends.
       */
      type: DiscountEnd.Type;
    }

    export namespace DiscountEnd {
      export interface Duration {
        /**
         * Specifies a type of interval unit. Either `day`, `week`, `month` or `year`.
         */
        interval: Duration.Interval;

        /**
         * The number of intervals, as an whole number greater than 0. Stripe multiplies this by the interval type to get the overall duration.
         */
        interval_count: number;
      }

      export type Type = 'duration' | 'timestamp' | OtherString;

      export namespace Duration {
        export type Interval = 'day' | 'month' | 'week' | 'year' | OtherString;
      }
    }
  }

  export namespace Issuer {
    export type Type = 'account' | 'application' | 'self' | OtherString;
  }

  export namespace PaymentSettings {
    export interface PaymentMethodOptions {
      /**
       * If paying by `acss_debit`, this sub-hash contains details about the Canadian pre-authorized debit payment method options to pass to the invoice's PaymentIntent.
       */
      acss_debit?: Emptyable<PaymentMethodOptions.AcssDebit>;

      /**
       * If paying by `bacs_debit`, this sub-hash contains details about the Bacs Direct Debit payment method options to pass to the invoice's PaymentIntent.
       */
      bacs_debit?: Emptyable<PaymentMethodOptions.BacsDebit>;

      /**
       * If paying by `bancontact`, this sub-hash contains details about the Bancontact payment method options to pass to the invoice's PaymentIntent.
       */
      bancontact?: Emptyable<PaymentMethodOptions.Bancontact>;

      /**
       * If paying by `billie`, this sub-hash contains details about the Billie payment method options to pass to the invoice's PaymentIntent.
       */
      billie?: Emptyable<PaymentMethodOptions.Billie>;

      /**
       * If paying by `bizum`, this sub-hash contains details about the Bizum payment method options to pass to the invoice's PaymentIntent.
       */
      bizum?: Emptyable<PaymentMethodOptions.Bizum>;

      /**
       * If paying by `blik`, this sub-hash contains details about the Blik payment method options to pass to the invoice's PaymentIntent.
       */
      blik?: Emptyable<PaymentMethodOptions.Blik>;

      /**
       * If paying by `card`, this sub-hash contains details about the Card payment method options to pass to the invoice's PaymentIntent.
       */
      card?: Emptyable<PaymentMethodOptions.Card>;

      /**
       * If paying by `check_scan`, this sub-hash contains details about the Check Scan payment method options to pass to the invoice's PaymentIntent.
       */
      check_scan?: Emptyable<PaymentMethodOptions.CheckScan>;

      /**
       * If paying by `customer_balance`, this sub-hash contains details about the Bank transfer payment method options to pass to the invoice's PaymentIntent.
       */
      customer_balance?: Emptyable<PaymentMethodOptions.CustomerBalance>;

      /**
       * If paying by `id_bank_transfer`, this sub-hash contains details about the Indonesia bank transfer payment method options to pass to the invoice's PaymentIntent.
       */
      id_bank_transfer?: Emptyable<PaymentMethodOptions.IdBankTransfer>;

      /**
       * If paying by `konbini`, this sub-hash contains details about the Konbini payment method options to pass to the invoice's PaymentIntent.
       */
      konbini?: Emptyable<PaymentMethodOptions.Konbini>;

      /**
       * If paying by `payto`, this sub-hash contains details about the PayTo payment method options to pass to the invoice's PaymentIntent.
       */
      payto?: Emptyable<PaymentMethodOptions.Payto>;

      /**
       * If paying by `pix`, this sub-hash contains details about the Pix payment method options to pass to the invoice's PaymentIntent.
       */
      pix?: Emptyable<PaymentMethodOptions.Pix>;

      /**
       * If paying by `sepa_debit`, this sub-hash contains details about the SEPA Direct Debit payment method options to pass to the invoice's PaymentIntent.
       */
      sepa_debit?: Emptyable<PaymentMethodOptions.SepaDebit>;

      /**
       * If paying by `upi`, this sub-hash contains details about the UPI payment method options to pass to the invoice's PaymentIntent.
       */
      upi?: Emptyable<PaymentMethodOptions.Upi>;

      /**
       * If paying by `us_bank_account`, this sub-hash contains details about the ACH direct debit payment method options to pass to the invoice's PaymentIntent.
       */
      us_bank_account?: Emptyable<PaymentMethodOptions.UsBankAccount>;

      /**
       * If paying by `wechat_pay`, this sub-hash contains details about the WeChat Pay payment method options to pass to the invoice's PaymentIntent.
       */
      wechat_pay?: Emptyable<PaymentMethodOptions.WechatPay>;
    }

    export type PaymentMethodType =
      | 'ach_credit_transfer'
      | 'ach_debit'
      | 'acss_debit'
      | 'affirm'
      | 'alipay'
      | 'amazon_pay'
      | 'au_becs_debit'
      | 'bacs_debit'
      | 'bancontact'
      | 'billie'
      | 'bizum'
      | 'blik'
      | 'boleto'
      | 'card'
      | 'cashapp'
      | 'check_scan'
      | 'crypto'
      | 'custom'
      | 'customer_balance'
      | 'eps'
      | 'fpx'
      | 'giropay'
      | 'grabpay'
      | 'id_bank_transfer'
      | 'ideal'
      | 'jp_credit_transfer'
      | 'kakao_pay'
      | 'klarna'
      | 'konbini'
      | 'kr_card'
      | 'link'
      | 'mb_way'
      | 'momo'
      | 'multibanco'
      | 'naver_pay'
      | 'nz_bank_account'
      | 'p24'
      | 'pay_by_bank'
      | 'payco'
      | 'paynow'
      | 'paypal'
      | 'paypay'
      | 'payto'
      | 'pix'
      | 'promptpay'
      | 'revolut_pay'
      | 'satispay'
      | 'sepa_credit_transfer'
      | 'sepa_debit'
      | 'sequra'
      | 'sofort'
      | 'stripe_balance'
      | 'swish'
      | 'toss_pay'
      | 'touch_n_go'
      | 'truemoney'
      | 'twint'
      | 'upi'
      | 'us_bank_account'
      | 'vipps'
      | 'wechat_pay'
      | OtherString;

    export namespace PaymentMethodOptions {
      export interface AcssDebit {
        /**
         * Additional fields for Mandate creation
         */
        mandate_options?: AcssDebit.MandateOptions;

        /**
         * Verification method for the intent
         */
        verification_method?: AcssDebit.VerificationMethod;
      }

      export interface BacsDebit {
        /**
         * Controls when Stripe will attempt to debit the funds from the customer's account. The date must be a string in YYYY-MM-DD format. The date must be in the future and between 3 and 15 calendar days from now.
         */
        target_date?: string;

        verification_method?: BacsDebit.VerificationMethod;
      }

      export interface Bancontact {
        /**
         * Preferred language of the Bancontact authorization page that the customer is redirected to.
         */
        preferred_language?: Bancontact.PreferredLanguage;
      }

      export interface Billie {
        /**
         * Registration details about the buyer's organization.
         */
        company_details?: Emptyable<Billie.CompanyDetails>;

        /**
         * An identifier or reference that this payment corresponds to.
         */
        reference?: string;
      }

      export interface Bizum {}

      export interface Blik {}

      export interface Card {
        /**
         * Installment configuration for payments attempted on this invoice.
         *
         * For more information, see the [installments integration guide](https://docs.stripe.com/payments/installments).
         */
        installments?: Card.Installments;

        /**
         * We strongly recommend that you rely on our SCA Engine to automatically prompt your customers for authentication based on risk level and [other requirements](https://docs.stripe.com/strong-customer-authentication). However, if you wish to request 3D Secure based on logic from your own fraud engine, provide this option. Read our guide on [manually requesting 3D Secure](https://docs.stripe.com/payments/3d-secure/authentication-flow#manual-three-ds) for more information on how this configuration interacts with Radar and our SCA Engine.
         */
        request_three_d_secure?: Card.RequestThreeDSecure;
      }

      export interface CheckScan {}

      export interface CustomerBalance {
        /**
         * Configuration for the bank transfer funding type, if the `funding_type` is set to `bank_transfer`.
         */
        bank_transfer?: CustomerBalance.BankTransfer;

        /**
         * The funding method type to be used when there are not enough funds in the customer balance. Permitted values include: `bank_transfer`.
         */
        funding_type?: string;
      }

      export interface IdBankTransfer {}

      export interface Konbini {}

      export interface Payto {
        /**
         * Additional fields for Mandate creation.
         */
        mandate_options?: Payto.MandateOptions;
      }

      export interface Pix {
        /**
         * Determines if the amount includes the IOF tax. Defaults to `never`.
         */
        amount_includes_iof?: Pix.AmountIncludesIof;

        /**
         * The number of seconds after PaymentIntent confirmation when the Pix expires (between 60 and 1209600, inclusive). If unspecified, defaults to 14400 seconds (4 hours).
         */
        expires_after_seconds?: number;
      }

      export interface SepaDebit {
        /**
         * Controls when Stripe will attempt to debit the funds from the customer's account. The date must be a string in YYYY-MM-DD format. The date must be in the future and between 3 and 15 calendar days from now.
         */
        target_date?: string;
      }

      export interface Upi {
        /**
         * Configuration options for setting up an eMandate
         */
        mandate_options?: Upi.MandateOptions;
      }

      export interface UsBankAccount {
        /**
         * Additional fields for Financial Connections Session creation
         */
        financial_connections?: UsBankAccount.FinancialConnections;

        /**
         * Verification method for the intent
         */
        verification_method?: UsBankAccount.VerificationMethod;
      }

      export interface WechatPay {
        /**
         * The app ID registered with WeChat Pay. Only required when client is `ios` or `android`.
         */
        app_id?: string;

        /**
         * The client type that the end customer will pay from.
         */
        client?: WechatPay.Client;
      }

      export namespace AcssDebit {
        export interface MandateOptions {
          /**
           * Transaction type of the mandate.
           */
          transaction_type?: MandateOptions.TransactionType;
        }

        export type VerificationMethod =
          | 'automatic'
          | 'instant'
          | 'microdeposits'
          | OtherString;

        export namespace MandateOptions {
          export type TransactionType = 'business' | 'personal' | OtherString;
        }
      }

      export namespace BacsDebit {
        export type VerificationMethod =
          | 'automatic'
          | 'instant'
          | 'payer_name_verification'
          | OtherString;
      }

      export namespace Bancontact {
        export type PreferredLanguage = 'de' | 'en' | 'fr' | 'nl' | OtherString;
      }

      export namespace Billie {
        export interface CompanyDetails {
          /**
           * The address the company or entity is registered with.
           */
          registered_address?: Emptyable<AddressParam>;

          /**
           * Company or entity name.
           */
          registered_name?: string;

          /**
           * The official registration number for the given registration type.
           */
          registration_number?: string;

          /**
           * Type of registration the company or entity holds in their registered country.
           */
          registration_type?: Emptyable<CompanyDetails.RegistrationType>;

          /**
           * VAT ID number.
           */
          vat?: string;
        }

        export namespace CompanyDetails {
          export type RegistrationType =
            | 'ch_ein'
            | 'de_hrb'
            | 'dk_cvr'
            | 'es_cif'
            | 'fi_tunnus'
            | 'fr_siren'
            | 'fr_siret'
            | 'it_rea'
            | 'nl_kvk'
            | 'no_org_number'
            | 'no_pno'
            | 'se_org_number'
            | 'se_pno'
            | 'uk_crn'
            | OtherString;
        }
      }

      export namespace Card {
        export interface Installments {
          /**
           * Setting to true enables installments for this invoice.
           * Setting to false will prevent any selected plan from applying to a payment.
           */
          enabled?: boolean;

          /**
           * The selected installment plan to use for this invoice.
           */
          plan?: Emptyable<Installments.Plan>;
        }

        export type RequestThreeDSecure =
          | 'any'
          | 'automatic'
          | 'challenge'
          | OtherString;

        export namespace Installments {
          export interface Plan {
            /**
             * For `fixed_count` installment plans, this is required. It represents the number of installment payments your customer will make to their credit card.
             */
            count?: number;

            /**
             * For `fixed_count` installment plans, this is required. It represents the interval between installment payments your customer will make to their credit card.
             * One of `month`.
             */
            interval?: 'month';

            /**
             * Type of installment plan, one of `fixed_count`, `bonus`, or `revolving`.
             */
            type: Plan.Type;
          }

          export namespace Plan {
            export type Type =
              | 'bonus'
              | 'fixed_count'
              | 'revolving'
              | OtherString;
          }
        }
      }

      export namespace CustomerBalance {
        export interface BankTransfer {
          /**
           * Configuration for eu_bank_transfer funding type.
           */
          eu_bank_transfer?: BankTransfer.EuBankTransfer;

          /**
           * The bank transfer type that can be used for funding. Permitted values include: `eu_bank_transfer`, `gb_bank_transfer`, `jp_bank_transfer`, `mx_bank_transfer`, or `us_bank_transfer`.
           */
          type?: string;
        }

        export namespace BankTransfer {
          export interface EuBankTransfer {
            /**
             * The desired country code of the bank account information. Permitted values include: `DE`, `FR`, `IE`, or `NL`.
             */
            country: string;
          }
        }
      }

      export namespace Payto {
        export interface MandateOptions {
          /**
           * The maximum amount that can be collected in a single invoice. If you don't specify a maximum, then there is no limit.
           */
          amount?: number;

          /**
           * The purpose for which payments are made. Has a default value based on your merchant category code.
           */
          purpose?: MandateOptions.Purpose;
        }

        export namespace MandateOptions {
          export type Purpose =
            | 'dependant_support'
            | 'government'
            | 'loan'
            | 'mortgage'
            | 'other'
            | 'pension'
            | 'personal'
            | 'retail'
            | 'salary'
            | 'tax'
            | 'utility'
            | OtherString;
        }
      }

      export namespace Pix {
        export type AmountIncludesIof = 'always' | 'never' | OtherString;
      }

      export namespace Upi {
        export interface MandateOptions {
          /**
           * Amount to be charged for future payments.
           */
          amount?: number;

          /**
           * One of `fixed` or `maximum`. If `fixed`, the `amount` param refers to the exact amount to be charged in future payments. If `maximum`, the amount charged can be up to the value passed for the `amount` param.
           */
          amount_type?: MandateOptions.AmountType;

          /**
           * A description of the mandate or subscription that is meant to be displayed to the customer.
           */
          description?: string;

          /**
           * End date of the mandate or subscription.
           */
          end_date?: number;
        }

        export namespace MandateOptions {
          export type AmountType = 'fixed' | 'maximum' | OtherString;
        }
      }

      export namespace UsBankAccount {
        export interface FinancialConnections {
          /**
           * Provide filters for the linked accounts that the customer can select for the payment method.
           */
          filters?: FinancialConnections.Filters;

          /**
           * The list of permissions to request. If this parameter is passed, the `payment_method` permission must be included. Valid permissions include: `balances`, `ownership`, `payment_method`, and `transactions`.
           */
          permissions?: Array<FinancialConnections.Permission>;

          /**
           * List of data features that you would like to retrieve upon account creation.
           */
          prefetch?: Array<FinancialConnections.Prefetch>;
        }

        export type VerificationMethod =
          | 'automatic'
          | 'instant'
          | 'microdeposits'
          | OtherString;

        export namespace FinancialConnections {
          export interface Filters {
            /**
             * The account subcategories to use to filter for selectable accounts. Valid subcategories are `checking` and `savings`.
             */
            account_subcategories?: Array<Filters.AccountSubcategory>;

            /**
             * ID of the institution to use to filter for selectable accounts.
             */
            institution?: string;
          }

          export type Permission =
            | 'balances'
            | 'ownership'
            | 'payment_method'
            | 'transactions'
            | OtherString;

          export type Prefetch =
            | 'balances'
            | 'inferred_balances'
            | 'ownership'
            | 'transactions'
            | OtherString;

          export namespace Filters {
            export type AccountSubcategory =
              | 'checking'
              | 'savings'
              | OtherString;
          }
        }
      }

      export namespace WechatPay {
        export type Client =
          | 'android'
          | 'ios'
          | 'mobile_web'
          | 'web'
          | OtherString;
      }
    }
  }

  export namespace Rendering {
    export type AmountTaxDisplay =
      | 'exclude_tax'
      | 'include_inclusive_tax'
      | OtherString;

    export interface Pdf {
      /**
       * Page size for invoice PDF. Can be set to `a4`, `letter`, or `auto`.
       *  If set to `auto`, invoice PDF page size defaults to `a4` for customers with
       *  Japanese locale and `letter` for customers with other locales.
       */
      page_size?: Pdf.PageSize;
    }

    export namespace Pdf {
      export type PageSize = 'a4' | 'auto' | 'letter' | OtherString;
    }
  }

  export namespace ShippingCost {
    export interface ShippingRateData {
      /**
       * The estimated range for how long shipping will take, meant to be displayable to the customer. This will appear on CheckoutSessions.
       */
      delivery_estimate?: ShippingRateData.DeliveryEstimate;

      /**
       * The name of the shipping rate, meant to be displayable to the customer. This will appear on CheckoutSessions.
       */
      display_name: string;

      /**
       * Describes a fixed amount to charge for shipping. Must be present if type is `fixed_amount`.
       */
      fixed_amount?: ShippingRateData.FixedAmount;

      /**
       * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
       */
      metadata?: MetadataParam;

      /**
       * Specifies whether the rate is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`.
       */
      tax_behavior?: ShippingRateData.TaxBehavior;

      /**
       * A [tax code](https://docs.stripe.com/tax/tax-categories) ID. The Shipping tax code is `txcd_92010001`.
       */
      tax_code?: string;

      /**
       * The type of calculation to use on the shipping rate.
       */
      type?: 'fixed_amount';
    }

    export namespace ShippingRateData {
      export interface DeliveryEstimate {
        /**
         * The upper bound of the estimated range. If empty, represents no upper bound i.e., infinite.
         */
        maximum?: DeliveryEstimate.Maximum;

        /**
         * The lower bound of the estimated range. If empty, represents no lower bound.
         */
        minimum?: DeliveryEstimate.Minimum;
      }

      export interface FixedAmount {
        /**
         * A non-negative integer in cents representing how much to charge.
         */
        amount: number;

        /**
         * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
         */
        currency: string;

        /**
         * Shipping rates defined in each available currency option. Each key must be a three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html) and a [supported currency](https://stripe.com/docs/currencies).
         */
        currency_options?: {
          [key: string]: FixedAmount.CurrencyOptions;
        };
      }

      export type TaxBehavior =
        | 'exclusive'
        | 'inclusive'
        | 'unspecified'
        | OtherString;

      export namespace DeliveryEstimate {
        export interface Maximum {
          /**
           * A unit of time.
           */
          unit: Maximum.Unit;

          /**
           * Must be greater than 0.
           */
          value: number;
        }

        export interface Minimum {
          /**
           * A unit of time.
           */
          unit: Minimum.Unit;

          /**
           * Must be greater than 0.
           */
          value: number;
        }

        export namespace Maximum {
          export type Unit =
            | 'business_day'
            | 'day'
            | 'hour'
            | 'month'
            | 'week'
            | OtherString;
        }

        export namespace Minimum {
          export type Unit =
            | 'business_day'
            | 'day'
            | 'hour'
            | 'month'
            | 'week'
            | OtherString;
        }
      }

      export namespace FixedAmount {
        export interface CurrencyOptions {
          /**
           * A non-negative integer in cents representing how much to charge.
           */
          amount: number;

          /**
           * Specifies whether the rate is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`.
           */
          tax_behavior?: CurrencyOptions.TaxBehavior;
        }

        export namespace CurrencyOptions {
          export type TaxBehavior =
            | 'exclusive'
            | 'inclusive'
            | 'unspecified'
            | OtherString;
        }
      }
    }
  }
}
export interface InvoiceListParams extends PaginationParams {
  /**
   * Only return invoices for the billing group specified by this billing group ID.
   */
  billing_group?: string;

  /**
   * The collection method of the invoice to retrieve. Either `charge_automatically` or `send_invoice`.
   */
  collection_method?: InvoiceListParams.CollectionMethod;

  /**
   * Only return invoices for the contract specified by this contract ID.
   */
  contract?: string;

  /**
   * Only return invoices that were created during the given date interval.
   */
  created?: RangeQueryParam | number;

  /**
   * Only return invoices for the customer specified by this customer ID.
   */
  customer?: string;

  /**
   * Only return invoices for the account representing the customer specified by this account ID.
   */
  customer_account?: string;

  due_date?: RangeQueryParam | number;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * The status of the invoice, one of `draft`, `open`, `paid`, `uncollectible`, or `void`. [Learn more](https://docs.stripe.com/billing/invoices/workflow#workflow-overview)
   */
  status?: InvoiceListParams.Status;

  /**
   * Only return invoices for the subscription specified by this subscription ID.
   */
  subscription?: string;
}
export namespace InvoiceListParams {
  export type CollectionMethod =
    | 'charge_automatically'
    | 'send_invoice'
    | OtherString;

  export type Status =
    | 'draft'
    | 'open'
    | 'paid'
    | 'uncollectible'
    | 'void'
    | OtherString;
}
export interface InvoiceDeleteParams {}
export interface InvoiceAddLinesParams {
  /**
   * The line items to add.
   */
  lines: Array<InvoiceAddLinesParams.Line>;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  invoice_metadata?: Emptyable<{
    [key: string]: string;
  }>;
}
export namespace InvoiceAddLinesParams {
  export interface Line {
    /**
     * The integer amount in cents (or local equivalent) of the charge to be applied to the upcoming invoice. If you want to apply a credit to the customer's account, pass a negative amount.
     */
    amount?: number;

    /**
     * An arbitrary string which you can attach to the invoice item. The description is displayed in the invoice for easy tracking.
     */
    description?: string;

    /**
     * Controls whether discounts apply to this line item. Defaults to false for prorations or negative line items, and true for all other line items. Cannot be set to true for prorations.
     */
    discountable?: boolean;

    /**
     * The coupons, promotion codes & existing discounts which apply to the line item. Item discounts are applied before invoice discounts. Pass an empty string to remove previously-defined discounts.
     */
    discounts?: Emptyable<Array<Line.Discount>>;

    /**
     * ID of an unassigned invoice item to assign to this invoice. If not provided, a new item will be created.
     */
    invoice_item?: string;

    /**
     * The IDs of the margins to apply to the line item. When set, the `default_margins` on the invoice do not apply to this line item.
     */
    margins?: Emptyable<Array<string>>;

    /**
     * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
     */
    metadata?: Emptyable<MetadataParam>;

    /**
     * The period associated with this invoice item. When set to different values, the period will be rendered on the invoice. If you have [Stripe Revenue Recognition](https://docs.stripe.com/revenue-recognition) enabled, the period will be used to recognize and defer revenue. See the [Revenue Recognition documentation](https://docs.stripe.com/revenue-recognition/methodology/subscriptions-and-invoicing) for details.
     */
    period?: Line.Period;

    /**
     * Data used to generate a new [Price](https://docs.stripe.com/api/prices) object inline.
     */
    price_data?: Line.PriceData;

    /**
     * The pricing information for the invoice item.
     */
    pricing?: Line.Pricing;

    /**
     * Non-negative integer. The quantity of units for the line item. Use `quantity_decimal` instead to provide decimal precision. This field will be deprecated in favor of `quantity_decimal` in a future version.
     */
    quantity?: number;

    /**
     * Non-negative decimal with at most 12 decimal places. The quantity of units for the line item.
     */
    quantity_decimal?: Decimal;

    /**
     * A list of up to 20 tax amounts for this line item. This can be useful if you calculate taxes on your own or use a third-party to calculate them. You cannot set tax amounts if any line item has [tax_rates](https://docs.stripe.com/api/invoices/line_item#invoice_line_item_object-tax_rates) or if the invoice has [default_tax_rates](https://docs.stripe.com/api/invoices/object#invoice_object-default_tax_rates) or uses [automatic tax](https://docs.stripe.com/tax/invoicing). Pass an empty string to remove previously defined tax amounts.
     */
    tax_amounts?: Emptyable<Array<Line.TaxAmount>>;

    /**
     * The tax rates which apply to the line item. When set, the `default_tax_rates` on the invoice do not apply to this line item. Pass an empty string to remove previously-defined tax rates.
     */
    tax_rates?: Emptyable<Array<string>>;
  }

  export namespace Line {
    export interface Discount {
      /**
       * ID of the coupon to create a new discount for.
       */
      coupon?: string;

      /**
       * ID of an existing discount on the object (or one of its ancestors) to reuse.
       */
      discount?: string;

      /**
       * Details to determine how long the discount should be applied for.
       */
      discount_end?: Discount.DiscountEnd;

      /**
       * ID of the promotion code to create a new discount for.
       */
      promotion_code?: string;
    }

    export interface Period {
      /**
       * The end of the period, which must be greater than or equal to the start. This value is inclusive.
       */
      end: number;

      /**
       * The start of the period. This value is inclusive.
       */
      start: number;
    }

    export interface PriceData {
      /**
       * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
       */
      currency: string;

      /**
       * The ID of the [Product](https://docs.stripe.com/api/products) that this [Price](https://docs.stripe.com/api/prices) will belong to. One of `product` or `product_data` is required.
       */
      product?: string;

      /**
       * Data used to generate a new [Product](https://docs.stripe.com/api/products) object inline. One of `product` or `product_data` is required.
       */
      product_data?: PriceData.ProductData;

      /**
       * Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-categories-tax-behavior#setting-a-default-tax-behavior-(recommended)) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.
       */
      tax_behavior?: PriceData.TaxBehavior;

      /**
       * A non-negative integer in cents (or local equivalent) representing how much to charge. One of `unit_amount` or `unit_amount_decimal` is required.
       */
      unit_amount?: number;

      /**
       * Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.
       */
      unit_amount_decimal?: Decimal;
    }

    export interface Pricing {
      /**
       * The ID of the price object.
       */
      price?: string;
    }

    export interface TaxAmount {
      /**
       * The amount, in cents (or local equivalent), of the tax.
       */
      amount: number;

      /**
       * Data to find or create a TaxRate object.
       *
       * Stripe automatically creates or reuses a TaxRate object for each tax amount. If the `tax_rate_data` exactly matches a previous value, Stripe will reuse the TaxRate object. TaxRate objects created automatically by Stripe are immediately archived, do not appear in the line item's `tax_rates`, and cannot be directly added to invoices, payments, or line items.
       */
      tax_rate_data: TaxAmount.TaxRateData;

      /**
       * The reasoning behind this tax, for example, if the product is tax exempt.
       */
      taxability_reason?: TaxAmount.TaxabilityReason;

      /**
       * The amount on which tax is calculated, in cents (or local equivalent).
       */
      taxable_amount: number;
    }

    export namespace Discount {
      export interface DiscountEnd {
        /**
         * Time span for the redeemed discount.
         */
        duration?: DiscountEnd.Duration;

        /**
         * A precise Unix timestamp for the discount to end. Must be in the future.
         */
        timestamp?: number;

        /**
         * The type of calculation made to determine when the discount ends.
         */
        type: DiscountEnd.Type;
      }

      export namespace DiscountEnd {
        export interface Duration {
          /**
           * Specifies a type of interval unit. Either `day`, `week`, `month` or `year`.
           */
          interval: Duration.Interval;

          /**
           * The number of intervals, as an whole number greater than 0. Stripe multiplies this by the interval type to get the overall duration.
           */
          interval_count: number;
        }

        export type Type = 'duration' | 'timestamp' | OtherString;

        export namespace Duration {
          export type Interval =
            | 'day'
            | 'month'
            | 'week'
            | 'year'
            | OtherString;
        }
      }
    }

    export namespace PriceData {
      export interface ProductData {
        /**
         * The product's description, meant to be displayable to the customer. Use this field to optionally store a long form explanation of the product being sold for your own rendering purposes.
         */
        description?: string;

        /**
         * A list of up to 8 URLs of images for this product, meant to be displayable to the customer.
         */
        images?: Array<string>;

        /**
         * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
         */
        metadata?: MetadataParam;

        /**
         * The product's name, meant to be displayable to the customer.
         */
        name: string;

        /**
         * A [tax code](https://docs.stripe.com/tax/tax-categories) ID.
         */
        tax_code?: string;

        /**
         * Tax details for this product, including the [tax code](https://docs.stripe.com/tax/tax-codes) and an optional performance location.
         */
        tax_details?: ProductData.TaxDetails;

        /**
         * A label that represents units of this product. When set, this will be included in customers' receipts, invoices, Checkout, and the customer portal.
         */
        unit_label?: string;
      }

      export type TaxBehavior =
        | 'exclusive'
        | 'inclusive'
        | 'unspecified'
        | OtherString;

      export namespace ProductData {
        export interface TaxDetails {
          /**
           * A tax location ID. Depending on the [tax code](https://docs.stripe.com/tax/tax-for-tickets/reference/tax-location-performance), this is required, optional, or not supported.
           */
          performance_location?: string;

          /**
           * A [tax code](https://docs.stripe.com/tax/tax-categories) ID.
           */
          tax_code?: Emptyable<string>;
        }
      }
    }

    export namespace TaxAmount {
      export interface TaxRateData {
        /**
         * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
         */
        country?: string;

        /**
         * An arbitrary string attached to the tax rate for your internal use only. It will not be visible to your customers.
         */
        description?: string;

        /**
         * The display name of the tax rate, which will be shown to users.
         */
        display_name: string;

        /**
         * This specifies if the tax rate is inclusive or exclusive.
         */
        inclusive: boolean;

        /**
         * The jurisdiction for the tax rate. You can use this label field for tax reporting purposes. It also appears on your customer's invoice.
         */
        jurisdiction?: string;

        /**
         * The level of the jurisdiction that imposes this tax rate.
         */
        jurisdiction_level?: TaxRateData.JurisdictionLevel;

        /**
         * The statutory tax rate percent. This field accepts decimal values between 0 and 100 inclusive with at most 4 decimal places. To accommodate fixed-amount taxes, set the percentage to zero. Stripe will not display zero percentages on the invoice unless the `amount` of the tax is also zero.
         */
        percentage: number;

        /**
         * [ISO 3166-2 subdivision code](https://en.wikipedia.org/wiki/ISO_3166-2:US), without country prefix. For example, "NY" for New York, United States.
         */
        state?: string;

        /**
         * The high-level tax type, such as `vat` or `sales_tax`.
         */
        tax_type?: TaxRateData.TaxType;
      }

      export type TaxabilityReason =
        | 'customer_exempt'
        | 'not_collecting'
        | 'not_subject_to_tax'
        | 'not_supported'
        | 'portion_product_exempt'
        | 'portion_reduced_rated'
        | 'portion_standard_rated'
        | 'product_exempt'
        | 'product_exempt_holiday'
        | 'proportionally_rated'
        | 'reduced_rated'
        | 'reverse_charge'
        | 'standard_rated'
        | 'taxable_basis_reduced'
        | 'zero_rated'
        | OtherString;

      export namespace TaxRateData {
        export type JurisdictionLevel =
          | 'city'
          | 'country'
          | 'county'
          | 'district'
          | 'multiple'
          | 'state'
          | OtherString;

        export type TaxType =
          | 'admissions_tax'
          | 'amusement_tax'
          | 'attendance_tax'
          | 'communications_tax'
          | 'digital_excise_tax'
          | 'entertainment_tax'
          | 'get_fund'
          | 'gross_receipts_tax'
          | 'gst'
          | 'hospitality_tax'
          | 'hst'
          | 'igst'
          | 'jct'
          | 'lease_tax'
          | 'luxury_tax'
          | 'mass_transit_parking_tax'
          | 'nhil'
          | 'parking_tax'
          | 'pst'
          | 'qst'
          | 'resort_tax'
          | 'retail_delivery_fee'
          | 'rst'
          | 'sales_tax'
          | 'service_tax'
          | 'tourism_tax'
          | 'utility_users_tax'
          | 'vat'
          | OtherString;
      }
    }
  }
}
export interface InvoiceAttachPaymentParams {
  /**
   * The portion of the `amount` on the PaymentIntent or out of band payment to apply to this invoice. It defaults to the entire amount.
   */
  amount_requested?: number;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * The ID of the PaymentIntent to attach to the invoice.
   */
  payment_intent?: string;

  /**
   * The ID of the PaymentRecord to attach to the invoice.
   */
  payment_record?: string;

  /**
   * The PaymentRecord data for attaching an out of band payment to the invoice.
   */
  payment_record_data?: InvoiceAttachPaymentParams.PaymentRecordData;
}
export namespace InvoiceAttachPaymentParams {
  export interface PaymentRecordData {
    /**
     * The amount that was paid out of band.
     */
    amount: number;

    /**
     * The currency that was paid out of band.
     */
    currency: string;

    /**
     * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
     */
    metadata?: Emptyable<MetadataParam>;

    /**
     * The type of money movement for this out of band payment record.
     */
    money_movement_type: string;

    /**
     * The timestamp when this out of band payment was paid.
     */
    paid_at?: number;

    /**
     * The reference for this out of band payment record.
     */
    payment_reference?: string;
  }
}
export interface InvoiceCreatePreviewParams {
  /**
   * Settings for automatic tax lookup for this invoice preview.
   */
  automatic_tax?: InvoiceCreatePreviewParams.AutomaticTax;

  /**
   * The identifier of the billing group for which you'd like to retrieve the upcoming invoice. Cannot be provided when `subscription`, `schedule`, `subscription_details` or `schedule_details` are provided.
   */
  billing_group?: string;

  /**
   * The currency to preview this invoice in. Defaults to that of `customer` if not specified.
   */
  currency?: string;

  /**
   * The identifier of the customer whose upcoming invoice you're retrieving. If `automatic_tax` is enabled then one of `customer`, `customer_details`, `subscription`, or `schedule` must be set.
   */
  customer?: string;

  /**
   * The identifier of the account representing the customer whose upcoming invoice you're retrieving. If `automatic_tax` is enabled then one of `customer`, `customer_account`, `customer_details`, `subscription`, or `schedule` must be set.
   */
  customer_account?: string;

  /**
   * Details about the customer you want to invoice or overrides for an existing customer. If `automatic_tax` is enabled then one of `customer`, `customer_details`, `subscription`, or `schedule` must be set.
   */
  customer_details?: InvoiceCreatePreviewParams.CustomerDetails;

  /**
   * The coupons to redeem into discounts for the invoice preview. If not specified, inherits the discount from the subscription or customer. This works for both coupons directly applied to an invoice and coupons applied to a subscription. Pass an empty string to avoid inheriting any discounts.
   */
  discounts?: Emptyable<Array<InvoiceCreatePreviewParams.Discount>>;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * List of invoice items to add or update in the upcoming invoice preview (up to 250).
   */
  invoice_items?: Array<InvoiceCreatePreviewParams.InvoiceItem>;

  /**
   * The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.
   */
  issuer?: InvoiceCreatePreviewParams.Issuer;

  /**
   * The account (if any) for which the funds of the invoice payment are intended. If set, the invoice will be presented with the branding and support information of the specified account. See the [Invoices with Connect](https://docs.stripe.com/billing/invoices/connect) documentation for details.
   */
  on_behalf_of?: Emptyable<string>;

  /**
   * Customizes the types of values to include when calculating the invoice. Defaults to `next` if unspecified.
   */
  preview_mode?: InvoiceCreatePreviewParams.PreviewMode;

  /**
   * A pricing token whose presentment currency and exchange rate are used to convert the amounts on the previewed invoice into the customer-facing presentment currency. When omitted, amounts are returned in the settlement currency.
   */
  pricing_token?: string;

  /**
   * The identifier of the schedule whose upcoming invoice you'd like to retrieve. Cannot be used with subscription or subscription fields.
   */
  schedule?: string;

  /**
   * The schedule creation or modification params to apply as a preview. Cannot be used with `subscription` or `subscription_` prefixed fields.
   */
  schedule_details?: InvoiceCreatePreviewParams.ScheduleDetails;

  /**
   * The identifier of the subscription for which you'd like to retrieve the upcoming invoice. If not provided, but a `subscription_details.items` is provided, you will preview creating a subscription with those items. If neither `subscription` nor `subscription_details.items` is provided, you will retrieve the next upcoming invoice from among the customer's subscriptions.
   */
  subscription?: string;

  /**
   * The subscription creation or modification params to apply as a preview. Cannot be used with `schedule` or `schedule_details` fields.
   */
  subscription_details?: InvoiceCreatePreviewParams.SubscriptionDetails;
}
export namespace InvoiceCreatePreviewParams {
  export interface AutomaticTax {
    /**
     * Whether Stripe automatically computes tax on this invoice. Note that incompatible invoice items (invoice items with manually specified [tax rates](https://docs.stripe.com/api/tax_rates), negative amounts, or `tax_behavior=unspecified`) cannot be added to automatic tax invoices.
     */
    enabled: boolean;

    /**
     * The account that's liable for tax. If set, the business address and tax registrations required to perform the tax calculation are loaded from this account. The tax transaction is returned in the report of the connected account.
     */
    liability?: AutomaticTax.Liability;
  }

  export interface CustomerDetails {
    /**
     * The customer's address. Learn about [country-specific requirements for calculating tax](https://docs.stripe.com/invoicing/taxes?dashboard-or-api=dashboard#set-up-customer).
     */
    address?: Emptyable<AddressParam>;

    /**
     * The customer's shipping information. Appears on invoices emailed to this customer.
     */
    shipping?: Emptyable<CustomerDetails.Shipping>;

    /**
     * Tax details about the customer.
     */
    tax?: CustomerDetails.Tax;

    /**
     * The customer's tax exemption. One of `none`, `exempt`, or `reverse`.
     */
    tax_exempt?: Emptyable<CustomerDetails.TaxExempt>;

    /**
     * The customer's tax IDs.
     */
    tax_ids?: Array<CustomerDetails.TaxId>;
  }

  export interface Discount {
    /**
     * ID of the coupon to create a new discount for.
     */
    coupon?: string;

    /**
     * ID of an existing discount on the object (or one of its ancestors) to reuse.
     */
    discount?: string;

    /**
     * Details to determine how long the discount should be applied for.
     */
    discount_end?: Discount.DiscountEnd;

    /**
     * ID of the promotion code to create a new discount for.
     */
    promotion_code?: string;

    /**
     * Settings for discount application including service period anchoring.
     */
    settings?: Discount.Settings;
  }

  export interface InvoiceItem {
    /**
     * The integer amount in cents (or local equivalent) of previewed invoice item.
     */
    amount?: number;

    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies). Only applicable to new invoice items.
     */
    currency?: string;

    /**
     * An arbitrary string which you can attach to the invoice item. The description is displayed in the invoice for easy tracking.
     */
    description?: string;

    /**
     * Explicitly controls whether discounts apply to this invoice item. Defaults to true, except for negative invoice items.
     */
    discountable?: boolean;

    /**
     * The coupons to redeem into discounts for the invoice item in the preview.
     */
    discounts?: Emptyable<Array<InvoiceItem.Discount>>;

    /**
     * The ID of the invoice item to update in preview. If not specified, a new invoice item will be added to the preview of the upcoming invoice.
     */
    invoiceitem?: string;

    /**
     * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
     */
    metadata?: Emptyable<MetadataParam>;

    /**
     * The period associated with this invoice item. When set to different values, the period will be rendered on the invoice. If you have [Stripe Revenue Recognition](https://docs.stripe.com/revenue-recognition) enabled, the period will be used to recognize and defer revenue. See the [Revenue Recognition documentation](https://docs.stripe.com/revenue-recognition/methodology/subscriptions-and-invoicing) for details.
     */
    period?: InvoiceItem.Period;

    /**
     * The ID of the price object.
     */
    price?: string;

    /**
     * Data used to generate a new [Price](https://docs.stripe.com/api/prices) object inline.
     */
    price_data?: InvoiceItem.PriceData;

    /**
     * Non-negative integer. The quantity of units for the invoice item. Use `quantity_decimal` instead to provide decimal precision. This field will be deprecated in favor of `quantity_decimal` in a future version.
     */
    quantity?: number;

    /**
     * Non-negative decimal with at most 12 decimal places. The quantity of units for the invoice item.
     */
    quantity_decimal?: Decimal;

    /**
     * Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-categories-tax-behavior#setting-a-default-tax-behavior-(recommended)) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.
     */
    tax_behavior?: InvoiceItem.TaxBehavior;

    /**
     * A [tax code](https://docs.stripe.com/tax/tax-categories) ID.
     */
    tax_code?: Emptyable<string>;

    /**
     * The tax rates that apply to the item. When set, any `default_tax_rates` do not apply to this item.
     */
    tax_rates?: Emptyable<Array<string>>;

    /**
     * The integer unit amount in cents (or local equivalent) of the charge to be applied to the upcoming invoice. This unit_amount will be multiplied by the quantity to get the full amount. If you want to apply a credit to the customer's account, pass a negative unit_amount.
     */
    unit_amount?: number;

    /**
     * Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.
     */
    unit_amount_decimal?: Decimal;
  }

  export interface Issuer {
    /**
     * The connected account being referenced when `type` is `account`.
     */
    account?: string;

    /**
     * Type of the account referenced in the request.
     */
    type: Issuer.Type;
  }

  export type PreviewMode = 'next' | 'recurring' | OtherString;

  export interface ScheduleDetails {
    /**
     * Changes to apply to the phases of the subscription schedule, in the order provided.
     */
    amendments?: Array<ScheduleDetails.Amendment>;

    /**
     * Configures when the subscription schedule generates prorations for phase transitions. Possible values are `prorate_on_next_phase` or `prorate_up_front` with the default being `prorate_on_next_phase`. `prorate_on_next_phase` will apply phase changes and generate prorations at transition time. `prorate_up_front` will bill for all phases within the current billing cycle up front.
     */
    billing_behavior?: ScheduleDetails.BillingBehavior;

    /**
     * Controls how prorations and invoices for subscriptions are calculated and orchestrated.
     */
    billing_mode?: ScheduleDetails.BillingMode;

    /**
     * Sets the billing schedules for the subscription schedule.
     */
    billing_schedules?: Emptyable<Array<ScheduleDetails.BillingSchedule>>;

    /**
     * Object representing the subscription schedule's default settings.
     */
    default_settings?: ScheduleDetails.DefaultSettings;

    /**
     * Behavior of the subscription schedule and underlying subscription when it ends. Possible values are `release` or `cancel` with the default being `release`. `release` will end the subscription schedule and keep the underlying subscription running. `cancel` will end the subscription schedule and cancel the underlying subscription.
     */
    end_behavior?: ScheduleDetails.EndBehavior;

    /**
     * The subscription's pause behavior and optional resume behavior. You can provide one entry. Include its `key` to update an existing pause schedule. Omit `pause_schedules` to leave the existing schedule unchanged, or pass an empty string (`""`) to clear it.
     */
    pause_schedules?: Emptyable<Array<ScheduleDetails.PauseSchedule>>;

    /**
     * List representing phases of the subscription schedule. Each phase can be customized to have different durations, plans, and coupons. If there are multiple phases, the `end_date` of one phase will always equal the `start_date` of the next phase.
     */
    phases?: Array<ScheduleDetails.Phase>;

    /**
     * Provide any time periods to bill in advance.
     */
    prebilling?: Emptyable<Array<ScheduleDetails.Prebilling>>;

    /**
     * In cases where the `schedule_details` params update the currently active phase, specifies if and how to prorate at the time of the request.
     */
    proration_behavior?: ScheduleDetails.ProrationBehavior;
  }

  export interface SubscriptionDetails {
    /**
     * For new subscriptions, a future timestamp to anchor the subscription's [billing cycle](https://docs.stripe.com/subscriptions/billing-cycle). This is used to determine the date of the first full invoice, and, for plans with `month` or `year` intervals, the day of the month for subsequent invoices. For existing subscriptions, the value can only be set to `now` or `unchanged`.
     */
    billing_cycle_anchor?: SubscriptionDetails.BillingCycleAnchor;

    /**
     * Controls how prorations and invoices for subscriptions are calculated and orchestrated.
     */
    billing_mode?: SubscriptionDetails.BillingMode;

    /**
     * Sets the billing schedules for the subscription.
     */
    billing_schedules?: Emptyable<Array<SubscriptionDetails.BillingSchedule>>;

    /**
     * A timestamp at which the subscription should cancel. If set to a date before the current period ends, this will cause a proration if prorations have been enabled using `proration_behavior`. If set during a future period, this will always cause a proration for that period.
     */
    cancel_at?: Emptyable<number | SubscriptionDetails.CancelAt>;

    /**
     * Indicate whether this subscription should cancel at the end of the current period (`current_period_end`). Defaults to `false`.
     */
    cancel_at_period_end?: boolean;

    /**
     * This simulates the subscription being canceled or expired immediately.
     */
    cancel_now?: boolean;

    /**
     * If provided, the invoice returned will preview updating or creating a subscription with these default tax rates. The default tax rates will apply to any line item that does not have `tax_rates` set.
     */
    default_tax_rates?: Emptyable<Array<string>>;

    /**
     * A list of up to 20 subscription items, each with an attached price.
     */
    items?: Array<SubscriptionDetails.Item>;

    /**
     * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
     */
    metadata?: Emptyable<MetadataParam>;

    /**
     * Previews the invoice that would be generated when pausing the subscription. Passing an empty hash won't preview pausing and instead returns the next invoice.
     *
     * To receive a preview invoice, set `invoicing_behavior` to `invoice`. A preview isn't available if the `bill_for` options produce no billable amounts.
     *
     * `pending_invoice_item` never has a preview available because pausing wouldn't generate an invoice, and paused subscriptions don't generate invoices either.
     */
    pause?: SubscriptionDetails.Pause;

    /**
     * The pre-billing to apply to the subscription as a preview.
     */
    prebilling?: SubscriptionDetails.Prebilling;

    /**
     * Determines how to handle [prorations](https://docs.stripe.com/billing/subscriptions/prorations) when the billing cycle changes (e.g., when switching plans, resetting `billing_cycle_anchor=now`, or starting a trial), or if an item's `quantity` changes. The default value is `create_prorations`.
     */
    proration_behavior?: SubscriptionDetails.ProrationBehavior;

    /**
     * If previewing an update to a subscription, and doing proration, `subscription_details.proration_date` forces the proration to be calculated as though the update was done at the specified time. The time given must be within the current subscription period and within the current phase of the schedule backing this subscription, if the schedule exists. If set, `subscription`, and one of `subscription_details.items`, or `subscription_details.trial_end` are required. Also, `subscription_details.proration_behavior` cannot be set to 'none'.
     */
    proration_date?: number;

    /**
     * For paused subscriptions, setting `subscription_details.resume_at` to `now` will preview the invoice that will be generated if the subscription is resumed.
     */
    resume_at?: 'now';

    /**
     * Date a subscription is intended to start (can be future or past).
     */
    start_date?: number;

    /**
     * If provided, the invoice returned will preview updating or creating a subscription with that trial end. If set, one of `subscription_details.items` or `subscription` is required.
     */
    trial_end?: 'now' | number;
  }

  export namespace AutomaticTax {
    export interface Liability {
      /**
       * The connected account being referenced when `type` is `account`.
       */
      account?: string;

      /**
       * Type of the account referenced in the request.
       */
      type: Liability.Type;
    }

    export namespace Liability {
      export type Type = 'account' | 'application' | 'self' | OtherString;
    }
  }

  export namespace CustomerDetails {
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
    }

    export type TaxExempt = 'exempt' | 'none' | 'reverse' | OtherString;

    export interface TaxId {
      /**
       * Type of the tax ID, one of `ad_nrt`, `ae_trn`, `al_tin`, `am_tin`, `ao_tin`, `ar_cuit`, `au_abn`, `au_acn`, `au_arn`, `au_wpn`, `aw_tin`, `az_tin`, `ba_tin`, `bb_tin`, `bd_bin`, `bf_ifu`, `bg_uic`, `bh_vat`, `bj_ifu`, `bo_tin`, `br_cnpj`, `br_cpf`, `bs_tin`, `bw_vat`, `by_tin`, `ca_bn`, `ca_gst_hst`, `ca_pst_bc`, `ca_pst_mb`, `ca_pst_sk`, `ca_qst`, `cd_nif`, `ch_uid`, `ch_vat`, `ci_vat`, `cl_tin`, `cm_niu`, `cn_tin`, `co_nit`, `cr_tin`, `cv_nif`, `cz_dic`, `de_stn`, `do_rcn`, `ec_ruc`, `eg_tin`, `es_cif`, `et_tin`, `eu_oss_vat`, `eu_vat`, `fo_vat`, `fr_siren`, `fr_siret`, `fr_spi`, `gb_vat`, `ge_vat`, `gh_tin`, `gi_tin`, `gn_nif`, `hk_br`, `hr_oib`, `hu_tin`, `ic_nif`, `id_npwp`, `il_vat`, `in_gst`, `is_kt`, `is_vat`, `it_cf`, `jp_cn`, `jp_rn`, `jp_trn`, `ke_pin`, `kg_tin`, `kh_tin`, `kr_brn`, `kz_bin`, `la_tin`, `li_uid`, `li_vat`, `lk_vat`, `ma_vat`, `md_cf`, `md_vat`, `me_pib`, `mk_vat`, `mr_nif`, `mu_vat`, `mx_rfc`, `my_frp`, `my_itn`, `my_sst`, `mz_nuit`, `ng_tin`, `no_vat`, `no_voec`, `np_pan`, `nz_bn`, `nz_gst`, `om_vat`, `pe_ruc`, `ph_tin`, `pl_nip`, `pt_nif`, `py_ruc`, `ro_tin`, `rs_pib`, `ru_inn`, `ru_kpp`, `sa_vat`, `sg_gst`, `sg_uen`, `si_tin`, `sm_coe`, `sn_ninea`, `sr_fin`, `sv_nit`, `th_vat`, `tj_tin`, `tr_tin`, `tt_bir`, `tt_vat`, `tw_vat`, `tz_vat`, `ua_vat`, `ug_tin`, `us_ein`, `uy_ruc`, `uz_tin`, `uz_vat`, `ve_rif`, `vn_tin`, `za_vat`, `zm_tin`, or `zw_tin`
       */
      type: TaxId.Type;

      /**
       * Value of the tax ID.
       */
      value: string;
    }

    export namespace TaxId {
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

  export namespace Discount {
    export interface DiscountEnd {
      /**
       * Time span for the redeemed discount.
       */
      duration?: DiscountEnd.Duration;

      /**
       * A precise Unix timestamp for the discount to end. Must be in the future.
       */
      timestamp?: number;

      /**
       * The type of calculation made to determine when the discount ends.
       */
      type: DiscountEnd.Type;
    }

    export interface Settings {
      /**
       * Configures service period cycle anchoring.
       */
      service_period_anchor_config?: Settings.ServicePeriodAnchorConfig;

      /**
       * The start date of the discount's service period when applying a coupon or promotion code with a service period duration. Defaults to `now` if omitted.
       */
      start_date?: Settings.StartDate;
    }

    export namespace DiscountEnd {
      export interface Duration {
        /**
         * Specifies a type of interval unit. Either `day`, `week`, `month` or `year`.
         */
        interval: Duration.Interval;

        /**
         * The number of intervals, as an whole number greater than 0. Stripe multiplies this by the interval type to get the overall duration.
         */
        interval_count: number;
      }

      export type Type = 'duration' | 'timestamp' | OtherString;

      export namespace Duration {
        export type Interval = 'day' | 'month' | 'week' | 'year' | OtherString;
      }
    }

    export namespace Settings {
      export interface ServicePeriodAnchorConfig {
        /**
         * Anchor the service period to a custom date. Type must be `custom` to specify.
         */
        custom?: ServicePeriodAnchorConfig.Custom;

        /**
         * The type of service period anchor config. Defaults to `subscription_service_cycle_anchor` if omitted.
         */
        type?: ServicePeriodAnchorConfig.Type;
      }

      export type StartDate =
        | 'current_period_end'
        | 'current_period_start'
        | 'now'
        | OtherString;

      export namespace ServicePeriodAnchorConfig {
        export interface Custom {
          /**
           * The day of the month the anchor should be. Ranges from 1 to 31.
           */
          day_of_month: number;

          /**
           * The hour of the day the anchor should be. Ranges from 0 to 23.
           */
          hour?: number;

          /**
           * The minute of the hour the anchor should be. Ranges from 0 to 59.
           */
          minute?: number;

          /**
           * The month to start full cycle periods. Ranges from 1 to 12.
           */
          month?: number;

          /**
           * The second of the minute the anchor should be. Ranges from 0 to 59.
           */
          second?: number;
        }

        export type Type =
          | 'custom'
          | 'subscription_service_cycle_anchor'
          | OtherString;
      }
    }
  }

  export namespace InvoiceItem {
    export interface Discount {
      /**
       * ID of the coupon to create a new discount for.
       */
      coupon?: string;

      /**
       * ID of an existing discount on the object (or one of its ancestors) to reuse.
       */
      discount?: string;

      /**
       * Details to determine how long the discount should be applied for.
       */
      discount_end?: Discount.DiscountEnd;

      /**
       * ID of the promotion code to create a new discount for.
       */
      promotion_code?: string;
    }

    export interface Period {
      /**
       * The end of the period, which must be greater than or equal to the start. This value is inclusive.
       */
      end: number;

      /**
       * The start of the period. This value is inclusive.
       */
      start: number;
    }

    export interface PriceData {
      /**
       * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
       */
      currency: string;

      /**
       * The ID of the [Product](https://docs.stripe.com/api/products) that this [Price](https://docs.stripe.com/api/prices) will belong to.
       */
      product: string;

      /**
       * Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-categories-tax-behavior#setting-a-default-tax-behavior-(recommended)) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.
       */
      tax_behavior?: PriceData.TaxBehavior;

      /**
       * A positive integer in cents (or local equivalent) (or 0 for a free price) representing how much to charge.
       */
      unit_amount?: number;

      /**
       * Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.
       */
      unit_amount_decimal?: Decimal;
    }

    export type TaxBehavior =
      | 'exclusive'
      | 'inclusive'
      | 'unspecified'
      | OtherString;

    export namespace Discount {
      export interface DiscountEnd {
        /**
         * Time span for the redeemed discount.
         */
        duration?: DiscountEnd.Duration;

        /**
         * A precise Unix timestamp for the discount to end. Must be in the future.
         */
        timestamp?: number;

        /**
         * The type of calculation made to determine when the discount ends.
         */
        type: DiscountEnd.Type;
      }

      export namespace DiscountEnd {
        export interface Duration {
          /**
           * Specifies a type of interval unit. Either `day`, `week`, `month` or `year`.
           */
          interval: Duration.Interval;

          /**
           * The number of intervals, as an whole number greater than 0. Stripe multiplies this by the interval type to get the overall duration.
           */
          interval_count: number;
        }

        export type Type = 'duration' | 'timestamp' | OtherString;

        export namespace Duration {
          export type Interval =
            | 'day'
            | 'month'
            | 'week'
            | 'year'
            | OtherString;
        }
      }
    }

    export namespace PriceData {
      export type TaxBehavior =
        | 'exclusive'
        | 'inclusive'
        | 'unspecified'
        | OtherString;
    }
  }

  export namespace Issuer {
    export type Type = 'account' | 'application' | 'self' | OtherString;
  }

  export namespace ScheduleDetails {
    export interface Amendment {
      /**
       * Details to identify the end of the time range modified by the proposed change. If not supplied, the amendment is considered a point-in-time operation that only affects the exact timestamp at `amendment_start`, and a restricted set of attributes is supported on the amendment.
       */
      amendment_end?: Amendment.AmendmentEnd;

      /**
       * Details to identify the earliest timestamp where the proposed change should take effect.
       */
      amendment_start: Amendment.AmendmentStart;

      /**
       * For point-in-time amendments (having no `amendment_end`), this attribute lets you set or remove whether the subscription's billing cycle anchor is reset at the `amendment_start` timestamp. For time-span based amendments (having both `amendment_start` and `amendment_end`), the only value valid is `automatic`, which removes any previously configured billing cycle anchor resets scheduled to occur during the window of time spanned by the amendment.
       */
      billing_cycle_anchor?: Amendment.BillingCycleAnchor;

      /**
       * Actions to apply to the billing schedules.
       */
      billing_schedules_actions?: Array<Amendment.BillingSchedulesAction>;

      /**
       * Changes to the coupons being redeemed or discounts being applied during the amendment time span.
       */
      discount_actions?: Array<Amendment.DiscountAction>;

      /**
       * Configures how the subscription schedule handles billing for phase transitions.
       */
      effective_at?: Amendment.EffectiveAt;

      /**
       * Changes to the subscription items during the amendment time span.
       */
      item_actions?: Array<Amendment.ItemAction>;

      /**
       * Instructions for how to modify phase metadata
       */
      metadata_actions?: Array<Amendment.MetadataAction>;

      /**
       * Changes to how Stripe handles prorations during the amendment time span. Affects if and how prorations are created when a future phase starts. In cases where the amendment changes the currently active phase, it is used to determine whether or how to prorate now, at the time of the request. Also supported as a point-in-time operation when `amendment_end` is `null`.
       */
      proration_behavior?: Amendment.ProrationBehavior;

      /**
       * Defines how to pause collection for the underlying subscription throughout the duration of the amendment.
       */
      set_pause_collection?: Amendment.SetPauseCollection;

      /**
       * Ends the subscription schedule early as dictated by either the accompanying amendment's start or end.
       */
      set_schedule_end?: Amendment.SetScheduleEnd;

      /**
       * Settings related to subscription trials.
       */
      trial_settings?: Amendment.TrialSettings;
    }

    export type BillingBehavior =
      | 'prorate_on_next_phase'
      | 'prorate_up_front'
      | OtherString;

    export interface BillingMode {
      /**
       * Configure behavior for flexible billing mode.
       */
      flexible?: BillingMode.Flexible;

      /**
       * Controls the calculation and orchestration of prorations and invoices for subscriptions. If no value is passed, the default is `flexible`.
       */
      type: BillingMode.Type;
    }

    export interface BillingSchedule {
      /**
       * Configure billing schedule differently for individual subscription items.
       */
      applies_to?: Array<BillingSchedule.AppliesTo>;

      /**
       * The end date for the billing schedule. You must not set this earlier than current period end for every applicable subscription item.
       */
      bill_until?: BillingSchedule.BillUntil;

      /**
       * Specify a key for the billing schedule. Must be unique to this field, alphanumeric, and up to 200 characters. If not provided, a unique key will be generated.
       */
      key?: string;
    }

    export interface DefaultSettings {
      /**
       * Configures how the subscription schedule handles billing for phase transitions.
       */
      phase_effective_at?: DefaultSettings.PhaseEffectiveAt;
    }

    export type EndBehavior = 'cancel' | 'release' | OtherString;

    export interface PauseSchedule {
      /**
       * A unique identifier for this pause schedule entry.
       */
      key?: string;

      /**
       * Configuration for when and how the subscription pauses.
       */
      pause?: PauseSchedule.Pause;

      /**
       * Configuration for when and how the subscription resumes.
       */
      resume?: Emptyable<PauseSchedule.Resume>;
    }

    export interface Phase {
      /**
       * A list of prices and quantities that will generate invoice items appended to the next invoice for this phase. You may pass up to 20 items.
       */
      add_invoice_items?: Array<Phase.AddInvoiceItem>;

      /**
       * A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the application owner's Stripe account. The request must be made by a platform account on a connected account in order to set an application fee percentage. For more information, see the application fees [documentation](https://stripe.com/docs/connect/subscriptions#collecting-fees-on-subscriptions).
       */
      application_fee_percent?: number;

      /**
       * Automatic tax settings for this phase.
       */
      automatic_tax?: Phase.AutomaticTax;

      /**
       * Can be set to `phase_start` to set the anchor to the start of the phase or `automatic` to automatically change it if needed. Cannot be set to `phase_start` if this phase specifies a trial. For more information, see the billing cycle [documentation](https://docs.stripe.com/billing/subscriptions/billing-cycle).
       */
      billing_cycle_anchor?: Phase.BillingCycleAnchor;

      /**
       * Define thresholds at which an invoice will be sent, and the subscription advanced to a new billing period. Pass an empty string to remove previously-defined thresholds.
       */
      billing_thresholds?: Emptyable<Phase.BillingThresholds>;

      /**
       * Either `charge_automatically`, or `send_invoice`. When charging automatically, Stripe will attempt to pay the underlying subscription at the end of each billing cycle using the default source attached to the customer. When sending an invoice, Stripe will email your customer an invoice with payment instructions and mark the subscription as `active`. Defaults to `charge_automatically` on creation.
       */
      collection_method?: Phase.CollectionMethod;

      /**
       * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
       */
      currency?: string;

      /**
       * ID of the default payment method for the subscription schedule. It must belong to the customer associated with the subscription schedule. If not set, invoices will use the default payment method in the customer's invoice settings.
       */
      default_payment_method?: string;

      /**
       * A list of [Tax Rate](https://docs.stripe.com/api/tax_rates) ids. These Tax Rates will set the Subscription's [`default_tax_rates`](https://docs.stripe.com/api/subscriptions/create#create_subscription-default_tax_rates), which means they will be the Invoice's [`default_tax_rates`](https://docs.stripe.com/api/invoices/create#create_invoice-default_tax_rates) for any Invoices issued by the Subscription during this Phase.
       */
      default_tax_rates?: Emptyable<Array<string>>;

      /**
       * Subscription description, meant to be displayable to the customer. Use this field to optionally store an explanation of the subscription for rendering in Stripe surfaces and certain local payment methods UIs.
       */
      description?: Emptyable<string>;

      /**
       * The coupons to redeem into discounts for the schedule phase. If not specified, inherits the discount from the subscription's customer. Pass an empty string to avoid inheriting any discounts.
       */
      discounts?: Emptyable<Array<Phase.Discount>>;

      /**
       * The number of intervals the phase should last. If set, `end_date` must not be set.
       */
      duration?: Phase.Duration;

      /**
       * Configures how the subscription schedule handles billing for phase transitions.
       */
      effective_at?: Phase.EffectiveAt;

      /**
       * The date at which this phase of the subscription schedule ends. If set, `duration` must not be set.
       */
      end_date?: number | 'now';

      /**
       * All invoices will be billed using the specified settings.
       */
      invoice_settings?: Phase.InvoiceSettings;

      /**
       * List of configuration items, each with an attached price, to apply during this phase of the subscription schedule.
       */
      items: Array<Phase.Item>;

      /**
       * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to a phase. Metadata on a schedule's phase will update the underlying subscription's `metadata` when the phase is entered, adding new keys and replacing existing keys in the subscription's `metadata`. Individual keys in the subscription's `metadata` can be unset by posting an empty value to them in the phase's `metadata`. To unset all keys in the subscription's `metadata`, update the subscription directly or unset every key individually from the phase's `metadata`.
       */
      metadata?: MetadataParam;

      /**
       * The account on behalf of which to charge, for each of the associated subscription's invoices.
       */
      on_behalf_of?: string;

      /**
       * If specified, payment collection for this subscription will be paused. Note that the subscription status will be unchanged and will not be updated to `paused`. Learn more about [pausing collection](https://docs.stripe.com/billing/subscriptions/pause-payment).
       */
      pause_collection?: Phase.PauseCollection;

      /**
       * Controls whether the subscription schedule should create [prorations](https://docs.stripe.com/billing/subscriptions/prorations) when transitioning to this phase if there is a difference in billing configuration. It's different from the request-level [proration_behavior](https://docs.stripe.com/api/subscription_schedules/update#update_subscription_schedule-proration_behavior) parameter which controls what happens if the update request affects the billing configuration (item price, quantity, etc.) of the current phase.
       */
      proration_behavior?: Phase.ProrationBehavior;

      /**
       * The date at which this phase of the subscription schedule starts or `now`. Must be set on the first phase. Prefer to specify `now` over an explicit timestamp when appropriate to avoid unexpected behavior due to request delays or clock skew resulting in the phase being slightly backdated or postdated.
       */
      start_date?: number | 'now';

      /**
       * The data with which to automatically create a Transfer for each of the associated subscription's invoices.
       */
      transfer_data?: Phase.TransferData;

      /**
       * If set to true the entire phase is counted as a trial and the customer will not be charged for any fees.
       */
      trial?: boolean;

      /**
       * Specify trial behavior when crossing phase boundaries
       */
      trial_continuation?: Phase.TrialContinuation;

      /**
       * Sets the phase to trialing from the start date to this date. Must be within the phase. When previewing an update, if combined with `trial=true`, it must match the phase end date.
       */
      trial_end?: number | 'now';

      /**
       * Settings related to subscription trials.
       */
      trial_settings?: Phase.TrialSettings;
    }

    export interface Prebilling {
      /**
       * The end of the prebilled time period.
       */
      bill_until?: Prebilling.BillUntil;

      /**
       * This is used to determine the number of billing cycles to prebill.
       */
      iterations?: number;
    }

    export type ProrationBehavior =
      | 'always_invoice'
      | 'create_prorations'
      | 'none'
      | OtherString;

    export namespace Amendment {
      export interface AmendmentEnd {
        /**
         * Use the `end` time of a given discount.
         */
        discount_end?: AmendmentEnd.DiscountEnd;

        /**
         * Time span for the amendment starting from the `amendment_start`.
         */
        duration?: AmendmentEnd.Duration;

        /**
         * A precise Unix timestamp for the amendment to end. Must be after the `amendment_start`.
         */
        timestamp?: number;

        /**
         * Select one of three ways to pass the `amendment_end`.
         */
        type: AmendmentEnd.Type;
      }

      export interface AmendmentStart {
        /**
         * Details of another amendment in the same array, immediately after which this amendment should begin.
         */
        amendment_end?: AmendmentStart.AmendmentEnd;

        /**
         * Use the `end` time of a given discount.
         */
        discount_end?: AmendmentStart.DiscountEnd;

        /**
         * A precise Unix timestamp for the amendment to start.
         */
        timestamp?: number;

        /**
         * Select one of three ways to pass the `amendment_start`.
         */
        type: AmendmentStart.Type;
      }

      export type BillingCycleAnchor =
        | 'amendment_start'
        | 'automatic'
        | OtherString;

      export interface BillingSchedulesAction {
        /**
         * Specify which subscription items the billing schedule applies to.
         */
        applies_to?: Array<BillingSchedulesAction.AppliesTo>;

        /**
         * Select the action.
         */
        type: BillingSchedulesAction.Type;
      }

      export interface DiscountAction {
        /**
         * Details of the discount to add.
         */
        add?: DiscountAction.Add;

        /**
         * Details of the discount to remove.
         */
        remove?: DiscountAction.Remove;

        /**
         * Details of the discount to replace the existing discounts with.
         */
        set?: DiscountAction.Set;

        /**
         * Determines the type of discount action.
         */
        type: DiscountAction.Type;
      }

      export type EffectiveAt =
        | 'amendment_start'
        | 'billing_period_start'
        | OtherString;

      export interface ItemAction {
        /**
         * Details of the subscription item to add. If an item with the same `price` exists, it will be replaced by this new item. Otherwise, it adds the new item.
         */
        add?: ItemAction.Add;

        /**
         * Details of the subscription item to remove.
         */
        remove?: ItemAction.Remove;

        /**
         * Details of the subscription item to replace the existing items with. If an item with the `set[price]` already exists, the `items` array is not cleared. Instead, all of the other `set` properties that are passed in this request will replace the existing values for the configuration item.
         */
        set?: ItemAction.Set;

        /**
         * Determines the type of item action.
         */
        type: ItemAction.Type;
      }

      export interface MetadataAction {
        /**
         * Key-value pairs to add to schedule phase metadata. These values will merge with existing schedule phase metadata.
         */
        add?: {
          [key: string]: string;
        };

        /**
         * Keys to remove from schedule phase metadata.
         */
        remove?: Array<string>;

        /**
         * Key-value pairs to set as schedule phase metadata. Existing schedule phase metadata will be overwritten.
         */
        set?: Emptyable<{
          [key: string]: string;
        }>;

        /**
         * Select one of three ways to update phase-level `metadata` on subscription schedules.
         */
        type: MetadataAction.Type;
      }

      export type ProrationBehavior =
        | 'always_invoice'
        | 'create_prorations'
        | 'none'
        | OtherString;

      export interface SetPauseCollection {
        /**
         * Details of the pause_collection behavior to apply to the amendment.
         */
        set?: SetPauseCollection.Set;

        /**
         * Determines the type of the pause_collection amendment.
         */
        type: SetPauseCollection.Type;
      }

      export type SetScheduleEnd =
        | 'amendment_end'
        | 'amendment_start'
        | OtherString;

      export interface TrialSettings {
        /**
         * Defines how the subscription should behave when a trial ends.
         */
        end_behavior?: TrialSettings.EndBehavior;
      }

      export namespace AmendmentEnd {
        export interface DiscountEnd {
          /**
           * The ID of a specific discount.
           */
          discount: string;
        }

        export interface Duration {
          /**
           * Specifies a type of interval unit. Either `day`, `week`, `month` or `year`.
           */
          interval: Duration.Interval;

          /**
           * The number of intervals, as an whole number greater than 0. Stripe multiplies this by the interval type to get the overall duration.
           */
          interval_count: number;
        }

        export type Type =
          | 'discount_end'
          | 'duration'
          | 'schedule_end'
          | 'timestamp'
          | 'trial_end'
          | 'trial_start'
          | 'upcoming_invoice'
          | OtherString;

        export namespace Duration {
          export type Interval =
            | 'day'
            | 'month'
            | 'week'
            | 'year'
            | OtherString;
        }
      }

      export namespace AmendmentStart {
        export interface AmendmentEnd {
          /**
           * The position of the previous amendment in the `amendments` array after which this amendment should begin. Indexes start from 0 and must be less than the index of the current amendment in the array.
           */
          index: number;
        }

        export interface DiscountEnd {
          /**
           * The ID of a specific discount.
           */
          discount: string;
        }

        export type Type =
          | 'amendment_end'
          | 'discount_end'
          | 'now'
          | 'schedule_end'
          | 'timestamp'
          | 'trial_end'
          | 'trial_start'
          | 'upcoming_invoice'
          | OtherString;
      }

      export namespace BillingSchedulesAction {
        export interface AppliesTo {
          /**
           * The ID of the price object.
           */
          price?: string;

          /**
           * Controls which subscription items the billing schedule applies to.
           */
          type: 'price';
        }

        export type Type = 'remove' | 'set' | OtherString;
      }

      export namespace DiscountAction {
        export interface Add {
          /**
           * The coupon code to redeem.
           */
          coupon?: string;

          /**
           * An ID of an existing discount for a coupon that was already redeemed.
           */
          discount?: string;

          /**
           * Details to determine how long the discount should be applied for.
           */
          discount_end?: Add.DiscountEnd;

          /**
           * The index, starting at 0, at which to position the new discount. When not supplied, Stripe defaults to appending the discount to the end of the `discounts` array.
           */
          index?: number;

          /**
           * The promotion code to redeem.
           */
          promotion_code?: string;

          /**
           * Settings for discount application including service period anchoring.
           */
          settings?: Add.Settings;
        }

        export interface Remove {
          /**
           * The coupon code to remove from the `discounts` array.
           */
          coupon?: string;

          /**
           * The ID of a discount to remove from the `discounts` array.
           */
          discount?: string;

          /**
           * The ID of a promotion code to remove from the `discounts` array.
           */
          promotion_code?: string;
        }

        export interface Set {
          /**
           * The coupon code to replace the `discounts` array with.
           */
          coupon?: string;

          /**
           * An ID of an existing discount to replace the `discounts` array with.
           */
          discount?: string;

          /**
           * An ID of an existing promotion code to replace the `discounts` array with.
           */
          promotion_code?: string;

          /**
           * Settings for discount application including service period anchoring.
           */
          settings?: Set.Settings;
        }

        export type Type = 'add' | 'remove' | 'set' | OtherString;

        export namespace Add {
          export interface DiscountEnd {
            /**
             * The type of calculation made to determine when the discount ends.
             */
            type: 'amendment_end';
          }

          export interface Settings {
            /**
             * Configures service period cycle anchoring.
             */
            service_period_anchor_config?: Settings.ServicePeriodAnchorConfig;

            /**
             * The start date of the discount's service period when applying a coupon or promotion code with a service period duration. Defaults to `amendment_start` if omitted.
             */
            start_date?: Settings.StartDate;
          }

          export namespace Settings {
            export interface ServicePeriodAnchorConfig {
              /**
               * Anchor the service period to a custom date. Type must be `custom` to specify.
               */
              custom?: ServicePeriodAnchorConfig.Custom;

              /**
               * The type of service period anchor config. Defaults to `inherit` if omitted.
               */
              type?: ServicePeriodAnchorConfig.Type;
            }

            export type StartDate =
              | 'amendment_start'
              | 'current_period_end'
              | 'current_period_start'
              | OtherString;

            export namespace ServicePeriodAnchorConfig {
              export interface Custom {
                /**
                 * The day of the month the anchor should be. Ranges from 1 to 31.
                 */
                day_of_month: number;

                /**
                 * The hour of the day the anchor should be. Ranges from 0 to 23.
                 */
                hour?: number;

                /**
                 * The minute of the hour the anchor should be. Ranges from 0 to 59.
                 */
                minute?: number;

                /**
                 * The month to start full cycle periods. Ranges from 1 to 12.
                 */
                month?: number;

                /**
                 * The second of the minute the anchor should be. Ranges from 0 to 59.
                 */
                second?: number;
              }

              export type Type = 'custom' | 'inherit' | OtherString;
            }
          }
        }

        export namespace Set {
          export interface Settings {
            /**
             * Configures service period cycle anchoring.
             */
            service_period_anchor_config?: Settings.ServicePeriodAnchorConfig;

            /**
             * The start date of the discount's service period when applying a coupon or promotion code with a service period duration. Defaults to `amendment_start` if omitted.
             */
            start_date?: Settings.StartDate;
          }

          export namespace Settings {
            export interface ServicePeriodAnchorConfig {
              /**
               * Anchor the service period to a custom date. Type must be `custom` to specify.
               */
              custom?: ServicePeriodAnchorConfig.Custom;

              /**
               * The type of service period anchor config. Defaults to `inherit` if omitted.
               */
              type?: ServicePeriodAnchorConfig.Type;
            }

            export type StartDate =
              | 'amendment_start'
              | 'current_period_end'
              | 'current_period_start'
              | OtherString;

            export namespace ServicePeriodAnchorConfig {
              export interface Custom {
                /**
                 * The day of the month the anchor should be. Ranges from 1 to 31.
                 */
                day_of_month: number;

                /**
                 * The hour of the day the anchor should be. Ranges from 0 to 23.
                 */
                hour?: number;

                /**
                 * The minute of the hour the anchor should be. Ranges from 0 to 59.
                 */
                minute?: number;

                /**
                 * The month to start full cycle periods. Ranges from 1 to 12.
                 */
                month?: number;

                /**
                 * The second of the minute the anchor should be. Ranges from 0 to 59.
                 */
                second?: number;
              }

              export type Type = 'custom' | 'inherit' | OtherString;
            }
          }
        }
      }

      export namespace ItemAction {
        export interface Add {
          /**
           * The discounts applied to the item. Subscription item discounts are applied before subscription discounts.
           */
          discounts?: Array<Add.Discount>;

          /**
           * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
           */
          metadata?: MetadataParam;

          /**
           * The ID of the price object.
           */
          price: string;

          /**
           * Quantity for this item.
           */
          quantity?: number;

          /**
           * The tax rates that apply to this subscription item. When set, the `default_tax_rates` on the subscription do not apply to this `subscription_item`.
           */
          tax_rates?: Array<string>;

          /**
           * Options that configure the trial on the subscription item.
           */
          trial?: Add.Trial;

          /**
           * The ID of the trial offer to apply to the configuration item.
           */
          trial_offer?: string;
        }

        export interface Remove {
          /**
           * ID of a price to remove.
           */
          price: string;
        }

        export interface Set {
          /**
           * If an item with the `price` already exists, passing this will override the `discounts` array on the subscription item that matches that price. Otherwise, the `items` array is cleared and a single new item is added with the supplied `discounts`.
           */
          discounts?: Array<Set.Discount>;

          /**
           * If an item with the `price` already exists, passing this will override the `metadata` on the subscription item that matches that price. Otherwise, the `items` array is cleared and a single new item is added with the supplied `metadata`.
           */
          metadata?: MetadataParam;

          /**
           * The ID of the price object.
           */
          price: string;

          /**
           * If an item with the `price` already exists, passing this will override the quantity on the subscription item that matches that price. Otherwise, the `items` array is cleared and a single new item is added with the supplied `quantity`.
           */
          quantity?: number;

          /**
           * If an item with the `price` already exists, passing this will override the `tax_rates` array on the subscription item that matches that price. Otherwise, the `items` array is cleared and a single new item is added with the supplied `tax_rates`.
           */
          tax_rates?: Array<string>;

          /**
           * If an item with the `price` already exists, passing this will override the `trial` configuration on the subscription item that matches that price. Otherwise, the `items` array is cleared and a single new item is added with the supplied `trial`.
           */
          trial?: Set.Trial;

          /**
           * The ID of the trial offer to apply to the configuration item.
           */
          trial_offer?: string;
        }

        export type Type = 'add' | 'remove' | 'set' | OtherString;

        export namespace Add {
          export interface Discount {
            /**
             * ID of the coupon to create a new discount for.
             */
            coupon?: string;

            /**
             * ID of an existing discount on the object (or one of its ancestors) to reuse.
             */
            discount?: string;

            /**
             * Details to determine how long the discount should be applied for.
             */
            discount_end?: Discount.DiscountEnd;

            /**
             * ID of the promotion code to create a new discount for.
             */
            promotion_code?: string;

            /**
             * Settings for discount application including service period anchoring.
             */
            settings?: Discount.Settings;
          }

          export interface Trial {
            /**
             * List of price IDs which, if present on the subscription following a paid trial, constitute opting-in to the paid trial. Currently only supports at most 1 price ID.
             */
            converts_to?: Array<string>;

            /**
             * Determines the type of trial for this item.
             */
            type: Trial.Type;
          }

          export namespace Discount {
            export interface DiscountEnd {
              /**
               * Time span for the redeemed discount.
               */
              duration?: DiscountEnd.Duration;

              /**
               * A precise Unix timestamp for the discount to end. Must be in the future.
               */
              timestamp?: number;

              /**
               * The type of calculation made to determine when the discount ends.
               */
              type: DiscountEnd.Type;
            }

            export interface Settings {
              /**
               * Configures service period cycle anchoring.
               */
              service_period_anchor_config?: Settings.ServicePeriodAnchorConfig;

              /**
               * The start date of the discount's service period when applying a coupon or promotion code with a service period duration. Defaults to `amendment_start` if omitted.
               */
              start_date?: Settings.StartDate;
            }

            export namespace DiscountEnd {
              export interface Duration {
                /**
                 * Specifies a type of interval unit. Either `day`, `week`, `month` or `year`.
                 */
                interval: Duration.Interval;

                /**
                 * The number of intervals, as an whole number greater than 0. Stripe multiplies this by the interval type to get the overall duration.
                 */
                interval_count: number;
              }

              export type Type = 'duration' | 'timestamp' | OtherString;

              export namespace Duration {
                export type Interval =
                  | 'day'
                  | 'month'
                  | 'week'
                  | 'year'
                  | OtherString;
              }
            }

            export namespace Settings {
              export interface ServicePeriodAnchorConfig {
                /**
                 * Anchor the service period to a custom date. Type must be `custom` to specify.
                 */
                custom?: ServicePeriodAnchorConfig.Custom;

                /**
                 * The type of service period anchor config. Defaults to `inherit` if omitted.
                 */
                type?: ServicePeriodAnchorConfig.Type;
              }

              export type StartDate =
                | 'amendment_start'
                | 'current_period_end'
                | 'current_period_start'
                | OtherString;

              export namespace ServicePeriodAnchorConfig {
                export interface Custom {
                  /**
                   * The day of the month the anchor should be. Ranges from 1 to 31.
                   */
                  day_of_month: number;

                  /**
                   * The hour of the day the anchor should be. Ranges from 0 to 23.
                   */
                  hour?: number;

                  /**
                   * The minute of the hour the anchor should be. Ranges from 0 to 59.
                   */
                  minute?: number;

                  /**
                   * The month to start full cycle periods. Ranges from 1 to 12.
                   */
                  month?: number;

                  /**
                   * The second of the minute the anchor should be. Ranges from 0 to 59.
                   */
                  second?: number;
                }

                export type Type = 'custom' | 'inherit' | OtherString;
              }
            }
          }

          export namespace Trial {
            export type Type = 'free' | 'paid' | OtherString;
          }
        }

        export namespace Set {
          export interface Discount {
            /**
             * ID of the coupon to create a new discount for.
             */
            coupon?: string;

            /**
             * ID of an existing discount on the object (or one of its ancestors) to reuse.
             */
            discount?: string;

            /**
             * Details to determine how long the discount should be applied for.
             */
            discount_end?: Discount.DiscountEnd;

            /**
             * ID of the promotion code to create a new discount for.
             */
            promotion_code?: string;

            /**
             * Settings for discount application including service period anchoring.
             */
            settings?: Discount.Settings;
          }

          export interface Trial {
            /**
             * List of price IDs which, if present on the subscription following a paid trial, constitute opting-in to the paid trial. Currently only supports at most 1 price ID.
             */
            converts_to?: Array<string>;

            /**
             * Determines the type of trial for this item.
             */
            type: Trial.Type;
          }

          export namespace Discount {
            export interface DiscountEnd {
              /**
               * Time span for the redeemed discount.
               */
              duration?: DiscountEnd.Duration;

              /**
               * A precise Unix timestamp for the discount to end. Must be in the future.
               */
              timestamp?: number;

              /**
               * The type of calculation made to determine when the discount ends.
               */
              type: DiscountEnd.Type;
            }

            export interface Settings {
              /**
               * Configures service period cycle anchoring.
               */
              service_period_anchor_config?: Settings.ServicePeriodAnchorConfig;

              /**
               * The start date of the discount's service period when applying a coupon or promotion code with a service period duration. Defaults to `amendment_start` if omitted.
               */
              start_date?: Settings.StartDate;
            }

            export namespace DiscountEnd {
              export interface Duration {
                /**
                 * Specifies a type of interval unit. Either `day`, `week`, `month` or `year`.
                 */
                interval: Duration.Interval;

                /**
                 * The number of intervals, as an whole number greater than 0. Stripe multiplies this by the interval type to get the overall duration.
                 */
                interval_count: number;
              }

              export type Type = 'duration' | 'timestamp' | OtherString;

              export namespace Duration {
                export type Interval =
                  | 'day'
                  | 'month'
                  | 'week'
                  | 'year'
                  | OtherString;
              }
            }

            export namespace Settings {
              export interface ServicePeriodAnchorConfig {
                /**
                 * Anchor the service period to a custom date. Type must be `custom` to specify.
                 */
                custom?: ServicePeriodAnchorConfig.Custom;

                /**
                 * The type of service period anchor config. Defaults to `inherit` if omitted.
                 */
                type?: ServicePeriodAnchorConfig.Type;
              }

              export type StartDate =
                | 'amendment_start'
                | 'current_period_end'
                | 'current_period_start'
                | OtherString;

              export namespace ServicePeriodAnchorConfig {
                export interface Custom {
                  /**
                   * The day of the month the anchor should be. Ranges from 1 to 31.
                   */
                  day_of_month: number;

                  /**
                   * The hour of the day the anchor should be. Ranges from 0 to 23.
                   */
                  hour?: number;

                  /**
                   * The minute of the hour the anchor should be. Ranges from 0 to 59.
                   */
                  minute?: number;

                  /**
                   * The month to start full cycle periods. Ranges from 1 to 12.
                   */
                  month?: number;

                  /**
                   * The second of the minute the anchor should be. Ranges from 0 to 59.
                   */
                  second?: number;
                }

                export type Type = 'custom' | 'inherit' | OtherString;
              }
            }
          }

          export namespace Trial {
            export type Type = 'free' | 'paid' | OtherString;
          }
        }
      }

      export namespace MetadataAction {
        export type Type = 'add' | 'remove' | 'set' | OtherString;
      }

      export namespace SetPauseCollection {
        export interface Set {
          /**
           * The payment collection behavior for this subscription while paused.
           */
          behavior: Set.Behavior;
        }

        export type Type = 'remove' | 'set' | OtherString;

        export namespace Set {
          export type Behavior =
            | 'keep_as_draft'
            | 'mark_uncollectible'
            | 'void'
            | OtherString;
        }
      }

      export namespace TrialSettings {
        export interface EndBehavior {
          /**
           * Configure how an opt-in following a paid trial is billed when using `billing_behavior: prorate_up_front`.
           */
          prorate_up_front?: EndBehavior.ProrateUpFront;
        }

        export namespace EndBehavior {
          export type ProrateUpFront = 'defer' | 'include' | OtherString;
        }
      }
    }

    export namespace BillingMode {
      export interface Flexible {
        /**
         * Controls how invoices and invoice items display proration amounts and discount amounts.
         */
        proration_discounts?: Flexible.ProrationDiscounts;
      }

      export type Type = 'classic' | 'flexible' | OtherString;

      export namespace Flexible {
        export type ProrationDiscounts = 'included' | 'itemized' | OtherString;
      }
    }

    export namespace BillingSchedule {
      export interface AppliesTo {
        /**
         * The ID of the price object.
         */
        price?: string;

        /**
         * Controls which subscription items the billing schedule applies to.
         */
        type: 'price';
      }

      export interface BillUntil {
        /**
         * Specifies the billing period.
         */
        duration?: BillUntil.Duration;

        /**
         * The end date of the billing schedule.
         */
        timestamp?: number;

        /**
         * Describes how the billing schedule will determine the end date. Either `duration` or `timestamp`.
         */
        type: BillUntil.Type;
      }

      export namespace BillUntil {
        export interface Duration {
          /**
           * Specifies billing duration. Either `day`, `week`, `month` or `year`.
           */
          interval: Duration.Interval;

          /**
           * The multiplier applied to the interval.
           */
          interval_count?: number;
        }

        export type Type = 'duration' | 'timestamp' | OtherString;

        export namespace Duration {
          export type Interval =
            | 'day'
            | 'month'
            | 'week'
            | 'year'
            | OtherString;
        }
      }
    }

    export namespace DefaultSettings {
      export type PhaseEffectiveAt =
        | 'billing_period_start'
        | 'phase_start'
        | OtherString;
    }

    export namespace PauseSchedule {
      export interface Pause {
        /**
         * When to pause the subscription.
         */
        pause_at?: Pause.PauseAt;

        /**
         * Settings controlling billing behavior during the pause.
         */
        settings?: Pause.Settings;
      }

      export interface Resume {
        /**
         * When to resume the subscription.
         */
        resume_at?: Resume.ResumeAt;

        /**
         * Settings controlling how the subscription resumes.
         */
        settings?: Resume.Settings;
      }

      export namespace Pause {
        export interface PauseAt {
          /**
           * The Unix timestamp at which to pause the subscription. Required when `type` is `timestamp`.
           */
          timestamp?: number;

          /**
           * When to pause the subscription. Use `now` to pause immediately or `timestamp` to pause at a specific time.
           */
          type: PauseAt.Type;
        }

        export interface Settings {
          /**
           * Controls what to bill for when pausing the subscription.
           */
          bill_for?: Settings.BillFor;

          /**
           * Determines whether to generate an invoice for outstanding amounts when pausing. When adding a pause schedule, defaults to `pending_invoice_item`. On updates, the existing value is preserved if not provided.
           */
          invoicing_behavior?: Settings.InvoicingBehavior;

          /**
           * The pause type. Currently only `subscription` is supported.
           */
          type?: Settings.Type;
        }

        export namespace PauseAt {
          export type Type = 'now' | 'timestamp' | OtherString;
        }

        export namespace Settings {
          export interface BillFor {
            /**
             * Controls whether to collect metered usage accrued up to the pause date.
             */
            outstanding_usage_through?: BillFor.OutstandingUsageThrough;

            /**
             * Controls how unused time on subscription items is credited when pausing.
             */
            unused_time_from?: BillFor.UnusedTimeFrom;
          }

          export type InvoicingBehavior =
            | 'invoice'
            | 'pending_invoice_item'
            | OtherString;

          export type Type = 'subscription' | OtherString;

          export namespace BillFor {
            export interface OutstandingUsageThrough {
              /**
               * Determines whether to collect metered usage accrued up to the pause date. When adding a pause schedule, defaults to `pause_at`. On updates, the existing value is preserved if not provided.
               */
              type?: OutstandingUsageThrough.Type;
            }

            export interface UnusedTimeFrom {
              /**
               * Determines which point in the billing period unused time is credited from. When adding a pause schedule, defaults to `pause_at`. On updates, the existing value is preserved if not provided.
               */
              type?: UnusedTimeFrom.Type;
            }

            export namespace OutstandingUsageThrough {
              export type Type = 'none' | 'pause_at' | OtherString;
            }

            export namespace UnusedTimeFrom {
              export type Type =
                | 'item_current_period_start'
                | 'none'
                | 'pause_at'
                | OtherString;
            }
          }
        }
      }

      export namespace Resume {
        export interface ResumeAt {
          /**
           * The duration after which to resume the subscription. Required when `type` is `duration`.
           */
          duration?: ResumeAt.Duration;

          /**
           * The Unix timestamp at which to resume the subscription. Required when `type` is `timestamp`.
           */
          timestamp?: number;

          /**
           * When to resume the subscription. Use `now` to resume immediately, `duration` to resume after a set duration, or `timestamp` to resume at a specific time.
           */
          type: ResumeAt.Type;
        }

        export interface Settings {
          /**
           * Controls the billing cycle anchor when the subscription resumes. When adding a pause schedule, defaults to `resume_at`. On updates, the existing value is preserved if not provided.
           */
          billing_cycle_anchor?: Settings.BillingCycleAnchor;

          /**
           * Controls whether Stripe attempts payment on the resumption invoice and how payment affects the subscription's status. When adding a pause schedule, defaults to `resume_on_payment_success`. On updates, the existing value is preserved if not provided.
           */
          payment_behavior?: Settings.PaymentBehavior;

          /**
           * Determines how to handle prorations when the subscription resumes. When adding a pause schedule, defaults to `create_prorations`. On updates, the existing value is preserved if not provided.
           */
          proration_behavior?: Settings.ProrationBehavior;
        }

        export namespace ResumeAt {
          export interface Duration {
            /**
             * The time unit for the resume duration. One of `day`, `week`, `month`, or `year`.
             */
            interval: Duration.Interval;

            /**
             * The number of intervals after which the subscription resumes.
             */
            interval_count?: number;
          }

          export type Type = 'duration' | 'now' | 'timestamp' | OtherString;

          export namespace Duration {
            export type Interval =
              | 'day'
              | 'month'
              | 'week'
              | 'year'
              | OtherString;
          }
        }

        export namespace Settings {
          export type BillingCycleAnchor =
            | 'resume_at'
            | 'unchanged'
            | OtherString;

          export type PaymentBehavior =
            | 'resume_on_payment_attempt'
            | 'resume_on_payment_success'
            | OtherString;

          export type ProrationBehavior =
            | 'always_invoice'
            | 'create_prorations'
            | 'none'
            | OtherString;
        }
      }
    }

    export namespace Phase {
      export interface AddInvoiceItem {
        /**
         * Controls whether discounts apply to this invoice item. Defaults to true if no value is provided.
         */
        discountable?: boolean;

        /**
         * The coupons to redeem into discounts for the item.
         */
        discounts?: Array<AddInvoiceItem.Discount>;

        /**
         * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
         */
        metadata?: MetadataParam;

        /**
         * The period associated with this invoice item. If not set, `period.start.type` defaults to `max_item_period_start` and `period.end.type` defaults to `min_item_period_end`.
         */
        period?: AddInvoiceItem.Period;

        /**
         * The ID of the price object. One of `price` or `price_data` is required.
         */
        price?: string;

        /**
         * Data used to generate a new [Price](https://docs.stripe.com/api/prices) object inline. One of `price` or `price_data` is required.
         */
        price_data?: AddInvoiceItem.PriceData;

        /**
         * Quantity for this item. Defaults to 1.
         */
        quantity?: number;

        /**
         * The tax rates which apply to the item. When set, the `default_tax_rates` do not apply to this item.
         */
        tax_rates?: Emptyable<Array<string>>;
      }

      export interface AutomaticTax {
        /**
         * Enabled automatic tax calculation which will automatically compute tax rates on all invoices generated by the subscription.
         */
        enabled: boolean;

        /**
         * The account that's liable for tax. If set, the business address and tax registrations required to perform the tax calculation are loaded from this account. The tax transaction is returned in the report of the connected account.
         */
        liability?: AutomaticTax.Liability;
      }

      export type BillingCycleAnchor =
        | 'automatic'
        | 'phase_start'
        | OtherString;

      export interface BillingThresholds {
        /**
         * Monetary threshold that triggers the subscription to advance to a new billing period
         */
        amount_gte?: number;

        /**
         * Indicates if the `billing_cycle_anchor` should be reset when a threshold is reached. If true, `billing_cycle_anchor` will be updated to the date/time the threshold was last reached; otherwise, the value will remain unchanged.
         */
        reset_billing_cycle_anchor?: boolean;
      }

      export type CollectionMethod =
        | 'charge_automatically'
        | 'send_invoice'
        | OtherString;

      export interface Discount {
        /**
         * ID of the coupon to create a new discount for.
         */
        coupon?: string;

        /**
         * ID of an existing discount on the object (or one of its ancestors) to reuse.
         */
        discount?: string;

        /**
         * Details to determine how long the discount should be applied for.
         */
        discount_end?: Discount.DiscountEnd;

        /**
         * ID of the promotion code to create a new discount for.
         */
        promotion_code?: string;

        /**
         * Settings for discount application including service period anchoring.
         */
        settings?: Discount.Settings;
      }

      export interface Duration {
        /**
         * Specifies phase duration. Either `day`, `week`, `month` or `year`.
         */
        interval: Duration.Interval;

        /**
         * The multiplier applied to the interval.
         */
        interval_count?: number;
      }

      export type EffectiveAt =
        | 'billing_period_start'
        | 'phase_start'
        | OtherString;

      export interface InvoiceSettings {
        /**
         * The account tax IDs associated with this phase of the subscription schedule. Will be set on invoices generated by this phase of the subscription schedule.
         */
        account_tax_ids?: Emptyable<Array<string>>;

        /**
         * Number of days within which a customer must pay invoices generated by this subscription schedule. This value will be `null` for subscription schedules where `billing=charge_automatically`.
         */
        days_until_due?: number;

        /**
         * The connected account that issues the invoice. The invoice is presented with the branding and support information of the specified account.
         */
        issuer?: InvoiceSettings.Issuer;
      }

      export interface Item {
        /**
         * Define thresholds at which an invoice will be sent, and the subscription advanced to a new billing period. Pass an empty string to remove previously-defined thresholds.
         */
        billing_thresholds?: Emptyable<Item.BillingThresholds>;

        /**
         * The coupons to redeem into discounts for the subscription item.
         */
        discounts?: Emptyable<Array<Item.Discount>>;

        /**
         * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to a configuration item. Metadata on a configuration item will update the underlying subscription item's `metadata` when the phase is entered, adding new keys and replacing existing keys. Individual keys in the subscription item's `metadata` can be unset by posting an empty value to them in the configuration item's `metadata`. To unset all keys in the subscription item's `metadata`, update the subscription item directly or unset every key individually from the configuration item's `metadata`.
         */
        metadata?: MetadataParam;

        /**
         * The plan ID to subscribe to. You may specify the same ID in `plan` and `price`.
         */
        plan?: string;

        /**
         * The ID of the price object.
         */
        price?: string;

        /**
         * Data used to generate a new [Price](https://docs.stripe.com/api/prices) object inline.
         */
        price_data?: Item.PriceData;

        /**
         * Quantity for the given price. Can be set only if the price's `usage_type` is `licensed` and not `metered`.
         */
        quantity?: number;

        /**
         * A list of [Tax Rate](https://docs.stripe.com/api/tax_rates) ids. These Tax Rates will override the [`default_tax_rates`](https://docs.stripe.com/api/subscriptions/create#create_subscription-default_tax_rates) on the Subscription. When updating, pass an empty string to remove previously-defined tax rates.
         */
        tax_rates?: Emptyable<Array<string>>;

        /**
         * Options that configure the trial on the subscription item.
         */
        trial?: Item.Trial;

        /**
         * The ID of the trial offer to apply to the configuration item.
         */
        trial_offer?: string;
      }

      export interface PauseCollection {
        /**
         * The payment collection behavior for this subscription while paused.
         */
        behavior: PauseCollection.Behavior;
      }

      export type ProrationBehavior =
        | 'always_invoice'
        | 'create_prorations'
        | 'none'
        | OtherString;

      export interface TransferData {
        /**
         * A non-negative decimal between 0 and 100, with at most two decimal places. This represents the percentage of the subscription invoice total that will be transferred to the destination account. By default, the entire amount is transferred to the destination.
         */
        amount_percent?: number;

        /**
         * ID of an existing, connected Stripe account.
         */
        destination: string;
      }

      export type TrialContinuation = 'continue' | 'none' | OtherString;

      export interface TrialSettings {
        /**
         * Defines how the subscription should behave when a trial ends.
         */
        end_behavior?: TrialSettings.EndBehavior;
      }

      export namespace AddInvoiceItem {
        export interface Discount {
          /**
           * ID of the coupon to create a new discount for.
           */
          coupon?: string;

          /**
           * ID of an existing discount on the object (or one of its ancestors) to reuse.
           */
          discount?: string;

          /**
           * Details to determine how long the discount should be applied for.
           */
          discount_end?: Discount.DiscountEnd;

          /**
           * ID of the promotion code to create a new discount for.
           */
          promotion_code?: string;
        }

        export interface Period {
          /**
           * End of the invoice item period.
           */
          end: Period.End;

          /**
           * Start of the invoice item period.
           */
          start: Period.Start;
        }

        export interface PriceData {
          /**
           * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
           */
          currency: string;

          /**
           * The ID of the [Product](https://docs.stripe.com/api/products) that this [Price](https://docs.stripe.com/api/prices) will belong to.
           */
          product: string;

          /**
           * Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-categories-tax-behavior#setting-a-default-tax-behavior-(recommended)) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.
           */
          tax_behavior?: PriceData.TaxBehavior;

          /**
           * A positive integer in cents (or local equivalent) (or 0 for a free price) representing how much to charge or a negative integer representing the amount to credit to the customer.
           */
          unit_amount?: number;

          /**
           * Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.
           */
          unit_amount_decimal?: Decimal;
        }

        export namespace Discount {
          export interface DiscountEnd {
            /**
             * Time span for the redeemed discount.
             */
            duration?: DiscountEnd.Duration;

            /**
             * A precise Unix timestamp for the discount to end. Must be in the future.
             */
            timestamp?: number;

            /**
             * The type of calculation made to determine when the discount ends.
             */
            type: DiscountEnd.Type;
          }

          export namespace DiscountEnd {
            export interface Duration {
              /**
               * Specifies a type of interval unit. Either `day`, `week`, `month` or `year`.
               */
              interval: Duration.Interval;

              /**
               * The number of intervals, as an whole number greater than 0. Stripe multiplies this by the interval type to get the overall duration.
               */
              interval_count: number;
            }

            export type Type = 'duration' | 'timestamp' | OtherString;

            export namespace Duration {
              export type Interval =
                | 'day'
                | 'month'
                | 'week'
                | 'year'
                | OtherString;
            }
          }
        }

        export namespace Period {
          export interface End {
            /**
             * A precise Unix timestamp for the end of the invoice item period. Must be greater than or equal to `period.start`.
             */
            timestamp?: number;

            /**
             * Select how to calculate the end of the invoice item period.
             */
            type: End.Type;
          }

          export interface Start {
            /**
             * A precise Unix timestamp for the start of the invoice item period. Must be less than or equal to `period.end`.
             */
            timestamp?: number;

            /**
             * Select how to calculate the start of the invoice item period.
             */
            type: Start.Type;
          }

          export namespace End {
            export type Type =
              | 'min_item_period_end'
              | 'phase_end'
              | 'timestamp'
              | OtherString;
          }

          export namespace Start {
            export type Type =
              | 'max_item_period_start'
              | 'phase_start'
              | 'timestamp'
              | OtherString;
          }
        }

        export namespace PriceData {
          export type TaxBehavior =
            | 'exclusive'
            | 'inclusive'
            | 'unspecified'
            | OtherString;
        }
      }

      export namespace AutomaticTax {
        export interface Liability {
          /**
           * The connected account being referenced when `type` is `account`.
           */
          account?: string;

          /**
           * Type of the account referenced in the request.
           */
          type: Liability.Type;
        }

        export namespace Liability {
          export type Type = 'account' | 'application' | 'self' | OtherString;
        }
      }

      export namespace Discount {
        export interface DiscountEnd {
          /**
           * Time span for the redeemed discount.
           */
          duration?: DiscountEnd.Duration;

          /**
           * A precise Unix timestamp for the discount to end. Must be in the future.
           */
          timestamp?: number;

          /**
           * The type of calculation made to determine when the discount ends.
           */
          type: DiscountEnd.Type;
        }

        export interface Settings {
          /**
           * Configures service period cycle anchoring.
           */
          service_period_anchor_config?: Settings.ServicePeriodAnchorConfig;

          /**
           * The start date of the discount's service period when applying a coupon or promotion code with a service period duration. Defaults to `phase_start` if omitted.
           */
          start_date?: Settings.StartDate;
        }

        export namespace DiscountEnd {
          export interface Duration {
            /**
             * Specifies a type of interval unit. Either `day`, `week`, `month` or `year`.
             */
            interval: Duration.Interval;

            /**
             * The number of intervals, as an whole number greater than 0. Stripe multiplies this by the interval type to get the overall duration.
             */
            interval_count: number;
          }

          export type Type = 'duration' | 'timestamp' | OtherString;

          export namespace Duration {
            export type Interval =
              | 'day'
              | 'month'
              | 'week'
              | 'year'
              | OtherString;
          }
        }

        export namespace Settings {
          export interface ServicePeriodAnchorConfig {
            /**
             * Anchor the service period to a custom date. Type must be `custom` to specify.
             */
            custom?: ServicePeriodAnchorConfig.Custom;

            /**
             * The type of service period anchor config. Defaults to `inherit` if omitted.
             */
            type?: ServicePeriodAnchorConfig.Type;
          }

          export type StartDate =
            | 'current_period_end'
            | 'current_period_start'
            | 'phase_start'
            | OtherString;

          export namespace ServicePeriodAnchorConfig {
            export interface Custom {
              /**
               * The day of the month the anchor should be. Ranges from 1 to 31.
               */
              day_of_month: number;

              /**
               * The hour of the day the anchor should be. Ranges from 0 to 23.
               */
              hour?: number;

              /**
               * The minute of the hour the anchor should be. Ranges from 0 to 59.
               */
              minute?: number;

              /**
               * The month to start full cycle periods. Ranges from 1 to 12.
               */
              month?: number;

              /**
               * The second of the minute the anchor should be. Ranges from 0 to 59.
               */
              second?: number;
            }

            export type Type = 'custom' | 'inherit' | OtherString;
          }
        }
      }

      export namespace Duration {
        export type Interval = 'day' | 'month' | 'week' | 'year' | OtherString;
      }

      export namespace InvoiceSettings {
        export interface Issuer {
          /**
           * The connected account being referenced when `type` is `account`.
           */
          account?: string;

          /**
           * Type of the account referenced in the request.
           */
          type: Issuer.Type;
        }

        export namespace Issuer {
          export type Type = 'account' | 'application' | 'self' | OtherString;
        }
      }

      export namespace Item {
        export interface BillingThresholds {
          /**
           * Number of units that meets the billing threshold to advance the subscription to a new billing period (e.g., it takes 10 $5 units to meet a $50 [monetary threshold](https://docs.stripe.com/api/subscriptions/update#update_subscription-billing_thresholds-amount_gte))
           */
          usage_gte: number;
        }

        export interface Discount {
          /**
           * ID of the coupon to create a new discount for.
           */
          coupon?: string;

          /**
           * ID of an existing discount on the object (or one of its ancestors) to reuse.
           */
          discount?: string;

          /**
           * Details to determine how long the discount should be applied for.
           */
          discount_end?: Discount.DiscountEnd;

          /**
           * ID of the promotion code to create a new discount for.
           */
          promotion_code?: string;

          /**
           * Settings for discount application including service period anchoring.
           */
          settings?: Discount.Settings;
        }

        export interface PriceData {
          /**
           * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
           */
          currency: string;

          /**
           * The ID of the [Product](https://docs.stripe.com/api/products) that this [Price](https://docs.stripe.com/api/prices) will belong to.
           */
          product: string;

          /**
           * The recurring components of a price such as `interval` and `interval_count`.
           */
          recurring: PriceData.Recurring;

          /**
           * Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-categories-tax-behavior#setting-a-default-tax-behavior-(recommended)) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.
           */
          tax_behavior?: PriceData.TaxBehavior;

          /**
           * A positive integer in cents (or local equivalent) (or 0 for a free price) representing how much to charge.
           */
          unit_amount?: number;

          /**
           * Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.
           */
          unit_amount_decimal?: Decimal;
        }

        export interface Trial {
          /**
           * List of price IDs which, if present on the subscription following a paid trial, constitute opting-in to the paid trial. Currently only supports at most 1 price ID.
           */
          converts_to?: Array<string>;

          /**
           * Determines the type of trial for this item.
           */
          type: Trial.Type;
        }

        export namespace Discount {
          export interface DiscountEnd {
            /**
             * Time span for the redeemed discount.
             */
            duration?: DiscountEnd.Duration;

            /**
             * A precise Unix timestamp for the discount to end. Must be in the future.
             */
            timestamp?: number;

            /**
             * The type of calculation made to determine when the discount ends.
             */
            type: DiscountEnd.Type;
          }

          export interface Settings {
            /**
             * Configures service period cycle anchoring.
             */
            service_period_anchor_config?: Settings.ServicePeriodAnchorConfig;

            /**
             * The start date of the discount's service period when applying a coupon or promotion code with a service period duration. Defaults to `phase_start` if omitted.
             */
            start_date?: Settings.StartDate;
          }

          export namespace DiscountEnd {
            export interface Duration {
              /**
               * Specifies a type of interval unit. Either `day`, `week`, `month` or `year`.
               */
              interval: Duration.Interval;

              /**
               * The number of intervals, as an whole number greater than 0. Stripe multiplies this by the interval type to get the overall duration.
               */
              interval_count: number;
            }

            export type Type = 'duration' | 'timestamp' | OtherString;

            export namespace Duration {
              export type Interval =
                | 'day'
                | 'month'
                | 'week'
                | 'year'
                | OtherString;
            }
          }

          export namespace Settings {
            export interface ServicePeriodAnchorConfig {
              /**
               * Anchor the service period to a custom date. Type must be `custom` to specify.
               */
              custom?: ServicePeriodAnchorConfig.Custom;

              /**
               * The type of service period anchor config. Defaults to `inherit` if omitted.
               */
              type?: ServicePeriodAnchorConfig.Type;
            }

            export type StartDate =
              | 'current_period_end'
              | 'current_period_start'
              | 'phase_start'
              | OtherString;

            export namespace ServicePeriodAnchorConfig {
              export interface Custom {
                /**
                 * The day of the month the anchor should be. Ranges from 1 to 31.
                 */
                day_of_month: number;

                /**
                 * The hour of the day the anchor should be. Ranges from 0 to 23.
                 */
                hour?: number;

                /**
                 * The minute of the hour the anchor should be. Ranges from 0 to 59.
                 */
                minute?: number;

                /**
                 * The month to start full cycle periods. Ranges from 1 to 12.
                 */
                month?: number;

                /**
                 * The second of the minute the anchor should be. Ranges from 0 to 59.
                 */
                second?: number;
              }

              export type Type = 'custom' | 'inherit' | OtherString;
            }
          }
        }

        export namespace PriceData {
          export interface Recurring {
            /**
             * Specifies billing frequency. Either `day`, `week`, `month` or `year`.
             */
            interval: Recurring.Interval;

            /**
             * The number of intervals between subscription billings. For example, `interval=month` and `interval_count=3` bills every 3 months. Maximum of three years interval allowed (3 years, 36 months, or 156 weeks).
             */
            interval_count?: number;
          }

          export type TaxBehavior =
            | 'exclusive'
            | 'inclusive'
            | 'unspecified'
            | OtherString;

          export namespace Recurring {
            export type Interval =
              | 'day'
              | 'month'
              | 'week'
              | 'year'
              | OtherString;
          }
        }

        export namespace Trial {
          export type Type = 'free' | 'paid' | OtherString;
        }
      }

      export namespace PauseCollection {
        export type Behavior =
          | 'keep_as_draft'
          | 'mark_uncollectible'
          | 'void'
          | OtherString;
      }

      export namespace TrialSettings {
        export interface EndBehavior {
          /**
           * Configure how an opt-in following a paid trial is billed when using `billing_behavior: prorate_up_front`.
           */
          prorate_up_front?: EndBehavior.ProrateUpFront;
        }

        export namespace EndBehavior {
          export type ProrateUpFront = 'defer' | 'include' | OtherString;
        }
      }
    }

    export namespace Prebilling {
      export interface BillUntil {
        /**
         * End the prebilled period when a specified amendment ends.
         */
        amendment_end?: BillUntil.AmendmentEnd;

        /**
         * Time span for prebilling, starting from `bill_from`.
         */
        duration?: BillUntil.Duration;

        /**
         * End the prebilled period at a precise integer timestamp, starting from the Unix epoch.
         */
        timestamp?: number;

        /**
         * Select one of several ways to pass the `bill_until` value.
         */
        type: BillUntil.Type;
      }

      export namespace BillUntil {
        export interface AmendmentEnd {
          /**
           * The position of the amendment in the `amendments` array at which prebilling should end. Indexes start from 0 and must be less than the total number of supplied amendments.
           */
          index: number;
        }

        export interface Duration {
          /**
           * Specifies a type of interval unit. Either `day`, `week`, `month` or `year`.
           */
          interval: Duration.Interval;

          /**
           * The number of intervals, as an whole number greater than 0. Stripe multiplies this by the interval type to get the overall duration.
           */
          interval_count: number;
        }

        export type Type =
          | 'amendment_end'
          | 'duration'
          | 'schedule_end'
          | 'timestamp'
          | OtherString;

        export namespace Duration {
          export type Interval =
            | 'day'
            | 'month'
            | 'week'
            | 'year'
            | OtherString;
        }
      }
    }
  }

  export namespace SubscriptionDetails {
    export interface BillingCycleAnchor {
      /**
       * A Unix timestamp to use as the subscription's billing cycle anchor in the preview. For a new subscription, the timestamp must be in the future. For an existing subscription, the timestamp must be within one price interval of the current time. If the existing subscription has multiple items, Stripe considers the smallest interval among the recurring prices in the preview. Only valid when `type` is `timestamp`.
       */
      timestamp?: number;

      /**
       * Determines how the subscription's billing cycle anchor behaves for the invoice preview.
       */
      type: BillingCycleAnchor.Type;
    }

    export interface BillingMode {
      /**
       * Configure behavior for flexible billing mode.
       */
      flexible?: BillingMode.Flexible;

      /**
       * Controls the calculation and orchestration of prorations and invoices for subscriptions. If no value is passed, the default is `flexible`.
       */
      type: BillingMode.Type;
    }

    export interface BillingSchedule {
      /**
       * Configure billing schedule differently for individual subscription items.
       */
      applies_to?: Array<BillingSchedule.AppliesTo>;

      /**
       * The end date for the billing schedule. You must not set this earlier than current period end for every applicable subscription item.
       */
      bill_until?: BillingSchedule.BillUntil;

      /**
       * Specify a key for the billing schedule. Must be unique to this field, alphanumeric, and up to 200 characters. If not provided, a unique key will be generated.
       */
      key?: string;
    }

    export type CancelAt =
      | 'max_billed_until'
      | 'max_period_end'
      | 'min_period_end'
      | OtherString;

    export interface Item {
      /**
       * Define thresholds at which an invoice will be sent, and the subscription advanced to a new billing period. Pass an empty string to remove previously-defined thresholds.
       */
      billing_thresholds?: Emptyable<Item.BillingThresholds>;

      /**
       * Delete all usage for a given subscription item. You must pass this when deleting a usage records subscription item. `clear_usage` has no effect if the plan has a billing meter attached.
       */
      clear_usage?: boolean;

      /**
       * The trial offer to apply to this subscription item.
       */
      current_trial?: Item.CurrentTrial;

      /**
       * A flag that, if set to `true`, will delete the specified item.
       */
      deleted?: boolean;

      /**
       * The coupons to redeem into discounts for the subscription item.
       */
      discounts?: Emptyable<Array<Item.Discount>>;

      /**
       * Subscription item to update. If you omit `id`, the API adds a new subscription item rather than updating the existing one. See [Changing a subscription's price](https://docs.stripe.com/billing/subscriptions/change-price#changing).
       */
      id?: string;

      /**
       * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
       */
      metadata?: Emptyable<MetadataParam>;

      /**
       * Plan ID for this item, as a string.
       */
      plan?: string;

      /**
       * The ID of the price object. You can use either `price` or `price_data`, but not both, to set or change this item's price. If you're updating an existing item without changing its price, omit both. When changing a subscription item's price, `quantity` is set to 1 unless a `quantity` parameter is provided.
       */
      price?: string;

      /**
       * Data used to generate a new [Price](https://docs.stripe.com/api/prices) object inline. You can use either `price` or `price_data`, but not both, to set or change this item's price. If you're updating an existing item without changing its price, omit both.
       */
      price_data?: Item.PriceData;

      /**
       * Quantity for this item.
       */
      quantity?: number;

      /**
       * A list of [Tax Rate](https://docs.stripe.com/api/tax_rates) ids. These Tax Rates will override the [`default_tax_rates`](https://docs.stripe.com/api/subscriptions/create#create_subscription-default_tax_rates) on the Subscription. When updating, pass an empty string to remove previously-defined tax rates.
       */
      tax_rates?: Emptyable<Array<string>>;
    }

    export interface Pause {
      /**
       * Controls what to bill for when pausing the subscription.
       */
      bill_for?: Pause.BillFor;

      /**
       * Determines how to handle debits and credits when pausing. Defaults to `pending_invoice_item`.
       */
      invoicing_behavior?: Pause.InvoicingBehavior;

      /**
       * The type of pause to apply. Defaults to `subscription`.
       */
      type?: Pause.Type;
    }

    export interface Prebilling {
      /**
       * This is used to determine the number of billing cycles to prebill.
       */
      iterations: number;
    }

    export type ProrationBehavior =
      | 'always_invoice'
      | 'create_prorations'
      | 'none'
      | OtherString;

    export namespace BillingCycleAnchor {
      export type Type = 'now' | 'timestamp' | 'unchanged' | OtherString;
    }

    export namespace BillingMode {
      export interface Flexible {
        /**
         * Controls how invoices and invoice items display proration amounts and discount amounts.
         */
        proration_discounts?: Flexible.ProrationDiscounts;
      }

      export type Type = 'classic' | 'flexible' | OtherString;

      export namespace Flexible {
        export type ProrationDiscounts = 'included' | 'itemized' | OtherString;
      }
    }

    export namespace BillingSchedule {
      export interface AppliesTo {
        /**
         * The ID of the price object.
         */
        price?: string;

        /**
         * Controls which subscription items the billing schedule applies to.
         */
        type: 'price';
      }

      export interface BillUntil {
        /**
         * Specifies the billing period.
         */
        duration?: BillUntil.Duration;

        /**
         * The end date of the billing schedule.
         */
        timestamp?: number;

        /**
         * Describes how the billing schedule will determine the end date. Either `duration` or `timestamp`.
         */
        type: BillUntil.Type;
      }

      export namespace BillUntil {
        export interface Duration {
          /**
           * Specifies billing duration. Either `day`, `week`, `month` or `year`.
           */
          interval: Duration.Interval;

          /**
           * The multiplier applied to the interval.
           */
          interval_count?: number;
        }

        export type Type = 'duration' | 'timestamp' | OtherString;

        export namespace Duration {
          export type Interval =
            | 'day'
            | 'month'
            | 'week'
            | 'year'
            | OtherString;
        }
      }
    }

    export namespace Item {
      export interface BillingThresholds {
        /**
         * Number of units that meets the billing threshold to advance the subscription to a new billing period (e.g., it takes 10 $5 units to meet a $50 [monetary threshold](https://docs.stripe.com/api/subscriptions/update#update_subscription-billing_thresholds-amount_gte))
         */
        usage_gte: number;
      }

      export interface CurrentTrial {
        /**
         * Unix timestamp representing the end of the trial offer period. Required when the trial offer has `duration.type=timestamp`. Cannot be specified when `duration.type=relative`.
         */
        trial_end?: number;

        /**
         * The ID of the trial offer to apply to the subscription item.
         */
        trial_offer: string;
      }

      export interface Discount {
        /**
         * ID of the coupon to create a new discount for.
         */
        coupon?: string;

        /**
         * ID of an existing discount on the object (or one of its ancestors) to reuse.
         */
        discount?: string;

        /**
         * Details to determine how long the discount should be applied for.
         */
        discount_end?: Discount.DiscountEnd;

        /**
         * ID of the promotion code to create a new discount for.
         */
        promotion_code?: string;

        /**
         * Settings for discount application including service period anchoring.
         */
        settings?: Discount.Settings;
      }

      export interface PriceData {
        /**
         * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
         */
        currency: string;

        /**
         * The ID of the [Product](https://docs.stripe.com/api/products) that this [Price](https://docs.stripe.com/api/prices) will belong to.
         */
        product: string;

        /**
         * The recurring components of a price such as `interval` and `interval_count`.
         */
        recurring: PriceData.Recurring;

        /**
         * Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-categories-tax-behavior#setting-a-default-tax-behavior-(recommended)) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.
         */
        tax_behavior?: PriceData.TaxBehavior;

        /**
         * A positive integer in cents (or local equivalent) (or 0 for a free price) representing how much to charge.
         */
        unit_amount?: number;

        /**
         * Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.
         */
        unit_amount_decimal?: Decimal;
      }

      export namespace Discount {
        export interface DiscountEnd {
          /**
           * Time span for the redeemed discount.
           */
          duration?: DiscountEnd.Duration;

          /**
           * A precise Unix timestamp for the discount to end. Must be in the future.
           */
          timestamp?: number;

          /**
           * The type of calculation made to determine when the discount ends.
           */
          type: DiscountEnd.Type;
        }

        export interface Settings {
          /**
           * Configures service period cycle anchoring.
           */
          service_period_anchor_config?: Settings.ServicePeriodAnchorConfig;

          /**
           * The start date of the discount's service period when applying a coupon or promotion code with a service period duration. Defaults to `now` if omitted.
           */
          start_date?: Settings.StartDate;
        }

        export namespace DiscountEnd {
          export interface Duration {
            /**
             * Specifies a type of interval unit. Either `day`, `week`, `month` or `year`.
             */
            interval: Duration.Interval;

            /**
             * The number of intervals, as an whole number greater than 0. Stripe multiplies this by the interval type to get the overall duration.
             */
            interval_count: number;
          }

          export type Type = 'duration' | 'timestamp' | OtherString;

          export namespace Duration {
            export type Interval =
              | 'day'
              | 'month'
              | 'week'
              | 'year'
              | OtherString;
          }
        }

        export namespace Settings {
          export interface ServicePeriodAnchorConfig {
            /**
             * Anchor the service period to a custom date. Type must be `custom` to specify.
             */
            custom?: ServicePeriodAnchorConfig.Custom;

            /**
             * The type of service period anchor config. Defaults to `subscription_service_cycle_anchor` if omitted.
             */
            type?: ServicePeriodAnchorConfig.Type;
          }

          export type StartDate =
            | 'current_period_end'
            | 'current_period_start'
            | 'now'
            | OtherString;

          export namespace ServicePeriodAnchorConfig {
            export interface Custom {
              /**
               * The day of the month the anchor should be. Ranges from 1 to 31.
               */
              day_of_month: number;

              /**
               * The hour of the day the anchor should be. Ranges from 0 to 23.
               */
              hour?: number;

              /**
               * The minute of the hour the anchor should be. Ranges from 0 to 59.
               */
              minute?: number;

              /**
               * The month to start full cycle periods. Ranges from 1 to 12.
               */
              month?: number;

              /**
               * The second of the minute the anchor should be. Ranges from 0 to 59.
               */
              second?: number;
            }

            export type Type =
              | 'custom'
              | 'subscription_service_cycle_anchor'
              | OtherString;
          }
        }
      }

      export namespace PriceData {
        export interface Recurring {
          /**
           * Specifies billing frequency. Either `day`, `week`, `month` or `year`.
           */
          interval: Recurring.Interval;

          /**
           * The number of intervals between subscription billings. For example, `interval=month` and `interval_count=3` bills every 3 months. Maximum of three years interval allowed (3 years, 36 months, or 156 weeks).
           */
          interval_count?: number;
        }

        export type TaxBehavior =
          | 'exclusive'
          | 'inclusive'
          | 'unspecified'
          | OtherString;

        export namespace Recurring {
          export type Interval =
            | 'day'
            | 'month'
            | 'week'
            | 'year'
            | OtherString;
        }
      }
    }

    export namespace Pause {
      export interface BillFor {
        /**
         * Controls when to bill for metered usage in the current period. Defaults to `{ type: "now" }`.
         */
        outstanding_usage_through?: BillFor.OutstandingUsageThrough;

        /**
         * Controls when to credit for unused time on licensed items. Defaults to `{ type: "now" }`.
         */
        unused_time_from?: BillFor.UnusedTimeFrom;
      }

      export type InvoicingBehavior =
        | 'invoice'
        | 'pending_invoice_item'
        | OtherString;

      export type Type = 'subscription' | OtherString;

      export namespace BillFor {
        export interface OutstandingUsageThrough {
          /**
           * When to bill metered usage in the current period.
           */
          type: OutstandingUsageThrough.Type;
        }

        export interface UnusedTimeFrom {
          /**
           * When to credit for unused time.
           */
          type: UnusedTimeFrom.Type;
        }

        export namespace OutstandingUsageThrough {
          export type Type = 'none' | 'now' | OtherString;
        }

        export namespace UnusedTimeFrom {
          export type Type =
            | 'item_current_period_start'
            | 'none'
            | 'now'
            | OtherString;
        }
      }
    }
  }
}
export interface InvoiceDetachPaymentParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * The ID of the PaymentIntent to detach from the invoice.
   */
  payment_intent?: string;
}
export interface InvoiceFinalizeInvoiceParams {
  /**
   * Controls whether Stripe performs [automatic collection](https://docs.stripe.com/invoicing/integration/automatic-advancement-collection) of the invoice. If `false`, the invoice's state doesn't automatically advance without an explicit action.
   */
  auto_advance?: boolean;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface InvoiceListLineItemsParams extends PaginationParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface InvoiceMarkUncollectibleParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface InvoicePayParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * In cases where the source used to pay the invoice has insufficient funds, passing `forgive=true` controls whether a charge should be attempted for the full amount available on the source, up to the amount to fully pay the invoice. This effectively forgives the difference between the amount available on the source and the amount due.
   *
   * Passing `forgive=false` will fail the charge if the source hasn't been pre-funded with the right amount. An example for this case is with ACH Credit Transfers and wires: if the amount wired is less than the amount due by a small amount, you might want to forgive the difference. Defaults to `false`.
   */
  forgive?: boolean;

  /**
   * ID of the mandate to be used for this invoice. It must correspond to the payment method used to pay the invoice, including the payment_method param or the invoice's default_payment_method or default_source, if set.
   */
  mandate?: Emptyable<string>;

  /**
   * Indicates if a customer is on or off-session while an invoice payment is attempted. Defaults to `true` (off-session).
   */
  off_session?: boolean;

  /**
   * Boolean representing whether an invoice is paid outside of Stripe. This will result in no charge being made. Defaults to `false`.
   */
  paid_out_of_band?: boolean;

  /**
   * A PaymentMethod to be charged. The PaymentMethod must be the ID of a PaymentMethod belonging to the customer associated with the invoice being paid.
   */
  payment_method?: string;

  /**
   * A payment source to be charged. The source must be the ID of a source belonging to the customer associated with the invoice being paid.
   */
  source?: string;
}
export interface InvoiceRemoveLinesParams {
  /**
   * The line items to remove.
   */
  lines: Array<InvoiceRemoveLinesParams.Line>;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  invoice_metadata?: Emptyable<{
    [key: string]: string;
  }>;
}
export namespace InvoiceRemoveLinesParams {
  export interface Line {
    /**
     * Either `delete` or `unassign`. Deleted line items are permanently deleted. Unassigned line items can be reassigned to an invoice.
     */
    behavior: Line.Behavior;

    /**
     * ID of an existing line item to remove from this invoice.
     */
    id: string;
  }

  export namespace Line {
    export type Behavior = 'delete' | 'unassign' | OtherString;
  }
}
export interface InvoiceSearchParams {
  /**
   * The search query string. See [search query language](https://docs.stripe.com/search#search-query-language) and the list of supported [query fields for invoices](https://docs.stripe.com/search#query-fields-for-invoices).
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
export interface InvoiceSendInvoiceParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface InvoiceSerializeBatchAddLinesParams {}
export interface InvoiceSerializeBatchCreateParams {}
export interface InvoiceSerializeBatchCreatePreviewParams {}
export interface InvoiceSerializeBatchDeleteParams {}
export interface InvoiceSerializeBatchFinalizeInvoiceParams {}
export interface InvoiceSerializeBatchMarkUncollectibleParams {}
export interface InvoiceSerializeBatchPayParams {}
export interface InvoiceSerializeBatchRemoveLinesParams {}
export interface InvoiceSerializeBatchSendInvoiceParams {}
export interface InvoiceSerializeBatchUpdateParams {}
export interface InvoiceSerializeBatchUpdateLineItemParams {}
export interface InvoiceSerializeBatchUpdateLinesParams {}
export interface InvoiceSerializeBatchVoidInvoiceParams {}
export interface InvoiceUpdateLinesParams {
  /**
   * The line items to update.
   */
  lines: Array<InvoiceUpdateLinesParams.Line>;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`. For [type=subscription](https://docs.stripe.com/api/invoices/line_item#invoice_line_item_object-type) line items, the incoming metadata specified on the request is directly used to set this value, in contrast to [type=invoiceitem](api/invoices/line_item#invoice_line_item_object-type) line items, where any existing metadata on the invoice line is merged with the incoming data.
   */
  invoice_metadata?: Emptyable<{
    [key: string]: string;
  }>;
}
export namespace InvoiceUpdateLinesParams {
  export interface Line {
    /**
     * The integer amount in cents (or local equivalent) of the charge to be applied to the upcoming invoice. If you want to apply a credit to the customer's account, pass a negative amount.
     */
    amount?: number;

    /**
     * An arbitrary string which you can attach to the invoice item. The description is displayed in the invoice for easy tracking.
     */
    description?: string;

    /**
     * Controls whether discounts apply to this line item. Defaults to false for prorations or negative line items, and true for all other line items. Cannot be set to true for prorations.
     */
    discountable?: boolean;

    /**
     * The coupons, promotion codes & existing discounts which apply to the line item. Item discounts are applied before invoice discounts. Pass an empty string to remove previously-defined discounts.
     */
    discounts?: Emptyable<Array<Line.Discount>>;

    /**
     * ID of an existing line item on the invoice.
     */
    id: string;

    /**
     * The IDs of the margins to apply to the line item. When set, the `default_margins` on the invoice do not apply to this line item.
     */
    margins?: Emptyable<Array<string>>;

    /**
     * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`. For [type=subscription](https://docs.stripe.com/api/invoices/line_item#invoice_line_item_object-type) line items, the incoming metadata specified on the request is directly used to set this value, in contrast to [type=invoiceitem](api/invoices/line_item#invoice_line_item_object-type) line items, where any existing metadata on the invoice line is merged with the incoming data.
     */
    metadata?: Emptyable<MetadataParam>;

    /**
     * The period associated with this invoice item. When set to different values, the period will be rendered on the invoice. If you have [Stripe Revenue Recognition](https://docs.stripe.com/revenue-recognition) enabled, the period will be used to recognize and defer revenue. See the [Revenue Recognition documentation](https://docs.stripe.com/revenue-recognition/methodology/subscriptions-and-invoicing) for details.
     */
    period?: Line.Period;

    /**
     * Data used to generate a new [Price](https://docs.stripe.com/api/prices) object inline.
     */
    price_data?: Line.PriceData;

    /**
     * The pricing information for the invoice item.
     */
    pricing?: Line.Pricing;

    /**
     * Non-negative integer. The quantity of units for the line item. Use `quantity_decimal` instead to provide decimal precision. This field will be deprecated in favor of `quantity_decimal` in a future version.
     */
    quantity?: number;

    /**
     * Non-negative decimal with at most 12 decimal places. The quantity of units for the line item.
     */
    quantity_decimal?: Decimal;

    /**
     * A list of up to 20 tax amounts for this line item. This can be useful if you calculate taxes on your own or use a third-party to calculate them. You cannot set tax amounts if any line item has [tax_rates](https://docs.stripe.com/api/invoices/line_item#invoice_line_item_object-tax_rates) or if the invoice has [default_tax_rates](https://docs.stripe.com/api/invoices/object#invoice_object-default_tax_rates) or uses [automatic tax](https://docs.stripe.com/tax/invoicing). Pass an empty string to remove previously defined tax amounts.
     */
    tax_amounts?: Emptyable<Array<Line.TaxAmount>>;

    /**
     * The tax rates which apply to the line item. When set, the `default_tax_rates` on the invoice do not apply to this line item. Pass an empty string to remove previously-defined tax rates.
     */
    tax_rates?: Emptyable<Array<string>>;
  }

  export namespace Line {
    export interface Discount {
      /**
       * ID of the coupon to create a new discount for.
       */
      coupon?: string;

      /**
       * ID of an existing discount on the object (or one of its ancestors) to reuse.
       */
      discount?: string;

      /**
       * Details to determine how long the discount should be applied for.
       */
      discount_end?: Discount.DiscountEnd;

      /**
       * ID of the promotion code to create a new discount for.
       */
      promotion_code?: string;
    }

    export interface Period {
      /**
       * The end of the period, which must be greater than or equal to the start. This value is inclusive.
       */
      end: number;

      /**
       * The start of the period. This value is inclusive.
       */
      start: number;
    }

    export interface PriceData {
      /**
       * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
       */
      currency: string;

      /**
       * The ID of the [Product](https://docs.stripe.com/api/products) that this [Price](https://docs.stripe.com/api/prices) will belong to. One of `product` or `product_data` is required.
       */
      product?: string;

      /**
       * Data used to generate a new [Product](https://docs.stripe.com/api/products) object inline. One of `product` or `product_data` is required.
       */
      product_data?: PriceData.ProductData;

      /**
       * Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-categories-tax-behavior#setting-a-default-tax-behavior-(recommended)) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.
       */
      tax_behavior?: PriceData.TaxBehavior;

      /**
       * A non-negative integer in cents (or local equivalent) representing how much to charge. One of `unit_amount` or `unit_amount_decimal` is required.
       */
      unit_amount?: number;

      /**
       * Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.
       */
      unit_amount_decimal?: Decimal;
    }

    export interface Pricing {
      /**
       * The ID of the price object.
       */
      price?: string;
    }

    export interface TaxAmount {
      /**
       * The amount, in cents (or local equivalent), of the tax.
       */
      amount: number;

      /**
       * Data to find or create a TaxRate object.
       *
       * Stripe automatically creates or reuses a TaxRate object for each tax amount. If the `tax_rate_data` exactly matches a previous value, Stripe will reuse the TaxRate object. TaxRate objects created automatically by Stripe are immediately archived, do not appear in the line item's `tax_rates`, and cannot be directly added to invoices, payments, or line items.
       */
      tax_rate_data: TaxAmount.TaxRateData;

      /**
       * The reasoning behind this tax, for example, if the product is tax exempt.
       */
      taxability_reason?: TaxAmount.TaxabilityReason;

      /**
       * The amount on which tax is calculated, in cents (or local equivalent).
       */
      taxable_amount: number;
    }

    export namespace Discount {
      export interface DiscountEnd {
        /**
         * Time span for the redeemed discount.
         */
        duration?: DiscountEnd.Duration;

        /**
         * A precise Unix timestamp for the discount to end. Must be in the future.
         */
        timestamp?: number;

        /**
         * The type of calculation made to determine when the discount ends.
         */
        type: DiscountEnd.Type;
      }

      export namespace DiscountEnd {
        export interface Duration {
          /**
           * Specifies a type of interval unit. Either `day`, `week`, `month` or `year`.
           */
          interval: Duration.Interval;

          /**
           * The number of intervals, as an whole number greater than 0. Stripe multiplies this by the interval type to get the overall duration.
           */
          interval_count: number;
        }

        export type Type = 'duration' | 'timestamp' | OtherString;

        export namespace Duration {
          export type Interval =
            | 'day'
            | 'month'
            | 'week'
            | 'year'
            | OtherString;
        }
      }
    }

    export namespace PriceData {
      export interface ProductData {
        /**
         * The product's description, meant to be displayable to the customer. Use this field to optionally store a long form explanation of the product being sold for your own rendering purposes.
         */
        description?: string;

        /**
         * A list of up to 8 URLs of images for this product, meant to be displayable to the customer.
         */
        images?: Array<string>;

        /**
         * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
         */
        metadata?: MetadataParam;

        /**
         * The product's name, meant to be displayable to the customer.
         */
        name: string;

        /**
         * A [tax code](https://docs.stripe.com/tax/tax-categories) ID.
         */
        tax_code?: string;

        /**
         * Tax details for this product, including the [tax code](https://docs.stripe.com/tax/tax-codes) and an optional performance location.
         */
        tax_details?: ProductData.TaxDetails;

        /**
         * A label that represents units of this product. When set, this will be included in customers' receipts, invoices, Checkout, and the customer portal.
         */
        unit_label?: string;
      }

      export type TaxBehavior =
        | 'exclusive'
        | 'inclusive'
        | 'unspecified'
        | OtherString;

      export namespace ProductData {
        export interface TaxDetails {
          /**
           * A tax location ID. Depending on the [tax code](https://docs.stripe.com/tax/tax-for-tickets/reference/tax-location-performance), this is required, optional, or not supported.
           */
          performance_location?: string;

          /**
           * A [tax code](https://docs.stripe.com/tax/tax-categories) ID.
           */
          tax_code?: Emptyable<string>;
        }
      }
    }

    export namespace TaxAmount {
      export interface TaxRateData {
        /**
         * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
         */
        country?: string;

        /**
         * An arbitrary string attached to the tax rate for your internal use only. It will not be visible to your customers.
         */
        description?: string;

        /**
         * The display name of the tax rate, which will be shown to users.
         */
        display_name: string;

        /**
         * This specifies if the tax rate is inclusive or exclusive.
         */
        inclusive: boolean;

        /**
         * The jurisdiction for the tax rate. You can use this label field for tax reporting purposes. It also appears on your customer's invoice.
         */
        jurisdiction?: string;

        /**
         * The level of the jurisdiction that imposes this tax rate.
         */
        jurisdiction_level?: TaxRateData.JurisdictionLevel;

        /**
         * The statutory tax rate percent. This field accepts decimal values between 0 and 100 inclusive with at most 4 decimal places. To accommodate fixed-amount taxes, set the percentage to zero. Stripe will not display zero percentages on the invoice unless the `amount` of the tax is also zero.
         */
        percentage: number;

        /**
         * [ISO 3166-2 subdivision code](https://en.wikipedia.org/wiki/ISO_3166-2:US), without country prefix. For example, "NY" for New York, United States.
         */
        state?: string;

        /**
         * The high-level tax type, such as `vat` or `sales_tax`.
         */
        tax_type?: TaxRateData.TaxType;
      }

      export type TaxabilityReason =
        | 'customer_exempt'
        | 'not_collecting'
        | 'not_subject_to_tax'
        | 'not_supported'
        | 'portion_product_exempt'
        | 'portion_reduced_rated'
        | 'portion_standard_rated'
        | 'product_exempt'
        | 'product_exempt_holiday'
        | 'proportionally_rated'
        | 'reduced_rated'
        | 'reverse_charge'
        | 'standard_rated'
        | 'taxable_basis_reduced'
        | 'zero_rated'
        | OtherString;

      export namespace TaxRateData {
        export type JurisdictionLevel =
          | 'city'
          | 'country'
          | 'county'
          | 'district'
          | 'multiple'
          | 'state'
          | OtherString;

        export type TaxType =
          | 'admissions_tax'
          | 'amusement_tax'
          | 'attendance_tax'
          | 'communications_tax'
          | 'digital_excise_tax'
          | 'entertainment_tax'
          | 'get_fund'
          | 'gross_receipts_tax'
          | 'gst'
          | 'hospitality_tax'
          | 'hst'
          | 'igst'
          | 'jct'
          | 'lease_tax'
          | 'luxury_tax'
          | 'mass_transit_parking_tax'
          | 'nhil'
          | 'parking_tax'
          | 'pst'
          | 'qst'
          | 'resort_tax'
          | 'retail_delivery_fee'
          | 'rst'
          | 'sales_tax'
          | 'service_tax'
          | 'tourism_tax'
          | 'utility_users_tax'
          | 'vat'
          | OtherString;
      }
    }
  }
}
export interface InvoiceUpdateLineItemParams {
  /**
   * The integer amount in cents (or local equivalent) of the charge to be applied to the upcoming invoice. If you want to apply a credit to the customer's account, pass a negative amount.
   */
  amount?: number;

  /**
   * An arbitrary string which you can attach to the invoice item. The description is displayed in the invoice for easy tracking.
   */
  description?: string;

  /**
   * Controls whether discounts apply to this line item. Defaults to false for prorations or negative line items, and true for all other line items. Cannot be set to true for prorations.
   */
  discountable?: boolean;

  /**
   * The coupons, promotion codes & existing discounts which apply to the line item. Item discounts are applied before invoice discounts. Pass an empty string to remove previously-defined discounts.
   */
  discounts?: Emptyable<Array<InvoiceUpdateLineItemParams.Discount>>;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * The IDs of the margins to apply to the line item. When set, the `default_margins` on the invoice do not apply to this line item.
   */
  margins?: Emptyable<Array<string>>;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`. For [type=subscription](https://docs.stripe.com/api/invoices/line_item) line items, the incoming metadata specified on the request is directly used to set this value, in contrast to [type=invoiceitem](https://docs.stripe.com/api/invoices/line_item) line items, where any existing metadata on the invoice line is merged with the incoming data.
   */
  metadata?: Emptyable<MetadataParam>;

  /**
   * The period associated with this invoice item. When set to different values, the period will be rendered on the invoice. If you have [Stripe Revenue Recognition](https://docs.stripe.com/revenue-recognition) enabled, the period will be used to recognize and defer revenue. See the [Revenue Recognition documentation](https://docs.stripe.com/revenue-recognition/methodology/subscriptions-and-invoicing) for details.
   */
  period?: InvoiceUpdateLineItemParams.Period;

  /**
   * Data used to generate a new [Price](https://docs.stripe.com/api/prices) object inline.
   */
  price_data?: InvoiceUpdateLineItemParams.PriceData;

  /**
   * The pricing information for the invoice item.
   */
  pricing?: InvoiceUpdateLineItemParams.Pricing;

  /**
   * Non-negative integer. The quantity of units for the line item. Use `quantity_decimal` instead to provide decimal precision. This field will be deprecated in favor of `quantity_decimal` in a future version.
   */
  quantity?: number;

  /**
   * Non-negative decimal with at most 12 decimal places. The quantity of units for the line item.
   */
  quantity_decimal?: Decimal;

  /**
   * A list of up to 20 tax amounts for this line item. This can be useful if you calculate taxes on your own or use a third-party to calculate them. You cannot set tax amounts if any line item has [tax_rates](https://docs.stripe.com/api/invoices/line_item#invoice_line_item_object-tax_rates) or if the invoice has [default_tax_rates](https://docs.stripe.com/api/invoices/object#invoice_object-default_tax_rates) or uses [automatic tax](https://docs.stripe.com/tax/invoicing). Pass an empty string to remove previously defined tax amounts.
   */
  tax_amounts?: Emptyable<Array<InvoiceUpdateLineItemParams.TaxAmount>>;

  /**
   * The tax rates which apply to the line item. When set, the `default_tax_rates` on the invoice do not apply to this line item. Pass an empty string to remove previously-defined tax rates.
   */
  tax_rates?: Emptyable<Array<string>>;
}
export namespace InvoiceUpdateLineItemParams {
  export interface Discount {
    /**
     * ID of the coupon to create a new discount for.
     */
    coupon?: string;

    /**
     * ID of an existing discount on the object (or one of its ancestors) to reuse.
     */
    discount?: string;

    /**
     * Details to determine how long the discount should be applied for.
     */
    discount_end?: Discount.DiscountEnd;

    /**
     * ID of the promotion code to create a new discount for.
     */
    promotion_code?: string;
  }

  export interface Period {
    /**
     * The end of the period, which must be greater than or equal to the start. This value is inclusive.
     */
    end: number;

    /**
     * The start of the period. This value is inclusive.
     */
    start: number;
  }

  export interface PriceData {
    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    currency: string;

    /**
     * The ID of the [Product](https://docs.stripe.com/api/products) that this [Price](https://docs.stripe.com/api/prices) will belong to. One of `product` or `product_data` is required.
     */
    product?: string;

    /**
     * Data used to generate a new [Product](https://docs.stripe.com/api/products) object inline. One of `product` or `product_data` is required.
     */
    product_data?: PriceData.ProductData;

    /**
     * Only required if a [default tax behavior](https://docs.stripe.com/tax/products-prices-tax-categories-tax-behavior#setting-a-default-tax-behavior-(recommended)) was not provided in the Stripe Tax settings. Specifies whether the price is considered inclusive of taxes or exclusive of taxes. One of `inclusive`, `exclusive`, or `unspecified`. Once specified as either `inclusive` or `exclusive`, it cannot be changed.
     */
    tax_behavior?: PriceData.TaxBehavior;

    /**
     * A non-negative integer in cents (or local equivalent) representing how much to charge. One of `unit_amount` or `unit_amount_decimal` is required.
     */
    unit_amount?: number;

    /**
     * Same as `unit_amount`, but accepts a decimal value in cents (or local equivalent) with at most 12 decimal places. Only one of `unit_amount` and `unit_amount_decimal` can be set.
     */
    unit_amount_decimal?: Decimal;
  }

  export interface Pricing {
    /**
     * The ID of the price object.
     */
    price?: string;
  }

  export interface TaxAmount {
    /**
     * The amount, in cents (or local equivalent), of the tax.
     */
    amount: number;

    /**
     * Data to find or create a TaxRate object.
     *
     * Stripe automatically creates or reuses a TaxRate object for each tax amount. If the `tax_rate_data` exactly matches a previous value, Stripe will reuse the TaxRate object. TaxRate objects created automatically by Stripe are immediately archived, do not appear in the line item's `tax_rates`, and cannot be directly added to invoices, payments, or line items.
     */
    tax_rate_data: TaxAmount.TaxRateData;

    /**
     * The reasoning behind this tax, for example, if the product is tax exempt.
     */
    taxability_reason?: TaxAmount.TaxabilityReason;

    /**
     * The amount on which tax is calculated, in cents (or local equivalent).
     */
    taxable_amount: number;
  }

  export namespace Discount {
    export interface DiscountEnd {
      /**
       * Time span for the redeemed discount.
       */
      duration?: DiscountEnd.Duration;

      /**
       * A precise Unix timestamp for the discount to end. Must be in the future.
       */
      timestamp?: number;

      /**
       * The type of calculation made to determine when the discount ends.
       */
      type: DiscountEnd.Type;
    }

    export namespace DiscountEnd {
      export interface Duration {
        /**
         * Specifies a type of interval unit. Either `day`, `week`, `month` or `year`.
         */
        interval: Duration.Interval;

        /**
         * The number of intervals, as an whole number greater than 0. Stripe multiplies this by the interval type to get the overall duration.
         */
        interval_count: number;
      }

      export type Type = 'duration' | 'timestamp' | OtherString;

      export namespace Duration {
        export type Interval = 'day' | 'month' | 'week' | 'year' | OtherString;
      }
    }
  }

  export namespace PriceData {
    export interface ProductData {
      /**
       * The product's description, meant to be displayable to the customer. Use this field to optionally store a long form explanation of the product being sold for your own rendering purposes.
       */
      description?: string;

      /**
       * A list of up to 8 URLs of images for this product, meant to be displayable to the customer.
       */
      images?: Array<string>;

      /**
       * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
       */
      metadata?: MetadataParam;

      /**
       * The product's name, meant to be displayable to the customer.
       */
      name: string;

      /**
       * A [tax code](https://docs.stripe.com/tax/tax-categories) ID.
       */
      tax_code?: string;

      /**
       * Tax details for this product, including the [tax code](https://docs.stripe.com/tax/tax-codes) and an optional performance location.
       */
      tax_details?: ProductData.TaxDetails;

      /**
       * A label that represents units of this product. When set, this will be included in customers' receipts, invoices, Checkout, and the customer portal.
       */
      unit_label?: string;
    }

    export type TaxBehavior =
      | 'exclusive'
      | 'inclusive'
      | 'unspecified'
      | OtherString;

    export namespace ProductData {
      export interface TaxDetails {
        /**
         * A tax location ID. Depending on the [tax code](https://docs.stripe.com/tax/tax-for-tickets/reference/tax-location-performance), this is required, optional, or not supported.
         */
        performance_location?: string;

        /**
         * A [tax code](https://docs.stripe.com/tax/tax-categories) ID.
         */
        tax_code?: Emptyable<string>;
      }
    }
  }

  export namespace TaxAmount {
    export interface TaxRateData {
      /**
       * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
       */
      country?: string;

      /**
       * An arbitrary string attached to the tax rate for your internal use only. It will not be visible to your customers.
       */
      description?: string;

      /**
       * The display name of the tax rate, which will be shown to users.
       */
      display_name: string;

      /**
       * This specifies if the tax rate is inclusive or exclusive.
       */
      inclusive: boolean;

      /**
       * The jurisdiction for the tax rate. You can use this label field for tax reporting purposes. It also appears on your customer's invoice.
       */
      jurisdiction?: string;

      /**
       * The level of the jurisdiction that imposes this tax rate.
       */
      jurisdiction_level?: TaxRateData.JurisdictionLevel;

      /**
       * The statutory tax rate percent. This field accepts decimal values between 0 and 100 inclusive with at most 4 decimal places. To accommodate fixed-amount taxes, set the percentage to zero. Stripe will not display zero percentages on the invoice unless the `amount` of the tax is also zero.
       */
      percentage: number;

      /**
       * [ISO 3166-2 subdivision code](https://en.wikipedia.org/wiki/ISO_3166-2:US), without country prefix. For example, "NY" for New York, United States.
       */
      state?: string;

      /**
       * The high-level tax type, such as `vat` or `sales_tax`.
       */
      tax_type?: TaxRateData.TaxType;
    }

    export type TaxabilityReason =
      | 'customer_exempt'
      | 'not_collecting'
      | 'not_subject_to_tax'
      | 'not_supported'
      | 'portion_product_exempt'
      | 'portion_reduced_rated'
      | 'portion_standard_rated'
      | 'product_exempt'
      | 'product_exempt_holiday'
      | 'proportionally_rated'
      | 'reduced_rated'
      | 'reverse_charge'
      | 'standard_rated'
      | 'taxable_basis_reduced'
      | 'zero_rated'
      | OtherString;

    export namespace TaxRateData {
      export type JurisdictionLevel =
        | 'city'
        | 'country'
        | 'county'
        | 'district'
        | 'multiple'
        | 'state'
        | OtherString;

      export type TaxType =
        | 'admissions_tax'
        | 'amusement_tax'
        | 'attendance_tax'
        | 'communications_tax'
        | 'digital_excise_tax'
        | 'entertainment_tax'
        | 'get_fund'
        | 'gross_receipts_tax'
        | 'gst'
        | 'hospitality_tax'
        | 'hst'
        | 'igst'
        | 'jct'
        | 'lease_tax'
        | 'luxury_tax'
        | 'mass_transit_parking_tax'
        | 'nhil'
        | 'parking_tax'
        | 'pst'
        | 'qst'
        | 'resort_tax'
        | 'retail_delivery_fee'
        | 'rst'
        | 'sales_tax'
        | 'service_tax'
        | 'tourism_tax'
        | 'utility_users_tax'
        | 'vat'
        | OtherString;
    }
  }
}
export interface InvoiceVoidInvoiceParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
