// File generated from our OpenAPI spec

import {StripeResource} from '../../../../StripeResource.js';
import {OtherString} from '../../../../shared.js';
import {RequestOptions, V2ListPromise, Response} from '../../../../lib.js';
import {DeletedObject} from './../../../V2/DeletedObject.js';

export class OutboundRouteResource extends StripeResource {
  /**
   * Lists a page of the account's outbound routes.
   */
  list(
    params?: V2.Core.Vault.OutboundRouteListParams,
    options?: RequestOptions
  ): V2ListPromise<OutboundRoute> {
    return this._makeRequest(
      'GET',
      '/v2/core/vault/outbound_routes',
      params,
      options,
      {
        methodType: 'list',
      }
    ) as any;
  }
  /**
   * Creates an outbound route.
   */
  create(
    params: V2.Core.Vault.OutboundRouteCreateParams,
    options?: RequestOptions
  ): Promise<Response<OutboundRoute>> {
    return this._makeRequest(
      'POST',
      '/v2/core/vault/outbound_routes',
      params,
      options
    ) as any;
  }
  /**
   * Deletes an outbound route.
   */
  del(
    id: string,
    params?: V2.Core.Vault.OutboundRouteDeleteParams,
    options?: RequestOptions
  ): Promise<Response<DeletedObject>> {
    return this._makeRequest(
      'DELETE',
      `/v2/core/vault/outbound_routes/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Retrieves an outbound route by its resource ID.
   */
  retrieve(
    id: string,
    params?: V2.Core.Vault.OutboundRouteRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<OutboundRoute>> {
    return this._makeRequest(
      'GET',
      `/v2/core/vault/outbound_routes/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Updates an outbound route. Omitted fields remain unchanged.
   */
  update(
    id: string,
    params?: V2.Core.Vault.OutboundRouteUpdateParams,
    options?: RequestOptions
  ): Promise<Response<OutboundRoute>> {
    return this._makeRequest(
      'POST',
      `/v2/core/vault/outbound_routes/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
}
export interface OutboundRoute {
  /**
   * Unique identifier for the route.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value of the object field.
   */
  object: 'v2.core.vault.outbound_route';

  /**
   * The request and response body format.
   */
  content_type: OutboundRoute.ContentType;

  /**
   * Created timestamp.
   */
  created: string;

  /**
   * The destination hostname, without a scheme, port, path, or query string.
   */
  host: string;

  /**
   * Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
   */
  livemode: boolean;

  /**
   * A name for the route.
   */
  name: string;

  /**
   * The HTTP operation permitted by the route.
   */
  operation: OutboundRoute.Operation;

  /**
   * The Stripe-generated URL for making outbound requests through this route.
   */
  proxy_url: string;

  /**
   * Optional configuration to transform the route's requests.
   */
  request_handling?: OutboundRoute.RequestHandling;

  /**
   * Optional configuration to transform the destination's responses.
   */
  response_handling?: OutboundRoute.ResponseHandling;
}
export namespace OutboundRoute {
  export type ContentType = 'FORM_URLENCODED' | 'JSON' | 'XML' | OtherString;

  export interface Operation {
    /**
     * The HTTP method.
     */
    type: Operation.Type;
  }

  export interface RequestHandling {
    /**
     * Injections for the request body.
     */
    injections?: RequestHandling.Injections;
  }

  export interface ResponseHandling {
    /**
     * Response body redactions. Omit or pass an empty list to return the response unchanged.
     */
    redactions?: Array<ResponseHandling.Redaction>;
  }

  export namespace Operation {
    export type Type = 'POST' | OtherString;
  }

  export namespace RequestHandling {
    export interface Injections {
      /**
       * Card injections.
       */
      card?: Injections.Card;

      /**
       * CVC token injections.
       */
      cvc?: Injections.Cvc;

      /**
       * Network token injections.
       */
      network_token?: Injections.NetworkToken;

      /**
       * Token injections for 3D Secure.
       */
      three_d_secure?: Injections.ThreeDSecure;

      /**
       * US bank account injections.
       */
      us_bank_account?: Injections.UsBankAccount;
    }

    export namespace Injections {
      export interface Card {
        /**
         * The card's CVC.
         */
        cvc?: Card.Cvc;

        /**
         * The card's zero-padded expiration month.
         */
        expiry_month?: Card.ExpiryMonth;

        /**
         * The card's zero-padded expiration year.
         */
        expiry_year?: Card.ExpiryYear;

        /**
         * The card number.
         */
        number?: Card.Number;

        /**
         * Stripe-managed network token injections. These take precedence over card
         * injections at the same location. Stripe falls back to card details when
         * it skips token injections.
         */
        stripe_managed_network_token?: Card.StripeManagedNetworkToken;
      }

      export interface Cvc {
        /**
         * The CVC.
         */
        value?: Cvc.Value;
      }

      export interface NetworkToken {
        /**
         * Network token cryptogram injections.
         */
        cryptogram?: NetworkToken.Cryptogram;

        /**
         * The electronic commerce indicator.
         */
        electronic_commerce_indicator?: NetworkToken.ElectronicCommerceIndicator;

        /**
         * The network token's zero-padded expiration month.
         */
        expiry_month?: NetworkToken.ExpiryMonth;

        /**
         * The network token's zero-padded expiration year.
         */
        expiry_year?: NetworkToken.ExpiryYear;

        /**
         * The network token number.
         */
        number?: NetworkToken.Number;

        /**
         * Whether to require a valid cryptogram. Defaults to `TRUE`.
         */
        require_cryptogram?: NetworkToken.RequireCryptogram;
      }

      export interface ThreeDSecure {
        /**
         * The authentication response.
         */
        authentication_response?: ThreeDSecure.AuthenticationResponse;

        /**
         * The cryptogram.
         */
        cryptogram?: ThreeDSecure.Cryptogram;

        /**
         * The cryptogram algorithm.
         */
        cryptogram_algorithm?: ThreeDSecure.CryptogramAlgorithm;

        /**
         * The directory response.
         */
        directory_response?: ThreeDSecure.DirectoryResponse;

        /**
         * The directory server's transaction identifier.
         */
        ds_transaction_id?: ThreeDSecure.DsTransactionId;

        /**
         * The electronic commerce indicator.
         */
        electronic_commerce_indicator?: ThreeDSecure.ElectronicCommerceIndicator;

        /**
         * The protocol version.
         */
        protocol_version?: ThreeDSecure.ProtocolVersion;
      }

      export interface UsBankAccount {
        /**
         * The bank account number.
         */
        account_number?: UsBankAccount.AccountNumber;

        /**
         * The bank routing number.
         */
        routing_number?: UsBankAccount.RoutingNumber;
      }

      export namespace Card {
        export interface Cvc {
          /**
           * Where to inject the value in the request body.
           */
          location: string;
        }

        export interface ExpiryMonth {
          /**
           * Where to inject the value in the request body.
           */
          location: string;
        }

        export interface ExpiryYear {
          /**
           * Where to inject the value in the request body.
           */
          location: string;
        }

        export interface Number {
          /**
           * Where to inject the value in the request body.
           */
          location: string;
        }

        export interface StripeManagedNetworkToken {
          /**
           * Network token cryptogram injections.
           */
          cryptogram?: StripeManagedNetworkToken.Cryptogram;

          /**
           * The electronic commerce indicator.
           */
          electronic_commerce_indicator?: StripeManagedNetworkToken.ElectronicCommerceIndicator;

          /**
           * The network token's zero-padded expiration month.
           */
          expiry_month?: StripeManagedNetworkToken.ExpiryMonth;

          /**
           * The network token's zero-padded expiration year.
           */
          expiry_year?: StripeManagedNetworkToken.ExpiryYear;

          /**
           * The network token number.
           */
          number?: StripeManagedNetworkToken.Number;

          /**
           * Whether to require a valid cryptogram. Defaults to `TRUE`.
           */
          require_cryptogram?: StripeManagedNetworkToken.RequireCryptogram;
        }

        export namespace StripeManagedNetworkToken {
          export interface Cryptogram {
            /**
             * The network token's dynamic CVC.
             */
            dynamic_cvc?: Cryptogram.DynamicCvc;

            /**
             * The full-length network token cryptogram.
             */
            token_cryptogram?: Cryptogram.TokenCryptogram;
          }

          export interface ElectronicCommerceIndicator {
            /**
             * Where to inject the value in the request body.
             */
            location: string;
          }

          export interface ExpiryMonth {
            /**
             * Where to inject the value in the request body.
             */
            location: string;
          }

          export interface ExpiryYear {
            /**
             * Where to inject the value in the request body.
             */
            location: string;
          }

          export interface Number {
            /**
             * Where to inject the value in the request body.
             */
            location: string;
          }

          export type RequireCryptogram = 'FALSE' | 'TRUE' | OtherString;

          export namespace Cryptogram {
            export interface DynamicCvc {
              /**
               * Where to inject the value in the request body.
               */
              location: string;
            }

            export interface TokenCryptogram {
              /**
               * Where to inject the value in the request body.
               */
              location: string;
            }
          }
        }
      }

      export namespace Cvc {
        export interface Value {
          /**
           * Where to inject the value in the request body.
           */
          location: string;
        }
      }

      export namespace NetworkToken {
        export interface Cryptogram {
          /**
           * The network token's dynamic CVC.
           */
          dynamic_cvc?: Cryptogram.DynamicCvc;

          /**
           * The full-length network token cryptogram.
           */
          token_cryptogram?: Cryptogram.TokenCryptogram;
        }

        export interface ElectronicCommerceIndicator {
          /**
           * Where to inject the value in the request body.
           */
          location: string;
        }

        export interface ExpiryMonth {
          /**
           * Where to inject the value in the request body.
           */
          location: string;
        }

        export interface ExpiryYear {
          /**
           * Where to inject the value in the request body.
           */
          location: string;
        }

        export interface Number {
          /**
           * Where to inject the value in the request body.
           */
          location: string;
        }

        export type RequireCryptogram = 'FALSE' | 'TRUE' | OtherString;

        export namespace Cryptogram {
          export interface DynamicCvc {
            /**
             * Where to inject the value in the request body.
             */
            location: string;
          }

          export interface TokenCryptogram {
            /**
             * Where to inject the value in the request body.
             */
            location: string;
          }
        }
      }

      export namespace ThreeDSecure {
        export interface AuthenticationResponse {
          /**
           * Where to inject the value in the request body.
           */
          location: string;
        }

        export interface Cryptogram {
          /**
           * Where to inject the value in the request body.
           */
          location: string;
        }

        export interface CryptogramAlgorithm {
          /**
           * Where to inject the value in the request body.
           */
          location: string;
        }

        export interface DirectoryResponse {
          /**
           * Where to inject the value in the request body.
           */
          location: string;
        }

        export interface DsTransactionId {
          /**
           * Where to inject the value in the request body.
           */
          location: string;
        }

        export interface ElectronicCommerceIndicator {
          /**
           * Where to inject the value in the request body.
           */
          location: string;
        }

        export interface ProtocolVersion {
          /**
           * Where to inject the value in the request body.
           */
          location: string;
        }
      }

      export namespace UsBankAccount {
        export interface AccountNumber {
          /**
           * Where to inject the value in the request body.
           */
          location: string;
        }

        export interface RoutingNumber {
          /**
           * Where to inject the value in the request body.
           */
          location: string;
        }
      }
    }
  }

  export namespace ResponseHandling {
    export interface Redaction {
      /**
       * Where to redact a value in the response body.
       */
      location: string;
    }
  }
}
export namespace V2 {
  export namespace Core {
    export namespace Vault {
      export interface OutboundRouteCreateParams {
        /**
         * The request and response body format.
         */
        content_type: OutboundRouteCreateParams.ContentType;

        /**
         * The destination hostname, without a scheme, port, path, or query string.
         */
        host: string;

        /**
         * A name for the route.
         */
        name: string;

        /**
         * The HTTP operation permitted by the route.
         */
        operation: OutboundRouteCreateParams.Operation;

        /**
         * Optional configuration to transform the route's requests.
         */
        request_handling?: OutboundRouteCreateParams.RequestHandling;

        /**
         * Optional configuration to transform the destination's responses.
         */
        response_handling?: OutboundRouteCreateParams.ResponseHandling;
      }

      export namespace OutboundRouteCreateParams {
        export type ContentType =
          | 'FORM_URLENCODED'
          | 'JSON'
          | 'XML'
          | OtherString;

        export interface Operation {
          /**
           * The HTTP method.
           */
          type: Operation.Type;
        }

        export interface RequestHandling {
          /**
           * Injections for the request body.
           */
          injections?: RequestHandling.Injections;
        }

        export interface ResponseHandling {
          /**
           * Response body redactions. Omit or pass an empty list to return the response unchanged.
           */
          redactions?: Array<ResponseHandling.Redaction>;
        }

        export namespace Operation {
          export type Type = 'POST' | OtherString;
        }

        export namespace RequestHandling {
          export interface Injections {
            /**
             * Card injections.
             */
            card?: Injections.Card;

            /**
             * CVC token injections.
             */
            cvc?: Injections.Cvc;

            /**
             * Network token injections.
             */
            network_token?: Injections.NetworkToken;

            /**
             * Token injections for 3D Secure.
             */
            three_d_secure?: Injections.ThreeDSecure;

            /**
             * US bank account injections.
             */
            us_bank_account?: Injections.UsBankAccount;
          }

          export namespace Injections {
            export interface Card {
              /**
               * The card's CVC.
               */
              cvc?: Card.Cvc;

              /**
               * The card's zero-padded expiration month.
               */
              expiry_month?: Card.ExpiryMonth;

              /**
               * The card's zero-padded expiration year.
               */
              expiry_year?: Card.ExpiryYear;

              /**
               * The card number.
               */
              number?: Card.Number;

              /**
               * Stripe-managed network token injections. These take precedence over card
               * injections at the same location. Stripe falls back to card details when
               * it skips token injections.
               */
              stripe_managed_network_token?: Card.StripeManagedNetworkToken;
            }

            export interface Cvc {
              /**
               * The CVC.
               */
              value?: Cvc.Value;
            }

            export interface NetworkToken {
              /**
               * Network token cryptogram injections.
               */
              cryptogram?: NetworkToken.Cryptogram;

              /**
               * The electronic commerce indicator.
               */
              electronic_commerce_indicator?: NetworkToken.ElectronicCommerceIndicator;

              /**
               * The network token's zero-padded expiration month.
               */
              expiry_month?: NetworkToken.ExpiryMonth;

              /**
               * The network token's zero-padded expiration year.
               */
              expiry_year?: NetworkToken.ExpiryYear;

              /**
               * The network token number.
               */
              number?: NetworkToken.Number;

              /**
               * Whether to require a valid cryptogram. Defaults to `TRUE`.
               */
              require_cryptogram?: NetworkToken.RequireCryptogram;
            }

            export interface ThreeDSecure {
              /**
               * The authentication response.
               */
              authentication_response?: ThreeDSecure.AuthenticationResponse;

              /**
               * The cryptogram.
               */
              cryptogram?: ThreeDSecure.Cryptogram;

              /**
               * The cryptogram algorithm.
               */
              cryptogram_algorithm?: ThreeDSecure.CryptogramAlgorithm;

              /**
               * The directory response.
               */
              directory_response?: ThreeDSecure.DirectoryResponse;

              /**
               * The directory server's transaction identifier.
               */
              ds_transaction_id?: ThreeDSecure.DsTransactionId;

              /**
               * The electronic commerce indicator.
               */
              electronic_commerce_indicator?: ThreeDSecure.ElectronicCommerceIndicator;

              /**
               * The protocol version.
               */
              protocol_version?: ThreeDSecure.ProtocolVersion;
            }

            export interface UsBankAccount {
              /**
               * The bank account number.
               */
              account_number?: UsBankAccount.AccountNumber;

              /**
               * The bank routing number.
               */
              routing_number?: UsBankAccount.RoutingNumber;
            }

            export namespace Card {
              export interface Cvc {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface ExpiryMonth {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface ExpiryYear {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface Number {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface StripeManagedNetworkToken {
                /**
                 * Network token cryptogram injections.
                 */
                cryptogram?: StripeManagedNetworkToken.Cryptogram;

                /**
                 * The electronic commerce indicator.
                 */
                electronic_commerce_indicator?: StripeManagedNetworkToken.ElectronicCommerceIndicator;

                /**
                 * The network token's zero-padded expiration month.
                 */
                expiry_month?: StripeManagedNetworkToken.ExpiryMonth;

                /**
                 * The network token's zero-padded expiration year.
                 */
                expiry_year?: StripeManagedNetworkToken.ExpiryYear;

                /**
                 * The network token number.
                 */
                number?: StripeManagedNetworkToken.Number;

                /**
                 * Whether to require a valid cryptogram. Defaults to `TRUE`.
                 */
                require_cryptogram?: StripeManagedNetworkToken.RequireCryptogram;
              }

              export namespace StripeManagedNetworkToken {
                export interface Cryptogram {
                  /**
                   * The network token's dynamic CVC.
                   */
                  dynamic_cvc?: Cryptogram.DynamicCvc;

                  /**
                   * The full-length network token cryptogram.
                   */
                  token_cryptogram?: Cryptogram.TokenCryptogram;
                }

                export interface ElectronicCommerceIndicator {
                  /**
                   * Where to inject the value in the request body.
                   */
                  location: string;
                }

                export interface ExpiryMonth {
                  /**
                   * Where to inject the value in the request body.
                   */
                  location: string;
                }

                export interface ExpiryYear {
                  /**
                   * Where to inject the value in the request body.
                   */
                  location: string;
                }

                export interface Number {
                  /**
                   * Where to inject the value in the request body.
                   */
                  location: string;
                }

                export type RequireCryptogram = 'FALSE' | 'TRUE' | OtherString;

                export namespace Cryptogram {
                  export interface DynamicCvc {
                    /**
                     * Where to inject the value in the request body.
                     */
                    location: string;
                  }

                  export interface TokenCryptogram {
                    /**
                     * Where to inject the value in the request body.
                     */
                    location: string;
                  }
                }
              }
            }

            export namespace Cvc {
              export interface Value {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }
            }

            export namespace NetworkToken {
              export interface Cryptogram {
                /**
                 * The network token's dynamic CVC.
                 */
                dynamic_cvc?: Cryptogram.DynamicCvc;

                /**
                 * The full-length network token cryptogram.
                 */
                token_cryptogram?: Cryptogram.TokenCryptogram;
              }

              export interface ElectronicCommerceIndicator {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface ExpiryMonth {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface ExpiryYear {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface Number {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export type RequireCryptogram = 'FALSE' | 'TRUE' | OtherString;

              export namespace Cryptogram {
                export interface DynamicCvc {
                  /**
                   * Where to inject the value in the request body.
                   */
                  location: string;
                }

                export interface TokenCryptogram {
                  /**
                   * Where to inject the value in the request body.
                   */
                  location: string;
                }
              }
            }

            export namespace ThreeDSecure {
              export interface AuthenticationResponse {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface Cryptogram {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface CryptogramAlgorithm {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface DirectoryResponse {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface DsTransactionId {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface ElectronicCommerceIndicator {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface ProtocolVersion {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }
            }

            export namespace UsBankAccount {
              export interface AccountNumber {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface RoutingNumber {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }
            }
          }
        }

        export namespace ResponseHandling {
          export interface Redaction {
            /**
             * Where to redact a value in the response body.
             */
            location: string;
          }
        }
      }
    }
  }
}
export namespace V2 {
  export namespace Core {
    export namespace Vault {
      export interface OutboundRouteRetrieveParams {}
    }
  }
}
export namespace V2 {
  export namespace Core {
    export namespace Vault {
      export interface OutboundRouteUpdateParams {
        /**
         * The request and response body format.
         */
        content_type?: OutboundRouteUpdateParams.ContentType;

        /**
         * The destination hostname, without a scheme, port, path, or query string.
         */
        host?: string;

        /**
         * A name for the route.
         */
        name?: string;

        /**
         * The HTTP operation permitted by the route.
         */
        operation?: OutboundRouteUpdateParams.Operation;

        /**
         * Replaces the entire `request_handling` configuration.
         * Pass an empty object to remove the existing configuration.
         */
        request_handling?: OutboundRouteUpdateParams.RequestHandling;

        /**
         * Replaces the entire `response_handling` configuration.
         * Pass an empty object or an empty `redactions` list to remove the existing configuration.
         */
        response_handling?: OutboundRouteUpdateParams.ResponseHandling;
      }

      export namespace OutboundRouteUpdateParams {
        export type ContentType =
          | 'FORM_URLENCODED'
          | 'JSON'
          | 'XML'
          | OtherString;

        export interface Operation {
          /**
           * The HTTP method.
           */
          type: Operation.Type;
        }

        export interface RequestHandling {
          /**
           * Injections for the request body.
           */
          injections?: RequestHandling.Injections;
        }

        export interface ResponseHandling {
          /**
           * Response body redactions. Omit or pass an empty list to return the response unchanged.
           */
          redactions?: Array<ResponseHandling.Redaction>;
        }

        export namespace Operation {
          export type Type = 'POST' | OtherString;
        }

        export namespace RequestHandling {
          export interface Injections {
            /**
             * Card injections.
             */
            card?: Injections.Card;

            /**
             * CVC token injections.
             */
            cvc?: Injections.Cvc;

            /**
             * Network token injections.
             */
            network_token?: Injections.NetworkToken;

            /**
             * Token injections for 3D Secure.
             */
            three_d_secure?: Injections.ThreeDSecure;

            /**
             * US bank account injections.
             */
            us_bank_account?: Injections.UsBankAccount;
          }

          export namespace Injections {
            export interface Card {
              /**
               * The card's CVC.
               */
              cvc?: Card.Cvc;

              /**
               * The card's zero-padded expiration month.
               */
              expiry_month?: Card.ExpiryMonth;

              /**
               * The card's zero-padded expiration year.
               */
              expiry_year?: Card.ExpiryYear;

              /**
               * The card number.
               */
              number?: Card.Number;

              /**
               * Stripe-managed network token injections. These take precedence over card
               * injections at the same location. Stripe falls back to card details when
               * it skips token injections.
               */
              stripe_managed_network_token?: Card.StripeManagedNetworkToken;
            }

            export interface Cvc {
              /**
               * The CVC.
               */
              value?: Cvc.Value;
            }

            export interface NetworkToken {
              /**
               * Network token cryptogram injections.
               */
              cryptogram?: NetworkToken.Cryptogram;

              /**
               * The electronic commerce indicator.
               */
              electronic_commerce_indicator?: NetworkToken.ElectronicCommerceIndicator;

              /**
               * The network token's zero-padded expiration month.
               */
              expiry_month?: NetworkToken.ExpiryMonth;

              /**
               * The network token's zero-padded expiration year.
               */
              expiry_year?: NetworkToken.ExpiryYear;

              /**
               * The network token number.
               */
              number?: NetworkToken.Number;

              /**
               * Whether to require a valid cryptogram. Defaults to `TRUE`.
               */
              require_cryptogram?: NetworkToken.RequireCryptogram;
            }

            export interface ThreeDSecure {
              /**
               * The authentication response.
               */
              authentication_response?: ThreeDSecure.AuthenticationResponse;

              /**
               * The cryptogram.
               */
              cryptogram?: ThreeDSecure.Cryptogram;

              /**
               * The cryptogram algorithm.
               */
              cryptogram_algorithm?: ThreeDSecure.CryptogramAlgorithm;

              /**
               * The directory response.
               */
              directory_response?: ThreeDSecure.DirectoryResponse;

              /**
               * The directory server's transaction identifier.
               */
              ds_transaction_id?: ThreeDSecure.DsTransactionId;

              /**
               * The electronic commerce indicator.
               */
              electronic_commerce_indicator?: ThreeDSecure.ElectronicCommerceIndicator;

              /**
               * The protocol version.
               */
              protocol_version?: ThreeDSecure.ProtocolVersion;
            }

            export interface UsBankAccount {
              /**
               * The bank account number.
               */
              account_number?: UsBankAccount.AccountNumber;

              /**
               * The bank routing number.
               */
              routing_number?: UsBankAccount.RoutingNumber;
            }

            export namespace Card {
              export interface Cvc {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface ExpiryMonth {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface ExpiryYear {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface Number {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface StripeManagedNetworkToken {
                /**
                 * Network token cryptogram injections.
                 */
                cryptogram?: StripeManagedNetworkToken.Cryptogram;

                /**
                 * The electronic commerce indicator.
                 */
                electronic_commerce_indicator?: StripeManagedNetworkToken.ElectronicCommerceIndicator;

                /**
                 * The network token's zero-padded expiration month.
                 */
                expiry_month?: StripeManagedNetworkToken.ExpiryMonth;

                /**
                 * The network token's zero-padded expiration year.
                 */
                expiry_year?: StripeManagedNetworkToken.ExpiryYear;

                /**
                 * The network token number.
                 */
                number?: StripeManagedNetworkToken.Number;

                /**
                 * Whether to require a valid cryptogram. Defaults to `TRUE`.
                 */
                require_cryptogram?: StripeManagedNetworkToken.RequireCryptogram;
              }

              export namespace StripeManagedNetworkToken {
                export interface Cryptogram {
                  /**
                   * The network token's dynamic CVC.
                   */
                  dynamic_cvc?: Cryptogram.DynamicCvc;

                  /**
                   * The full-length network token cryptogram.
                   */
                  token_cryptogram?: Cryptogram.TokenCryptogram;
                }

                export interface ElectronicCommerceIndicator {
                  /**
                   * Where to inject the value in the request body.
                   */
                  location: string;
                }

                export interface ExpiryMonth {
                  /**
                   * Where to inject the value in the request body.
                   */
                  location: string;
                }

                export interface ExpiryYear {
                  /**
                   * Where to inject the value in the request body.
                   */
                  location: string;
                }

                export interface Number {
                  /**
                   * Where to inject the value in the request body.
                   */
                  location: string;
                }

                export type RequireCryptogram = 'FALSE' | 'TRUE' | OtherString;

                export namespace Cryptogram {
                  export interface DynamicCvc {
                    /**
                     * Where to inject the value in the request body.
                     */
                    location: string;
                  }

                  export interface TokenCryptogram {
                    /**
                     * Where to inject the value in the request body.
                     */
                    location: string;
                  }
                }
              }
            }

            export namespace Cvc {
              export interface Value {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }
            }

            export namespace NetworkToken {
              export interface Cryptogram {
                /**
                 * The network token's dynamic CVC.
                 */
                dynamic_cvc?: Cryptogram.DynamicCvc;

                /**
                 * The full-length network token cryptogram.
                 */
                token_cryptogram?: Cryptogram.TokenCryptogram;
              }

              export interface ElectronicCommerceIndicator {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface ExpiryMonth {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface ExpiryYear {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface Number {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export type RequireCryptogram = 'FALSE' | 'TRUE' | OtherString;

              export namespace Cryptogram {
                export interface DynamicCvc {
                  /**
                   * Where to inject the value in the request body.
                   */
                  location: string;
                }

                export interface TokenCryptogram {
                  /**
                   * Where to inject the value in the request body.
                   */
                  location: string;
                }
              }
            }

            export namespace ThreeDSecure {
              export interface AuthenticationResponse {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface Cryptogram {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface CryptogramAlgorithm {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface DirectoryResponse {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface DsTransactionId {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface ElectronicCommerceIndicator {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface ProtocolVersion {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }
            }

            export namespace UsBankAccount {
              export interface AccountNumber {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }

              export interface RoutingNumber {
                /**
                 * Where to inject the value in the request body.
                 */
                location: string;
              }
            }
          }
        }

        export namespace ResponseHandling {
          export interface Redaction {
            /**
             * Where to redact a value in the response body.
             */
            location: string;
          }
        }
      }
    }
  }
}
export namespace V2 {
  export namespace Core {
    export namespace Vault {
      export interface OutboundRouteListParams {
        /**
         * The maximum number of routes to return.
         */
        limit?: number;
      }
    }
  }
}
export namespace V2 {
  export namespace Core {
    export namespace Vault {
      export interface OutboundRouteDeleteParams {}
    }
  }
}
