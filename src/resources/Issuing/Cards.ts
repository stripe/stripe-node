// File generated from our OpenAPI spec

import {StripeResource} from '../../StripeResource.js';
import {Cardholder} from './Cardholders.js';
import {PersonalizationDesign} from './PersonalizationDesigns.js';
import {
  MetadataParam,
  Emptyable,
  OtherString,
  Address,
  PaginationParams,
  RangeQueryParam,
  Metadata,
} from '../../shared.js';
import {RequestOptions, ApiListPromise, Response} from '../../lib.js';

export class CardResource extends StripeResource {
  /**
   * Returns a list of Issuing Card objects. The objects are sorted in descending order by creation date, with the most recently created object appearing first.
   */
  list(
    params?: Issuing.CardListParams,
    options?: RequestOptions
  ): ApiListPromise<Card> {
    return this._makeRequest('GET', '/v1/issuing/cards', params, options, {
      methodType: 'list',
    }) as any;
  }
  /**
   * Creates an Issuing Card object.
   */
  create(
    params: Issuing.CardCreateParams,
    options?: RequestOptions
  ): Promise<Response<Card>> {
    return this._makeRequest(
      'POST',
      '/v1/issuing/cards',
      params,
      options
    ) as any;
  }
  /**
   * Retrieves an Issuing Card object.
   */
  retrieve(
    id: string,
    params?: Issuing.CardRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<Card>> {
    return this._makeRequest(
      'GET',
      `/v1/issuing/cards/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Updates the specified Issuing Card object by setting the values of the parameters passed. Any parameters not provided will be left unchanged.
   */
  update(
    id: string,
    params?: Issuing.CardUpdateParams,
    options?: RequestOptions
  ): Promise<Response<Card>> {
    return this._makeRequest(
      'POST',
      `/v1/issuing/cards/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
}
export interface Card {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'issuing.card';

  /**
   * The brand of the card.
   */
  brand: string;

  /**
   * The reason why the card was canceled.
   */
  cancellation_reason: Card.CancellationReason | null;

  /**
   * An Issuing `Cardholder` object represents an individual or business entity who is [issued](https://docs.stripe.com/issuing) cards.
   *
   * Related guide: [How to create a cardholder](https://docs.stripe.com/issuing/cards/virtual/issue-cards#create-cardholder)
   */
  cardholder: Cardholder;

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created: number;

  crypto_wallet?: Card.CryptoWallet;

  /**
   * Three-letter [ISO currency code](https://www.iso.org/iso-4217-currency-codes.html), in lowercase. Supported currencies are `usd` in the US, `eur` in the EU, and `gbp` in the UK.
   */
  currency: string;

  /**
   * The card's CVC. For security reasons, this is only available for virtual cards, and will be omitted unless you explicitly request it with [the `expand` parameter](https://docs.stripe.com/api/expanding_objects). Additionally, it's only available via the ["Retrieve a card" endpoint](https://docs.stripe.com/api/issuing/cards/retrieve), not via "List all cards" or any other endpoint.
   */
  cvc?: string;

  /**
   * The expiration month of the card.
   */
  exp_month: number;

  /**
   * The expiration year of the card.
   */
  exp_year: number;

  /**
   * The financial account this card is attached to.
   */
  financial_account?: string | null;

  /**
   * Details about the flexible credential configuration for this card. This is only populated when enrolled to flex credentials, and is omitted unless you explicitly request it with `include[]=flexible_credential`.
   */
  flexible_credential?: Card.FlexibleCredential | null;

  /**
   * The last 4 digits of the card number.
   */
  last4: string;

  /**
   * Stripe's assessment of whether this card's details have been compromised. If this property isn't null, cancel and reissue the card to reduce the risk of fraudulent activity. Stripe may remove a fraud warning if the cardholder confirms that the activity on the card is legitimate.
   */
  latest_fraud_warning: Card.LatestFraudWarning | null;

  /**
   * Rules that control the lifecycle of this card, such as automatic cancellation. Refer to our [documentation](https://docs.stripe.com/issuing/controls/lifecycle-controls) for more details.
   */
  lifecycle_controls: Card.LifecycleControls | null;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
   */
  metadata: Metadata;

  /**
   * The full unredacted card number. For security reasons, this is only available for virtual cards, and will be omitted unless you explicitly request it with [the `expand` parameter](https://docs.stripe.com/api/expanding_objects). Additionally, it's only available via the ["Retrieve a card" endpoint](https://docs.stripe.com/api/issuing/cards/retrieve), not via "List all cards" or any other endpoint.
   */
  number?: string;

  /**
   * The personalization design object belonging to this card.
   */
  personalization_design: string | PersonalizationDesign | null;

  /**
   * The product code the card is currently enrolled under. `product_graduation_state` reflects any in-flight product graduation and whether the card network has confirmed it.
   */
  product_code?: string | null;

  /**
   * State of the product graduation request on this card. Only present when a product graduation has been requested.
   */
  product_graduation_state?: Card.ProductGraduationState | null;

  /**
   * The program that this card belongs to — will not be nil.
   */
  program?: string | null;

  /**
   * Redaction status of this card. If not null, this card is associated to a redaction job.
   */
  redaction?: Card.Redaction | null;

  /**
   * The latest card that replaces this card, if any.
   */
  replaced_by: string | Card | null;

  /**
   * The card this card replaces, if any.
   */
  replacement_for: string | Card | null;

  /**
   * The reason why the previous card needed to be replaced.
   */
  replacement_reason: Card.ReplacementReason | null;

  /**
   * Text separate from cardholder name, printed on the card.
   */
  second_line: string | null;

  /**
   * Where and how the card will be shipped.
   */
  shipping: Card.Shipping | null;

  spending_controls: Card.SpendingControls;

  /**
   * Whether authorizations can be approved on this card. May be blocked from activating cards depending on past-due Cardholder requirements. Defaults to `inactive`.
   */
  status: Card.Status;

  /**
   * The type of the card.
   */
  type: Card.Type;

  /**
   * Information relating to digital wallets (like Apple Pay and Google Pay).
   */
  wallets: Card.Wallets | null;
}
export namespace Card {
  export type CancellationReason =
    | 'design_rejected'
    | 'fulfillment_error'
    | 'lost'
    | 'stolen';

  export interface CryptoWallet {
    /**
     * The public address of the wallet.
     */
    address: string | null;

    /**
     * The blockchain network the wallet is on.
     */
    chain: string;

    /**
     * The cryptocurrency held in the wallet.
     */
    currency: string;

    /**
     * The type of crypto wallet.
     */
    type: CryptoWallet.Type | null;
  }

  export interface FlexibleCredential {
    /**
     * Details about the secondary credentials for this card.
     */
    secondary_credentials?: Array<FlexibleCredential.SecondaryCredential>;
  }

  export interface LatestFraudWarning {
    /**
     * Timestamp of the most recent fraud warning.
     */
    started_at: number | null;

    /**
     * The type of fraud warning that most recently took place on this card. This field updates with every new fraud warning, so the value changes over time. If populated, cancel and reissue the card.
     */
    type: LatestFraudWarning.Type | null;
  }

  export interface LifecycleControls {
    cancel_after: LifecycleControls.CancelAfter;
  }

  export interface ProductGraduationState {
    /**
     * Status of the product graduation request. `pending` while awaiting card network confirmation, `succeeded` once confirmed, `failed` if rejected.
     */
    state: ProductGraduationState.State;

    /**
     * The product code the card graduation is targeting.
     */
    target_product_code: string | null;
  }

  export interface Redaction {
    /**
     * Indicates whether this object and its related objects have been redacted or not.
     */
    status: Redaction.Status;
  }

  export type ReplacementReason =
    | 'damaged'
    | 'expired'
    | 'fulfillment_error'
    | 'lost'
    | 'stolen';

  export interface Shipping {
    address: Address;

    /**
     * Address validation details for the shipment.
     */
    address_validation: Shipping.AddressValidation | null;

    /**
     * The name of the business at the shipping address, used on the shipping label to ensure delivery when the card is shipped to a cardholder's workplace.
     */
    business_name: string | null;

    /**
     * The delivery company that shipped a card.
     */
    carrier: Shipping.Carrier | null;

    /**
     * Additional information that may be required for clearing customs.
     */
    customs: Shipping.Customs | null;

    /**
     * The time the card was reported as delivered. Null for undelivered or untracked shipments, or if Stripe has not recorded a delivery time.
     */
    delivered_at: number | null;

    /**
     * A unix timestamp representing a best estimate of when the card will be delivered.
     */
    eta: number | null;

    /**
     * The most recent tracking event the carrier reported for the current shipment. Tracking events are observations reported by the carrier and do not change `status`.
     */
    latest_tracking_event?: Shipping.LatestTrackingEvent | null;

    /**
     * Recipient name.
     */
    name: string;

    /**
     * The phone number of the receiver of the shipment. Our courier partners will use this number to contact you in the event of card delivery issues. For individual shipments to the EU/UK, if this field is empty, we will provide them with the phone number provided when the cardholder was initially created.
     */
    phone_number: string | null;

    /**
     * Whether a signature is required for card delivery. This feature is only supported for US users. Standard shipping service does not support signature on delivery. Defaults to `false` for `standard`, `express`, and `priority` shipping; set it to `true` to require a signature for `express` or `priority` shipments.
     */
    require_signature: boolean | null;

    /**
     * Shipment service, such as `standard` or `express`.
     */
    service: Shipping.Service;

    /**
     * The time the card was reported as shipped. Null if Stripe has not recorded a shipment time.
     */
    shipped_at: number | null;

    /**
     * The delivery status of the card.
     */
    status: Shipping.Status | null;

    /**
     * Up to 50 of the most recent tracking events the carrier reported for the current shipment, newest first. Null when there are none. Only returned when expanded.
     */
    tracking_events?: Array<Shipping.TrackingEvent> | null;

    /**
     * A tracking number for a card shipment.
     */
    tracking_number: string | null;

    /**
     * A link to the shipping carrier's site where you can view detailed information about a card shipment.
     */
    tracking_url: string | null;

    /**
     * Packaging options.
     */
    type: Shipping.Type;
  }

  export interface SpendingControls {
    /**
     * Array of card presence statuses from which authorizations will be allowed. Possible options are `present`, `not_present`. All other statuses will be blocked. Cannot be set with `blocked_card_presences`. Provide an empty value to unset this control.
     */
    allowed_card_presences: Array<SpendingControls.AllowedCardPresence> | null;

    /**
     * Array of strings containing [categories](https://docs.stripe.com/api#issuing_authorization_object-merchant_data-category) of authorizations to allow. All other categories will be blocked. Cannot be set with `blocked_categories`.
     */
    allowed_categories: Array<SpendingControls.AllowedCategory> | null;

    /**
     * Array of strings containing representing countries from which authorizations will be allowed. Authorizations from merchants in all other countries will be declined. Country codes should be ISO 3166 alpha-2 country codes (e.g. `US`). Cannot be set with `blocked_merchant_countries`. Provide an empty value to unset this control.
     */
    allowed_merchant_countries: Array<string> | null;

    /**
     * Array of card presence statuses from which authorizations will be declined. Possible options are `present`, `not_present`. Cannot be set with `allowed_card_presences`. Provide an empty value to unset this control.
     */
    blocked_card_presences: Array<SpendingControls.BlockedCardPresence> | null;

    /**
     * Array of strings containing [categories](https://docs.stripe.com/api#issuing_authorization_object-merchant_data-category) of authorizations to decline. All other categories will be allowed. Cannot be set with `allowed_categories`.
     */
    blocked_categories: Array<SpendingControls.BlockedCategory> | null;

    /**
     * Array of strings containing representing countries from which authorizations will be declined. Country codes should be ISO 3166 alpha-2 country codes (e.g. `US`). Cannot be set with `allowed_merchant_countries`. Provide an empty value to unset this control.
     */
    blocked_merchant_countries: Array<string> | null;

    /**
     * Limit spending with amount-based rules that apply across any cards this card replaced (i.e., its `replacement_for` card and _that_ card's `replacement_for` card, up the chain).
     */
    spending_limits: Array<SpendingControls.SpendingLimit> | null;

    /**
     * Currency of the amounts within `spending_limits`. Always the same as the currency of the card.
     */
    spending_limits_currency: string | null;
  }

  export type Status = 'active' | 'canceled' | 'inactive' | OtherString;

  export type Type = 'physical' | 'virtual' | OtherString;

  export interface Wallets {
    apple_pay: Wallets.ApplePay;

    google_pay: Wallets.GooglePay;

    /**
     * Unique identifier for a card used with digital wallets
     */
    primary_account_identifier: string | null;
  }

  export namespace CryptoWallet {
    export type Type = 'bridge_wallet' | 'squads' | 'standard' | OtherString;
  }

  export namespace FlexibleCredential {
    export interface SecondaryCredential {
      /**
       * The funding source that this credential can support.
       */
      funding?: SecondaryCredential.Funding;
    }

    export namespace SecondaryCredential {
      export type Funding = 'credit' | 'debit' | 'prepaid' | OtherString;
    }
  }

  export namespace LatestFraudWarning {
    export type Type =
      | 'card_testing_exposure'
      | 'fraud_dispute_filed'
      | 'third_party_reported'
      | 'user_indicated_fraud'
      | OtherString;
  }

  export namespace LifecycleControls {
    export interface CancelAfter {
      /**
       * The card is automatically cancelled when it makes this number of non-zero payment authorizations and transactions. The count includes penny authorizations, but doesn't include non-payment actions, such as authorization advice.
       */
      payment_count: number;
    }
  }

  export namespace ProductGraduationState {
    export type State = 'failed' | 'pending' | 'succeeded';
  }

  export namespace Redaction {
    export type Status = 'processing' | 'redacted' | 'validated' | OtherString;
  }

  export namespace Shipping {
    export interface AddressValidation {
      /**
       * The address validation capabilities to use.
       */
      mode: AddressValidation.Mode;

      /**
       * The normalized shipping address.
       */
      normalized_address: Address | null;

      /**
       * The validation result for the shipping address.
       */
      result: AddressValidation.Result | null;
    }

    export type Carrier =
      | 'australia_post'
      | 'correos'
      | 'dhl'
      | 'fedex'
      | 'royal_mail'
      | 'usps'
      | OtherString;

    export interface Customs {
      /**
       * A registration number used for customs in Europe. See [https://www.gov.uk/eori](https://www.gov.uk/eori) for the UK and [https://ec.europa.eu/taxation_customs/business/customs-procedures-import-and-export/customs-procedures/economic-operators-registration-and-identification-number-eori_en](https://ec.europa.eu/taxation_customs/business/customs-procedures-import-and-export/customs-procedures/economic-operators-registration-and-identification-number-eori_en) for the EU.
       */
      eori_number: string | null;
    }

    export interface LatestTrackingEvent {
      /**
       * What the carrier reported.
       */
      event_type: LatestTrackingEvent.EventType;

      /**
       * Where the carrier reports the event occurred, when known.
       */
      location: LatestTrackingEvent.Location | null;

      /**
       * Time at which the carrier reports the event occurred.
       */
      occurred_at: number;
    }

    export type Service = 'express' | 'priority' | 'standard' | OtherString;

    export type Status =
      | 'canceled'
      | 'delivered'
      | 'failure'
      | 'pending'
      | 'returned'
      | 'shipped'
      | 'submitted'
      | OtherString;

    export interface TrackingEvent {
      /**
       * What the carrier reported.
       */
      event_type: TrackingEvent.EventType;

      /**
       * Where the carrier reports the event occurred, when known.
       */
      location: TrackingEvent.Location | null;

      /**
       * Time at which the carrier reports the event occurred.
       */
      occurred_at: number;
    }

    export type Type = 'bulk' | 'individual' | OtherString;

    export namespace AddressValidation {
      export type Mode =
        | 'disabled'
        | 'normalization_only'
        | 'validation_and_normalization'
        | OtherString;

      export type Result =
        | 'indeterminate'
        | 'likely_deliverable'
        | 'likely_undeliverable'
        | OtherString;
    }

    export namespace LatestTrackingEvent {
      export type EventType =
        | 'arrived_at_facility'
        | 'delivery_inferred'
        | 'departed_facility'
        | 'out_for_delivery'
        | 'processing'
        | 'received'
        | 'rerouted'
        | 'returning_to_sender'
        | OtherString;

      export interface Location {
        /**
         * City of the carrier facility, when the carrier reports one.
         */
        city: string | null;

        /**
         * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
         */
        country: string;

        /**
         * ZIP or postal code of the carrier facility. For `delivery_inferred`, the destination postal code.
         */
        postal_code: string | null;

        /**
         * State, county, province, or region of the carrier facility, when the carrier reports one.
         */
        state: string | null;
      }
    }

    export namespace TrackingEvent {
      export type EventType =
        | 'arrived_at_facility'
        | 'delivery_inferred'
        | 'departed_facility'
        | 'out_for_delivery'
        | 'processing'
        | 'received'
        | 'rerouted'
        | 'returning_to_sender'
        | OtherString;

      export interface Location {
        /**
         * City of the carrier facility, when the carrier reports one.
         */
        city: string | null;

        /**
         * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
         */
        country: string;

        /**
         * ZIP or postal code of the carrier facility. For `delivery_inferred`, the destination postal code.
         */
        postal_code: string | null;

        /**
         * State, county, province, or region of the carrier facility, when the carrier reports one.
         */
        state: string | null;
      }
    }
  }

  export namespace SpendingControls {
    export type AllowedCardPresence = 'not_present' | 'present' | OtherString;

    export type AllowedCategory =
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
      | 'miscellaneous'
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

    export type BlockedCardPresence = 'not_present' | 'present' | OtherString;

    export type BlockedCategory =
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
      | 'miscellaneous'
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

    export interface SpendingLimit {
      /**
       * Maximum amount allowed to spend per interval. This amount is in the card's currency and in the [smallest currency unit](https://docs.stripe.com/currencies#zero-decimal).
       */
      amount: number;

      /**
       * Array of strings containing [categories](https://docs.stripe.com/api#issuing_authorization_object-merchant_data-category) this limit applies to. Omitting this field will apply the limit to all categories.
       */
      categories: Array<SpendingLimit.Category> | null;

      /**
       * Interval (or event) to which the amount applies.
       */
      interval: SpendingLimit.Interval;
    }

    export namespace SpendingLimit {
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
        | 'miscellaneous'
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

      export type Interval =
        | 'all_time'
        | 'daily'
        | 'monthly'
        | 'per_authorization'
        | 'weekly'
        | 'yearly'
        | OtherString;
    }
  }

  export namespace Wallets {
    export interface ApplePay {
      /**
       * Apple Pay Eligibility
       */
      eligible: boolean;

      /**
       * Reason the card is ineligible for Apple Pay
       */
      ineligible_reason: ApplePay.IneligibleReason | null;

      /**
       * Unique identifier for the card in Apple Pay
       */
      primary_account_identifier?: string | null;
    }

    export interface GooglePay {
      /**
       * Google Pay Eligibility
       */
      eligible: boolean;

      /**
       * Reason the card is ineligible for Google Pay
       */
      ineligible_reason: GooglePay.IneligibleReason | null;

      /**
       * Unique identifier for the card in Google Pay
       */
      primary_account_identifier?: string | null;
    }

    export namespace ApplePay {
      export type IneligibleReason =
        | 'missing_agreement'
        | 'missing_cardholder_contact'
        | 'unsupported_region'
        | OtherString;
    }

    export namespace GooglePay {
      export type IneligibleReason =
        | 'missing_agreement'
        | 'missing_cardholder_contact'
        | 'unsupported_region'
        | OtherString;
    }
  }
}
export namespace Issuing {
  export interface CardCreateParams {
    /**
     * The currency for the card.
     */
    currency: string;

    /**
     * The type of card to issue. Possible values are `physical` or `virtual`.
     */
    type: CardCreateParams.Type;

    /**
     * The [Cardholder](https://docs.stripe.com/api#issuing_cardholder_object) object with which the card will be associated.
     */
    cardholder?: string;

    /**
     * The crypto wallet to attach this card to for Bridge integration.
     */
    crypto_wallet?: CardCreateParams.CryptoWallet;

    /**
     * The desired expiration month (1-12) for this card if [specifying a custom expiration date](https://docs.stripe.com/issuing/cards/virtual/issue-cards?testing-method=with-code#exp-dates).
     */
    exp_month?: number;

    /**
     * The desired 4-digit expiration year for this card if [specifying a custom expiration date](https://docs.stripe.com/issuing/cards/virtual/issue-cards?testing-method=with-code#exp-dates).
     */
    exp_year?: number;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * The new financial account ID the card will be associated with. This field allows a card to be reassigned to a different financial account.
     */
    financial_account?: string;

    /**
     * Rules that control the lifecycle of this card, such as automatic cancellation. Refer to our [documentation](https://docs.stripe.com/issuing/controls/lifecycle-controls) for more details.
     */
    lifecycle_controls?: CardCreateParams.LifecycleControls;

    /**
     * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
     */
    metadata?: MetadataParam;

    /**
     * The personalization design object belonging to this card.
     */
    personalization_design?: string;

    /**
     * The desired PIN for this card.
     */
    pin?: CardCreateParams.Pin;

    /**
     * The product code to request via product graduation.
     */
    product_code?: string;

    /**
     * The card this is meant to be a replacement for (if any).
     */
    replacement_for?: string;

    /**
     * If `replacement_for` is specified, this should indicate why that card is being replaced.
     */
    replacement_reason?: CardCreateParams.ReplacementReason;

    /**
     * The second line to print on the card. Max length: 24 characters.
     */
    second_line?: Emptyable<string>;

    /**
     * The address where the card will be shipped.
     */
    shipping?: CardCreateParams.Shipping;

    /**
     * Rules that control spending for this card. Refer to our [documentation](https://docs.stripe.com/issuing/controls/spending-controls) for more details.
     */
    spending_controls?: CardCreateParams.SpendingControls;

    /**
     * Whether authorizations can be approved on this card. May be blocked from activating cards depending on past-due Cardholder requirements. Defaults to `inactive`.
     */
    status?: CardCreateParams.Status;
  }

  export namespace CardCreateParams {
    export type Type = 'physical' | 'virtual' | OtherString;

    export interface CryptoWallet {
      /**
       * The public address of the crypto wallet.
       */
      address?: string;

      /**
       * The blockchain network the wallet is on.
       */
      chain: string;

      /**
       * The cryptocurrency held in the wallet.
       */
      currency: string;

      /**
       * The type of crypto wallet.
       */
      type?: CryptoWallet.Type;
    }

    export interface LifecycleControls {
      /**
       * Cancels the card after the specified conditions are met.
       */
      cancel_after: LifecycleControls.CancelAfter;
    }

    export interface Pin {
      /**
       * The card's desired new PIN, encrypted under Stripe's public key.
       */
      encrypted_number?: string;
    }

    export type ReplacementReason = 'damaged' | 'expired' | 'lost' | 'stolen';

    export interface Shipping {
      /**
       * The address that the card is shipped to.
       */
      address: Shipping.Address;

      /**
       * Address validation settings.
       */
      address_validation?: Shipping.AddressValidation;

      /**
       * The name of the business at the shipping address, used on the shipping label to ensure delivery when the card is shipped to a cardholder's workplace. Allowed characters: `A-Z`, `a-z`, `0-9`, ` `, `.`, `-`. All other characters are stripped or ASCII-normalized when printed.
       */
      business_name?: string;

      /**
       * Customs information for the shipment.
       */
      customs?: Shipping.Customs;

      /**
       * The name printed on the shipping label when shipping the card.
       */
      name: string;

      /**
       * Phone number of the recipient of the shipment.
       */
      phone_number?: string;

      /**
       * Whether a signature is required for card delivery.
       */
      require_signature?: boolean;

      /**
       * Shipment service.
       */
      service?: Shipping.Service;

      /**
       * Packaging options.
       */
      type?: Shipping.Type;
    }

    export interface SpendingControls {
      /**
       * Array of card presence statuses from which authorizations will be allowed. Possible options are `present`, `not_present`. All other statuses will be blocked. Cannot be set with `blocked_card_presences`. Provide an empty value to unset this control.
       */
      allowed_card_presences?: Array<SpendingControls.AllowedCardPresence>;

      /**
       * Array of strings containing [categories](https://docs.stripe.com/api#issuing_authorization_object-merchant_data-category) of authorizations to allow. All other categories will be blocked. Cannot be set with `blocked_categories`.
       */
      allowed_categories?: Array<SpendingControls.AllowedCategory>;

      /**
       * Array of strings containing representing countries from which authorizations will be allowed. Authorizations from merchants in all other countries will be declined. Country codes should be ISO 3166 alpha-2 country codes (e.g. `US`). Cannot be set with `blocked_merchant_countries`. Provide an empty value to unset this control.
       */
      allowed_merchant_countries?: Array<string>;

      /**
       * Array of card presence statuses from which authorizations will be declined. Possible options are `present`, `not_present`. Cannot be set with `allowed_card_presences`. Provide an empty value to unset this control.
       */
      blocked_card_presences?: Array<SpendingControls.BlockedCardPresence>;

      /**
       * Array of strings containing [categories](https://docs.stripe.com/api#issuing_authorization_object-merchant_data-category) of authorizations to decline. All other categories will be allowed. Cannot be set with `allowed_categories`.
       */
      blocked_categories?: Array<SpendingControls.BlockedCategory>;

      /**
       * Array of strings containing representing countries from which authorizations will be declined. Country codes should be ISO 3166 alpha-2 country codes (e.g. `US`). Cannot be set with `allowed_merchant_countries`. Provide an empty value to unset this control.
       */
      blocked_merchant_countries?: Array<string>;

      /**
       * Limit spending with amount-based rules that apply across any cards this card replaced (i.e., its `replacement_for` card and _that_ card's `replacement_for` card, up the chain).
       */
      spending_limits?: Array<SpendingControls.SpendingLimit>;
    }

    export type Status = 'active' | 'inactive' | OtherString;

    export namespace CryptoWallet {
      export type Type = 'bridge_wallet' | 'squads' | 'standard' | OtherString;
    }

    export namespace LifecycleControls {
      export interface CancelAfter {
        /**
         * The card is automatically cancelled when it makes this number of non-zero payment authorizations and transactions. The count includes penny authorizations, but doesn't include non-payment actions, such as authorization advice.
         */
        payment_count: number;
      }
    }

    export namespace Shipping {
      export interface Address {
        /**
         * City, district, suburb, town, or village.
         */
        city: string;

        /**
         * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
         */
        country: string;

        /**
         * Address line 1, such as the street, PO Box, or company name.
         */
        line1: string;

        /**
         * Address line 2, such as the apartment, suite, unit, or building.
         */
        line2?: string;

        /**
         * ZIP or postal code.
         */
        postal_code: string;

        /**
         * State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).
         */
        state?: string;
      }

      export interface AddressValidation {
        /**
         * The address validation capabilities to use.
         */
        mode: AddressValidation.Mode;
      }

      export interface Customs {
        /**
         * The Economic Operators Registration and Identification (EORI) number to use for Customs. Required for bulk shipments to Europe.
         */
        eori_number?: string;
      }

      export type Service = 'express' | 'priority' | 'standard' | OtherString;

      export type Type = 'bulk' | 'individual' | OtherString;

      export namespace AddressValidation {
        export type Mode =
          | 'disabled'
          | 'normalization_only'
          | 'validation_and_normalization'
          | OtherString;
      }
    }

    export namespace SpendingControls {
      export type AllowedCardPresence = 'not_present' | 'present' | OtherString;

      export type AllowedCategory =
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
        | 'miscellaneous'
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

      export type BlockedCardPresence = 'not_present' | 'present' | OtherString;

      export type BlockedCategory =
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
        | 'miscellaneous'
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

      export interface SpendingLimit {
        /**
         * Maximum amount allowed to spend per interval.
         */
        amount: number;

        /**
         * Array of strings containing [categories](https://docs.stripe.com/api#issuing_authorization_object-merchant_data-category) this limit applies to. Omitting this field will apply the limit to all categories.
         */
        categories?: Array<SpendingLimit.Category>;

        /**
         * Interval (or event) to which the amount applies.
         */
        interval: SpendingLimit.Interval;
      }

      export namespace SpendingLimit {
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
          | 'miscellaneous'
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

        export type Interval =
          | 'all_time'
          | 'daily'
          | 'monthly'
          | 'per_authorization'
          | 'weekly'
          | 'yearly'
          | OtherString;
      }
    }
  }
}
export namespace Issuing {
  export interface CardRetrieveParams {
    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }
}
export namespace Issuing {
  export interface CardUpdateParams {
    /**
     * Reason why the `status` of this card is `canceled`.
     */
    cancellation_reason?: CardUpdateParams.CancellationReason;

    /**
     * Updates this card's existing crypto wallet.
     */
    crypto_wallet?: CardUpdateParams.CryptoWallet;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * The new financial account ID the card will be associated with. This field allows a card to be reassigned to a different financial account.
     */
    financial_account?: string;

    /**
     * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
     */
    metadata?: Emptyable<MetadataParam>;

    personalization_design?: string;

    /**
     * The desired new PIN for this card.
     */
    pin?: CardUpdateParams.Pin;

    /**
     * The product code to request via product graduation.
     */
    product_code?: string;

    /**
     * Updated shipping information for the card.
     */
    shipping?: CardUpdateParams.Shipping;

    /**
     * Rules that control spending for this card. Refer to our [documentation](https://docs.stripe.com/issuing/controls/spending-controls) for more details.
     */
    spending_controls?: CardUpdateParams.SpendingControls;

    /**
     * Dictates whether authorizations can be approved on this card. May be blocked from activating cards depending on past-due Cardholder requirements. If this card is being canceled because it was lost or stolen, this information should be provided as `cancellation_reason`.
     */
    status?: CardUpdateParams.Status;
  }

  export namespace CardUpdateParams {
    export type CancellationReason = 'lost' | 'stolen';

    export interface CryptoWallet {
      /**
       * Updates the public address of the card's crypto wallet. Omit to keep the current address.
       */
      address?: string;

      /**
       * Updates the blockchain network of the card's crypto wallet. Omit to keep the current chain.
       */
      chain?: string;

      /**
       * Updates the crypto wallet's funding currency for subsequent card movements. This doesn't convert existing balances or change the wallet's type.
       */
      currency?: string;
    }

    export interface Pin {
      /**
       * The card's desired new PIN, encrypted under Stripe's public key.
       */
      encrypted_number?: string;
    }

    export interface Shipping {
      /**
       * The address that the card is shipped to.
       */
      address: Shipping.Address;

      /**
       * Address validation settings.
       */
      address_validation?: Shipping.AddressValidation;

      /**
       * The name of the business at the shipping address, used on the shipping label to ensure delivery when the card is shipped to a cardholder's workplace. Allowed characters: `A-Z`, `a-z`, `0-9`, ` `, `.`, `-`. All other characters are stripped or ASCII-normalized when printed.
       */
      business_name?: string;

      /**
       * Customs information for the shipment.
       */
      customs?: Shipping.Customs;

      /**
       * The name printed on the shipping label when shipping the card.
       */
      name: string;

      /**
       * Phone number of the recipient of the shipment.
       */
      phone_number?: string;

      /**
       * Whether a signature is required for card delivery.
       */
      require_signature?: boolean;

      /**
       * Shipment service.
       */
      service?: Shipping.Service;

      /**
       * Packaging options.
       */
      type?: Shipping.Type;
    }

    export interface SpendingControls {
      /**
       * Array of card presence statuses from which authorizations will be allowed. Possible options are `present`, `not_present`. All other statuses will be blocked. Cannot be set with `blocked_card_presences`. Provide an empty value to unset this control.
       */
      allowed_card_presences?: Array<SpendingControls.AllowedCardPresence>;

      /**
       * Array of strings containing [categories](https://docs.stripe.com/api#issuing_authorization_object-merchant_data-category) of authorizations to allow. All other categories will be blocked. Cannot be set with `blocked_categories`.
       */
      allowed_categories?: Array<SpendingControls.AllowedCategory>;

      /**
       * Array of strings containing representing countries from which authorizations will be allowed. Authorizations from merchants in all other countries will be declined. Country codes should be ISO 3166 alpha-2 country codes (e.g. `US`). Cannot be set with `blocked_merchant_countries`. Provide an empty value to unset this control.
       */
      allowed_merchant_countries?: Array<string>;

      /**
       * Array of card presence statuses from which authorizations will be declined. Possible options are `present`, `not_present`. Cannot be set with `allowed_card_presences`. Provide an empty value to unset this control.
       */
      blocked_card_presences?: Array<SpendingControls.BlockedCardPresence>;

      /**
       * Array of strings containing [categories](https://docs.stripe.com/api#issuing_authorization_object-merchant_data-category) of authorizations to decline. All other categories will be allowed. Cannot be set with `allowed_categories`.
       */
      blocked_categories?: Array<SpendingControls.BlockedCategory>;

      /**
       * Array of strings containing representing countries from which authorizations will be declined. Country codes should be ISO 3166 alpha-2 country codes (e.g. `US`). Cannot be set with `allowed_merchant_countries`. Provide an empty value to unset this control.
       */
      blocked_merchant_countries?: Array<string>;

      /**
       * Limit spending with amount-based rules that apply across any cards this card replaced (i.e., its `replacement_for` card and _that_ card's `replacement_for` card, up the chain).
       */
      spending_limits?: Array<SpendingControls.SpendingLimit>;
    }

    export type Status = 'active' | 'canceled' | 'inactive' | OtherString;

    export namespace Shipping {
      export interface Address {
        /**
         * City, district, suburb, town, or village.
         */
        city: string;

        /**
         * Two-letter country code ([ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2)).
         */
        country: string;

        /**
         * Address line 1, such as the street, PO Box, or company name.
         */
        line1: string;

        /**
         * Address line 2, such as the apartment, suite, unit, or building.
         */
        line2?: string;

        /**
         * ZIP or postal code.
         */
        postal_code: string;

        /**
         * State, county, province, or region ([ISO 3166-2](https://en.wikipedia.org/wiki/ISO_3166-2)).
         */
        state?: string;
      }

      export interface AddressValidation {
        /**
         * The address validation capabilities to use.
         */
        mode: AddressValidation.Mode;
      }

      export interface Customs {
        /**
         * The Economic Operators Registration and Identification (EORI) number to use for Customs. Required for bulk shipments to Europe.
         */
        eori_number?: string;
      }

      export type Service = 'express' | 'priority' | 'standard' | OtherString;

      export type Type = 'bulk' | 'individual' | OtherString;

      export namespace AddressValidation {
        export type Mode =
          | 'disabled'
          | 'normalization_only'
          | 'validation_and_normalization'
          | OtherString;
      }
    }

    export namespace SpendingControls {
      export type AllowedCardPresence = 'not_present' | 'present' | OtherString;

      export type AllowedCategory =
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
        | 'miscellaneous'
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

      export type BlockedCardPresence = 'not_present' | 'present' | OtherString;

      export type BlockedCategory =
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
        | 'miscellaneous'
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

      export interface SpendingLimit {
        /**
         * Maximum amount allowed to spend per interval.
         */
        amount: number;

        /**
         * Array of strings containing [categories](https://docs.stripe.com/api#issuing_authorization_object-merchant_data-category) this limit applies to. Omitting this field will apply the limit to all categories.
         */
        categories?: Array<SpendingLimit.Category>;

        /**
         * Interval (or event) to which the amount applies.
         */
        interval: SpendingLimit.Interval;
      }

      export namespace SpendingLimit {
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
          | 'miscellaneous'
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

        export type Interval =
          | 'all_time'
          | 'daily'
          | 'monthly'
          | 'per_authorization'
          | 'weekly'
          | 'yearly'
          | OtherString;
      }
    }
  }
}
export namespace Issuing {
  export interface CardListParams extends PaginationParams {
    /**
     * Only return cards belonging to the Cardholder with the provided ID.
     */
    cardholder?: string;

    /**
     * Only return cards that were issued during the given date interval.
     */
    created?: RangeQueryParam | number;

    /**
     * Only return cards that have the given expiration month.
     */
    exp_month?: number;

    /**
     * Only return cards that have the given expiration year.
     */
    exp_year?: number;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * Only return cards that have the given last four digits.
     */
    last4?: string;

    personalization_design?: string;

    /**
     * Only return cards that have the given status. One of `active`, `inactive`, or `canceled`.
     */
    status?: CardListParams.Status;

    /**
     * Only return cards that have the given type. One of `virtual` or `physical`.
     */
    type?: CardListParams.Type;

    /**
     * Filter cards by wallet settings.
     */
    wallets?: CardListParams.Wallets;
  }

  export namespace CardListParams {
    export type Status = 'active' | 'canceled' | 'inactive' | OtherString;

    export type Type = 'physical' | 'virtual' | OtherString;

    export interface Wallets {
      /**
       * Filter cards by Apple Pay wallet details.
       */
      apple_pay?: Wallets.ApplePay;

      /**
       * Filter cards by Google Pay wallet details.
       */
      google_pay?: Wallets.GooglePay;
    }

    export namespace Wallets {
      export interface ApplePay {
        /**
         * Query by Apple Pay primary account identifier.
         */
        primary_account_identifier?: string;
      }

      export interface GooglePay {
        /**
         * Query by Google Pay primary account identifier.
         */
        primary_account_identifier?: string;
      }
    }
  }
}
