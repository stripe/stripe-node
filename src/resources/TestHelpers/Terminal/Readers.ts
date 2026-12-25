// File generated from our OpenAPI spec

import {StripeResource} from '../../../StripeResource.js';
import {Reader, DeletedReader} from './../../Terminal/Readers.js';
import {OtherString} from '../../../shared.js';
import {RequestOptions, Response} from '../../../lib.js';

export class ReaderResource extends StripeResource {
  /**
   * Presents a payment method on a simulated reader. Can be used to simulate accepting a payment, saving a card or refunding a transaction.
   */
  presentPaymentMethod(
    id: string,
    params?: TestHelpers.Terminal.ReaderPresentPaymentMethodParams,
    options?: RequestOptions
  ): Promise<Response<Reader | DeletedReader>> {
    return this._makeRequest(
      'POST',
      `/v1/test_helpers/terminal/readers/${encodeURIComponent(
        id
      )}/present_payment_method`,
      params,
      options
    ) as any;
  }
  /**
   * Use this endpoint to trigger a successful input collection on a simulated reader.
   */
  succeedInputCollection(
    id: string,
    params?: TestHelpers.Terminal.ReaderSucceedInputCollectionParams,
    options?: RequestOptions
  ): Promise<Response<Reader>> {
    return this._makeRequest(
      'POST',
      `/v1/test_helpers/terminal/readers/${encodeURIComponent(
        id
      )}/succeed_input_collection`,
      params,
      options
    ) as any;
  }
  /**
   * Use this endpoint to complete an input collection with a timeout error on a simulated reader.
   */
  timeoutInputCollection(
    id: string,
    params?: TestHelpers.Terminal.ReaderTimeoutInputCollectionParams,
    options?: RequestOptions
  ): Promise<Response<Reader>> {
    return this._makeRequest(
      'POST',
      `/v1/test_helpers/terminal/readers/${encodeURIComponent(
        id
      )}/timeout_input_collection`,
      params,
      options
    ) as any;
  }
}
export namespace TestHelpers {
  export namespace Terminal {
    export interface ReaderPresentPaymentMethodParams {
      /**
       * Simulated on-reader tip amount.
       */
      amount_tip?: number;

      /**
       * Simulated data for the card payment method.
       */
      card?: ReaderPresentPaymentMethodParams.Card;

      /**
       * Simulated data for the card_present payment method.
       */
      card_present?: ReaderPresentPaymentMethodParams.CardPresent;

      /**
       * Specifies which fields in the response should be expanded.
       */
      expand?: Array<string>;

      /**
       * Simulated data for the gift_card payment method.
       */
      gift_card?: ReaderPresentPaymentMethodParams.GiftCard;

      /**
       * Simulated data for the interac_present payment method.
       */
      interac_present?: ReaderPresentPaymentMethodParams.InteracPresent;

      /**
       * Simulated payment type.
       */
      type?: ReaderPresentPaymentMethodParams.Type;
    }

    export namespace ReaderPresentPaymentMethodParams {
      export interface Card {
        /**
         * Card security code.
         */
        cvc?: string;

        /**
         * Two-digit number representing the card's expiration month.
         */
        exp_month: number;

        /**
         * Two- or four-digit number representing the card's expiration year.
         */
        exp_year: number;

        /**
         * The card number, as a string without any separators.
         */
        number: string;
      }

      export interface CardPresent {
        /**
         * The card number, as a string without any separators.
         */
        number?: string;
      }

      export interface GiftCard {
        /**
         * The brand of the gift card.
         */
        brand: GiftCard.Brand;

        /**
         * Simulated track 2 data for the gift card payment method.
         */
        track_2: string;
      }

      export interface InteracPresent {
        /**
         * The Interac card number.
         */
        number?: string;
      }

      export type Type =
        | 'card'
        | 'card_present'
        | 'gift_card'
        | 'interac_present'
        | OtherString;

      export namespace GiftCard {
        export type Brand = 'fiserv_valuelink' | 'svs' | OtherString;
      }
    }
  }
}
export namespace TestHelpers {
  export namespace Terminal {
    export interface ReaderSucceedInputCollectionParams {
      /**
       * Specifies which fields in the response should be expanded.
       */
      expand?: Array<string>;

      /**
       * This parameter defines the skip behavior for input collection.
       */
      skip_non_required_inputs?: ReaderSucceedInputCollectionParams.SkipNonRequiredInputs;
    }

    export namespace ReaderSucceedInputCollectionParams {
      export type SkipNonRequiredInputs = 'all' | 'none' | OtherString;
    }
  }
}
export namespace TestHelpers {
  export namespace Terminal {
    export interface ReaderTimeoutInputCollectionParams {
      /**
       * Specifies which fields in the response should be expanded.
       */
      expand?: Array<string>;
    }
  }
}
