// File generated from our OpenAPI spec

import {StripeResource} from '../../../StripeResource.js';
import {V2Amount} from './../V2Amounts.js';
import {
  MetadataParam,
  Address,
  OtherString,
  Decimal,
  Metadata,
} from '../../../shared.js';
import {RequestOptions, V2ListPromise, Response} from '../../../lib.js';
import {PersonResource} from './Accounts/Persons.js';
import {PersonTokenResource} from './Accounts/PersonTokens.js';
import {Stripe} from '../../../stripe.core.js';
export class AccountResource extends StripeResource {
  persons: PersonResource;
  personTokens: PersonTokenResource;

  constructor(private readonly stripe: Stripe) {
    super(stripe);
    this.persons = new PersonResource(stripe);
    this.personTokens = new PersonTokenResource(stripe);
  }
  /**
   * Returns a list of Accounts.
   * @throws Stripe.RateLimitError
   */
  list(
    params?: V2.Core.AccountListParams,
    options?: RequestOptions
  ): V2ListPromise<Account> {
    return this._makeRequest('GET', '/v2/core/accounts', params, options, {
      methodType: 'list',
      responseSchema: {
        kind: 'object',
        fields: {
          data: {
            kind: 'array',
            element: {
              kind: 'object',
              fields: {
                identity: {
                  kind: 'object',
                  fields: {
                    individual: {
                      kind: 'object',
                      fields: {
                        relationship: {
                          kind: 'object',
                          fields: {percent_ownership: {kind: 'decimal_string'}},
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
   * Create an Account that represents a company, individual, or other entity that your business interacts with. Accounts contain identifying information about the entity, and configurations that store the features an account has access to. An account can be configured as any or all of the following configurations: Customer, Merchant and/or Recipient.
   * @throws Stripe.RateLimitError
   * @throws Stripe.InactiveApiOperationConfirmationRequiredError
   */
  create(
    params?: V2.Core.AccountCreateParams,
    options?: RequestOptions
  ): Promise<Response<Account>> {
    return this._makeRequest('POST', '/v2/core/accounts', params, options, {
      requestSchema: {
        kind: 'object',
        fields: {
          identity: {
            kind: 'object',
            fields: {
              individual: {
                kind: 'object',
                fields: {
                  relationship: {
                    kind: 'object',
                    fields: {percent_ownership: {kind: 'decimal_string'}},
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
          identity: {
            kind: 'object',
            fields: {
              individual: {
                kind: 'object',
                fields: {
                  relationship: {
                    kind: 'object',
                    fields: {percent_ownership: {kind: 'decimal_string'}},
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
   * Retrieves the details of an Account.
   * @throws Stripe.RateLimitError
   */
  retrieve(
    id: string,
    params?: V2.Core.AccountRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<Account>> {
    return this._makeRequest(
      'GET',
      `/v2/core/accounts/${encodeURIComponent(id)}`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            identity: {
              kind: 'object',
              fields: {
                individual: {
                  kind: 'object',
                  fields: {
                    relationship: {
                      kind: 'object',
                      fields: {percent_ownership: {kind: 'decimal_string'}},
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
   * Updates the details of an Account.
   * @throws Stripe.RateLimitError
   * @throws Stripe.InactiveApiOperationConfirmationRequiredError
   */
  update(
    id: string,
    params?: V2.Core.AccountUpdateParams,
    options?: RequestOptions
  ): Promise<Response<Account>> {
    return this._makeRequest(
      'POST',
      `/v2/core/accounts/${encodeURIComponent(id)}`,
      params,
      options,
      {
        requestSchema: {
          kind: 'object',
          fields: {
            identity: {
              kind: 'object',
              fields: {
                individual: {
                  kind: 'object',
                  fields: {
                    relationship: {
                      kind: 'object',
                      fields: {percent_ownership: {kind: 'decimal_string'}},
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
            identity: {
              kind: 'object',
              fields: {
                individual: {
                  kind: 'object',
                  fields: {
                    relationship: {
                      kind: 'object',
                      fields: {percent_ownership: {kind: 'decimal_string'}},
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
   * Removes access to the Account and its associated resources. Closed Accounts can no longer be operated on, but limited information can still be retrieved through the API in order to be able to track their history.
   * @throws Stripe.RateLimitError
   */
  close(
    id: string,
    params?: V2.Core.AccountCloseParams,
    options?: RequestOptions
  ): Promise<Response<Account>> {
    return this._makeRequest(
      'POST',
      `/v2/core/accounts/${encodeURIComponent(id)}/close`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            identity: {
              kind: 'object',
              fields: {
                individual: {
                  kind: 'object',
                  fields: {
                    relationship: {
                      kind: 'object',
                      fields: {percent_ownership: {kind: 'decimal_string'}},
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
   * Rejects an Account and prevents it from operating across its configurations.
   * @throws Stripe.RateLimitError
   */
  reject(
    id: string,
    params: V2.Core.AccountRejectParams,
    options?: RequestOptions
  ): Promise<Response<Account>> {
    return this._makeRequest(
      'POST',
      `/v2/core/accounts/${encodeURIComponent(id)}/reject`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            identity: {
              kind: 'object',
              fields: {
                individual: {
                  kind: 'object',
                  fields: {
                    relationship: {
                      kind: 'object',
                      fields: {percent_ownership: {kind: 'decimal_string'}},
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
   * Reverses a platform rejection on an Account. Restrictions applied by Stripe or other risk controls remain in place.
   * @throws Stripe.RateLimitError
   */
  unreject(
    id: string,
    params?: V2.Core.AccountUnrejectParams,
    options?: RequestOptions
  ): Promise<Response<Account>> {
    return this._makeRequest(
      'POST',
      `/v2/core/accounts/${encodeURIComponent(id)}/unreject`,
      params,
      options,
      {
        responseSchema: {
          kind: 'object',
          fields: {
            identity: {
              kind: 'object',
              fields: {
                individual: {
                  kind: 'object',
                  fields: {
                    relationship: {
                      kind: 'object',
                      fields: {percent_ownership: {kind: 'decimal_string'}},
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
export interface Account {
  /**
   * Unique identifier for the Account.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value of the object field.
   */
  object: 'v2.core.account';

  /**
   * The configurations that have been applied to this account.
   */
  applied_configurations: Array<Account.AppliedConfiguration>;

  /**
   * Indicates whether the account has been closed.
   */
  closed?: boolean;

  /**
   * An Account represents a company, individual, or other entity that a user interacts with. Accounts store identity information and one or more configurations that enable product-specific capabilities. You can assign configurations at creation or add them later.
   */
  configuration?: Account.Configuration;

  /**
   * The primary contact email address for the Account.
   */
  contact_email?: string;

  /**
   * The default contact phone for the Account.
   */
  contact_phone?: string;

  /**
   * Time at which the object was created. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.
   */
  created: string;

  /**
   * Specifies the account's Stripe-hosted Dashboard access. Available values depend on the configurations enabled for the account. Learn more about [configuring Dashboard access](https://docs.stripe.com/connect/accounts-v2/connected-account-configuration#set-dashboard-access).
   */
  dashboard?: Account.Dashboard;

  /**
   * Default values for settings shared across Account configurations.
   */
  defaults?: Account.Defaults;

  /**
   * A descriptive name for the Account. This name will be surfaced in the Stripe Dashboard and on any invoices sent to the Account.
   */
  display_name?: string;

  /**
   * Information about the future requirements for the Account that will eventually come into effect, including what information needs to be collected, and by when.
   */
  future_requirements?: Account.FutureRequirements;

  /**
   * Information about the company, individual, and business represented by the Account.
   */
  identity?: Account.Identity;

  /**
   * Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
   */
  livemode: boolean;

  /**
   * Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
   */
  metadata?: Metadata;

  /**
   * Information about the rejection of the Account. Null if the platform has not rejected the Account.
   */
  rejection?: Account.Rejection;

  /**
   * Information about the active requirements for the Account, including what information needs to be collected, and by when.
   */
  requirements?: Account.Requirements;
}
export namespace Account {
  export type AppliedConfiguration =
    | 'customer'
    | 'merchant'
    | 'recipient'
    | 'money_manager';

  export interface Configuration {
    /**
     * The Customer Configuration allows the Account to be used in inbound payment flows (i.e. customer-facing payment and billing flows).
     */
    customer?: Configuration.Customer;

    /**
     * Enables the Account to act as a connected account and collect payments facilitated by a Connect platform. You must onboard your platform to Connect before you can add this configuration to your connected accounts. Utilize this configuration when the Account will be the Merchant of Record, like with Direct charges or Destination Charges with on_behalf_of set.
     */
    merchant?: Configuration.Merchant;

    /**
     * The Money Manager Configuration allows the Account to store and move funds using FinancialAccounts.
     */
    money_manager?: Configuration.MoneyManager;

    /**
     * The Recipient Configuration allows the Account to receive funds from you.
     */
    recipient?: Configuration.Recipient;
  }

  export type Dashboard = 'express' | 'full' | 'none';

  export interface Defaults {
    /**
     * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
     */
    currency?: string;

    /**
     * The Account's preferred locales (languages), ordered by preference.
     */
    locales?: Array<Defaults.Locale>;

    /**
     * Default payout methods per currency. Keys are three-letter [ISO currency codes](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Values are v2 Payout Method IDs.
     */
    payout_methods?: {
      [key: string]: string;
    };

    /**
     * Account profile information.
     */
    profile?: Defaults.Profile;

    /**
     * Default responsibilities held by either Stripe or the platform.
     */
    responsibilities: Defaults.Responsibilities;

    /**
     * The Account's local timezone. A list of possible time zone values is maintained at the [IANA Time Zone Database](https://www.iana.org/time-zones).
     */
    timezone?: string;
  }

  export interface FutureRequirements {
    /**
     * A list of alternative sets of requirements that can be provided in lieu of requirements in `entries`.
     */
    alternatives?: Array<FutureRequirements.Alternative>;

    /**
     * A list of requirements for the Account.
     */
    entries?: Array<FutureRequirements.Entry>;

    /**
     * The time at which the future requirements become effective.
     */
    minimum_transition_date?: string;

    /**
     * An object containing an overview of requirements for the Account.
     */
    summary?: FutureRequirements.Summary;
  }

  export interface Identity {
    /**
     * Attestations from the identity's key people, e.g. owners, executives, directors, representatives.
     */
    attestations?: Identity.Attestations;

    /**
     * Information about the company or business.
     */
    business_details?: Identity.BusinessDetails;

    /**
     * The country in which the account holder resides, or in which the business is legally established. This should be an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code.
     */
    country?: string;

    /**
     * The entity type represented by the Account. Ensure this field is accurate before adding configurations that rely on identity information, as it determines which identity fields apply and how the Account is validated.
     */
    entity_type?: Identity.EntityType;

    /**
     * Information about the individual represented by the Account. This property is `null` unless `entity_type` is set to `individual`.
     */
    individual?: Identity.Individual;
  }

  export interface Rejection {
    /**
     * Details about the platform's rejection of the Account. Null if the platform hasn't rejected the Account.
     */
    platform_rejection?: Rejection.PlatformRejection;
  }

  export interface Requirements {
    /**
     * A list of alternative sets of requirements that can be provided in lieu of requirements in `entries`.
     */
    alternatives?: Array<Requirements.Alternative>;

    /**
     * A list of requirements for the Account.
     */
    entries?: Array<Requirements.Entry>;

    /**
     * An object containing an overview of requirements for the Account.
     */
    summary?: Requirements.Summary;
  }

  export namespace Configuration {
    export interface Customer {
      /**
       * Indicates whether the customer configuration is active. You can deactivate or reactivate the customer configuration by updating this property. Deactivating the configuration by setting this value to false will unrequest all capabilities within the configuration. It will not delete any of the configuration's other properties.
       */
      applied: boolean;

      /**
       * Settings for automatic indirect tax calculation on the customer's invoices, subscriptions, Checkout Sessions, and Payment Links. Available when automatic tax calculation is available for the customer account's location.
       */
      automatic_indirect_tax?: Customer.AutomaticIndirectTax;

      /**
       * Default Billing settings for the customer account, used in Invoices and Subscriptions.
       */
      billing?: Customer.Billing;

      /**
       * Capabilities that have been requested on the Customer Configuration.
       */
      capabilities?: Customer.Capabilities;

      /**
       * The customer's shipping information. Appears on invoices emailed to this customer.
       */
      shipping?: Customer.Shipping;

      /**
       * ID of the test clock to attach to the customer. Can only be set on testmode Accounts, and when the Customer Configuration is first set on an Account.
       */
      test_clock?: string;
    }

    export interface Merchant {
      /**
       * Indicates whether the merchant configuration is active. You can deactivate or reactivate the merchant configuration by updating this property. Deactivating the configuration by setting this value to false doesn't delete the configuration's properties.
       */
      applied: boolean;

      /**
       * Settings for Bacs Direct Debit payments.
       */
      bacs_debit_payments?: Merchant.BacsDebitPayments;

      /**
       * Settings used to apply the merchant's branding to email receipts, invoices, Checkout, and other products.
       */
      branding?: Merchant.Branding;

      /**
       * Capabilities that have been requested on the Merchant Configuration.
       */
      capabilities?: Merchant.Capabilities;

      /**
       * Card payments settings.
       */
      card_payments?: Merchant.CardPayments;

      /**
       * Settings specific to Konbini payments on the account.
       */
      konbini_payments?: Merchant.KonbiniPayments;

      /**
       * The Merchant Category Code (MCC) for the merchant. MCCs classify businesses based on the goods or services they provide.
       */
      mcc?: string;

      /**
       * Settings for PayPay payments.
       */
      paypay_payments?: Merchant.PaypayPayments;

      /**
       * Settings for the default text that appears on statements for language variations.
       */
      script_statement_descriptor?: Merchant.ScriptStatementDescriptor;

      /**
       * Settings for SEPA Direct Debit payments.
       */
      sepa_debit_payments?: Merchant.SepaDebitPayments;

      /**
       * Settings for Smart Disputes automatic response feature.
       */
      smart_disputes?: Merchant.SmartDisputes;

      /**
       * Statement descriptor.
       */
      statement_descriptor?: Merchant.StatementDescriptor;

      /**
       * Publicly available contact information for sending support issues to.
       */
      support?: Merchant.Support;
    }

    export interface MoneyManager {
      /**
       * Indicates whether the money manager configuration is active. You cannot deactivate (or reactivate) the money manager configuration by updating this property.
       */
      applied: boolean;

      /**
       * Capabilities that have been requested on the Money Manager Configuration.
       */
      capabilities?: MoneyManager.Capabilities;
    }

    export interface Recipient {
      /**
       * Indicates whether the recipient configuration is active. You can deactivate or reactivate the recipient configuration by updating this property. Deactivating the configuration by setting this value to false  unrequest all capabilities within the configuration. It will not delete any of the configuration's other properties.
       */
      applied: boolean;

      /**
       * Capabilities that have been requested on the Recipient Configuration.
       */
      capabilities?: Recipient.Capabilities;
    }

    export namespace Customer {
      export interface AutomaticIndirectTax {
        /**
         * The customer account's tax exemption status: `none`, `exempt`, or `reverse`. When `reverse`, invoice and receipt PDFs include "Reverse charge".
         */
        exempt?: AutomaticIndirectTax.Exempt;

        /**
         * A recent IP address of the customer used for tax reporting and tax location inference.
         */
        ip_address?: string;

        /**
         * The customer account's identified tax location, derived from `location_source`. Only rendered if the `automatic_indirect_tax` feature is requested and `active`.
         */
        location?: AutomaticIndirectTax.Location;

        /**
         * Data source used to identify the customer account's tax location. Defaults to `identity_address`. Used for automatic indirect tax calculation.
         */
        location_source?: AutomaticIndirectTax.LocationSource;
      }

      export interface Billing {
        /**
         * The ID of a `PaymentMethod` attached to this Account's `customer` configuration, used as the default payment method for invoices and subscriptions.
         */
        default_payment_method?: string;

        /**
         * Default invoice settings for the customer account.
         */
        invoice?: Billing.Invoice;
      }

      export interface Capabilities {
        /**
         * Generates requirements for enabling automatic indirect tax calculation on this customer's invoices or subscriptions. Recommended to request this capability if planning to enable automatic tax calculation on this customer's invoices or subscriptions.
         */
        automatic_indirect_tax?: Capabilities.AutomaticIndirectTax;
      }

      export interface Shipping {
        /**
         * Customer shipping address.
         */
        address?: Shipping.Address;

        /**
         * Customer name.
         */
        name?: string;

        /**
         * Customer phone (including extension).
         */
        phone?: string;
      }

      export namespace AutomaticIndirectTax {
        export type Exempt = 'exempt' | 'none' | 'reverse';

        export interface Location {
          /**
           * The identified tax country of the customer.
           */
          country?: string;

          /**
           * The identified tax state, county, province, or region of the customer.
           */
          state?: string;
        }

        export type LocationSource =
          | 'identity_address'
          | 'ip_address'
          | 'payment_method'
          | 'shipping_address';
      }

      export namespace Billing {
        export interface Invoice {
          /**
           * The list of up to 4 default custom fields to be displayed on invoices for this customer. When updating, pass an empty array to remove previously-defined fields.
           */
          custom_fields: Array<Invoice.CustomField>;

          /**
           * Default invoice footer.
           */
          footer?: string;

          /**
           * Sequence number to use on the customer account's next invoice. Defaults to 1.
           */
          next_sequence?: number;

          /**
           * Prefix used to generate unique invoice numbers. Must be 3-12 uppercase letters or numbers.
           */
          prefix?: string;

          /**
           * Default invoice PDF rendering options.
           */
          rendering?: Invoice.Rendering;
        }

        export namespace Invoice {
          export interface CustomField {
            /**
             * The name of the custom field. This may be up to 40 characters.
             */
            name: string;

            /**
             * The value of the custom field. This may be up to 140 characters. When updating, pass an empty string to remove previously-defined values.
             */
            value: string;
          }

          export interface Rendering {
            /**
             * Indicates whether displayed line item prices and amounts on invoice PDFs include inclusive tax amounts. Must be either `include_inclusive_tax` or `exclude_tax`.
             */
            amount_tax_display?: Rendering.AmountTaxDisplay;

            /**
             * ID of the invoice rendering template to use for future invoices.
             */
            template?: string;
          }

          export namespace Rendering {
            export type AmountTaxDisplay =
              | 'exclude_tax'
              | 'include_inclusive_tax';
          }
        }
      }

      export namespace Capabilities {
        export interface AutomaticIndirectTax {
          /**
           * The status of the Capability.
           */
          status: AutomaticIndirectTax.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<AutomaticIndirectTax.StatusDetail>;
        }

        export namespace AutomaticIndirectTax {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }
      }

      export namespace Shipping {
        export interface Address {
          /**
           * City, district, suburb, town, or village.
           */
          city?: string;

          /**
           * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
           */
          country?: string;

          /**
           * Address line 1 (e.g., street, PO Box, or company name).
           */
          line1?: string;

          /**
           * Address line 2 (e.g., apartment, suite, unit, or building).
           */
          line2?: string;

          /**
           * ZIP or postal code.
           */
          postal_code?: string;

          /**
           * State, county, province, or region.
           */
          state?: string;
        }
      }
    }

    export namespace Merchant {
      export interface BacsDebitPayments {
        /**
         * Display name for Bacs Direct Debit payments.
         */
        display_name?: string;

        /**
         * Service User Number (SUN) for Bacs Direct Debit payments.
         */
        service_user_number?: string;
      }

      export interface Branding {
        /**
         * ID of a [file upload](https://docs.stripe.com/api/files/create): An icon for the merchant. Must be square and at least 128px x 128px.
         */
        icon?: string;

        /**
         * ID of a [file upload](https://docs.stripe.com/api/files/create): A logo for the merchant that will be used in Checkout instead of the icon and without the merchant's name next to it if provided. Must be at least 128px x 128px.
         */
        logo?: string;

        /**
         * A CSS hex color value representing the primary branding color for the merchant.
         */
        primary_color?: string;

        /**
         * A CSS hex color value representing the secondary branding color for the merchant.
         */
        secondary_color?: string;
      }

      export interface Capabilities {
        /**
         * Allow the merchant to process ACH debit payments.
         */
        ach_debit_payments?: Capabilities.AchDebitPayments;

        /**
         * Allow the merchant to process ACSS debit payments.
         */
        acss_debit_payments?: Capabilities.AcssDebitPayments;

        /**
         * Allow the merchant to process Affirm payments.
         */
        affirm_payments?: Capabilities.AffirmPayments;

        /**
         * Allow the merchant to process Afterpay/Clearpay payments.
         */
        afterpay_clearpay_payments?: Capabilities.AfterpayClearpayPayments;

        /**
         * Allow the merchant to process Alma payments.
         */
        alma_payments?: Capabilities.AlmaPayments;

        /**
         * Allow the merchant to process Amazon Pay payments.
         */
        amazon_pay_payments?: Capabilities.AmazonPayPayments;

        /**
         * Allow the merchant to process Australian BECS Direct Debit payments.
         */
        au_becs_debit_payments?: Capabilities.AuBecsDebitPayments;

        /**
         * Allow the merchant to be a "tax-only" merchant, enabling a reduced set of KYC requirements strictly focused on enabling Stripe Tax.
         */
        automatic_indirect_tax?: Capabilities.AutomaticIndirectTax;

        /**
         * Allow the merchant to process BACS Direct Debit payments.
         */
        bacs_debit_payments?: Capabilities.BacsDebitPayments;

        /**
         * Allow the merchant to process Bancontact payments.
         */
        bancontact_payments?: Capabilities.BancontactPayments;

        /**
         * Allow the merchant to process Billie payments.
         */
        billie_payments?: Capabilities.BilliePayments;

        /**
         * Allow the merchant to process BLIK payments.
         */
        blik_payments?: Capabilities.BlikPayments;

        /**
         * Allow the merchant to process recurring BLIK payments.
         */
        blik_recurring_payments?: Capabilities.BlikRecurringPayments;

        /**
         * Allow the merchant to process Boleto payments.
         */
        boleto_payments?: Capabilities.BoletoPayments;

        /**
         * Allow the merchant to collect card payments.
         */
        card_payments?: Capabilities.CardPayments;

        /**
         * Allow the merchant to process Cartes Bancaires payments.
         */
        cartes_bancaires_payments?: Capabilities.CartesBancairesPayments;

        /**
         * Allow the merchant to process Cash App payments.
         */
        cashapp_payments?: Capabilities.CashappPayments;

        /**
         * Allow the merchant to process EPS payments.
         */
        eps_payments?: Capabilities.EpsPayments;

        /**
         * Allow the merchant to process FPX payments.
         */
        fpx_payments?: Capabilities.FpxPayments;

        /**
         * Allow the merchant to process UK bank transfer payments.
         */
        gb_bank_transfer_payments?: Capabilities.GbBankTransferPayments;

        /**
         * Allow the merchant to process GrabPay payments.
         */
        grabpay_payments?: Capabilities.GrabpayPayments;

        /**
         * Allow the merchant to process iDEAL payments.
         */
        ideal_payments?: Capabilities.IdealPayments;

        /**
         * Allow the merchant to process JCB card payments.
         */
        jcb_payments?: Capabilities.JcbPayments;

        /**
         * Allow the merchant to process Japanese bank transfer payments.
         */
        jp_bank_transfer_payments?: Capabilities.JpBankTransferPayments;

        /**
         * Allow the merchant to process Kakao Pay payments.
         */
        kakao_pay_payments?: Capabilities.KakaoPayPayments;

        /**
         * Allow the merchant to process Klarna payments.
         */
        klarna_payments?: Capabilities.KlarnaPayments;

        /**
         * Allow the merchant to process Konbini convenience store payments.
         */
        konbini_payments?: Capabilities.KonbiniPayments;

        /**
         * Allow the merchant to process Korean card payments.
         */
        kr_card_payments?: Capabilities.KrCardPayments;

        /**
         * Allow the merchant to process Link payments.
         */
        link_payments?: Capabilities.LinkPayments;

        /**
         * Allow the merchant to process MB WAY payments.
         */
        mb_way_payments?: Capabilities.MbWayPayments;

        /**
         * Allow the merchant to process MobilePay payments.
         */
        mobilepay_payments?: Capabilities.MobilepayPayments;

        /**
         * Allow the merchant to process Multibanco payments.
         */
        multibanco_payments?: Capabilities.MultibancoPayments;

        /**
         * Allow the merchant to process Mexican bank transfer payments.
         */
        mx_bank_transfer_payments?: Capabilities.MxBankTransferPayments;

        /**
         * Allow the merchant to process Naver Pay payments.
         */
        naver_pay_payments?: Capabilities.NaverPayPayments;

        /**
         * Allow the merchant to process New Zealand BECS Direct Debit payments.
         */
        nz_bank_account_becs_debit_payments?: Capabilities.NzBankAccountBecsDebitPayments;

        /**
         * Allow the merchant to process OXXO payments.
         */
        oxxo_payments?: Capabilities.OxxoPayments;

        /**
         * Allow the merchant to process Przelewy24 (P24) payments.
         */
        p24_payments?: Capabilities.P24Payments;

        /**
         * Allow the merchant to process Pay by Bank payments.
         */
        pay_by_bank_payments?: Capabilities.PayByBankPayments;

        /**
         * Allow the merchant to process PAYCO payments.
         */
        payco_payments?: Capabilities.PaycoPayments;

        /**
         * Allow the merchant to process PayNow payments.
         */
        paynow_payments?: Capabilities.PaynowPayments;

        /**
         * Allow the merchant to process PayPay payments.
         */
        paypay_payments?: Capabilities.PaypayPayments;

        /**
         * Allow the merchant to process Pix payments.
         */
        pix_payments?: Capabilities.PixPayments;

        /**
         * Allow the merchant to process PromptPay payments.
         */
        promptpay_payments?: Capabilities.PromptpayPayments;

        /**
         * Allow the merchant to process Revolut Pay payments.
         */
        revolut_pay_payments?: Capabilities.RevolutPayPayments;

        /**
         * Allow the merchant to process Samsung Pay payments.
         */
        samsung_pay_payments?: Capabilities.SamsungPayPayments;

        /**
         * Allow the merchant to process Satispay payments.
         */
        satispay_payments?: Capabilities.SatispayPayments;

        /**
         * Allow the merchant to process SEPA bank transfer payments.
         */
        sepa_bank_transfer_payments?: Capabilities.SepaBankTransferPayments;

        /**
         * Allow the merchant to process SEPA Direct Debit payments.
         */
        sepa_debit_payments?: Capabilities.SepaDebitPayments;

        /**
         * Allow the merchant to process SeQura payments.
         */
        sequra_payments?: Capabilities.SequraPayments;

        /**
         * Capabilities that enable the merchant to manage their Stripe Balance (/v1/balance).
         */
        stripe_balance?: Capabilities.StripeBalance;

        /**
         * Allow the merchant to process Sunbit payments.
         */
        sunbit_payments?: Capabilities.SunbitPayments;

        /**
         * Allow the merchant to process Swish payments.
         */
        swish_payments?: Capabilities.SwishPayments;

        /**
         * Allow the merchant to process TWINT payments.
         */
        twint_payments?: Capabilities.TwintPayments;

        /**
         * Allow the merchant to process US bank transfer payments.
         */
        us_bank_transfer_payments?: Capabilities.UsBankTransferPayments;

        /**
         * Allow the merchant to process Wero payments.
         */
        wero_payments?: Capabilities.WeroPayments;

        /**
         * Allow the merchant to process Zip payments.
         */
        zip_payments?: Capabilities.ZipPayments;
      }

      export interface CardPayments {
        /**
         * Automatically declines certain charge types regardless of whether the card issuer accepted or declined the charge.
         */
        decline_on?: CardPayments.DeclineOn;
      }

      export interface KonbiniPayments {
        /**
         * Information provided to support the onboarding process for Konbini payments.
         */
        additional_material?: string;

        /**
         * Support for Konbini payments.
         */
        support?: KonbiniPayments.Support;
      }

      export interface PaypayPayments {
        /**
         * Additional files supporting PayPay payments configuration.
         */
        additional_files: Array<string>;

        /**
         * The type of goods sold by the merchant for PayPay payments.
         */
        goods_type?: PaypayPayments.GoodsType;

        /**
         * The business's website for PayPay payments.
         */
        site?: PaypayPayments.Site;

        /**
         * URL to the Specified Commercial Transactions Act page for PayPay payments.
         */
        specified_commercial_transactions_act_url?: string;
      }

      export interface ScriptStatementDescriptor {
        /**
         * The Kana variation of statement_descriptor used for charges in Japan. Japanese statement descriptors have [special requirements](https://docs.stripe.com/get-started/account/statement-descriptors#set-japanese-statement-descriptors).
         */
        kana?: ScriptStatementDescriptor.Kana;

        /**
         * The Kanji variation of statement_descriptor used for charges in Japan. Japanese statement descriptors have [special requirements](https://docs.stripe.com/get-started/account/statement-descriptors#set-japanese-statement-descriptors).
         */
        kanji?: ScriptStatementDescriptor.Kanji;
      }

      export interface SepaDebitPayments {
        /**
         * Creditor ID for SEPA Direct Debit payments.
         */
        creditor_id?: string;
      }

      export interface SmartDisputes {
        /**
         * Settings for Smart Disputes auto_respond.
         */
        auto_respond?: SmartDisputes.AutoRespond;
      }

      export interface StatementDescriptor {
        /**
         * The default text that appears on statements for non-card charges outside of Japan. For card charges, if you don't set a statement_descriptor_prefix, this text is also used as the statement descriptor prefix. In that case, if concatenating the statement descriptor suffix causes the combined statement descriptor to exceed 22 characters, we truncate the statement_descriptor text to limit the full descriptor to 22 characters. For more information about statement descriptors and their requirements, see the Merchant Configuration settings documentation.
         */
        descriptor?: string;

        /**
         * Default text that appears on statements for card charges outside of Japan, prefixing any dynamic statement_descriptor_suffix specified on the charge. To maximize space for the dynamic part of the descriptor, keep this text short. If you don't specify this value, statement_descriptor is used as the prefix. For more information about statement descriptors and their requirements, see the Merchant Configuration settings documentation.
         */
        prefix?: string;
      }

      export interface Support {
        /**
         * A publicly available mailing address for sending support issues to.
         */
        address?: Support.Address;

        /**
         * A publicly available email address for sending support issues to.
         */
        email?: string;

        /**
         * A publicly available phone number to call with support issues.
         */
        phone?: string;

        /**
         * A publicly available website for handling support issues.
         */
        url?: string;
      }

      export namespace Capabilities {
        export interface AchDebitPayments {
          /**
           * The status of the Capability.
           */
          status: AchDebitPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<AchDebitPayments.StatusDetail>;
        }

        export interface AcssDebitPayments {
          /**
           * The status of the Capability.
           */
          status: AcssDebitPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<AcssDebitPayments.StatusDetail>;
        }

        export interface AffirmPayments {
          /**
           * The status of the Capability.
           */
          status: AffirmPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<AffirmPayments.StatusDetail>;
        }

        export interface AfterpayClearpayPayments {
          /**
           * The status of the Capability.
           */
          status: AfterpayClearpayPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<AfterpayClearpayPayments.StatusDetail>;
        }

        export interface AlmaPayments {
          /**
           * The status of the Capability.
           */
          status: AlmaPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<AlmaPayments.StatusDetail>;
        }

        export interface AmazonPayPayments {
          /**
           * The status of the Capability.
           */
          status: AmazonPayPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<AmazonPayPayments.StatusDetail>;
        }

        export interface AuBecsDebitPayments {
          /**
           * The status of the Capability.
           */
          status: AuBecsDebitPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<AuBecsDebitPayments.StatusDetail>;
        }

        export interface AutomaticIndirectTax {
          /**
           * The status of the Capability.
           */
          status: AutomaticIndirectTax.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<AutomaticIndirectTax.StatusDetail>;
        }

        export interface BacsDebitPayments {
          /**
           * The status of the Capability.
           */
          status: BacsDebitPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<BacsDebitPayments.StatusDetail>;
        }

        export interface BancontactPayments {
          /**
           * The status of the Capability.
           */
          status: BancontactPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<BancontactPayments.StatusDetail>;
        }

        export interface BilliePayments {
          /**
           * The status of the Capability.
           */
          status: BilliePayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<BilliePayments.StatusDetail>;
        }

        export interface BlikPayments {
          /**
           * The status of the Capability.
           */
          status: BlikPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<BlikPayments.StatusDetail>;
        }

        export interface BlikRecurringPayments {
          /**
           * The status of the Capability.
           */
          status: BlikRecurringPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<BlikRecurringPayments.StatusDetail>;
        }

        export interface BoletoPayments {
          /**
           * The status of the Capability.
           */
          status: BoletoPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<BoletoPayments.StatusDetail>;
        }

        export interface CardPayments {
          /**
           * The status of the Capability.
           */
          status: CardPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<CardPayments.StatusDetail>;
        }

        export interface CartesBancairesPayments {
          /**
           * The status of the Capability.
           */
          status: CartesBancairesPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<CartesBancairesPayments.StatusDetail>;
        }

        export interface CashappPayments {
          /**
           * The status of the Capability.
           */
          status: CashappPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<CashappPayments.StatusDetail>;
        }

        export interface EpsPayments {
          /**
           * The status of the Capability.
           */
          status: EpsPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<EpsPayments.StatusDetail>;
        }

        export interface FpxPayments {
          /**
           * The status of the Capability.
           */
          status: FpxPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<FpxPayments.StatusDetail>;
        }

        export interface GbBankTransferPayments {
          /**
           * The status of the Capability.
           */
          status: GbBankTransferPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<GbBankTransferPayments.StatusDetail>;
        }

        export interface GrabpayPayments {
          /**
           * The status of the Capability.
           */
          status: GrabpayPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<GrabpayPayments.StatusDetail>;
        }

        export interface IdealPayments {
          /**
           * The status of the Capability.
           */
          status: IdealPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<IdealPayments.StatusDetail>;
        }

        export interface JcbPayments {
          /**
           * The status of the Capability.
           */
          status: JcbPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<JcbPayments.StatusDetail>;
        }

        export interface JpBankTransferPayments {
          /**
           * The status of the Capability.
           */
          status: JpBankTransferPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<JpBankTransferPayments.StatusDetail>;
        }

        export interface KakaoPayPayments {
          /**
           * The status of the Capability.
           */
          status: KakaoPayPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<KakaoPayPayments.StatusDetail>;
        }

        export interface KlarnaPayments {
          /**
           * The status of the Capability.
           */
          status: KlarnaPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<KlarnaPayments.StatusDetail>;
        }

        export interface KonbiniPayments {
          /**
           * The status of the Capability.
           */
          status: KonbiniPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<KonbiniPayments.StatusDetail>;
        }

        export interface KrCardPayments {
          /**
           * The status of the Capability.
           */
          status: KrCardPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<KrCardPayments.StatusDetail>;
        }

        export interface LinkPayments {
          /**
           * The status of the Capability.
           */
          status: LinkPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<LinkPayments.StatusDetail>;
        }

        export interface MbWayPayments {
          /**
           * The status of the Capability.
           */
          status: MbWayPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<MbWayPayments.StatusDetail>;
        }

        export interface MobilepayPayments {
          /**
           * The status of the Capability.
           */
          status: MobilepayPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<MobilepayPayments.StatusDetail>;
        }

        export interface MultibancoPayments {
          /**
           * The status of the Capability.
           */
          status: MultibancoPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<MultibancoPayments.StatusDetail>;
        }

        export interface MxBankTransferPayments {
          /**
           * The status of the Capability.
           */
          status: MxBankTransferPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<MxBankTransferPayments.StatusDetail>;
        }

        export interface NaverPayPayments {
          /**
           * The status of the Capability.
           */
          status: NaverPayPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<NaverPayPayments.StatusDetail>;
        }

        export interface NzBankAccountBecsDebitPayments {
          /**
           * The status of the Capability.
           */
          status: NzBankAccountBecsDebitPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<NzBankAccountBecsDebitPayments.StatusDetail>;
        }

        export interface OxxoPayments {
          /**
           * The status of the Capability.
           */
          status: OxxoPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<OxxoPayments.StatusDetail>;
        }

        export interface P24Payments {
          /**
           * The status of the Capability.
           */
          status: P24Payments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<P24Payments.StatusDetail>;
        }

        export interface PayByBankPayments {
          /**
           * The status of the Capability.
           */
          status: PayByBankPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<PayByBankPayments.StatusDetail>;
        }

        export interface PaycoPayments {
          /**
           * The status of the Capability.
           */
          status: PaycoPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<PaycoPayments.StatusDetail>;
        }

        export interface PaynowPayments {
          /**
           * The status of the Capability.
           */
          status: PaynowPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<PaynowPayments.StatusDetail>;
        }

        export interface PaypayPayments {
          /**
           * The status of the Capability.
           */
          status: PaypayPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<PaypayPayments.StatusDetail>;
        }

        export interface PixPayments {
          /**
           * The status of the Capability.
           */
          status: PixPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<PixPayments.StatusDetail>;
        }

        export interface PromptpayPayments {
          /**
           * The status of the Capability.
           */
          status: PromptpayPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<PromptpayPayments.StatusDetail>;
        }

        export interface RevolutPayPayments {
          /**
           * The status of the Capability.
           */
          status: RevolutPayPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<RevolutPayPayments.StatusDetail>;
        }

        export interface SamsungPayPayments {
          /**
           * The status of the Capability.
           */
          status: SamsungPayPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<SamsungPayPayments.StatusDetail>;
        }

        export interface SatispayPayments {
          /**
           * The status of the Capability.
           */
          status: SatispayPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<SatispayPayments.StatusDetail>;
        }

        export interface SepaBankTransferPayments {
          /**
           * The status of the Capability.
           */
          status: SepaBankTransferPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<SepaBankTransferPayments.StatusDetail>;
        }

        export interface SepaDebitPayments {
          /**
           * The status of the Capability.
           */
          status: SepaDebitPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<SepaDebitPayments.StatusDetail>;
        }

        export interface SequraPayments {
          /**
           * The status of the Capability.
           */
          status: SequraPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<SequraPayments.StatusDetail>;
        }

        export interface StripeBalance {
          /**
           * Enables this Account to complete payouts from their Stripe Balance (/v1/balance).
           */
          payouts?: StripeBalance.Payouts;
        }

        export interface SunbitPayments {
          /**
           * The status of the Capability.
           */
          status: SunbitPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<SunbitPayments.StatusDetail>;
        }

        export interface SwishPayments {
          /**
           * The status of the Capability.
           */
          status: SwishPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<SwishPayments.StatusDetail>;
        }

        export interface TwintPayments {
          /**
           * The status of the Capability.
           */
          status: TwintPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<TwintPayments.StatusDetail>;
        }

        export interface UsBankTransferPayments {
          /**
           * The status of the Capability.
           */
          status: UsBankTransferPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<UsBankTransferPayments.StatusDetail>;
        }

        export interface WeroPayments {
          /**
           * The status of the Capability.
           */
          status: WeroPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<WeroPayments.StatusDetail>;
        }

        export interface ZipPayments {
          /**
           * The status of the Capability.
           */
          status: ZipPayments.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<ZipPayments.StatusDetail>;
        }

        export namespace AchDebitPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace AcssDebitPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace AffirmPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace AfterpayClearpayPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace AlmaPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace AmazonPayPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace AuBecsDebitPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace AutomaticIndirectTax {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace BacsDebitPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace BancontactPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace BilliePayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace BlikPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace BlikRecurringPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace BoletoPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace CardPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace CartesBancairesPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace CashappPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace EpsPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace FpxPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace GbBankTransferPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace GrabpayPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace IdealPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace JcbPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace JpBankTransferPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace KakaoPayPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace KlarnaPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace KonbiniPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace KrCardPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace LinkPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace MbWayPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace MobilepayPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace MultibancoPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace MxBankTransferPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace NaverPayPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace NzBankAccountBecsDebitPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace OxxoPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace P24Payments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace PayByBankPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace PaycoPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace PaynowPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace PaypayPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace PixPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace PromptpayPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace RevolutPayPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace SamsungPayPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace SatispayPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace SepaBankTransferPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace SepaDebitPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace SequraPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace StripeBalance {
          export interface Payouts {
            /**
             * The status of the Capability.
             */
            status: Payouts.Status;

            /**
             * Additional details about the capability's status. This value is empty when `status` is `active`.
             */
            status_details: Array<Payouts.StatusDetail>;
          }

          export namespace Payouts {
            export type Status =
              | 'active'
              | 'pending'
              | 'rejected'
              | 'restricted'
              | 'unsupported';

            export interface StatusDetail {
              /**
               * Machine-readable code explaining the reason for the Capability to be in its current status.
               */
              code: StatusDetail.Code;

              /**
               * Machine-readable code explaining how to make the Capability active.
               */
              resolution: StatusDetail.Resolution;
            }

            export namespace StatusDetail {
              export type Code =
                | 'determining_status'
                | 'rejected_fraud'
                | 'rejected_incomplete_verification'
                | 'rejected_listed'
                | 'rejected_other'
                | 'rejected_platform_fraud'
                | 'rejected_platform_other'
                | 'rejected_platform_terms_of_service'
                | 'rejected_terms_of_service'
                | 'requirements_past_due'
                | 'requirements_pending_verification'
                | 'restricted_other'
                | 'unsupported_business'
                | 'unsupported_country'
                | 'unsupported_entity_type';

              export type Resolution =
                | 'contact_stripe'
                | 'no_resolution'
                | 'provide_info';
            }
          }
        }

        export namespace SunbitPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace SwishPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace TwintPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace UsBankTransferPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace WeroPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace ZipPayments {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }
      }

      export namespace CardPayments {
        export interface DeclineOn {
          /**
           * Whether Stripe automatically declines charges with an incorrect ZIP or postal code. This setting only applies when a ZIP or postal code is provided and they fail bank verification.
           */
          avs_failure?: boolean;

          /**
           * Whether Stripe automatically declines charges with an incorrect CVC. This setting only applies when a CVC is provided and it fails bank verification.
           */
          cvc_failure?: boolean;
        }
      }

      export namespace KonbiniPayments {
        export interface Support {
          /**
           * Support email address for Konbini payments.
           */
          email?: string;

          /**
           * Support hours for Konbini payments.
           */
          hours?: Support.Hours;

          /**
           * Support phone number for Konbini payments.
           */
          phone?: string;
        }

        export namespace Support {
          export interface Hours {
            /**
             * Support hours end time (JST time of day) for in `HH:MM` format.
             */
            end_time?: string;

            /**
             * Support hours start time (JST time of day) for in `HH:MM` format.
             */
            start_time?: string;
          }
        }
      }

      export namespace PaypayPayments {
        export type GoodsType = 'digital_content' | 'other';

        export interface Site {
          /**
           * Additional information about the business's website when it's accessible.
           */
          accessible?: Site.Accessible;

          /**
           * Additional information about the business's website when it's in development.
           */
          in_development?: Site.InDevelopment;

          /**
           * Additional information about the business's website when it has restricted access.
           */
          restricted?: Site.Restricted;

          /**
           * The status of the business's website.
           */
          type?: Site.Type;
        }

        export namespace Site {
          export interface Accessible {}

          export interface InDevelopment {
            /**
             * Whether a password needed to access the business's website has been provided.
             */
            password_provided: boolean;

            /**
             * The username needed to access the business's website.
             */
            username?: string;
          }

          export interface Restricted {
            /**
             * The file explaining the payment flow for the business.
             */
            payment_flow_file?: string;
          }

          export type Type = 'accessible' | 'in_development' | 'restricted';
        }
      }

      export namespace ScriptStatementDescriptor {
        export interface Kana {
          /**
           * The default text that appears on statements for non-card charges outside of Japan. For card charges, if you don't set a statement_descriptor_prefix, this text is also used as the statement descriptor prefix. In that case, if concatenating the statement descriptor suffix causes the combined statement descriptor to exceed 22 characters, we truncate the statement_descriptor text to limit the full descriptor to 22 characters. For more information about statement descriptors and their requirements, see the Merchant Configuration settings documentation.
           */
          descriptor?: string;

          /**
           * Default text that appears on statements for card charges outside of Japan, prefixing any dynamic statement_descriptor_suffix specified on the charge. To maximize space for the dynamic part of the descriptor, keep this text short. If you don't specify this value, statement_descriptor is used as the prefix. For more information about statement descriptors and their requirements, see the Merchant Configuration settings documentation.
           */
          prefix?: string;
        }

        export interface Kanji {
          /**
           * The default text that appears on statements for non-card charges outside of Japan. For card charges, if you don't set a statement_descriptor_prefix, this text is also used as the statement descriptor prefix. In that case, if concatenating the statement descriptor suffix causes the combined statement descriptor to exceed 22 characters, we truncate the statement_descriptor text to limit the full descriptor to 22 characters. For more information about statement descriptors and their requirements, see the Merchant Configuration settings documentation.
           */
          descriptor?: string;

          /**
           * Default text that appears on statements for card charges outside of Japan, prefixing any dynamic statement_descriptor_suffix specified on the charge. To maximize space for the dynamic part of the descriptor, keep this text short. If you don't specify this value, statement_descriptor is used as the prefix. For more information about statement descriptors and their requirements, see the Merchant Configuration settings documentation.
           */
          prefix?: string;
        }
      }

      export namespace SmartDisputes {
        export interface AutoRespond {
          /**
           * The preference for automatic dispute responses.
           */
          preference?: AutoRespond.Preference;

          /**
           * The effective value for automatic dispute responses.
           */
          value?: AutoRespond.Value;
        }

        export namespace AutoRespond {
          export type Preference = 'inherit' | 'off' | 'on';

          export type Value = 'off' | 'on';
        }
      }

      export namespace Support {
        export interface Address {
          /**
           * City, district, suburb, town, or village.
           */
          city?: string;

          /**
           * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
           */
          country?: string;

          /**
           * Address line 1 (e.g., street, PO Box, or company name).
           */
          line1?: string;

          /**
           * Address line 2 (e.g., apartment, suite, unit, or building).
           */
          line2?: string;

          /**
           * ZIP or postal code.
           */
          postal_code?: string;

          /**
           * State, county, province, or region.
           */
          state?: string;

          /**
           * Town or district.
           */
          town?: string;
        }
      }
    }

    export namespace MoneyManager {
      export interface Capabilities {
        /**
         * Can send or receive business storage-type funds on Stripe.
         */
        business_storage?: Capabilities.BusinessStorage;

        /**
         * Hash containing capabilities related to InboundTransfers.
         */
        inbound_transfers?: Capabilities.InboundTransfers;

        /**
         * Hash containing capabilities related to [OutboundPayments](https://docs.stripe.com/api/treasury/outbound_payments?api-version=preview).
         */
        outbound_payments?: Capabilities.OutboundPayments;

        /**
         * Hash containing capabilities related to [OutboundTransfers](https://docs.stripe.com/api/treasury/outbound_transfers?api-version=preview).
         */
        outbound_transfers?: Capabilities.OutboundTransfers;

        /**
         * Hash containing capabilities related to ReceivedCredits.
         */
        received_credits?: Capabilities.ReceivedCredits;

        /**
         * Hash containing capabilities related to ReceivedDebits.
         */
        received_debits?: Capabilities.ReceivedDebits;
      }

      export namespace Capabilities {
        export interface BusinessStorage {
          /**
           * Can receive business storage-type funds on Stripe.
           */
          inbound?: BusinessStorage.Inbound;

          /**
           * Can send business storage-type funds on Stripe.
           */
          outbound?: BusinessStorage.Outbound;
        }

        export interface InboundTransfers {
          /**
           * Can pull funds into a FinancialAccount from an external bank account owned by the user.
           */
          bank_accounts?: InboundTransfers.BankAccounts;
        }

        export interface OutboundPayments {
          /**
           * Can send funds from a FinancialAccount to a bank account owned by a different entity.
           */
          bank_accounts?: OutboundPayments.BankAccounts;

          /**
           * Can send funds from a FinancialAccount to a debit card owned by a different entity.
           */
          cards?: OutboundPayments.Cards;

          /**
           * Can send funds from a FinancialAccount to a FinancialAccount owned by a different entity.
           */
          financial_accounts?: OutboundPayments.FinancialAccounts;
        }

        export interface OutboundTransfers {
          /**
           * Can send funds from a FinancialAccount to a bank account belonging to the same user.
           */
          bank_accounts?: OutboundTransfers.BankAccounts;

          /**
           * Can send funds from a FinancialAccount to another FinancialAccount belonging to the same user.
           */
          financial_accounts?: OutboundTransfers.FinancialAccounts;
        }

        export interface ReceivedCredits {
          /**
           * Can receive credits to a bank-account like financial address to credit a FinancialAccount.
           */
          bank_accounts?: ReceivedCredits.BankAccounts;
        }

        export interface ReceivedDebits {
          /**
           * Can receive debits to a FinancialAccount from a bank account.
           */
          bank_accounts?: ReceivedDebits.BankAccounts;
        }

        export namespace BusinessStorage {
          export interface Inbound {
            /**
             * Can receive business storage-type funds on Stripe in AUD.
             */
            aud?: Inbound.Aud;

            /**
             * Can receive business storage-type funds on Stripe in CAD.
             */
            cad?: Inbound.Cad;

            /**
             * Can receive business storage-type funds on Stripe in DKK.
             */
            dkk?: Inbound.Dkk;

            /**
             * Can receive business storage-type funds on Stripe in EUR.
             */
            eur?: Inbound.Eur;

            /**
             * Can receive business storage-type funds on Stripe in GBP.
             */
            gbp?: Inbound.Gbp;

            /**
             * Can receive business storage-type funds on Stripe in USD.
             */
            usd?: Inbound.Usd;
          }

          export interface Outbound {
            /**
             * Can send business storage-type funds on Stripe in AUD.
             */
            aud?: Outbound.Aud;

            /**
             * Can send business storage-type funds on Stripe in CAD.
             */
            cad?: Outbound.Cad;

            /**
             * Can send business storage-type funds on Stripe in DKK.
             */
            dkk?: Outbound.Dkk;

            /**
             * Can send business storage-type funds on Stripe in EUR.
             */
            eur?: Outbound.Eur;

            /**
             * Can send business storage-type funds on Stripe in GBP.
             */
            gbp?: Outbound.Gbp;

            /**
             * Can send business storage-type funds on Stripe in USD.
             */
            usd?: Outbound.Usd;
          }

          export namespace Inbound {
            export interface Aud {
              /**
               * The status of the Capability.
               */
              status: Aud.Status;

              /**
               * Additional details about the capability's status. This value is empty when `status` is `active`.
               */
              status_details: Array<Aud.StatusDetail>;
            }

            export interface Cad {
              /**
               * The status of the Capability.
               */
              status: Cad.Status;

              /**
               * Additional details about the capability's status. This value is empty when `status` is `active`.
               */
              status_details: Array<Cad.StatusDetail>;
            }

            export interface Dkk {
              /**
               * The status of the Capability.
               */
              status: Dkk.Status;

              /**
               * Additional details about the capability's status. This value is empty when `status` is `active`.
               */
              status_details: Array<Dkk.StatusDetail>;
            }

            export interface Eur {
              /**
               * The status of the Capability.
               */
              status: Eur.Status;

              /**
               * Additional details about the capability's status. This value is empty when `status` is `active`.
               */
              status_details: Array<Eur.StatusDetail>;
            }

            export interface Gbp {
              /**
               * The status of the Capability.
               */
              status: Gbp.Status;

              /**
               * Additional details about the capability's status. This value is empty when `status` is `active`.
               */
              status_details: Array<Gbp.StatusDetail>;
            }

            export interface Usd {
              /**
               * The status of the Capability.
               */
              status: Usd.Status;

              /**
               * Additional details about the capability's status. This value is empty when `status` is `active`.
               */
              status_details: Array<Usd.StatusDetail>;
            }

            export namespace Aud {
              export type Status =
                | 'active'
                | 'pending'
                | 'rejected'
                | 'restricted'
                | 'unsupported';

              export interface StatusDetail {
                /**
                 * Machine-readable code explaining the reason for the Capability to be in its current status.
                 */
                code: StatusDetail.Code;

                /**
                 * Machine-readable code explaining how to make the Capability active.
                 */
                resolution: StatusDetail.Resolution;
              }

              export namespace StatusDetail {
                export type Code =
                  | 'determining_status'
                  | 'rejected_fraud'
                  | 'rejected_incomplete_verification'
                  | 'rejected_listed'
                  | 'rejected_other'
                  | 'rejected_platform_fraud'
                  | 'rejected_platform_other'
                  | 'rejected_platform_terms_of_service'
                  | 'rejected_terms_of_service'
                  | 'requirements_past_due'
                  | 'requirements_pending_verification'
                  | 'restricted_other'
                  | 'unsupported_business'
                  | 'unsupported_country'
                  | 'unsupported_entity_type';

                export type Resolution =
                  | 'contact_stripe'
                  | 'no_resolution'
                  | 'provide_info';
              }
            }

            export namespace Cad {
              export type Status =
                | 'active'
                | 'pending'
                | 'rejected'
                | 'restricted'
                | 'unsupported';

              export interface StatusDetail {
                /**
                 * Machine-readable code explaining the reason for the Capability to be in its current status.
                 */
                code: StatusDetail.Code;

                /**
                 * Machine-readable code explaining how to make the Capability active.
                 */
                resolution: StatusDetail.Resolution;
              }

              export namespace StatusDetail {
                export type Code =
                  | 'determining_status'
                  | 'rejected_fraud'
                  | 'rejected_incomplete_verification'
                  | 'rejected_listed'
                  | 'rejected_other'
                  | 'rejected_platform_fraud'
                  | 'rejected_platform_other'
                  | 'rejected_platform_terms_of_service'
                  | 'rejected_terms_of_service'
                  | 'requirements_past_due'
                  | 'requirements_pending_verification'
                  | 'restricted_other'
                  | 'unsupported_business'
                  | 'unsupported_country'
                  | 'unsupported_entity_type';

                export type Resolution =
                  | 'contact_stripe'
                  | 'no_resolution'
                  | 'provide_info';
              }
            }

            export namespace Dkk {
              export type Status =
                | 'active'
                | 'pending'
                | 'rejected'
                | 'restricted'
                | 'unsupported';

              export interface StatusDetail {
                /**
                 * Machine-readable code explaining the reason for the Capability to be in its current status.
                 */
                code: StatusDetail.Code;

                /**
                 * Machine-readable code explaining how to make the Capability active.
                 */
                resolution: StatusDetail.Resolution;
              }

              export namespace StatusDetail {
                export type Code =
                  | 'determining_status'
                  | 'rejected_fraud'
                  | 'rejected_incomplete_verification'
                  | 'rejected_listed'
                  | 'rejected_other'
                  | 'rejected_platform_fraud'
                  | 'rejected_platform_other'
                  | 'rejected_platform_terms_of_service'
                  | 'rejected_terms_of_service'
                  | 'requirements_past_due'
                  | 'requirements_pending_verification'
                  | 'restricted_other'
                  | 'unsupported_business'
                  | 'unsupported_country'
                  | 'unsupported_entity_type';

                export type Resolution =
                  | 'contact_stripe'
                  | 'no_resolution'
                  | 'provide_info';
              }
            }

            export namespace Eur {
              export type Status =
                | 'active'
                | 'pending'
                | 'rejected'
                | 'restricted'
                | 'unsupported';

              export interface StatusDetail {
                /**
                 * Machine-readable code explaining the reason for the Capability to be in its current status.
                 */
                code: StatusDetail.Code;

                /**
                 * Machine-readable code explaining how to make the Capability active.
                 */
                resolution: StatusDetail.Resolution;
              }

              export namespace StatusDetail {
                export type Code =
                  | 'determining_status'
                  | 'rejected_fraud'
                  | 'rejected_incomplete_verification'
                  | 'rejected_listed'
                  | 'rejected_other'
                  | 'rejected_platform_fraud'
                  | 'rejected_platform_other'
                  | 'rejected_platform_terms_of_service'
                  | 'rejected_terms_of_service'
                  | 'requirements_past_due'
                  | 'requirements_pending_verification'
                  | 'restricted_other'
                  | 'unsupported_business'
                  | 'unsupported_country'
                  | 'unsupported_entity_type';

                export type Resolution =
                  | 'contact_stripe'
                  | 'no_resolution'
                  | 'provide_info';
              }
            }

            export namespace Gbp {
              export type Status =
                | 'active'
                | 'pending'
                | 'rejected'
                | 'restricted'
                | 'unsupported';

              export interface StatusDetail {
                /**
                 * Machine-readable code explaining the reason for the Capability to be in its current status.
                 */
                code: StatusDetail.Code;

                /**
                 * Machine-readable code explaining how to make the Capability active.
                 */
                resolution: StatusDetail.Resolution;
              }

              export namespace StatusDetail {
                export type Code =
                  | 'determining_status'
                  | 'rejected_fraud'
                  | 'rejected_incomplete_verification'
                  | 'rejected_listed'
                  | 'rejected_other'
                  | 'rejected_platform_fraud'
                  | 'rejected_platform_other'
                  | 'rejected_platform_terms_of_service'
                  | 'rejected_terms_of_service'
                  | 'requirements_past_due'
                  | 'requirements_pending_verification'
                  | 'restricted_other'
                  | 'unsupported_business'
                  | 'unsupported_country'
                  | 'unsupported_entity_type';

                export type Resolution =
                  | 'contact_stripe'
                  | 'no_resolution'
                  | 'provide_info';
              }
            }

            export namespace Usd {
              export type Status =
                | 'active'
                | 'pending'
                | 'rejected'
                | 'restricted'
                | 'unsupported';

              export interface StatusDetail {
                /**
                 * Machine-readable code explaining the reason for the Capability to be in its current status.
                 */
                code: StatusDetail.Code;

                /**
                 * Machine-readable code explaining how to make the Capability active.
                 */
                resolution: StatusDetail.Resolution;
              }

              export namespace StatusDetail {
                export type Code =
                  | 'determining_status'
                  | 'rejected_fraud'
                  | 'rejected_incomplete_verification'
                  | 'rejected_listed'
                  | 'rejected_other'
                  | 'rejected_platform_fraud'
                  | 'rejected_platform_other'
                  | 'rejected_platform_terms_of_service'
                  | 'rejected_terms_of_service'
                  | 'requirements_past_due'
                  | 'requirements_pending_verification'
                  | 'restricted_other'
                  | 'unsupported_business'
                  | 'unsupported_country'
                  | 'unsupported_entity_type';

                export type Resolution =
                  | 'contact_stripe'
                  | 'no_resolution'
                  | 'provide_info';
              }
            }
          }

          export namespace Outbound {
            export interface Aud {
              /**
               * The status of the Capability.
               */
              status: Aud.Status;

              /**
               * Additional details about the capability's status. This value is empty when `status` is `active`.
               */
              status_details: Array<Aud.StatusDetail>;
            }

            export interface Cad {
              /**
               * The status of the Capability.
               */
              status: Cad.Status;

              /**
               * Additional details about the capability's status. This value is empty when `status` is `active`.
               */
              status_details: Array<Cad.StatusDetail>;
            }

            export interface Dkk {
              /**
               * The status of the Capability.
               */
              status: Dkk.Status;

              /**
               * Additional details about the capability's status. This value is empty when `status` is `active`.
               */
              status_details: Array<Dkk.StatusDetail>;
            }

            export interface Eur {
              /**
               * The status of the Capability.
               */
              status: Eur.Status;

              /**
               * Additional details about the capability's status. This value is empty when `status` is `active`.
               */
              status_details: Array<Eur.StatusDetail>;
            }

            export interface Gbp {
              /**
               * The status of the Capability.
               */
              status: Gbp.Status;

              /**
               * Additional details about the capability's status. This value is empty when `status` is `active`.
               */
              status_details: Array<Gbp.StatusDetail>;
            }

            export interface Usd {
              /**
               * The status of the Capability.
               */
              status: Usd.Status;

              /**
               * Additional details about the capability's status. This value is empty when `status` is `active`.
               */
              status_details: Array<Usd.StatusDetail>;
            }

            export namespace Aud {
              export type Status =
                | 'active'
                | 'pending'
                | 'rejected'
                | 'restricted'
                | 'unsupported';

              export interface StatusDetail {
                /**
                 * Machine-readable code explaining the reason for the Capability to be in its current status.
                 */
                code: StatusDetail.Code;

                /**
                 * Machine-readable code explaining how to make the Capability active.
                 */
                resolution: StatusDetail.Resolution;
              }

              export namespace StatusDetail {
                export type Code =
                  | 'determining_status'
                  | 'rejected_fraud'
                  | 'rejected_incomplete_verification'
                  | 'rejected_listed'
                  | 'rejected_other'
                  | 'rejected_platform_fraud'
                  | 'rejected_platform_other'
                  | 'rejected_platform_terms_of_service'
                  | 'rejected_terms_of_service'
                  | 'requirements_past_due'
                  | 'requirements_pending_verification'
                  | 'restricted_other'
                  | 'unsupported_business'
                  | 'unsupported_country'
                  | 'unsupported_entity_type';

                export type Resolution =
                  | 'contact_stripe'
                  | 'no_resolution'
                  | 'provide_info';
              }
            }

            export namespace Cad {
              export type Status =
                | 'active'
                | 'pending'
                | 'rejected'
                | 'restricted'
                | 'unsupported';

              export interface StatusDetail {
                /**
                 * Machine-readable code explaining the reason for the Capability to be in its current status.
                 */
                code: StatusDetail.Code;

                /**
                 * Machine-readable code explaining how to make the Capability active.
                 */
                resolution: StatusDetail.Resolution;
              }

              export namespace StatusDetail {
                export type Code =
                  | 'determining_status'
                  | 'rejected_fraud'
                  | 'rejected_incomplete_verification'
                  | 'rejected_listed'
                  | 'rejected_other'
                  | 'rejected_platform_fraud'
                  | 'rejected_platform_other'
                  | 'rejected_platform_terms_of_service'
                  | 'rejected_terms_of_service'
                  | 'requirements_past_due'
                  | 'requirements_pending_verification'
                  | 'restricted_other'
                  | 'unsupported_business'
                  | 'unsupported_country'
                  | 'unsupported_entity_type';

                export type Resolution =
                  | 'contact_stripe'
                  | 'no_resolution'
                  | 'provide_info';
              }
            }

            export namespace Dkk {
              export type Status =
                | 'active'
                | 'pending'
                | 'rejected'
                | 'restricted'
                | 'unsupported';

              export interface StatusDetail {
                /**
                 * Machine-readable code explaining the reason for the Capability to be in its current status.
                 */
                code: StatusDetail.Code;

                /**
                 * Machine-readable code explaining how to make the Capability active.
                 */
                resolution: StatusDetail.Resolution;
              }

              export namespace StatusDetail {
                export type Code =
                  | 'determining_status'
                  | 'rejected_fraud'
                  | 'rejected_incomplete_verification'
                  | 'rejected_listed'
                  | 'rejected_other'
                  | 'rejected_platform_fraud'
                  | 'rejected_platform_other'
                  | 'rejected_platform_terms_of_service'
                  | 'rejected_terms_of_service'
                  | 'requirements_past_due'
                  | 'requirements_pending_verification'
                  | 'restricted_other'
                  | 'unsupported_business'
                  | 'unsupported_country'
                  | 'unsupported_entity_type';

                export type Resolution =
                  | 'contact_stripe'
                  | 'no_resolution'
                  | 'provide_info';
              }
            }

            export namespace Eur {
              export type Status =
                | 'active'
                | 'pending'
                | 'rejected'
                | 'restricted'
                | 'unsupported';

              export interface StatusDetail {
                /**
                 * Machine-readable code explaining the reason for the Capability to be in its current status.
                 */
                code: StatusDetail.Code;

                /**
                 * Machine-readable code explaining how to make the Capability active.
                 */
                resolution: StatusDetail.Resolution;
              }

              export namespace StatusDetail {
                export type Code =
                  | 'determining_status'
                  | 'rejected_fraud'
                  | 'rejected_incomplete_verification'
                  | 'rejected_listed'
                  | 'rejected_other'
                  | 'rejected_platform_fraud'
                  | 'rejected_platform_other'
                  | 'rejected_platform_terms_of_service'
                  | 'rejected_terms_of_service'
                  | 'requirements_past_due'
                  | 'requirements_pending_verification'
                  | 'restricted_other'
                  | 'unsupported_business'
                  | 'unsupported_country'
                  | 'unsupported_entity_type';

                export type Resolution =
                  | 'contact_stripe'
                  | 'no_resolution'
                  | 'provide_info';
              }
            }

            export namespace Gbp {
              export type Status =
                | 'active'
                | 'pending'
                | 'rejected'
                | 'restricted'
                | 'unsupported';

              export interface StatusDetail {
                /**
                 * Machine-readable code explaining the reason for the Capability to be in its current status.
                 */
                code: StatusDetail.Code;

                /**
                 * Machine-readable code explaining how to make the Capability active.
                 */
                resolution: StatusDetail.Resolution;
              }

              export namespace StatusDetail {
                export type Code =
                  | 'determining_status'
                  | 'rejected_fraud'
                  | 'rejected_incomplete_verification'
                  | 'rejected_listed'
                  | 'rejected_other'
                  | 'rejected_platform_fraud'
                  | 'rejected_platform_other'
                  | 'rejected_platform_terms_of_service'
                  | 'rejected_terms_of_service'
                  | 'requirements_past_due'
                  | 'requirements_pending_verification'
                  | 'restricted_other'
                  | 'unsupported_business'
                  | 'unsupported_country'
                  | 'unsupported_entity_type';

                export type Resolution =
                  | 'contact_stripe'
                  | 'no_resolution'
                  | 'provide_info';
              }
            }

            export namespace Usd {
              export type Status =
                | 'active'
                | 'pending'
                | 'rejected'
                | 'restricted'
                | 'unsupported';

              export interface StatusDetail {
                /**
                 * Machine-readable code explaining the reason for the Capability to be in its current status.
                 */
                code: StatusDetail.Code;

                /**
                 * Machine-readable code explaining how to make the Capability active.
                 */
                resolution: StatusDetail.Resolution;
              }

              export namespace StatusDetail {
                export type Code =
                  | 'determining_status'
                  | 'rejected_fraud'
                  | 'rejected_incomplete_verification'
                  | 'rejected_listed'
                  | 'rejected_other'
                  | 'rejected_platform_fraud'
                  | 'rejected_platform_other'
                  | 'rejected_platform_terms_of_service'
                  | 'rejected_terms_of_service'
                  | 'requirements_past_due'
                  | 'requirements_pending_verification'
                  | 'restricted_other'
                  | 'unsupported_business'
                  | 'unsupported_country'
                  | 'unsupported_entity_type';

                export type Resolution =
                  | 'contact_stripe'
                  | 'no_resolution'
                  | 'provide_info';
              }
            }
          }
        }

        export namespace InboundTransfers {
          export interface BankAccounts {
            /**
             * The status of the Capability.
             */
            status: BankAccounts.Status;

            /**
             * Additional details about the capability's status. This value is empty when `status` is `active`.
             */
            status_details: Array<BankAccounts.StatusDetail>;
          }

          export namespace BankAccounts {
            export type Status =
              | 'active'
              | 'pending'
              | 'rejected'
              | 'restricted'
              | 'unsupported';

            export interface StatusDetail {
              /**
               * Machine-readable code explaining the reason for the Capability to be in its current status.
               */
              code: StatusDetail.Code;

              /**
               * Machine-readable code explaining how to make the Capability active.
               */
              resolution: StatusDetail.Resolution;
            }

            export namespace StatusDetail {
              export type Code =
                | 'determining_status'
                | 'rejected_fraud'
                | 'rejected_incomplete_verification'
                | 'rejected_listed'
                | 'rejected_other'
                | 'rejected_platform_fraud'
                | 'rejected_platform_other'
                | 'rejected_platform_terms_of_service'
                | 'rejected_terms_of_service'
                | 'requirements_past_due'
                | 'requirements_pending_verification'
                | 'restricted_other'
                | 'unsupported_business'
                | 'unsupported_country'
                | 'unsupported_entity_type';

              export type Resolution =
                | 'contact_stripe'
                | 'no_resolution'
                | 'provide_info';
            }
          }
        }

        export namespace OutboundPayments {
          export interface BankAccounts {
            /**
             * The status of the Capability.
             */
            status: BankAccounts.Status;

            /**
             * Additional details about the capability's status. This value is empty when `status` is `active`.
             */
            status_details: Array<BankAccounts.StatusDetail>;
          }

          export interface Cards {
            /**
             * The status of the Capability.
             */
            status: Cards.Status;

            /**
             * Additional details about the capability's status. This value is empty when `status` is `active`.
             */
            status_details: Array<Cards.StatusDetail>;
          }

          export interface FinancialAccounts {
            /**
             * The status of the Capability.
             */
            status: FinancialAccounts.Status;

            /**
             * Additional details about the capability's status. This value is empty when `status` is `active`.
             */
            status_details: Array<FinancialAccounts.StatusDetail>;
          }

          export namespace BankAccounts {
            export type Status =
              | 'active'
              | 'pending'
              | 'rejected'
              | 'restricted'
              | 'unsupported';

            export interface StatusDetail {
              /**
               * Machine-readable code explaining the reason for the Capability to be in its current status.
               */
              code: StatusDetail.Code;

              /**
               * Machine-readable code explaining how to make the Capability active.
               */
              resolution: StatusDetail.Resolution;
            }

            export namespace StatusDetail {
              export type Code =
                | 'determining_status'
                | 'rejected_fraud'
                | 'rejected_incomplete_verification'
                | 'rejected_listed'
                | 'rejected_other'
                | 'rejected_platform_fraud'
                | 'rejected_platform_other'
                | 'rejected_platform_terms_of_service'
                | 'rejected_terms_of_service'
                | 'requirements_past_due'
                | 'requirements_pending_verification'
                | 'restricted_other'
                | 'unsupported_business'
                | 'unsupported_country'
                | 'unsupported_entity_type';

              export type Resolution =
                | 'contact_stripe'
                | 'no_resolution'
                | 'provide_info';
            }
          }

          export namespace Cards {
            export type Status =
              | 'active'
              | 'pending'
              | 'rejected'
              | 'restricted'
              | 'unsupported';

            export interface StatusDetail {
              /**
               * Machine-readable code explaining the reason for the Capability to be in its current status.
               */
              code: StatusDetail.Code;

              /**
               * Machine-readable code explaining how to make the Capability active.
               */
              resolution: StatusDetail.Resolution;
            }

            export namespace StatusDetail {
              export type Code =
                | 'determining_status'
                | 'rejected_fraud'
                | 'rejected_incomplete_verification'
                | 'rejected_listed'
                | 'rejected_other'
                | 'rejected_platform_fraud'
                | 'rejected_platform_other'
                | 'rejected_platform_terms_of_service'
                | 'rejected_terms_of_service'
                | 'requirements_past_due'
                | 'requirements_pending_verification'
                | 'restricted_other'
                | 'unsupported_business'
                | 'unsupported_country'
                | 'unsupported_entity_type';

              export type Resolution =
                | 'contact_stripe'
                | 'no_resolution'
                | 'provide_info';
            }
          }

          export namespace FinancialAccounts {
            export type Status =
              | 'active'
              | 'pending'
              | 'rejected'
              | 'restricted'
              | 'unsupported';

            export interface StatusDetail {
              /**
               * Machine-readable code explaining the reason for the Capability to be in its current status.
               */
              code: StatusDetail.Code;

              /**
               * Machine-readable code explaining how to make the Capability active.
               */
              resolution: StatusDetail.Resolution;
            }

            export namespace StatusDetail {
              export type Code =
                | 'determining_status'
                | 'rejected_fraud'
                | 'rejected_incomplete_verification'
                | 'rejected_listed'
                | 'rejected_other'
                | 'rejected_platform_fraud'
                | 'rejected_platform_other'
                | 'rejected_platform_terms_of_service'
                | 'rejected_terms_of_service'
                | 'requirements_past_due'
                | 'requirements_pending_verification'
                | 'restricted_other'
                | 'unsupported_business'
                | 'unsupported_country'
                | 'unsupported_entity_type';

              export type Resolution =
                | 'contact_stripe'
                | 'no_resolution'
                | 'provide_info';
            }
          }
        }

        export namespace OutboundTransfers {
          export interface BankAccounts {
            /**
             * The status of the Capability.
             */
            status: BankAccounts.Status;

            /**
             * Additional details about the capability's status. This value is empty when `status` is `active`.
             */
            status_details: Array<BankAccounts.StatusDetail>;
          }

          export interface FinancialAccounts {
            /**
             * The status of the Capability.
             */
            status: FinancialAccounts.Status;

            /**
             * Additional details about the capability's status. This value is empty when `status` is `active`.
             */
            status_details: Array<FinancialAccounts.StatusDetail>;
          }

          export namespace BankAccounts {
            export type Status =
              | 'active'
              | 'pending'
              | 'rejected'
              | 'restricted'
              | 'unsupported';

            export interface StatusDetail {
              /**
               * Machine-readable code explaining the reason for the Capability to be in its current status.
               */
              code: StatusDetail.Code;

              /**
               * Machine-readable code explaining how to make the Capability active.
               */
              resolution: StatusDetail.Resolution;
            }

            export namespace StatusDetail {
              export type Code =
                | 'determining_status'
                | 'rejected_fraud'
                | 'rejected_incomplete_verification'
                | 'rejected_listed'
                | 'rejected_other'
                | 'rejected_platform_fraud'
                | 'rejected_platform_other'
                | 'rejected_platform_terms_of_service'
                | 'rejected_terms_of_service'
                | 'requirements_past_due'
                | 'requirements_pending_verification'
                | 'restricted_other'
                | 'unsupported_business'
                | 'unsupported_country'
                | 'unsupported_entity_type';

              export type Resolution =
                | 'contact_stripe'
                | 'no_resolution'
                | 'provide_info';
            }
          }

          export namespace FinancialAccounts {
            export type Status =
              | 'active'
              | 'pending'
              | 'rejected'
              | 'restricted'
              | 'unsupported';

            export interface StatusDetail {
              /**
               * Machine-readable code explaining the reason for the Capability to be in its current status.
               */
              code: StatusDetail.Code;

              /**
               * Machine-readable code explaining how to make the Capability active.
               */
              resolution: StatusDetail.Resolution;
            }

            export namespace StatusDetail {
              export type Code =
                | 'determining_status'
                | 'rejected_fraud'
                | 'rejected_incomplete_verification'
                | 'rejected_listed'
                | 'rejected_other'
                | 'rejected_platform_fraud'
                | 'rejected_platform_other'
                | 'rejected_platform_terms_of_service'
                | 'rejected_terms_of_service'
                | 'requirements_past_due'
                | 'requirements_pending_verification'
                | 'restricted_other'
                | 'unsupported_business'
                | 'unsupported_country'
                | 'unsupported_entity_type';

              export type Resolution =
                | 'contact_stripe'
                | 'no_resolution'
                | 'provide_info';
            }
          }
        }

        export namespace ReceivedCredits {
          export interface BankAccounts {
            /**
             * The status of the Capability.
             */
            status: BankAccounts.Status;

            /**
             * Additional details about the capability's status. This value is empty when `status` is `active`.
             */
            status_details: Array<BankAccounts.StatusDetail>;
          }

          export namespace BankAccounts {
            export type Status =
              | 'active'
              | 'pending'
              | 'rejected'
              | 'restricted'
              | 'unsupported';

            export interface StatusDetail {
              /**
               * Machine-readable code explaining the reason for the Capability to be in its current status.
               */
              code: StatusDetail.Code;

              /**
               * Machine-readable code explaining how to make the Capability active.
               */
              resolution: StatusDetail.Resolution;
            }

            export namespace StatusDetail {
              export type Code =
                | 'determining_status'
                | 'rejected_fraud'
                | 'rejected_incomplete_verification'
                | 'rejected_listed'
                | 'rejected_other'
                | 'rejected_platform_fraud'
                | 'rejected_platform_other'
                | 'rejected_platform_terms_of_service'
                | 'rejected_terms_of_service'
                | 'requirements_past_due'
                | 'requirements_pending_verification'
                | 'restricted_other'
                | 'unsupported_business'
                | 'unsupported_country'
                | 'unsupported_entity_type';

              export type Resolution =
                | 'contact_stripe'
                | 'no_resolution'
                | 'provide_info';
            }
          }
        }

        export namespace ReceivedDebits {
          export interface BankAccounts {
            /**
             * The status of the Capability.
             */
            status: BankAccounts.Status;

            /**
             * Additional details about the capability's status. This value is empty when `status` is `active`.
             */
            status_details: Array<BankAccounts.StatusDetail>;
          }

          export namespace BankAccounts {
            export type Status =
              | 'active'
              | 'pending'
              | 'rejected'
              | 'restricted'
              | 'unsupported';

            export interface StatusDetail {
              /**
               * Machine-readable code explaining the reason for the Capability to be in its current status.
               */
              code: StatusDetail.Code;

              /**
               * Machine-readable code explaining how to make the Capability active.
               */
              resolution: StatusDetail.Resolution;
            }

            export namespace StatusDetail {
              export type Code =
                | 'determining_status'
                | 'rejected_fraud'
                | 'rejected_incomplete_verification'
                | 'rejected_listed'
                | 'rejected_other'
                | 'rejected_platform_fraud'
                | 'rejected_platform_other'
                | 'rejected_platform_terms_of_service'
                | 'rejected_terms_of_service'
                | 'requirements_past_due'
                | 'requirements_pending_verification'
                | 'restricted_other'
                | 'unsupported_business'
                | 'unsupported_country'
                | 'unsupported_entity_type';

              export type Resolution =
                | 'contact_stripe'
                | 'no_resolution'
                | 'provide_info';
            }
          }
        }
      }
    }

    export namespace Recipient {
      export interface Capabilities {
        /**
         * Capabilities that enable OutboundPayments to a bank account linked to this Account.
         */
        bank_accounts?: Capabilities.BankAccounts;

        /**
         * Enables this Account to receive OutboundPayments to a linked debit card.
         */
        cards?: Capabilities.Cards;

        /**
         * Enables this Account to receive OutboundPayments to a linked crypto wallet.
         */
        crypto_wallets?: Capabilities.CryptoWallets;

        /**
         * Capabilities that enable the recipient to manage their Stripe Balance (/v1/balance).
         */
        stripe_balance?: Capabilities.StripeBalance;
      }

      export namespace Capabilities {
        export interface BankAccounts {
          /**
           * Enables this Account to receive OutboundPayments to linked bank accounts over ACH rails.
           */
          ach?: BankAccounts.Ach;

          /**
           * Enables this Account to receive OutboundPayments to linked bank accounts over Fedwire or CHIPS.
           */
          fedwire?: BankAccounts.Fedwire;

          /**
           * Enables this Account to receive OutboundPayments to linked bank accounts over FPS rails.
           */
          fps?: BankAccounts.Fps;

          /**
           * Enables this Account to receive OutboundPayments to linked bank accounts over local networks.
           */
          local?: BankAccounts.Local;

          /**
           * Enables this Account to receive OutboundPayments to linked bank accounts over RTP rails.
           */
          rtp?: BankAccounts.Rtp;

          /**
           * Enables this Account to receive OutboundPayments to linked bank accounts over SEPA rails.
           */
          sepa?: BankAccounts.Sepa;

          /**
           * Enables this Account to receive OutboundPayments to linked bank accounts over SEPA instant (real time) rails.
           */
          sepa_instant?: BankAccounts.SepaInstant;

          /**
           * Enables this Account to receive OutboundPayments to linked bank accounts over SWIFT.
           */
          swift?: BankAccounts.Swift;
        }

        export interface Cards {
          /**
           * The status of the Capability.
           */
          status: Cards.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<Cards.StatusDetail>;
        }

        export interface CryptoWallets {
          /**
           * The status of the Capability.
           */
          status: CryptoWallets.Status;

          /**
           * Additional details about the capability's status. This value is empty when `status` is `active`.
           */
          status_details: Array<CryptoWallets.StatusDetail>;
        }

        export interface StripeBalance {
          /**
           * Enables this Account to complete payouts from their Stripe Balance (/v1/balance).
           */
          payouts?: StripeBalance.Payouts;

          /**
           * Enables this Account to receive /v1/transfers into their Stripe Balance (/v1/balance). Use this capability if the Account will not be the Merchant of Record, like with Separate Charges & Transfers, or Destination Charges without on_behalf_of set.
           */
          stripe_transfers?: StripeBalance.StripeTransfers;
        }

        export namespace BankAccounts {
          export interface Ach {
            /**
             * The status of the Capability.
             */
            status: Ach.Status;

            /**
             * Additional details about the capability's status. This value is empty when `status` is `active`.
             */
            status_details: Array<Ach.StatusDetail>;
          }

          export interface Fedwire {
            /**
             * The status of the Capability.
             */
            status: Fedwire.Status;

            /**
             * Additional details about the capability's status. This value is empty when `status` is `active`.
             */
            status_details: Array<Fedwire.StatusDetail>;
          }

          export interface Fps {
            /**
             * The status of the Capability.
             */
            status: Fps.Status;

            /**
             * Additional details about the capability's status. This value is empty when `status` is `active`.
             */
            status_details: Array<Fps.StatusDetail>;
          }

          export interface Local {
            /**
             * The status of the Capability.
             */
            status: Local.Status;

            /**
             * Additional details about the capability's status. This value is empty when `status` is `active`.
             */
            status_details: Array<Local.StatusDetail>;
          }

          export interface Rtp {
            /**
             * The status of the Capability.
             */
            status: Rtp.Status;

            /**
             * Additional details about the capability's status. This value is empty when `status` is `active`.
             */
            status_details: Array<Rtp.StatusDetail>;
          }

          export interface Sepa {
            /**
             * The status of the Capability.
             */
            status: Sepa.Status;

            /**
             * Additional details about the capability's status. This value is empty when `status` is `active`.
             */
            status_details: Array<Sepa.StatusDetail>;
          }

          export interface SepaInstant {
            /**
             * The status of the Capability.
             */
            status: SepaInstant.Status;

            /**
             * Additional details about the capability's status. This value is empty when `status` is `active`.
             */
            status_details: Array<SepaInstant.StatusDetail>;
          }

          export interface Swift {
            /**
             * The status of the Capability.
             */
            status: Swift.Status;

            /**
             * Additional details about the capability's status. This value is empty when `status` is `active`.
             */
            status_details: Array<Swift.StatusDetail>;
          }

          export namespace Ach {
            export type Status =
              | 'active'
              | 'pending'
              | 'rejected'
              | 'restricted'
              | 'unsupported';

            export interface StatusDetail {
              /**
               * Machine-readable code explaining the reason for the Capability to be in its current status.
               */
              code: StatusDetail.Code;

              /**
               * Machine-readable code explaining how to make the Capability active.
               */
              resolution: StatusDetail.Resolution;
            }

            export namespace StatusDetail {
              export type Code =
                | 'determining_status'
                | 'rejected_fraud'
                | 'rejected_incomplete_verification'
                | 'rejected_listed'
                | 'rejected_other'
                | 'rejected_platform_fraud'
                | 'rejected_platform_other'
                | 'rejected_platform_terms_of_service'
                | 'rejected_terms_of_service'
                | 'requirements_past_due'
                | 'requirements_pending_verification'
                | 'restricted_other'
                | 'unsupported_business'
                | 'unsupported_country'
                | 'unsupported_entity_type';

              export type Resolution =
                | 'contact_stripe'
                | 'no_resolution'
                | 'provide_info';
            }
          }

          export namespace Fedwire {
            export type Status =
              | 'active'
              | 'pending'
              | 'rejected'
              | 'restricted'
              | 'unsupported';

            export interface StatusDetail {
              /**
               * Machine-readable code explaining the reason for the Capability to be in its current status.
               */
              code: StatusDetail.Code;

              /**
               * Machine-readable code explaining how to make the Capability active.
               */
              resolution: StatusDetail.Resolution;
            }

            export namespace StatusDetail {
              export type Code =
                | 'determining_status'
                | 'rejected_fraud'
                | 'rejected_incomplete_verification'
                | 'rejected_listed'
                | 'rejected_other'
                | 'rejected_platform_fraud'
                | 'rejected_platform_other'
                | 'rejected_platform_terms_of_service'
                | 'rejected_terms_of_service'
                | 'requirements_past_due'
                | 'requirements_pending_verification'
                | 'restricted_other'
                | 'unsupported_business'
                | 'unsupported_country'
                | 'unsupported_entity_type';

              export type Resolution =
                | 'contact_stripe'
                | 'no_resolution'
                | 'provide_info';
            }
          }

          export namespace Fps {
            export type Status =
              | 'active'
              | 'pending'
              | 'rejected'
              | 'restricted'
              | 'unsupported';

            export interface StatusDetail {
              /**
               * Machine-readable code explaining the reason for the Capability to be in its current status.
               */
              code: StatusDetail.Code;

              /**
               * Machine-readable code explaining how to make the Capability active.
               */
              resolution: StatusDetail.Resolution;
            }

            export namespace StatusDetail {
              export type Code =
                | 'determining_status'
                | 'rejected_fraud'
                | 'rejected_incomplete_verification'
                | 'rejected_listed'
                | 'rejected_other'
                | 'rejected_platform_fraud'
                | 'rejected_platform_other'
                | 'rejected_platform_terms_of_service'
                | 'rejected_terms_of_service'
                | 'requirements_past_due'
                | 'requirements_pending_verification'
                | 'restricted_other'
                | 'unsupported_business'
                | 'unsupported_country'
                | 'unsupported_entity_type';

              export type Resolution =
                | 'contact_stripe'
                | 'no_resolution'
                | 'provide_info';
            }
          }

          export namespace Local {
            export type Status =
              | 'active'
              | 'pending'
              | 'rejected'
              | 'restricted'
              | 'unsupported';

            export interface StatusDetail {
              /**
               * Machine-readable code explaining the reason for the Capability to be in its current status.
               */
              code: StatusDetail.Code;

              /**
               * Machine-readable code explaining how to make the Capability active.
               */
              resolution: StatusDetail.Resolution;
            }

            export namespace StatusDetail {
              export type Code =
                | 'determining_status'
                | 'rejected_fraud'
                | 'rejected_incomplete_verification'
                | 'rejected_listed'
                | 'rejected_other'
                | 'rejected_platform_fraud'
                | 'rejected_platform_other'
                | 'rejected_platform_terms_of_service'
                | 'rejected_terms_of_service'
                | 'requirements_past_due'
                | 'requirements_pending_verification'
                | 'restricted_other'
                | 'unsupported_business'
                | 'unsupported_country'
                | 'unsupported_entity_type';

              export type Resolution =
                | 'contact_stripe'
                | 'no_resolution'
                | 'provide_info';
            }
          }

          export namespace Rtp {
            export type Status =
              | 'active'
              | 'pending'
              | 'rejected'
              | 'restricted'
              | 'unsupported';

            export interface StatusDetail {
              /**
               * Machine-readable code explaining the reason for the Capability to be in its current status.
               */
              code: StatusDetail.Code;

              /**
               * Machine-readable code explaining how to make the Capability active.
               */
              resolution: StatusDetail.Resolution;
            }

            export namespace StatusDetail {
              export type Code =
                | 'determining_status'
                | 'rejected_fraud'
                | 'rejected_incomplete_verification'
                | 'rejected_listed'
                | 'rejected_other'
                | 'rejected_platform_fraud'
                | 'rejected_platform_other'
                | 'rejected_platform_terms_of_service'
                | 'rejected_terms_of_service'
                | 'requirements_past_due'
                | 'requirements_pending_verification'
                | 'restricted_other'
                | 'unsupported_business'
                | 'unsupported_country'
                | 'unsupported_entity_type';

              export type Resolution =
                | 'contact_stripe'
                | 'no_resolution'
                | 'provide_info';
            }
          }

          export namespace Sepa {
            export type Status =
              | 'active'
              | 'pending'
              | 'rejected'
              | 'restricted'
              | 'unsupported';

            export interface StatusDetail {
              /**
               * Machine-readable code explaining the reason for the Capability to be in its current status.
               */
              code: StatusDetail.Code;

              /**
               * Machine-readable code explaining how to make the Capability active.
               */
              resolution: StatusDetail.Resolution;
            }

            export namespace StatusDetail {
              export type Code =
                | 'determining_status'
                | 'rejected_fraud'
                | 'rejected_incomplete_verification'
                | 'rejected_listed'
                | 'rejected_other'
                | 'rejected_platform_fraud'
                | 'rejected_platform_other'
                | 'rejected_platform_terms_of_service'
                | 'rejected_terms_of_service'
                | 'requirements_past_due'
                | 'requirements_pending_verification'
                | 'restricted_other'
                | 'unsupported_business'
                | 'unsupported_country'
                | 'unsupported_entity_type';

              export type Resolution =
                | 'contact_stripe'
                | 'no_resolution'
                | 'provide_info';
            }
          }

          export namespace SepaInstant {
            export type Status =
              | 'active'
              | 'pending'
              | 'rejected'
              | 'restricted'
              | 'unsupported';

            export interface StatusDetail {
              /**
               * Machine-readable code explaining the reason for the Capability to be in its current status.
               */
              code: StatusDetail.Code;

              /**
               * Machine-readable code explaining how to make the Capability active.
               */
              resolution: StatusDetail.Resolution;
            }

            export namespace StatusDetail {
              export type Code =
                | 'determining_status'
                | 'rejected_fraud'
                | 'rejected_incomplete_verification'
                | 'rejected_listed'
                | 'rejected_other'
                | 'rejected_platform_fraud'
                | 'rejected_platform_other'
                | 'rejected_platform_terms_of_service'
                | 'rejected_terms_of_service'
                | 'requirements_past_due'
                | 'requirements_pending_verification'
                | 'restricted_other'
                | 'unsupported_business'
                | 'unsupported_country'
                | 'unsupported_entity_type';

              export type Resolution =
                | 'contact_stripe'
                | 'no_resolution'
                | 'provide_info';
            }
          }

          export namespace Swift {
            export type Status =
              | 'active'
              | 'pending'
              | 'rejected'
              | 'restricted'
              | 'unsupported';

            export interface StatusDetail {
              /**
               * Machine-readable code explaining the reason for the Capability to be in its current status.
               */
              code: StatusDetail.Code;

              /**
               * Machine-readable code explaining how to make the Capability active.
               */
              resolution: StatusDetail.Resolution;
            }

            export namespace StatusDetail {
              export type Code =
                | 'determining_status'
                | 'rejected_fraud'
                | 'rejected_incomplete_verification'
                | 'rejected_listed'
                | 'rejected_other'
                | 'rejected_platform_fraud'
                | 'rejected_platform_other'
                | 'rejected_platform_terms_of_service'
                | 'rejected_terms_of_service'
                | 'requirements_past_due'
                | 'requirements_pending_verification'
                | 'restricted_other'
                | 'unsupported_business'
                | 'unsupported_country'
                | 'unsupported_entity_type';

              export type Resolution =
                | 'contact_stripe'
                | 'no_resolution'
                | 'provide_info';
            }
          }
        }

        export namespace Cards {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace CryptoWallets {
          export type Status =
            | 'active'
            | 'pending'
            | 'rejected'
            | 'restricted'
            | 'unsupported';

          export interface StatusDetail {
            /**
             * Machine-readable code explaining the reason for the Capability to be in its current status.
             */
            code: StatusDetail.Code;

            /**
             * Machine-readable code explaining how to make the Capability active.
             */
            resolution: StatusDetail.Resolution;
          }

          export namespace StatusDetail {
            export type Code =
              | 'determining_status'
              | 'rejected_fraud'
              | 'rejected_incomplete_verification'
              | 'rejected_listed'
              | 'rejected_other'
              | 'rejected_platform_fraud'
              | 'rejected_platform_other'
              | 'rejected_platform_terms_of_service'
              | 'rejected_terms_of_service'
              | 'requirements_past_due'
              | 'requirements_pending_verification'
              | 'restricted_other'
              | 'unsupported_business'
              | 'unsupported_country'
              | 'unsupported_entity_type';

            export type Resolution =
              | 'contact_stripe'
              | 'no_resolution'
              | 'provide_info';
          }
        }

        export namespace StripeBalance {
          export interface Payouts {
            /**
             * The status of the Capability.
             */
            status: Payouts.Status;

            /**
             * Additional details about the capability's status. This value is empty when `status` is `active`.
             */
            status_details: Array<Payouts.StatusDetail>;
          }

          export interface StripeTransfers {
            /**
             * The status of the Capability.
             */
            status: StripeTransfers.Status;

            /**
             * Additional details about the capability's status. This value is empty when `status` is `active`.
             */
            status_details: Array<StripeTransfers.StatusDetail>;
          }

          export namespace Payouts {
            export type Status =
              | 'active'
              | 'pending'
              | 'rejected'
              | 'restricted'
              | 'unsupported';

            export interface StatusDetail {
              /**
               * Machine-readable code explaining the reason for the Capability to be in its current status.
               */
              code: StatusDetail.Code;

              /**
               * Machine-readable code explaining how to make the Capability active.
               */
              resolution: StatusDetail.Resolution;
            }

            export namespace StatusDetail {
              export type Code =
                | 'determining_status'
                | 'rejected_fraud'
                | 'rejected_incomplete_verification'
                | 'rejected_listed'
                | 'rejected_other'
                | 'rejected_platform_fraud'
                | 'rejected_platform_other'
                | 'rejected_platform_terms_of_service'
                | 'rejected_terms_of_service'
                | 'requirements_past_due'
                | 'requirements_pending_verification'
                | 'restricted_other'
                | 'unsupported_business'
                | 'unsupported_country'
                | 'unsupported_entity_type';

              export type Resolution =
                | 'contact_stripe'
                | 'no_resolution'
                | 'provide_info';
            }
          }

          export namespace StripeTransfers {
            export type Status =
              | 'active'
              | 'pending'
              | 'rejected'
              | 'restricted'
              | 'unsupported';

            export interface StatusDetail {
              /**
               * Machine-readable code explaining the reason for the Capability to be in its current status.
               */
              code: StatusDetail.Code;

              /**
               * Machine-readable code explaining how to make the Capability active.
               */
              resolution: StatusDetail.Resolution;
            }

            export namespace StatusDetail {
              export type Code =
                | 'determining_status'
                | 'rejected_fraud'
                | 'rejected_incomplete_verification'
                | 'rejected_listed'
                | 'rejected_other'
                | 'rejected_platform_fraud'
                | 'rejected_platform_other'
                | 'rejected_platform_terms_of_service'
                | 'rejected_terms_of_service'
                | 'requirements_past_due'
                | 'requirements_pending_verification'
                | 'restricted_other'
                | 'unsupported_business'
                | 'unsupported_country'
                | 'unsupported_entity_type';

              export type Resolution =
                | 'contact_stripe'
                | 'no_resolution'
                | 'provide_info';
            }
          }
        }
      }
    }
  }

  export namespace Defaults {
    export type Locale =
      | 'ar-SA'
      | 'bg'
      | 'bg-BG'
      | 'cs'
      | 'cs-CZ'
      | 'da'
      | 'da-DK'
      | 'de'
      | 'de-DE'
      | 'el'
      | 'el-GR'
      | 'en'
      | 'en-AU'
      | 'en-CA'
      | 'en-GB'
      | 'en-IE'
      | 'en-IN'
      | 'en-NZ'
      | 'en-SG'
      | 'en-US'
      | 'es'
      | 'es-419'
      | 'es-ES'
      | 'et'
      | 'et-EE'
      | 'fi'
      | 'fil'
      | 'fil-PH'
      | 'fi-FI'
      | 'fr'
      | 'fr-CA'
      | 'fr-FR'
      | 'he-IL'
      | 'hr'
      | 'hr-HR'
      | 'hu'
      | 'hu-HU'
      | 'id'
      | 'id-ID'
      | 'it'
      | 'it-IT'
      | 'ja'
      | 'ja-JP'
      | 'ko'
      | 'ko-KR'
      | 'lt'
      | 'lt-LT'
      | 'lv'
      | 'lv-LV'
      | 'ms'
      | 'ms-MY'
      | 'mt'
      | 'mt-MT'
      | 'nb'
      | 'nb-NO'
      | 'nl'
      | 'nl-NL'
      | 'pl'
      | 'pl-PL'
      | 'pt'
      | 'pt-BR'
      | 'pt-PT'
      | 'ro'
      | 'ro-RO'
      | 'ru'
      | 'ru-RU'
      | 'sk'
      | 'sk-SK'
      | 'sl'
      | 'sl-SI'
      | 'sv'
      | 'sv-SE'
      | 'th'
      | 'th-TH'
      | 'tr'
      | 'tr-TR'
      | 'vi'
      | 'vi-VN'
      | 'zh'
      | 'zh-Hans'
      | 'zh-Hant-HK'
      | 'zh-Hant-TW'
      | 'zh-HK'
      | 'zh-TW'
      | OtherString;

    export interface Profile {
      /**
       * The business's publicly-available website.
       */
      business_url?: string;

      /**
       * The customer-facing business name.
       */
      doing_business_as?: string;

      /**
       * Internal-only description of the product sold or service provided by the business. It's used by Stripe for risk and underwriting purposes.
       */
      product_description?: string;
    }

    export interface Responsibilities {
      /**
       * The application that controls this account, relative to the caller. Null when no application controls the account.
       */
      application_controller?: Responsibilities.ApplicationController;

      /**
       * Controls who pays Stripe fees for direct charges and other pricing-control-eligible Stripe products. For new integrations, setting `losses_collector=application` requires `fees_collector=application`; legacy Custom and Express accounts can also use `application_custom` or `application_express`. For destination charges and separate charges and transfers, Stripe bills the platform regardless of this setting. Learn more about [fee behavior on connected accounts](https://docs.stripe.com/connect/direct-charges-fee-payer-behavior), including application fees and pricing considerations.
       */
      fees_collector?: Responsibilities.FeesCollector;

      /**
       * Controls who is responsible for payment-related negative balances on this account. The platform remains liable for negative balances on its own account. To use Stripe negative balance liability, your integration must meet [Managed Risk requirements](https://docs.stripe.com/connect/risk-management/managed-risk).
       */
      losses_collector?: Responsibilities.LossesCollector;

      /**
       * A value indicating responsibility for collecting requirements on this account.
       */
      requirements_collector: Responsibilities.RequirementsCollector;
    }

    export namespace Responsibilities {
      export type ApplicationController = 'other' | 'self';

      export type FeesCollector =
        | 'application'
        | 'application_custom'
        | 'application_express'
        | 'stripe';

      export type LossesCollector = 'application' | 'stripe';

      export type RequirementsCollector = 'application' | 'stripe';
    }
  }

  export namespace FutureRequirements {
    export interface Alternative {
      /**
       * The alternative sets of requirements that can be provided. Providing every entry in any one of these options resolves all of the requirements in `original_entries`.
       */
      options: Array<Alternative.Option>;

      /**
       * The requirements that can be satisfied either directly, or by providing every entry in any one of `options`.
       */
      original_entries: Array<Alternative.OriginalEntry>;
    }

    export interface Entry {
      /**
       * Indicates whether the user or Stripe is currently responsible for taking action on the requirement. Value can be `user` or `stripe`.
       */
      awaiting_action_from: Entry.AwaitingActionFrom;

      /**
       * Machine-readable string describing the requirement.
       */
      description: string;

      /**
       * Descriptions of why the requirement must be collected, or why the collected information isn't satisfactory to Stripe.
       */
      errors: Array<Entry.Error>;

      /**
       * A hash describing the impact of not collecting the requirement, or Stripe not being able to verify the collected information.
       */
      impact: Entry.Impact;

      /**
       * The soonest point when the account will be impacted by not providing the requirement.
       */
      minimum_deadline: Entry.MinimumDeadline;

      /**
       * A reference to the location of the requirement.
       */
      reference?: Entry.Reference;

      /**
       * A list of reasons why Stripe is collecting the requirement.
       */
      requested_reasons: Array<Entry.RequestedReason>;
    }

    export interface Summary {
      /**
       * The soonest deadline across the Account's requirements: `status` is the strictest current status of all requirements, and `time` is the soonest time a requirement can impact the Account.
       */
      minimum_deadline?: Summary.MinimumDeadline;
    }

    export namespace Alternative {
      export interface Option {
        /**
         * The requirements that must all be provided to satisfy this option.
         */
        entries: Array<Option.Entry>;
      }

      export interface OriginalEntry {
        /**
         * Machine-readable string describing the requirement.
         */
        description: string;

        /**
         * A reference to the location of the requirement.
         */
        reference?: OriginalEntry.Reference;
      }

      export namespace Option {
        export interface Entry {
          /**
           * Indicates whether the user or Stripe is currently responsible for taking action on the requirement. Value can be `user` or `stripe`.
           */
          awaiting_action_from: Entry.AwaitingActionFrom;

          /**
           * Machine-readable string describing the requirement.
           */
          description: string;

          /**
           * Descriptions of why the requirement must be collected, or why the collected information isn't satisfactory to Stripe.
           */
          errors: Array<Entry.Error>;

          /**
           * A reference to the location of the requirement.
           */
          reference?: Entry.Reference;
        }

        export namespace Entry {
          export type AwaitingActionFrom = 'stripe' | 'user';

          export interface Error {
            /**
             * Machine-readable code describing the error.
             */
            code: Error.Code;

            /**
             * Human-readable description of the error.
             */
            description: string;
          }

          export interface Reference {
            /**
             * If `inquiry` is the type, the inquiry token.
             */
            inquiry?: string;

            /**
             * If the type is an API resource, such as `person` or `payment_method`, the ID of that resource.
             */
            resource?: string;

            /**
             * The type of the reference. If the type is "inquiry", the inquiry token can be found in the "inquiry" field.
             * Otherwise the type is an API resource, the token for which can be found in the "resource" field.
             */
            type: Reference.Type;
          }

          export namespace Error {
            export type Code =
              | 'invalid_address_city_state_postal_code'
              | 'invalid_address_cmra_address'
              | 'invalid_address_crypto_regulated_state'
              | 'invalid_address_highway_contract_box'
              | 'invalid_address_private_mailbox'
              | 'invalid_address_registered_agent_address'
              | 'invalid_business_profile_name'
              | 'invalid_business_profile_name_denylisted'
              | 'invalid_company_name_denylisted'
              | 'invalid_dob_age_over_maximum'
              | 'invalid_dob_age_under_18'
              | 'invalid_dob_age_under_minimum'
              | 'invalid_product_description_length'
              | 'invalid_product_description_url_match'
              | 'invalid_representative_country'
              | 'invalid_statement_descriptor_business_mismatch'
              | 'invalid_statement_descriptor_denylisted'
              | 'invalid_statement_descriptor_length'
              | 'invalid_statement_descriptor_prefix_denylisted'
              | 'invalid_statement_descriptor_prefix_mismatch'
              | 'invalid_street_address'
              | 'invalid_tax_id'
              | 'invalid_tax_id_format'
              | 'invalid_tos_acceptance'
              | 'invalid_url_denylisted'
              | 'invalid_url_format'
              | 'invalid_url_website_business_information_mismatch'
              | 'invalid_url_website_empty'
              | 'invalid_url_website_inaccessible'
              | 'invalid_url_website_inaccessible_geoblocked'
              | 'invalid_url_website_inaccessible_password_protected'
              | 'invalid_url_website_incomplete'
              | 'invalid_url_website_incomplete_cancellation_policy'
              | 'invalid_url_website_incomplete_customer_service_details'
              | 'invalid_url_website_incomplete_legal_restrictions'
              | 'invalid_url_website_incomplete_refund_policy'
              | 'invalid_url_website_incomplete_return_policy'
              | 'invalid_url_website_incomplete_terms_and_conditions'
              | 'invalid_url_website_incomplete_under_construction'
              | 'invalid_url_website_other'
              | 'invalid_url_web_presence_detected'
              | 'invalid_value_other'
              | 'unresolvable_ip_address'
              | 'unresolvable_postal_code'
              | 'verification_data_not_found'
              | 'verification_directors_mismatch'
              | 'verification_document_address_mismatch'
              | 'verification_document_address_missing'
              | 'verification_document_corrupt'
              | 'verification_document_country_not_supported'
              | 'verification_document_directors_mismatch'
              | 'verification_document_dob_mismatch'
              | 'verification_document_duplicate_type'
              | 'verification_document_expired'
              | 'verification_document_failed_copy'
              | 'verification_document_failed_greyscale'
              | 'verification_document_failed_other'
              | 'verification_document_failed_test_mode'
              | 'verification_document_fraudulent'
              | 'verification_document_id_number_mismatch'
              | 'verification_document_id_number_missing'
              | 'verification_document_incomplete'
              | 'verification_document_invalid'
              | 'verification_document_issue_or_expiry_date_missing'
              | 'verification_document_manipulated'
              | 'verification_document_missing_back'
              | 'verification_document_missing_front'
              | 'verification_document_name_mismatch'
              | 'verification_document_name_missing'
              | 'verification_document_nationality_mismatch'
              | 'verification_document_not_readable'
              | 'verification_document_not_signed'
              | 'verification_document_not_uploaded'
              | 'verification_document_photo_mismatch'
              | 'verification_document_too_large'
              | 'verification_document_type_not_supported'
              | 'verification_extraneous_directors'
              | 'verification_failed_address_match'
              | 'verification_failed_business_iec_number'
              | 'verification_failed_document_match'
              | 'verification_failed_id_number_match'
              | 'verification_failed_keyed_identity'
              | 'verification_failed_keyed_match'
              | 'verification_failed_name_match'
              | 'verification_failed_other'
              | 'verification_failed_representative_authority'
              | 'verification_failed_residential_address'
              | 'verification_failed_tax_id_match'
              | 'verification_failed_tax_id_not_issued'
              | 'verification_missing_directors'
              | 'verification_missing_executives'
              | 'verification_missing_owners'
              | 'verification_relationships_not_found'
              | 'verification_requires_additional_memorandum_of_associations'
              | 'verification_requires_additional_proof_of_registration'
              | 'verification_selfie_document_missing_photo'
              | 'verification_selfie_face_mismatch'
              | 'verification_selfie_manipulated'
              | 'verification_selfie_unverified_other'
              | 'verification_supportability'
              | 'verification_token_stale'
              | OtherString;
          }

          export namespace Reference {
            export type Type =
              | 'inquiry'
              | 'payment_method'
              | 'person'
              | OtherString;
          }
        }
      }

      export namespace OriginalEntry {
        export interface Reference {
          /**
           * If `inquiry` is the type, the inquiry token.
           */
          inquiry?: string;

          /**
           * If the type is an API resource, such as `person` or `payment_method`, the ID of that resource.
           */
          resource?: string;

          /**
           * The type of the reference. If the type is "inquiry", the inquiry token can be found in the "inquiry" field.
           * Otherwise the type is an API resource, the token for which can be found in the "resource" field.
           */
          type: Reference.Type;
        }

        export namespace Reference {
          export type Type =
            | 'inquiry'
            | 'payment_method'
            | 'person'
            | OtherString;
        }
      }
    }

    export namespace Entry {
      export type AwaitingActionFrom = 'stripe' | 'user';

      export interface Error {
        /**
         * Machine-readable code describing the error.
         */
        code: Error.Code;

        /**
         * Human-readable description of the error.
         */
        description: string;
      }

      export interface Impact {
        /**
         * The Capabilities that will be restricted if the requirement is not collected and satisfactory to Stripe.
         */
        restricts_capabilities?: Array<Impact.RestrictsCapability>;
      }

      export interface MinimumDeadline {
        /**
         * The current status of the requirement's impact.
         */
        status: MinimumDeadline.Status;
      }

      export interface Reference {
        /**
         * If `inquiry` is the type, the inquiry token.
         */
        inquiry?: string;

        /**
         * If the type is an API resource, such as `person` or `payment_method`, the ID of that resource.
         */
        resource?: string;

        /**
         * The type of the reference. If the type is "inquiry", the inquiry token can be found in the "inquiry" field.
         * Otherwise the type is an API resource, the token for which can be found in the "resource" field.
         */
        type: Reference.Type;
      }

      export interface RequestedReason {
        /**
         * Machine-readable description of Stripe's reason for collecting the requirement.
         */
        code: RequestedReason.Code;
      }

      export namespace Error {
        export type Code =
          | 'invalid_address_city_state_postal_code'
          | 'invalid_address_cmra_address'
          | 'invalid_address_crypto_regulated_state'
          | 'invalid_address_highway_contract_box'
          | 'invalid_address_private_mailbox'
          | 'invalid_address_registered_agent_address'
          | 'invalid_business_profile_name'
          | 'invalid_business_profile_name_denylisted'
          | 'invalid_company_name_denylisted'
          | 'invalid_dob_age_over_maximum'
          | 'invalid_dob_age_under_18'
          | 'invalid_dob_age_under_minimum'
          | 'invalid_product_description_length'
          | 'invalid_product_description_url_match'
          | 'invalid_representative_country'
          | 'invalid_statement_descriptor_business_mismatch'
          | 'invalid_statement_descriptor_denylisted'
          | 'invalid_statement_descriptor_length'
          | 'invalid_statement_descriptor_prefix_denylisted'
          | 'invalid_statement_descriptor_prefix_mismatch'
          | 'invalid_street_address'
          | 'invalid_tax_id'
          | 'invalid_tax_id_format'
          | 'invalid_tos_acceptance'
          | 'invalid_url_denylisted'
          | 'invalid_url_format'
          | 'invalid_url_website_business_information_mismatch'
          | 'invalid_url_website_empty'
          | 'invalid_url_website_inaccessible'
          | 'invalid_url_website_inaccessible_geoblocked'
          | 'invalid_url_website_inaccessible_password_protected'
          | 'invalid_url_website_incomplete'
          | 'invalid_url_website_incomplete_cancellation_policy'
          | 'invalid_url_website_incomplete_customer_service_details'
          | 'invalid_url_website_incomplete_legal_restrictions'
          | 'invalid_url_website_incomplete_refund_policy'
          | 'invalid_url_website_incomplete_return_policy'
          | 'invalid_url_website_incomplete_terms_and_conditions'
          | 'invalid_url_website_incomplete_under_construction'
          | 'invalid_url_website_other'
          | 'invalid_url_web_presence_detected'
          | 'invalid_value_other'
          | 'unresolvable_ip_address'
          | 'unresolvable_postal_code'
          | 'verification_data_not_found'
          | 'verification_directors_mismatch'
          | 'verification_document_address_mismatch'
          | 'verification_document_address_missing'
          | 'verification_document_corrupt'
          | 'verification_document_country_not_supported'
          | 'verification_document_directors_mismatch'
          | 'verification_document_dob_mismatch'
          | 'verification_document_duplicate_type'
          | 'verification_document_expired'
          | 'verification_document_failed_copy'
          | 'verification_document_failed_greyscale'
          | 'verification_document_failed_other'
          | 'verification_document_failed_test_mode'
          | 'verification_document_fraudulent'
          | 'verification_document_id_number_mismatch'
          | 'verification_document_id_number_missing'
          | 'verification_document_incomplete'
          | 'verification_document_invalid'
          | 'verification_document_issue_or_expiry_date_missing'
          | 'verification_document_manipulated'
          | 'verification_document_missing_back'
          | 'verification_document_missing_front'
          | 'verification_document_name_mismatch'
          | 'verification_document_name_missing'
          | 'verification_document_nationality_mismatch'
          | 'verification_document_not_readable'
          | 'verification_document_not_signed'
          | 'verification_document_not_uploaded'
          | 'verification_document_photo_mismatch'
          | 'verification_document_too_large'
          | 'verification_document_type_not_supported'
          | 'verification_extraneous_directors'
          | 'verification_failed_address_match'
          | 'verification_failed_business_iec_number'
          | 'verification_failed_document_match'
          | 'verification_failed_id_number_match'
          | 'verification_failed_keyed_identity'
          | 'verification_failed_keyed_match'
          | 'verification_failed_name_match'
          | 'verification_failed_other'
          | 'verification_failed_representative_authority'
          | 'verification_failed_residential_address'
          | 'verification_failed_tax_id_match'
          | 'verification_failed_tax_id_not_issued'
          | 'verification_missing_directors'
          | 'verification_missing_executives'
          | 'verification_missing_owners'
          | 'verification_relationships_not_found'
          | 'verification_requires_additional_memorandum_of_associations'
          | 'verification_requires_additional_proof_of_registration'
          | 'verification_selfie_document_missing_photo'
          | 'verification_selfie_face_mismatch'
          | 'verification_selfie_manipulated'
          | 'verification_selfie_unverified_other'
          | 'verification_supportability'
          | 'verification_token_stale'
          | OtherString;
      }

      export namespace Impact {
        export interface RestrictsCapability {
          /**
           * The name of the Capability which will be restricted.
           */
          capability: RestrictsCapability.Capability;

          /**
           * The configuration which specifies the Capability which will be restricted.
           */
          configuration: RestrictsCapability.Configuration;

          /**
           * Details about when in the account lifecycle the requirement must be collected by the avoid the Capability restriction.
           */
          deadline: RestrictsCapability.Deadline;
        }

        export namespace RestrictsCapability {
          export type Capability =
            | 'ach_debit_payments'
            | 'acss_debit_payments'
            | 'affirm_payments'
            | 'afterpay_clearpay_payments'
            | 'alma_payments'
            | 'amazon_pay_payments'
            | 'automatic_indirect_tax'
            | 'au_becs_debit_payments'
            | 'bacs_debit_payments'
            | 'bancontact_payments'
            | 'bank_accounts.ach'
            | 'bank_accounts.fedwire'
            | 'bank_accounts.fps'
            | 'bank_accounts.local'
            | 'bank_accounts.rtp'
            | 'bank_accounts.sepa'
            | 'bank_accounts.sepa_instant'
            | 'bank_accounts.swift'
            | 'bank_accounts.wire'
            | 'billie_payments'
            | 'blik_payments'
            | 'blik_recurring_payments'
            | 'boleto_payments'
            | 'business_storage.inbound.eur'
            | 'business_storage.inbound.gbp'
            | 'business_storage.inbound.usd'
            | 'business_storage.outbound.eur'
            | 'business_storage.outbound.gbp'
            | 'business_storage.outbound.usd'
            | 'cards'
            | 'card_payments'
            | 'cartes_bancaires_payments'
            | 'cashapp_payments'
            | 'crypto_wallets'
            | 'eps_payments'
            | 'financial_addresses.bank_accounts'
            | 'fpx_payments'
            | 'gb_bank_transfer_payments'
            | 'grabpay_payments'
            | 'holds_currencies.eur'
            | 'holds_currencies.gbp'
            | 'holds_currencies.usd'
            | 'ideal_payments'
            | 'inbound_transfers.bank_accounts'
            | 'jcb_payments'
            | 'jp_bank_transfer_payments'
            | 'kakao_pay_payments'
            | 'klarna_payments'
            | 'konbini_payments'
            | 'kr_card_payments'
            | 'link_payments'
            | 'mb_way_payments'
            | 'mobilepay_payments'
            | 'multibanco_payments'
            | 'mx_bank_transfer_payments'
            | 'naver_pay_payments'
            | 'nz_bank_account_becs_debit_payments'
            | 'outbound_payments.bank_accounts'
            | 'outbound_payments.cards'
            | 'outbound_payments.financial_accounts'
            | 'outbound_transfers.bank_accounts'
            | 'outbound_transfers.financial_accounts'
            | 'oxxo_payments'
            | 'p24_payments'
            | 'payco_payments'
            | 'paynow_payments'
            | 'paypay_payments'
            | 'pay_by_bank_payments'
            | 'pix_payments'
            | 'promptpay_payments'
            | 'received_credits.bank_accounts'
            | 'received_debits.bank_accounts'
            | 'revolut_pay_payments'
            | 'samsung_pay_payments'
            | 'satispay_payments'
            | 'sepa_bank_transfer_payments'
            | 'sepa_debit_payments'
            | 'stripe_balance.payouts'
            | 'stripe_balance.stripe_transfers'
            | 'swish_payments'
            | 'twint_payments'
            | 'us_bank_transfer_payments'
            | 'wero_payments'
            | 'zip_payments'
            | OtherString;

          export type Configuration =
            | 'customer'
            | 'merchant'
            | 'money_manager'
            | 'recipient'
            | 'storer'
            | OtherString;

          export interface Deadline {
            /**
             * The current status of the requirement's impact.
             */
            status: Deadline.Status;
          }

          export namespace Deadline {
            export type Status =
              | 'currently_due'
              | 'eventually_due'
              | 'past_due';
          }
        }
      }

      export namespace MinimumDeadline {
        export type Status = 'currently_due' | 'eventually_due' | 'past_due';
      }

      export namespace Reference {
        export type Type =
          | 'inquiry'
          | 'payment_method'
          | 'person'
          | OtherString;
      }

      export namespace RequestedReason {
        export type Code = 'routine_onboarding' | 'routine_verification';
      }
    }

    export namespace Summary {
      export interface MinimumDeadline {
        /**
         * The current strictest status of all requirements on the Account.
         */
        status: MinimumDeadline.Status;

        /**
         * The soonest RFC3339 date & time UTC value a requirement can impact the Account.
         */
        time?: string;
      }

      export namespace MinimumDeadline {
        export type Status = 'currently_due' | 'eventually_due' | 'past_due';
      }
    }
  }

  export namespace Identity {
    export interface Attestations {
      /**
       * This hash is used to attest that the directors information provided to Stripe is both current and correct.
       */
      directorship_declaration?: Attestations.DirectorshipDeclaration;

      /**
       * This hash is used to attest that the beneficial owner information provided to Stripe is both current and correct.
       */
      ownership_declaration?: Attestations.OwnershipDeclaration;

      /**
       * Attestation that all Persons with a specific Relationship value have been provided.
       */
      persons_provided?: Attestations.PersonsProvided;

      /**
       * This hash is used to attest that the representative is authorized to act as the representative of their legal entity.
       */
      representative_declaration?: Attestations.RepresentativeDeclaration;

      /**
       * Attestations of accepted terms of service agreements.
       */
      terms_of_service?: Attestations.TermsOfService;
    }

    export interface BusinessDetails {
      /**
       * Additional addresses associated with the business.
       */
      additional_addresses?: Array<BusinessDetails.AdditionalAddress>;

      /**
       * The company's primary address.
       */
      address?: BusinessDetails.Address;

      /**
       * The business gross annual revenue for its preceding fiscal year.
       */
      annual_revenue?: BusinessDetails.AnnualRevenue;

      /**
       * Documents that may be submitted to satisfy various informational requests.
       */
      documents?: BusinessDetails.Documents;

      /**
       * Estimated maximum number of workers currently engaged by the business (including employees, contractors, and vendors).
       */
      estimated_worker_count?: number;

      /**
       * The provided ID numbers of a business entity.
       */
      id_numbers?: Array<BusinessDetails.IdNumber>;

      /**
       * An estimate of the monthly revenue of the business. Only accepted for accounts in Brazil and India.
       */
      monthly_estimated_revenue?: BusinessDetails.MonthlyEstimatedRevenue;

      /**
       * The company's phone number (used for verification).
       */
      phone?: string;

      /**
       * The business legal name.
       */
      registered_name?: string;

      /**
       * When the business was incorporated or registered.
       */
      registration_date?: BusinessDetails.RegistrationDate;

      /**
       * The business registration address of the business entity in non latin script.
       */
      script_addresses?: BusinessDetails.ScriptAddresses;

      /**
       * The business legal name in non latin script.
       */
      script_names?: BusinessDetails.ScriptNames;

      /**
       * The category identifying the legal structure of the business.
       */
      structure?: BusinessDetails.Structure;
    }

    export type EntityType =
      | 'company'
      | 'government_entity'
      | 'individual'
      | 'non_profit'
      | OtherString;

    export interface Individual {
      /**
       * The account ID which the individual belongs to.
       */
      account: string;

      /**
       * Additional addresses associated with the individual.
       */
      additional_addresses?: Array<Individual.AdditionalAddress>;

      /**
       * Additional names (e.g. aliases) associated with the individual.
       */
      additional_names?: Array<Individual.AdditionalName>;

      /**
       * Terms of service acceptances.
       */
      additional_terms_of_service?: Individual.AdditionalTermsOfService;

      /**
       * The individual's residential address.
       */
      address?: Individual.Address;

      /**
       * Time at which the object was created. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.
       */
      created: string;

      /**
       * The individual's date of birth.
       */
      date_of_birth?: Individual.DateOfBirth;

      /**
       * Documents that may be submitted to satisfy various informational requests.
       */
      documents?: Individual.Documents;

      /**
       * The individual's email address. You can only set this field when the Account is configured as a `merchant` or `recipient`. Use `contact_email` as the primary contact email for this Account.
       */
      email?: string;

      /**
       * The individual's first name.
       */
      given_name?: string;

      /**
       * Unique identifier for the object.
       */
      id: string;

      /**
       * The identification numbers (e.g., SSN) associated with the individual.
       */
      id_numbers?: Array<Individual.IdNumber>;

      /**
       * The individual's gender (International regulations require either "male" or "female").
       */
      legal_gender?: Individual.LegalGender;

      /**
       * Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
       */
      metadata?: Metadata;

      /**
       * The countries where the individual is a national. Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
       */
      nationalities?: Array<string>;

      /**
       * String representing the object's type. Objects of the same type share the same value.
       */
      object: string;

      /**
       * The individual's phone number.
       */
      phone?: string;

      /**
       * Indicates if the individual or any of their representatives, family members, or other closely related persons, declares that they hold or have held an important public job or function, in any jurisdiction.
       */
      political_exposure?: Individual.PoliticalExposure;

      /**
       * The relationship that this individual has with the Account's identity.
       */
      relationship?: Individual.Relationship;

      /**
       * The script addresses (e.g., non-Latin characters) associated with the individual.
       */
      script_addresses?: Individual.ScriptAddresses;

      /**
       * The script names (e.g. non-Latin characters) associated with the individual.
       */
      script_names?: Individual.ScriptNames;

      /**
       * The individual's last name.
       */
      surname?: string;

      /**
       * Time at which the object was last updated.
       */
      updated: string;
    }

    export namespace Attestations {
      export interface DirectorshipDeclaration {
        /**
         * The time marking when the director attestation was made. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.
         */
        date?: string;

        /**
         * The IP address from which the director attestation was made.
         */
        ip?: string;

        /**
         * The user agent of the browser from which the director attestation was made.
         */
        user_agent?: string;
      }

      export interface OwnershipDeclaration {
        /**
         * The time marking when the beneficial owner attestation was made. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.
         */
        date?: string;

        /**
         * The IP address from which the beneficial owner attestation was made.
         */
        ip?: string;

        /**
         * The user agent of the browser from which the beneficial owner attestation was made.
         */
        user_agent?: string;
      }

      export interface PersonsProvided {
        /**
         * Whether the company's directors have been provided. Set this Boolean to true after creating all the company's directors with the [Persons API](https://docs.stripe.com/api/v2/core/persons/create).
         */
        directors?: boolean;

        /**
         * Whether the company's executives have been provided. Set this Boolean to true after creating all the company's executives with the [Persons API](https://docs.stripe.com/api/v2/core/persons/create).
         */
        executives?: boolean;

        /**
         * Whether the company's owners have been provided. Set this Boolean to true after creating all the company's owners with the [Persons API](https://docs.stripe.com/api/v2/core/persons/create).
         */
        owners?: boolean;

        /**
         * Reason for why the company is exempt from providing ownership information.
         */
        ownership_exemption_reason?: PersonsProvided.OwnershipExemptionReason;
      }

      export interface RepresentativeDeclaration {
        /**
         * The time marking when the representative attestation was made. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.
         */
        date?: string;

        /**
         * The IP address from which the representative attestation was made.
         */
        ip?: string;

        /**
         * The user agent of the browser from which the representative attestation was made.
         */
        user_agent?: string;
      }

      export interface TermsOfService {
        /**
         * Details on the Account's acceptance of the Stripe Services Agreement.
         */
        account?: TermsOfService.Account;

        /**
         * Details on the Account's acceptance of Treasury-specific terms of service.
         */
        money_manager?: TermsOfService.MoneyManager;
      }

      export namespace PersonsProvided {
        export type OwnershipExemptionReason =
          | 'qualified_entity_exceeds_ownership_threshold'
          | 'qualifies_as_financial_institution';
      }

      export namespace TermsOfService {
        export interface Account {
          /**
           * The time when the Account's representative accepted the terms of service. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.
           */
          date?: string;

          /**
           * The IP address from which the Account's representative accepted the terms of service.
           */
          ip?: string;

          /**
           * The user agent of the browser from which the Account's representative accepted the terms of service.
           */
          user_agent?: string;
        }

        export interface MoneyManager {
          /**
           * The time when the Account's representative accepted the terms of service. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.
           */
          date?: string;

          /**
           * The IP address from which the Account's representative accepted the terms of service.
           */
          ip?: string;

          /**
           * The user agent of the browser from which the Account's representative accepted the terms of service.
           */
          user_agent?: string;
        }
      }
    }

    export namespace BusinessDetails {
      export interface AdditionalAddress {
        /**
         * City, district, suburb, town, or village.
         */
        city?: string;

        /**
         * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
         */
        country?: string;

        /**
         * Address line 1 (e.g., street, PO Box, or company name).
         */
        line1?: string;

        /**
         * Address line 2 (e.g., apartment, suite, unit, or building).
         */
        line2?: string;

        /**
         * ZIP or postal code.
         */
        postal_code?: string;

        /**
         * Purpose of additional address.
         */
        purpose: AdditionalAddress.Purpose;

        /**
         * State, county, province, or region.
         */
        state?: string;

        /**
         * Town or district.
         */
        town?: string;
      }

      export interface Address {
        /**
         * City, district, suburb, town, or village.
         */
        city?: string;

        /**
         * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
         */
        country?: string;

        /**
         * Address line 1 (e.g., street, PO Box, or company name).
         */
        line1?: string;

        /**
         * Address line 2 (e.g., apartment, suite, unit, or building).
         */
        line2?: string;

        /**
         * ZIP or postal code.
         */
        postal_code?: string;

        /**
         * State, county, province, or region.
         */
        state?: string;

        /**
         * Town or district.
         */
        town?: string;
      }

      export interface AnnualRevenue {
        /**
         * Annual revenue amount in minor currency units (for example, '123' for 1.23 USD).
         */
        amount?: V2Amount;

        /**
         * The close-out date of the preceding fiscal year in ISO 8601 format. E.g. 2023-12-31 for the 31st of December, 2023.
         */
        fiscal_year_end?: string;
      }

      export interface Documents {
        /**
         * One or more documents that support the Bank account ownership verification requirement. Must be a document associated with the account's primary active bank account that displays the last 4 digits of the account number, either a statement or a check.
         */
        bank_account_ownership_verification?: Documents.BankAccountOwnershipVerification;

        /**
         * One or more documents that demonstrate proof of a company's license to operate.
         */
        company_license?: Documents.CompanyLicense;

        /**
         * One or more documents showing the company's Memorandum of Association.
         */
        company_memorandum_of_association?: Documents.CompanyMemorandumOfAssociation;

        /**
         * Certain countries only: One or more documents showing the ministerial decree legalizing the company's establishment.
         */
        company_ministerial_decree?: Documents.CompanyMinisterialDecree;

        /**
         * One or more documents that demonstrate proof of a company's registration with the appropriate local authorities.
         */
        company_registration_verification?: Documents.CompanyRegistrationVerification;

        /**
         * One or more documents that demonstrate proof of a company's tax ID.
         */
        company_tax_id_verification?: Documents.CompanyTaxIdVerification;

        /**
         * A document verifying the business.
         */
        primary_verification?: Documents.PrimaryVerification;

        /**
         * One or more documents that demonstrate proof of address.
         */
        proof_of_address?: Documents.ProofOfAddress;

        /**
         * One or more documents that demonstrate proof of business presence.
         */
        proof_of_business_presence?: Documents.ProofOfBusinessPresence;

        /**
         * One or more documents showing the company's proof of registration with the national business registry.
         */
        proof_of_registration?: Documents.ProofOfRegistration;

        /**
         * One or more documents that demonstrate proof of ultimate beneficial ownership.
         */
        proof_of_ultimate_beneficial_ownership?: Documents.ProofOfUltimateBeneficialOwnership;
      }

      export interface IdNumber {
        /**
         * The registrar of the ID number (Only valid for DE ID number types).
         */
        registrar?: string;

        /**
         * Open Enum. The ID number type of a business entity.
         */
        type: IdNumber.Type;

        /**
         * The value of the ID number. Returned only when the API key is authorized to read it; otherwise null.
         */
        value?: string;
      }

      export interface MonthlyEstimatedRevenue {
        /**
         * Estimated monthly revenue amount in minor currency units (for example, '123' for 1.23 USD).
         */
        amount?: V2Amount;
      }

      export interface RegistrationDate {
        /**
         * The day of registration, between 1 and 31.
         */
        day: number;

        /**
         * The month of registration, between 1 and 12.
         */
        month: number;

        /**
         * The four-digit year of registration.
         */
        year: number;
      }

      export interface ScriptAddresses {
        /**
         * Kana Address.
         */
        kana?: ScriptAddresses.Kana;

        /**
         * Kanji Address.
         */
        kanji?: ScriptAddresses.Kanji;
      }

      export interface ScriptNames {
        /**
         * Chinese name. The registered name can't exceed 32 characters.
         */
        chinese?: ScriptNames.Chinese;

        /**
         * Kana name.
         */
        kana?: ScriptNames.Kana;

        /**
         * Kanji name.
         */
        kanji?: ScriptNames.Kanji;
      }

      export type Structure =
        | 'cooperative'
        | 'free_zone_establishment'
        | 'free_zone_llc'
        | 'governmental_unit'
        | 'government_instrumentality'
        | 'incorporated_association'
        | 'incorporated_non_profit'
        | 'incorporated_partnership'
        | 'limited_liability_partnership'
        | 'llc'
        | 'multi_member_llc'
        | 'private_company'
        | 'private_corporation'
        | 'private_partnership'
        | 'public_company'
        | 'public_corporation'
        | 'public_listed_corporation'
        | 'public_partnership'
        | 'registered_charity'
        | 'single_member_llc'
        | 'sole_establishment'
        | 'sole_proprietorship'
        | 'tax_exempt_government_instrumentality'
        | 'trust'
        | 'unincorporated_association'
        | 'unincorporated_non_profit'
        | 'unincorporated_partnership'
        | OtherString;

      export namespace AdditionalAddress {
        export type Purpose =
          | 'administrative'
          | 'physical'
          | 'principal_place_of_business';
      }

      export namespace Documents {
        export interface BankAccountOwnershipVerification {
          /**
           * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
           */
          files: Array<string>;

          /**
           * The format of the document. Currently supports `files` only.
           */
          type: BankAccountOwnershipVerification.Type;
        }

        export interface CompanyLicense {
          /**
           * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
           */
          files: Array<string>;

          /**
           * The format of the document. Currently supports `files` only.
           */
          type: CompanyLicense.Type;
        }

        export interface CompanyMemorandumOfAssociation {
          /**
           * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
           */
          files: Array<string>;

          /**
           * The format of the document. Currently supports `files` only.
           */
          type: CompanyMemorandumOfAssociation.Type;
        }

        export interface CompanyMinisterialDecree {
          /**
           * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
           */
          files: Array<string>;

          /**
           * The format of the document. Currently supports `files` only.
           */
          type: CompanyMinisterialDecree.Type;
        }

        export interface CompanyRegistrationVerification {
          /**
           * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
           */
          files: Array<string>;

          /**
           * The format of the document. Currently supports `files` only.
           */
          type: CompanyRegistrationVerification.Type;
        }

        export interface CompanyTaxIdVerification {
          /**
           * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
           */
          files: Array<string>;

          /**
           * The format of the document. Currently supports `files` only.
           */
          type: CompanyTaxIdVerification.Type;
        }

        export interface PrimaryVerification {
          /**
           * The [file upload](https://docs.stripe.com/api/files/create) tokens for the front and back of the verification document.
           */
          front_back: PrimaryVerification.FrontBack;

          /**
           * The format of the verification document. Currently supports `front_back` only.
           */
          type: PrimaryVerification.Type;
        }

        export interface ProofOfAddress {
          /**
           * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
           */
          files: Array<string>;

          /**
           * The format of the document. Currently supports `files` only.
           */
          type: ProofOfAddress.Type;
        }

        export interface ProofOfBusinessPresence {
          /**
           * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
           */
          files: Array<string>;

          /**
           * The format of the document. Currently supports `files` only.
           */
          type: ProofOfBusinessPresence.Type;
        }

        export interface ProofOfRegistration {
          /**
           * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
           */
          files: Array<string>;

          /**
           * Person that is signing the document.
           */
          signer?: ProofOfRegistration.Signer;

          /**
           * The format of the document. Currently supports `files` only.
           */
          type: ProofOfRegistration.Type;
        }

        export interface ProofOfUltimateBeneficialOwnership {
          /**
           * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
           */
          files: Array<string>;

          /**
           * Person that is signing the document.
           */
          signer?: ProofOfUltimateBeneficialOwnership.Signer;

          /**
           * The format of the document. Currently supports `files` only.
           */
          type: ProofOfUltimateBeneficialOwnership.Type;
        }

        export namespace BankAccountOwnershipVerification {
          export type Type = 'files' | OtherString;
        }

        export namespace CompanyLicense {
          export type Type = 'files' | OtherString;
        }

        export namespace CompanyMemorandumOfAssociation {
          export type Type = 'files' | OtherString;
        }

        export namespace CompanyMinisterialDecree {
          export type Type = 'files' | OtherString;
        }

        export namespace CompanyRegistrationVerification {
          export type Type = 'files' | OtherString;
        }

        export namespace CompanyTaxIdVerification {
          export type Type = 'files' | OtherString;
        }

        export namespace PrimaryVerification {
          export interface FrontBack {
            /**
             * A [file upload](https://docs.stripe.com/api/files/create) token representing the back of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.
             */
            back?: string;

            /**
             * A [file upload](https://docs.stripe.com/api/files/create) token representing the front of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.
             */
            front: string;
          }

          export type Type = 'front_back' | OtherString;
        }

        export namespace ProofOfAddress {
          export type Type = 'files' | OtherString;
        }

        export namespace ProofOfBusinessPresence {
          export type Type = 'files' | OtherString;
        }

        export namespace ProofOfRegistration {
          export interface Signer {
            /**
             * Person signing the document.
             */
            person: string;
          }

          export type Type = 'files' | OtherString;
        }

        export namespace ProofOfUltimateBeneficialOwnership {
          export interface Signer {
            /**
             * Person signing the document.
             */
            person: string;
          }

          export type Type = 'files' | OtherString;
        }
      }

      export namespace IdNumber {
        export type Type =
          | 'ae_crn'
          | 'ae_vat'
          | 'ag_tin'
          | 'ao_nif'
          | 'ar_cuit'
          | 'at_fn'
          | 'at_stn'
          | 'at_vat'
          | 'au_abn'
          | 'au_acn'
          | 'au_in'
          | 'au_wpn'
          | 'az_tin'
          | 'ba_pib'
          | 'bd_etin'
          | 'be_cbe'
          | 'be_vat'
          | 'bg_uic'
          | 'bg_vat'
          | 'bj_ifu'
          | 'br_cnpj'
          | 'ca_cn'
          | 'ca_crarr'
          | 'ca_gst_hst'
          | 'ca_neq'
          | 'ca_qst'
          | 'ca_rid'
          | 'ch_chid'
          | 'ch_uid'
          | 'cl_rut'
          | 'cn_uscc'
          | 'cr_cpj'
          | 'cr_nite'
          | 'cy_he'
          | 'cy_tic'
          | 'cy_vat'
          | 'cz_dic'
          | 'cz_ico'
          | 'cz_vat'
          | 'de_hrn'
          | 'de_stn'
          | 'de_vat'
          | 'dk_cvr'
          | 'dk_vat'
          | 'do_rcn'
          | 'dz_nif'
          | 'ee_rk'
          | 'ee_vat'
          | 'es_cif'
          | 'es_vat'
          | 'et_tin'
          | 'fi_vat'
          | 'fi_yt'
          | 'fr_rna'
          | 'fr_siren'
          | 'fr_vat'
          | 'gb_crn'
          | 'gb_vat'
          | 'ge_tin'
          | 'gi_crn'
          | 'gi_vat'
          | 'gr_afm'
          | 'gr_gemi'
          | 'gr_vat'
          | 'gt_nit'
          | 'hk_br'
          | 'hk_cr'
          | 'hr_mbs'
          | 'hr_oib'
          | 'hr_vat'
          | 'hu_cjs'
          | 'hu_tin'
          | 'hu_vat'
          | 'id_npwp'
          | 'ie_crn'
          | 'ie_trn'
          | 'ie_vat'
          | 'il_tin'
          | 'il_vat'
          | 'in_gst'
          | 'in_pan'
          | 'is_kt'
          | 'it_rea'
          | 'it_vat'
          | 'jp_cn'
          | 'kh_tin'
          | 'kr_brn'
          | 'kz_bin'
          | 'la_tin'
          | 'lc_tin'
          | 'li_uid'
          | 'li_vat'
          | 'lt_ccrn'
          | 'lt_vat'
          | 'lu_nif'
          | 'lu_rcs'
          | 'lu_vat'
          | 'lv_urn'
          | 'lv_vat'
          | 'md_cf'
          | 'mg_nif'
          | 'mk_edb'
          | 'mt_crn'
          | 'mt_tin'
          | 'mt_vat'
          | 'mu_vat'
          | 'mx_rfc'
          | 'my_brn'
          | 'my_coid'
          | 'my_itn'
          | 'my_sst'
          | 'mz_nuit'
          | 'ne_tin'
          | 'nl_kvk'
          | 'nl_rsin'
          | 'nl_vat'
          | 'no_orgnr'
          | 'nz_bn'
          | 'nz_ird'
          | 'om_tin'
          | 'pe_ruc'
          | 'pk_ntn'
          | 'pl_nip'
          | 'pl_regon'
          | 'pl_vat'
          | 'pt_vat'
          | 'qa_tin'
          | 'ro_cui'
          | 'ro_orc'
          | 'ro_vat'
          | 'rw_tin'
          | 'sa_crn'
          | 'sa_tin'
          | 'se_orgnr'
          | 'se_vat'
          | 'sg_uen'
          | 'si_msp'
          | 'si_tin'
          | 'si_vat'
          | 'sk_dic'
          | 'sk_ico'
          | 'sk_vat'
          | 'sm_coe'
          | 'th_crn'
          | 'th_prn'
          | 'th_tin'
          | 'tr_tin'
          | 'tt_bir'
          | 'tt_vat'
          | 'us_ein'
          | 'vn_tin'
          | OtherString;
      }

      export namespace ScriptAddresses {
        export interface Kana {
          /**
           * City, district, suburb, town, or village.
           */
          city?: string;

          /**
           * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
           */
          country?: string;

          /**
           * Address line 1 (e.g., street, PO Box, or company name).
           */
          line1?: string;

          /**
           * Address line 2 (e.g., apartment, suite, unit, or building).
           */
          line2?: string;

          /**
           * ZIP or postal code.
           */
          postal_code?: string;

          /**
           * State, county, province, or region.
           */
          state?: string;

          /**
           * Town or district.
           */
          town?: string;
        }

        export interface Kanji {
          /**
           * City, district, suburb, town, or village.
           */
          city?: string;

          /**
           * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
           */
          country?: string;

          /**
           * Address line 1 (e.g., street, PO Box, or company name).
           */
          line1?: string;

          /**
           * Address line 2 (e.g., apartment, suite, unit, or building).
           */
          line2?: string;

          /**
           * ZIP or postal code.
           */
          postal_code?: string;

          /**
           * State, county, province, or region.
           */
          state?: string;

          /**
           * Town or district.
           */
          town?: string;
        }
      }

      export namespace ScriptNames {
        export interface Chinese {
          /**
           * Registered name of the business.
           */
          registered_name?: string;
        }

        export interface Kana {
          /**
           * Registered name of the business.
           */
          registered_name?: string;
        }

        export interface Kanji {
          /**
           * Registered name of the business.
           */
          registered_name?: string;
        }
      }
    }

    export namespace Individual {
      export interface AdditionalAddress {
        /**
         * City, district, suburb, town, or village.
         */
        city?: string;

        /**
         * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
         */
        country?: string;

        /**
         * Address line 1 (e.g., street, PO Box, or company name).
         */
        line1?: string;

        /**
         * Address line 2 (e.g., apartment, suite, unit, or building).
         */
        line2?: string;

        /**
         * ZIP or postal code.
         */
        postal_code?: string;

        /**
         * Purpose of additional address.
         */
        purpose: 'registered';

        /**
         * State, county, province, or region.
         */
        state?: string;

        /**
         * Town or district.
         */
        town?: string;
      }

      export interface AdditionalName {
        /**
         * The individual's full name.
         */
        full_name?: string;

        /**
         * The individual's first or given name.
         */
        given_name?: string;

        /**
         * The purpose or type of the additional name.
         */
        purpose: AdditionalName.Purpose;

        /**
         * The individual's last or family name.
         */
        surname?: string;
      }

      export interface AdditionalTermsOfService {
        /**
         * Stripe terms of service agreement.
         */
        account?: AdditionalTermsOfService.Account;
      }

      export interface Address {
        /**
         * City, district, suburb, town, or village.
         */
        city?: string;

        /**
         * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
         */
        country?: string;

        /**
         * Address line 1 (e.g., street, PO Box, or company name).
         */
        line1?: string;

        /**
         * Address line 2 (e.g., apartment, suite, unit, or building).
         */
        line2?: string;

        /**
         * ZIP or postal code.
         */
        postal_code?: string;

        /**
         * State, county, province, or region.
         */
        state?: string;

        /**
         * Town or district.
         */
        town?: string;
      }

      export interface DateOfBirth {
        /**
         * The day of birth, between 1 and 31.
         */
        day: number;

        /**
         * The month of birth, between 1 and 12.
         */
        month: number;

        /**
         * The four-digit year of birth.
         */
        year: number;
      }

      export interface Documents {
        /**
         * One or more documents that demonstrate proof that this person is authorized to represent the company.
         */
        company_authorization?: Documents.CompanyAuthorization;

        /**
         * One or more documents showing the person's passport page with photo and personal data.
         */
        passport?: Documents.Passport;

        /**
         * An identifying document showing the person's name, either a passport or local ID card.
         */
        primary_verification?: Documents.PrimaryVerification;

        /**
         * A document showing address, either a passport, local ID card, or utility bill from a well-known utility company.
         */
        secondary_verification?: Documents.SecondaryVerification;

        /**
         * One or more documents showing the person's visa required for living in the country where they are residing.
         */
        visa?: Documents.Visa;
      }

      export interface IdNumber {
        /**
         * The ID number type of an individual.
         */
        type: IdNumber.Type;

        /**
         * The value of the ID number. Returned only when the API key is authorized to read it; otherwise null.
         */
        value?: string;
      }

      export type LegalGender = 'female' | 'male' | OtherString;

      export type PoliticalExposure = 'existing' | 'none' | OtherString;

      export interface Relationship {
        /**
         * Whether the individual is an authorizer of the Account's identity.
         */
        authorizer?: boolean;

        /**
         * Whether the individual is a director of the Account's identity. Directors are typically members of the governing board of the company or are responsible for making sure that the company meets its regulatory obligations.
         */
        director?: boolean;

        /**
         * Whether the individual has significant responsibility to control, manage, or direct the organization.
         */
        executive?: boolean;

        /**
         * Whether the individual is the legal guardian of the Account's representative.
         */
        legal_guardian?: boolean;

        /**
         * Whether the individual is an owner of the Account's identity.
         */
        owner?: boolean;

        /**
         * The percentage of the Account's identity that the individual owns.
         */
        percent_ownership?: Decimal;

        /**
         * Whether the individual is authorized as the primary representative of the Account. This is the person nominated by the business to provide information about themselves, and general information about the account. There can only be one representative at any given time. At the time the account is created, this person should be set to the person responsible for opening the account.
         */
        representative?: boolean;

        /**
         * The individual's title (e.g., CEO, Support Engineer).
         */
        title?: string;
      }

      export interface ScriptAddresses {
        /**
         * Kana Address.
         */
        kana?: ScriptAddresses.Kana;

        /**
         * Kanji Address.
         */
        kanji?: ScriptAddresses.Kanji;
      }

      export interface ScriptNames {
        /**
         * Persons name in Chinese script. The surname and given name combined can't exceed 32 characters.
         */
        chinese?: ScriptNames.Chinese;

        /**
         * Persons name in kana script.
         */
        kana?: ScriptNames.Kana;

        /**
         * Persons name in kanji script.
         */
        kanji?: ScriptNames.Kanji;
      }

      export namespace AdditionalName {
        export type Purpose = 'alias' | 'maiden';
      }

      export namespace AdditionalTermsOfService {
        export interface Account {
          /**
           * The time when the Account's representative accepted the terms of service. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.
           */
          date?: string;

          /**
           * The IP address from which the Account's representative accepted the terms of service.
           */
          ip?: string;

          /**
           * The user agent of the browser from which the Account's representative accepted the terms of service.
           */
          user_agent?: string;
        }
      }

      export namespace Documents {
        export interface CompanyAuthorization {
          /**
           * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
           */
          files: Array<string>;

          /**
           * The format of the document. Currently supports `files` only.
           */
          type: CompanyAuthorization.Type;
        }

        export interface Passport {
          /**
           * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
           */
          files: Array<string>;

          /**
           * The format of the document. Currently supports `files` only.
           */
          type: Passport.Type;
        }

        export interface PrimaryVerification {
          /**
           * The [file upload](https://docs.stripe.com/api/files/create) tokens for the front and back of the verification document.
           */
          front_back: PrimaryVerification.FrontBack;

          /**
           * The format of the verification document. Currently supports `front_back` only.
           */
          type: PrimaryVerification.Type;
        }

        export interface SecondaryVerification {
          /**
           * The [file upload](https://docs.stripe.com/api/files/create) tokens for the front and back of the verification document.
           */
          front_back: SecondaryVerification.FrontBack;

          /**
           * The format of the verification document. Currently supports `front_back` only.
           */
          type: SecondaryVerification.Type;
        }

        export interface Visa {
          /**
           * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
           */
          files: Array<string>;

          /**
           * The format of the document. Currently supports `files` only.
           */
          type: Visa.Type;
        }

        export namespace CompanyAuthorization {
          export type Type = 'files' | OtherString;
        }

        export namespace Passport {
          export type Type = 'files' | OtherString;
        }

        export namespace PrimaryVerification {
          export interface FrontBack {
            /**
             * A [file upload](https://docs.stripe.com/api/files/create) token representing the back of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.
             */
            back?: string;

            /**
             * A [file upload](https://docs.stripe.com/api/files/create) token representing the front of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.
             */
            front: string;
          }

          export type Type = 'front_back' | OtherString;
        }

        export namespace SecondaryVerification {
          export interface FrontBack {
            /**
             * A [file upload](https://docs.stripe.com/api/files/create) token representing the back of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.
             */
            back?: string;

            /**
             * A [file upload](https://docs.stripe.com/api/files/create) token representing the front of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.
             */
            front: string;
          }

          export type Type = 'front_back' | OtherString;
        }

        export namespace Visa {
          export type Type = 'files' | OtherString;
        }
      }

      export namespace IdNumber {
        export type Type =
          | 'ae_eid'
          | 'ae_pp'
          | 'al_pp'
          | 'am_pp'
          | 'ao_nif'
          | 'ar_cuil'
          | 'ar_dni'
          | 'ar_pp'
          | 'at_pp'
          | 'at_stn'
          | 'au_pp'
          | 'az_pin'
          | 'az_pp'
          | 'az_tin'
          | 'bd_brc'
          | 'bd_etin'
          | 'bd_nid'
          | 'bd_pp'
          | 'be_nrn'
          | 'be_pp'
          | 'bg_pp'
          | 'bg_ucn'
          | 'bh_pp'
          | 'bj_pp'
          | 'bn_nric'
          | 'bo_pp'
          | 'br_cpf'
          | 'br_pp'
          | 'br_rg'
          | 'bs_pp'
          | 'bs_tin'
          | 'by_pp'
          | 'ca_pp'
          | 'ca_sin'
          | 'ch_oasi'
          | 'ch_pp'
          | 'ci_pp'
          | 'cl_pp'
          | 'cl_rut'
          | 'cm_pp'
          | 'cn_pp'
          | 'cn_ric'
          | 'cn_tp'
          | 'co_nuip'
          | 'co_pp'
          | 'cr_ci'
          | 'cr_cpf'
          | 'cr_dimex'
          | 'cr_nite'
          | 'cr_pp'
          | 'cy_pp'
          | 'cy_tic'
          | 'cz_dic'
          | 'cz_pp'
          | 'cz_rc'
          | 'de_pp'
          | 'de_stn'
          | 'dk_cpr'
          | 'dk_pp'
          | 'do_cie'
          | 'do_pp'
          | 'do_rcn'
          | 'dz_pp'
          | 'ec_ci'
          | 'ec_pp'
          | 'ee_ik'
          | 'ee_pp'
          | 'eg_pp'
          | 'es_nif'
          | 'es_pp'
          | 'et_tin'
          | 'fi_hetu'
          | 'fi_pp'
          | 'fr_nir'
          | 'fr_pp'
          | 'fr_spi'
          | 'ga_nif'
          | 'gb_nino'
          | 'gb_pp'
          | 'ge_pp'
          | 'gh_pp'
          | 'gr_afm'
          | 'gr_pp'
          | 'gt_cui'
          | 'gt_nit'
          | 'gt_pp'
          | 'hk_id'
          | 'hk_pp'
          | 'hn_dni'
          | 'hn_pp'
          | 'hr_oib'
          | 'hr_pp'
          | 'ht_pp'
          | 'hu_ad'
          | 'hu_pp'
          | 'id_nik'
          | 'id_pp'
          | 'ie_pp'
          | 'ie_ppsn'
          | 'il_pp'
          | 'in_pan'
          | 'in_pp'
          | 'iq_pp'
          | 'is_kt'
          | 'is_pp'
          | 'it_cf'
          | 'it_pp'
          | 'je_pp'
          | 'jm_pp'
          | 'jo_pp'
          | 'jp_inc'
          | 'jp_pp'
          | 'ke_pin'
          | 'ke_pp'
          | 'kr_pp'
          | 'kw_pp'
          | 'kz_iin'
          | 'kz_pp'
          | 'lb_pp'
          | 'li_peid'
          | 'li_pp'
          | 'lk_pp'
          | 'lt_ak'
          | 'lt_pp'
          | 'lu_nif'
          | 'lu_pp'
          | 'lv_pk'
          | 'lv_pp'
          | 'ma_pp'
          | 'md_cf'
          | 'md_pp'
          | 'mg_nif'
          | 'mk_pin'
          | 'mk_pp'
          | 'mm_pp'
          | 'mn_pp'
          | 'mt_pp'
          | 'mu_pp'
          | 'mx_curp'
          | 'mx_pp'
          | 'mx_rfc'
          | 'my_nric'
          | 'my_pp'
          | 'mz_nuit'
          | 'ng_nin'
          | 'ng_pp'
          | 'nl_bsn'
          | 'nl_pp'
          | 'no_nin'
          | 'no_pp'
          | 'np_pp'
          | 'nz_ird'
          | 'nz_pp'
          | 'pa_pp'
          | 'pe_dni'
          | 'pe_pp'
          | 'ph_pp'
          | 'pk_cnic'
          | 'pk_pp'
          | 'pk_snic'
          | 'pl_pesel'
          | 'pl_pp'
          | 'pr_pp'
          | 'ps_pp'
          | 'pt_nif'
          | 'pt_pp'
          | 'py_ci'
          | 'py_pp'
          | 'ro_cnp'
          | 'ro_pp'
          | 'rs_jmbg'
          | 'rs_pp'
          | 'ru_pp'
          | 'rw_tin'
          | 'sa_pp'
          | 'sa_ptin'
          | 'sa_tin'
          | 'se_pin'
          | 'se_pp'
          | 'sg_fin'
          | 'sg_nric'
          | 'sg_pp'
          | 'si_pp'
          | 'si_ptin'
          | 'sk_dic'
          | 'sk_pp'
          | 'sv_pp'
          | 'th_lc'
          | 'th_pin'
          | 'th_pp'
          | 'tn_pp'
          | 'tr_pp'
          | 'tr_tin'
          | 'tt_bir'
          | 'tw_pp'
          | 'ua_pp'
          | 'ug_pp'
          | 'us_itin'
          | 'us_itin_last_4'
          | 'us_pp'
          | 'us_ssn'
          | 'us_ssn_last_4'
          | 'uy_dni'
          | 'uy_pp'
          | 'uz_pp'
          | 'uz_tin'
          | 've_pp'
          | 'vn_pp'
          | 'za_id'
          | 'za_pp'
          | OtherString;
      }

      export namespace ScriptAddresses {
        export interface Kana {
          /**
           * City, district, suburb, town, or village.
           */
          city?: string;

          /**
           * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
           */
          country?: string;

          /**
           * Address line 1 (e.g., street, PO Box, or company name).
           */
          line1?: string;

          /**
           * Address line 2 (e.g., apartment, suite, unit, or building).
           */
          line2?: string;

          /**
           * ZIP or postal code.
           */
          postal_code?: string;

          /**
           * State, county, province, or region.
           */
          state?: string;

          /**
           * Town or district.
           */
          town?: string;
        }

        export interface Kanji {
          /**
           * City, district, suburb, town, or village.
           */
          city?: string;

          /**
           * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
           */
          country?: string;

          /**
           * Address line 1 (e.g., street, PO Box, or company name).
           */
          line1?: string;

          /**
           * Address line 2 (e.g., apartment, suite, unit, or building).
           */
          line2?: string;

          /**
           * ZIP or postal code.
           */
          postal_code?: string;

          /**
           * State, county, province, or region.
           */
          state?: string;

          /**
           * Town or district.
           */
          town?: string;
        }
      }

      export namespace ScriptNames {
        export interface Chinese {
          /**
           * The person's first or given name.
           */
          given_name?: string;

          /**
           * The person's last or family name.
           */
          surname?: string;
        }

        export interface Kana {
          /**
           * The person's first or given name.
           */
          given_name?: string;

          /**
           * The person's last or family name.
           */
          surname?: string;
        }

        export interface Kanji {
          /**
           * The person's first or given name.
           */
          given_name?: string;

          /**
           * The person's last or family name.
           */
          surname?: string;
        }
      }
    }
  }

  export namespace Rejection {
    export interface PlatformRejection {
      /**
       * The reason the platform rejected the Account.
       */
      reason: PlatformRejection.Reason;
    }

    export namespace PlatformRejection {
      export type Reason =
        | 'credit'
        | 'fraud'
        | 'fraud_no_intent_to_fulfill'
        | 'fraud_other'
        | 'fraud_payment_method_casher'
        | 'fraud_payment_method_tester'
        | 'other'
        | 'terms_of_service'
        | OtherString;
    }
  }

  export namespace Requirements {
    export interface Alternative {
      /**
       * The alternative sets of requirements that can be provided. Providing every entry in any one of these options resolves all of the requirements in `original_entries`.
       */
      options: Array<Alternative.Option>;

      /**
       * The requirements that can be satisfied either directly, or by providing every entry in any one of `options`.
       */
      original_entries: Array<Alternative.OriginalEntry>;
    }

    export interface Entry {
      /**
       * Indicates whether the user or Stripe is currently responsible for taking action on the requirement. Value can be `user` or `stripe`.
       */
      awaiting_action_from: Entry.AwaitingActionFrom;

      /**
       * Machine-readable string describing the requirement.
       */
      description: string;

      /**
       * Descriptions of why the requirement must be collected, or why the collected information isn't satisfactory to Stripe.
       */
      errors: Array<Entry.Error>;

      /**
       * A hash describing the impact of not collecting the requirement, or Stripe not being able to verify the collected information.
       */
      impact: Entry.Impact;

      /**
       * The soonest point when the account will be impacted by not providing the requirement.
       */
      minimum_deadline: Entry.MinimumDeadline;

      /**
       * A reference to the location of the requirement.
       */
      reference?: Entry.Reference;

      /**
       * A list of reasons why Stripe is collecting the requirement.
       */
      requested_reasons: Array<Entry.RequestedReason>;
    }

    export interface Summary {
      /**
       * The soonest deadline across the Account's requirements: `status` is the strictest current status of all requirements, and `time` is the soonest time a requirement can impact the Account.
       */
      minimum_deadline?: Summary.MinimumDeadline;
    }

    export namespace Alternative {
      export interface Option {
        /**
         * The requirements that must all be provided to satisfy this option.
         */
        entries: Array<Option.Entry>;
      }

      export interface OriginalEntry {
        /**
         * Machine-readable string describing the requirement.
         */
        description: string;

        /**
         * A reference to the location of the requirement.
         */
        reference?: OriginalEntry.Reference;
      }

      export namespace Option {
        export interface Entry {
          /**
           * Indicates whether the user or Stripe is currently responsible for taking action on the requirement. Value can be `user` or `stripe`.
           */
          awaiting_action_from: Entry.AwaitingActionFrom;

          /**
           * Machine-readable string describing the requirement.
           */
          description: string;

          /**
           * Descriptions of why the requirement must be collected, or why the collected information isn't satisfactory to Stripe.
           */
          errors: Array<Entry.Error>;

          /**
           * A reference to the location of the requirement.
           */
          reference?: Entry.Reference;
        }

        export namespace Entry {
          export type AwaitingActionFrom = 'stripe' | 'user';

          export interface Error {
            /**
             * Machine-readable code describing the error.
             */
            code: Error.Code;

            /**
             * Human-readable description of the error.
             */
            description: string;
          }

          export interface Reference {
            /**
             * If `inquiry` is the type, the inquiry token.
             */
            inquiry?: string;

            /**
             * If the type is an API resource, such as `person` or `payment_method`, the ID of that resource.
             */
            resource?: string;

            /**
             * The type of the reference. If the type is "inquiry", the inquiry token can be found in the "inquiry" field.
             * Otherwise the type is an API resource, the token for which can be found in the "resource" field.
             */
            type: Reference.Type;
          }

          export namespace Error {
            export type Code =
              | 'invalid_address_city_state_postal_code'
              | 'invalid_address_cmra_address'
              | 'invalid_address_crypto_regulated_state'
              | 'invalid_address_highway_contract_box'
              | 'invalid_address_private_mailbox'
              | 'invalid_address_registered_agent_address'
              | 'invalid_business_profile_name'
              | 'invalid_business_profile_name_denylisted'
              | 'invalid_company_name_denylisted'
              | 'invalid_dob_age_over_maximum'
              | 'invalid_dob_age_under_18'
              | 'invalid_dob_age_under_minimum'
              | 'invalid_product_description_length'
              | 'invalid_product_description_url_match'
              | 'invalid_representative_country'
              | 'invalid_statement_descriptor_business_mismatch'
              | 'invalid_statement_descriptor_denylisted'
              | 'invalid_statement_descriptor_length'
              | 'invalid_statement_descriptor_prefix_denylisted'
              | 'invalid_statement_descriptor_prefix_mismatch'
              | 'invalid_street_address'
              | 'invalid_tax_id'
              | 'invalid_tax_id_format'
              | 'invalid_tos_acceptance'
              | 'invalid_url_denylisted'
              | 'invalid_url_format'
              | 'invalid_url_website_business_information_mismatch'
              | 'invalid_url_website_empty'
              | 'invalid_url_website_inaccessible'
              | 'invalid_url_website_inaccessible_geoblocked'
              | 'invalid_url_website_inaccessible_password_protected'
              | 'invalid_url_website_incomplete'
              | 'invalid_url_website_incomplete_cancellation_policy'
              | 'invalid_url_website_incomplete_customer_service_details'
              | 'invalid_url_website_incomplete_legal_restrictions'
              | 'invalid_url_website_incomplete_refund_policy'
              | 'invalid_url_website_incomplete_return_policy'
              | 'invalid_url_website_incomplete_terms_and_conditions'
              | 'invalid_url_website_incomplete_under_construction'
              | 'invalid_url_website_other'
              | 'invalid_url_web_presence_detected'
              | 'invalid_value_other'
              | 'unresolvable_ip_address'
              | 'unresolvable_postal_code'
              | 'verification_data_not_found'
              | 'verification_directors_mismatch'
              | 'verification_document_address_mismatch'
              | 'verification_document_address_missing'
              | 'verification_document_corrupt'
              | 'verification_document_country_not_supported'
              | 'verification_document_directors_mismatch'
              | 'verification_document_dob_mismatch'
              | 'verification_document_duplicate_type'
              | 'verification_document_expired'
              | 'verification_document_failed_copy'
              | 'verification_document_failed_greyscale'
              | 'verification_document_failed_other'
              | 'verification_document_failed_test_mode'
              | 'verification_document_fraudulent'
              | 'verification_document_id_number_mismatch'
              | 'verification_document_id_number_missing'
              | 'verification_document_incomplete'
              | 'verification_document_invalid'
              | 'verification_document_issue_or_expiry_date_missing'
              | 'verification_document_manipulated'
              | 'verification_document_missing_back'
              | 'verification_document_missing_front'
              | 'verification_document_name_mismatch'
              | 'verification_document_name_missing'
              | 'verification_document_nationality_mismatch'
              | 'verification_document_not_readable'
              | 'verification_document_not_signed'
              | 'verification_document_not_uploaded'
              | 'verification_document_photo_mismatch'
              | 'verification_document_too_large'
              | 'verification_document_type_not_supported'
              | 'verification_extraneous_directors'
              | 'verification_failed_address_match'
              | 'verification_failed_business_iec_number'
              | 'verification_failed_document_match'
              | 'verification_failed_id_number_match'
              | 'verification_failed_keyed_identity'
              | 'verification_failed_keyed_match'
              | 'verification_failed_name_match'
              | 'verification_failed_other'
              | 'verification_failed_representative_authority'
              | 'verification_failed_residential_address'
              | 'verification_failed_tax_id_match'
              | 'verification_failed_tax_id_not_issued'
              | 'verification_missing_directors'
              | 'verification_missing_executives'
              | 'verification_missing_owners'
              | 'verification_relationships_not_found'
              | 'verification_requires_additional_memorandum_of_associations'
              | 'verification_requires_additional_proof_of_registration'
              | 'verification_selfie_document_missing_photo'
              | 'verification_selfie_face_mismatch'
              | 'verification_selfie_manipulated'
              | 'verification_selfie_unverified_other'
              | 'verification_supportability'
              | 'verification_token_stale'
              | OtherString;
          }

          export namespace Reference {
            export type Type =
              | 'inquiry'
              | 'payment_method'
              | 'person'
              | OtherString;
          }
        }
      }

      export namespace OriginalEntry {
        export interface Reference {
          /**
           * If `inquiry` is the type, the inquiry token.
           */
          inquiry?: string;

          /**
           * If the type is an API resource, such as `person` or `payment_method`, the ID of that resource.
           */
          resource?: string;

          /**
           * The type of the reference. If the type is "inquiry", the inquiry token can be found in the "inquiry" field.
           * Otherwise the type is an API resource, the token for which can be found in the "resource" field.
           */
          type: Reference.Type;
        }

        export namespace Reference {
          export type Type =
            | 'inquiry'
            | 'payment_method'
            | 'person'
            | OtherString;
        }
      }
    }

    export namespace Entry {
      export type AwaitingActionFrom = 'stripe' | 'user';

      export interface Error {
        /**
         * Machine-readable code describing the error.
         */
        code: Error.Code;

        /**
         * Human-readable description of the error.
         */
        description: string;
      }

      export interface Impact {
        /**
         * The Capabilities that will be restricted if the requirement is not collected and satisfactory to Stripe.
         */
        restricts_capabilities?: Array<Impact.RestrictsCapability>;
      }

      export interface MinimumDeadline {
        /**
         * The current status of the requirement's impact.
         */
        status: MinimumDeadline.Status;
      }

      export interface Reference {
        /**
         * If `inquiry` is the type, the inquiry token.
         */
        inquiry?: string;

        /**
         * If the type is an API resource, such as `person` or `payment_method`, the ID of that resource.
         */
        resource?: string;

        /**
         * The type of the reference. If the type is "inquiry", the inquiry token can be found in the "inquiry" field.
         * Otherwise the type is an API resource, the token for which can be found in the "resource" field.
         */
        type: Reference.Type;
      }

      export interface RequestedReason {
        /**
         * Machine-readable description of Stripe's reason for collecting the requirement.
         */
        code: RequestedReason.Code;
      }

      export namespace Error {
        export type Code =
          | 'invalid_address_city_state_postal_code'
          | 'invalid_address_cmra_address'
          | 'invalid_address_crypto_regulated_state'
          | 'invalid_address_highway_contract_box'
          | 'invalid_address_private_mailbox'
          | 'invalid_address_registered_agent_address'
          | 'invalid_business_profile_name'
          | 'invalid_business_profile_name_denylisted'
          | 'invalid_company_name_denylisted'
          | 'invalid_dob_age_over_maximum'
          | 'invalid_dob_age_under_18'
          | 'invalid_dob_age_under_minimum'
          | 'invalid_product_description_length'
          | 'invalid_product_description_url_match'
          | 'invalid_representative_country'
          | 'invalid_statement_descriptor_business_mismatch'
          | 'invalid_statement_descriptor_denylisted'
          | 'invalid_statement_descriptor_length'
          | 'invalid_statement_descriptor_prefix_denylisted'
          | 'invalid_statement_descriptor_prefix_mismatch'
          | 'invalid_street_address'
          | 'invalid_tax_id'
          | 'invalid_tax_id_format'
          | 'invalid_tos_acceptance'
          | 'invalid_url_denylisted'
          | 'invalid_url_format'
          | 'invalid_url_website_business_information_mismatch'
          | 'invalid_url_website_empty'
          | 'invalid_url_website_inaccessible'
          | 'invalid_url_website_inaccessible_geoblocked'
          | 'invalid_url_website_inaccessible_password_protected'
          | 'invalid_url_website_incomplete'
          | 'invalid_url_website_incomplete_cancellation_policy'
          | 'invalid_url_website_incomplete_customer_service_details'
          | 'invalid_url_website_incomplete_legal_restrictions'
          | 'invalid_url_website_incomplete_refund_policy'
          | 'invalid_url_website_incomplete_return_policy'
          | 'invalid_url_website_incomplete_terms_and_conditions'
          | 'invalid_url_website_incomplete_under_construction'
          | 'invalid_url_website_other'
          | 'invalid_url_web_presence_detected'
          | 'invalid_value_other'
          | 'unresolvable_ip_address'
          | 'unresolvable_postal_code'
          | 'verification_data_not_found'
          | 'verification_directors_mismatch'
          | 'verification_document_address_mismatch'
          | 'verification_document_address_missing'
          | 'verification_document_corrupt'
          | 'verification_document_country_not_supported'
          | 'verification_document_directors_mismatch'
          | 'verification_document_dob_mismatch'
          | 'verification_document_duplicate_type'
          | 'verification_document_expired'
          | 'verification_document_failed_copy'
          | 'verification_document_failed_greyscale'
          | 'verification_document_failed_other'
          | 'verification_document_failed_test_mode'
          | 'verification_document_fraudulent'
          | 'verification_document_id_number_mismatch'
          | 'verification_document_id_number_missing'
          | 'verification_document_incomplete'
          | 'verification_document_invalid'
          | 'verification_document_issue_or_expiry_date_missing'
          | 'verification_document_manipulated'
          | 'verification_document_missing_back'
          | 'verification_document_missing_front'
          | 'verification_document_name_mismatch'
          | 'verification_document_name_missing'
          | 'verification_document_nationality_mismatch'
          | 'verification_document_not_readable'
          | 'verification_document_not_signed'
          | 'verification_document_not_uploaded'
          | 'verification_document_photo_mismatch'
          | 'verification_document_too_large'
          | 'verification_document_type_not_supported'
          | 'verification_extraneous_directors'
          | 'verification_failed_address_match'
          | 'verification_failed_business_iec_number'
          | 'verification_failed_document_match'
          | 'verification_failed_id_number_match'
          | 'verification_failed_keyed_identity'
          | 'verification_failed_keyed_match'
          | 'verification_failed_name_match'
          | 'verification_failed_other'
          | 'verification_failed_representative_authority'
          | 'verification_failed_residential_address'
          | 'verification_failed_tax_id_match'
          | 'verification_failed_tax_id_not_issued'
          | 'verification_missing_directors'
          | 'verification_missing_executives'
          | 'verification_missing_owners'
          | 'verification_relationships_not_found'
          | 'verification_requires_additional_memorandum_of_associations'
          | 'verification_requires_additional_proof_of_registration'
          | 'verification_selfie_document_missing_photo'
          | 'verification_selfie_face_mismatch'
          | 'verification_selfie_manipulated'
          | 'verification_selfie_unverified_other'
          | 'verification_supportability'
          | 'verification_token_stale'
          | OtherString;
      }

      export namespace Impact {
        export interface RestrictsCapability {
          /**
           * The name of the Capability which will be restricted.
           */
          capability: RestrictsCapability.Capability;

          /**
           * The configuration which specifies the Capability which will be restricted.
           */
          configuration: RestrictsCapability.Configuration;

          /**
           * Details about when in the account lifecycle the requirement must be collected by the avoid the Capability restriction.
           */
          deadline: RestrictsCapability.Deadline;
        }

        export namespace RestrictsCapability {
          export type Capability =
            | 'ach_debit_payments'
            | 'acss_debit_payments'
            | 'affirm_payments'
            | 'afterpay_clearpay_payments'
            | 'alma_payments'
            | 'amazon_pay_payments'
            | 'automatic_indirect_tax'
            | 'au_becs_debit_payments'
            | 'bacs_debit_payments'
            | 'bancontact_payments'
            | 'bank_accounts.ach'
            | 'bank_accounts.fedwire'
            | 'bank_accounts.fps'
            | 'bank_accounts.local'
            | 'bank_accounts.rtp'
            | 'bank_accounts.sepa'
            | 'bank_accounts.sepa_instant'
            | 'bank_accounts.swift'
            | 'bank_accounts.wire'
            | 'billie_payments'
            | 'blik_payments'
            | 'blik_recurring_payments'
            | 'boleto_payments'
            | 'business_storage.inbound.eur'
            | 'business_storage.inbound.gbp'
            | 'business_storage.inbound.usd'
            | 'business_storage.outbound.eur'
            | 'business_storage.outbound.gbp'
            | 'business_storage.outbound.usd'
            | 'cards'
            | 'card_payments'
            | 'cartes_bancaires_payments'
            | 'cashapp_payments'
            | 'crypto_wallets'
            | 'eps_payments'
            | 'financial_addresses.bank_accounts'
            | 'fpx_payments'
            | 'gb_bank_transfer_payments'
            | 'grabpay_payments'
            | 'holds_currencies.eur'
            | 'holds_currencies.gbp'
            | 'holds_currencies.usd'
            | 'ideal_payments'
            | 'inbound_transfers.bank_accounts'
            | 'jcb_payments'
            | 'jp_bank_transfer_payments'
            | 'kakao_pay_payments'
            | 'klarna_payments'
            | 'konbini_payments'
            | 'kr_card_payments'
            | 'link_payments'
            | 'mb_way_payments'
            | 'mobilepay_payments'
            | 'multibanco_payments'
            | 'mx_bank_transfer_payments'
            | 'naver_pay_payments'
            | 'nz_bank_account_becs_debit_payments'
            | 'outbound_payments.bank_accounts'
            | 'outbound_payments.cards'
            | 'outbound_payments.financial_accounts'
            | 'outbound_transfers.bank_accounts'
            | 'outbound_transfers.financial_accounts'
            | 'oxxo_payments'
            | 'p24_payments'
            | 'payco_payments'
            | 'paynow_payments'
            | 'paypay_payments'
            | 'pay_by_bank_payments'
            | 'pix_payments'
            | 'promptpay_payments'
            | 'received_credits.bank_accounts'
            | 'received_debits.bank_accounts'
            | 'revolut_pay_payments'
            | 'samsung_pay_payments'
            | 'satispay_payments'
            | 'sepa_bank_transfer_payments'
            | 'sepa_debit_payments'
            | 'stripe_balance.payouts'
            | 'stripe_balance.stripe_transfers'
            | 'swish_payments'
            | 'twint_payments'
            | 'us_bank_transfer_payments'
            | 'wero_payments'
            | 'zip_payments'
            | OtherString;

          export type Configuration =
            | 'customer'
            | 'merchant'
            | 'money_manager'
            | 'recipient'
            | 'storer'
            | OtherString;

          export interface Deadline {
            /**
             * The current status of the requirement's impact.
             */
            status: Deadline.Status;
          }

          export namespace Deadline {
            export type Status =
              | 'currently_due'
              | 'eventually_due'
              | 'past_due';
          }
        }
      }

      export namespace MinimumDeadline {
        export type Status = 'currently_due' | 'eventually_due' | 'past_due';
      }

      export namespace Reference {
        export type Type =
          | 'inquiry'
          | 'payment_method'
          | 'person'
          | OtherString;
      }

      export namespace RequestedReason {
        export type Code = 'routine_onboarding' | 'routine_verification';
      }
    }

    export namespace Summary {
      export interface MinimumDeadline {
        /**
         * The current strictest status of all requirements on the Account.
         */
        status: MinimumDeadline.Status;

        /**
         * The soonest RFC3339 date & time UTC value a requirement can impact the Account.
         */
        time?: string;
      }

      export namespace MinimumDeadline {
        export type Status = 'currently_due' | 'eventually_due' | 'past_due';
      }
    }
  }
}
export namespace V2 {
  export namespace Core {
    export interface AccountCreateParams {
      /**
       * The account token generated by the account token API.
       */
      account_token?: string;

      /**
       * An Account Configuration which allows the Account to take on a key persona across Stripe products.
       */
      configuration?: AccountCreateParams.Configuration;

      /**
       * The primary contact email address for the Account.
       */
      contact_email?: string;

      /**
       * The default contact phone for the Account.
       */
      contact_phone?: string;

      /**
       * Specifies the account's Stripe-hosted Dashboard access. Available values depend on the configurations enabled for the account. Learn more about [configuring Dashboard access](https://docs.stripe.com/connect/accounts-v2/connected-account-configuration#set-dashboard-access).
       */
      dashboard?: AccountCreateParams.Dashboard;

      /**
       * Default values to be used on Account Configurations.
       */
      defaults?: AccountCreateParams.Defaults;

      /**
       * A descriptive name for the Account. This name will be surfaced in the Stripe Dashboard and on any invoices sent to the Account.
       */
      display_name?: string;

      /**
       * Information about the company, individual, and business represented by the Account.
       */
      identity?: AccountCreateParams.Identity;

      /**
       * Additional fields to include in the response.
       */
      include?: Array<AccountCreateParams.Include>;

      /**
       * Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
       */
      metadata?: MetadataParam;
    }

    export namespace AccountCreateParams {
      export interface Configuration {
        /**
         * The Customer Configuration allows the Account to be used in inbound payment flows (i.e. customer-facing payment and billing flows).
         */
        customer?: Configuration.Customer;

        /**
         * Enables the Account to act as a connected account and collect payments facilitated by a Connect platform. You must onboard your platform to Connect before you can add this configuration to your connected accounts. Utilize this configuration when the Account will be the Merchant of Record, like with Direct charges or Destination Charges with on_behalf_of set.
         */
        merchant?: Configuration.Merchant;

        /**
         * The Money Manager Configuration allows the Account to store and move funds using FinancialAccounts.
         */
        money_manager?: Configuration.MoneyManager;

        /**
         * The Recipient Configuration allows the Account to receive funds from you.
         */
        recipient?: Configuration.Recipient;
      }

      export type Dashboard = 'express' | 'full' | 'none';

      export interface Defaults {
        /**
         * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
         */
        currency?: string;

        /**
         * The Account's preferred locales (languages), ordered by preference.
         */
        locales?: Array<Defaults.Locale>;

        /**
         * Account profile information.
         */
        profile?: Defaults.Profile;

        /**
         * Default responsibilities held by either Stripe or the platform.
         */
        responsibilities?: Defaults.Responsibilities;

        /**
         * The Account's local timezone. A list of possible time zone values is maintained at the [IANA Time Zone Database](https://www.iana.org/time-zones).
         */
        timezone?: string;
      }

      export interface Identity {
        /**
         * Attestations from the identity's key people, e.g. owners, executives, directors, representatives.
         */
        attestations?: Identity.Attestations;

        /**
         * Information about the company or business.
         */
        business_details?: Identity.BusinessDetails;

        /**
         * The country in which the account holder resides, or in which the business is legally established. This should be an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code.
         */
        country?: string;

        /**
         * The entity type represented by the Account. Ensure this field is accurate before adding configurations that rely on identity information, as it determines which identity fields apply and how the Account is validated.
         */
        entity_type?: Identity.EntityType;

        /**
         * Information about the person represented by the account.
         */
        individual?: Identity.Individual;
      }

      export type Include =
        | 'configuration.customer'
        | 'configuration.merchant'
        | 'configuration.recipient'
        | 'configuration.money_manager'
        | 'defaults'
        | 'future_requirements'
        | 'identity'
        | 'requirements';

      export namespace Configuration {
        export interface Customer {
          /**
           * Automatic indirect tax settings to be used when automatic tax calculation is enabled on the customer's invoices, subscriptions, checkout sessions, or payment links. Surfaces if automatic tax calculation is possible given the current customer location information.
           */
          automatic_indirect_tax?: Customer.AutomaticIndirectTax;

          /**
           * Billing settings - default settings used for this customer in Billing flows such as Invoices and Subscriptions.
           */
          billing?: Customer.Billing;

          /**
           * Capabilities that have been requested on the Customer Configuration.
           */
          capabilities?: Customer.Capabilities;

          /**
           * The customer's shipping information. Appears on invoices emailed to this customer.
           */
          shipping?: Customer.Shipping;

          /**
           * ID of the test clock to attach to the customer. Can only be set on testmode Accounts, and when the Customer Configuration is first set on an Account.
           */
          test_clock?: string;
        }

        export interface Merchant {
          /**
           * Settings used for Bacs debit payments.
           */
          bacs_debit_payments?: Merchant.BacsDebitPayments;

          /**
           * Settings used to apply the merchant's branding to email receipts, invoices, Checkout, and other products.
           */
          branding?: Merchant.Branding;

          /**
           * Capabilities to request on the Merchant Configuration.
           */
          capabilities?: Merchant.Capabilities;

          /**
           * Card payments settings.
           */
          card_payments?: Merchant.CardPayments;

          /**
           * Settings specific to Konbini payments on the account.
           */
          konbini_payments?: Merchant.KonbiniPayments;

          /**
           * The Merchant Category Code (MCC) for the Merchant Configuration. MCCs classify businesses based on the goods or services they provide.
           */
          mcc?: string;

          /**
           * Settings for PayPay payments.
           */
          paypay_payments?: Merchant.PaypayPayments;

          /**
           * Settings for the default text that appears on statements for language variations.
           */
          script_statement_descriptor?: Merchant.ScriptStatementDescriptor;

          /**
           * Settings used for SEPA Direct Debit payments.
           */
          sepa_debit_payments?: Merchant.SepaDebitPayments;

          /**
           * Settings used for Smart Disputes.
           */
          smart_disputes?: Merchant.SmartDisputes;

          /**
           * Statement descriptor.
           */
          statement_descriptor?: Merchant.StatementDescriptor;

          /**
           * Publicly available contact information for sending support issues to.
           */
          support?: Merchant.Support;
        }

        export interface MoneyManager {
          /**
           * Capabilities to request on the Money Manager Configuration.
           */
          capabilities?: MoneyManager.Capabilities;
        }

        export interface Recipient {
          /**
           * Capabilities to be requested on the Recipient Configuration.
           */
          capabilities?: Recipient.Capabilities;
        }

        export namespace Customer {
          export interface AutomaticIndirectTax {
            /**
             * Describes the customer's tax exemption status, which is `none`, `exempt`, or `reverse`. When set to reverse, invoice and receipt PDFs include the following text: "Reverse charge".
             */
            exempt?: AutomaticIndirectTax.Exempt;

            /**
             * A recent IP address of the customer used for tax reporting and tax location inference.
             */
            ip_address?: string;

            /**
             * The data source used to identify the customer's tax location - defaults to `identity_address`. Will only be used for automatic tax calculation on the customer's Invoices and Subscriptions. This behavior is now deprecated for new users.
             */
            location_source?: AutomaticIndirectTax.LocationSource;
          }

          export interface Billing {
            /**
             * Default invoice settings for the customer account.
             */
            invoice?: Billing.Invoice;
          }

          export interface Capabilities {
            /**
             * Generates requirements for enabling automatic indirect tax calculation on this customer's invoices or subscriptions. Recommended to request this capability if planning to enable automatic tax calculation on this customer's invoices or subscriptions.
             */
            automatic_indirect_tax?: Capabilities.AutomaticIndirectTax;
          }

          export interface Shipping {
            /**
             * Customer shipping address.
             */
            address?: Shipping.Address;

            /**
             * Customer name.
             */
            name?: string;

            /**
             * Customer phone (including extension).
             */
            phone?: string;
          }

          export namespace AutomaticIndirectTax {
            export type Exempt = 'exempt' | 'none' | 'reverse';

            export type LocationSource =
              | 'identity_address'
              | 'ip_address'
              | 'payment_method'
              | 'shipping_address';
          }

          export namespace Billing {
            export interface Invoice {
              /**
               * The list of up to 4 default custom fields to be displayed on invoices for this customer.
               */
              custom_fields?: Array<Invoice.CustomField>;

              /**
               * Default invoice footer.
               */
              footer?: string;

              /**
               * Sequence number to use on the customer account's next invoice. Defaults to 1.
               */
              next_sequence?: number;

              /**
               * Prefix used to generate unique invoice numbers. Must be 3-12 uppercase letters or numbers.
               */
              prefix?: string;

              /**
               * Default invoice PDF rendering options.
               */
              rendering?: Invoice.Rendering;
            }

            export namespace Invoice {
              export interface CustomField {
                /**
                 * The name of the custom field. This may be up to 40 characters.
                 */
                name: string;

                /**
                 * The value of the custom field. This may be up to 140 characters. When updating, pass an empty string to remove previously-defined values.
                 */
                value: string;
              }

              export interface Rendering {
                /**
                 * Indicates whether displayed line item prices and amounts on invoice PDFs include inclusive tax amounts. Must be either `include_inclusive_tax` or `exclude_tax`.
                 */
                amount_tax_display?: Rendering.AmountTaxDisplay;

                /**
                 * ID of the invoice rendering template to use for future invoices.
                 */
                template?: string;
              }

              export namespace Rendering {
                export type AmountTaxDisplay =
                  | 'exclude_tax'
                  | 'include_inclusive_tax';
              }
            }
          }

          export namespace Capabilities {
            export interface AutomaticIndirectTax {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }
          }

          export namespace Shipping {
            export interface Address {
              /**
               * City, district, suburb, town, or village.
               */
              city?: string;

              /**
               * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
               */
              country?: string;

              /**
               * Address line 1 (e.g., street, PO Box, or company name).
               */
              line1?: string;

              /**
               * Address line 2 (e.g., apartment, suite, unit, or building).
               */
              line2?: string;

              /**
               * ZIP or postal code.
               */
              postal_code?: string;

              /**
               * State, county, province, or region.
               */
              state?: string;
            }
          }
        }

        export namespace Merchant {
          export interface BacsDebitPayments {
            /**
             * Display name for Bacs Direct Debit payments.
             */
            display_name?: string;
          }

          export interface Branding {
            /**
             * ID of a [file upload](https://docs.stripe.com/api/files/create): An icon for the merchant. Must be square and at least 128px x 128px.
             */
            icon?: string;

            /**
             * ID of a [file upload](https://docs.stripe.com/api/files/create): A logo for the merchant that will be used in Checkout instead of the icon and without the merchant's name next to it if provided. Must be at least 128px x 128px.
             */
            logo?: string;

            /**
             * A CSS hex color value representing the primary branding color for the merchant.
             */
            primary_color?: string;

            /**
             * A CSS hex color value representing the secondary branding color for the merchant.
             */
            secondary_color?: string;
          }

          export interface Capabilities {
            /**
             * Allow the merchant to process ACH debit payments.
             */
            ach_debit_payments?: Capabilities.AchDebitPayments;

            /**
             * Allow the merchant to process ACSS debit payments.
             */
            acss_debit_payments?: Capabilities.AcssDebitPayments;

            /**
             * Allow the merchant to process Affirm payments.
             */
            affirm_payments?: Capabilities.AffirmPayments;

            /**
             * Allow the merchant to process Afterpay/Clearpay payments.
             */
            afterpay_clearpay_payments?: Capabilities.AfterpayClearpayPayments;

            /**
             * Allow the merchant to process Alma payments.
             */
            alma_payments?: Capabilities.AlmaPayments;

            /**
             * Allow the merchant to process Amazon Pay payments.
             */
            amazon_pay_payments?: Capabilities.AmazonPayPayments;

            /**
             * Allow the merchant to process Australian BECS Direct Debit payments.
             */
            au_becs_debit_payments?: Capabilities.AuBecsDebitPayments;

            /**
             * Allow the merchant to be a "tax-only" merchant, enabling a reduced set of KYC requirements strictly focused on enabling Stripe Tax.
             */
            automatic_indirect_tax?: Capabilities.AutomaticIndirectTax;

            /**
             * Allow the merchant to process BACS Direct Debit payments.
             */
            bacs_debit_payments?: Capabilities.BacsDebitPayments;

            /**
             * Allow the merchant to process Bancontact payments.
             */
            bancontact_payments?: Capabilities.BancontactPayments;

            /**
             * Allow the merchant to process Billie payments.
             */
            billie_payments?: Capabilities.BilliePayments;

            /**
             * Allow the merchant to process BLIK payments.
             */
            blik_payments?: Capabilities.BlikPayments;

            /**
             * Allow the merchant to process recurring BLIK payments.
             */
            blik_recurring_payments?: Capabilities.BlikRecurringPayments;

            /**
             * Allow the merchant to process Boleto payments.
             */
            boleto_payments?: Capabilities.BoletoPayments;

            /**
             * Allow the merchant to collect card payments.
             */
            card_payments?: Capabilities.CardPayments;

            /**
             * Allow the merchant to process Cartes Bancaires payments.
             */
            cartes_bancaires_payments?: Capabilities.CartesBancairesPayments;

            /**
             * Allow the merchant to process Cash App payments.
             */
            cashapp_payments?: Capabilities.CashappPayments;

            /**
             * Allow the merchant to process EPS payments.
             */
            eps_payments?: Capabilities.EpsPayments;

            /**
             * Allow the merchant to process FPX payments.
             */
            fpx_payments?: Capabilities.FpxPayments;

            /**
             * Allow the merchant to process UK bank transfer payments.
             */
            gb_bank_transfer_payments?: Capabilities.GbBankTransferPayments;

            /**
             * Allow the merchant to process GrabPay payments.
             */
            grabpay_payments?: Capabilities.GrabpayPayments;

            /**
             * Allow the merchant to process iDEAL payments.
             */
            ideal_payments?: Capabilities.IdealPayments;

            /**
             * Allow the merchant to process JCB card payments.
             */
            jcb_payments?: Capabilities.JcbPayments;

            /**
             * Allow the merchant to process Japanese bank transfer payments.
             */
            jp_bank_transfer_payments?: Capabilities.JpBankTransferPayments;

            /**
             * Allow the merchant to process Kakao Pay payments.
             */
            kakao_pay_payments?: Capabilities.KakaoPayPayments;

            /**
             * Allow the merchant to process Klarna payments.
             */
            klarna_payments?: Capabilities.KlarnaPayments;

            /**
             * Allow the merchant to process Konbini convenience store payments.
             */
            konbini_payments?: Capabilities.KonbiniPayments;

            /**
             * Allow the merchant to process Korean card payments.
             */
            kr_card_payments?: Capabilities.KrCardPayments;

            /**
             * Allow the merchant to process Link payments.
             */
            link_payments?: Capabilities.LinkPayments;

            /**
             * Allow the merchant to process MB WAY payments.
             */
            mb_way_payments?: Capabilities.MbWayPayments;

            /**
             * Allow the merchant to process MobilePay payments.
             */
            mobilepay_payments?: Capabilities.MobilepayPayments;

            /**
             * Allow the merchant to process Multibanco payments.
             */
            multibanco_payments?: Capabilities.MultibancoPayments;

            /**
             * Allow the merchant to process Mexican bank transfer payments.
             */
            mx_bank_transfer_payments?: Capabilities.MxBankTransferPayments;

            /**
             * Allow the merchant to process Naver Pay payments.
             */
            naver_pay_payments?: Capabilities.NaverPayPayments;

            /**
             * Allow the merchant to process New Zealand BECS Direct Debit payments.
             */
            nz_bank_account_becs_debit_payments?: Capabilities.NzBankAccountBecsDebitPayments;

            /**
             * Allow the merchant to process OXXO payments.
             */
            oxxo_payments?: Capabilities.OxxoPayments;

            /**
             * Allow the merchant to process Przelewy24 (P24) payments.
             */
            p24_payments?: Capabilities.P24Payments;

            /**
             * Allow the merchant to process Pay by Bank payments.
             */
            pay_by_bank_payments?: Capabilities.PayByBankPayments;

            /**
             * Allow the merchant to process PAYCO payments.
             */
            payco_payments?: Capabilities.PaycoPayments;

            /**
             * Allow the merchant to process PayNow payments.
             */
            paynow_payments?: Capabilities.PaynowPayments;

            /**
             * Allow the merchant to process PayPay payments.
             */
            paypay_payments?: Capabilities.PaypayPayments;

            /**
             * Allow the merchant to process Pix payments.
             */
            pix_payments?: Capabilities.PixPayments;

            /**
             * Allow the merchant to process PromptPay payments.
             */
            promptpay_payments?: Capabilities.PromptpayPayments;

            /**
             * Allow the merchant to process Revolut Pay payments.
             */
            revolut_pay_payments?: Capabilities.RevolutPayPayments;

            /**
             * Allow the merchant to process Samsung Pay payments.
             */
            samsung_pay_payments?: Capabilities.SamsungPayPayments;

            /**
             * Allow the merchant to process Satispay payments.
             */
            satispay_payments?: Capabilities.SatispayPayments;

            /**
             * Allow the merchant to process SEPA bank transfer payments.
             */
            sepa_bank_transfer_payments?: Capabilities.SepaBankTransferPayments;

            /**
             * Allow the merchant to process SEPA Direct Debit payments.
             */
            sepa_debit_payments?: Capabilities.SepaDebitPayments;

            /**
             * Allow the merchant to process SeQura payments.
             */
            sequra_payments?: Capabilities.SequraPayments;

            /**
             * Allow the merchant to process Sunbit payments.
             */
            sunbit_payments?: Capabilities.SunbitPayments;

            /**
             * Allow the merchant to process Swish payments.
             */
            swish_payments?: Capabilities.SwishPayments;

            /**
             * Allow the merchant to process TWINT payments.
             */
            twint_payments?: Capabilities.TwintPayments;

            /**
             * Allow the merchant to process US bank transfer payments.
             */
            us_bank_transfer_payments?: Capabilities.UsBankTransferPayments;

            /**
             * Allow the merchant to process Wero payments.
             */
            wero_payments?: Capabilities.WeroPayments;

            /**
             * Allow the merchant to process Zip payments.
             */
            zip_payments?: Capabilities.ZipPayments;
          }

          export interface CardPayments {
            /**
             * Automatically declines certain charge types regardless of whether the card issuer accepted or declined the charge.
             */
            decline_on?: CardPayments.DeclineOn;
          }

          export interface KonbiniPayments {
            /**
             * Information provided to support the onboarding process for Konbini payments.
             */
            additional_material?: string;

            /**
             * Support for Konbini payments.
             */
            support?: KonbiniPayments.Support;
          }

          export interface PaypayPayments {
            /**
             * Additional files supporting PayPay payments configuration.
             */
            additional_files: Array<string>;

            /**
             * The type of goods sold by the merchant for PayPay payments.
             */
            goods_type?: PaypayPayments.GoodsType;

            /**
             * The business's website for PayPay payments.
             */
            site?: PaypayPayments.Site;

            /**
             * URL to the Specified Commercial Transactions Act page for PayPay payments.
             */
            specified_commercial_transactions_act_url?: string;
          }

          export interface ScriptStatementDescriptor {
            /**
             * The Kana variation of statement_descriptor used for charges in Japan. Japanese statement descriptors have [special requirements](https://docs.stripe.com/get-started/account/statement-descriptors#set-japanese-statement-descriptors).
             */
            kana?: ScriptStatementDescriptor.Kana;

            /**
             * The Kanji variation of statement_descriptor used for charges in Japan. Japanese statement descriptors have [special requirements](https://docs.stripe.com/get-started/account/statement-descriptors#set-japanese-statement-descriptors).
             */
            kanji?: ScriptStatementDescriptor.Kanji;
          }

          export interface SepaDebitPayments {
            /**
             * Creditor ID for SEPA Direct Debit payments.
             */
            creditor_id?: string;
          }

          export interface SmartDisputes {
            /**
             * Settings for Smart Disputes auto_respond.
             */
            auto_respond?: SmartDisputes.AutoRespond;
          }

          export interface StatementDescriptor {
            /**
             * The default text that appears on statements for non-card charges outside of Japan. For card charges, if you don't set a statement_descriptor_prefix, this text is also used as the statement descriptor prefix. In that case, if concatenating the statement descriptor suffix causes the combined statement descriptor to exceed 22 characters, we truncate the statement_descriptor text to limit the full descriptor to 22 characters. For more information about statement descriptors and their requirements, see the Merchant Configuration settings documentation.
             */
            descriptor?: string;

            /**
             * Default text that appears on statements for card charges outside of Japan, prefixing any dynamic statement_descriptor_suffix specified on the charge. To maximize space for the dynamic part of the descriptor, keep this text short. If you don't specify this value, statement_descriptor is used as the prefix. For more information about statement descriptors and their requirements, see the Merchant Configuration settings documentation.
             */
            prefix?: string;
          }

          export interface Support {
            /**
             * A publicly available mailing address for sending support issues to.
             */
            address?: Support.Address;

            /**
             * A publicly available email address for sending support issues to.
             */
            email?: string;

            /**
             * A publicly available phone number to call with support issues.
             */
            phone?: string;

            /**
             * A publicly available website for handling support issues.
             */
            url?: string;
          }

          export namespace Capabilities {
            export interface AchDebitPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface AcssDebitPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface AffirmPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface AfterpayClearpayPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface AlmaPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface AmazonPayPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface AuBecsDebitPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface AutomaticIndirectTax {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface BacsDebitPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface BancontactPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface BilliePayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface BlikPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface BlikRecurringPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface BoletoPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface CardPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface CartesBancairesPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface CashappPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface EpsPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface FpxPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface GbBankTransferPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface GrabpayPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface IdealPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface JcbPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface JpBankTransferPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface KakaoPayPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface KlarnaPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface KonbiniPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface KrCardPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface LinkPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface MbWayPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface MobilepayPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface MultibancoPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface MxBankTransferPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface NaverPayPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface NzBankAccountBecsDebitPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface OxxoPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface P24Payments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface PayByBankPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface PaycoPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface PaynowPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface PaypayPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface PixPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface PromptpayPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface RevolutPayPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface SamsungPayPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface SatispayPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface SepaBankTransferPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface SepaDebitPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface SequraPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface SunbitPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface SwishPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface TwintPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface UsBankTransferPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface WeroPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface ZipPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }
          }

          export namespace CardPayments {
            export interface DeclineOn {
              /**
               * Whether Stripe automatically declines charges with an incorrect ZIP or postal code. This setting only applies when a ZIP or postal code is provided and they fail bank verification.
               */
              avs_failure?: boolean;

              /**
               * Whether Stripe automatically declines charges with an incorrect CVC. This setting only applies when a CVC is provided and it fails bank verification.
               */
              cvc_failure?: boolean;
            }
          }

          export namespace KonbiniPayments {
            export interface Support {
              /**
               * Support email address for Konbini payments.
               */
              email?: string;

              /**
               * Support hours for Konbini payments.
               */
              hours?: Support.Hours;

              /**
               * Support phone number for Konbini payments.
               */
              phone?: string;
            }

            export namespace Support {
              export interface Hours {
                /**
                 * Support hours end time (JST time of day) for in `HH:MM` format.
                 */
                end_time?: string;

                /**
                 * Support hours start time (JST time of day) for in `HH:MM` format.
                 */
                start_time?: string;
              }
            }
          }

          export namespace PaypayPayments {
            export type GoodsType = 'digital_content' | 'other';

            export interface Site {
              /**
               * Additional information about the business's website when it's accessible.
               */
              accessible?: Site.Accessible;

              /**
               * Additional information about the business's website when it's in development.
               */
              in_development?: Site.InDevelopment;

              /**
               * Additional information about the business's website when it has restricted access.
               */
              restricted?: Site.Restricted;

              /**
               * The status of the business's website.
               */
              type?: Site.Type;
            }

            export namespace Site {
              export interface Accessible {}

              export interface InDevelopment {
                /**
                 * The password needed to access the business's website.
                 */
                password?: string;

                /**
                 * The username needed to access the business's website.
                 */
                username?: string;
              }

              export interface Restricted {
                /**
                 * The file explaining the payment flow for the business.
                 */
                payment_flow_file?: string;
              }

              export type Type = 'accessible' | 'in_development' | 'restricted';
            }
          }

          export namespace ScriptStatementDescriptor {
            export interface Kana {
              /**
               * The default text that appears on statements for non-card charges outside of Japan. For card charges, if you don't set a statement_descriptor_prefix, this text is also used as the statement descriptor prefix. In that case, if concatenating the statement descriptor suffix causes the combined statement descriptor to exceed 22 characters, we truncate the statement_descriptor text to limit the full descriptor to 22 characters. For more information about statement descriptors and their requirements, see the Merchant Configuration settings documentation.
               */
              descriptor?: string;

              /**
               * Default text that appears on statements for card charges outside of Japan, prefixing any dynamic statement_descriptor_suffix specified on the charge. To maximize space for the dynamic part of the descriptor, keep this text short. If you don't specify this value, statement_descriptor is used as the prefix. For more information about statement descriptors and their requirements, see the Merchant Configuration settings documentation.
               */
              prefix?: string;
            }

            export interface Kanji {
              /**
               * The default text that appears on statements for non-card charges outside of Japan. For card charges, if you don't set a statement_descriptor_prefix, this text is also used as the statement descriptor prefix. In that case, if concatenating the statement descriptor suffix causes the combined statement descriptor to exceed 22 characters, we truncate the statement_descriptor text to limit the full descriptor to 22 characters. For more information about statement descriptors and their requirements, see the Merchant Configuration settings documentation.
               */
              descriptor?: string;

              /**
               * Default text that appears on statements for card charges outside of Japan, prefixing any dynamic statement_descriptor_suffix specified on the charge. To maximize space for the dynamic part of the descriptor, keep this text short. If you don't specify this value, statement_descriptor is used as the prefix. For more information about statement descriptors and their requirements, see the Merchant Configuration settings documentation.
               */
              prefix?: string;
            }
          }

          export namespace SmartDisputes {
            export interface AutoRespond {
              /**
               * The preference for Smart Disputes auto-respond.
               */
              preference?: AutoRespond.Preference;
            }

            export namespace AutoRespond {
              export type Preference = 'inherit' | 'off' | 'on';
            }
          }

          export namespace Support {
            export interface Address {
              /**
               * City, district, suburb, town, or village.
               */
              city?: string;

              /**
               * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
               */
              country?: string;

              /**
               * Address line 1 (e.g., street, PO Box, or company name).
               */
              line1?: string;

              /**
               * Address line 2 (e.g., apartment, suite, unit, or building).
               */
              line2?: string;

              /**
               * ZIP or postal code.
               */
              postal_code?: string;

              /**
               * State, county, province, or region.
               */
              state?: string;

              /**
               * Town or district.
               */
              town?: string;
            }
          }
        }

        export namespace MoneyManager {
          export interface Capabilities {
            /**
             * Can send or receive business storage-type funds on Stripe.
             */
            business_storage?: Capabilities.BusinessStorage;

            /**
             * Can pull funds from an external source, owned by yourself, to a FinancialAccount.
             */
            inbound_transfers?: Capabilities.InboundTransfers;

            /**
             * Can send funds from a FinancialAccount to a destination owned by someone else.
             */
            outbound_payments?: Capabilities.OutboundPayments;

            /**
             * Can send funds from a FinancialAccount to a destination owned by yourself.
             */
            outbound_transfers?: Capabilities.OutboundTransfers;

            /**
             * Can receive funds into a FinancialAccount.
             */
            received_credits?: Capabilities.ReceivedCredits;

            /**
             * Can receive debits to a FinancialAccount.
             */
            received_debits?: Capabilities.ReceivedDebits;
          }

          export namespace Capabilities {
            export interface BusinessStorage {
              /**
               * Can receive business storage-type funds on Stripe.
               */
              inbound?: BusinessStorage.Inbound;

              /**
               * Can send business storage-type funds on Stripe.
               */
              outbound?: BusinessStorage.Outbound;
            }

            export interface InboundTransfers {
              /**
               * Can pull funds from an external bank account owned by yourself to a FinancialAccount.
               */
              bank_accounts?: InboundTransfers.BankAccounts;
            }

            export interface OutboundPayments {
              /**
               * Can send funds from a FinancialAccount to a bank account owned by someone else.
               */
              bank_accounts?: OutboundPayments.BankAccounts;

              /**
               * Can send funds from a FinancialAccount to a debit card owned by someone else.
               */
              cards?: OutboundPayments.Cards;

              /**
               * Can send funds from a FinancialAccount to another FinancialAccount owned by someone else.
               */
              financial_accounts?: OutboundPayments.FinancialAccounts;
            }

            export interface OutboundTransfers {
              /**
               * Can send funds from a FinancialAccount to a bank account owned by yourself.
               */
              bank_accounts?: OutboundTransfers.BankAccounts;

              /**
               * Can send funds from a FinancialAccount to another FinancialAccount owned by yourself.
               */
              financial_accounts?: OutboundTransfers.FinancialAccounts;
            }

            export interface ReceivedCredits {
              /**
               * Can receive funds on a bank-account-like financial address (VBAN) to credit a FinancialAccount.
               */
              bank_accounts?: ReceivedCredits.BankAccounts;
            }

            export interface ReceivedDebits {
              /**
               * Can receive debits to a FinancialAccount from a bank account.
               */
              bank_accounts?: ReceivedDebits.BankAccounts;
            }

            export namespace BusinessStorage {
              export interface Inbound {
                /**
                 * Can receive business storage-type funds on Stripe in AUD.
                 */
                aud?: Inbound.Aud;

                /**
                 * Can receive business storage-type funds on Stripe in CAD.
                 */
                cad?: Inbound.Cad;

                /**
                 * Can receive business storage-type funds on Stripe in DKK.
                 */
                dkk?: Inbound.Dkk;

                /**
                 * Can receive business storage-type funds on Stripe in EUR.
                 */
                eur?: Inbound.Eur;

                /**
                 * Can receive business storage-type funds on Stripe in GBP.
                 */
                gbp?: Inbound.Gbp;

                /**
                 * Can receive business storage-type funds on Stripe in USD.
                 */
                usd?: Inbound.Usd;
              }

              export interface Outbound {
                /**
                 * Can send business storage-type funds on Stripe in AUD.
                 */
                aud?: Outbound.Aud;

                /**
                 * Can send business storage-type funds on Stripe in CAD.
                 */
                cad?: Outbound.Cad;

                /**
                 * Can send business storage-type funds on Stripe in DKK.
                 */
                dkk?: Outbound.Dkk;

                /**
                 * Can send business storage-type funds on Stripe in EUR.
                 */
                eur?: Outbound.Eur;

                /**
                 * Can send business storage-type funds on Stripe in GBP.
                 */
                gbp?: Outbound.Gbp;

                /**
                 * Can send business storage-type funds on Stripe in USD.
                 */
                usd?: Outbound.Usd;
              }

              export namespace Inbound {
                export interface Aud {
                  /**
                   * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                   */
                  requested: boolean;
                }

                export interface Cad {
                  /**
                   * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                   */
                  requested: boolean;
                }

                export interface Dkk {
                  /**
                   * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                   */
                  requested: boolean;
                }

                export interface Eur {
                  /**
                   * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                   */
                  requested: boolean;
                }

                export interface Gbp {
                  /**
                   * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                   */
                  requested: boolean;
                }

                export interface Usd {
                  /**
                   * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                   */
                  requested: boolean;
                }
              }

              export namespace Outbound {
                export interface Aud {
                  /**
                   * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                   */
                  requested: boolean;
                }

                export interface Cad {
                  /**
                   * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                   */
                  requested: boolean;
                }

                export interface Dkk {
                  /**
                   * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                   */
                  requested: boolean;
                }

                export interface Eur {
                  /**
                   * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                   */
                  requested: boolean;
                }

                export interface Gbp {
                  /**
                   * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                   */
                  requested: boolean;
                }

                export interface Usd {
                  /**
                   * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                   */
                  requested: boolean;
                }
              }
            }

            export namespace InboundTransfers {
              export interface BankAccounts {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested: boolean;
              }
            }

            export namespace OutboundPayments {
              export interface BankAccounts {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested: boolean;
              }

              export interface Cards {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested: boolean;
              }

              export interface FinancialAccounts {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested: boolean;
              }
            }

            export namespace OutboundTransfers {
              export interface BankAccounts {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested: boolean;
              }

              export interface FinancialAccounts {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested: boolean;
              }
            }

            export namespace ReceivedCredits {
              export interface BankAccounts {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested: boolean;
              }
            }

            export namespace ReceivedDebits {
              export interface BankAccounts {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested: boolean;
              }
            }
          }
        }

        export namespace Recipient {
          export interface Capabilities {
            /**
             * Capabilities that enable OutboundPayments to a bank account linked to this Account.
             */
            bank_accounts?: Capabilities.BankAccounts;

            /**
             * Capabilities that enable OutboundPayments to a card linked to this Account.
             */
            cards?: Capabilities.Cards;

            /**
             * Capabilities that enable OutboundPayments to a crypto wallet linked to this Account.
             */
            crypto_wallets?: Capabilities.CryptoWallets;

            /**
             * Capabilities that enable the recipient to manage their Stripe Balance (/v1/balance).
             */
            stripe_balance?: Capabilities.StripeBalance;
          }

          export namespace Capabilities {
            export interface BankAccounts {
              /**
               * Enables this Account to receive OutboundPayments to linked bank accounts over ACH rails.
               */
              ach?: BankAccounts.Ach;

              /**
               * Enables this Account to receive OutboundPayments to linked bank accounts over Fedwire or CHIPS.
               */
              fedwire?: BankAccounts.Fedwire;

              /**
               * Enables this Account to receive OutboundPayments to linked bank accounts over FPS rails.
               */
              fps?: BankAccounts.Fps;

              /**
               * Enables this Account to receive OutboundPayments to linked bank accounts over local networks.
               */
              local?: BankAccounts.Local;

              /**
               * Enables this Account to receive OutboundPayments to linked bank accounts over RTP rails.
               */
              rtp?: BankAccounts.Rtp;

              /**
               * Enables this Account to receive OutboundPayments to linked bank accounts over SEPA rails.
               */
              sepa?: BankAccounts.Sepa;

              /**
               * Enables this Account to receive OutboundPayments to linked bank accounts over SEPA instant (real time) rails.
               */
              sepa_instant?: BankAccounts.SepaInstant;

              /**
               * Enables this Account to receive OutboundPayments to linked bank accounts over SWIFT.
               */
              swift?: BankAccounts.Swift;
            }

            export interface Cards {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface CryptoWallets {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested: boolean;
            }

            export interface StripeBalance {
              /**
               * Enables this Account to receive /v1/transfers into their Stripe Balance (/v1/balance). Use this capability if the Account will not be the Merchant of Record, like with Separate Charges & Transfers, or Destination Charges without on_behalf_of set.
               */
              stripe_transfers?: StripeBalance.StripeTransfers;
            }

            export namespace BankAccounts {
              export interface Ach {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested: boolean;
              }

              export interface Fedwire {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested: boolean;
              }

              export interface Fps {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested: boolean;
              }

              export interface Local {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested: boolean;
              }

              export interface Rtp {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested: boolean;
              }

              export interface Sepa {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested: boolean;
              }

              export interface SepaInstant {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested: boolean;
              }

              export interface Swift {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested: boolean;
              }
            }

            export namespace StripeBalance {
              export interface StripeTransfers {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested: boolean;
              }
            }
          }
        }
      }

      export namespace Defaults {
        export type Locale =
          | 'ar-SA'
          | 'bg'
          | 'bg-BG'
          | 'cs'
          | 'cs-CZ'
          | 'da'
          | 'da-DK'
          | 'de'
          | 'de-DE'
          | 'el'
          | 'el-GR'
          | 'en'
          | 'en-AU'
          | 'en-CA'
          | 'en-GB'
          | 'en-IE'
          | 'en-IN'
          | 'en-NZ'
          | 'en-SG'
          | 'en-US'
          | 'es'
          | 'es-419'
          | 'es-ES'
          | 'et'
          | 'et-EE'
          | 'fi'
          | 'fil'
          | 'fil-PH'
          | 'fi-FI'
          | 'fr'
          | 'fr-CA'
          | 'fr-FR'
          | 'he-IL'
          | 'hr'
          | 'hr-HR'
          | 'hu'
          | 'hu-HU'
          | 'id'
          | 'id-ID'
          | 'it'
          | 'it-IT'
          | 'ja'
          | 'ja-JP'
          | 'ko'
          | 'ko-KR'
          | 'lt'
          | 'lt-LT'
          | 'lv'
          | 'lv-LV'
          | 'ms'
          | 'ms-MY'
          | 'mt'
          | 'mt-MT'
          | 'nb'
          | 'nb-NO'
          | 'nl'
          | 'nl-NL'
          | 'pl'
          | 'pl-PL'
          | 'pt'
          | 'pt-BR'
          | 'pt-PT'
          | 'ro'
          | 'ro-RO'
          | 'ru'
          | 'ru-RU'
          | 'sk'
          | 'sk-SK'
          | 'sl'
          | 'sl-SI'
          | 'sv'
          | 'sv-SE'
          | 'th'
          | 'th-TH'
          | 'tr'
          | 'tr-TR'
          | 'vi'
          | 'vi-VN'
          | 'zh'
          | 'zh-Hans'
          | 'zh-Hant-HK'
          | 'zh-Hant-TW'
          | 'zh-HK'
          | 'zh-TW'
          | OtherString;

        export interface Profile {
          /**
           * The business's publicly-available website.
           */
          business_url?: string;

          /**
           * The name which is used by the business.
           */
          doing_business_as?: string;

          /**
           * Internal-only description of the product sold or service provided by the business. It's used by Stripe for risk and underwriting purposes.
           */
          product_description?: string;
        }

        export interface Responsibilities {
          /**
           * Controls who pays Stripe fees for direct charges and other pricing-control-eligible Stripe products. For new integrations, setting `losses_collector=application` requires `fees_collector=application`; legacy Custom and Express accounts can also use `application_custom` or `application_express`. For destination charges and separate charges and transfers, Stripe bills the platform regardless of this setting. Learn more about [fee behavior on connected accounts](https://docs.stripe.com/connect/direct-charges-fee-payer-behavior), including application fees and pricing considerations.
           */
          fees_collector: Responsibilities.FeesCollector;

          /**
           * Controls who is responsible for payment-related negative balances on this account. The platform remains liable for negative balances on its own account. To use Stripe negative balance liability, your integration must meet [Managed Risk requirements](https://docs.stripe.com/connect/risk-management/managed-risk).
           */
          losses_collector: Responsibilities.LossesCollector;
        }

        export namespace Responsibilities {
          export type FeesCollector =
            | 'application'
            | 'application_custom'
            | 'application_express'
            | 'stripe';

          export type LossesCollector = 'application' | 'stripe';
        }
      }

      export namespace Identity {
        export interface Attestations {
          /**
           * This hash is used to attest that the directors information provided to Stripe is both current and correct.
           */
          directorship_declaration?: Attestations.DirectorshipDeclaration;

          /**
           * This hash is used to attest that the beneficial owner information provided to Stripe is both current and correct.
           */
          ownership_declaration?: Attestations.OwnershipDeclaration;

          /**
           * Attestation that all Persons with a specific Relationship value have been provided.
           */
          persons_provided?: Attestations.PersonsProvided;

          /**
           * This hash is used to attest that the representative is authorized to act as the representative of their legal entity.
           */
          representative_declaration?: Attestations.RepresentativeDeclaration;

          /**
           * Attestations of accepted terms of service agreements.
           */
          terms_of_service?: Attestations.TermsOfService;
        }

        export interface BusinessDetails {
          /**
           * Additional addresses associated with the business.
           */
          additional_addresses?: Array<BusinessDetails.AdditionalAddress>;

          /**
           * The business registration address of the business entity.
           */
          address?: BusinessDetails.Address;

          /**
           * The business gross annual revenue for its preceding fiscal year.
           */
          annual_revenue?: BusinessDetails.AnnualRevenue;

          /**
           * A document verifying the business.
           */
          documents?: BusinessDetails.Documents;

          /**
           * Estimated maximum number of workers currently engaged by the business (including employees, contractors, and vendors).
           */
          estimated_worker_count?: number;

          /**
           * The ID numbers of a business entity.
           */
          id_numbers?: Array<BusinessDetails.IdNumber>;

          /**
           * An estimate of the monthly revenue of the business.
           */
          monthly_estimated_revenue?: BusinessDetails.MonthlyEstimatedRevenue;

          /**
           * The phone number of the Business Entity.
           */
          phone?: string;

          /**
           * The business legal name.
           */
          registered_name?: string;

          /**
           * When the business was incorporated or registered.
           */
          registration_date?: BusinessDetails.RegistrationDate;

          /**
           * The business registration address of the business entity in non latin script.
           */
          script_addresses?: BusinessDetails.ScriptAddresses;

          /**
           * The business legal name in non latin script.
           */
          script_names?: BusinessDetails.ScriptNames;

          /**
           * The category identifying the legal structure of the business.
           */
          structure?: BusinessDetails.Structure;
        }

        export type EntityType =
          | 'company'
          | 'government_entity'
          | 'individual'
          | 'non_profit'
          | OtherString;

        export interface Individual {
          /**
           * Additional addresses associated with the individual.
           */
          additional_addresses?: Array<Individual.AdditionalAddress>;

          /**
           * Additional names (e.g. aliases) associated with the individual.
           */
          additional_names?: Array<Individual.AdditionalName>;

          /**
           * The individual's residential address.
           */
          address?: Individual.Address;

          /**
           * The individual's date of birth.
           */
          date_of_birth?: Individual.DateOfBirth;

          /**
           * Documents that may be submitted to satisfy various informational requests.
           */
          documents?: Individual.Documents;

          /**
           * The individual's email address. You can only set this field when the Account is configured as a `merchant` or `recipient`. Use `contact_email` as the primary contact email for this Account.
           */
          email?: string;

          /**
           * The individual's first name.
           */
          given_name?: string;

          /**
           * The identification numbers (e.g., SSN) associated with the individual.
           */
          id_numbers?: Array<Individual.IdNumber>;

          /**
           * The individual's gender (International regulations require either "male" or "female").
           */
          legal_gender?: Individual.LegalGender;

          /**
           * Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
           */
          metadata?: MetadataParam;

          /**
           * The countries where the individual is a national. Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
           */
          nationalities?: Array<string>;

          /**
           * The individual's phone number.
           */
          phone?: string;

          /**
           * The individual's political exposure.
           */
          political_exposure?: Individual.PoliticalExposure;

          /**
           * The relationship that this individual has with the account's identity.
           */
          relationship?: Individual.Relationship;

          /**
           * The script addresses (e.g., non-Latin characters) associated with the individual.
           */
          script_addresses?: Individual.ScriptAddresses;

          /**
           * The individuals primary name in non latin script.
           */
          script_names?: Individual.ScriptNames;

          /**
           * The individual's last name.
           */
          surname?: string;
        }

        export namespace Attestations {
          export interface DirectorshipDeclaration {
            /**
             * The time marking when the director attestation was made. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.
             */
            date?: string;

            /**
             * The IP address from which the director attestation was made.
             */
            ip?: string;

            /**
             * The user agent of the browser from which the director attestation was made.
             */
            user_agent?: string;
          }

          export interface OwnershipDeclaration {
            /**
             * The time marking when the beneficial owner attestation was made. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.
             */
            date?: string;

            /**
             * The IP address from which the beneficial owner attestation was made.
             */
            ip?: string;

            /**
             * The user agent of the browser from which the beneficial owner attestation was made.
             */
            user_agent?: string;
          }

          export interface PersonsProvided {
            /**
             * Whether the company's directors have been provided. Set this Boolean to true after creating all the company's directors with the [Persons API](https://docs.stripe.com/api/v2/core/persons/create).
             */
            directors?: boolean;

            /**
             * Whether the company's executives have been provided. Set this Boolean to true after creating all the company's executives with the [Persons API](https://docs.stripe.com/api/v2/core/persons/create).
             */
            executives?: boolean;

            /**
             * Whether the company's owners have been provided. Set this Boolean to true after creating all the company's owners with the [Persons API](https://docs.stripe.com/api/v2/core/persons/create).
             */
            owners?: boolean;

            /**
             * Reason for why the company is exempt from providing ownership information.
             */
            ownership_exemption_reason?: PersonsProvided.OwnershipExemptionReason;
          }

          export interface RepresentativeDeclaration {
            /**
             * The time marking when the representative attestation was made. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.
             */
            date?: string;

            /**
             * The IP address from which the representative attestation was made.
             */
            ip?: string;

            /**
             * The user agent of the browser from which the representative attestation was made.
             */
            user_agent?: string;
          }

          export interface TermsOfService {
            /**
             * Details on the Account's acceptance of the Stripe Services Agreement.
             */
            account?: TermsOfService.Account;

            /**
             * Details on the Account's acceptance of Treasury-specific terms of service.
             */
            money_manager?: TermsOfService.MoneyManager;
          }

          export namespace PersonsProvided {
            export type OwnershipExemptionReason =
              | 'qualified_entity_exceeds_ownership_threshold'
              | 'qualifies_as_financial_institution';
          }

          export namespace TermsOfService {
            export interface Account {
              /**
               * The time when the Account's representative accepted the terms of service. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.
               */
              date: string;

              /**
               * The IP address from which the Account's representative accepted the terms of service.
               */
              ip: string;

              /**
               * The user agent of the browser from which the Account's representative accepted the terms of service.
               */
              user_agent?: string;
            }

            export interface MoneyManager {
              /**
               * The time when the Account's representative accepted the terms of service. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.
               */
              date: string;

              /**
               * The IP address from which the Account's representative accepted the terms of service.
               */
              ip: string;

              /**
               * The user agent of the browser from which the Account's representative accepted the terms of service.
               */
              user_agent?: string;
            }
          }
        }

        export namespace BusinessDetails {
          export interface AdditionalAddress {
            /**
             * City, district, suburb, town, or village.
             */
            city?: string;

            /**
             * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
             */
            country?: string;

            /**
             * Address line 1 (e.g., street, PO Box, or company name).
             */
            line1?: string;

            /**
             * Address line 2 (e.g., apartment, suite, unit, or building).
             */
            line2?: string;

            /**
             * ZIP or postal code.
             */
            postal_code?: string;

            /**
             * Purpose of additional address.
             */
            purpose: AdditionalAddress.Purpose;

            /**
             * State, county, province, or region.
             */
            state?: string;

            /**
             * Town or district.
             */
            town?: string;
          }

          export interface Address {
            /**
             * City, district, suburb, town, or village.
             */
            city?: string;

            /**
             * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
             */
            country?: string;

            /**
             * Address line 1 (e.g., street, PO Box, or company name).
             */
            line1?: string;

            /**
             * Address line 2 (e.g., apartment, suite, unit, or building).
             */
            line2?: string;

            /**
             * ZIP or postal code.
             */
            postal_code?: string;

            /**
             * State, county, province, or region.
             */
            state?: string;

            /**
             * Town or district.
             */
            town?: string;
          }

          export interface AnnualRevenue {
            /**
             * A non-negative integer representing the amount in the smallest currency unit.
             */
            amount?: V2Amount;

            /**
             * The close-out date of the preceding fiscal year in ISO 8601 format. E.g. 2023-12-31 for the 31st of December, 2023.
             */
            fiscal_year_end?: string;
          }

          export interface Documents {
            /**
             * One or more documents that support the bank account ownership verification requirement. Must be a document associated with the account's primary active bank account that displays the last 4 digits of the account number, either a statement or a check.
             */
            bank_account_ownership_verification?: Documents.BankAccountOwnershipVerification;

            /**
             * One or more documents that demonstrate proof of a company's license to operate.
             */
            company_license?: Documents.CompanyLicense;

            /**
             * One or more documents showing the company's Memorandum of Association.
             */
            company_memorandum_of_association?: Documents.CompanyMemorandumOfAssociation;

            /**
             * Certain countries only: One or more documents showing the ministerial decree legalizing the company's establishment.
             */
            company_ministerial_decree?: Documents.CompanyMinisterialDecree;

            /**
             * One or more documents that demonstrate proof of a company's registration with the appropriate local authorities.
             */
            company_registration_verification?: Documents.CompanyRegistrationVerification;

            /**
             * One or more documents that demonstrate proof of a company's tax ID.
             */
            company_tax_id_verification?: Documents.CompanyTaxIdVerification;

            /**
             * A document verifying the business.
             */
            primary_verification?: Documents.PrimaryVerification;

            /**
             * One or more documents that demonstrate proof of address.
             */
            proof_of_address?: Documents.ProofOfAddress;

            /**
             * One or more documents that demonstrate proof of business presence.
             */
            proof_of_business_presence?: Documents.ProofOfBusinessPresence;

            /**
             * One or more documents showing the company's proof of registration with the national business registry.
             */
            proof_of_registration?: Documents.ProofOfRegistration;

            /**
             * One or more documents that demonstrate proof of ultimate beneficial ownership.
             */
            proof_of_ultimate_beneficial_ownership?: Documents.ProofOfUltimateBeneficialOwnership;
          }

          export interface IdNumber {
            /**
             * The registrar of the ID number (Only valid for DE ID number types).
             */
            registrar?: string;

            /**
             * Open Enum. The ID number type of a business entity.
             */
            type: IdNumber.Type;

            /**
             * The value of the ID number.
             */
            value: string;
          }

          export interface MonthlyEstimatedRevenue {
            /**
             * A non-negative integer representing the amount in the smallest currency unit.
             */
            amount?: V2Amount;
          }

          export interface RegistrationDate {
            /**
             * The day of registration, between 1 and 31.
             */
            day: number;

            /**
             * The month of registration, between 1 and 12.
             */
            month: number;

            /**
             * The four-digit year of registration.
             */
            year: number;
          }

          export interface ScriptAddresses {
            /**
             * Kana Address.
             */
            kana?: ScriptAddresses.Kana;

            /**
             * Kanji Address.
             */
            kanji?: ScriptAddresses.Kanji;
          }

          export interface ScriptNames {
            /**
             * Chinese name. The registered name can't exceed 32 characters.
             */
            chinese?: ScriptNames.Chinese;

            /**
             * Kana name.
             */
            kana?: ScriptNames.Kana;

            /**
             * Kanji name.
             */
            kanji?: ScriptNames.Kanji;
          }

          export type Structure =
            | 'cooperative'
            | 'free_zone_establishment'
            | 'free_zone_llc'
            | 'governmental_unit'
            | 'government_instrumentality'
            | 'incorporated_association'
            | 'incorporated_non_profit'
            | 'incorporated_partnership'
            | 'limited_liability_partnership'
            | 'llc'
            | 'multi_member_llc'
            | 'private_company'
            | 'private_corporation'
            | 'private_partnership'
            | 'public_company'
            | 'public_corporation'
            | 'public_listed_corporation'
            | 'public_partnership'
            | 'registered_charity'
            | 'single_member_llc'
            | 'sole_establishment'
            | 'sole_proprietorship'
            | 'tax_exempt_government_instrumentality'
            | 'trust'
            | 'unincorporated_association'
            | 'unincorporated_non_profit'
            | 'unincorporated_partnership'
            | OtherString;

          export namespace AdditionalAddress {
            export type Purpose =
              | 'administrative'
              | 'physical'
              | 'principal_place_of_business';
          }

          export namespace Documents {
            export interface BankAccountOwnershipVerification {
              /**
               * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
               */
              files: Array<string>;

              /**
               * The format of the document. Currently supports `files` only.
               */
              type: BankAccountOwnershipVerification.Type;
            }

            export interface CompanyLicense {
              /**
               * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
               */
              files: Array<string>;

              /**
               * The format of the document. Currently supports `files` only.
               */
              type: CompanyLicense.Type;
            }

            export interface CompanyMemorandumOfAssociation {
              /**
               * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
               */
              files: Array<string>;

              /**
               * The format of the document. Currently supports `files` only.
               */
              type: CompanyMemorandumOfAssociation.Type;
            }

            export interface CompanyMinisterialDecree {
              /**
               * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
               */
              files: Array<string>;

              /**
               * The format of the document. Currently supports `files` only.
               */
              type: CompanyMinisterialDecree.Type;
            }

            export interface CompanyRegistrationVerification {
              /**
               * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
               */
              files: Array<string>;

              /**
               * The format of the document. Currently supports `files` only.
               */
              type: CompanyRegistrationVerification.Type;
            }

            export interface CompanyTaxIdVerification {
              /**
               * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
               */
              files: Array<string>;

              /**
               * The format of the document. Currently supports `files` only.
               */
              type: CompanyTaxIdVerification.Type;
            }

            export interface PrimaryVerification {
              /**
               * The [file upload](https://docs.stripe.com/api/files/create) tokens referring to each side of the document.
               */
              front_back: PrimaryVerification.FrontBack;

              /**
               * The format of the verification document. Currently supports `front_back` only.
               */
              type: PrimaryVerification.Type;
            }

            export interface ProofOfAddress {
              /**
               * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
               */
              files: Array<string>;

              /**
               * The format of the document. Currently supports `files` only.
               */
              type: ProofOfAddress.Type;
            }

            export interface ProofOfBusinessPresence {
              /**
               * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
               */
              files: Array<string>;

              /**
               * The format of the document. Currently supports `files` only.
               */
              type: ProofOfBusinessPresence.Type;
            }

            export interface ProofOfRegistration {
              /**
               * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
               */
              files: Array<string>;

              /**
               * Person that is signing the document.
               */
              signer?: ProofOfRegistration.Signer;

              /**
               * The format of the document. Currently supports `files` only.
               */
              type: ProofOfRegistration.Type;
            }

            export interface ProofOfUltimateBeneficialOwnership {
              /**
               * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
               */
              files: Array<string>;

              /**
               * Person that is signing the document.
               */
              signer?: ProofOfUltimateBeneficialOwnership.Signer;

              /**
               * The format of the document. Currently supports `files` only.
               */
              type: ProofOfUltimateBeneficialOwnership.Type;
            }

            export namespace BankAccountOwnershipVerification {
              export type Type = 'files' | OtherString;
            }

            export namespace CompanyLicense {
              export type Type = 'files' | OtherString;
            }

            export namespace CompanyMemorandumOfAssociation {
              export type Type = 'files' | OtherString;
            }

            export namespace CompanyMinisterialDecree {
              export type Type = 'files' | OtherString;
            }

            export namespace CompanyRegistrationVerification {
              export type Type = 'files' | OtherString;
            }

            export namespace CompanyTaxIdVerification {
              export type Type = 'files' | OtherString;
            }

            export namespace PrimaryVerification {
              export interface FrontBack {
                /**
                 * A [file upload](https://docs.stripe.com/api/files/create) token representing the back of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.
                 */
                back?: string;

                /**
                 * A [file upload](https://docs.stripe.com/api/files/create) token representing the front of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.
                 */
                front: string;
              }

              export type Type = 'front_back' | OtherString;
            }

            export namespace ProofOfAddress {
              export type Type = 'files' | OtherString;
            }

            export namespace ProofOfBusinessPresence {
              export type Type = 'files' | OtherString;
            }

            export namespace ProofOfRegistration {
              export interface Signer {
                /**
                 * Person signing the document.
                 */
                person: string;
              }

              export type Type = 'files' | OtherString;
            }

            export namespace ProofOfUltimateBeneficialOwnership {
              export interface Signer {
                /**
                 * Person signing the document.
                 */
                person: string;
              }

              export type Type = 'files' | OtherString;
            }
          }

          export namespace IdNumber {
            export type Type =
              | 'ae_crn'
              | 'ae_vat'
              | 'ag_tin'
              | 'ao_nif'
              | 'ar_cuit'
              | 'at_fn'
              | 'at_stn'
              | 'at_vat'
              | 'au_abn'
              | 'au_acn'
              | 'au_in'
              | 'au_wpn'
              | 'az_tin'
              | 'ba_pib'
              | 'bd_etin'
              | 'be_cbe'
              | 'be_vat'
              | 'bg_uic'
              | 'bg_vat'
              | 'bj_ifu'
              | 'br_cnpj'
              | 'ca_cn'
              | 'ca_crarr'
              | 'ca_gst_hst'
              | 'ca_neq'
              | 'ca_qst'
              | 'ca_rid'
              | 'ch_chid'
              | 'ch_uid'
              | 'cl_rut'
              | 'cn_uscc'
              | 'cr_cpj'
              | 'cr_nite'
              | 'cy_he'
              | 'cy_tic'
              | 'cy_vat'
              | 'cz_dic'
              | 'cz_ico'
              | 'cz_vat'
              | 'de_hrn'
              | 'de_stn'
              | 'de_vat'
              | 'dk_cvr'
              | 'dk_vat'
              | 'do_rcn'
              | 'dz_nif'
              | 'ee_rk'
              | 'ee_vat'
              | 'es_cif'
              | 'es_vat'
              | 'et_tin'
              | 'fi_vat'
              | 'fi_yt'
              | 'fr_rna'
              | 'fr_siren'
              | 'fr_vat'
              | 'gb_crn'
              | 'gb_vat'
              | 'ge_tin'
              | 'gi_crn'
              | 'gi_vat'
              | 'gr_afm'
              | 'gr_gemi'
              | 'gr_vat'
              | 'gt_nit'
              | 'hk_br'
              | 'hk_cr'
              | 'hr_mbs'
              | 'hr_oib'
              | 'hr_vat'
              | 'hu_cjs'
              | 'hu_tin'
              | 'hu_vat'
              | 'id_npwp'
              | 'ie_crn'
              | 'ie_trn'
              | 'ie_vat'
              | 'il_tin'
              | 'il_vat'
              | 'in_gst'
              | 'in_pan'
              | 'is_kt'
              | 'it_rea'
              | 'it_vat'
              | 'jp_cn'
              | 'kh_tin'
              | 'kr_brn'
              | 'kz_bin'
              | 'la_tin'
              | 'lc_tin'
              | 'li_uid'
              | 'li_vat'
              | 'lt_ccrn'
              | 'lt_vat'
              | 'lu_nif'
              | 'lu_rcs'
              | 'lu_vat'
              | 'lv_urn'
              | 'lv_vat'
              | 'md_cf'
              | 'mg_nif'
              | 'mk_edb'
              | 'mt_crn'
              | 'mt_tin'
              | 'mt_vat'
              | 'mu_vat'
              | 'mx_rfc'
              | 'my_brn'
              | 'my_coid'
              | 'my_itn'
              | 'my_sst'
              | 'mz_nuit'
              | 'ne_tin'
              | 'nl_kvk'
              | 'nl_rsin'
              | 'nl_vat'
              | 'no_orgnr'
              | 'nz_bn'
              | 'nz_ird'
              | 'om_tin'
              | 'pe_ruc'
              | 'pk_ntn'
              | 'pl_nip'
              | 'pl_regon'
              | 'pl_vat'
              | 'pt_vat'
              | 'qa_tin'
              | 'ro_cui'
              | 'ro_orc'
              | 'ro_vat'
              | 'rw_tin'
              | 'sa_crn'
              | 'sa_tin'
              | 'se_orgnr'
              | 'se_vat'
              | 'sg_uen'
              | 'si_msp'
              | 'si_tin'
              | 'si_vat'
              | 'sk_dic'
              | 'sk_ico'
              | 'sk_vat'
              | 'sm_coe'
              | 'th_crn'
              | 'th_prn'
              | 'th_tin'
              | 'tr_tin'
              | 'tt_bir'
              | 'tt_vat'
              | 'us_ein'
              | 'vn_tin'
              | OtherString;
          }

          export namespace ScriptAddresses {
            export interface Kana {
              /**
               * City, district, suburb, town, or village.
               */
              city?: string;

              /**
               * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
               */
              country?: string;

              /**
               * Address line 1 (e.g., street, PO Box, or company name).
               */
              line1?: string;

              /**
               * Address line 2 (e.g., apartment, suite, unit, or building).
               */
              line2?: string;

              /**
               * ZIP or postal code.
               */
              postal_code?: string;

              /**
               * State, county, province, or region.
               */
              state?: string;

              /**
               * Town or district.
               */
              town?: string;
            }

            export interface Kanji {
              /**
               * City, district, suburb, town, or village.
               */
              city?: string;

              /**
               * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
               */
              country?: string;

              /**
               * Address line 1 (e.g., street, PO Box, or company name).
               */
              line1?: string;

              /**
               * Address line 2 (e.g., apartment, suite, unit, or building).
               */
              line2?: string;

              /**
               * ZIP or postal code.
               */
              postal_code?: string;

              /**
               * State, county, province, or region.
               */
              state?: string;

              /**
               * Town or district.
               */
              town?: string;
            }
          }

          export namespace ScriptNames {
            export interface Chinese {
              /**
               * Registered name of the business.
               */
              registered_name?: string;
            }

            export interface Kana {
              /**
               * Registered name of the business.
               */
              registered_name?: string;
            }

            export interface Kanji {
              /**
               * Registered name of the business.
               */
              registered_name?: string;
            }
          }
        }

        export namespace Individual {
          export interface AdditionalAddress {
            /**
             * City, district, suburb, town, or village.
             */
            city?: string;

            /**
             * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
             */
            country?: string;

            /**
             * Address line 1 (e.g., street, PO Box, or company name).
             */
            line1?: string;

            /**
             * Address line 2 (e.g., apartment, suite, unit, or building).
             */
            line2?: string;

            /**
             * ZIP or postal code.
             */
            postal_code?: string;

            /**
             * Purpose of additional address.
             */
            purpose: 'registered';

            /**
             * State, county, province, or region.
             */
            state?: string;

            /**
             * Town or district.
             */
            town?: string;
          }

          export interface AdditionalName {
            /**
             * The person's full name.
             */
            full_name?: string;

            /**
             * The person's first or given name.
             */
            given_name?: string;

            /**
             * The purpose or type of the additional name.
             */
            purpose: AdditionalName.Purpose;

            /**
             * The person's last or family name.
             */
            surname?: string;
          }

          export interface Address {
            /**
             * City, district, suburb, town, or village.
             */
            city?: string;

            /**
             * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
             */
            country?: string;

            /**
             * Address line 1 (e.g., street, PO Box, or company name).
             */
            line1?: string;

            /**
             * Address line 2 (e.g., apartment, suite, unit, or building).
             */
            line2?: string;

            /**
             * ZIP or postal code.
             */
            postal_code?: string;

            /**
             * State, county, province, or region.
             */
            state?: string;

            /**
             * Town or district.
             */
            town?: string;
          }

          export interface DateOfBirth {
            /**
             * The day of birth.
             */
            day: number;

            /**
             * The month of birth.
             */
            month: number;

            /**
             * The year of birth.
             */
            year: number;
          }

          export interface Documents {
            /**
             * One or more documents that demonstrate proof that this person is authorized to represent the company.
             */
            company_authorization?: Documents.CompanyAuthorization;

            /**
             * One or more documents showing the person's passport page with photo and personal data.
             */
            passport?: Documents.Passport;

            /**
             * An identifying document showing the person's name, either a passport or local ID card.
             */
            primary_verification?: Documents.PrimaryVerification;

            /**
             * A document showing address, either a passport, local ID card, or utility bill from a well-known utility company.
             */
            secondary_verification?: Documents.SecondaryVerification;

            /**
             * One or more documents showing the person's visa required for living in the country where they are residing.
             */
            visa?: Documents.Visa;
          }

          export interface IdNumber {
            /**
             * The ID number type of an individual.
             */
            type: IdNumber.Type;

            /**
             * The value of the ID number.
             */
            value: string;
          }

          export type LegalGender = 'female' | 'male' | OtherString;

          export type PoliticalExposure = 'existing' | 'none' | OtherString;

          export interface Relationship {
            /**
             * Whether the person is a director of the account's identity. Directors are typically members of the governing board of the company, or responsible for ensuring the company meets its regulatory obligations.
             */
            director?: boolean;

            /**
             * Whether the person has significant responsibility to control, manage, or direct the organization.
             */
            executive?: boolean;

            /**
             * Whether the person is an owner of the account's identity.
             */
            owner?: boolean;

            /**
             * The percent owned by the person of the account's legal entity.
             */
            percent_ownership?: Decimal;

            /**
             * The person's title (e.g., CEO, Support Engineer).
             */
            title?: string;
          }

          export interface ScriptAddresses {
            /**
             * Kana Address.
             */
            kana?: ScriptAddresses.Kana;

            /**
             * Kanji Address.
             */
            kanji?: ScriptAddresses.Kanji;
          }

          export interface ScriptNames {
            /**
             * Persons name in Chinese script. The surname and given name combined can't exceed 32 characters.
             */
            chinese?: ScriptNames.Chinese;

            /**
             * Persons name in kana script.
             */
            kana?: ScriptNames.Kana;

            /**
             * Persons name in kanji script.
             */
            kanji?: ScriptNames.Kanji;
          }

          export namespace AdditionalName {
            export type Purpose = 'alias' | 'maiden';
          }

          export namespace Documents {
            export interface CompanyAuthorization {
              /**
               * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
               */
              files: Array<string>;

              /**
               * The format of the document. Currently supports `files` only.
               */
              type: CompanyAuthorization.Type;
            }

            export interface Passport {
              /**
               * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
               */
              files: Array<string>;

              /**
               * The format of the document. Currently supports `files` only.
               */
              type: Passport.Type;
            }

            export interface PrimaryVerification {
              /**
               * The [file upload](https://docs.stripe.com/api/files/create) tokens referring to each side of the document.
               */
              front_back: PrimaryVerification.FrontBack;

              /**
               * The format of the verification document. Currently supports `front_back` only.
               */
              type: PrimaryVerification.Type;
            }

            export interface SecondaryVerification {
              /**
               * The [file upload](https://docs.stripe.com/api/files/create) tokens referring to each side of the document.
               */
              front_back: SecondaryVerification.FrontBack;

              /**
               * The format of the verification document. Currently supports `front_back` only.
               */
              type: SecondaryVerification.Type;
            }

            export interface Visa {
              /**
               * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
               */
              files: Array<string>;

              /**
               * The format of the document. Currently supports `files` only.
               */
              type: Visa.Type;
            }

            export namespace CompanyAuthorization {
              export type Type = 'files' | OtherString;
            }

            export namespace Passport {
              export type Type = 'files' | OtherString;
            }

            export namespace PrimaryVerification {
              export interface FrontBack {
                /**
                 * A [file upload](https://docs.stripe.com/api/files/create) token representing the back of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.
                 */
                back?: string;

                /**
                 * A [file upload](https://docs.stripe.com/api/files/create) token representing the front of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.
                 */
                front: string;
              }

              export type Type = 'front_back' | OtherString;
            }

            export namespace SecondaryVerification {
              export interface FrontBack {
                /**
                 * A [file upload](https://docs.stripe.com/api/files/create) token representing the back of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.
                 */
                back?: string;

                /**
                 * A [file upload](https://docs.stripe.com/api/files/create) token representing the front of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.
                 */
                front: string;
              }

              export type Type = 'front_back' | OtherString;
            }

            export namespace Visa {
              export type Type = 'files' | OtherString;
            }
          }

          export namespace IdNumber {
            export type Type =
              | 'ae_eid'
              | 'ae_pp'
              | 'al_pp'
              | 'am_pp'
              | 'ao_nif'
              | 'ar_cuil'
              | 'ar_dni'
              | 'ar_pp'
              | 'at_pp'
              | 'at_stn'
              | 'au_pp'
              | 'az_pin'
              | 'az_pp'
              | 'az_tin'
              | 'bd_brc'
              | 'bd_etin'
              | 'bd_nid'
              | 'bd_pp'
              | 'be_nrn'
              | 'be_pp'
              | 'bg_pp'
              | 'bg_ucn'
              | 'bh_pp'
              | 'bj_pp'
              | 'bn_nric'
              | 'bo_pp'
              | 'br_cpf'
              | 'br_pp'
              | 'br_rg'
              | 'bs_pp'
              | 'bs_tin'
              | 'by_pp'
              | 'ca_pp'
              | 'ca_sin'
              | 'ch_oasi'
              | 'ch_pp'
              | 'ci_pp'
              | 'cl_pp'
              | 'cl_rut'
              | 'cm_pp'
              | 'cn_pp'
              | 'cn_ric'
              | 'cn_tp'
              | 'co_nuip'
              | 'co_pp'
              | 'cr_ci'
              | 'cr_cpf'
              | 'cr_dimex'
              | 'cr_nite'
              | 'cr_pp'
              | 'cy_pp'
              | 'cy_tic'
              | 'cz_dic'
              | 'cz_pp'
              | 'cz_rc'
              | 'de_pp'
              | 'de_stn'
              | 'dk_cpr'
              | 'dk_pp'
              | 'do_cie'
              | 'do_pp'
              | 'do_rcn'
              | 'dz_pp'
              | 'ec_ci'
              | 'ec_pp'
              | 'ee_ik'
              | 'ee_pp'
              | 'eg_pp'
              | 'es_nif'
              | 'es_pp'
              | 'et_tin'
              | 'fi_hetu'
              | 'fi_pp'
              | 'fr_nir'
              | 'fr_pp'
              | 'fr_spi'
              | 'ga_nif'
              | 'gb_nino'
              | 'gb_pp'
              | 'ge_pp'
              | 'gh_pp'
              | 'gr_afm'
              | 'gr_pp'
              | 'gt_cui'
              | 'gt_nit'
              | 'gt_pp'
              | 'hk_id'
              | 'hk_pp'
              | 'hn_dni'
              | 'hn_pp'
              | 'hr_oib'
              | 'hr_pp'
              | 'ht_pp'
              | 'hu_ad'
              | 'hu_pp'
              | 'id_nik'
              | 'id_pp'
              | 'ie_pp'
              | 'ie_ppsn'
              | 'il_pp'
              | 'in_pan'
              | 'in_pp'
              | 'iq_pp'
              | 'is_kt'
              | 'is_pp'
              | 'it_cf'
              | 'it_pp'
              | 'je_pp'
              | 'jm_pp'
              | 'jo_pp'
              | 'jp_inc'
              | 'jp_pp'
              | 'ke_pin'
              | 'ke_pp'
              | 'kr_pp'
              | 'kw_pp'
              | 'kz_iin'
              | 'kz_pp'
              | 'lb_pp'
              | 'li_peid'
              | 'li_pp'
              | 'lk_pp'
              | 'lt_ak'
              | 'lt_pp'
              | 'lu_nif'
              | 'lu_pp'
              | 'lv_pk'
              | 'lv_pp'
              | 'ma_pp'
              | 'md_cf'
              | 'md_pp'
              | 'mg_nif'
              | 'mk_pin'
              | 'mk_pp'
              | 'mm_pp'
              | 'mn_pp'
              | 'mt_pp'
              | 'mu_pp'
              | 'mx_curp'
              | 'mx_pp'
              | 'mx_rfc'
              | 'my_nric'
              | 'my_pp'
              | 'mz_nuit'
              | 'ng_nin'
              | 'ng_pp'
              | 'nl_bsn'
              | 'nl_pp'
              | 'no_nin'
              | 'no_pp'
              | 'np_pp'
              | 'nz_ird'
              | 'nz_pp'
              | 'pa_pp'
              | 'pe_dni'
              | 'pe_pp'
              | 'ph_pp'
              | 'pk_cnic'
              | 'pk_pp'
              | 'pk_snic'
              | 'pl_pesel'
              | 'pl_pp'
              | 'pr_pp'
              | 'ps_pp'
              | 'pt_nif'
              | 'pt_pp'
              | 'py_ci'
              | 'py_pp'
              | 'ro_cnp'
              | 'ro_pp'
              | 'rs_jmbg'
              | 'rs_pp'
              | 'ru_pp'
              | 'rw_tin'
              | 'sa_pp'
              | 'sa_ptin'
              | 'sa_tin'
              | 'se_pin'
              | 'se_pp'
              | 'sg_fin'
              | 'sg_nric'
              | 'sg_pp'
              | 'si_pp'
              | 'si_ptin'
              | 'sk_dic'
              | 'sk_pp'
              | 'sv_pp'
              | 'th_lc'
              | 'th_pin'
              | 'th_pp'
              | 'tn_pp'
              | 'tr_pp'
              | 'tr_tin'
              | 'tt_bir'
              | 'tw_pp'
              | 'ua_pp'
              | 'ug_pp'
              | 'us_itin'
              | 'us_itin_last_4'
              | 'us_pp'
              | 'us_ssn'
              | 'us_ssn_last_4'
              | 'uy_dni'
              | 'uy_pp'
              | 'uz_pp'
              | 'uz_tin'
              | 've_pp'
              | 'vn_pp'
              | 'za_id'
              | 'za_pp'
              | OtherString;
          }

          export namespace ScriptAddresses {
            export interface Kana {
              /**
               * City, district, suburb, town, or village.
               */
              city?: string;

              /**
               * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
               */
              country?: string;

              /**
               * Address line 1 (e.g., street, PO Box, or company name).
               */
              line1?: string;

              /**
               * Address line 2 (e.g., apartment, suite, unit, or building).
               */
              line2?: string;

              /**
               * ZIP or postal code.
               */
              postal_code?: string;

              /**
               * State, county, province, or region.
               */
              state?: string;

              /**
               * Town or district.
               */
              town?: string;
            }

            export interface Kanji {
              /**
               * City, district, suburb, town, or village.
               */
              city?: string;

              /**
               * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
               */
              country?: string;

              /**
               * Address line 1 (e.g., street, PO Box, or company name).
               */
              line1?: string;

              /**
               * Address line 2 (e.g., apartment, suite, unit, or building).
               */
              line2?: string;

              /**
               * ZIP or postal code.
               */
              postal_code?: string;

              /**
               * State, county, province, or region.
               */
              state?: string;

              /**
               * Town or district.
               */
              town?: string;
            }
          }

          export namespace ScriptNames {
            export interface Chinese {
              /**
               * The person's first or given name.
               */
              given_name?: string;

              /**
               * The person's last or family name.
               */
              surname?: string;
            }

            export interface Kana {
              /**
               * The person's first or given name.
               */
              given_name?: string;

              /**
               * The person's last or family name.
               */
              surname?: string;
            }

            export interface Kanji {
              /**
               * The person's first or given name.
               */
              given_name?: string;

              /**
               * The person's last or family name.
               */
              surname?: string;
            }
          }
        }
      }
    }
  }
}
export namespace V2 {
  export namespace Core {
    export interface AccountRetrieveParams {
      /**
       * Additional fields to include in the response.
       */
      include?: Array<AccountRetrieveParams.Include>;
    }

    export namespace AccountRetrieveParams {
      export type Include =
        | 'configuration.customer'
        | 'configuration.merchant'
        | 'configuration.recipient'
        | 'configuration.money_manager'
        | 'defaults'
        | 'future_requirements'
        | 'identity'
        | 'requirements';
    }
  }
}
export namespace V2 {
  export namespace Core {
    export interface AccountUpdateParams {
      /**
       * The account token generated by the account token API.
       */
      account_token?: string;

      /**
       * An Account Configuration which allows the Account to take on a key persona across Stripe products.
       */
      configuration?: AccountUpdateParams.Configuration;

      /**
       * The primary contact email address for the Account.
       */
      contact_email?: string;

      /**
       * The default contact phone for the Account.
       */
      contact_phone?: string;

      /**
       * Specifies the account's Stripe-hosted Dashboard access. Available values depend on the configurations enabled for the account. Learn more about [configuring Dashboard access](https://docs.stripe.com/connect/accounts-v2/connected-account-configuration#set-dashboard-access).
       */
      dashboard?: AccountUpdateParams.Dashboard;

      /**
       * Default values to be used on Account Configurations.
       */
      defaults?: AccountUpdateParams.Defaults;

      /**
       * A descriptive name for the Account. This name will be surfaced in the Stripe Dashboard and on any invoices sent to the Account.
       */
      display_name?: string;

      /**
       * Information about the company, individual, and business represented by the Account.
       */
      identity?: AccountUpdateParams.Identity;

      /**
       * Additional fields to include in the response.
       */
      include?: Array<AccountUpdateParams.Include>;

      /**
       * Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
       */
      metadata?: MetadataParam;
    }

    export namespace AccountUpdateParams {
      export interface Configuration {
        /**
         * The Customer Configuration allows the Account to be charged.
         */
        customer?: Configuration.Customer;

        /**
         * Enables the Account to act as a connected account and collect payments facilitated by a Connect platform. You must onboard your platform to Connect before you can add this configuration to your connected accounts. Utilize this configuration when the Account will be the Merchant of Record, like with Direct charges or Destination Charges with on_behalf_of set.
         */
        merchant?: Configuration.Merchant;

        /**
         * The Money Manager Configuration allows the Account to store and move funds using FinancialAccounts.
         */
        money_manager?: Configuration.MoneyManager;

        /**
         * The Recipient Configuration allows the Account to receive funds from you.
         */
        recipient?: Configuration.Recipient;
      }

      export type Dashboard = 'express' | 'full' | 'none';

      export interface Defaults {
        /**
         * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Must be a [supported currency](https://stripe.com/docs/currencies).
         */
        currency?: string;

        /**
         * The Account's preferred locales (languages), ordered by preference.
         */
        locales?: Array<Defaults.Locale>;

        /**
         * Default payout methods per currency. Keys are three-letter [ISO currency codes](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Values are v2 Payout Method IDs.
         */
        payout_methods?: {
          [key: string]: string;
        };

        /**
         * Account profile information.
         */
        profile?: Defaults.Profile;

        /**
         * Default responsibilities held by either Stripe or the platform.
         */
        responsibilities?: Defaults.Responsibilities;

        /**
         * The Account's local timezone. A list of possible time zone values is maintained at the [IANA Time Zone Database](https://www.iana.org/time-zones).
         */
        timezone?: string;
      }

      export interface Identity {
        /**
         * Attestations from the identity's key people, e.g. owners, executives, directors, representatives.
         */
        attestations?: Identity.Attestations;

        /**
         * Information about the company or business.
         */
        business_details?: Identity.BusinessDetails;

        /**
         * The country in which the account holder resides, or in which the business is legally established. This should be an [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code.
         */
        country?: string;

        /**
         * The entity type represented by the Account. Ensure this field is accurate before adding configurations that rely on identity information, as it determines which identity fields apply and how the Account is validated.
         */
        entity_type?: Identity.EntityType;

        /**
         * Information about the individual represented by the Account. This property is `null` unless `entity_type` is set to `individual`.
         */
        individual?: Identity.Individual;
      }

      export type Include =
        | 'configuration.customer'
        | 'configuration.merchant'
        | 'configuration.recipient'
        | 'configuration.money_manager'
        | 'defaults'
        | 'future_requirements'
        | 'identity'
        | 'requirements';

      export namespace Configuration {
        export interface Customer {
          /**
           * Represents the state of the configuration, and can be updated to deactivate or re-apply a configuration.
           */
          applied?: boolean;

          /**
           * Automatic indirect tax settings to be used when automatic tax calculation is enabled on the customer's invoices, subscriptions, checkout sessions, or payment links. Surfaces if automatic tax calculation is possible given the current customer location information.
           */
          automatic_indirect_tax?: Customer.AutomaticIndirectTax;

          /**
           * Billing settings - default settings used for this customer in Billing flows such as Invoices and Subscriptions.
           */
          billing?: Customer.Billing;

          /**
           * Capabilities that have been requested on the Customer Configuration.
           */
          capabilities?: Customer.Capabilities;

          /**
           * The customer's shipping information. Appears on invoices emailed to this customer.
           */
          shipping?: Customer.Shipping;

          /**
           * ID of the test clock to attach to the customer. Can only be set on testmode Accounts, and when the Customer Configuration is first set on an Account.
           */
          test_clock?: string;
        }

        export interface Merchant {
          /**
           * Represents the state of the configuration, and can be updated to deactivate or re-apply a configuration.
           */
          applied?: boolean;

          /**
           * Settings for Bacs Direct Debit payments.
           */
          bacs_debit_payments?: Merchant.BacsDebitPayments;

          /**
           * Settings used to apply the merchant's branding to email receipts, invoices, Checkout, and other products.
           */
          branding?: Merchant.Branding;

          /**
           * Capabilities to request on the Merchant Configuration.
           */
          capabilities?: Merchant.Capabilities;

          /**
           * Card payments settings.
           */
          card_payments?: Merchant.CardPayments;

          /**
           * Settings specific to Konbini payments on the account.
           */
          konbini_payments?: Merchant.KonbiniPayments;

          /**
           * The Merchant Category Code (MCC) for the merchant. MCCs classify businesses based on the goods or services they provide.
           */
          mcc?: string;

          /**
           * Settings for PayPay payments.
           */
          paypay_payments?: Merchant.PaypayPayments;

          /**
           * Settings for the default text that appears on statements for language variations.
           */
          script_statement_descriptor?: Merchant.ScriptStatementDescriptor;

          /**
           * Settings for SEPA Direct Debit payments.
           */
          sepa_debit_payments?: Merchant.SepaDebitPayments;

          /**
           * Settings for Smart Disputes automatic response feature.
           */
          smart_disputes?: Merchant.SmartDisputes;

          /**
           * Settings for the default statement descriptor text.
           */
          statement_descriptor?: Merchant.StatementDescriptor;

          /**
           * Publicly available contact information for sending support issues to.
           */
          support?: Merchant.Support;
        }

        export interface MoneyManager {
          /**
           * Represents the state of the configuration, and can be updated to deactivate or re-apply a configuration.
           */
          applied?: boolean;

          /**
           * Capabilities to request on the Money Manager Configuration.
           */
          capabilities?: MoneyManager.Capabilities;
        }

        export interface Recipient {
          /**
           * Represents the state of the configuration, and can be updated to deactivate or re-apply a configuration.
           */
          applied?: boolean;

          /**
           * Capabilities to request on the Recipient Configuration.
           */
          capabilities?: Recipient.Capabilities;
        }

        export namespace Customer {
          export interface AutomaticIndirectTax {
            /**
             * The customer account's tax exemption status: `none`, `exempt`, or `reverse`. When `reverse`, invoice and receipt PDFs include "Reverse charge".
             */
            exempt?: AutomaticIndirectTax.Exempt;

            /**
             * A recent IP address of the customer used for tax reporting and tax location inference.
             */
            ip_address?: string;

            /**
             * Data source used to identify the customer account's tax location. Defaults to `identity_address`. Used for automatic indirect tax calculation.
             */
            location_source?: AutomaticIndirectTax.LocationSource;

            /**
             * A per-request flag that indicates when Stripe should validate the customer tax location - defaults to `auto`.
             */
            validate_location?: AutomaticIndirectTax.ValidateLocation;
          }

          export interface Billing {
            /**
             * The ID of a `PaymentMethod` attached to this Account's `customer` configuration, used as the default payment method for invoices and subscriptions.
             */
            default_payment_method?: string;

            /**
             * Default invoice settings for the customer account.
             */
            invoice?: Billing.Invoice;
          }

          export interface Capabilities {
            /**
             * Generates requirements for enabling automatic indirect tax calculation on this customer's invoices or subscriptions. Recommended to request this capability if planning to enable automatic tax calculation on this customer's invoices or subscriptions.
             */
            automatic_indirect_tax?: Capabilities.AutomaticIndirectTax;
          }

          export interface Shipping {
            /**
             * Customer shipping address.
             */
            address?: Shipping.Address;

            /**
             * Customer name.
             */
            name?: string;

            /**
             * Customer phone (including extension).
             */
            phone?: string;
          }

          export namespace AutomaticIndirectTax {
            export type Exempt = 'exempt' | 'none' | 'reverse';

            export type LocationSource =
              | 'identity_address'
              | 'ip_address'
              | 'payment_method'
              | 'shipping_address';

            export type ValidateLocation = 'auto' | 'deferred' | 'immediately';
          }

          export namespace Billing {
            export interface Invoice {
              /**
               * The list of up to 4 default custom fields to be displayed on invoices for this customer.
               */
              custom_fields?: Array<Invoice.CustomField>;

              /**
               * Default invoice footer.
               */
              footer?: string;

              /**
               * Sequence number to use on the customer account's next invoice. Defaults to 1.
               */
              next_sequence?: number;

              /**
               * Prefix used to generate unique invoice numbers. Must be 3-12 uppercase letters or numbers.
               */
              prefix?: string;

              /**
               * Default invoice PDF rendering options.
               */
              rendering?: Invoice.Rendering;
            }

            export namespace Invoice {
              export interface CustomField {
                /**
                 * The name of the custom field. This may be up to 40 characters.
                 */
                name: string;

                /**
                 * The value of the custom field. This may be up to 140 characters. When updating, pass an empty string to remove previously-defined values.
                 */
                value: string;
              }

              export interface Rendering {
                /**
                 * Indicates whether displayed line item prices and amounts on invoice PDFs include inclusive tax amounts. Must be either `include_inclusive_tax` or `exclude_tax`.
                 */
                amount_tax_display?: Rendering.AmountTaxDisplay;

                /**
                 * ID of the invoice rendering template to use for future invoices.
                 */
                template?: string;
              }

              export namespace Rendering {
                export type AmountTaxDisplay =
                  | 'exclude_tax'
                  | 'include_inclusive_tax';
              }
            }
          }

          export namespace Capabilities {
            export interface AutomaticIndirectTax {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }
          }

          export namespace Shipping {
            export interface Address {
              /**
               * City, district, suburb, town, or village.
               */
              city?: string;

              /**
               * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
               */
              country?: string;

              /**
               * Address line 1 (e.g., street, PO Box, or company name).
               */
              line1?: string;

              /**
               * Address line 2 (e.g., apartment, suite, unit, or building).
               */
              line2?: string;

              /**
               * ZIP or postal code.
               */
              postal_code?: string;

              /**
               * State, county, province, or region.
               */
              state?: string;
            }
          }
        }

        export namespace Merchant {
          export interface BacsDebitPayments {
            /**
             * Display name for Bacs Direct Debit payments.
             */
            display_name?: string;
          }

          export interface Branding {
            /**
             * ID of a [file upload](https://docs.stripe.com/api/files/create): An icon for the merchant. Must be square and at least 128px x 128px.
             */
            icon?: string;

            /**
             * ID of a [file upload](https://docs.stripe.com/api/files/create): A logo for the merchant that will be used in Checkout instead of the icon and without the merchant's name next to it if provided. Must be at least 128px x 128px.
             */
            logo?: string;

            /**
             * A CSS hex color value representing the primary branding color for the merchant.
             */
            primary_color?: string;

            /**
             * A CSS hex color value representing the secondary branding color for the merchant.
             */
            secondary_color?: string;
          }

          export interface Capabilities {
            /**
             * Allow the merchant to process ACH debit payments.
             */
            ach_debit_payments?: Capabilities.AchDebitPayments;

            /**
             * Allow the merchant to process ACSS debit payments.
             */
            acss_debit_payments?: Capabilities.AcssDebitPayments;

            /**
             * Allow the merchant to process Affirm payments.
             */
            affirm_payments?: Capabilities.AffirmPayments;

            /**
             * Allow the merchant to process Afterpay/Clearpay payments.
             */
            afterpay_clearpay_payments?: Capabilities.AfterpayClearpayPayments;

            /**
             * Allow the merchant to process Alma payments.
             */
            alma_payments?: Capabilities.AlmaPayments;

            /**
             * Allow the merchant to process Amazon Pay payments.
             */
            amazon_pay_payments?: Capabilities.AmazonPayPayments;

            /**
             * Allow the merchant to process Australian BECS Direct Debit payments.
             */
            au_becs_debit_payments?: Capabilities.AuBecsDebitPayments;

            /**
             * Allow the merchant to be a "tax-only" merchant, enabling a reduced set of KYC requirements strictly focused on enabling Stripe Tax.
             */
            automatic_indirect_tax?: Capabilities.AutomaticIndirectTax;

            /**
             * Allow the merchant to process BACS Direct Debit payments.
             */
            bacs_debit_payments?: Capabilities.BacsDebitPayments;

            /**
             * Allow the merchant to process Bancontact payments.
             */
            bancontact_payments?: Capabilities.BancontactPayments;

            /**
             * Allow the merchant to process Billie payments.
             */
            billie_payments?: Capabilities.BilliePayments;

            /**
             * Allow the merchant to process BLIK payments.
             */
            blik_payments?: Capabilities.BlikPayments;

            /**
             * Allow the merchant to process recurring BLIK payments.
             */
            blik_recurring_payments?: Capabilities.BlikRecurringPayments;

            /**
             * Allow the merchant to process Boleto payments.
             */
            boleto_payments?: Capabilities.BoletoPayments;

            /**
             * Allow the merchant to collect card payments.
             */
            card_payments?: Capabilities.CardPayments;

            /**
             * Allow the merchant to process Cartes Bancaires payments.
             */
            cartes_bancaires_payments?: Capabilities.CartesBancairesPayments;

            /**
             * Allow the merchant to process Cash App payments.
             */
            cashapp_payments?: Capabilities.CashappPayments;

            /**
             * Allow the merchant to process EPS payments.
             */
            eps_payments?: Capabilities.EpsPayments;

            /**
             * Allow the merchant to process FPX payments.
             */
            fpx_payments?: Capabilities.FpxPayments;

            /**
             * Allow the merchant to process UK bank transfer payments.
             */
            gb_bank_transfer_payments?: Capabilities.GbBankTransferPayments;

            /**
             * Allow the merchant to process GrabPay payments.
             */
            grabpay_payments?: Capabilities.GrabpayPayments;

            /**
             * Allow the merchant to process iDEAL payments.
             */
            ideal_payments?: Capabilities.IdealPayments;

            /**
             * Allow the merchant to process JCB card payments.
             */
            jcb_payments?: Capabilities.JcbPayments;

            /**
             * Allow the merchant to process Japanese bank transfer payments.
             */
            jp_bank_transfer_payments?: Capabilities.JpBankTransferPayments;

            /**
             * Allow the merchant to process Kakao Pay payments.
             */
            kakao_pay_payments?: Capabilities.KakaoPayPayments;

            /**
             * Allow the merchant to process Klarna payments.
             */
            klarna_payments?: Capabilities.KlarnaPayments;

            /**
             * Allow the merchant to process Konbini convenience store payments.
             */
            konbini_payments?: Capabilities.KonbiniPayments;

            /**
             * Allow the merchant to process Korean card payments.
             */
            kr_card_payments?: Capabilities.KrCardPayments;

            /**
             * Allow the merchant to process Link payments.
             */
            link_payments?: Capabilities.LinkPayments;

            /**
             * Allow the merchant to process MB WAY payments.
             */
            mb_way_payments?: Capabilities.MbWayPayments;

            /**
             * Allow the merchant to process MobilePay payments.
             */
            mobilepay_payments?: Capabilities.MobilepayPayments;

            /**
             * Allow the merchant to process Multibanco payments.
             */
            multibanco_payments?: Capabilities.MultibancoPayments;

            /**
             * Allow the merchant to process Mexican bank transfer payments.
             */
            mx_bank_transfer_payments?: Capabilities.MxBankTransferPayments;

            /**
             * Allow the merchant to process Naver Pay payments.
             */
            naver_pay_payments?: Capabilities.NaverPayPayments;

            /**
             * Allow the merchant to process New Zealand BECS Direct Debit payments.
             */
            nz_bank_account_becs_debit_payments?: Capabilities.NzBankAccountBecsDebitPayments;

            /**
             * Allow the merchant to process OXXO payments.
             */
            oxxo_payments?: Capabilities.OxxoPayments;

            /**
             * Allow the merchant to process Przelewy24 (P24) payments.
             */
            p24_payments?: Capabilities.P24Payments;

            /**
             * Allow the merchant to process Pay by Bank payments.
             */
            pay_by_bank_payments?: Capabilities.PayByBankPayments;

            /**
             * Allow the merchant to process PAYCO payments.
             */
            payco_payments?: Capabilities.PaycoPayments;

            /**
             * Allow the merchant to process PayNow payments.
             */
            paynow_payments?: Capabilities.PaynowPayments;

            /**
             * Allow the merchant to process PayPay payments.
             */
            paypay_payments?: Capabilities.PaypayPayments;

            /**
             * Allow the merchant to process Pix payments.
             */
            pix_payments?: Capabilities.PixPayments;

            /**
             * Allow the merchant to process PromptPay payments.
             */
            promptpay_payments?: Capabilities.PromptpayPayments;

            /**
             * Allow the merchant to process Revolut Pay payments.
             */
            revolut_pay_payments?: Capabilities.RevolutPayPayments;

            /**
             * Allow the merchant to process Samsung Pay payments.
             */
            samsung_pay_payments?: Capabilities.SamsungPayPayments;

            /**
             * Allow the merchant to process Satispay payments.
             */
            satispay_payments?: Capabilities.SatispayPayments;

            /**
             * Allow the merchant to process SEPA bank transfer payments.
             */
            sepa_bank_transfer_payments?: Capabilities.SepaBankTransferPayments;

            /**
             * Allow the merchant to process SEPA Direct Debit payments.
             */
            sepa_debit_payments?: Capabilities.SepaDebitPayments;

            /**
             * Allow the merchant to process SeQura payments.
             */
            sequra_payments?: Capabilities.SequraPayments;

            /**
             * Allow the merchant to process Sunbit payments.
             */
            sunbit_payments?: Capabilities.SunbitPayments;

            /**
             * Allow the merchant to process Swish payments.
             */
            swish_payments?: Capabilities.SwishPayments;

            /**
             * Allow the merchant to process TWINT payments.
             */
            twint_payments?: Capabilities.TwintPayments;

            /**
             * Allow the merchant to process US bank transfer payments.
             */
            us_bank_transfer_payments?: Capabilities.UsBankTransferPayments;

            /**
             * Allow the merchant to process Wero payments.
             */
            wero_payments?: Capabilities.WeroPayments;

            /**
             * Allow the merchant to process Zip payments.
             */
            zip_payments?: Capabilities.ZipPayments;
          }

          export interface CardPayments {
            /**
             * Automatically declines certain charge types regardless of whether the card issuer accepted or declined the charge.
             */
            decline_on?: CardPayments.DeclineOn;
          }

          export interface KonbiniPayments {
            /**
             * Information provided to support the onboarding process for Konbini payments.
             */
            additional_material?: string;

            /**
             * Support for Konbini payments.
             */
            support?: KonbiniPayments.Support;
          }

          export interface PaypayPayments {
            /**
             * Additional files supporting PayPay payments configuration.
             */
            additional_files?: Array<string>;

            /**
             * The type of goods sold by the merchant for PayPay payments.
             */
            goods_type?: PaypayPayments.GoodsType;

            /**
             * The business's website for PayPay payments.
             */
            site?: PaypayPayments.Site;

            /**
             * URL to the Specified Commercial Transactions Act page for PayPay payments.
             */
            specified_commercial_transactions_act_url?: string;
          }

          export interface ScriptStatementDescriptor {
            /**
             * The Kana variation of statement_descriptor used for charges in Japan. Japanese statement descriptors have [special requirements](https://docs.stripe.com/get-started/account/statement-descriptors#set-japanese-statement-descriptors).
             */
            kana?: ScriptStatementDescriptor.Kana;

            /**
             * The Kanji variation of statement_descriptor used for charges in Japan. Japanese statement descriptors have [special requirements](https://docs.stripe.com/get-started/account/statement-descriptors#set-japanese-statement-descriptors).
             */
            kanji?: ScriptStatementDescriptor.Kanji;
          }

          export interface SepaDebitPayments {
            /**
             * Creditor ID for SEPA Direct Debit payments.
             */
            creditor_id?: string;
          }

          export interface SmartDisputes {
            /**
             * Settings for Smart Disputes auto_respond.
             */
            auto_respond?: SmartDisputes.AutoRespond;
          }

          export interface StatementDescriptor {
            /**
             * The default text that appears on statements for non-card charges outside of Japan. For card charges, if you don't set a statement_descriptor_prefix, this text is also used as the statement descriptor prefix. In that case, if concatenating the statement descriptor suffix causes the combined statement descriptor to exceed 22 characters, we truncate the statement_descriptor text to limit the full descriptor to 22 characters. For more information about statement descriptors and their requirements, see the Merchant Configuration settings documentation.
             */
            descriptor?: string;

            /**
             * Default text that appears on statements for card charges outside of Japan, prefixing any dynamic statement_descriptor_suffix specified on the charge. To maximize space for the dynamic part of the descriptor, keep this text short. If you don't specify this value, statement_descriptor is used as the prefix. For more information about statement descriptors and their requirements, see the Merchant Configuration settings documentation.
             */
            prefix?: string;
          }

          export interface Support {
            /**
             * A publicly available mailing address for sending support issues to.
             */
            address?: Support.Address;

            /**
             * A publicly available email address for sending support issues to.
             */
            email?: string;

            /**
             * A publicly available phone number to call with support issues.
             */
            phone?: string;

            /**
             * A publicly available website for handling support issues.
             */
            url?: string;
          }

          export namespace Capabilities {
            export interface AchDebitPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface AcssDebitPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface AffirmPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface AfterpayClearpayPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface AlmaPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface AmazonPayPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface AuBecsDebitPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface AutomaticIndirectTax {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface BacsDebitPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface BancontactPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface BilliePayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface BlikPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface BlikRecurringPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface BoletoPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface CardPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface CartesBancairesPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface CashappPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface EpsPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface FpxPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface GbBankTransferPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface GrabpayPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface IdealPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface JcbPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface JpBankTransferPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface KakaoPayPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface KlarnaPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface KonbiniPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface KrCardPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface LinkPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface MbWayPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface MobilepayPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface MultibancoPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface MxBankTransferPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface NaverPayPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface NzBankAccountBecsDebitPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface OxxoPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface P24Payments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface PayByBankPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface PaycoPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface PaynowPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface PaypayPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface PixPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface PromptpayPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface RevolutPayPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface SamsungPayPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface SatispayPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface SepaBankTransferPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface SepaDebitPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface SequraPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface SunbitPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface SwishPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface TwintPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface UsBankTransferPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface WeroPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface ZipPayments {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }
          }

          export namespace CardPayments {
            export interface DeclineOn {
              /**
               * Whether Stripe automatically declines charges with an incorrect ZIP or postal code. This setting only applies when a ZIP or postal code is provided and they fail bank verification.
               */
              avs_failure?: boolean;

              /**
               * Whether Stripe automatically declines charges with an incorrect CVC. This setting only applies when a CVC is provided and it fails bank verification.
               */
              cvc_failure?: boolean;
            }
          }

          export namespace KonbiniPayments {
            export interface Support {
              /**
               * Support email address for Konbini payments.
               */
              email?: string;

              /**
               * Support hours for Konbini payments.
               */
              hours?: Support.Hours;

              /**
               * Support phone number for Konbini payments.
               */
              phone?: string;
            }

            export namespace Support {
              export interface Hours {
                /**
                 * Support hours end time (JST time of day) for in `HH:MM` format.
                 */
                end_time?: string;

                /**
                 * Support hours start time (JST time of day) for in `HH:MM` format.
                 */
                start_time?: string;
              }
            }
          }

          export namespace PaypayPayments {
            export type GoodsType = 'digital_content' | 'other';

            export interface Site {
              /**
               * Additional information about the business's website when it's accessible.
               */
              accessible?: Site.Accessible;

              /**
               * Additional information about the business's website when it's in development.
               */
              in_development?: Site.InDevelopment;

              /**
               * Additional information about the business's website when it has restricted access.
               */
              restricted?: Site.Restricted;

              /**
               * The status of the business's website.
               */
              type?: Site.Type;
            }

            export namespace Site {
              export interface Accessible {}

              export interface InDevelopment {
                /**
                 * The password needed to access the business's website.
                 */
                password?: string;

                /**
                 * The username needed to access the business's website.
                 */
                username?: string;
              }

              export interface Restricted {
                /**
                 * The file explaining the payment flow for the business.
                 */
                payment_flow_file?: string;
              }

              export type Type = 'accessible' | 'in_development' | 'restricted';
            }
          }

          export namespace ScriptStatementDescriptor {
            export interface Kana {
              /**
               * The default text that appears on statements for non-card charges outside of Japan. For card charges, if you don't set a statement_descriptor_prefix, this text is also used as the statement descriptor prefix. In that case, if concatenating the statement descriptor suffix causes the combined statement descriptor to exceed 22 characters, we truncate the statement_descriptor text to limit the full descriptor to 22 characters. For more information about statement descriptors and their requirements, see the Merchant Configuration settings documentation.
               */
              descriptor?: string;

              /**
               * Default text that appears on statements for card charges outside of Japan, prefixing any dynamic statement_descriptor_suffix specified on the charge. To maximize space for the dynamic part of the descriptor, keep this text short. If you don't specify this value, statement_descriptor is used as the prefix. For more information about statement descriptors and their requirements, see the Merchant Configuration settings documentation.
               */
              prefix?: string;
            }

            export interface Kanji {
              /**
               * The default text that appears on statements for non-card charges outside of Japan. For card charges, if you don't set a statement_descriptor_prefix, this text is also used as the statement descriptor prefix. In that case, if concatenating the statement descriptor suffix causes the combined statement descriptor to exceed 22 characters, we truncate the statement_descriptor text to limit the full descriptor to 22 characters. For more information about statement descriptors and their requirements, see the Merchant Configuration settings documentation.
               */
              descriptor?: string;

              /**
               * Default text that appears on statements for card charges outside of Japan, prefixing any dynamic statement_descriptor_suffix specified on the charge. To maximize space for the dynamic part of the descriptor, keep this text short. If you don't specify this value, statement_descriptor is used as the prefix. For more information about statement descriptors and their requirements, see the Merchant Configuration settings documentation.
               */
              prefix?: string;
            }
          }

          export namespace SmartDisputes {
            export interface AutoRespond {
              /**
               * The preference for automatic dispute responses.
               */
              preference?: AutoRespond.Preference;
            }

            export namespace AutoRespond {
              export type Preference = 'inherit' | 'off' | 'on';
            }
          }

          export namespace Support {
            export interface Address {
              /**
               * City, district, suburb, town, or village.
               */
              city?: string;

              /**
               * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
               */
              country?: string;

              /**
               * Address line 1 (e.g., street, PO Box, or company name).
               */
              line1?: string;

              /**
               * Address line 2 (e.g., apartment, suite, unit, or building).
               */
              line2?: string;

              /**
               * ZIP or postal code.
               */
              postal_code?: string;

              /**
               * State, county, province, or region.
               */
              state?: string;

              /**
               * Town or district.
               */
              town?: string;
            }
          }
        }

        export namespace MoneyManager {
          export interface Capabilities {
            /**
             * Can send or receive business storage-type funds on Stripe.
             */
            business_storage?: Capabilities.BusinessStorage;

            /**
             * Can pull funds from an external source, owned by yourself, to a FinancialAccount.
             */
            inbound_transfers?: Capabilities.InboundTransfers;

            /**
             * Can send funds from a FinancialAccount to a destination owned by someone else.
             */
            outbound_payments?: Capabilities.OutboundPayments;

            /**
             * Can send funds from a FinancialAccount to a destination owned by yourself.
             */
            outbound_transfers?: Capabilities.OutboundTransfers;

            /**
             * Can receive funds on a financial address to credit a FinancialAccount.
             */
            received_credits?: Capabilities.ReceivedCredits;

            /**
             * Can receive debits to a FinancialAccount.
             */
            received_debits?: Capabilities.ReceivedDebits;
          }

          export namespace Capabilities {
            export interface BusinessStorage {
              /**
               * Can receive business storage-type funds on Stripe.
               */
              inbound?: BusinessStorage.Inbound;

              /**
               * Can send business storage-type funds on Stripe.
               */
              outbound?: BusinessStorage.Outbound;
            }

            export interface InboundTransfers {
              /**
               * Can pull funds from an external bank account owned by yourself to a FinancialAccount.
               */
              bank_accounts?: InboundTransfers.BankAccounts;
            }

            export interface OutboundPayments {
              /**
               * Can send funds from a FinancialAccount to a bank account owned by someone else.
               */
              bank_accounts?: OutboundPayments.BankAccounts;

              /**
               * Can send funds from a FinancialAccount to a debit card owned by someone else.
               */
              cards?: OutboundPayments.Cards;

              /**
               * Can send funds from a FinancialAccount to another FinancialAccount owned by someone else.
               */
              financial_accounts?: OutboundPayments.FinancialAccounts;
            }

            export interface OutboundTransfers {
              /**
               * Can send funds from a FinancialAccount to a bank account owned by yourself.
               */
              bank_accounts?: OutboundTransfers.BankAccounts;

              /**
               * Can send funds from a FinancialAccount to another FinancialAccount owned by yourself.
               */
              financial_accounts?: OutboundTransfers.FinancialAccounts;
            }

            export interface ReceivedCredits {
              /**
               * Can receive funds on a bank-account-like financial address (VBAN) to credit a FinancialAccount.
               */
              bank_accounts?: ReceivedCredits.BankAccounts;
            }

            export interface ReceivedDebits {
              /**
               * Can receive debits to a FinancialAccount from a bank account.
               */
              bank_accounts?: ReceivedDebits.BankAccounts;
            }

            export namespace BusinessStorage {
              export interface Inbound {
                /**
                 * Can receive business storage-type funds on Stripe in AUD.
                 */
                aud?: Inbound.Aud;

                /**
                 * Can receive business storage-type funds on Stripe in CAD.
                 */
                cad?: Inbound.Cad;

                /**
                 * Can receive business storage-type funds on Stripe in DKK.
                 */
                dkk?: Inbound.Dkk;

                /**
                 * Can receive business storage-type funds on Stripe in EUR.
                 */
                eur?: Inbound.Eur;

                /**
                 * Can receive business storage-type funds on Stripe in GBP.
                 */
                gbp?: Inbound.Gbp;

                /**
                 * Can receive business storage-type funds on Stripe in USD.
                 */
                usd?: Inbound.Usd;
              }

              export interface Outbound {
                /**
                 * Can send business storage-type funds on Stripe in AUD.
                 */
                aud?: Outbound.Aud;

                /**
                 * Can send business storage-type funds on Stripe in CAD.
                 */
                cad?: Outbound.Cad;

                /**
                 * Can send business storage-type funds on Stripe in DKK.
                 */
                dkk?: Outbound.Dkk;

                /**
                 * Can send business storage-type funds on Stripe in EUR.
                 */
                eur?: Outbound.Eur;

                /**
                 * Can send business storage-type funds on Stripe in GBP.
                 */
                gbp?: Outbound.Gbp;

                /**
                 * Can send business storage-type funds on Stripe in USD.
                 */
                usd?: Outbound.Usd;
              }

              export namespace Inbound {
                export interface Aud {
                  /**
                   * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                   */
                  requested?: boolean;
                }

                export interface Cad {
                  /**
                   * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                   */
                  requested?: boolean;
                }

                export interface Dkk {
                  /**
                   * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                   */
                  requested?: boolean;
                }

                export interface Eur {
                  /**
                   * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                   */
                  requested?: boolean;
                }

                export interface Gbp {
                  /**
                   * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                   */
                  requested?: boolean;
                }

                export interface Usd {
                  /**
                   * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                   */
                  requested?: boolean;
                }
              }

              export namespace Outbound {
                export interface Aud {
                  /**
                   * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                   */
                  requested?: boolean;
                }

                export interface Cad {
                  /**
                   * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                   */
                  requested?: boolean;
                }

                export interface Dkk {
                  /**
                   * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                   */
                  requested?: boolean;
                }

                export interface Eur {
                  /**
                   * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                   */
                  requested?: boolean;
                }

                export interface Gbp {
                  /**
                   * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                   */
                  requested?: boolean;
                }

                export interface Usd {
                  /**
                   * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                   */
                  requested?: boolean;
                }
              }
            }

            export namespace InboundTransfers {
              export interface BankAccounts {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested?: boolean;
              }
            }

            export namespace OutboundPayments {
              export interface BankAccounts {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested?: boolean;
              }

              export interface Cards {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested?: boolean;
              }

              export interface FinancialAccounts {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested?: boolean;
              }
            }

            export namespace OutboundTransfers {
              export interface BankAccounts {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested?: boolean;
              }

              export interface FinancialAccounts {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested?: boolean;
              }
            }

            export namespace ReceivedCredits {
              export interface BankAccounts {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested?: boolean;
              }
            }

            export namespace ReceivedDebits {
              export interface BankAccounts {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested?: boolean;
              }
            }
          }
        }

        export namespace Recipient {
          export interface Capabilities {
            /**
             * Capabilities that enable OutboundPayments to a bank account linked to this Account.
             */
            bank_accounts?: Capabilities.BankAccounts;

            /**
             * Capability that enable OutboundPayments to a debit card linked to this Account.
             */
            cards?: Capabilities.Cards;

            /**
             * Capabilities that enable OutboundPayments to a crypto wallet linked to this Account.
             */
            crypto_wallets?: Capabilities.CryptoWallets;

            /**
             * Capabilities that enable the recipient to manage their Stripe Balance (/v1/balance).
             */
            stripe_balance?: Capabilities.StripeBalance;
          }

          export namespace Capabilities {
            export interface BankAccounts {
              /**
               * Enables this Account to receive OutboundPayments to linked bank accounts over ACH rails.
               */
              ach?: BankAccounts.Ach;

              /**
               * Enables this Account to receive OutboundPayments to linked bank accounts over Fedwire or CHIPS.
               */
              fedwire?: BankAccounts.Fedwire;

              /**
               * Enables this Account to receive OutboundPayments to linked bank accounts over FPS rails.
               */
              fps?: BankAccounts.Fps;

              /**
               * Enables this Account to receive OutboundPayments to linked bank accounts over local networks.
               */
              local?: BankAccounts.Local;

              /**
               * Enables this Account to receive OutboundPayments to linked bank accounts over RTP rails.
               */
              rtp?: BankAccounts.Rtp;

              /**
               * Enables this Account to receive OutboundPayments to linked bank accounts over SEPA rails.
               */
              sepa?: BankAccounts.Sepa;

              /**
               * Enables this Account to receive OutboundPayments to linked bank accounts over SEPA instant (real time) rails.
               */
              sepa_instant?: BankAccounts.SepaInstant;

              /**
               * Enables this Account to receive OutboundPayments to linked bank accounts over SWIFT.
               */
              swift?: BankAccounts.Swift;
            }

            export interface Cards {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface CryptoWallets {
              /**
               * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
               */
              requested?: boolean;
            }

            export interface StripeBalance {
              /**
               * Enables this Account to receive /v1/transfers into their Stripe Balance (/v1/balance). Use this capability if the Account will not be the Merchant of Record, like with Separate Charges & Transfers, or Destination Charges without on_behalf_of set.
               */
              stripe_transfers?: StripeBalance.StripeTransfers;
            }

            export namespace BankAccounts {
              export interface Ach {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested?: boolean;
              }

              export interface Fedwire {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested?: boolean;
              }

              export interface Fps {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested?: boolean;
              }

              export interface Local {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested?: boolean;
              }

              export interface Rtp {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested?: boolean;
              }

              export interface Sepa {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested?: boolean;
              }

              export interface SepaInstant {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested?: boolean;
              }

              export interface Swift {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested?: boolean;
              }
            }

            export namespace StripeBalance {
              export interface StripeTransfers {
                /**
                 * To request a new Capability for an account, pass true. There can be a delay before the requested Capability becomes active.
                 */
                requested?: boolean;
              }
            }
          }
        }
      }

      export namespace Defaults {
        export type Locale =
          | 'ar-SA'
          | 'bg'
          | 'bg-BG'
          | 'cs'
          | 'cs-CZ'
          | 'da'
          | 'da-DK'
          | 'de'
          | 'de-DE'
          | 'el'
          | 'el-GR'
          | 'en'
          | 'en-AU'
          | 'en-CA'
          | 'en-GB'
          | 'en-IE'
          | 'en-IN'
          | 'en-NZ'
          | 'en-SG'
          | 'en-US'
          | 'es'
          | 'es-419'
          | 'es-ES'
          | 'et'
          | 'et-EE'
          | 'fi'
          | 'fil'
          | 'fil-PH'
          | 'fi-FI'
          | 'fr'
          | 'fr-CA'
          | 'fr-FR'
          | 'he-IL'
          | 'hr'
          | 'hr-HR'
          | 'hu'
          | 'hu-HU'
          | 'id'
          | 'id-ID'
          | 'it'
          | 'it-IT'
          | 'ja'
          | 'ja-JP'
          | 'ko'
          | 'ko-KR'
          | 'lt'
          | 'lt-LT'
          | 'lv'
          | 'lv-LV'
          | 'ms'
          | 'ms-MY'
          | 'mt'
          | 'mt-MT'
          | 'nb'
          | 'nb-NO'
          | 'nl'
          | 'nl-NL'
          | 'pl'
          | 'pl-PL'
          | 'pt'
          | 'pt-BR'
          | 'pt-PT'
          | 'ro'
          | 'ro-RO'
          | 'ru'
          | 'ru-RU'
          | 'sk'
          | 'sk-SK'
          | 'sl'
          | 'sl-SI'
          | 'sv'
          | 'sv-SE'
          | 'th'
          | 'th-TH'
          | 'tr'
          | 'tr-TR'
          | 'vi'
          | 'vi-VN'
          | 'zh'
          | 'zh-Hans'
          | 'zh-Hant-HK'
          | 'zh-Hant-TW'
          | 'zh-HK'
          | 'zh-TW'
          | OtherString;

        export interface Profile {
          /**
           * The business's publicly-available website.
           */
          business_url?: string;

          /**
           * The name which is used by the business.
           */
          doing_business_as?: string;

          /**
           * Internal-only description of the product sold or service provided by the business. It's used by Stripe for risk and underwriting purposes.
           */
          product_description?: string;
        }

        export interface Responsibilities {
          /**
           * Controls who pays Stripe fees for direct charges and other pricing-control-eligible Stripe products. For new integrations, setting `losses_collector=application` requires `fees_collector=application`; legacy Custom and Express accounts can also use `application_custom` or `application_express`. For destination charges and separate charges and transfers, Stripe bills the platform regardless of this setting. Learn more about [fee behavior on connected accounts](https://docs.stripe.com/connect/direct-charges-fee-payer-behavior), including application fees and pricing considerations. Set this value when adding an applicable configuration to the account. You can't change it after it's set.
           */
          fees_collector: Responsibilities.FeesCollector;

          /**
           * Controls who is responsible for payment-related negative balances on this account. The platform remains liable for negative balances on its own account. To use Stripe negative balance liability, your integration must meet [Managed Risk requirements](https://docs.stripe.com/connect/risk-management/managed-risk). Set this value when adding an applicable configuration to the account. You can't change it after it's set.
           */
          losses_collector: Responsibilities.LossesCollector;
        }

        export namespace Responsibilities {
          export type FeesCollector =
            | 'application'
            | 'application_custom'
            | 'application_express'
            | 'stripe';

          export type LossesCollector = 'application' | 'stripe';
        }
      }

      export namespace Identity {
        export interface Attestations {
          /**
           * This hash is used to attest that the directors information provided to Stripe is both current and correct.
           */
          directorship_declaration?: Attestations.DirectorshipDeclaration;

          /**
           * This hash is used to attest that the beneficial owner information provided to Stripe is both current and correct.
           */
          ownership_declaration?: Attestations.OwnershipDeclaration;

          /**
           * Attestation that all Persons with a specific Relationship value have been provided.
           */
          persons_provided?: Attestations.PersonsProvided;

          /**
           * This hash is used to attest that the representative is authorized to act as the representative of their legal entity.
           */
          representative_declaration?: Attestations.RepresentativeDeclaration;

          /**
           * Attestations of accepted terms of service agreements.
           */
          terms_of_service?: Attestations.TermsOfService;
        }

        export interface BusinessDetails {
          /**
           * Additional addresses associated with the business.
           */
          additional_addresses?: Array<BusinessDetails.AdditionalAddress>;

          /**
           * The business registration address of the business entity.
           */
          address?: BusinessDetails.Address;

          /**
           * The business gross annual revenue for its preceding fiscal year.
           */
          annual_revenue?: BusinessDetails.AnnualRevenue;

          /**
           * A document verifying the business.
           */
          documents?: BusinessDetails.Documents;

          /**
           * Estimated maximum number of workers currently engaged by the business (including employees, contractors, and vendors).
           */
          estimated_worker_count?: number;

          /**
           * The ID numbers of a business entity.
           */
          id_numbers?: Array<BusinessDetails.IdNumber>;

          /**
           * An estimate of the monthly revenue of the business.
           */
          monthly_estimated_revenue?: BusinessDetails.MonthlyEstimatedRevenue;

          /**
           * The phone number of the Business Entity.
           */
          phone?: string;

          /**
           * The business legal name.
           */
          registered_name?: string;

          /**
           * When the business was incorporated or registered.
           */
          registration_date?: BusinessDetails.RegistrationDate;

          /**
           * The business registration address of the business entity in non latin script.
           */
          script_addresses?: BusinessDetails.ScriptAddresses;

          /**
           * The business legal name in non latin script.
           */
          script_names?: BusinessDetails.ScriptNames;

          /**
           * The category identifying the legal structure of the business.
           */
          structure?: BusinessDetails.Structure;
        }

        export type EntityType =
          | 'company'
          | 'government_entity'
          | 'individual'
          | 'non_profit'
          | OtherString;

        export interface Individual {
          /**
           * Additional addresses associated with the individual.
           */
          additional_addresses?: Array<Individual.AdditionalAddress>;

          /**
           * Additional names (e.g. aliases) associated with the individual.
           */
          additional_names?: Array<Individual.AdditionalName>;

          /**
           * The individual's residential address.
           */
          address?: Individual.Address;

          /**
           * The individual's date of birth.
           */
          date_of_birth?: Individual.DateOfBirth;

          /**
           * Documents that may be submitted to satisfy various informational requests.
           */
          documents?: Individual.Documents;

          /**
           * The individual's email address. You can only set this field when the Account is configured as a `merchant` or `recipient`. Use `contact_email` as the primary contact email for this Account.
           */
          email?: string;

          /**
           * The individual's first name.
           */
          given_name?: string;

          /**
           * The identification numbers (e.g., SSN) associated with the individual.
           */
          id_numbers?: Array<Individual.IdNumber>;

          /**
           * The individual's gender (International regulations require either "male" or "female").
           */
          legal_gender?: Individual.LegalGender;

          /**
           * Set of key-value pairs that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
           */
          metadata?: MetadataParam;

          /**
           * The countries where the individual is a national. Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
           */
          nationalities?: Array<string>;

          /**
           * The individual's phone number. You can include a country calling code prefixed with `+`,
           * for example `+12025550123`, or omit it, for example `2025550123`. Spaces, hyphens, periods,
           * and parentheses are optional and accepted. Numbers beginning with `+` are checked against
           * the numbering rules for their country calling code, including valid prefixes and number lengths.
           */
          phone?: string;

          /**
           * The individual's political exposure.
           */
          political_exposure?: Individual.PoliticalExposure;

          /**
           * The relationship that this individual has with the account's identity.
           */
          relationship?: Individual.Relationship;

          /**
           * The script addresses (e.g., non-Latin characters) associated with the individual.
           */
          script_addresses?: Individual.ScriptAddresses;

          /**
           * The individuals primary name in non latin script.
           */
          script_names?: Individual.ScriptNames;

          /**
           * The individual's last name.
           */
          surname?: string;
        }

        export namespace Attestations {
          export interface DirectorshipDeclaration {
            /**
             * The time marking when the director attestation was made. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.
             */
            date?: string;

            /**
             * The IP address from which the director attestation was made.
             */
            ip?: string;

            /**
             * The user agent of the browser from which the director attestation was made.
             */
            user_agent?: string;
          }

          export interface OwnershipDeclaration {
            /**
             * The time marking when the beneficial owner attestation was made. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.
             */
            date?: string;

            /**
             * The IP address from which the beneficial owner attestation was made.
             */
            ip?: string;

            /**
             * The user agent of the browser from which the beneficial owner attestation was made.
             */
            user_agent?: string;
          }

          export interface PersonsProvided {
            /**
             * Whether the company's directors have been provided. Set this Boolean to true after creating all the company's directors with the [Persons API](https://docs.stripe.com/api/v2/core/persons/create).
             */
            directors?: boolean;

            /**
             * Whether the company's executives have been provided. Set this Boolean to true after creating all the company's executives with the [Persons API](https://docs.stripe.com/api/v2/core/persons/create).
             */
            executives?: boolean;

            /**
             * Whether the company's owners have been provided. Set this Boolean to true after creating all the company's owners with the [Persons API](https://docs.stripe.com/api/v2/core/persons/create).
             */
            owners?: boolean;

            /**
             * Reason for why the company is exempt from providing ownership information.
             */
            ownership_exemption_reason?: PersonsProvided.OwnershipExemptionReason;
          }

          export interface RepresentativeDeclaration {
            /**
             * The time marking when the representative attestation was made. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.
             */
            date?: string;

            /**
             * The IP address from which the representative attestation was made.
             */
            ip?: string;

            /**
             * The user agent of the browser from which the representative attestation was made.
             */
            user_agent?: string;
          }

          export interface TermsOfService {
            /**
             * Details on the Account's acceptance of the Stripe Services Agreement.
             */
            account?: TermsOfService.Account;

            /**
             * Details on the Account's acceptance of Crypto-specific terms of service.
             */
            crypto_money_manager?: TermsOfService.CryptoMoneyManager;

            /**
             * Details on the Account's acceptance of ZeroHash recipient-specific terms of service.
             */
            crypto_transfers_zerohash_recipient?: TermsOfService.CryptoTransfersZerohashRecipient;

            /**
             * Details on the Account's acceptance of Treasury-specific terms of service.
             */
            money_manager?: TermsOfService.MoneyManager;
          }

          export namespace PersonsProvided {
            export type OwnershipExemptionReason =
              | 'qualified_entity_exceeds_ownership_threshold'
              | 'qualifies_as_financial_institution';
          }

          export namespace TermsOfService {
            export interface Account {
              /**
               * The time when the Account's representative accepted the terms of service. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.
               */
              date?: string;

              /**
               * The IP address from which the Account's representative accepted the terms of service.
               */
              ip?: string;

              /**
               * The user agent of the browser from which the Account's representative accepted the terms of service.
               */
              user_agent?: string;
            }

            export interface CryptoMoneyManager {
              /**
               * The time when the Account's representative accepted the terms of service. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.
               */
              date?: string;

              /**
               * The IP address from which the Account's representative accepted the terms of service.
               */
              ip?: string;

              /**
               * The user agent of the browser from which the Account's representative accepted the terms of service.
               */
              user_agent?: string;
            }

            export interface CryptoTransfersZerohashRecipient {
              /**
               * The time when the Account's representative accepted the terms of service. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.
               */
              date?: string;

              /**
               * The IP address from which the Account's representative accepted the terms of service.
               */
              ip?: string;

              /**
               * The user agent of the browser from which the Account's representative accepted the terms of service.
               */
              user_agent?: string;
            }

            export interface MoneyManager {
              /**
               * The time when the Account's representative accepted the terms of service. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.
               */
              date?: string;

              /**
               * The IP address from which the Account's representative accepted the terms of service.
               */
              ip?: string;

              /**
               * The user agent of the browser from which the Account's representative accepted the terms of service.
               */
              user_agent?: string;
            }
          }
        }

        export namespace BusinessDetails {
          export interface AdditionalAddress {
            /**
             * City, district, suburb, town, or village.
             */
            city?: string;

            /**
             * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
             */
            country?: string;

            /**
             * Address line 1 (e.g., street, PO Box, or company name).
             */
            line1?: string;

            /**
             * Address line 2 (e.g., apartment, suite, unit, or building).
             */
            line2?: string;

            /**
             * ZIP or postal code.
             */
            postal_code?: string;

            /**
             * Purpose of additional address.
             */
            purpose: AdditionalAddress.Purpose;

            /**
             * State, county, province, or region.
             */
            state?: string;

            /**
             * Town or district.
             */
            town?: string;
          }

          export interface Address {
            /**
             * City, district, suburb, town, or village.
             */
            city?: string;

            /**
             * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
             */
            country?: string;

            /**
             * Address line 1 (e.g., street, PO Box, or company name).
             */
            line1?: string;

            /**
             * Address line 2 (e.g., apartment, suite, unit, or building).
             */
            line2?: string;

            /**
             * ZIP or postal code.
             */
            postal_code?: string;

            /**
             * State, county, province, or region.
             */
            state?: string;

            /**
             * Town or district.
             */
            town?: string;
          }

          export interface AnnualRevenue {
            /**
             * A non-negative integer representing the amount in the smallest currency unit.
             */
            amount?: V2Amount;

            /**
             * The close-out date of the preceding fiscal year in ISO 8601 format. E.g. 2023-12-31 for the 31st of December, 2023.
             */
            fiscal_year_end?: string;
          }

          export interface Documents {
            /**
             * One or more documents that support the bank account ownership verification requirement. Must be a document associated with the account's primary active bank account that displays the last 4 digits of the account number, either a statement or a check.
             */
            bank_account_ownership_verification?: Documents.BankAccountOwnershipVerification;

            /**
             * One or more documents that demonstrate proof of a company's license to operate.
             */
            company_license?: Documents.CompanyLicense;

            /**
             * One or more documents showing the company's Memorandum of Association.
             */
            company_memorandum_of_association?: Documents.CompanyMemorandumOfAssociation;

            /**
             * Certain countries only: One or more documents showing the ministerial decree legalizing the company's establishment.
             */
            company_ministerial_decree?: Documents.CompanyMinisterialDecree;

            /**
             * One or more documents that demonstrate proof of a company's registration with the appropriate local authorities.
             */
            company_registration_verification?: Documents.CompanyRegistrationVerification;

            /**
             * One or more documents that demonstrate proof of a company's tax ID.
             */
            company_tax_id_verification?: Documents.CompanyTaxIdVerification;

            /**
             * A document verifying the business.
             */
            primary_verification?: Documents.PrimaryVerification;

            /**
             * One or more documents that demonstrate proof of address.
             */
            proof_of_address?: Documents.ProofOfAddress;

            /**
             * One or more documents that demonstrate proof of business presence.
             */
            proof_of_business_presence?: Documents.ProofOfBusinessPresence;

            /**
             * One or more documents that demonstrate proof of ultimate beneficial ownership.
             */
            proof_of_registration?: Documents.ProofOfRegistration;

            /**
             * One or more documents that demonstrate proof of ultimate beneficial ownership.
             */
            proof_of_ultimate_beneficial_ownership?: Documents.ProofOfUltimateBeneficialOwnership;
          }

          export interface IdNumber {
            /**
             * The registrar of the ID number (Only valid for DE ID number types).
             */
            registrar?: string;

            /**
             * Open Enum. The ID number type of a business entity.
             */
            type: IdNumber.Type;

            /**
             * The value of the ID number.
             */
            value: string;
          }

          export interface MonthlyEstimatedRevenue {
            /**
             * A non-negative integer representing the amount in the smallest currency unit.
             */
            amount?: V2Amount;
          }

          export interface RegistrationDate {
            /**
             * The day of registration, between 1 and 31.
             */
            day: number;

            /**
             * The month of registration, between 1 and 12.
             */
            month: number;

            /**
             * The four-digit year of registration.
             */
            year: number;
          }

          export interface ScriptAddresses {
            /**
             * Kana Address.
             */
            kana?: ScriptAddresses.Kana;

            /**
             * Kanji Address.
             */
            kanji?: ScriptAddresses.Kanji;
          }

          export interface ScriptNames {
            /**
             * Chinese name. The registered name can't exceed 32 characters.
             */
            chinese?: ScriptNames.Chinese;

            /**
             * Kana name.
             */
            kana?: ScriptNames.Kana;

            /**
             * Kanji name.
             */
            kanji?: ScriptNames.Kanji;
          }

          export type Structure =
            | 'cooperative'
            | 'free_zone_establishment'
            | 'free_zone_llc'
            | 'governmental_unit'
            | 'government_instrumentality'
            | 'incorporated_association'
            | 'incorporated_non_profit'
            | 'incorporated_partnership'
            | 'limited_liability_partnership'
            | 'llc'
            | 'multi_member_llc'
            | 'private_company'
            | 'private_corporation'
            | 'private_partnership'
            | 'public_company'
            | 'public_corporation'
            | 'public_listed_corporation'
            | 'public_partnership'
            | 'registered_charity'
            | 'single_member_llc'
            | 'sole_establishment'
            | 'sole_proprietorship'
            | 'tax_exempt_government_instrumentality'
            | 'trust'
            | 'unincorporated_association'
            | 'unincorporated_non_profit'
            | 'unincorporated_partnership'
            | OtherString;

          export namespace AdditionalAddress {
            export type Purpose =
              | 'administrative'
              | 'physical'
              | 'principal_place_of_business';
          }

          export namespace Documents {
            export interface BankAccountOwnershipVerification {
              /**
               * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
               */
              files: Array<string>;

              /**
               * The format of the document. Currently supports `files` only.
               */
              type: BankAccountOwnershipVerification.Type;
            }

            export interface CompanyLicense {
              /**
               * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
               */
              files: Array<string>;

              /**
               * The format of the document. Currently supports `files` only.
               */
              type: CompanyLicense.Type;
            }

            export interface CompanyMemorandumOfAssociation {
              /**
               * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
               */
              files: Array<string>;

              /**
               * The format of the document. Currently supports `files` only.
               */
              type: CompanyMemorandumOfAssociation.Type;
            }

            export interface CompanyMinisterialDecree {
              /**
               * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
               */
              files: Array<string>;

              /**
               * The format of the document. Currently supports `files` only.
               */
              type: CompanyMinisterialDecree.Type;
            }

            export interface CompanyRegistrationVerification {
              /**
               * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
               */
              files: Array<string>;

              /**
               * The format of the document. Currently supports `files` only.
               */
              type: CompanyRegistrationVerification.Type;
            }

            export interface CompanyTaxIdVerification {
              /**
               * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
               */
              files: Array<string>;

              /**
               * The format of the document. Currently supports `files` only.
               */
              type: CompanyTaxIdVerification.Type;
            }

            export interface PrimaryVerification {
              /**
               * The [file upload](https://docs.stripe.com/api/files/create) tokens referring to each side of the document.
               */
              front_back: PrimaryVerification.FrontBack;

              /**
               * The format of the verification document. Currently supports `front_back` only.
               */
              type: PrimaryVerification.Type;
            }

            export interface ProofOfAddress {
              /**
               * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
               */
              files: Array<string>;

              /**
               * The format of the document. Currently supports `files` only.
               */
              type: ProofOfAddress.Type;
            }

            export interface ProofOfBusinessPresence {
              /**
               * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
               */
              files: Array<string>;

              /**
               * The format of the document. Currently supports `files` only.
               */
              type: ProofOfBusinessPresence.Type;
            }

            export interface ProofOfRegistration {
              /**
               * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
               */
              files: Array<string>;

              /**
               * Person that is signing the document.
               */
              signer?: ProofOfRegistration.Signer;

              /**
               * The format of the document. Currently supports `files` only.
               */
              type: ProofOfRegistration.Type;
            }

            export interface ProofOfUltimateBeneficialOwnership {
              /**
               * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
               */
              files: Array<string>;

              /**
               * Person that is signing the document.
               */
              signer?: ProofOfUltimateBeneficialOwnership.Signer;

              /**
               * The format of the document. Currently supports `files` only.
               */
              type: ProofOfUltimateBeneficialOwnership.Type;
            }

            export namespace BankAccountOwnershipVerification {
              export type Type = 'files' | OtherString;
            }

            export namespace CompanyLicense {
              export type Type = 'files' | OtherString;
            }

            export namespace CompanyMemorandumOfAssociation {
              export type Type = 'files' | OtherString;
            }

            export namespace CompanyMinisterialDecree {
              export type Type = 'files' | OtherString;
            }

            export namespace CompanyRegistrationVerification {
              export type Type = 'files' | OtherString;
            }

            export namespace CompanyTaxIdVerification {
              export type Type = 'files' | OtherString;
            }

            export namespace PrimaryVerification {
              export interface FrontBack {
                /**
                 * A [file upload](https://docs.stripe.com/api/files/create) token representing the back of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.
                 */
                back?: string;

                /**
                 * A [file upload](https://docs.stripe.com/api/files/create) token representing the front of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.
                 */
                front?: string;
              }

              export type Type = 'front_back' | OtherString;
            }

            export namespace ProofOfAddress {
              export type Type = 'files' | OtherString;
            }

            export namespace ProofOfBusinessPresence {
              export type Type = 'files' | OtherString;
            }

            export namespace ProofOfRegistration {
              export interface Signer {
                /**
                 * Person signing the document.
                 */
                person: string;
              }

              export type Type = 'files' | OtherString;
            }

            export namespace ProofOfUltimateBeneficialOwnership {
              export interface Signer {
                /**
                 * Person signing the document.
                 */
                person: string;
              }

              export type Type = 'files' | OtherString;
            }
          }

          export namespace IdNumber {
            export type Type =
              | 'ae_crn'
              | 'ae_vat'
              | 'ag_tin'
              | 'ao_nif'
              | 'ar_cuit'
              | 'at_fn'
              | 'at_stn'
              | 'at_vat'
              | 'au_abn'
              | 'au_acn'
              | 'au_in'
              | 'au_wpn'
              | 'az_tin'
              | 'ba_pib'
              | 'bd_etin'
              | 'be_cbe'
              | 'be_vat'
              | 'bg_uic'
              | 'bg_vat'
              | 'bj_ifu'
              | 'br_cnpj'
              | 'ca_cn'
              | 'ca_crarr'
              | 'ca_gst_hst'
              | 'ca_neq'
              | 'ca_qst'
              | 'ca_rid'
              | 'ch_chid'
              | 'ch_uid'
              | 'cl_rut'
              | 'cn_uscc'
              | 'cr_cpj'
              | 'cr_nite'
              | 'cy_he'
              | 'cy_tic'
              | 'cy_vat'
              | 'cz_dic'
              | 'cz_ico'
              | 'cz_vat'
              | 'de_hrn'
              | 'de_stn'
              | 'de_vat'
              | 'dk_cvr'
              | 'dk_vat'
              | 'do_rcn'
              | 'dz_nif'
              | 'ee_rk'
              | 'ee_vat'
              | 'es_cif'
              | 'es_vat'
              | 'et_tin'
              | 'fi_vat'
              | 'fi_yt'
              | 'fr_rna'
              | 'fr_siren'
              | 'fr_vat'
              | 'gb_crn'
              | 'gb_vat'
              | 'ge_tin'
              | 'gi_crn'
              | 'gi_vat'
              | 'gr_afm'
              | 'gr_gemi'
              | 'gr_vat'
              | 'gt_nit'
              | 'hk_br'
              | 'hk_cr'
              | 'hr_mbs'
              | 'hr_oib'
              | 'hr_vat'
              | 'hu_cjs'
              | 'hu_tin'
              | 'hu_vat'
              | 'id_npwp'
              | 'ie_crn'
              | 'ie_trn'
              | 'ie_vat'
              | 'il_tin'
              | 'il_vat'
              | 'in_gst'
              | 'in_pan'
              | 'is_kt'
              | 'it_rea'
              | 'it_vat'
              | 'jp_cn'
              | 'kh_tin'
              | 'kr_brn'
              | 'kz_bin'
              | 'la_tin'
              | 'lc_tin'
              | 'li_uid'
              | 'li_vat'
              | 'lt_ccrn'
              | 'lt_vat'
              | 'lu_nif'
              | 'lu_rcs'
              | 'lu_vat'
              | 'lv_urn'
              | 'lv_vat'
              | 'md_cf'
              | 'mg_nif'
              | 'mk_edb'
              | 'mt_crn'
              | 'mt_tin'
              | 'mt_vat'
              | 'mu_vat'
              | 'mx_rfc'
              | 'my_brn'
              | 'my_coid'
              | 'my_itn'
              | 'my_sst'
              | 'mz_nuit'
              | 'ne_tin'
              | 'nl_kvk'
              | 'nl_rsin'
              | 'nl_vat'
              | 'no_orgnr'
              | 'nz_bn'
              | 'nz_ird'
              | 'om_tin'
              | 'pe_ruc'
              | 'pk_ntn'
              | 'pl_nip'
              | 'pl_regon'
              | 'pl_vat'
              | 'pt_vat'
              | 'qa_tin'
              | 'ro_cui'
              | 'ro_orc'
              | 'ro_vat'
              | 'rw_tin'
              | 'sa_crn'
              | 'sa_tin'
              | 'se_orgnr'
              | 'se_vat'
              | 'sg_uen'
              | 'si_msp'
              | 'si_tin'
              | 'si_vat'
              | 'sk_dic'
              | 'sk_ico'
              | 'sk_vat'
              | 'sm_coe'
              | 'th_crn'
              | 'th_prn'
              | 'th_tin'
              | 'tr_tin'
              | 'tt_bir'
              | 'tt_vat'
              | 'us_ein'
              | 'vn_tin'
              | OtherString;
          }

          export namespace ScriptAddresses {
            export interface Kana {
              /**
               * City, district, suburb, town, or village.
               */
              city?: string;

              /**
               * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
               */
              country?: string;

              /**
               * Address line 1 (e.g., street, PO Box, or company name).
               */
              line1?: string;

              /**
               * Address line 2 (e.g., apartment, suite, unit, or building).
               */
              line2?: string;

              /**
               * ZIP or postal code.
               */
              postal_code?: string;

              /**
               * State, county, province, or region.
               */
              state?: string;

              /**
               * Town or district.
               */
              town?: string;
            }

            export interface Kanji {
              /**
               * City, district, suburb, town, or village.
               */
              city?: string;

              /**
               * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
               */
              country?: string;

              /**
               * Address line 1 (e.g., street, PO Box, or company name).
               */
              line1?: string;

              /**
               * Address line 2 (e.g., apartment, suite, unit, or building).
               */
              line2?: string;

              /**
               * ZIP or postal code.
               */
              postal_code?: string;

              /**
               * State, county, province, or region.
               */
              state?: string;

              /**
               * Town or district.
               */
              town?: string;
            }
          }

          export namespace ScriptNames {
            export interface Chinese {
              /**
               * Registered name of the business.
               */
              registered_name?: string;
            }

            export interface Kana {
              /**
               * Registered name of the business.
               */
              registered_name?: string;
            }

            export interface Kanji {
              /**
               * Registered name of the business.
               */
              registered_name?: string;
            }
          }
        }

        export namespace Individual {
          export interface AdditionalAddress {
            /**
             * City, district, suburb, town, or village.
             */
            city?: string;

            /**
             * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
             */
            country?: string;

            /**
             * Address line 1 (e.g., street, PO Box, or company name).
             */
            line1?: string;

            /**
             * Address line 2 (e.g., apartment, suite, unit, or building).
             */
            line2?: string;

            /**
             * ZIP or postal code.
             */
            postal_code?: string;

            /**
             * Purpose of additional address.
             */
            purpose: 'registered';

            /**
             * State, county, province, or region.
             */
            state?: string;

            /**
             * Town or district.
             */
            town?: string;
          }

          export interface AdditionalName {
            /**
             * The person's full name.
             */
            full_name?: string;

            /**
             * The person's first or given name.
             */
            given_name?: string;

            /**
             * The purpose or type of the additional name.
             */
            purpose: AdditionalName.Purpose;

            /**
             * The person's last or family name.
             */
            surname?: string;
          }

          export interface Address {
            /**
             * City, district, suburb, town, or village.
             */
            city?: string;

            /**
             * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
             */
            country?: string;

            /**
             * Address line 1 (e.g., street, PO Box, or company name).
             */
            line1?: string;

            /**
             * Address line 2 (e.g., apartment, suite, unit, or building).
             */
            line2?: string;

            /**
             * ZIP or postal code.
             */
            postal_code?: string;

            /**
             * State, county, province, or region.
             */
            state?: string;

            /**
             * Town or district.
             */
            town?: string;
          }

          export interface DateOfBirth {
            /**
             * The day of the birth.
             */
            day: number;

            /**
             * The month of birth.
             */
            month: number;

            /**
             * The year of birth.
             */
            year: number;
          }

          export interface Documents {
            /**
             * One or more documents that demonstrate proof that this person is authorized to represent the company.
             */
            company_authorization?: Documents.CompanyAuthorization;

            /**
             * One or more documents showing the person's passport page with photo and personal data.
             */
            passport?: Documents.Passport;

            /**
             * An identifying document showing the person's name, either a passport or local ID card.
             */
            primary_verification?: Documents.PrimaryVerification;

            /**
             * A document showing address, either a passport, local ID card, or utility bill from a well-known utility company.
             */
            secondary_verification?: Documents.SecondaryVerification;

            /**
             * One or more documents showing the person's visa required for living in the country where they are residing.
             */
            visa?: Documents.Visa;
          }

          export interface IdNumber {
            /**
             * The ID number type of an individual.
             */
            type: IdNumber.Type;

            /**
             * The value of the ID number.
             */
            value: string;
          }

          export type LegalGender = 'female' | 'male' | OtherString;

          export type PoliticalExposure = 'existing' | 'none' | OtherString;

          export interface Relationship {
            /**
             * Whether the person is a director of the account's identity. Directors are typically members of the governing board of the company, or responsible for ensuring the company meets its regulatory obligations.
             */
            director?: boolean;

            /**
             * Whether the person has significant responsibility to control, manage, or direct the organization.
             */
            executive?: boolean;

            /**
             * Whether the person is an owner of the account's identity.
             */
            owner?: boolean;

            /**
             * The percent owned by the person of the account's legal entity.
             */
            percent_ownership?: Decimal;

            /**
             * The person's title (e.g., CEO, Support Engineer).
             */
            title?: string;
          }

          export interface ScriptAddresses {
            /**
             * Kana Address.
             */
            kana?: ScriptAddresses.Kana;

            /**
             * Kanji Address.
             */
            kanji?: ScriptAddresses.Kanji;
          }

          export interface ScriptNames {
            /**
             * Persons name in Chinese script. The surname and given name combined can't exceed 32 characters.
             */
            chinese?: ScriptNames.Chinese;

            /**
             * Persons name in kana script.
             */
            kana?: ScriptNames.Kana;

            /**
             * Persons name in kanji script.
             */
            kanji?: ScriptNames.Kanji;
          }

          export namespace AdditionalName {
            export type Purpose = 'alias' | 'maiden';
          }

          export namespace Documents {
            export interface CompanyAuthorization {
              /**
               * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
               */
              files: Array<string>;

              /**
               * The format of the document. Currently supports `files` only.
               */
              type: CompanyAuthorization.Type;
            }

            export interface Passport {
              /**
               * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
               */
              files: Array<string>;

              /**
               * The format of the document. Currently supports `files` only.
               */
              type: Passport.Type;
            }

            export interface PrimaryVerification {
              /**
               * The [file upload](https://docs.stripe.com/api/files/create) tokens referring to each side of the document.
               */
              front_back: PrimaryVerification.FrontBack;

              /**
               * The format of the verification document. Currently supports `front_back` only.
               */
              type: PrimaryVerification.Type;
            }

            export interface SecondaryVerification {
              /**
               * The [file upload](https://docs.stripe.com/api/files/create) tokens referring to each side of the document.
               */
              front_back: SecondaryVerification.FrontBack;

              /**
               * The format of the verification document. Currently supports `front_back` only.
               */
              type: SecondaryVerification.Type;
            }

            export interface Visa {
              /**
               * One or more document IDs returned by a [file upload](https://docs.stripe.com/api/files/create) with a purpose value of `account_requirement`.
               */
              files: Array<string>;

              /**
               * The format of the document. Currently supports `files` only.
               */
              type: Visa.Type;
            }

            export namespace CompanyAuthorization {
              export type Type = 'files' | OtherString;
            }

            export namespace Passport {
              export type Type = 'files' | OtherString;
            }

            export namespace PrimaryVerification {
              export interface FrontBack {
                /**
                 * A [file upload](https://docs.stripe.com/api/files/create) token representing the back of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.
                 */
                back?: string;

                /**
                 * A [file upload](https://docs.stripe.com/api/files/create) token representing the front of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.
                 */
                front?: string;
              }

              export type Type = 'front_back' | OtherString;
            }

            export namespace SecondaryVerification {
              export interface FrontBack {
                /**
                 * A [file upload](https://docs.stripe.com/api/files/create) token representing the back of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.
                 */
                back?: string;

                /**
                 * A [file upload](https://docs.stripe.com/api/files/create) token representing the front of the verification document. The purpose of the uploaded file should be 'identity_document'. The uploaded file needs to be a color image (smaller than 8,000px by 8,000px), in JPG, PNG, or PDF format, and less than 10 MB in size.
                 */
                front?: string;
              }

              export type Type = 'front_back' | OtherString;
            }

            export namespace Visa {
              export type Type = 'files' | OtherString;
            }
          }

          export namespace IdNumber {
            export type Type =
              | 'ae_eid'
              | 'ae_pp'
              | 'al_pp'
              | 'am_pp'
              | 'ao_nif'
              | 'ar_cuil'
              | 'ar_dni'
              | 'ar_pp'
              | 'at_pp'
              | 'at_stn'
              | 'au_pp'
              | 'az_pin'
              | 'az_pp'
              | 'az_tin'
              | 'bd_brc'
              | 'bd_etin'
              | 'bd_nid'
              | 'bd_pp'
              | 'be_nrn'
              | 'be_pp'
              | 'bg_pp'
              | 'bg_ucn'
              | 'bh_pp'
              | 'bj_pp'
              | 'bn_nric'
              | 'bo_pp'
              | 'br_cpf'
              | 'br_pp'
              | 'br_rg'
              | 'bs_pp'
              | 'bs_tin'
              | 'by_pp'
              | 'ca_pp'
              | 'ca_sin'
              | 'ch_oasi'
              | 'ch_pp'
              | 'ci_pp'
              | 'cl_pp'
              | 'cl_rut'
              | 'cm_pp'
              | 'cn_pp'
              | 'cn_ric'
              | 'cn_tp'
              | 'co_nuip'
              | 'co_pp'
              | 'cr_ci'
              | 'cr_cpf'
              | 'cr_dimex'
              | 'cr_nite'
              | 'cr_pp'
              | 'cy_pp'
              | 'cy_tic'
              | 'cz_dic'
              | 'cz_pp'
              | 'cz_rc'
              | 'de_pp'
              | 'de_stn'
              | 'dk_cpr'
              | 'dk_pp'
              | 'do_cie'
              | 'do_pp'
              | 'do_rcn'
              | 'dz_pp'
              | 'ec_ci'
              | 'ec_pp'
              | 'ee_ik'
              | 'ee_pp'
              | 'eg_pp'
              | 'es_nif'
              | 'es_pp'
              | 'et_tin'
              | 'fi_hetu'
              | 'fi_pp'
              | 'fr_nir'
              | 'fr_pp'
              | 'fr_spi'
              | 'ga_nif'
              | 'gb_nino'
              | 'gb_pp'
              | 'ge_pp'
              | 'gh_pp'
              | 'gr_afm'
              | 'gr_pp'
              | 'gt_cui'
              | 'gt_nit'
              | 'gt_pp'
              | 'hk_id'
              | 'hk_pp'
              | 'hn_dni'
              | 'hn_pp'
              | 'hr_oib'
              | 'hr_pp'
              | 'ht_pp'
              | 'hu_ad'
              | 'hu_pp'
              | 'id_nik'
              | 'id_pp'
              | 'ie_pp'
              | 'ie_ppsn'
              | 'il_pp'
              | 'in_pan'
              | 'in_pp'
              | 'iq_pp'
              | 'is_kt'
              | 'is_pp'
              | 'it_cf'
              | 'it_pp'
              | 'je_pp'
              | 'jm_pp'
              | 'jo_pp'
              | 'jp_inc'
              | 'jp_pp'
              | 'ke_pin'
              | 'ke_pp'
              | 'kr_pp'
              | 'kw_pp'
              | 'kz_iin'
              | 'kz_pp'
              | 'lb_pp'
              | 'li_peid'
              | 'li_pp'
              | 'lk_pp'
              | 'lt_ak'
              | 'lt_pp'
              | 'lu_nif'
              | 'lu_pp'
              | 'lv_pk'
              | 'lv_pp'
              | 'ma_pp'
              | 'md_cf'
              | 'md_pp'
              | 'mg_nif'
              | 'mk_pin'
              | 'mk_pp'
              | 'mm_pp'
              | 'mn_pp'
              | 'mt_pp'
              | 'mu_pp'
              | 'mx_curp'
              | 'mx_pp'
              | 'mx_rfc'
              | 'my_nric'
              | 'my_pp'
              | 'mz_nuit'
              | 'ng_nin'
              | 'ng_pp'
              | 'nl_bsn'
              | 'nl_pp'
              | 'no_nin'
              | 'no_pp'
              | 'np_pp'
              | 'nz_ird'
              | 'nz_pp'
              | 'pa_pp'
              | 'pe_dni'
              | 'pe_pp'
              | 'ph_pp'
              | 'pk_cnic'
              | 'pk_pp'
              | 'pk_snic'
              | 'pl_pesel'
              | 'pl_pp'
              | 'pr_pp'
              | 'ps_pp'
              | 'pt_nif'
              | 'pt_pp'
              | 'py_ci'
              | 'py_pp'
              | 'ro_cnp'
              | 'ro_pp'
              | 'rs_jmbg'
              | 'rs_pp'
              | 'ru_pp'
              | 'rw_tin'
              | 'sa_pp'
              | 'sa_ptin'
              | 'sa_tin'
              | 'se_pin'
              | 'se_pp'
              | 'sg_fin'
              | 'sg_nric'
              | 'sg_pp'
              | 'si_pp'
              | 'si_ptin'
              | 'sk_dic'
              | 'sk_pp'
              | 'sv_pp'
              | 'th_lc'
              | 'th_pin'
              | 'th_pp'
              | 'tn_pp'
              | 'tr_pp'
              | 'tr_tin'
              | 'tt_bir'
              | 'tw_pp'
              | 'ua_pp'
              | 'ug_pp'
              | 'us_itin'
              | 'us_itin_last_4'
              | 'us_pp'
              | 'us_ssn'
              | 'us_ssn_last_4'
              | 'uy_dni'
              | 'uy_pp'
              | 'uz_pp'
              | 'uz_tin'
              | 've_pp'
              | 'vn_pp'
              | 'za_id'
              | 'za_pp'
              | OtherString;
          }

          export namespace ScriptAddresses {
            export interface Kana {
              /**
               * City, district, suburb, town, or village.
               */
              city?: string;

              /**
               * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
               */
              country?: string;

              /**
               * Address line 1 (e.g., street, PO Box, or company name).
               */
              line1?: string;

              /**
               * Address line 2 (e.g., apartment, suite, unit, or building).
               */
              line2?: string;

              /**
               * ZIP or postal code.
               */
              postal_code?: string;

              /**
               * State, county, province, or region.
               */
              state?: string;

              /**
               * Town or district.
               */
              town?: string;
            }

            export interface Kanji {
              /**
               * City, district, suburb, town, or village.
               */
              city?: string;

              /**
               * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
               */
              country?: string;

              /**
               * Address line 1 (e.g., street, PO Box, or company name).
               */
              line1?: string;

              /**
               * Address line 2 (e.g., apartment, suite, unit, or building).
               */
              line2?: string;

              /**
               * ZIP or postal code.
               */
              postal_code?: string;

              /**
               * State, county, province, or region.
               */
              state?: string;

              /**
               * Town or district.
               */
              town?: string;
            }
          }

          export namespace ScriptNames {
            export interface Chinese {
              /**
               * The person's first or given name.
               */
              given_name?: string;

              /**
               * The person's last or family name.
               */
              surname?: string;
            }

            export interface Kana {
              /**
               * The person's first or given name.
               */
              given_name?: string;

              /**
               * The person's last or family name.
               */
              surname?: string;
            }

            export interface Kanji {
              /**
               * The person's first or given name.
               */
              given_name?: string;

              /**
               * The person's last or family name.
               */
              surname?: string;
            }
          }
        }
      }
    }
  }
}
export namespace V2 {
  export namespace Core {
    export interface AccountListParams {
      /**
       * Filter only accounts that have all of the configurations specified. If omitted, returns all accounts regardless of which configurations they have.
       */
      applied_configurations?: Array<AccountListParams.AppliedConfiguration>;

      /**
       * Filter by whether the account is closed. If omitted, returns only Accounts that are not closed.
       */
      closed?: boolean;

      /**
       * The maximum number of items returned by the list request.
       */
      limit?: number;
    }

    export namespace AccountListParams {
      export type AppliedConfiguration =
        | 'customer'
        | 'merchant'
        | 'recipient'
        | 'money_manager';
    }
  }
}
export namespace V2 {
  export namespace Core {
    export interface AccountCloseParams {
      /**
       * Configurations on the Account to be closed. All configurations on the Account must be passed in for this request to succeed.
       */
      applied_configurations?: Array<AccountCloseParams.AppliedConfiguration>;
    }

    export namespace AccountCloseParams {
      export type AppliedConfiguration =
        | 'customer'
        | 'merchant'
        | 'recipient'
        | 'money_manager';
    }
  }
}
export namespace V2 {
  export namespace Core {
    export interface AccountRejectParams {
      /**
       * The reason for rejecting the Account. Repeated requests replace the previously recorded reason.
       */
      reason: AccountRejectParams.Reason;

      /**
       * Additional fields to include in the response.
       */
      include?: Array<AccountRejectParams.Include>;

      /**
       * Operations that remain unaffected by the rejection. Repeated requests replace the previous set; omitting this field clears any preserved operations.
       */
      preserve_operations?: Array<AccountRejectParams.PreserveOperation>;
    }

    export namespace AccountRejectParams {
      export type Reason =
        | 'credit'
        | 'fraud_no_intent_to_fulfill'
        | 'fraud_other'
        | 'fraud_payment_method_casher'
        | 'fraud_payment_method_tester'
        | 'other'
        | 'terms_of_service'
        | OtherString;

      export type Include =
        | 'configuration.customer'
        | 'configuration.merchant'
        | 'configuration.recipient'
        | 'configuration.money_manager'
        | 'defaults'
        | 'future_requirements'
        | 'identity'
        | 'requirements';

      export type PreserveOperation = 'payouts' | OtherString;
    }
  }
}
export namespace V2 {
  export namespace Core {
    export interface AccountUnrejectParams {
      /**
       * Additional fields to include in the response.
       */
      include?: Array<AccountUnrejectParams.Include>;
    }

    export namespace AccountUnrejectParams {
      export type Include =
        | 'configuration.customer'
        | 'configuration.merchant'
        | 'configuration.recipient'
        | 'configuration.money_manager'
        | 'defaults'
        | 'future_requirements'
        | 'identity'
        | 'requirements';
    }
  }
}
