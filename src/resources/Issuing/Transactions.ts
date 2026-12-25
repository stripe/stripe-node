// File generated from our OpenAPI spec

import {StripeResource} from '../../StripeResource.js';
import {Authorization} from './Authorizations.js';
import {BalanceTransaction} from './../BalanceTransactions.js';
import {Card} from './Cards.js';
import {Cardholder} from './Cardholders.js';
import {Dispute} from './Disputes.js';
import {Settlement} from './Settlements.js';
import {Token} from './Tokens.js';
import {
  Emptyable,
  MetadataParam,
  PaginationParams,
  RangeQueryParam,
  OtherString,
  Metadata,
  Decimal,
} from '../../shared.js';
import {RequestOptions, ApiListPromise, Response} from '../../lib.js';

export class TransactionResource extends StripeResource {
  /**
   * Returns a list of Issuing Transaction objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.
   */
  list(
    params?: Issuing.TransactionListParams,
    options?: RequestOptions
  ): ApiListPromise<Transaction> {
    return this._makeRequest(
      'GET',
      '/v1/issuing/transactions',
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
   * Retrieves an Issuing Transaction object.
   */
  retrieve(
    id: string,
    params?: Issuing.TransactionRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<Transaction>> {
    return this._makeRequest(
      'GET',
      `/v1/issuing/transactions/${encodeURIComponent(id)}`,
      params,
      options,
      {
        responseSchema: {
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
      }
    ) as any;
  }
  /**
   * Updates the specified Issuing Transaction object by setting the values of the parameters passed. Any parameters not provided will be left unchanged.
   */
  update(
    id: string,
    params?: Issuing.TransactionUpdateParams,
    options?: RequestOptions
  ): Promise<Response<Transaction>> {
    return this._makeRequest(
      'POST',
      `/v1/issuing/transactions/${encodeURIComponent(id)}`,
      params,
      options,
      {
        responseSchema: {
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
      }
    ) as any;
  }
}
export interface Transaction {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'issuing.transaction';

  /**
   * The transaction amount, which will be reflected in your balance. This amount is in your currency and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).
   */
  amount: number;

  /**
   * Detailed breakdown of amount components. These amounts are denominated in `currency` and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).
   */
  amount_details: Transaction.AmountDetails | null;

  /**
   * Details about ATM activity, such as the ATM name and location. Present only for ATM transactions (MCC 6011) on supported networks; null otherwise.
   */
  atm_data?: Transaction.AtmData | null;

  /**
   * The `Authorization` object that led to this transaction.
   */
  authorization: string | Authorization | null;

  /**
   * ID of the [balance transaction](https://docs.stripe.com/api/balance_transactions) associated with this transaction.
   */
  balance_transaction: string | BalanceTransaction | null;

  /**
   * The card used to make this transaction.
   */
  card: string | Card;

  /**
   * The cardholder to whom this transaction belongs.
   */
  cardholder: string | Cardholder | null;

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created: number;

  /**
   * Array of onchain crypto transactions linked to this resource.
   */
  crypto_transactions?: Array<Transaction.CryptoTransaction> | null;

  /**
   * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
   */
  currency: string;

  /**
   * If you've disputed the transaction, the ID of the dispute.
   */
  dispute: string | Dispute | null;

  /**
   * Details about the credential used on this transaction, if flexed.
   */
  flexible_credential?: Transaction.FlexibleCredential | null;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * The amount that the merchant will receive, denominated in `merchant_currency` and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal). It will be different from `amount` if the merchant is taking payment in a different currency.
   */
  merchant_amount: number;

  /**
   * The exchange rate used by the network to convert the `merchant_amount` to `amount`. The `merchant_amount` multiplied with this rate will equal to the `amount`.
   */
  merchant_amount_exchange_rate?: number | null;

  /**
   * The currency with which the merchant is taking payment.
   */
  merchant_currency: string;

  merchant_data: Transaction.MerchantData;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
   */
  metadata: Metadata;

  /**
   * Details about the transaction, such as processing dates, set by the card network.
   */
  network_data: Transaction.NetworkData | null;

  /**
   * Additional purchase information that is optionally provided by the merchant.
   */
  purchase_details?: Transaction.PurchaseDetails | null;

  /**
   * Redaction status of this transaction. If the transaction is not redacted, this field will be null.
   */
  redaction?: Transaction.Redaction | null;

  /**
   * The ID of the [settlement](https://docs.stripe.com/api/issuing/settlements) to which this transaction belongs.
   */
  settlement?: string | Settlement | null;

  /**
   * Details about the transaction for settlement reconciliation.
   */
  settlement_details?: Transaction.SettlementDetails | null;

  /**
   * [Token](https://docs.stripe.com/api/issuing/tokens/object) object used for this transaction. If a network token was not used for this transaction, this field will be null.
   */
  token?: string | Token | null;

  /**
   * [Treasury](https://docs.stripe.com/api/treasury) details related to this transaction if it was created on a [FinancialAccount](/docs/api/treasury/financial_accounts
   */
  treasury?: Transaction.Treasury | null;

  /**
   * The nature of the transaction.
   */
  type: Transaction.Type;

  /**
   * The digital wallet used for this transaction. One of `apple_pay`, `google_pay`, or `samsung_pay`.
   */
  wallet: Transaction.Wallet | null;
}
export namespace Transaction {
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

  export interface FlexibleCredential {
    /**
     * The funding source of the secondary credential.
     */
    funding?: FlexibleCredential.Funding;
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
     * The network-provided acquirer reference number for this transaction, if available. Use this value for downstream operational workflows such as filing disputes with the card network.
     */
    acquirer_reference_number?: string | null;

    /**
     * The two-letter country code of the acquirer ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
     */
    acquiring_institution_country?: string | null;

    /**
     * Identifier assigned to the acquirer by the card network. Sometimes this value is not provided by the network; in this case, the value will be null.
     */
    acquiring_institution_id?: string | null;

    /**
     * A code created by Stripe which is shared with the merchant to validate the authorization. This field will be populated if the authorization message was approved. The code typically starts with the letter "S", followed by a six-digit number. For example, "S498162". Please note that the code is not guaranteed to be unique across authorizations.
     */
    authorization_code: string | null;

    /**
     * The date the transaction was processed by the card network. This can be different from the date the seller recorded the transaction depending on when the acquirer submits the transaction to the network.
     */
    processing_date: string | null;

    /**
     * Identifier assigned by the acquirer to track all messages related to this transaction.
     */
    retrieval_reference_number?: string | null;

    /**
     * The card network over which Stripe received the transaction. This field may differ from the associated card's primary network.
     */
    routed_network?: NetworkData.RoutedNetwork | null;

    /**
     * Mastercard identifier assigned by the card network for the transaction.
     */
    trace_id?: NetworkData.TraceId | null;

    /**
     * Unique identifier for the authorization assigned by the card network used to match subsequent messages, disputes, and transactions.
     */
    transaction_id: string | null;
  }

  export interface PurchaseDetails {
    /**
     * Fleet-specific information for transactions using Fleet cards.
     */
    fleet: PurchaseDetails.Fleet | null;

    /**
     * Information about the flight that was purchased with this transaction.
     */
    flight: PurchaseDetails.Flight | null;

    /**
     * Information about fuel that was purchased with this transaction.
     */
    fuel: PurchaseDetails.Fuel | null;

    /**
     * Information about the list of fuel items that were purchased with this transaction. Typically this information is received from the merchant after the authorization has been approved and the fuel dispensed.
     */
    fuels?: Array<PurchaseDetails.Fuels> | null;

    /**
     * Information about lodging that was purchased with this transaction.
     */
    lodging: PurchaseDetails.Lodging | null;

    /**
     * The line items in the purchase.
     */
    receipt: Array<PurchaseDetails.Receipt> | null;

    /**
     * A merchant-specific order number.
     */
    reference: string | null;
  }

  export interface Redaction {
    /**
     * Indicates whether this object and its related objects have been redacted or not.
     */
    status: Redaction.Status;
  }

  export interface SettlementDetails {
    /**
     * `merchant_amount` in the settlement currency.
     */
    amount: number | null;

    /**
     * Settlement currency.
     */
    currency: string | null;

    /**
     * Exchange rate used by the network to convert the `merchant_amount` to `settlement_details.amount`. The `merchant_amount` multiplied with this rate will equal to the `settlement_details.amount`.
     */
    exchange_rate: number | null;
  }

  export interface Treasury {
    /**
     * The Treasury [ReceivedCredit](https://docs.stripe.com/api/treasury/received_credits) representing this Issuing transaction if it is a refund
     */
    received_credit: string | null;

    /**
     * The Treasury [ReceivedDebit](https://docs.stripe.com/api/treasury/received_debits) representing this Issuing transaction if it is a capture
     */
    received_debit: string | null;
  }

  export type Type = 'capture' | 'refund' | OtherString;

  export type Wallet = 'apple_pay' | 'google_pay' | 'samsung_pay' | OtherString;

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

  export namespace FlexibleCredential {
    export type Funding = 'credit' | 'debit' | 'prepaid' | OtherString;
  }

  export namespace NetworkData {
    export type RoutedNetwork =
      | 'cirrus'
      | 'interlink'
      | 'maestro'
      | 'mastercard'
      | 'other'
      | 'plus'
      | 'visa'
      | OtherString;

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
       * The card network's record date for this transaction.
       */
      network_date: string | null;
    }
  }

  export namespace PurchaseDetails {
    export interface Fleet {
      /**
       * Answers to prompts presented to cardholder at point of sale.
       */
      cardholder_prompt_data: Fleet.CardholderPromptData | null;

      /**
       * The type of purchase. One of `fuel_purchase`, `non_fuel_purchase`, or `fuel_and_non_fuel_purchase`.
       */
      purchase_type: string | null;

      /**
       * More information about the total amount. This information is not guaranteed to be accurate as some merchants may provide unreliable data.
       */
      reported_breakdown: Fleet.ReportedBreakdown | null;

      /**
       * The type of fuel service. One of `non_fuel_transaction`, `full_service`, or `self_service`.
       */
      service_type: string | null;
    }

    export interface Flight {
      /**
       * The time that the flight departed.
       */
      departure_at: number | null;

      /**
       * The name of the passenger.
       */
      passenger_name: string | null;

      /**
       * Whether the ticket is refundable.
       */
      refundable: boolean | null;

      /**
       * The legs of the trip.
       */
      segments: Array<Flight.Segment> | null;

      /**
       * The travel agency that issued the ticket.
       */
      travel_agency: string | null;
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
       * The type of fuel that was purchased. One of `diesel`, `unleaded_plus`, `unleaded_regular`, `unleaded_super`, or `other`.
       */
      type: string;

      /**
       * The units for `quantity_decimal`. One of `charging_minute`, `imperial_gallon`, `kilogram`, `kilowatt_hour`, `liter`, `pound`, `us_gallon`, or `other`.
       */
      unit: string;

      /**
       * The cost in cents per each unit of fuel, represented as a decimal string with at most 12 decimal places.
       */
      unit_cost_decimal: Decimal;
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
       * The type of fuel that was purchased. One of `diesel`, `unleaded_plus`, `unleaded_regular`, `unleaded_super`, or `other`.
       */
      type: string;

      /**
       * The units for `quantity_decimal`. One of `charging_minute`, `imperial_gallon`, `kilogram`, `kilowatt_hour`, `liter`, `pound`, `us_gallon`, or `other`.
       */
      unit: string;

      /**
       * The cost in cents per each unit of fuel, represented as a decimal string with at most 12 decimal places.
       */
      unit_cost_decimal: Decimal;
    }

    export interface Lodging {
      /**
       * The time of checking into the lodging.
       */
      check_in_at: number | null;

      /**
       * The number of nights stayed at the lodging.
       */
      nights: number | null;
    }

    export interface Receipt {
      /**
       * The description of the item. The maximum length of this field is 26 characters.
       */
      description: string | null;

      /**
       * The quantity of the item.
       */
      quantity: number | null;

      /**
       * The total for this line item in cents.
       */
      total: number | null;

      /**
       * The unit cost of the item in cents.
       */
      unit_cost: number | null;
    }

    export namespace Fleet {
      export interface CardholderPromptData {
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

      export namespace ReportedBreakdown {
        export interface Fuel {
          /**
           * Gross fuel amount that should equal Fuel Volume multiplied by Fuel Unit Cost, inclusive of taxes.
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
           * Amount of state or provincial Sales Tax included in the transaction amount. Null if not reported by merchant or not subject to tax.
           */
          local_amount_decimal: Decimal | null;

          /**
           * Amount of national Sales Tax or VAT included in the transaction amount. Null if not reported by merchant or not subject to tax.
           */
          national_amount_decimal: Decimal | null;
        }
      }
    }

    export namespace Flight {
      export interface Segment {
        /**
         * The three-letter IATA airport code of the flight's destination.
         */
        arrival_airport_code: string | null;

        /**
         * The airline carrier code.
         */
        carrier: string | null;

        /**
         * The three-letter IATA airport code that the flight departed from.
         */
        departure_airport_code: string | null;

        /**
         * The flight number.
         */
        flight_number: string | null;

        /**
         * The flight's service class.
         */
        service_class: string | null;

        /**
         * Whether a stopover is allowed on this flight.
         */
        stopover_allowed: boolean | null;
      }
    }
  }

  export namespace Redaction {
    export type Status = 'processing' | 'redacted' | 'validated' | OtherString;
  }
}
export namespace Issuing {
  export interface TransactionRetrieveParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
export namespace Issuing {
  export interface TransactionUpdateParams {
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
  export interface TransactionListParams extends PaginationParams {
    /**
     * Only return transactions that belong to the given card.
     */
    card?: string;

    /**
     * Only return transactions that belong to the given cardholder.
     */
    cardholder?: string;

    /**
     * Only return transactions that were created during the given date interval.
     */
    created?: RangeQueryParam | number;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * Only return transactions that are associated with the given settlement.
     */
    settlement?: string;

    /**
     * Only return transactions that have the given type. One of `capture` or `refund`.
     */
    type?: TransactionListParams.Type;
  }

  export namespace TransactionListParams {
    export type Type = 'capture' | 'refund' | OtherString;
  }
}
