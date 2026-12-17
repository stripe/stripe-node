// File generated from our OpenAPI spec

import {StripeResource} from '../../../StripeResource.js';
import {V2Amount} from './../V2Amounts.js';
import {Address, OtherString, MetadataParam, Decimal} from '../../../shared.js';
import {RequestOptions, Response} from '../../../lib.js';

export class AccountTokenResource extends StripeResource {
  /**
   * Create an account token with a publishable key and pass it to the Accounts v2 API to
   * create or update an account without its data touching your server.
   * Learn more about [account tokens](https://docs.stripe.com/connect/account-tokens).
   * In live mode, you must create account tokens using a live publishable key.
   * In a sandbox, you can create account tokens with secret or publishable keys.
   * @throws Stripe.RateLimitError
   */
  create(
    params?: V2.Core.AccountTokenCreateParams,
    options?: RequestOptions
  ): Promise<Response<AccountToken>> {
    return this._makeRequest(
      'POST',
      '/v2/core/account_tokens',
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
      }
    ) as any;
  }
  /**
   * Retrieves an Account Token.
   * @throws Stripe.RateLimitError
   */
  retrieve(
    id: string,
    params?: V2.Core.AccountTokenRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<AccountToken>> {
    return this._makeRequest(
      'GET',
      `/v2/core/account_tokens/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
}
export interface AccountToken {
  /**
   * Unique identifier for the token.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value of the object field.
   */
  object: 'v2.core.account_token';

  /**
   * Time at which the token was created. Represented as a RFC 3339 date & time UTC value in millisecond precision, for example: 2022-09-18T13:22:18.123Z.
   */
  created: string;

  /**
   * Time at which the token will expire.
   */
  expires_at: string;

  /**
   * Has the value `true` if the token exists in live mode or the value `false` if the object exists in test mode.
   */
  livemode: boolean;

  /**
   * Determines if the token has already been used (tokens can only be used once).
   */
  used: boolean;
}
export namespace V2 {
  export namespace Core {
    export interface AccountTokenCreateParams {
      /**
       * The primary contact email address for the Account.
       */
      contact_email?: string;

      /**
       * The default contact phone for the Account.
       */
      contact_phone?: string;

      /**
       * A descriptive name for the Account. This name will be surfaced in the Stripe Dashboard and on any invoices sent to the Account.
       */
      display_name?: string;

      /**
       * Information about the company, individual, and business represented by the Account.
       */
      identity?: AccountTokenCreateParams.Identity;
    }

    export namespace AccountTokenCreateParams {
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
         * The entity type.
         */
        entity_type?: Identity.EntityType;

        /**
         * Information about the person represented by the account.
         */
        individual?: Identity.Individual;
      }

      export namespace Identity {
        export interface Attestations {
          /**
           * This hash is used to attest that the directors information provided to Stripe is both current and correct; IP, date, and User Agent are expanded by Stripe.
           */
          directorship_declaration?: Attestations.DirectorshipDeclaration;

          /**
           * This hash is used to attest that the beneficial owner information provided to Stripe is both current and correct; IP, date, and User Agent are expanded by Stripe.
           */
          ownership_declaration?: Attestations.OwnershipDeclaration;

          /**
           * Attestation that all Persons with a specific Relationship value have been provided.
           */
          persons_provided?: Attestations.PersonsProvided;

          /**
           * This hash is used to attest that the representative is authorized to act as the representative of their legal entity; IP, date, and User Agent are expanded by Stripe.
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
           * A detailed description of the business's compliance and anti-money laundering controls and practices.
           */
          compliance_screening_description?: string;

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
             * A boolean indicating if the directors information has been attested.
             */
            attested?: boolean;
          }

          export interface OwnershipDeclaration {
            /**
             * A boolean indicating if the beneficial owner information has been attested.
             */
            attested?: boolean;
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
             * A boolean indicating if the representative is authorized to act as the representative of their legal entity.
             */
            attested?: boolean;
          }

          export interface TermsOfService {
            /**
             * Details on the Account's acceptance of the [Stripe Services Agreement]; IP, date, and User Agent are expanded by Stripe.
             */
            account?: TermsOfService.Account;

            /**
             * Details on the Account's acceptance of Issuing-specific terms of service.
             */
            card_creator?: TermsOfService.CardCreator;

            /**
             * Details on the Account's acceptance of Crypto-specific terms of service; IP, date, and User Agent are expanded by Stripe.
             */
            crypto_money_manager?: TermsOfService.CryptoMoneyManager;

            /**
             * Details on the Account's acceptance of Treasury-specific terms of service; IP, date, and User Agent are expanded by Stripe.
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
               * The boolean value indicating if the terms of service have been accepted.
               */
              shown_and_accepted?: boolean;
            }

            export interface CardCreator {
              /**
               * Terms of service acceptances to create cards for commercial issuing use cases.
               */
              commercial?: CardCreator.Commercial;
            }

            export interface CryptoMoneyManager {
              /**
               * The boolean value indicating if the terms of service have been accepted.
               */
              shown_and_accepted?: boolean;
            }

            export interface MoneyManager {
              /**
               * The boolean value indicating if the terms of service have been accepted.
               */
              shown_and_accepted?: boolean;
            }

            export namespace CardCreator {
              export interface Commercial {
                /**
                 * Terms of service acceptances for Stripe commercial card issuing.
                 */
                account_holder?: Commercial.AccountHolder;

                /**
                 * Terms of service acceptances for commercial issuing cards with Celtic as BIN sponsor.
                 */
                celtic?: Commercial.Celtic;

                /**
                 * Terms of service acceptances for commercial issuing cards with Cross River Bank as BIN sponsor.
                 */
                cross_river_bank?: Commercial.CrossRiverBank;
              }

              export namespace Commercial {
                export interface AccountHolder {
                  /**
                   * The boolean value indicating if the terms of service have been accepted.
                   */
                  shown_and_accepted?: boolean;
                }

                export interface Celtic {
                  /**
                   * Terms of service acceptances for commercial issuing Apple Pay cards with Celtic as BIN sponsor.
                   */
                  apple_pay?: Celtic.ApplePay;

                  /**
                   * Terms of service acceptances for commercial issuing charge cards with Celtic as BIN sponsor.
                   */
                  charge_card?: Celtic.ChargeCard;

                  /**
                   * Terms of service acceptances for commercial issuing spend cards with Celtic as BIN sponsor.
                   */
                  spend_card?: Celtic.SpendCard;
                }

                export interface CrossRiverBank {
                  /**
                   * Terms of service acceptances for commercial issuing Apple Pay cards with Cross River Bank as BIN sponsor.
                   */
                  apple_pay?: CrossRiverBank.ApplePay;

                  /**
                   * Terms of service acceptances for commercial issuing charge cards with Cross River Bank as BIN sponsor.
                   */
                  charge_card?: CrossRiverBank.ChargeCard;

                  /**
                   * Terms of service acceptances for commercial issuing spend cards with Cross River Bank as BIN sponsor.
                   */
                  spend_card?: CrossRiverBank.SpendCard;
                }

                export namespace Celtic {
                  export interface ApplePay {
                    /**
                     * The boolean value indicating if the terms of service have been accepted.
                     */
                    shown_and_accepted?: boolean;
                  }

                  export interface ChargeCard {
                    /**
                     * Bank terms of service acceptance for commercial issuing charge cards with Celtic as BIN sponsor.
                     */
                    bank_terms?: ChargeCard.BankTerms;

                    /**
                     * Platform terms of service acceptance for commercial issuing charge cards with Celtic as BIN sponsor.
                     */
                    platform?: ChargeCard.Platform;
                  }

                  export interface SpendCard {
                    /**
                     * Bank terms of service acceptance for commercial issuing spend cards with Celtic as BIN sponsor.
                     */
                    bank_terms?: SpendCard.BankTerms;

                    /**
                     * Financial disclosures terms of service acceptance for commercial issuing spend cards with Celtic as BIN sponsor.
                     */
                    financing_disclosures?: SpendCard.FinancingDisclosures;

                    /**
                     * Platform terms of service acceptance for commercial issuing spend cards with Celtic as BIN sponsor.
                     */
                    platform?: SpendCard.Platform;
                  }

                  export namespace ChargeCard {
                    export interface BankTerms {
                      /**
                       * The boolean value indicating if the terms of service have been accepted.
                       */
                      shown_and_accepted?: boolean;
                    }

                    export interface Platform {
                      /**
                       * The boolean value indicating if the terms of service have been accepted.
                       */
                      shown_and_accepted?: boolean;
                    }
                  }

                  export namespace SpendCard {
                    export interface BankTerms {
                      /**
                       * The boolean value indicating if the terms of service have been accepted.
                       */
                      shown_and_accepted?: boolean;
                    }

                    export interface FinancingDisclosures {
                      /**
                       * The boolean value indicating if the terms of service have been accepted.
                       */
                      shown_and_accepted?: boolean;
                    }

                    export interface Platform {
                      /**
                       * The boolean value indicating if the terms of service have been accepted.
                       */
                      shown_and_accepted?: boolean;
                    }
                  }
                }

                export namespace CrossRiverBank {
                  export interface ApplePay {
                    /**
                     * The boolean value indicating if the terms of service have been accepted.
                     */
                    shown_and_accepted?: boolean;
                  }

                  export interface ChargeCard {
                    /**
                     * Bank terms of service acceptance for commercial issuing charge cards with Cross River Bank as BIN sponsor.
                     */
                    bank_terms?: ChargeCard.BankTerms;

                    /**
                     * Financial disclosures terms of service acceptance for commercial issuing charge cards with Cross River Bank as BIN sponsor.
                     */
                    financing_disclosures?: ChargeCard.FinancingDisclosures;

                    /**
                     * Platform terms of service acceptance for commercial issuing charge cards with Cross River Bank as BIN sponsor.
                     */
                    platform?: ChargeCard.Platform;
                  }

                  export interface SpendCard {
                    /**
                     * Bank terms of service acceptance for commercial issuing spend cards with Cross River Bank as BIN sponsor.
                     */
                    bank_terms?: SpendCard.BankTerms;

                    /**
                     * Financial disclosures terms of service acceptance for commercial issuing spend cards with Cross River Bank as BIN sponsor.
                     */
                    financing_disclosures?: SpendCard.FinancingDisclosures;
                  }

                  export namespace ChargeCard {
                    export interface BankTerms {
                      /**
                       * The boolean value indicating if the terms of service have been accepted.
                       */
                      shown_and_accepted?: boolean;
                    }

                    export interface FinancingDisclosures {
                      /**
                       * The boolean value indicating if the terms of service have been accepted.
                       */
                      shown_and_accepted?: boolean;
                    }

                    export interface Platform {
                      /**
                       * The boolean value indicating if the terms of service have been accepted.
                       */
                      shown_and_accepted?: boolean;
                    }
                  }

                  export namespace SpendCard {
                    export interface BankTerms {
                      /**
                       * The boolean value indicating if the terms of service have been accepted.
                       */
                      shown_and_accepted?: boolean;
                    }

                    export interface FinancingDisclosures {
                      /**
                       * The boolean value indicating if the terms of service have been accepted.
                       */
                      shown_and_accepted?: boolean;
                    }
                  }
                }
              }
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
              | 'ao_nif'
              | 'ar_cuit'
              | 'at_fn'
              | 'at_stn'
              | 'at_vat'
              | 'au_abn'
              | 'au_acn'
              | 'au_in'
              | 'az_tin'
              | 'bd_etin'
              | 'be_cbe'
              | 'be_vat'
              | 'bg_uic'
              | 'bg_vat'
              | 'bm_crn'
              | 'bo_tin'
              | 'br_cnpj'
              | 'bt_tpn'
              | 'ca_cn'
              | 'ca_crarr'
              | 'ca_gst_hst'
              | 'ca_neq'
              | 'ca_rid'
              | 'ch_chid'
              | 'ch_uid'
              | 'co_nit'
              | 'cr_cpj'
              | 'cr_nite'
              | 'cy_he'
              | 'cy_tic'
              | 'cy_vat'
              | 'cz_ico'
              | 'cz_vat'
              | 'de_hrn'
              | 'de_stn'
              | 'de_vat'
              | 'dk_cvr'
              | 'dk_vat'
              | 'do_rcn'
              | 'ec_ruc'
              | 'ee_rk'
              | 'ee_vat'
              | 'eg_tin'
              | 'es_cif'
              | 'es_vat'
              | 'fi_vat'
              | 'fi_yt'
              | 'fr_rna'
              | 'fr_siren'
              | 'fr_vat'
              | 'gb_crn'
              | 'gb_vat'
              | 'gh_tin'
              | 'gi_crn'
              | 'gr_afm'
              | 'gr_gemi'
              | 'gr_vat'
              | 'gt_nit'
              | 'gy_tin'
              | 'hk_br'
              | 'hk_cr'
              | 'hn_rtn'
              | 'hr_mbs'
              | 'hr_oib'
              | 'hr_vat'
              | 'hu_cjs'
              | 'hu_tin'
              | 'hu_vat'
              | 'ie_crn'
              | 'ie_trn'
              | 'ie_vat'
              | 'it_rea'
              | 'it_vat'
              | 'jm_trn'
              | 'jo_crn'
              | 'jp_cn'
              | 'ke_pin'
              | 'ky_crn'
              | 'kz_bin'
              | 'li_uid'
              | 'lk_tin'
              | 'lt_ccrn'
              | 'lt_vat'
              | 'lu_nif'
              | 'lu_rcs'
              | 'lu_vat'
              | 'lv_urn'
              | 'lv_vat'
              | 'mo_tin'
              | 'mt_crn'
              | 'mt_tin'
              | 'mt_vat'
              | 'mv_tin'
              | 'mx_rfc'
              | 'my_brn'
              | 'my_coid'
              | 'my_itn'
              | 'my_sst'
              | 'mz_nuit'
              | 'ng_tin'
              | 'nl_kvk'
              | 'nl_rsin'
              | 'nl_vat'
              | 'no_orgnr'
              | 'nz_bn'
              | 'nz_ird'
              | 'pa_ruc'
              | 'pe_ruc'
              | 'ph_tin'
              | 'pk_ntn'
              | 'pl_nip'
              | 'pl_regon'
              | 'pl_vat'
              | 'pt_vat'
              | 'py_ruc'
              | 'ro_cui'
              | 'ro_orc'
              | 'ro_vat'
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
              | 'sl_tin'
              | 'sv_nit'
              | 'th_crn'
              | 'th_prn'
              | 'th_tin'
              | 'us_ein'
              | 'uy_ruc'
              | 'vg_cn'
              | 'za_tin'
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
             * Persons name in kana script.
             */
            kana?: ScriptNames.Kana;

            /**
             * Persons name in kanji script.
             */
            kanji?: ScriptNames.Kanji;
          }

          export namespace AdditionalAddress {
            export type Purpose = 'birthplace' | 'registered';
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
              | 'ao_nif'
              | 'ar_cuil'
              | 'ar_dni'
              | 'at_stn'
              | 'az_tin'
              | 'bd_brc'
              | 'bd_etin'
              | 'bd_nid'
              | 'be_nrn'
              | 'bg_ucn'
              | 'bm_pp'
              | 'bn_nric'
              | 'bo_ci'
              | 'br_cpf'
              | 'bt_cid'
              | 'ca_sin'
              | 'ch_oasi'
              | 'cl_rut'
              | 'cn_pp'
              | 'co_nuip'
              | 'cr_ci'
              | 'cr_cpf'
              | 'cr_dimex'
              | 'cr_nite'
              | 'cy_tic'
              | 'cz_rc'
              | 'de_stn'
              | 'dk_cpr'
              | 'do_cie'
              | 'do_rcn'
              | 'ec_ci'
              | 'ee_ik'
              | 'eg_tin'
              | 'es_nif'
              | 'fi_hetu'
              | 'fr_nir'
              | 'gb_nino'
              | 'gh_pin'
              | 'gr_afm'
              | 'gt_nit'
              | 'gy_tin'
              | 'hk_id'
              | 'hn_rtn'
              | 'hr_oib'
              | 'hu_ad'
              | 'id_nik'
              | 'ie_ppsn'
              | 'is_kt'
              | 'it_cf'
              | 'jm_trn'
              | 'jo_pin'
              | 'jp_inc'
              | 'ke_pin'
              | 'ky_pp'
              | 'kz_iin'
              | 'li_peid'
              | 'lk_nic'
              | 'lt_ak'
              | 'lu_nif'
              | 'lv_pk'
              | 'mo_bir'
              | 'mt_nic'
              | 'mv_tin'
              | 'mx_rfc'
              | 'my_nric'
              | 'mz_nuit'
              | 'ng_nin'
              | 'nl_bsn'
              | 'no_nin'
              | 'nz_ird'
              | 'pa_ruc'
              | 'pe_dni'
              | 'ph_tin'
              | 'pk_cnic'
              | 'pk_snic'
              | 'pl_pesel'
              | 'pt_nif'
              | 'py_ruc'
              | 'ro_cnp'
              | 'rs_jmbg'
              | 'sa_tin'
              | 'se_pin'
              | 'sg_fin'
              | 'sg_nric'
              | 'si_pin'
              | 'sk_dic'
              | 'sv_nit'
              | 'th_lc'
              | 'th_pin'
              | 'tr_tin'
              | 'us_itin'
              | 'us_itin_last_4'
              | 'us_ssn'
              | 'us_ssn_last_4'
              | 'uy_dni'
              | 'vg_pp'
              | 'za_id'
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
    export interface AccountTokenRetrieveParams {}
  }
}
