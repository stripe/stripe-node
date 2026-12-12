// File generated from our OpenAPI spec

import {StripeResource} from '../../../StripeResource.js';
import {Decimal, OtherString} from '../../../shared.js';
import {RequestOptions, V2ListPromise, Response} from '../../../lib.js';

export class EventResource extends StripeResource {
  /**
   * List events, going back up to 30 days.
   */
  list(
    params?: V2.Core.EventListParams,
    options?: RequestOptions
  ): V2ListPromise<Event> {
    const transformResponseData = (
      response: any,
      authenticator: RequestOptions['authenticator'] | null
    ): any => {
      return {
        ...response,
        data: response.data.map((event: any) =>
          this.addFetchRelatedObjectIfNeeded(event, authenticator)
        ),
      };
    };
    return this._makeRequest('GET', '/v2/core/events', params, options, {
      methodType: 'list',
      transformResponseData: transformResponseData,
    }) as any;
  }
  /**
   * Retrieves the details of an event if it was created in the last 30 days. Supply the unique
   * identifier of the event, which might have been delivered to your event destination.
   */
  retrieve(
    id: string,
    params?: V2.Core.EventRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<Event>> {
    const transformResponseData = (
      response: any,
      authenticator: RequestOptions['authenticator'] | null
    ): any => {
      return this.addFetchRelatedObjectIfNeeded(response, authenticator);
    };
    return this._makeRequest(
      'GET',
      `/v2/core/events/${encodeURIComponent(id)}`,
      params,
      options,
      {
        transformResponseData: transformResponseData,
      }
    ) as any;
  }
  /**
   * @private
   *
   * For internal use in stripe-node.
   *
   * @param pulledEvent The retrieved event object
   * @param authenticator The per-request authenticator used to retrieve the event
   * @returns The retrieved event object with a fetchRelatedObject method,
   * if pulledEvent.related_object is valid (non-null and has a url)
   */
  addFetchRelatedObjectIfNeeded(
    pulledEvent: any,
    authenticator: RequestOptions['authenticator'] | null
  ): any {
    if (!pulledEvent.related_object || !pulledEvent.related_object.url) {
      return pulledEvent;
    }
    return {
      ...pulledEvent,
      fetchRelatedObject: (): Promise<null | any> => {
        // Issue the request through a client scoped to this event's own
        // context, built lazily here (not eagerly per list item) since most
        // fetchRelatedObject() calls are never invoked.
        const eventClient = this._stripe.withStripeContext(pulledEvent.context);
        return eventClient._requestSender._rawRequest(
          'GET',
          pulledEvent.related_object.url,
          undefined,
          {
            stripeContext: pulledEvent.context,
            authenticator: authenticator ?? undefined,
            headers: {
              'Stripe-Request-Trigger': `event=${pulledEvent.id}`,
            },
          }
        );
      },
    };
  }
}
export interface EventBase {
  /**
   * Unique identifier for the event.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value of the object field.
   */
  object: 'v2.core.event';

  /**
   * Before and after changes for the primary related object.
   */
  changes?: Event.Changes;

  /**
   * Authentication context needed to fetch the event or related object.
   */
  context?: string;

  /**
   * Time at which the object was created.
   */
  created: string;

  /**
   * Has the value `true` if the object exists in live mode or the value `false` if the object exists in test mode.
   */
  livemode: boolean;

  /**
   * Reason for the event.
   */
  reason?: Event.Reason;

  /**
   * For thin events with a corresponding snapshot event, this is the snapshot event ID.
   */
  snapshot_event?: string;

  /**
   * The type of the event.
   */
  type: string;
}
export namespace Event {
  export type Changes = {
    [key: string]: unknown;
  };

  export interface Reason {
    /**
     * Information on the API request that instigated the event.
     */
    request?: Reason.Request;

    /**
     * Event reason type.
     */
    type: Reason.Type;
  }

  export namespace Reason {
    export interface Request {
      /**
       * ID of the API request that caused the event.
       */
      id: string;

      /**
       * The idempotency key transmitted during the request.
       */
      idempotency_key: string;
    }

    export type Type = 'request' | OtherString;
  }
}
export namespace V2 {
  export namespace Core {
    export interface EventRetrieveParams {}
  }
}
export namespace V2 {
  export namespace Core {
    export interface EventListParams {
      /**
       * Set of filters to query events within a range of `created` timestamps.
       */
      created?: EventListParams.Created;

      /**
       * The page size.
       */
      limit?: number;

      /**
       * Primary object ID used to retrieve related events.
       */
      object_id?: string;

      /**
       * An array of up to 20 strings containing specific event names.
       */
      types?: Array<string>;
    }

    export namespace EventListParams {
      export interface Created {
        /**
         * Filter for events created after the specified timestamp.
         *
         * Numeric values are deprecated and are included only for backwards compatibility. The API does not accept them; use an RFC 3339 string instead.
         */
        gt?: string | number;

        /**
         * Filter for events created at or after the specified timestamp.
         *
         * Numeric values are deprecated and are included only for backwards compatibility. The API does not accept them; use an RFC 3339 string instead.
         */
        gte?: string | number;

        /**
         * Filter for events created before the specified timestamp.
         *
         * Numeric values are deprecated and are included only for backwards compatibility. The API does not accept them; use an RFC 3339 string instead.
         */
        lt?: string | number;

        /**
         * Filter for events created at or before the specified timestamp.
         *
         * Numeric values are deprecated and are included only for backwards compatibility. The API does not accept them; use an RFC 3339 string instead.
         */
        lte?: string | number;
      }
    }
  }
}
import {Core} from './index.js';
import {Apps as V1Apps} from './../../Apps/index.js';
import {Billing as V1Billing} from './../../Billing/index.js';
import {BillingPortal as V1BillingPortal} from './../../BillingPortal/index.js';
import {Checkout as V1Checkout} from './../../Checkout/index.js';
import {Climate as V1Climate} from './../../Climate/index.js';
import {FinancialConnections as V1FinancialConnections} from './../../FinancialConnections/index.js';
import {Identity as V1Identity} from './../../Identity/index.js';
import {Issuing as V1Issuing} from './../../Issuing/index.js';
import {Radar as V1Radar} from './../../Radar/index.js';
import {Reporting as V1Reporting} from './../../Reporting/index.js';
import {Sigma as V1Sigma} from './../../Sigma/index.js';
import {Tax as V1Tax} from './../../Tax/index.js';
import {Terminal as V1Terminal} from './../../Terminal/index.js';
import {TestHelpers as V1TestHelpers} from './../../TestHelpers/index.js';
import {Treasury as V1Treasury} from './../../Treasury/index.js';
import {Account as V1Account} from './../../Accounts.js';
import {ApplicationFee as V1ApplicationFee} from './../../ApplicationFees.js';
import {FeeRefund as V1FeeRefund} from './../../FeeRefunds.js';
import {Balance as V1Balance} from './../../Balance.js';
import {BalanceSettings as V1BalanceSettings} from './../../BalanceSettings.js';
import {Capability as V1Capability} from './../../Capabilities.js';
import {CashBalance as V1CashBalance} from './../../CashBalances.js';
import {Charge as V1Charge} from './../../Charges.js';
import {Dispute as V1Dispute} from './../../Disputes.js';
import {Refund as V1Refund} from './../../Refunds.js';
import {Coupon as V1Coupon} from './../../Coupons.js';
import {CreditNote as V1CreditNote} from './../../CreditNotes.js';
import {Customer as V1Customer} from './../../Customers.js';
import {Discount as V1Discount} from './../../Discounts.js';
import {Subscription as V1Subscription} from './../../Subscriptions.js';
import {TaxId as V1TaxId} from './../../TaxIds.js';
import {CustomerCashBalanceTransaction as V1CustomerCashBalanceTransaction} from './../../CustomerCashBalanceTransactions.js';
import {File as V1File} from './../../Files.js';
import {Invoice as V1Invoice} from './../../Invoices.js';
import {InvoicePayment as V1InvoicePayment} from './../../InvoicePayments.js';
import {InvoiceItem as V1InvoiceItem} from './../../InvoiceItems.js';
import {Mandate as V1Mandate} from './../../Mandates.js';
import {PaymentIntent as V1PaymentIntent} from './../../PaymentIntents.js';
import {PaymentLink as V1PaymentLink} from './../../PaymentLinks.js';
import {PaymentMethod as V1PaymentMethod} from './../../PaymentMethods.js';
import {Payout as V1Payout} from './../../Payouts.js';
import {Person as V1Person} from './../../Persons.js';
import {Plan as V1Plan} from './../../Plans.js';
import {Price as V1Price} from './../../Prices.js';
import {Product as V1Product} from './../../Products.js';
import {PromotionCode as V1PromotionCode} from './../../PromotionCodes.js';
import {Quote as V1Quote} from './../../Quotes.js';
import {Review as V1Review} from './../../Reviews.js';
import {SetupIntent as V1SetupIntent} from './../../SetupIntents.js';
import {Source as V1Source} from './../../Sources.js';
import {SubscriptionSchedule as V1SubscriptionSchedule} from './../../SubscriptionSchedules.js';
import {TaxRate as V1TaxRate} from './../../TaxRates.js';
import {Topup as V1Topup} from './../../Topups.js';
import {Transfer as V1Transfer} from './../../Transfers.js';
import {Billing} from './../Billing/index.js';
import {Commerce} from './../Commerce/index.js';
import {Data} from './../Data/index.js';
import {Extend} from './../Extend/index.js';
import {MoneyManagement} from './../MoneyManagement/index.js';
import {OrchestratedCommerce} from './../OrchestratedCommerce/index.js';
import {Payments} from './../Payments/index.js';
import {Signals} from './../Signals/index.js';
export type Event =
  | V1AccountApplicationAuthorizedEvent
  | V1AccountApplicationDeauthorizedEvent
  | V1AccountBusinessTypeChangedEvent
  | V1AccountDetailsSubmittedEvent
  | V1AccountExternalAccountCreatedEvent
  | V1AccountExternalAccountDefaultForCurrencyChangedEvent
  | V1AccountExternalAccountDeletedEvent
  | V1AccountExternalAccountErroredEvent
  | V1AccountExternalAccountPayoutMethodAddedEvent
  | V1AccountExternalAccountPayoutMethodRemovedEvent
  | V1AccountExternalAccountTokenizedAccountNumberDeactivatedEvent
  | V1AccountExternalAccountUpdatedEvent
  | V1AccountExternalAccountVerificationFailedEvent
  | V1AccountRequirementsChangedEvent
  | V1AccountTosAcceptanceChangedEvent
  | V1AccountUpdatedEvent
  | V1ApplicationFeeCreatedEvent
  | V1ApplicationFeeRefundUpdatedEvent
  | V1ApplicationFeeRefundedEvent
  | V1AppsInstallCreatedEvent
  | V1AppsInstallDeletedEvent
  | V1AppsInstallUpdatedEvent
  | V1BalanceAvailableEvent
  | V1BalanceSettingsUpdatedEvent
  | V1BillingAlertTriggeredEvent
  | V1BillingCreditBalanceTransactionCreatedEvent
  | V1BillingCreditGrantCreatedEvent
  | V1BillingCreditGrantExpiresAtChangedEvent
  | V1BillingCreditGrantUpdatedEvent
  | V1BillingCreditGrantVoidedEvent
  | V1BillingMeterCreatedEvent
  | V1BillingMeterDeactivatedEvent
  | V1BillingMeterErrorReportTriggeredEvent
  | V1BillingMeterNoMeterFoundEvent
  | V1BillingMeterReactivatedEvent
  | V1BillingMeterUpdatedEvent
  | V1BillingPortalConfigurationCreatedEvent
  | V1BillingPortalConfigurationDeactivatedEvent
  | V1BillingPortalConfigurationFeaturesChangedEvent
  | V1BillingPortalConfigurationReactivatedEvent
  | V1BillingPortalConfigurationUpdatedEvent
  | V1BillingPortalSessionCreatedEvent
  | V1CapabilityActiveEvent
  | V1CapabilityInactiveEvent
  | V1CapabilityRequirementsChangedEvent
  | V1CapabilityUnrequestedEvent
  | V1CapabilityUpdatedEvent
  | V1CashBalanceFundsAvailableEvent
  | V1ChargeBalanceTransactionCreatedEvent
  | V1ChargeCapturedEvent
  | V1ChargeDisputeAppealNeedsResponseEvent
  | V1ChargeDisputeAppealUnderReviewEvent
  | V1ChargeDisputeClosedEvent
  | V1ChargeDisputeCreatedEvent
  | V1ChargeDisputeEnhancedEligibilityChangedEvent
  | V1ChargeDisputeEvidenceDueByChangedEvent
  | V1ChargeDisputeFundsReinstatedEvent
  | V1ChargeDisputeFundsWithdrawnEvent
  | V1ChargeDisputeLostEvent
  | V1ChargeDisputeNeedsResponseEvent
  | V1ChargeDisputePreventedEvent
  | V1ChargeDisputeSmartDisputesAvailableEvent
  | V1ChargeDisputeSmartDisputesRequiresEvidenceEvent
  | V1ChargeDisputeSmartDisputesUnavailableEvent
  | V1ChargeDisputeUnderReviewEvent
  | V1ChargeDisputeUpdatedEvent
  | V1ChargeDisputeWarningClosedEvent
  | V1ChargeDisputeWarningNeedsResponseEvent
  | V1ChargeDisputeWarningUnderReviewEvent
  | V1ChargeDisputeWonEvent
  | V1ChargeDisputedEvent
  | V1ChargeExpiredEvent
  | V1ChargeFailedEvent
  | V1ChargeFraudDetailsUpdatedEvent
  | V1ChargePendingEvent
  | V1ChargeReauthorizationFailedEvent
  | V1ChargeReauthorizationSucceededEvent
  | V1ChargeRefundUpdatedEvent
  | V1ChargeRefundedEvent
  | V1ChargeSucceededEvent
  | V1ChargeUpdatedEvent
  | V1CheckoutSessionAsyncPaymentFailedEvent
  | V1CheckoutSessionAsyncPaymentSucceededEvent
  | V1CheckoutSessionCompletedEvent
  | V1CheckoutSessionCreatedEvent
  | V1CheckoutSessionExpiredEvent
  | V1ClimateOrderCanceledEvent
  | V1ClimateOrderCreatedEvent
  | V1ClimateOrderDelayedEvent
  | V1ClimateOrderDeliveredEvent
  | V1ClimateOrderProductSubstitutedEvent
  | V1ClimateProductCreatedEvent
  | V1ClimateProductPricingUpdatedEvent
  | V1CouponCreatedEvent
  | V1CouponDeletedEvent
  | V1CouponUpdatedEvent
  | V1CreditNoteCreatedEvent
  | V1CreditNoteUpdatedEvent
  | V1CreditNoteVoidedEvent
  | V1CustomerAddressChangedEvent
  | V1CustomerCreatedEvent
  | V1CustomerDefaultSourceChangedEvent
  | V1CustomerDeletedEvent
  | V1CustomerDelinquentEvent
  | V1CustomerDiscountCreatedEvent
  | V1CustomerDiscountDeletedEvent
  | V1CustomerDiscountSourceChangedEvent
  | V1CustomerDiscountUpdatedEvent
  | V1CustomerInvoiceSettingsChangedEvent
  | V1CustomerNoLongerDelinquentEvent
  | V1CustomerNoLongerTaxExemptEvent
  | V1CustomerSourceErroredEvent
  | V1CustomerSourceExpirationChangedEvent
  | V1CustomerSourceTokenizedAccountNumberDeactivatedEvent
  | V1CustomerSourceValidatedEvent
  | V1CustomerSourceVerificationFailedEvent
  | V1CustomerSourceVerifiedEvent
  | V1CustomerSubscriptionActiveEvent
  | V1CustomerSubscriptionCancelAtChangedEvent
  | V1CustomerSubscriptionCreatedEvent
  | V1CustomerSubscriptionDefaultPaymentMethodChangedEvent
  | V1CustomerSubscriptionDeletedEvent
  | V1CustomerSubscriptionIncompleteEvent
  | V1CustomerSubscriptionIncompleteExpiredEvent
  | V1CustomerSubscriptionItemAddedEvent
  | V1CustomerSubscriptionItemPriceChangedEvent
  | V1CustomerSubscriptionItemQuantityChangedEvent
  | V1CustomerSubscriptionItemRemovedEvent
  | V1CustomerSubscriptionItemTaxRatesChangedEvent
  | V1CustomerSubscriptionPastDueEvent
  | V1CustomerSubscriptionPausedEvent
  | V1CustomerSubscriptionPendingUpdateAppliedEvent
  | V1CustomerSubscriptionPendingUpdateExpiredEvent
  | V1CustomerSubscriptionResumedEvent
  | V1CustomerSubscriptionTrialEndChangedEvent
  | V1CustomerSubscriptionTrialWillEndEvent
  | V1CustomerSubscriptionTrialingEvent
  | V1CustomerSubscriptionUnpaidEvent
  | V1CustomerSubscriptionUpdatedEvent
  | V1CustomerTaxExemptEvent
  | V1CustomerTaxExemptReverseEvent
  | V1CustomerTaxIdCreatedEvent
  | V1CustomerTaxIdDeletedEvent
  | V1CustomerTaxIdUnavailableEvent
  | V1CustomerTaxIdUnverifiedEvent
  | V1CustomerTaxIdUpdatedEvent
  | V1CustomerTaxIdVerifiedEvent
  | V1CustomerUpdatedEvent
  | V1CustomerCashBalanceTransactionCreatedEvent
  | V1EntitlementsActiveEntitlementSummaryEntitlementAddedEvent
  | V1EntitlementsActiveEntitlementSummaryEntitlementRemovedEvent
  | V1EntitlementsActiveEntitlementSummaryUpdatedEvent
  | V1FileCreatedEvent
  | V1FinancialConnectionsAccountAccountNumbersUpdatedEvent
  | V1FinancialConnectionsAccountBalanceRefreshFailedEvent
  | V1FinancialConnectionsAccountBalanceRefreshSucceededEvent
  | V1FinancialConnectionsAccountCreatedEvent
  | V1FinancialConnectionsAccountDeactivatedEvent
  | V1FinancialConnectionsAccountDisconnectedEvent
  | V1FinancialConnectionsAccountExpectedDeactivationDateUpdatedEvent
  | V1FinancialConnectionsAccountInferredBalancesRefreshFailedEvent
  | V1FinancialConnectionsAccountInferredBalancesRefreshSucceededEvent
  | V1FinancialConnectionsAccountOwnershipRefreshFailedEvent
  | V1FinancialConnectionsAccountOwnershipRefreshSucceededEvent
  | V1FinancialConnectionsAccountReactivatedEvent
  | V1FinancialConnectionsAccountRefreshedBalanceEvent
  | V1FinancialConnectionsAccountRefreshedOwnershipEvent
  | V1FinancialConnectionsAccountRefreshedTransactionsEvent
  | V1FinancialConnectionsAccountRiskIntelligenceRefreshFailedEvent
  | V1FinancialConnectionsAccountRiskIntelligenceRefreshSucceededEvent
  | V1FinancialConnectionsAccountSupportedPaymentMethodTypesUpdatedEvent
  | V1FinancialConnectionsAccountTransactionsRefreshFailedEvent
  | V1FinancialConnectionsAccountTransactionsRefreshSucceededEvent
  | V1FinancialConnectionsAccountUpcomingAccountNumberExpiryEvent
  | V1FinancialConnectionsAccountUpcomingDeactivationEvent
  | V1IdentityVerificationSessionCanceledEvent
  | V1IdentityVerificationSessionCreatedEvent
  | V1IdentityVerificationSessionProcessingEvent
  | V1IdentityVerificationSessionRedactedEvent
  | V1IdentityVerificationSessionRequiresInputEvent
  | V1IdentityVerificationSessionVerifiedEvent
  | V1InvoiceCreatedEvent
  | V1InvoiceDeletedEvent
  | V1InvoiceDiscountAddedEvent
  | V1InvoiceDiscountRemovedEvent
  | V1InvoiceFinalizationFailedEvent
  | V1InvoiceFinalizedEvent
  | V1InvoiceLineItemAddedEvent
  | V1InvoiceLineItemPricingChangedEvent
  | V1InvoiceLineItemQuantityChangedEvent
  | V1InvoiceLineItemRemovedEvent
  | V1InvoiceMarkedUncollectibleEvent
  | V1InvoiceOverdueEvent
  | V1InvoiceOverpaidEvent
  | V1InvoicePaidEvent
  | V1InvoicePaymentActionRequiredEvent
  | V1InvoicePaymentAttemptRequiredEvent
  | V1InvoicePaymentFailedEvent
  | V1InvoicePaymentSucceededEvent
  | V1InvoiceSentEvent
  | V1InvoiceUpcomingEvent
  | V1InvoiceUpdatedEvent
  | V1InvoiceVoidedEvent
  | V1InvoiceWillBeDueEvent
  | V1InvoicePaymentCanceledEvent
  | V1InvoicePaymentOpenEvent
  | V1InvoicePaymentPaidEvent
  | V1InvoiceitemAmountChangedEvent
  | V1InvoiceitemCreatedEvent
  | V1InvoiceitemDeletedEvent
  | V1InvoiceitemDiscountAddedEvent
  | V1InvoiceitemDiscountRemovedEvent
  | V1IssuingAuthorizationClosedEvent
  | V1IssuingAuthorizationCreatedEvent
  | V1IssuingAuthorizationExpiredEvent
  | V1IssuingAuthorizationReversedEvent
  | V1IssuingAuthorizationUpdatedEvent
  | V1IssuingCardActivatedEvent
  | V1IssuingCardCanceledEvent
  | V1IssuingCardCardDeliveredEvent
  | V1IssuingCardCardDeliveryFailedEvent
  | V1IssuingCardCardReturnedEvent
  | V1IssuingCardCardShippedEvent
  | V1IssuingCardCreatedEvent
  | V1IssuingCardDeactivatedEvent
  | V1IssuingCardOfflinePinActiveEvent
  | V1IssuingCardOfflinePinBlockedEvent
  | V1IssuingCardOfflinePinUpdatingEvent
  | V1IssuingCardOnlinePinActiveEvent
  | V1IssuingCardOnlinePinBlockedEvent
  | V1IssuingCardReplacedEvent
  | V1IssuingCardUpdatedEvent
  | V1IssuingCardholderActivatedEvent
  | V1IssuingCardholderBillingAddressChangedEvent
  | V1IssuingCardholderBlockedEvent
  | V1IssuingCardholderCreatedEvent
  | V1IssuingCardholderDeactivatedEvent
  | V1IssuingCardholderRequirementsChangedEvent
  | V1IssuingCardholderSpendingControlsChangedEvent
  | V1IssuingCardholderUpdatedEvent
  | V1IssuingDisputeClosedEvent
  | V1IssuingDisputeCreatedEvent
  | V1IssuingDisputeExpiredEvent
  | V1IssuingDisputeFundsReinstatedEvent
  | V1IssuingDisputeFundsRescindedEvent
  | V1IssuingDisputeLostEvent
  | V1IssuingDisputeSubmittedEvent
  | V1IssuingDisputeUpdatedEvent
  | V1IssuingDisputeWonEvent
  | V1IssuingPersonalizationDesignActivatedEvent
  | V1IssuingPersonalizationDesignCreatedEvent
  | V1IssuingPersonalizationDesignDeactivatedEvent
  | V1IssuingPersonalizationDesignRejectedEvent
  | V1IssuingPersonalizationDesignUpdatedEvent
  | V1IssuingTokenActivatedEvent
  | V1IssuingTokenCreatedEvent
  | V1IssuingTokenDeletedEvent
  | V1IssuingTokenMigratedEvent
  | V1IssuingTokenSuspendedEvent
  | V1IssuingTokenUpdatedEvent
  | V1IssuingTransactionCreatedEvent
  | V1IssuingTransactionDisputeLinkedEvent
  | V1IssuingTransactionPurchaseDetailsReceiptUpdatedEvent
  | V1IssuingTransactionUpdatedEvent
  | V1MandateActiveEvent
  | V1MandateInactiveEvent
  | V1MandatePendingEvent
  | V1MandateUpdatedEvent
  | V1PaymentAttemptRecordEntryAnomalousGuaranteedEvent
  | V1PaymentAttemptRecordEntryAuthenticatedEvent
  | V1PaymentAttemptRecordEntryAuthorizedEvent
  | V1PaymentAttemptRecordEntryCanceledEvent
  | V1PaymentAttemptRecordEntryCaptureInitiatedEvent
  | V1PaymentAttemptRecordEntryCaptureSettledEvent
  | V1PaymentAttemptRecordEntryFailedEvent
  | V1PaymentAttemptRecordEntryGuaranteedEvent
  | V1PaymentAttemptRecordEntryInitiatedEvent
  | V1PaymentAttemptRecordEntryRefundFailedEvent
  | V1PaymentAttemptRecordEntryRefundInitiatedEvent
  | V1PaymentAttemptRecordEntryRefundedEvent
  | V1PaymentIntentAmountCapturableUpdatedEvent
  | V1PaymentIntentCanceledEvent
  | V1PaymentIntentCreatedEvent
  | V1PaymentIntentPartiallyFundedEvent
  | V1PaymentIntentPaymentFailedEvent
  | V1PaymentIntentProcessingEvent
  | V1PaymentIntentRequiresActionEvent
  | V1PaymentIntentRequiresCaptureEvent
  | V1PaymentIntentRequiresReauthorizationEvent
  | V1PaymentIntentSucceededEvent
  | V1PaymentLinkActivatedEvent
  | V1PaymentLinkCreatedEvent
  | V1PaymentLinkDeactivatedEvent
  | V1PaymentLinkUpdatedEvent
  | V1PaymentMethodAllowRedisplayChangedEvent
  | V1PaymentMethodAttachedEvent
  | V1PaymentMethodAutomaticallyUpdatedEvent
  | V1PaymentMethodCreatedEvent
  | V1PaymentMethodDetachedEvent
  | V1PaymentMethodUpdatedEvent
  | V1PayoutCanceledEvent
  | V1PayoutCreatedEvent
  | V1PayoutFailedEvent
  | V1PayoutInTransitEvent
  | V1PayoutPaidEvent
  | V1PayoutReconciliationCompletedEvent
  | V1PayoutUpdatedEvent
  | V1PersonAddressChangedEvent
  | V1PersonCreatedEvent
  | V1PersonDeletedEvent
  | V1PersonIdNumberChangedEvent
  | V1PersonRelationshipChangedEvent
  | V1PersonRequirementsChangedEvent
  | V1PersonUpdatedEvent
  | V1PlanCreatedEvent
  | V1PlanDeletedEvent
  | V1PlanUpdatedEvent
  | V1PriceActivatedEvent
  | V1PriceCreatedEvent
  | V1PriceDeactivatedEvent
  | V1PriceDeletedEvent
  | V1PriceLookupKeyChangedEvent
  | V1PriceTaxBehaviorChangedEvent
  | V1PriceUpdatedEvent
  | V1ProductActivatedEvent
  | V1ProductCreatedEvent
  | V1ProductDeactivatedEvent
  | V1ProductDefaultPriceChangedEvent
  | V1ProductDeletedEvent
  | V1ProductTaxCodeChangedEvent
  | V1ProductUpdatedEvent
  | V1PromotionCodeCreatedEvent
  | V1PromotionCodeFullyRedeemedEvent
  | V1PromotionCodeUpdatedEvent
  | V1QuoteAcceptedEvent
  | V1QuoteCanceledEvent
  | V1QuoteCreatedEvent
  | V1QuoteFinalizedEvent
  | V1RadarEarlyFraudWarningActionableChangedEvent
  | V1RadarEarlyFraudWarningCreatedEvent
  | V1RadarEarlyFraudWarningUpdatedEvent
  | V1RefundCanceledEvent
  | V1RefundCreatedEvent
  | V1RefundFailedEvent
  | V1RefundPendingEvent
  | V1RefundRequiresActionEvent
  | V1RefundSucceededEvent
  | V1RefundUpdatedEvent
  | V1ReportingReportTypeDataAvailableEvent
  | V1ReserveHoldReleaseScheduleChangedEvent
  | V1ReservePlanPercentChangedEvent
  | V1ReviewApprovedEvent
  | V1ReviewClosedEvent
  | V1ReviewOpenedEvent
  | V1SetupIntentCanceledEvent
  | V1SetupIntentCreatedEvent
  | V1SetupIntentProcessingEvent
  | V1SetupIntentRequiresActionEvent
  | V1SetupIntentRequiresConfirmationEvent
  | V1SetupIntentRequiresPaymentMethodEvent
  | V1SetupIntentSetupFailedEvent
  | V1SetupIntentSucceededEvent
  | V1SigmaScheduledQueryRunCreatedEvent
  | V1SourceCanceledEvent
  | V1SourceChargeableEvent
  | V1SourceConsumedEvent
  | V1SourceFailedEvent
  | V1SourceMandateNotificationPendingEvent
  | V1SourceMandateNotificationSubmittedEvent
  | V1SourceMandateRevokedEvent
  | V1SourcePendingEvent
  | V1SourceRefundAttributesRequiredEvent
  | V1SourceTransactionFailedEvent
  | V1SourceTransactionPendingEvent
  | V1SourceTransactionSucceededEvent
  | V1SubscriptionScheduleAbortedEvent
  | V1SubscriptionScheduleCanceledEvent
  | V1SubscriptionScheduleCompletedEvent
  | V1SubscriptionScheduleCreatedEvent
  | V1SubscriptionScheduleExpiringEvent
  | V1SubscriptionSchedulePhaseAddedEvent
  | V1SubscriptionSchedulePhaseDefaultTaxRatesChangedEvent
  | V1SubscriptionSchedulePhaseEndDateChangedEvent
  | V1SubscriptionSchedulePhaseRemovedEvent
  | V1SubscriptionSchedulePhaseStartedEvent
  | V1SubscriptionSchedulePhaseTrialEndChangedEvent
  | V1SubscriptionScheduleReleasedEvent
  | V1SubscriptionScheduleUpdatedEvent
  | V1TaxSettingsActiveEvent
  | V1TaxSettingsPendingEvent
  | V1TaxSettingsUpdatedEvent
  | V1TaxRateActivatedEvent
  | V1TaxRateCreatedEvent
  | V1TaxRateDeactivatedEvent
  | V1TaxRateUpdatedEvent
  | V1TerminalReaderActionFailedEvent
  | V1TerminalReaderActionSucceededEvent
  | V1TerminalReaderActionUpdatedEvent
  | V1TestHelpersTestClockAdvancingEvent
  | V1TestHelpersTestClockCreatedEvent
  | V1TestHelpersTestClockDeletedEvent
  | V1TestHelpersTestClockInternalFailureEvent
  | V1TestHelpersTestClockReadyEvent
  | V1TopupCanceledEvent
  | V1TopupCreatedEvent
  | V1TopupFailedEvent
  | V1TopupReversedEvent
  | V1TopupSucceededEvent
  | V1TransferCreatedEvent
  | V1TransferReversedEvent
  | V1TransferUpdatedEvent
  | V1TreasuryReceivedDebitFailedEvent
  | V1TreasuryReceivedDebitSucceededEvent
  | V2BillingContractActivatedEvent
  | V2BillingContractCanceledEvent
  | V2BillingContractCancellationScheduledEvent
  | V2BillingContractCancellationUnscheduledEvent
  | V2BillingContractCollectionBlockedEvent
  | V2BillingContractCollectionCurrentEvent
  | V2BillingContractCollectionPastDueEvent
  | V2BillingContractCollectionUnpaidEvent
  | V2BillingContractCreatedEvent
  | V2BillingContractEndedEvent
  | V2BillingContractUpdatedEvent
  | V2BillingContractTermCreatedEvent
  | V2BillingContractTermDeletedEvent
  | V2BillingContractTermPricingOverrideEndedEvent
  | V2BillingContractTermPricingOverrideStartedEvent
  | V2BillingContractTermRecurringPriceEndedEvent
  | V2BillingContractTermRecurringPriceStartedEvent
  | V2BillingContractTermScheduledFeeServicePeriodEndedEvent
  | V2BillingContractTermScheduledFeeServicePeriodStartedEvent
  | V2BillingContractTermTimeCommitmentEndedEvent
  | V2BillingContractTermTimeCommitmentRenewedEvent
  | V2BillingContractTermTimeCommitmentStartedEvent
  | V2BillingContractTermUpdatedEvent
  | V2CommerceProductCatalogImportsFailedEvent
  | V2CommerceProductCatalogImportsProcessingEvent
  | V2CommerceProductCatalogImportsSucceededEvent
  | V2CommerceProductCatalogImportsSucceededWithErrorsEvent
  | V2CoreAccountClosedEvent
  | V2CoreAccountConnectedEvent
  | V2CoreAccountCreatedEvent
  | V2CoreAccountDisconnectedEvent
  | V2CoreAccountUpdatedEvent
  | V2CoreAccountIncludingConfigurationCustomerCapabilityStatusUpdatedEvent
  | V2CoreAccountIncludingConfigurationCustomerUpdatedEvent
  | V2CoreAccountIncludingConfigurationMerchantCapabilityStatusUpdatedEvent
  | V2CoreAccountIncludingConfigurationMerchantUpdatedEvent
  | V2CoreAccountIncludingConfigurationMoneyManagerCapabilityStatusUpdatedEvent
  | V2CoreAccountIncludingConfigurationMoneyManagerUpdatedEvent
  | V2CoreAccountIncludingConfigurationRecipientCapabilityStatusUpdatedEvent
  | V2CoreAccountIncludingConfigurationRecipientUpdatedEvent
  | V2CoreAccountIncludingDefaultsUpdatedEvent
  | V2CoreAccountIncludingFutureRequirementsUpdatedEvent
  | V2CoreAccountIncludingIdentityUpdatedEvent
  | V2CoreAccountIncludingRequirementsUpdatedEvent
  | V2CoreAccountLinkReturnedEvent
  | V2CoreAccountPersonCreatedEvent
  | V2CoreAccountPersonDeletedEvent
  | V2CoreAccountPersonUpdatedEvent
  | V2CoreApprovalRequestApprovedEvent
  | V2CoreApprovalRequestCanceledEvent
  | V2CoreApprovalRequestCreatedEvent
  | V2CoreApprovalRequestExpiredEvent
  | V2CoreApprovalRequestFailedEvent
  | V2CoreApprovalRequestRejectedEvent
  | V2CoreApprovalRequestSucceededEvent
  | V2CoreBatchJobBatchFailedEvent
  | V2CoreBatchJobCanceledEvent
  | V2CoreBatchJobCompletedEvent
  | V2CoreBatchJobCreatedEvent
  | V2CoreBatchJobReadyForUploadEvent
  | V2CoreBatchJobTimeoutEvent
  | V2CoreBatchJobUpdatedEvent
  | V2CoreBatchJobUploadTimeoutEvent
  | V2CoreBatchJobValidatingEvent
  | V2CoreBatchJobValidationFailedEvent
  | V2CoreClaimableSandboxClaimedEvent
  | V2CoreClaimableSandboxCreatedEvent
  | V2CoreClaimableSandboxExpiredEvent
  | V2CoreClaimableSandboxExpiringEvent
  | V2CoreClaimableSandboxUpdatedEvent
  | V2CoreEventDestinationPingEvent
  | V2CoreHealthEventGenerationFailureResolvedEvent
  | V2DataQueryRunCreatedEvent
  | V2DataQueryRunFailedEvent
  | V2DataQueryRunSucceededEvent
  | V2DataQueryRunUpdatedEvent
  | V2DataReportRunCreatedEvent
  | V2DataReportRunFailedEvent
  | V2DataReportRunSucceededEvent
  | V2DataReportRunUpdatedEvent
  | V2DataReportingQueryRunCreatedEvent
  | V2DataReportingQueryRunFailedEvent
  | V2DataReportingQueryRunSucceededEvent
  | V2DataReportingQueryRunUpdatedEvent
  | V2ExtendWorkflowRunFailedEvent
  | V2ExtendWorkflowRunStartedEvent
  | V2ExtendWorkflowRunSucceededEvent
  | V2MoneyManagementAdjustmentCreatedEvent
  | V2MoneyManagementFinancialAccountCreatedEvent
  | V2MoneyManagementFinancialAccountUpdatedEvent
  | V2MoneyManagementFinancialAddressActivatedEvent
  | V2MoneyManagementFinancialAddressFailedEvent
  | V2MoneyManagementInboundTransferAvailableEvent
  | V2MoneyManagementInboundTransferBankDebitFailedEvent
  | V2MoneyManagementInboundTransferBankDebitProcessingEvent
  | V2MoneyManagementInboundTransferBankDebitQueuedEvent
  | V2MoneyManagementInboundTransferBankDebitReturnedEvent
  | V2MoneyManagementInboundTransferBankDebitSucceededEvent
  | V2MoneyManagementOutboundPaymentCanceledEvent
  | V2MoneyManagementOutboundPaymentCreatedEvent
  | V2MoneyManagementOutboundPaymentFailedEvent
  | V2MoneyManagementOutboundPaymentPostedEvent
  | V2MoneyManagementOutboundPaymentReturnedEvent
  | V2MoneyManagementOutboundPaymentUnderReviewEvent
  | V2MoneyManagementOutboundPaymentUpdatedEvent
  | V2MoneyManagementOutboundTransferCanceledEvent
  | V2MoneyManagementOutboundTransferCreatedEvent
  | V2MoneyManagementOutboundTransferFailedEvent
  | V2MoneyManagementOutboundTransferPostedEvent
  | V2MoneyManagementOutboundTransferReturnedEvent
  | V2MoneyManagementOutboundTransferUnderReviewEvent
  | V2MoneyManagementOutboundTransferUpdatedEvent
  | V2MoneyManagementPayoutIntentCanceledEvent
  | V2MoneyManagementPayoutIntentCreatedEvent
  | V2MoneyManagementPayoutIntentPendingEvent
  | V2MoneyManagementPayoutIntentPostedEvent
  | V2MoneyManagementPayoutIntentProcessingEvent
  | V2MoneyManagementPayoutIntentRequiresActionEvent
  | V2MoneyManagementPayoutIntentUpdatedEvent
  | V2MoneyManagementPayoutMethodCreatedEvent
  | V2MoneyManagementPayoutMethodUpdatedEvent
  | V2MoneyManagementReceivedCreditAvailableEvent
  | V2MoneyManagementReceivedCreditFailedEvent
  | V2MoneyManagementReceivedCreditReturnedEvent
  | V2MoneyManagementReceivedCreditSucceededEvent
  | V2MoneyManagementReceivedDebitCanceledEvent
  | V2MoneyManagementReceivedDebitFailedEvent
  | V2MoneyManagementReceivedDebitPendingEvent
  | V2MoneyManagementReceivedDebitSucceededEvent
  | V2MoneyManagementReceivedDebitUpdatedEvent
  | V2MoneyManagementRecipientVerificationCreatedEvent
  | V2MoneyManagementRecipientVerificationUpdatedEvent
  | V2MoneyManagementSpendingMandateCanceledEvent
  | V2MoneyManagementSpendingMandateCreatedEvent
  | V2MoneyManagementSpendingMandateUpdatedEvent
  | V2MoneyManagementTransactionCreatedEvent
  | V2MoneyManagementTransactionUpdatedEvent
  | V2OrchestratedCommerceAgreementConfirmedEvent
  | V2OrchestratedCommerceAgreementCreatedEvent
  | V2OrchestratedCommerceAgreementPartiallyConfirmedEvent
  | V2OrchestratedCommerceAgreementTerminatedEvent
  | V2PaymentsOffSessionPaymentAttemptFailedEvent
  | V2PaymentsOffSessionPaymentAttemptStartedEvent
  | V2PaymentsOffSessionPaymentCanceledEvent
  | V2PaymentsOffSessionPaymentCreatedEvent
  | V2PaymentsOffSessionPaymentFailedEvent
  | V2PaymentsOffSessionPaymentPausedEvent
  | V2PaymentsOffSessionPaymentResumedEvent
  | V2PaymentsOffSessionPaymentSucceededEvent
  | V2SignalsAccountEvaluationCompleteEvent
  | V2SignalsAccountSignalFraudulentMerchantReadyEvent
  | V2SignalsAccountSignalFraudulentWebsiteReadyEvent;

export type EventNotification =
  | V1AccountApplicationAuthorizedEventNotification
  | V1AccountApplicationDeauthorizedEventNotification
  | V1AccountBusinessTypeChangedEventNotification
  | V1AccountDetailsSubmittedEventNotification
  | V1AccountExternalAccountCreatedEventNotification
  | V1AccountExternalAccountDefaultForCurrencyChangedEventNotification
  | V1AccountExternalAccountDeletedEventNotification
  | V1AccountExternalAccountErroredEventNotification
  | V1AccountExternalAccountPayoutMethodAddedEventNotification
  | V1AccountExternalAccountPayoutMethodRemovedEventNotification
  | V1AccountExternalAccountTokenizedAccountNumberDeactivatedEventNotification
  | V1AccountExternalAccountUpdatedEventNotification
  | V1AccountExternalAccountVerificationFailedEventNotification
  | V1AccountRequirementsChangedEventNotification
  | V1AccountTosAcceptanceChangedEventNotification
  | V1AccountUpdatedEventNotification
  | V1ApplicationFeeCreatedEventNotification
  | V1ApplicationFeeRefundUpdatedEventNotification
  | V1ApplicationFeeRefundedEventNotification
  | V1AppsInstallCreatedEventNotification
  | V1AppsInstallDeletedEventNotification
  | V1AppsInstallUpdatedEventNotification
  | V1BalanceAvailableEventNotification
  | V1BalanceSettingsUpdatedEventNotification
  | V1BillingAlertTriggeredEventNotification
  | V1BillingCreditBalanceTransactionCreatedEventNotification
  | V1BillingCreditGrantCreatedEventNotification
  | V1BillingCreditGrantExpiresAtChangedEventNotification
  | V1BillingCreditGrantUpdatedEventNotification
  | V1BillingCreditGrantVoidedEventNotification
  | V1BillingMeterCreatedEventNotification
  | V1BillingMeterDeactivatedEventNotification
  | V1BillingMeterErrorReportTriggeredEventNotification
  | V1BillingMeterNoMeterFoundEventNotification
  | V1BillingMeterReactivatedEventNotification
  | V1BillingMeterUpdatedEventNotification
  | V1BillingPortalConfigurationCreatedEventNotification
  | V1BillingPortalConfigurationDeactivatedEventNotification
  | V1BillingPortalConfigurationFeaturesChangedEventNotification
  | V1BillingPortalConfigurationReactivatedEventNotification
  | V1BillingPortalConfigurationUpdatedEventNotification
  | V1BillingPortalSessionCreatedEventNotification
  | V1CapabilityActiveEventNotification
  | V1CapabilityInactiveEventNotification
  | V1CapabilityRequirementsChangedEventNotification
  | V1CapabilityUnrequestedEventNotification
  | V1CapabilityUpdatedEventNotification
  | V1CashBalanceFundsAvailableEventNotification
  | V1ChargeBalanceTransactionCreatedEventNotification
  | V1ChargeCapturedEventNotification
  | V1ChargeDisputeAppealNeedsResponseEventNotification
  | V1ChargeDisputeAppealUnderReviewEventNotification
  | V1ChargeDisputeClosedEventNotification
  | V1ChargeDisputeCreatedEventNotification
  | V1ChargeDisputeEnhancedEligibilityChangedEventNotification
  | V1ChargeDisputeEvidenceDueByChangedEventNotification
  | V1ChargeDisputeFundsReinstatedEventNotification
  | V1ChargeDisputeFundsWithdrawnEventNotification
  | V1ChargeDisputeLostEventNotification
  | V1ChargeDisputeNeedsResponseEventNotification
  | V1ChargeDisputePreventedEventNotification
  | V1ChargeDisputeSmartDisputesAvailableEventNotification
  | V1ChargeDisputeSmartDisputesRequiresEvidenceEventNotification
  | V1ChargeDisputeSmartDisputesUnavailableEventNotification
  | V1ChargeDisputeUnderReviewEventNotification
  | V1ChargeDisputeUpdatedEventNotification
  | V1ChargeDisputeWarningClosedEventNotification
  | V1ChargeDisputeWarningNeedsResponseEventNotification
  | V1ChargeDisputeWarningUnderReviewEventNotification
  | V1ChargeDisputeWonEventNotification
  | V1ChargeDisputedEventNotification
  | V1ChargeExpiredEventNotification
  | V1ChargeFailedEventNotification
  | V1ChargeFraudDetailsUpdatedEventNotification
  | V1ChargePendingEventNotification
  | V1ChargeReauthorizationFailedEventNotification
  | V1ChargeReauthorizationSucceededEventNotification
  | V1ChargeRefundUpdatedEventNotification
  | V1ChargeRefundedEventNotification
  | V1ChargeSucceededEventNotification
  | V1ChargeUpdatedEventNotification
  | V1CheckoutSessionAsyncPaymentFailedEventNotification
  | V1CheckoutSessionAsyncPaymentSucceededEventNotification
  | V1CheckoutSessionCompletedEventNotification
  | V1CheckoutSessionCreatedEventNotification
  | V1CheckoutSessionExpiredEventNotification
  | V1ClimateOrderCanceledEventNotification
  | V1ClimateOrderCreatedEventNotification
  | V1ClimateOrderDelayedEventNotification
  | V1ClimateOrderDeliveredEventNotification
  | V1ClimateOrderProductSubstitutedEventNotification
  | V1ClimateProductCreatedEventNotification
  | V1ClimateProductPricingUpdatedEventNotification
  | V1CouponCreatedEventNotification
  | V1CouponDeletedEventNotification
  | V1CouponUpdatedEventNotification
  | V1CreditNoteCreatedEventNotification
  | V1CreditNoteUpdatedEventNotification
  | V1CreditNoteVoidedEventNotification
  | V1CustomerAddressChangedEventNotification
  | V1CustomerCreatedEventNotification
  | V1CustomerDefaultSourceChangedEventNotification
  | V1CustomerDeletedEventNotification
  | V1CustomerDelinquentEventNotification
  | V1CustomerDiscountCreatedEventNotification
  | V1CustomerDiscountDeletedEventNotification
  | V1CustomerDiscountSourceChangedEventNotification
  | V1CustomerDiscountUpdatedEventNotification
  | V1CustomerInvoiceSettingsChangedEventNotification
  | V1CustomerNoLongerDelinquentEventNotification
  | V1CustomerNoLongerTaxExemptEventNotification
  | V1CustomerSourceErroredEventNotification
  | V1CustomerSourceExpirationChangedEventNotification
  | V1CustomerSourceTokenizedAccountNumberDeactivatedEventNotification
  | V1CustomerSourceValidatedEventNotification
  | V1CustomerSourceVerificationFailedEventNotification
  | V1CustomerSourceVerifiedEventNotification
  | V1CustomerSubscriptionActiveEventNotification
  | V1CustomerSubscriptionCancelAtChangedEventNotification
  | V1CustomerSubscriptionCreatedEventNotification
  | V1CustomerSubscriptionDefaultPaymentMethodChangedEventNotification
  | V1CustomerSubscriptionDeletedEventNotification
  | V1CustomerSubscriptionIncompleteEventNotification
  | V1CustomerSubscriptionIncompleteExpiredEventNotification
  | V1CustomerSubscriptionItemAddedEventNotification
  | V1CustomerSubscriptionItemPriceChangedEventNotification
  | V1CustomerSubscriptionItemQuantityChangedEventNotification
  | V1CustomerSubscriptionItemRemovedEventNotification
  | V1CustomerSubscriptionItemTaxRatesChangedEventNotification
  | V1CustomerSubscriptionPastDueEventNotification
  | V1CustomerSubscriptionPausedEventNotification
  | V1CustomerSubscriptionPendingUpdateAppliedEventNotification
  | V1CustomerSubscriptionPendingUpdateExpiredEventNotification
  | V1CustomerSubscriptionResumedEventNotification
  | V1CustomerSubscriptionTrialEndChangedEventNotification
  | V1CustomerSubscriptionTrialWillEndEventNotification
  | V1CustomerSubscriptionTrialingEventNotification
  | V1CustomerSubscriptionUnpaidEventNotification
  | V1CustomerSubscriptionUpdatedEventNotification
  | V1CustomerTaxExemptEventNotification
  | V1CustomerTaxExemptReverseEventNotification
  | V1CustomerTaxIdCreatedEventNotification
  | V1CustomerTaxIdDeletedEventNotification
  | V1CustomerTaxIdUnavailableEventNotification
  | V1CustomerTaxIdUnverifiedEventNotification
  | V1CustomerTaxIdUpdatedEventNotification
  | V1CustomerTaxIdVerifiedEventNotification
  | V1CustomerUpdatedEventNotification
  | V1CustomerCashBalanceTransactionCreatedEventNotification
  | V1EntitlementsActiveEntitlementSummaryEntitlementAddedEventNotification
  | V1EntitlementsActiveEntitlementSummaryEntitlementRemovedEventNotification
  | V1EntitlementsActiveEntitlementSummaryUpdatedEventNotification
  | V1FileCreatedEventNotification
  | V1FinancialConnectionsAccountAccountNumbersUpdatedEventNotification
  | V1FinancialConnectionsAccountBalanceRefreshFailedEventNotification
  | V1FinancialConnectionsAccountBalanceRefreshSucceededEventNotification
  | V1FinancialConnectionsAccountCreatedEventNotification
  | V1FinancialConnectionsAccountDeactivatedEventNotification
  | V1FinancialConnectionsAccountDisconnectedEventNotification
  | V1FinancialConnectionsAccountExpectedDeactivationDateUpdatedEventNotification
  | V1FinancialConnectionsAccountInferredBalancesRefreshFailedEventNotification
  | V1FinancialConnectionsAccountInferredBalancesRefreshSucceededEventNotification
  | V1FinancialConnectionsAccountOwnershipRefreshFailedEventNotification
  | V1FinancialConnectionsAccountOwnershipRefreshSucceededEventNotification
  | V1FinancialConnectionsAccountReactivatedEventNotification
  | V1FinancialConnectionsAccountRefreshedBalanceEventNotification
  | V1FinancialConnectionsAccountRefreshedOwnershipEventNotification
  | V1FinancialConnectionsAccountRefreshedTransactionsEventNotification
  | V1FinancialConnectionsAccountRiskIntelligenceRefreshFailedEventNotification
  | V1FinancialConnectionsAccountRiskIntelligenceRefreshSucceededEventNotification
  | V1FinancialConnectionsAccountSupportedPaymentMethodTypesUpdatedEventNotification
  | V1FinancialConnectionsAccountTransactionsRefreshFailedEventNotification
  | V1FinancialConnectionsAccountTransactionsRefreshSucceededEventNotification
  | V1FinancialConnectionsAccountUpcomingAccountNumberExpiryEventNotification
  | V1FinancialConnectionsAccountUpcomingDeactivationEventNotification
  | V1IdentityVerificationSessionCanceledEventNotification
  | V1IdentityVerificationSessionCreatedEventNotification
  | V1IdentityVerificationSessionProcessingEventNotification
  | V1IdentityVerificationSessionRedactedEventNotification
  | V1IdentityVerificationSessionRequiresInputEventNotification
  | V1IdentityVerificationSessionVerifiedEventNotification
  | V1InvoiceCreatedEventNotification
  | V1InvoiceDeletedEventNotification
  | V1InvoiceDiscountAddedEventNotification
  | V1InvoiceDiscountRemovedEventNotification
  | V1InvoiceFinalizationFailedEventNotification
  | V1InvoiceFinalizedEventNotification
  | V1InvoiceLineItemAddedEventNotification
  | V1InvoiceLineItemPricingChangedEventNotification
  | V1InvoiceLineItemQuantityChangedEventNotification
  | V1InvoiceLineItemRemovedEventNotification
  | V1InvoiceMarkedUncollectibleEventNotification
  | V1InvoiceOverdueEventNotification
  | V1InvoiceOverpaidEventNotification
  | V1InvoicePaidEventNotification
  | V1InvoicePaymentActionRequiredEventNotification
  | V1InvoicePaymentAttemptRequiredEventNotification
  | V1InvoicePaymentFailedEventNotification
  | V1InvoicePaymentSucceededEventNotification
  | V1InvoiceSentEventNotification
  | V1InvoiceUpcomingEventNotification
  | V1InvoiceUpdatedEventNotification
  | V1InvoiceVoidedEventNotification
  | V1InvoiceWillBeDueEventNotification
  | V1InvoicePaymentCanceledEventNotification
  | V1InvoicePaymentOpenEventNotification
  | V1InvoicePaymentPaidEventNotification
  | V1InvoiceitemAmountChangedEventNotification
  | V1InvoiceitemCreatedEventNotification
  | V1InvoiceitemDeletedEventNotification
  | V1InvoiceitemDiscountAddedEventNotification
  | V1InvoiceitemDiscountRemovedEventNotification
  | V1IssuingAuthorizationClosedEventNotification
  | V1IssuingAuthorizationCreatedEventNotification
  | V1IssuingAuthorizationExpiredEventNotification
  | V1IssuingAuthorizationReversedEventNotification
  | V1IssuingAuthorizationUpdatedEventNotification
  | V1IssuingCardActivatedEventNotification
  | V1IssuingCardCanceledEventNotification
  | V1IssuingCardCardDeliveredEventNotification
  | V1IssuingCardCardDeliveryFailedEventNotification
  | V1IssuingCardCardReturnedEventNotification
  | V1IssuingCardCardShippedEventNotification
  | V1IssuingCardCreatedEventNotification
  | V1IssuingCardDeactivatedEventNotification
  | V1IssuingCardOfflinePinActiveEventNotification
  | V1IssuingCardOfflinePinBlockedEventNotification
  | V1IssuingCardOfflinePinUpdatingEventNotification
  | V1IssuingCardOnlinePinActiveEventNotification
  | V1IssuingCardOnlinePinBlockedEventNotification
  | V1IssuingCardReplacedEventNotification
  | V1IssuingCardUpdatedEventNotification
  | V1IssuingCardholderActivatedEventNotification
  | V1IssuingCardholderBillingAddressChangedEventNotification
  | V1IssuingCardholderBlockedEventNotification
  | V1IssuingCardholderCreatedEventNotification
  | V1IssuingCardholderDeactivatedEventNotification
  | V1IssuingCardholderRequirementsChangedEventNotification
  | V1IssuingCardholderSpendingControlsChangedEventNotification
  | V1IssuingCardholderUpdatedEventNotification
  | V1IssuingDisputeClosedEventNotification
  | V1IssuingDisputeCreatedEventNotification
  | V1IssuingDisputeExpiredEventNotification
  | V1IssuingDisputeFundsReinstatedEventNotification
  | V1IssuingDisputeFundsRescindedEventNotification
  | V1IssuingDisputeLostEventNotification
  | V1IssuingDisputeSubmittedEventNotification
  | V1IssuingDisputeUpdatedEventNotification
  | V1IssuingDisputeWonEventNotification
  | V1IssuingPersonalizationDesignActivatedEventNotification
  | V1IssuingPersonalizationDesignCreatedEventNotification
  | V1IssuingPersonalizationDesignDeactivatedEventNotification
  | V1IssuingPersonalizationDesignRejectedEventNotification
  | V1IssuingPersonalizationDesignUpdatedEventNotification
  | V1IssuingTokenActivatedEventNotification
  | V1IssuingTokenCreatedEventNotification
  | V1IssuingTokenDeletedEventNotification
  | V1IssuingTokenMigratedEventNotification
  | V1IssuingTokenSuspendedEventNotification
  | V1IssuingTokenUpdatedEventNotification
  | V1IssuingTransactionCreatedEventNotification
  | V1IssuingTransactionDisputeLinkedEventNotification
  | V1IssuingTransactionPurchaseDetailsReceiptUpdatedEventNotification
  | V1IssuingTransactionUpdatedEventNotification
  | V1MandateActiveEventNotification
  | V1MandateInactiveEventNotification
  | V1MandatePendingEventNotification
  | V1MandateUpdatedEventNotification
  | V1PaymentAttemptRecordEntryAnomalousGuaranteedEventNotification
  | V1PaymentAttemptRecordEntryAuthenticatedEventNotification
  | V1PaymentAttemptRecordEntryAuthorizedEventNotification
  | V1PaymentAttemptRecordEntryCanceledEventNotification
  | V1PaymentAttemptRecordEntryCaptureInitiatedEventNotification
  | V1PaymentAttemptRecordEntryCaptureSettledEventNotification
  | V1PaymentAttemptRecordEntryFailedEventNotification
  | V1PaymentAttemptRecordEntryGuaranteedEventNotification
  | V1PaymentAttemptRecordEntryInitiatedEventNotification
  | V1PaymentAttemptRecordEntryRefundFailedEventNotification
  | V1PaymentAttemptRecordEntryRefundInitiatedEventNotification
  | V1PaymentAttemptRecordEntryRefundedEventNotification
  | V1PaymentIntentAmountCapturableUpdatedEventNotification
  | V1PaymentIntentCanceledEventNotification
  | V1PaymentIntentCreatedEventNotification
  | V1PaymentIntentPartiallyFundedEventNotification
  | V1PaymentIntentPaymentFailedEventNotification
  | V1PaymentIntentProcessingEventNotification
  | V1PaymentIntentRequiresActionEventNotification
  | V1PaymentIntentRequiresCaptureEventNotification
  | V1PaymentIntentRequiresReauthorizationEventNotification
  | V1PaymentIntentSucceededEventNotification
  | V1PaymentLinkActivatedEventNotification
  | V1PaymentLinkCreatedEventNotification
  | V1PaymentLinkDeactivatedEventNotification
  | V1PaymentLinkUpdatedEventNotification
  | V1PaymentMethodAllowRedisplayChangedEventNotification
  | V1PaymentMethodAttachedEventNotification
  | V1PaymentMethodAutomaticallyUpdatedEventNotification
  | V1PaymentMethodCreatedEventNotification
  | V1PaymentMethodDetachedEventNotification
  | V1PaymentMethodUpdatedEventNotification
  | V1PayoutCanceledEventNotification
  | V1PayoutCreatedEventNotification
  | V1PayoutFailedEventNotification
  | V1PayoutInTransitEventNotification
  | V1PayoutPaidEventNotification
  | V1PayoutReconciliationCompletedEventNotification
  | V1PayoutUpdatedEventNotification
  | V1PersonAddressChangedEventNotification
  | V1PersonCreatedEventNotification
  | V1PersonDeletedEventNotification
  | V1PersonIdNumberChangedEventNotification
  | V1PersonRelationshipChangedEventNotification
  | V1PersonRequirementsChangedEventNotification
  | V1PersonUpdatedEventNotification
  | V1PlanCreatedEventNotification
  | V1PlanDeletedEventNotification
  | V1PlanUpdatedEventNotification
  | V1PriceActivatedEventNotification
  | V1PriceCreatedEventNotification
  | V1PriceDeactivatedEventNotification
  | V1PriceDeletedEventNotification
  | V1PriceLookupKeyChangedEventNotification
  | V1PriceTaxBehaviorChangedEventNotification
  | V1PriceUpdatedEventNotification
  | V1ProductActivatedEventNotification
  | V1ProductCreatedEventNotification
  | V1ProductDeactivatedEventNotification
  | V1ProductDefaultPriceChangedEventNotification
  | V1ProductDeletedEventNotification
  | V1ProductTaxCodeChangedEventNotification
  | V1ProductUpdatedEventNotification
  | V1PromotionCodeCreatedEventNotification
  | V1PromotionCodeFullyRedeemedEventNotification
  | V1PromotionCodeUpdatedEventNotification
  | V1QuoteAcceptedEventNotification
  | V1QuoteCanceledEventNotification
  | V1QuoteCreatedEventNotification
  | V1QuoteFinalizedEventNotification
  | V1RadarEarlyFraudWarningActionableChangedEventNotification
  | V1RadarEarlyFraudWarningCreatedEventNotification
  | V1RadarEarlyFraudWarningUpdatedEventNotification
  | V1RefundCanceledEventNotification
  | V1RefundCreatedEventNotification
  | V1RefundFailedEventNotification
  | V1RefundPendingEventNotification
  | V1RefundRequiresActionEventNotification
  | V1RefundSucceededEventNotification
  | V1RefundUpdatedEventNotification
  | V1ReportingReportTypeDataAvailableEventNotification
  | V1ReserveHoldReleaseScheduleChangedEventNotification
  | V1ReservePlanPercentChangedEventNotification
  | V1ReviewApprovedEventNotification
  | V1ReviewClosedEventNotification
  | V1ReviewOpenedEventNotification
  | V1SetupIntentCanceledEventNotification
  | V1SetupIntentCreatedEventNotification
  | V1SetupIntentProcessingEventNotification
  | V1SetupIntentRequiresActionEventNotification
  | V1SetupIntentRequiresConfirmationEventNotification
  | V1SetupIntentRequiresPaymentMethodEventNotification
  | V1SetupIntentSetupFailedEventNotification
  | V1SetupIntentSucceededEventNotification
  | V1SigmaScheduledQueryRunCreatedEventNotification
  | V1SourceCanceledEventNotification
  | V1SourceChargeableEventNotification
  | V1SourceConsumedEventNotification
  | V1SourceFailedEventNotification
  | V1SourceMandateNotificationPendingEventNotification
  | V1SourceMandateNotificationSubmittedEventNotification
  | V1SourceMandateRevokedEventNotification
  | V1SourcePendingEventNotification
  | V1SourceRefundAttributesRequiredEventNotification
  | V1SourceTransactionFailedEventNotification
  | V1SourceTransactionPendingEventNotification
  | V1SourceTransactionSucceededEventNotification
  | V1SubscriptionScheduleAbortedEventNotification
  | V1SubscriptionScheduleCanceledEventNotification
  | V1SubscriptionScheduleCompletedEventNotification
  | V1SubscriptionScheduleCreatedEventNotification
  | V1SubscriptionScheduleExpiringEventNotification
  | V1SubscriptionSchedulePhaseAddedEventNotification
  | V1SubscriptionSchedulePhaseDefaultTaxRatesChangedEventNotification
  | V1SubscriptionSchedulePhaseEndDateChangedEventNotification
  | V1SubscriptionSchedulePhaseRemovedEventNotification
  | V1SubscriptionSchedulePhaseStartedEventNotification
  | V1SubscriptionSchedulePhaseTrialEndChangedEventNotification
  | V1SubscriptionScheduleReleasedEventNotification
  | V1SubscriptionScheduleUpdatedEventNotification
  | V1TaxSettingsActiveEventNotification
  | V1TaxSettingsPendingEventNotification
  | V1TaxSettingsUpdatedEventNotification
  | V1TaxRateActivatedEventNotification
  | V1TaxRateCreatedEventNotification
  | V1TaxRateDeactivatedEventNotification
  | V1TaxRateUpdatedEventNotification
  | V1TerminalReaderActionFailedEventNotification
  | V1TerminalReaderActionSucceededEventNotification
  | V1TerminalReaderActionUpdatedEventNotification
  | V1TestHelpersTestClockAdvancingEventNotification
  | V1TestHelpersTestClockCreatedEventNotification
  | V1TestHelpersTestClockDeletedEventNotification
  | V1TestHelpersTestClockInternalFailureEventNotification
  | V1TestHelpersTestClockReadyEventNotification
  | V1TopupCanceledEventNotification
  | V1TopupCreatedEventNotification
  | V1TopupFailedEventNotification
  | V1TopupReversedEventNotification
  | V1TopupSucceededEventNotification
  | V1TransferCreatedEventNotification
  | V1TransferReversedEventNotification
  | V1TransferUpdatedEventNotification
  | V1TreasuryReceivedDebitFailedEventNotification
  | V1TreasuryReceivedDebitSucceededEventNotification
  | V2BillingContractActivatedEventNotification
  | V2BillingContractCanceledEventNotification
  | V2BillingContractCancellationScheduledEventNotification
  | V2BillingContractCancellationUnscheduledEventNotification
  | V2BillingContractCollectionBlockedEventNotification
  | V2BillingContractCollectionCurrentEventNotification
  | V2BillingContractCollectionPastDueEventNotification
  | V2BillingContractCollectionUnpaidEventNotification
  | V2BillingContractCreatedEventNotification
  | V2BillingContractEndedEventNotification
  | V2BillingContractUpdatedEventNotification
  | V2BillingContractTermCreatedEventNotification
  | V2BillingContractTermDeletedEventNotification
  | V2BillingContractTermPricingOverrideEndedEventNotification
  | V2BillingContractTermPricingOverrideStartedEventNotification
  | V2BillingContractTermRecurringPriceEndedEventNotification
  | V2BillingContractTermRecurringPriceStartedEventNotification
  | V2BillingContractTermScheduledFeeServicePeriodEndedEventNotification
  | V2BillingContractTermScheduledFeeServicePeriodStartedEventNotification
  | V2BillingContractTermTimeCommitmentEndedEventNotification
  | V2BillingContractTermTimeCommitmentRenewedEventNotification
  | V2BillingContractTermTimeCommitmentStartedEventNotification
  | V2BillingContractTermUpdatedEventNotification
  | V2CommerceProductCatalogImportsFailedEventNotification
  | V2CommerceProductCatalogImportsProcessingEventNotification
  | V2CommerceProductCatalogImportsSucceededEventNotification
  | V2CommerceProductCatalogImportsSucceededWithErrorsEventNotification
  | V2CoreAccountClosedEventNotification
  | V2CoreAccountConnectedEventNotification
  | V2CoreAccountCreatedEventNotification
  | V2CoreAccountDisconnectedEventNotification
  | V2CoreAccountUpdatedEventNotification
  | V2CoreAccountIncludingConfigurationCustomerCapabilityStatusUpdatedEventNotification
  | V2CoreAccountIncludingConfigurationCustomerUpdatedEventNotification
  | V2CoreAccountIncludingConfigurationMerchantCapabilityStatusUpdatedEventNotification
  | V2CoreAccountIncludingConfigurationMerchantUpdatedEventNotification
  | V2CoreAccountIncludingConfigurationMoneyManagerCapabilityStatusUpdatedEventNotification
  | V2CoreAccountIncludingConfigurationMoneyManagerUpdatedEventNotification
  | V2CoreAccountIncludingConfigurationRecipientCapabilityStatusUpdatedEventNotification
  | V2CoreAccountIncludingConfigurationRecipientUpdatedEventNotification
  | V2CoreAccountIncludingDefaultsUpdatedEventNotification
  | V2CoreAccountIncludingFutureRequirementsUpdatedEventNotification
  | V2CoreAccountIncludingIdentityUpdatedEventNotification
  | V2CoreAccountIncludingRequirementsUpdatedEventNotification
  | V2CoreAccountLinkReturnedEventNotification
  | V2CoreAccountPersonCreatedEventNotification
  | V2CoreAccountPersonDeletedEventNotification
  | V2CoreAccountPersonUpdatedEventNotification
  | V2CoreApprovalRequestApprovedEventNotification
  | V2CoreApprovalRequestCanceledEventNotification
  | V2CoreApprovalRequestCreatedEventNotification
  | V2CoreApprovalRequestExpiredEventNotification
  | V2CoreApprovalRequestFailedEventNotification
  | V2CoreApprovalRequestRejectedEventNotification
  | V2CoreApprovalRequestSucceededEventNotification
  | V2CoreBatchJobBatchFailedEventNotification
  | V2CoreBatchJobCanceledEventNotification
  | V2CoreBatchJobCompletedEventNotification
  | V2CoreBatchJobCreatedEventNotification
  | V2CoreBatchJobReadyForUploadEventNotification
  | V2CoreBatchJobTimeoutEventNotification
  | V2CoreBatchJobUpdatedEventNotification
  | V2CoreBatchJobUploadTimeoutEventNotification
  | V2CoreBatchJobValidatingEventNotification
  | V2CoreBatchJobValidationFailedEventNotification
  | V2CoreClaimableSandboxClaimedEventNotification
  | V2CoreClaimableSandboxCreatedEventNotification
  | V2CoreClaimableSandboxExpiredEventNotification
  | V2CoreClaimableSandboxExpiringEventNotification
  | V2CoreClaimableSandboxUpdatedEventNotification
  | V2CoreEventDestinationPingEventNotification
  | V2CoreHealthEventGenerationFailureResolvedEventNotification
  | V2DataQueryRunCreatedEventNotification
  | V2DataQueryRunFailedEventNotification
  | V2DataQueryRunSucceededEventNotification
  | V2DataQueryRunUpdatedEventNotification
  | V2DataReportRunCreatedEventNotification
  | V2DataReportRunFailedEventNotification
  | V2DataReportRunSucceededEventNotification
  | V2DataReportRunUpdatedEventNotification
  | V2DataReportingQueryRunCreatedEventNotification
  | V2DataReportingQueryRunFailedEventNotification
  | V2DataReportingQueryRunSucceededEventNotification
  | V2DataReportingQueryRunUpdatedEventNotification
  | V2ExtendWorkflowRunFailedEventNotification
  | V2ExtendWorkflowRunStartedEventNotification
  | V2ExtendWorkflowRunSucceededEventNotification
  | V2MoneyManagementAdjustmentCreatedEventNotification
  | V2MoneyManagementFinancialAccountCreatedEventNotification
  | V2MoneyManagementFinancialAccountUpdatedEventNotification
  | V2MoneyManagementFinancialAddressActivatedEventNotification
  | V2MoneyManagementFinancialAddressFailedEventNotification
  | V2MoneyManagementInboundTransferAvailableEventNotification
  | V2MoneyManagementInboundTransferBankDebitFailedEventNotification
  | V2MoneyManagementInboundTransferBankDebitProcessingEventNotification
  | V2MoneyManagementInboundTransferBankDebitQueuedEventNotification
  | V2MoneyManagementInboundTransferBankDebitReturnedEventNotification
  | V2MoneyManagementInboundTransferBankDebitSucceededEventNotification
  | V2MoneyManagementOutboundPaymentCanceledEventNotification
  | V2MoneyManagementOutboundPaymentCreatedEventNotification
  | V2MoneyManagementOutboundPaymentFailedEventNotification
  | V2MoneyManagementOutboundPaymentPostedEventNotification
  | V2MoneyManagementOutboundPaymentReturnedEventNotification
  | V2MoneyManagementOutboundPaymentUnderReviewEventNotification
  | V2MoneyManagementOutboundPaymentUpdatedEventNotification
  | V2MoneyManagementOutboundTransferCanceledEventNotification
  | V2MoneyManagementOutboundTransferCreatedEventNotification
  | V2MoneyManagementOutboundTransferFailedEventNotification
  | V2MoneyManagementOutboundTransferPostedEventNotification
  | V2MoneyManagementOutboundTransferReturnedEventNotification
  | V2MoneyManagementOutboundTransferUnderReviewEventNotification
  | V2MoneyManagementOutboundTransferUpdatedEventNotification
  | V2MoneyManagementPayoutIntentCanceledEventNotification
  | V2MoneyManagementPayoutIntentCreatedEventNotification
  | V2MoneyManagementPayoutIntentPendingEventNotification
  | V2MoneyManagementPayoutIntentPostedEventNotification
  | V2MoneyManagementPayoutIntentProcessingEventNotification
  | V2MoneyManagementPayoutIntentRequiresActionEventNotification
  | V2MoneyManagementPayoutIntentUpdatedEventNotification
  | V2MoneyManagementPayoutMethodCreatedEventNotification
  | V2MoneyManagementPayoutMethodUpdatedEventNotification
  | V2MoneyManagementReceivedCreditAvailableEventNotification
  | V2MoneyManagementReceivedCreditFailedEventNotification
  | V2MoneyManagementReceivedCreditReturnedEventNotification
  | V2MoneyManagementReceivedCreditSucceededEventNotification
  | V2MoneyManagementReceivedDebitCanceledEventNotification
  | V2MoneyManagementReceivedDebitFailedEventNotification
  | V2MoneyManagementReceivedDebitPendingEventNotification
  | V2MoneyManagementReceivedDebitSucceededEventNotification
  | V2MoneyManagementReceivedDebitUpdatedEventNotification
  | V2MoneyManagementRecipientVerificationCreatedEventNotification
  | V2MoneyManagementRecipientVerificationUpdatedEventNotification
  | V2MoneyManagementSpendingMandateCanceledEventNotification
  | V2MoneyManagementSpendingMandateCreatedEventNotification
  | V2MoneyManagementSpendingMandateUpdatedEventNotification
  | V2MoneyManagementTransactionCreatedEventNotification
  | V2MoneyManagementTransactionUpdatedEventNotification
  | V2OrchestratedCommerceAgreementConfirmedEventNotification
  | V2OrchestratedCommerceAgreementCreatedEventNotification
  | V2OrchestratedCommerceAgreementPartiallyConfirmedEventNotification
  | V2OrchestratedCommerceAgreementTerminatedEventNotification
  | V2PaymentsOffSessionPaymentAttemptFailedEventNotification
  | V2PaymentsOffSessionPaymentAttemptStartedEventNotification
  | V2PaymentsOffSessionPaymentCanceledEventNotification
  | V2PaymentsOffSessionPaymentCreatedEventNotification
  | V2PaymentsOffSessionPaymentFailedEventNotification
  | V2PaymentsOffSessionPaymentPausedEventNotification
  | V2PaymentsOffSessionPaymentResumedEventNotification
  | V2PaymentsOffSessionPaymentSucceededEventNotification
  | V2SignalsAccountEvaluationCompleteEventNotification
  | V2SignalsAccountSignalFraudulentMerchantReadyEventNotification
  | V2SignalsAccountSignalFraudulentWebsiteReadyEventNotification;

import {StripeContext} from '../../../StripeContext.js';

import {V2Amount} from '../V2Amounts.js';

export namespace V2 {
  export namespace Core {
    export namespace Events {
      export interface RelatedObject {
        /**
         * Unique identifier for the object relevant to the event.
         */ id: string;
        /**
         * Type of the object relevant to the event.
         */ type: string;
        /**
         * URL to retrieve the resource.
         */ url: string;
      }
    }
  }
}

export namespace V2 {
  export namespace Core {
    export namespace Events {
      /**
       * A reference to an API resource that has no standalone identifier, so there is no `id` to retrieve it by.
       */ export interface RelatedSingletonObject {
        /**
         * Type of the object relevant to the event.
         */ type: string;
        /**
         * URL to retrieve the resource.
         */ url: string;
      }
    }
  }
}

/**
 * Represents the shape of an EventNotification that the SDK didn't know about when it was generated.
 */ export interface UnknownEventNotification extends EventNotificationBase {
  /**
   * Object containing the reference to API resource relevant to the event.
   */ related_object: V2.Core.Events.RelatedObject | null;
  /**
   * Fetches the full object corresponding to the `related_object` field. Returns `null` if there is no `related_object`.
   */ fetchRelatedObject: () => Promise<unknown>;
  /**
   * Fetches the full Event object corresponding to this notification.
   */ fetchEvent: () => Promise<EventBase>;
}

export interface EventNotificationBase extends Omit<EventBase, 'context'> {
  context?: StripeContext;
}

/**
 * Occurs whenever a user authorizes an application. Sent to the related application only.
 */
export interface V1AccountApplicationAuthorizedEvent extends EventBase {
  type: 'v1.account.application.authorized';
}
export interface V1AccountApplicationAuthorizedEventNotification
  extends EventNotificationBase {
  type: 'v1.account.application.authorized';
  fetchEvent(): Promise<V1AccountApplicationAuthorizedEvent>;
}

/**
 * Occurs whenever a user deauthorizes an application. Sent to the related application only.
 */
export interface V1AccountApplicationDeauthorizedEvent extends EventBase {
  type: 'v1.account.application.deauthorized';
}
export interface V1AccountApplicationDeauthorizedEventNotification
  extends EventNotificationBase {
  type: 'v1.account.application.deauthorized';
  fetchEvent(): Promise<V1AccountApplicationDeauthorizedEvent>;
}

/**
 * Occurs whenever a connected account's business type changes.
 */
export interface V1AccountBusinessTypeChangedEvent extends EventBase {
  type: 'v1.account.business_type_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Account>;
}
export interface V1AccountBusinessTypeChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.account.business_type_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Account>;
  fetchEvent(): Promise<V1AccountBusinessTypeChangedEvent>;
}

/**
 * Occurs whenever an account submits its account details.
 */
export interface V1AccountDetailsSubmittedEvent extends EventBase {
  type: 'v1.account.details_submitted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Account>;
}
export interface V1AccountDetailsSubmittedEventNotification
  extends EventNotificationBase {
  type: 'v1.account.details_submitted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Account>;
  fetchEvent(): Promise<V1AccountDetailsSubmittedEvent>;
}

/**
 * Occurs whenever an external account is created.
 */
export interface V1AccountExternalAccountCreatedEvent extends EventBase {
  type: 'v1.account.external_account.created';
}
export interface V1AccountExternalAccountCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.account.external_account.created';
  fetchEvent(): Promise<V1AccountExternalAccountCreatedEvent>;
}

/**
 * Occurs whenever an external account's default_for_currency value changes.
 */
export interface V1AccountExternalAccountDefaultForCurrencyChangedEvent
  extends EventBase {
  type: 'v1.account.external_account.default_for_currency_changed';
}
export interface V1AccountExternalAccountDefaultForCurrencyChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.account.external_account.default_for_currency_changed';
  fetchEvent(): Promise<V1AccountExternalAccountDefaultForCurrencyChangedEvent>;
}

/**
 * Occurs whenever an external account is deleted.
 */
export interface V1AccountExternalAccountDeletedEvent extends EventBase {
  type: 'v1.account.external_account.deleted';
}
export interface V1AccountExternalAccountDeletedEventNotification
  extends EventNotificationBase {
  type: 'v1.account.external_account.deleted';
  fetchEvent(): Promise<V1AccountExternalAccountDeletedEvent>;
}

/**
 * Occurs whenever an external account is errored.
 */
export interface V1AccountExternalAccountErroredEvent extends EventBase {
  type: 'v1.account.external_account.errored';
}
export interface V1AccountExternalAccountErroredEventNotification
  extends EventNotificationBase {
  type: 'v1.account.external_account.errored';
  fetchEvent(): Promise<V1AccountExternalAccountErroredEvent>;
}

/**
 * Occurs whenever an external account is added as a payout method.
 */
export interface V1AccountExternalAccountPayoutMethodAddedEvent
  extends EventBase {
  type: 'v1.account.external_account.payout_method_added';
}
export interface V1AccountExternalAccountPayoutMethodAddedEventNotification
  extends EventNotificationBase {
  type: 'v1.account.external_account.payout_method_added';
  fetchEvent(): Promise<V1AccountExternalAccountPayoutMethodAddedEvent>;
}

/**
 * Occurs whenever an external account is removed as a payout method.
 */
export interface V1AccountExternalAccountPayoutMethodRemovedEvent
  extends EventBase {
  type: 'v1.account.external_account.payout_method_removed';
}
export interface V1AccountExternalAccountPayoutMethodRemovedEventNotification
  extends EventNotificationBase {
  type: 'v1.account.external_account.payout_method_removed';
  fetchEvent(): Promise<V1AccountExternalAccountPayoutMethodRemovedEvent>;
}

/**
 * Occurs whenever an external account's tokenized account number is deactivated.
 */
export interface V1AccountExternalAccountTokenizedAccountNumberDeactivatedEvent
  extends EventBase {
  type: 'v1.account.external_account.tokenized_account_number_deactivated';
}
export interface V1AccountExternalAccountTokenizedAccountNumberDeactivatedEventNotification
  extends EventNotificationBase {
  type: 'v1.account.external_account.tokenized_account_number_deactivated';
  fetchEvent(): Promise<
    V1AccountExternalAccountTokenizedAccountNumberDeactivatedEvent
  >;
}

/**
 * Occurs whenever an external account is updated.
 */
export interface V1AccountExternalAccountUpdatedEvent extends EventBase {
  type: 'v1.account.external_account.updated';
}
export interface V1AccountExternalAccountUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.account.external_account.updated';
  fetchEvent(): Promise<V1AccountExternalAccountUpdatedEvent>;
}

/**
 * Occurs whenever an external account's verification fails.
 */
export interface V1AccountExternalAccountVerificationFailedEvent
  extends EventBase {
  type: 'v1.account.external_account.verification_failed';
}
export interface V1AccountExternalAccountVerificationFailedEventNotification
  extends EventNotificationBase {
  type: 'v1.account.external_account.verification_failed';
  fetchEvent(): Promise<V1AccountExternalAccountVerificationFailedEvent>;
}

/**
 * Occurs whenever the requirements or future requirements on a connected account change.
 */
export interface V1AccountRequirementsChangedEvent extends EventBase {
  type: 'v1.account.requirements_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Account>;
}
export interface V1AccountRequirementsChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.account.requirements_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Account>;
  fetchEvent(): Promise<V1AccountRequirementsChangedEvent>;
}

/**
 * Occurs whenever an account's terms of service acceptance changes.
 */
export interface V1AccountTosAcceptanceChangedEvent extends EventBase {
  type: 'v1.account.tos_acceptance_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Account>;
}
export interface V1AccountTosAcceptanceChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.account.tos_acceptance_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Account>;
  fetchEvent(): Promise<V1AccountTosAcceptanceChangedEvent>;
}

/**
 * Occurs whenever an account status or property has changed.
 */
export interface V1AccountUpdatedEvent extends EventBase {
  type: 'v1.account.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Account>;
}
export interface V1AccountUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.account.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Account>;
  fetchEvent(): Promise<V1AccountUpdatedEvent>;
}

/**
 * Occurs whenever an application fee is created on a charge.
 */
export interface V1ApplicationFeeCreatedEvent extends EventBase {
  type: 'v1.application_fee.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1ApplicationFee>;
}
export interface V1ApplicationFeeCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.application_fee.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1ApplicationFee>;
  fetchEvent(): Promise<V1ApplicationFeeCreatedEvent>;
}

/**
 * Occurs whenever an application fee refund is updated.
 */
export interface V1ApplicationFeeRefundUpdatedEvent extends EventBase {
  type: 'v1.application_fee.refund.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FeeRefund>;
}
export interface V1ApplicationFeeRefundUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.application_fee.refund.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FeeRefund>;
  fetchEvent(): Promise<V1ApplicationFeeRefundUpdatedEvent>;
}

/**
 * Occurs whenever an application fee is refunded, whether from refunding a charge or from [refunding the application fee directly](#fee_refunds). This includes partial refunds.
 */
export interface V1ApplicationFeeRefundedEvent extends EventBase {
  type: 'v1.application_fee.refunded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1ApplicationFee>;
}
export interface V1ApplicationFeeRefundedEventNotification
  extends EventNotificationBase {
  type: 'v1.application_fee.refunded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1ApplicationFee>;
  fetchEvent(): Promise<V1ApplicationFeeRefundedEvent>;
}

/**
 * Occurs whenever a user installs a Stripe app. Sent to the app developer, embedding platform, and installing merchant.
 */
export interface V1AppsInstallCreatedEvent extends EventBase {
  type: 'v1.apps.install.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Apps.Install>;
}
export interface V1AppsInstallCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.apps.install.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Apps.Install>;
  fetchEvent(): Promise<V1AppsInstallCreatedEvent>;
}

/**
 * Occurs whenever a user uninstalls a Stripe app. Sent to the app developer, embedding platform, and installing merchant.
 */
export interface V1AppsInstallDeletedEvent extends EventBase {
  type: 'v1.apps.install.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Apps.Install>;
}
export interface V1AppsInstallDeletedEventNotification
  extends EventNotificationBase {
  type: 'v1.apps.install.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Apps.Install>;
  fetchEvent(): Promise<V1AppsInstallDeletedEvent>;
}

/**
 * Occurs whenever a user updates a Stripe app. Sent to the app developer, embedding platform, and installing merchant.
 */
export interface V1AppsInstallUpdatedEvent extends EventBase {
  type: 'v1.apps.install.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Apps.Install>;
}
export interface V1AppsInstallUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.apps.install.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Apps.Install>;
  fetchEvent(): Promise<V1AppsInstallUpdatedEvent>;
}

/**
 * Occurs whenever your Stripe balance has been updated (e.g., when a charge is available to be paid out). By default, Stripe automatically transfers funds in your balance to your bank account on a daily basis. This event is not fired for negative transactions.
 */
export interface V1BalanceAvailableEvent extends EventBase {
  type: 'v1.balance.available';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedSingletonObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Balance>;
}
export interface V1BalanceAvailableEventNotification
  extends EventNotificationBase {
  type: 'v1.balance.available';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedSingletonObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Balance>;
  fetchEvent(): Promise<V1BalanceAvailableEvent>;
}

/**
 * Occurs whenever a balance settings status or property has changed.
 */
export interface V1BalanceSettingsUpdatedEvent extends EventBase {
  type: 'v1.balance_settings.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedSingletonObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1BalanceSettings>;
}
export interface V1BalanceSettingsUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.balance_settings.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedSingletonObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1BalanceSettings>;
  fetchEvent(): Promise<V1BalanceSettingsUpdatedEvent>;
}

/**
 * Occurs whenever your custom alert threshold is met.
 */
export interface V1BillingAlertTriggeredEvent extends EventBase {
  type: 'v1.billing.alert.triggered';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Billing.Alert>;
}
export interface V1BillingAlertTriggeredEventNotification
  extends EventNotificationBase {
  type: 'v1.billing.alert.triggered';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Billing.Alert>;
  fetchEvent(): Promise<V1BillingAlertTriggeredEvent>;
}

/**
 * Occurs when a credit balance transaction is created.
 */
export interface V1BillingCreditBalanceTransactionCreatedEvent
  extends EventBase {
  type: 'v1.billing.credit_balance_transaction.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Billing.CreditBalanceTransaction>;
}
export interface V1BillingCreditBalanceTransactionCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.billing.credit_balance_transaction.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Billing.CreditBalanceTransaction>;
  fetchEvent(): Promise<V1BillingCreditBalanceTransactionCreatedEvent>;
}

/**
 * Occurs when a credit grant is created.
 */
export interface V1BillingCreditGrantCreatedEvent extends EventBase {
  type: 'v1.billing.credit_grant.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Billing.CreditGrant>;
}
export interface V1BillingCreditGrantCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.billing.credit_grant.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Billing.CreditGrant>;
  fetchEvent(): Promise<V1BillingCreditGrantCreatedEvent>;
}

/**
 * Occurs whenever a billing credit grant's expiration date changes.
 */
export interface V1BillingCreditGrantExpiresAtChangedEvent extends EventBase {
  type: 'v1.billing.credit_grant.expires_at_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Billing.CreditGrant>;
}
export interface V1BillingCreditGrantExpiresAtChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.billing.credit_grant.expires_at_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Billing.CreditGrant>;
  fetchEvent(): Promise<V1BillingCreditGrantExpiresAtChangedEvent>;
}

/**
 * Occurs when a credit grant is updated.
 */
export interface V1BillingCreditGrantUpdatedEvent extends EventBase {
  type: 'v1.billing.credit_grant.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Billing.CreditGrant>;
}
export interface V1BillingCreditGrantUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.billing.credit_grant.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Billing.CreditGrant>;
  fetchEvent(): Promise<V1BillingCreditGrantUpdatedEvent>;
}

/**
 * Occurs whenever a billing credit grant is voided.
 */
export interface V1BillingCreditGrantVoidedEvent extends EventBase {
  type: 'v1.billing.credit_grant.voided';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Billing.CreditGrant>;
}
export interface V1BillingCreditGrantVoidedEventNotification
  extends EventNotificationBase {
  type: 'v1.billing.credit_grant.voided';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Billing.CreditGrant>;
  fetchEvent(): Promise<V1BillingCreditGrantVoidedEvent>;
}

/**
 * Occurs when a meter is created.
 */
export interface V1BillingMeterCreatedEvent extends EventBase {
  type: 'v1.billing.meter.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Billing.Meter>;
}
export interface V1BillingMeterCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.billing.meter.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Billing.Meter>;
  fetchEvent(): Promise<V1BillingMeterCreatedEvent>;
}

/**
 * Occurs when a meter is deactivated.
 */
export interface V1BillingMeterDeactivatedEvent extends EventBase {
  type: 'v1.billing.meter.deactivated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Billing.Meter>;
}
export interface V1BillingMeterDeactivatedEventNotification
  extends EventNotificationBase {
  type: 'v1.billing.meter.deactivated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Billing.Meter>;
  fetchEvent(): Promise<V1BillingMeterDeactivatedEvent>;
}

/**
 * Occurs when a Meter has invalid async usage events.
 */
export interface V1BillingMeterErrorReportTriggeredEvent extends EventBase {
  type: 'v1.billing.meter.error_report_triggered';
  // Retrieves data specific to this event.
  data: V1BillingMeterErrorReportTriggeredEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Billing.Meter>;
}
export interface V1BillingMeterErrorReportTriggeredEventNotification
  extends EventNotificationBase {
  type: 'v1.billing.meter.error_report_triggered';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Billing.Meter>;
  fetchEvent(): Promise<V1BillingMeterErrorReportTriggeredEvent>;
}

export namespace V1BillingMeterErrorReportTriggeredEvent {
  export interface Data {
    /**
     * Extra field included in the event's `data` when fetched from /v2/core/events.
     */
    developer_message_summary: string;

    /**
     * This contains information about why meter error happens.
     */
    reason: Data.Reason;

    /**
     * The end of the window that is encapsulated by this summary.
     */
    validation_end: string;

    /**
     * The start of the window that is encapsulated by this summary.
     */
    validation_start: string;
  }

  export namespace Data {
    export interface Reason {
      /**
       * The total error count within this window.
       */
      error_count: number;

      /**
       * The error details.
       */
      error_types: Array<Reason.ErrorType>;
    }

    export namespace Reason {
      export interface ErrorType {
        /**
         * Open Enum.
         */
        code: ErrorType.Code;

        /**
         * The number of errors of this type.
         */
        error_count: number;

        /**
         * A list of sample errors of this type.
         */
        sample_errors: Array<ErrorType.SampleError>;
      }

      export namespace ErrorType {
        export type Code =
          | 'archived_meter'
          | 'meter_event_customer_not_found'
          | 'meter_event_dimension_count_too_high'
          | 'meter_event_invalid_value'
          | 'meter_event_no_customer_defined'
          | 'meter_event_value_too_many_digits'
          | 'missing_dimension_payload_keys'
          | 'missing_tenant_payload_keys'
          | 'no_meter'
          | 'timestamp_in_future'
          | 'timestamp_too_far_in_past'
          | OtherString;

        export interface SampleError {
          /**
           * The error message.
           */
          error_message: string;

          /**
           * The request causes the error.
           */
          request: SampleError.Request;
        }

        export namespace SampleError {
          export interface Request {
            /**
             * The request idempotency key.
             */
            identifier: string;
          }
        }
      }
    }
  }
}

/**
 * Occurs when a Meter's id is missing or invalid in async usage events.
 */
export interface V1BillingMeterNoMeterFoundEvent extends EventBase {
  type: 'v1.billing.meter.no_meter_found';
  // Retrieves data specific to this event.
  data: V1BillingMeterNoMeterFoundEvent.Data;
}
export interface V1BillingMeterNoMeterFoundEventNotification
  extends EventNotificationBase {
  type: 'v1.billing.meter.no_meter_found';
  fetchEvent(): Promise<V1BillingMeterNoMeterFoundEvent>;
}

export namespace V1BillingMeterNoMeterFoundEvent {
  export interface Data {
    /**
     * Extra field included in the event's `data` when fetched from /v2/core/events.
     */
    developer_message_summary: string;

    /**
     * This contains information about why meter error happens.
     */
    reason: Data.Reason;

    /**
     * The end of the window that is encapsulated by this summary.
     */
    validation_end: string;

    /**
     * The start of the window that is encapsulated by this summary.
     */
    validation_start: string;
  }

  export namespace Data {
    export interface Reason {
      /**
       * The total error count within this window.
       */
      error_count: number;

      /**
       * The error details.
       */
      error_types: Array<Reason.ErrorType>;
    }

    export namespace Reason {
      export interface ErrorType {
        /**
         * Open Enum.
         */
        code: ErrorType.Code;

        /**
         * The number of errors of this type.
         */
        error_count: number;

        /**
         * A list of sample errors of this type.
         */
        sample_errors: Array<ErrorType.SampleError>;
      }

      export namespace ErrorType {
        export type Code =
          | 'archived_meter'
          | 'meter_event_customer_not_found'
          | 'meter_event_dimension_count_too_high'
          | 'meter_event_invalid_value'
          | 'meter_event_no_customer_defined'
          | 'meter_event_value_too_many_digits'
          | 'missing_dimension_payload_keys'
          | 'missing_tenant_payload_keys'
          | 'no_meter'
          | 'timestamp_in_future'
          | 'timestamp_too_far_in_past'
          | OtherString;

        export interface SampleError {
          /**
           * The error message.
           */
          error_message: string;

          /**
           * The request causes the error.
           */
          request: SampleError.Request;
        }

        export namespace SampleError {
          export interface Request {
            /**
             * The request idempotency key.
             */
            identifier: string;
          }
        }
      }
    }
  }
}

/**
 * Occurs when a meter is reactivated.
 */
export interface V1BillingMeterReactivatedEvent extends EventBase {
  type: 'v1.billing.meter.reactivated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Billing.Meter>;
}
export interface V1BillingMeterReactivatedEventNotification
  extends EventNotificationBase {
  type: 'v1.billing.meter.reactivated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Billing.Meter>;
  fetchEvent(): Promise<V1BillingMeterReactivatedEvent>;
}

/**
 * Occurs when a meter is updated.
 */
export interface V1BillingMeterUpdatedEvent extends EventBase {
  type: 'v1.billing.meter.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Billing.Meter>;
}
export interface V1BillingMeterUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.billing.meter.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Billing.Meter>;
  fetchEvent(): Promise<V1BillingMeterUpdatedEvent>;
}

/**
 * Occurs whenever a portal configuration is created.
 */
export interface V1BillingPortalConfigurationCreatedEvent extends EventBase {
  type: 'v1.billing_portal.configuration.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1BillingPortal.Configuration>;
}
export interface V1BillingPortalConfigurationCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.billing_portal.configuration.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1BillingPortal.Configuration>;
  fetchEvent(): Promise<V1BillingPortalConfigurationCreatedEvent>;
}

/**
 * Occurs whenever a billing portal configuration is deactivated.
 */
export interface V1BillingPortalConfigurationDeactivatedEvent
  extends EventBase {
  type: 'v1.billing_portal.configuration.deactivated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1BillingPortal.Configuration>;
}
export interface V1BillingPortalConfigurationDeactivatedEventNotification
  extends EventNotificationBase {
  type: 'v1.billing_portal.configuration.deactivated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1BillingPortal.Configuration>;
  fetchEvent(): Promise<V1BillingPortalConfigurationDeactivatedEvent>;
}

/**
 * Occurs whenever a billing portal configuration's features change.
 */
export interface V1BillingPortalConfigurationFeaturesChangedEvent
  extends EventBase {
  type: 'v1.billing_portal.configuration.features_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1BillingPortal.Configuration>;
}
export interface V1BillingPortalConfigurationFeaturesChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.billing_portal.configuration.features_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1BillingPortal.Configuration>;
  fetchEvent(): Promise<V1BillingPortalConfigurationFeaturesChangedEvent>;
}

/**
 * Occurs whenever a billing portal configuration is activated.
 */
export interface V1BillingPortalConfigurationReactivatedEvent
  extends EventBase {
  type: 'v1.billing_portal.configuration.reactivated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1BillingPortal.Configuration>;
}
export interface V1BillingPortalConfigurationReactivatedEventNotification
  extends EventNotificationBase {
  type: 'v1.billing_portal.configuration.reactivated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1BillingPortal.Configuration>;
  fetchEvent(): Promise<V1BillingPortalConfigurationReactivatedEvent>;
}

/**
 * Occurs whenever a portal configuration is updated.
 */
export interface V1BillingPortalConfigurationUpdatedEvent extends EventBase {
  type: 'v1.billing_portal.configuration.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1BillingPortal.Configuration>;
}
export interface V1BillingPortalConfigurationUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.billing_portal.configuration.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1BillingPortal.Configuration>;
  fetchEvent(): Promise<V1BillingPortalConfigurationUpdatedEvent>;
}

/**
 * Occurs whenever a portal session is created.
 */
export interface V1BillingPortalSessionCreatedEvent extends EventBase {
  type: 'v1.billing_portal.session.created';
}
export interface V1BillingPortalSessionCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.billing_portal.session.created';
  fetchEvent(): Promise<V1BillingPortalSessionCreatedEvent>;
}

/**
 * Occurs whenever a capability becomes active.
 */
export interface V1CapabilityActiveEvent extends EventBase {
  type: 'v1.capability.active';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Capability>;
}
export interface V1CapabilityActiveEventNotification
  extends EventNotificationBase {
  type: 'v1.capability.active';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Capability>;
  fetchEvent(): Promise<V1CapabilityActiveEvent>;
}

/**
 * Occurs whenever a capability becomes inactive.
 */
export interface V1CapabilityInactiveEvent extends EventBase {
  type: 'v1.capability.inactive';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Capability>;
}
export interface V1CapabilityInactiveEventNotification
  extends EventNotificationBase {
  type: 'v1.capability.inactive';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Capability>;
  fetchEvent(): Promise<V1CapabilityInactiveEvent>;
}

/**
 * Occurs whenever a capability's requirements change.
 */
export interface V1CapabilityRequirementsChangedEvent extends EventBase {
  type: 'v1.capability.requirements_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Capability>;
}
export interface V1CapabilityRequirementsChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.capability.requirements_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Capability>;
  fetchEvent(): Promise<V1CapabilityRequirementsChangedEvent>;
}

/**
 * Occurs whenever a capability becomes unrequested.
 */
export interface V1CapabilityUnrequestedEvent extends EventBase {
  type: 'v1.capability.unrequested';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Capability>;
}
export interface V1CapabilityUnrequestedEventNotification
  extends EventNotificationBase {
  type: 'v1.capability.unrequested';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Capability>;
  fetchEvent(): Promise<V1CapabilityUnrequestedEvent>;
}

/**
 * Occurs whenever a capability has new requirements or a new status.
 */
export interface V1CapabilityUpdatedEvent extends EventBase {
  type: 'v1.capability.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Capability>;
}
export interface V1CapabilityUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.capability.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Capability>;
  fetchEvent(): Promise<V1CapabilityUpdatedEvent>;
}

/**
 * Occurs whenever there is a positive remaining cash balance after Stripe automatically reconciles new funds into the cash balance. If you enabled manual reconciliation, this webhook will fire whenever there are new funds into the cash balance.
 */
export interface V1CashBalanceFundsAvailableEvent extends EventBase {
  type: 'v1.cash_balance.funds_available';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedSingletonObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1CashBalance>;
}
export interface V1CashBalanceFundsAvailableEventNotification
  extends EventNotificationBase {
  type: 'v1.cash_balance.funds_available';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedSingletonObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1CashBalance>;
  fetchEvent(): Promise<V1CashBalanceFundsAvailableEvent>;
}

/**
 * Occurs whenever a balance transaction is created for a charge.
 */
export interface V1ChargeBalanceTransactionCreatedEvent extends EventBase {
  type: 'v1.charge.balance_transaction_created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Charge>;
}
export interface V1ChargeBalanceTransactionCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.balance_transaction_created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Charge>;
  fetchEvent(): Promise<V1ChargeBalanceTransactionCreatedEvent>;
}

/**
 * Occurs whenever a previously uncaptured charge is captured.
 */
export interface V1ChargeCapturedEvent extends EventBase {
  type: 'v1.charge.captured';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Charge>;
}
export interface V1ChargeCapturedEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.captured';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Charge>;
  fetchEvent(): Promise<V1ChargeCapturedEvent>;
}

/**
 * Occurs when a dispute appeal needs a response.
 */
export interface V1ChargeDisputeAppealNeedsResponseEvent extends EventBase {
  type: 'v1.charge.dispute.appeal_needs_response';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
}
export interface V1ChargeDisputeAppealNeedsResponseEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.dispute.appeal_needs_response';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
  fetchEvent(): Promise<V1ChargeDisputeAppealNeedsResponseEvent>;
}

/**
 * Occurs when a dispute appeal is under review.
 */
export interface V1ChargeDisputeAppealUnderReviewEvent extends EventBase {
  type: 'v1.charge.dispute.appeal_under_review';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
}
export interface V1ChargeDisputeAppealUnderReviewEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.dispute.appeal_under_review';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
  fetchEvent(): Promise<V1ChargeDisputeAppealUnderReviewEvent>;
}

/**
 * Occurs when a dispute is closed and the dispute status changes to `lost`, `warning_closed`, or `won`.
 */
export interface V1ChargeDisputeClosedEvent extends EventBase {
  type: 'v1.charge.dispute.closed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
}
export interface V1ChargeDisputeClosedEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.dispute.closed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
  fetchEvent(): Promise<V1ChargeDisputeClosedEvent>;
}

/**
 * Occurs whenever a customer disputes a charge with their bank.
 */
export interface V1ChargeDisputeCreatedEvent extends EventBase {
  type: 'v1.charge.dispute.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
}
export interface V1ChargeDisputeCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.dispute.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
  fetchEvent(): Promise<V1ChargeDisputeCreatedEvent>;
}

/**
 * Occurs when a dispute's enhanced eligibility changes.
 */
export interface V1ChargeDisputeEnhancedEligibilityChangedEvent
  extends EventBase {
  type: 'v1.charge.dispute.enhanced_eligibility_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
}
export interface V1ChargeDisputeEnhancedEligibilityChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.dispute.enhanced_eligibility_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
  fetchEvent(): Promise<V1ChargeDisputeEnhancedEligibilityChangedEvent>;
}

/**
 * Occurs when a dispute's evidence due-by date changes.
 */
export interface V1ChargeDisputeEvidenceDueByChangedEvent extends EventBase {
  type: 'v1.charge.dispute.evidence_due_by_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
}
export interface V1ChargeDisputeEvidenceDueByChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.dispute.evidence_due_by_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
  fetchEvent(): Promise<V1ChargeDisputeEvidenceDueByChangedEvent>;
}

/**
 * Occurs when funds are reinstated to your account after a dispute is closed. This includes [partially refunded payments](https://docs.stripe.com/disputes#disputes-on-partially-refunded-payments).
 */
export interface V1ChargeDisputeFundsReinstatedEvent extends EventBase {
  type: 'v1.charge.dispute.funds_reinstated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
}
export interface V1ChargeDisputeFundsReinstatedEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.dispute.funds_reinstated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
  fetchEvent(): Promise<V1ChargeDisputeFundsReinstatedEvent>;
}

/**
 * Occurs when funds are removed from your account due to a dispute.
 */
export interface V1ChargeDisputeFundsWithdrawnEvent extends EventBase {
  type: 'v1.charge.dispute.funds_withdrawn';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
}
export interface V1ChargeDisputeFundsWithdrawnEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.dispute.funds_withdrawn';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
  fetchEvent(): Promise<V1ChargeDisputeFundsWithdrawnEvent>;
}

/**
 * Occurs when a dispute is lost.
 */
export interface V1ChargeDisputeLostEvent extends EventBase {
  type: 'v1.charge.dispute.lost';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
}
export interface V1ChargeDisputeLostEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.dispute.lost';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
  fetchEvent(): Promise<V1ChargeDisputeLostEvent>;
}

/**
 * Occurs when a dispute needs a response.
 */
export interface V1ChargeDisputeNeedsResponseEvent extends EventBase {
  type: 'v1.charge.dispute.needs_response';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
}
export interface V1ChargeDisputeNeedsResponseEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.dispute.needs_response';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
  fetchEvent(): Promise<V1ChargeDisputeNeedsResponseEvent>;
}

/**
 * Occurs when a dispute is prevented.
 */
export interface V1ChargeDisputePreventedEvent extends EventBase {
  type: 'v1.charge.dispute.prevented';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
}
export interface V1ChargeDisputePreventedEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.dispute.prevented';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
  fetchEvent(): Promise<V1ChargeDisputePreventedEvent>;
}

/**
 * Occurs when Smart Disputes becomes available for a dispute.
 */
export interface V1ChargeDisputeSmartDisputesAvailableEvent extends EventBase {
  type: 'v1.charge.dispute.smart_disputes_available';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
}
export interface V1ChargeDisputeSmartDisputesAvailableEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.dispute.smart_disputes_available';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
  fetchEvent(): Promise<V1ChargeDisputeSmartDisputesAvailableEvent>;
}

/**
 * Occurs when Smart Disputes requires evidence for a dispute.
 */
export interface V1ChargeDisputeSmartDisputesRequiresEvidenceEvent
  extends EventBase {
  type: 'v1.charge.dispute.smart_disputes_requires_evidence';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
}
export interface V1ChargeDisputeSmartDisputesRequiresEvidenceEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.dispute.smart_disputes_requires_evidence';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
  fetchEvent(): Promise<V1ChargeDisputeSmartDisputesRequiresEvidenceEvent>;
}

/**
 * Occurs when Smart Disputes is unavailable for a dispute.
 */
export interface V1ChargeDisputeSmartDisputesUnavailableEvent
  extends EventBase {
  type: 'v1.charge.dispute.smart_disputes_unavailable';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
}
export interface V1ChargeDisputeSmartDisputesUnavailableEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.dispute.smart_disputes_unavailable';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
  fetchEvent(): Promise<V1ChargeDisputeSmartDisputesUnavailableEvent>;
}

/**
 * Occurs when a dispute is under review.
 */
export interface V1ChargeDisputeUnderReviewEvent extends EventBase {
  type: 'v1.charge.dispute.under_review';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
}
export interface V1ChargeDisputeUnderReviewEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.dispute.under_review';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
  fetchEvent(): Promise<V1ChargeDisputeUnderReviewEvent>;
}

/**
 * Occurs when the dispute is updated (usually with evidence).
 */
export interface V1ChargeDisputeUpdatedEvent extends EventBase {
  type: 'v1.charge.dispute.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
}
export interface V1ChargeDisputeUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.dispute.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
  fetchEvent(): Promise<V1ChargeDisputeUpdatedEvent>;
}

/**
 * Occurs when a dispute warning is closed.
 */
export interface V1ChargeDisputeWarningClosedEvent extends EventBase {
  type: 'v1.charge.dispute.warning_closed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
}
export interface V1ChargeDisputeWarningClosedEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.dispute.warning_closed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
  fetchEvent(): Promise<V1ChargeDisputeWarningClosedEvent>;
}

/**
 * Occurs when a dispute warning needs a response.
 */
export interface V1ChargeDisputeWarningNeedsResponseEvent extends EventBase {
  type: 'v1.charge.dispute.warning_needs_response';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
}
export interface V1ChargeDisputeWarningNeedsResponseEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.dispute.warning_needs_response';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
  fetchEvent(): Promise<V1ChargeDisputeWarningNeedsResponseEvent>;
}

/**
 * Occurs when a dispute warning is under review.
 */
export interface V1ChargeDisputeWarningUnderReviewEvent extends EventBase {
  type: 'v1.charge.dispute.warning_under_review';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
}
export interface V1ChargeDisputeWarningUnderReviewEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.dispute.warning_under_review';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
  fetchEvent(): Promise<V1ChargeDisputeWarningUnderReviewEvent>;
}

/**
 * Occurs when a dispute is won.
 */
export interface V1ChargeDisputeWonEvent extends EventBase {
  type: 'v1.charge.dispute.won';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
}
export interface V1ChargeDisputeWonEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.dispute.won';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Dispute>;
  fetchEvent(): Promise<V1ChargeDisputeWonEvent>;
}

/**
 * Occurs whenever a charge is disputed.
 */
export interface V1ChargeDisputedEvent extends EventBase {
  type: 'v1.charge.disputed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Charge>;
}
export interface V1ChargeDisputedEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.disputed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Charge>;
  fetchEvent(): Promise<V1ChargeDisputedEvent>;
}

/**
 * Occurs whenever an uncaptured charge expires.
 */
export interface V1ChargeExpiredEvent extends EventBase {
  type: 'v1.charge.expired';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Charge>;
}
export interface V1ChargeExpiredEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.expired';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Charge>;
  fetchEvent(): Promise<V1ChargeExpiredEvent>;
}

/**
 * Occurs whenever a failed charge attempt occurs.
 */
export interface V1ChargeFailedEvent extends EventBase {
  type: 'v1.charge.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Charge>;
}
export interface V1ChargeFailedEventNotification extends EventNotificationBase {
  type: 'v1.charge.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Charge>;
  fetchEvent(): Promise<V1ChargeFailedEvent>;
}

/**
 * Occurs whenever a merchant marks a charge as fraudulent or safe.
 */
export interface V1ChargeFraudDetailsUpdatedEvent extends EventBase {
  type: 'v1.charge.fraud_details_updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Charge>;
}
export interface V1ChargeFraudDetailsUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.fraud_details_updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Charge>;
  fetchEvent(): Promise<V1ChargeFraudDetailsUpdatedEvent>;
}

/**
 * Occurs whenever a pending charge is created.
 */
export interface V1ChargePendingEvent extends EventBase {
  type: 'v1.charge.pending';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Charge>;
}
export interface V1ChargePendingEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.pending';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Charge>;
  fetchEvent(): Promise<V1ChargePendingEvent>;
}

/**
 * Occurs whenever the issuer declines a charge reauthorization.
 */
export interface V1ChargeReauthorizationFailedEvent extends EventBase {
  type: 'v1.charge.reauthorization_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Charge>;
}
export interface V1ChargeReauthorizationFailedEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.reauthorization_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Charge>;
  fetchEvent(): Promise<V1ChargeReauthorizationFailedEvent>;
}

/**
 * Occurs whenever the issuer approves a charge reauthorization.
 */
export interface V1ChargeReauthorizationSucceededEvent extends EventBase {
  type: 'v1.charge.reauthorization_succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Charge>;
}
export interface V1ChargeReauthorizationSucceededEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.reauthorization_succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Charge>;
  fetchEvent(): Promise<V1ChargeReauthorizationSucceededEvent>;
}

/**
 * Occurs whenever a refund is updated on selected payment methods. For updates on all refunds, listen to `refund.updated` instead.
 */
export interface V1ChargeRefundUpdatedEvent extends EventBase {
  type: 'v1.charge.refund.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Refund>;
}
export interface V1ChargeRefundUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.refund.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Refund>;
  fetchEvent(): Promise<V1ChargeRefundUpdatedEvent>;
}

/**
 * Occurs whenever a charge is refunded, including partial refunds. Listen to `refund.created` for information about the refund.
 */
export interface V1ChargeRefundedEvent extends EventBase {
  type: 'v1.charge.refunded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Charge>;
}
export interface V1ChargeRefundedEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.refunded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Charge>;
  fetchEvent(): Promise<V1ChargeRefundedEvent>;
}

/**
 * Occurs whenever a charge is successful.
 */
export interface V1ChargeSucceededEvent extends EventBase {
  type: 'v1.charge.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Charge>;
}
export interface V1ChargeSucceededEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Charge>;
  fetchEvent(): Promise<V1ChargeSucceededEvent>;
}

/**
 * Occurs whenever a charge description or metadata is updated, or upon an asynchronous capture.
 */
export interface V1ChargeUpdatedEvent extends EventBase {
  type: 'v1.charge.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Charge>;
}
export interface V1ChargeUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.charge.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Charge>;
  fetchEvent(): Promise<V1ChargeUpdatedEvent>;
}

/**
 * Occurs when a payment intent using a delayed payment method fails.
 */
export interface V1CheckoutSessionAsyncPaymentFailedEvent extends EventBase {
  type: 'v1.checkout.session.async_payment_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Checkout.Session>;
}
export interface V1CheckoutSessionAsyncPaymentFailedEventNotification
  extends EventNotificationBase {
  type: 'v1.checkout.session.async_payment_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Checkout.Session>;
  fetchEvent(): Promise<V1CheckoutSessionAsyncPaymentFailedEvent>;
}

/**
 * Occurs when a payment intent using a delayed payment method finally succeeds.
 */
export interface V1CheckoutSessionAsyncPaymentSucceededEvent extends EventBase {
  type: 'v1.checkout.session.async_payment_succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Checkout.Session>;
}
export interface V1CheckoutSessionAsyncPaymentSucceededEventNotification
  extends EventNotificationBase {
  type: 'v1.checkout.session.async_payment_succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Checkout.Session>;
  fetchEvent(): Promise<V1CheckoutSessionAsyncPaymentSucceededEvent>;
}

/**
 * Occurs when a Checkout Session has been successfully completed.
 */
export interface V1CheckoutSessionCompletedEvent extends EventBase {
  type: 'v1.checkout.session.completed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Checkout.Session>;
}
export interface V1CheckoutSessionCompletedEventNotification
  extends EventNotificationBase {
  type: 'v1.checkout.session.completed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Checkout.Session>;
  fetchEvent(): Promise<V1CheckoutSessionCompletedEvent>;
}

/**
 * Occurs whenever a Checkout Session is created and is now open.
 */
export interface V1CheckoutSessionCreatedEvent extends EventBase {
  type: 'v1.checkout.session.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Checkout.Session>;
}
export interface V1CheckoutSessionCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.checkout.session.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Checkout.Session>;
  fetchEvent(): Promise<V1CheckoutSessionCreatedEvent>;
}

/**
 * Occurs when a Checkout Session is expired.
 */
export interface V1CheckoutSessionExpiredEvent extends EventBase {
  type: 'v1.checkout.session.expired';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Checkout.Session>;
}
export interface V1CheckoutSessionExpiredEventNotification
  extends EventNotificationBase {
  type: 'v1.checkout.session.expired';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Checkout.Session>;
  fetchEvent(): Promise<V1CheckoutSessionExpiredEvent>;
}

/**
 * Occurs when a Climate order is canceled.
 */
export interface V1ClimateOrderCanceledEvent extends EventBase {
  type: 'v1.climate.order.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Climate.Order>;
}
export interface V1ClimateOrderCanceledEventNotification
  extends EventNotificationBase {
  type: 'v1.climate.order.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Climate.Order>;
  fetchEvent(): Promise<V1ClimateOrderCanceledEvent>;
}

/**
 * Occurs when a Climate order is created.
 */
export interface V1ClimateOrderCreatedEvent extends EventBase {
  type: 'v1.climate.order.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Climate.Order>;
}
export interface V1ClimateOrderCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.climate.order.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Climate.Order>;
  fetchEvent(): Promise<V1ClimateOrderCreatedEvent>;
}

/**
 * Occurs when a Climate order is delayed.
 */
export interface V1ClimateOrderDelayedEvent extends EventBase {
  type: 'v1.climate.order.delayed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Climate.Order>;
}
export interface V1ClimateOrderDelayedEventNotification
  extends EventNotificationBase {
  type: 'v1.climate.order.delayed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Climate.Order>;
  fetchEvent(): Promise<V1ClimateOrderDelayedEvent>;
}

/**
 * Occurs when a Climate order is delivered.
 */
export interface V1ClimateOrderDeliveredEvent extends EventBase {
  type: 'v1.climate.order.delivered';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Climate.Order>;
}
export interface V1ClimateOrderDeliveredEventNotification
  extends EventNotificationBase {
  type: 'v1.climate.order.delivered';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Climate.Order>;
  fetchEvent(): Promise<V1ClimateOrderDeliveredEvent>;
}

/**
 * Occurs when a Climate order's product is substituted for another.
 */
export interface V1ClimateOrderProductSubstitutedEvent extends EventBase {
  type: 'v1.climate.order.product_substituted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Climate.Order>;
}
export interface V1ClimateOrderProductSubstitutedEventNotification
  extends EventNotificationBase {
  type: 'v1.climate.order.product_substituted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Climate.Order>;
  fetchEvent(): Promise<V1ClimateOrderProductSubstitutedEvent>;
}

/**
 * Occurs when a Climate product is created.
 */
export interface V1ClimateProductCreatedEvent extends EventBase {
  type: 'v1.climate.product.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Climate.Product>;
}
export interface V1ClimateProductCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.climate.product.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Climate.Product>;
  fetchEvent(): Promise<V1ClimateProductCreatedEvent>;
}

/**
 * Occurs when a Climate product is updated.
 */
export interface V1ClimateProductPricingUpdatedEvent extends EventBase {
  type: 'v1.climate.product.pricing_updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Climate.Product>;
}
export interface V1ClimateProductPricingUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.climate.product.pricing_updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Climate.Product>;
  fetchEvent(): Promise<V1ClimateProductPricingUpdatedEvent>;
}

/**
 * Occurs whenever a coupon is created.
 */
export interface V1CouponCreatedEvent extends EventBase {
  type: 'v1.coupon.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Coupon>;
}
export interface V1CouponCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.coupon.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Coupon>;
  fetchEvent(): Promise<V1CouponCreatedEvent>;
}

/**
 * Occurs whenever a coupon is deleted.
 */
export interface V1CouponDeletedEvent extends EventBase {
  type: 'v1.coupon.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Coupon>;
}
export interface V1CouponDeletedEventNotification
  extends EventNotificationBase {
  type: 'v1.coupon.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Coupon>;
  fetchEvent(): Promise<V1CouponDeletedEvent>;
}

/**
 * Occurs whenever a coupon is updated.
 */
export interface V1CouponUpdatedEvent extends EventBase {
  type: 'v1.coupon.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Coupon>;
}
export interface V1CouponUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.coupon.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Coupon>;
  fetchEvent(): Promise<V1CouponUpdatedEvent>;
}

/**
 * Occurs whenever a credit note is created.
 */
export interface V1CreditNoteCreatedEvent extends EventBase {
  type: 'v1.credit_note.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1CreditNote>;
}
export interface V1CreditNoteCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.credit_note.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1CreditNote>;
  fetchEvent(): Promise<V1CreditNoteCreatedEvent>;
}

/**
 * Occurs whenever a credit note is updated.
 */
export interface V1CreditNoteUpdatedEvent extends EventBase {
  type: 'v1.credit_note.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1CreditNote>;
}
export interface V1CreditNoteUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.credit_note.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1CreditNote>;
  fetchEvent(): Promise<V1CreditNoteUpdatedEvent>;
}

/**
 * Occurs whenever a credit note is voided.
 */
export interface V1CreditNoteVoidedEvent extends EventBase {
  type: 'v1.credit_note.voided';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1CreditNote>;
}
export interface V1CreditNoteVoidedEventNotification
  extends EventNotificationBase {
  type: 'v1.credit_note.voided';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1CreditNote>;
  fetchEvent(): Promise<V1CreditNoteVoidedEvent>;
}

/**
 * Occurs when a customer's billing address changes.
 */
export interface V1CustomerAddressChangedEvent extends EventBase {
  type: 'v1.customer.address_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
}
export interface V1CustomerAddressChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.address_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
  fetchEvent(): Promise<V1CustomerAddressChangedEvent>;
}

/**
 * Occurs whenever a new customer is created.
 */
export interface V1CustomerCreatedEvent extends EventBase {
  type: 'v1.customer.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
}
export interface V1CustomerCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
  fetchEvent(): Promise<V1CustomerCreatedEvent>;
}

/**
 * Occurs whenever a customer's default source changes.
 */
export interface V1CustomerDefaultSourceChangedEvent extends EventBase {
  type: 'v1.customer.default_source_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
}
export interface V1CustomerDefaultSourceChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.default_source_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
  fetchEvent(): Promise<V1CustomerDefaultSourceChangedEvent>;
}

/**
 * Occurs whenever a customer is deleted.
 */
export interface V1CustomerDeletedEvent extends EventBase {
  type: 'v1.customer.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
}
export interface V1CustomerDeletedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
  fetchEvent(): Promise<V1CustomerDeletedEvent>;
}

/**
 * Occurs whenever a customer becomes delinquent.
 */
export interface V1CustomerDelinquentEvent extends EventBase {
  type: 'v1.customer.delinquent';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
}
export interface V1CustomerDelinquentEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.delinquent';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
  fetchEvent(): Promise<V1CustomerDelinquentEvent>;
}

/**
 * Occurs whenever a coupon is attached to a customer.
 */
export interface V1CustomerDiscountCreatedEvent extends EventBase {
  type: 'v1.customer.discount.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedSingletonObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Discount>;
}
export interface V1CustomerDiscountCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.discount.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedSingletonObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Discount>;
  fetchEvent(): Promise<V1CustomerDiscountCreatedEvent>;
}

/**
 * Occurs whenever a coupon is removed from a customer.
 */
export interface V1CustomerDiscountDeletedEvent extends EventBase {
  type: 'v1.customer.discount.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedSingletonObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Discount>;
}
export interface V1CustomerDiscountDeletedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.discount.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedSingletonObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Discount>;
  fetchEvent(): Promise<V1CustomerDiscountDeletedEvent>;
}

/**
 * Occurs whenever the source of a customer's discount changes.
 */
export interface V1CustomerDiscountSourceChangedEvent extends EventBase {
  type: 'v1.customer.discount.source_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedSingletonObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Discount>;
}
export interface V1CustomerDiscountSourceChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.discount.source_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedSingletonObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Discount>;
  fetchEvent(): Promise<V1CustomerDiscountSourceChangedEvent>;
}

/**
 * Occurs whenever a customer is switched from one coupon to another.
 */
export interface V1CustomerDiscountUpdatedEvent extends EventBase {
  type: 'v1.customer.discount.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedSingletonObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Discount>;
}
export interface V1CustomerDiscountUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.discount.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedSingletonObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Discount>;
  fetchEvent(): Promise<V1CustomerDiscountUpdatedEvent>;
}

/**
 * Occurs whenever a customer's invoice settings change.
 */
export interface V1CustomerInvoiceSettingsChangedEvent extends EventBase {
  type: 'v1.customer.invoice_settings_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
}
export interface V1CustomerInvoiceSettingsChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.invoice_settings_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
  fetchEvent(): Promise<V1CustomerInvoiceSettingsChangedEvent>;
}

/**
 * Occurs whenever a customer is no longer delinquent.
 */
export interface V1CustomerNoLongerDelinquentEvent extends EventBase {
  type: 'v1.customer.no_longer_delinquent';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
}
export interface V1CustomerNoLongerDelinquentEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.no_longer_delinquent';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
  fetchEvent(): Promise<V1CustomerNoLongerDelinquentEvent>;
}

/**
 * Occurs whenever a customer is no longer tax exempt.
 */
export interface V1CustomerNoLongerTaxExemptEvent extends EventBase {
  type: 'v1.customer.no_longer_tax_exempt';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
}
export interface V1CustomerNoLongerTaxExemptEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.no_longer_tax_exempt';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
  fetchEvent(): Promise<V1CustomerNoLongerTaxExemptEvent>;
}

/**
 * Occurs whenever a bank account attached to a customer enters an errored state after a failed payout.
 */
export interface V1CustomerSourceErroredEvent extends EventBase {
  type: 'v1.customer.source.errored';
}
export interface V1CustomerSourceErroredEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.source.errored';
  fetchEvent(): Promise<V1CustomerSourceErroredEvent>;
}

/**
 * Occurs whenever a card attached to a customer has its expiration date updated.
 */
export interface V1CustomerSourceExpirationChangedEvent extends EventBase {
  type: 'v1.customer.source.expiration_changed';
}
export interface V1CustomerSourceExpirationChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.source.expiration_changed';
  fetchEvent(): Promise<V1CustomerSourceExpirationChangedEvent>;
}

/**
 * Occurs whenever a bank account's tokenized account number attached to a customer is deactivated.
 */
export interface V1CustomerSourceTokenizedAccountNumberDeactivatedEvent
  extends EventBase {
  type: 'v1.customer.source.tokenized_account_number_deactivated';
}
export interface V1CustomerSourceTokenizedAccountNumberDeactivatedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.source.tokenized_account_number_deactivated';
  fetchEvent(): Promise<V1CustomerSourceTokenizedAccountNumberDeactivatedEvent>;
}

/**
 * Occurs whenever a bank account attached to a customer is validated.
 */
export interface V1CustomerSourceValidatedEvent extends EventBase {
  type: 'v1.customer.source.validated';
}
export interface V1CustomerSourceValidatedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.source.validated';
  fetchEvent(): Promise<V1CustomerSourceValidatedEvent>;
}

/**
 * Occurs whenever a bank account attached to a customer fails verification.
 */
export interface V1CustomerSourceVerificationFailedEvent extends EventBase {
  type: 'v1.customer.source.verification_failed';
}
export interface V1CustomerSourceVerificationFailedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.source.verification_failed';
  fetchEvent(): Promise<V1CustomerSourceVerificationFailedEvent>;
}

/**
 * Occurs whenever a bank account attached to a customer passes full verification.
 */
export interface V1CustomerSourceVerifiedEvent extends EventBase {
  type: 'v1.customer.source.verified';
}
export interface V1CustomerSourceVerifiedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.source.verified';
  fetchEvent(): Promise<V1CustomerSourceVerifiedEvent>;
}

/**
 * Occurs whenever a subscription's status becomes active.
 */
export interface V1CustomerSubscriptionActiveEvent extends EventBase {
  type: 'v1.customer.subscription.active';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
}
export interface V1CustomerSubscriptionActiveEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.subscription.active';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
  fetchEvent(): Promise<V1CustomerSubscriptionActiveEvent>;
}

/**
 * Occurs whenever a subscription's scheduled cancellation date changes.
 */
export interface V1CustomerSubscriptionCancelAtChangedEvent extends EventBase {
  type: 'v1.customer.subscription.cancel_at_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
}
export interface V1CustomerSubscriptionCancelAtChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.subscription.cancel_at_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
  fetchEvent(): Promise<V1CustomerSubscriptionCancelAtChangedEvent>;
}

/**
 * Occurs whenever a customer is signed up for a new plan.
 */
export interface V1CustomerSubscriptionCreatedEvent extends EventBase {
  type: 'v1.customer.subscription.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
}
export interface V1CustomerSubscriptionCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.subscription.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
  fetchEvent(): Promise<V1CustomerSubscriptionCreatedEvent>;
}

/**
 * Occurs whenever a subscription's default payment method changes.
 */
export interface V1CustomerSubscriptionDefaultPaymentMethodChangedEvent
  extends EventBase {
  type: 'v1.customer.subscription.default_payment_method_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
}
export interface V1CustomerSubscriptionDefaultPaymentMethodChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.subscription.default_payment_method_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
  fetchEvent(): Promise<V1CustomerSubscriptionDefaultPaymentMethodChangedEvent>;
}

/**
 * Occurs whenever a customer's subscription ends.
 */
export interface V1CustomerSubscriptionDeletedEvent extends EventBase {
  type: 'v1.customer.subscription.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
}
export interface V1CustomerSubscriptionDeletedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.subscription.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
  fetchEvent(): Promise<V1CustomerSubscriptionDeletedEvent>;
}

/**
 * Occurs whenever a subscription's status becomes incomplete.
 */
export interface V1CustomerSubscriptionIncompleteEvent extends EventBase {
  type: 'v1.customer.subscription.incomplete';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
}
export interface V1CustomerSubscriptionIncompleteEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.subscription.incomplete';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
  fetchEvent(): Promise<V1CustomerSubscriptionIncompleteEvent>;
}

/**
 * Occurs whenever a subscription's status becomes incomplete_expired.
 */
export interface V1CustomerSubscriptionIncompleteExpiredEvent
  extends EventBase {
  type: 'v1.customer.subscription.incomplete_expired';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
}
export interface V1CustomerSubscriptionIncompleteExpiredEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.subscription.incomplete_expired';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
  fetchEvent(): Promise<V1CustomerSubscriptionIncompleteExpiredEvent>;
}

/**
 * Occurs whenever an item is added to a subscription.
 */
export interface V1CustomerSubscriptionItemAddedEvent extends EventBase {
  type: 'v1.customer.subscription.item_added';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
}
export interface V1CustomerSubscriptionItemAddedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.subscription.item_added';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
  fetchEvent(): Promise<V1CustomerSubscriptionItemAddedEvent>;
}

/**
 * Occurs whenever the price of a subscription item changes.
 */
export interface V1CustomerSubscriptionItemPriceChangedEvent extends EventBase {
  type: 'v1.customer.subscription.item_price_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
}
export interface V1CustomerSubscriptionItemPriceChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.subscription.item_price_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
  fetchEvent(): Promise<V1CustomerSubscriptionItemPriceChangedEvent>;
}

/**
 * Occurs whenever the quantity of a subscription item changes.
 */
export interface V1CustomerSubscriptionItemQuantityChangedEvent
  extends EventBase {
  type: 'v1.customer.subscription.item_quantity_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
}
export interface V1CustomerSubscriptionItemQuantityChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.subscription.item_quantity_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
  fetchEvent(): Promise<V1CustomerSubscriptionItemQuantityChangedEvent>;
}

/**
 * Occurs whenever an item is removed from a subscription.
 */
export interface V1CustomerSubscriptionItemRemovedEvent extends EventBase {
  type: 'v1.customer.subscription.item_removed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
}
export interface V1CustomerSubscriptionItemRemovedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.subscription.item_removed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
  fetchEvent(): Promise<V1CustomerSubscriptionItemRemovedEvent>;
}

/**
 * Occurs whenever the tax rates of a subscription item change.
 */
export interface V1CustomerSubscriptionItemTaxRatesChangedEvent
  extends EventBase {
  type: 'v1.customer.subscription.item_tax_rates_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
}
export interface V1CustomerSubscriptionItemTaxRatesChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.subscription.item_tax_rates_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
  fetchEvent(): Promise<V1CustomerSubscriptionItemTaxRatesChangedEvent>;
}

/**
 * Occurs whenever a subscription's status becomes past_due.
 */
export interface V1CustomerSubscriptionPastDueEvent extends EventBase {
  type: 'v1.customer.subscription.past_due';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
}
export interface V1CustomerSubscriptionPastDueEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.subscription.past_due';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
  fetchEvent(): Promise<V1CustomerSubscriptionPastDueEvent>;
}

/**
 * Occurs whenever a customer's subscription is paused. Only applies when subscriptions enter `status=paused`, not when [payment collection](https://docs.stripe.com/billing/subscriptions/pause) is paused.
 */
export interface V1CustomerSubscriptionPausedEvent extends EventBase {
  type: 'v1.customer.subscription.paused';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
}
export interface V1CustomerSubscriptionPausedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.subscription.paused';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
  fetchEvent(): Promise<V1CustomerSubscriptionPausedEvent>;
}

/**
 * Occurs whenever a customer's subscription's pending update is applied, and the subscription is updated.
 */
export interface V1CustomerSubscriptionPendingUpdateAppliedEvent
  extends EventBase {
  type: 'v1.customer.subscription.pending_update_applied';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
}
export interface V1CustomerSubscriptionPendingUpdateAppliedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.subscription.pending_update_applied';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
  fetchEvent(): Promise<V1CustomerSubscriptionPendingUpdateAppliedEvent>;
}

/**
 * Occurs whenever a customer's subscription's pending update expires before the related invoice is paid.
 */
export interface V1CustomerSubscriptionPendingUpdateExpiredEvent
  extends EventBase {
  type: 'v1.customer.subscription.pending_update_expired';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
}
export interface V1CustomerSubscriptionPendingUpdateExpiredEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.subscription.pending_update_expired';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
  fetchEvent(): Promise<V1CustomerSubscriptionPendingUpdateExpiredEvent>;
}

/**
 * Occurs whenever a customer's subscription is no longer paused. Only applies when a `status=paused` subscription is [resumed](https://docs.stripe.com/api/subscriptions/resume), not when [payment collection](https://docs.stripe.com/billing/subscriptions/pause) is resumed.
 */
export interface V1CustomerSubscriptionResumedEvent extends EventBase {
  type: 'v1.customer.subscription.resumed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
}
export interface V1CustomerSubscriptionResumedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.subscription.resumed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
  fetchEvent(): Promise<V1CustomerSubscriptionResumedEvent>;
}

/**
 * Occurs when a subscription's trial end date changes.
 */
export interface V1CustomerSubscriptionTrialEndChangedEvent extends EventBase {
  type: 'v1.customer.subscription.trial_end_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
}
export interface V1CustomerSubscriptionTrialEndChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.subscription.trial_end_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
  fetchEvent(): Promise<V1CustomerSubscriptionTrialEndChangedEvent>;
}

/**
 * Occurs three days before a subscription's trial period is scheduled to end, or immediately when a trial is ended early (for example, with `trial_end=now` or when a Customer Portal plan change ends a trial). If a trial is shortened so that fewer than three days remain, this event can fire immediately, including during the same transaction that collects payment. Before sending payment-reminder communications from this webhook, check the subscription status and latest invoice to determine whether payment has already been collected.
 */
export interface V1CustomerSubscriptionTrialWillEndEvent extends EventBase {
  type: 'v1.customer.subscription.trial_will_end';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
}
export interface V1CustomerSubscriptionTrialWillEndEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.subscription.trial_will_end';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
  fetchEvent(): Promise<V1CustomerSubscriptionTrialWillEndEvent>;
}

/**
 * Occurs whenever a subscription's status becomes trialing.
 */
export interface V1CustomerSubscriptionTrialingEvent extends EventBase {
  type: 'v1.customer.subscription.trialing';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
}
export interface V1CustomerSubscriptionTrialingEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.subscription.trialing';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
  fetchEvent(): Promise<V1CustomerSubscriptionTrialingEvent>;
}

/**
 * Occurs whenever a subscription's status becomes unpaid.
 */
export interface V1CustomerSubscriptionUnpaidEvent extends EventBase {
  type: 'v1.customer.subscription.unpaid';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
}
export interface V1CustomerSubscriptionUnpaidEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.subscription.unpaid';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
  fetchEvent(): Promise<V1CustomerSubscriptionUnpaidEvent>;
}

/**
 * Occurs whenever a subscription changes (e.g., switching from one plan to another, or changing the status from trial to active).
 */
export interface V1CustomerSubscriptionUpdatedEvent extends EventBase {
  type: 'v1.customer.subscription.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
}
export interface V1CustomerSubscriptionUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.subscription.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Subscription>;
  fetchEvent(): Promise<V1CustomerSubscriptionUpdatedEvent>;
}

/**
 * Occurs whenever a customer becomes tax exempt.
 */
export interface V1CustomerTaxExemptEvent extends EventBase {
  type: 'v1.customer.tax_exempt';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
}
export interface V1CustomerTaxExemptEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.tax_exempt';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
  fetchEvent(): Promise<V1CustomerTaxExemptEvent>;
}

/**
 * Occurs whenever a customer's tax exempt status is reversed.
 */
export interface V1CustomerTaxExemptReverseEvent extends EventBase {
  type: 'v1.customer.tax_exempt_reverse';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
}
export interface V1CustomerTaxExemptReverseEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.tax_exempt_reverse';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
  fetchEvent(): Promise<V1CustomerTaxExemptReverseEvent>;
}

/**
 * Occurs whenever a tax ID is created for a customer.
 */
export interface V1CustomerTaxIdCreatedEvent extends EventBase {
  type: 'v1.customer.tax_id.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TaxId>;
}
export interface V1CustomerTaxIdCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.tax_id.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TaxId>;
  fetchEvent(): Promise<V1CustomerTaxIdCreatedEvent>;
}

/**
 * Occurs whenever a tax ID is deleted from a customer.
 */
export interface V1CustomerTaxIdDeletedEvent extends EventBase {
  type: 'v1.customer.tax_id.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TaxId>;
}
export interface V1CustomerTaxIdDeletedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.tax_id.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TaxId>;
  fetchEvent(): Promise<V1CustomerTaxIdDeletedEvent>;
}

/**
 * Occurs whenever a customer's tax ID verification is unavailable.
 */
export interface V1CustomerTaxIdUnavailableEvent extends EventBase {
  type: 'v1.customer.tax_id.unavailable';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TaxId>;
}
export interface V1CustomerTaxIdUnavailableEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.tax_id.unavailable';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TaxId>;
  fetchEvent(): Promise<V1CustomerTaxIdUnavailableEvent>;
}

/**
 * Occurs whenever a customer's tax ID becomes unverified.
 */
export interface V1CustomerTaxIdUnverifiedEvent extends EventBase {
  type: 'v1.customer.tax_id.unverified';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TaxId>;
}
export interface V1CustomerTaxIdUnverifiedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.tax_id.unverified';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TaxId>;
  fetchEvent(): Promise<V1CustomerTaxIdUnverifiedEvent>;
}

/**
 * Occurs whenever a customer's tax ID is updated.
 */
export interface V1CustomerTaxIdUpdatedEvent extends EventBase {
  type: 'v1.customer.tax_id.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TaxId>;
}
export interface V1CustomerTaxIdUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.tax_id.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TaxId>;
  fetchEvent(): Promise<V1CustomerTaxIdUpdatedEvent>;
}

/**
 * Occurs whenever a customer's tax ID is verified.
 */
export interface V1CustomerTaxIdVerifiedEvent extends EventBase {
  type: 'v1.customer.tax_id.verified';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TaxId>;
}
export interface V1CustomerTaxIdVerifiedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.tax_id.verified';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TaxId>;
  fetchEvent(): Promise<V1CustomerTaxIdVerifiedEvent>;
}

/**
 * Occurs whenever any property of a customer changes.
 */
export interface V1CustomerUpdatedEvent extends EventBase {
  type: 'v1.customer.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
}
export interface V1CustomerUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
  fetchEvent(): Promise<V1CustomerUpdatedEvent>;
}

/**
 * Occurs whenever a new customer cash balance transactions is created.
 */
export interface V1CustomerCashBalanceTransactionCreatedEvent
  extends EventBase {
  type: 'v1.customer_cash_balance_transaction.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1CustomerCashBalanceTransaction>;
}
export interface V1CustomerCashBalanceTransactionCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.customer_cash_balance_transaction.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1CustomerCashBalanceTransaction>;
  fetchEvent(): Promise<V1CustomerCashBalanceTransactionCreatedEvent>;
}

/**
 * Occurs when an entitlement is added to a customer's active entitlement summary.
 */
export interface V1EntitlementsActiveEntitlementSummaryEntitlementAddedEvent
  extends EventBase {
  type: 'v1.entitlements.active_entitlement_summary.entitlement_added';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
}
export interface V1EntitlementsActiveEntitlementSummaryEntitlementAddedEventNotification
  extends EventNotificationBase {
  type: 'v1.entitlements.active_entitlement_summary.entitlement_added';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
  fetchEvent(): Promise<
    V1EntitlementsActiveEntitlementSummaryEntitlementAddedEvent
  >;
}

/**
 * Occurs when an entitlement is removed from a customer's active entitlement summary.
 */
export interface V1EntitlementsActiveEntitlementSummaryEntitlementRemovedEvent
  extends EventBase {
  type: 'v1.entitlements.active_entitlement_summary.entitlement_removed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
}
export interface V1EntitlementsActiveEntitlementSummaryEntitlementRemovedEventNotification
  extends EventNotificationBase {
  type: 'v1.entitlements.active_entitlement_summary.entitlement_removed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
  fetchEvent(): Promise<
    V1EntitlementsActiveEntitlementSummaryEntitlementRemovedEvent
  >;
}

/**
 * Occurs whenever a customer's entitlements change.
 */
export interface V1EntitlementsActiveEntitlementSummaryUpdatedEvent
  extends EventBase {
  type: 'v1.entitlements.active_entitlement_summary.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
}
export interface V1EntitlementsActiveEntitlementSummaryUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.entitlements.active_entitlement_summary.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Customer>;
  fetchEvent(): Promise<V1EntitlementsActiveEntitlementSummaryUpdatedEvent>;
}

/**
 * Occurs whenever a new Stripe-generated file is available for your account.
 */
export interface V1FileCreatedEvent extends EventBase {
  type: 'v1.file.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1File>;
}
export interface V1FileCreatedEventNotification extends EventNotificationBase {
  type: 'v1.file.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1File>;
  fetchEvent(): Promise<V1FileCreatedEvent>;
}

/**
 * Occurs when a Financial Connections account's account numbers are updated.
 */
export interface V1FinancialConnectionsAccountAccountNumbersUpdatedEvent
  extends EventBase {
  type: 'v1.financial_connections.account.account_numbers_updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
}
export interface V1FinancialConnectionsAccountAccountNumbersUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.financial_connections.account.account_numbers_updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
  fetchEvent(): Promise<
    V1FinancialConnectionsAccountAccountNumbersUpdatedEvent
  >;
}

/**
 * Occurs when a balance refresh on a Financial Connections account fails.
 */
export interface V1FinancialConnectionsAccountBalanceRefreshFailedEvent
  extends EventBase {
  type: 'v1.financial_connections.account.balance_refresh_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
}
export interface V1FinancialConnectionsAccountBalanceRefreshFailedEventNotification
  extends EventNotificationBase {
  type: 'v1.financial_connections.account.balance_refresh_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
  fetchEvent(): Promise<V1FinancialConnectionsAccountBalanceRefreshFailedEvent>;
}

/**
 * Occurs when a balance refresh on a Financial Connections account completes successfully.
 */
export interface V1FinancialConnectionsAccountBalanceRefreshSucceededEvent
  extends EventBase {
  type: 'v1.financial_connections.account.balance_refresh_succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
}
export interface V1FinancialConnectionsAccountBalanceRefreshSucceededEventNotification
  extends EventNotificationBase {
  type: 'v1.financial_connections.account.balance_refresh_succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
  fetchEvent(): Promise<
    V1FinancialConnectionsAccountBalanceRefreshSucceededEvent
  >;
}

/**
 * Occurs when a new Financial Connections account is created.
 */
export interface V1FinancialConnectionsAccountCreatedEvent extends EventBase {
  type: 'v1.financial_connections.account.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
}
export interface V1FinancialConnectionsAccountCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.financial_connections.account.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
  fetchEvent(): Promise<V1FinancialConnectionsAccountCreatedEvent>;
}

/**
 * Occurs when a Financial Connections account's status is updated from `active` to `inactive`.
 */
export interface V1FinancialConnectionsAccountDeactivatedEvent
  extends EventBase {
  type: 'v1.financial_connections.account.deactivated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
}
export interface V1FinancialConnectionsAccountDeactivatedEventNotification
  extends EventNotificationBase {
  type: 'v1.financial_connections.account.deactivated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
  fetchEvent(): Promise<V1FinancialConnectionsAccountDeactivatedEvent>;
}

/**
 * Occurs when a Financial Connections account is disconnected.
 */
export interface V1FinancialConnectionsAccountDisconnectedEvent
  extends EventBase {
  type: 'v1.financial_connections.account.disconnected';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
}
export interface V1FinancialConnectionsAccountDisconnectedEventNotification
  extends EventNotificationBase {
  type: 'v1.financial_connections.account.disconnected';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
  fetchEvent(): Promise<V1FinancialConnectionsAccountDisconnectedEvent>;
}

/**
 * Occurs when a Financial Connections account’s `expected_deactivation_date` changes.
 */
export interface V1FinancialConnectionsAccountExpectedDeactivationDateUpdatedEvent
  extends EventBase {
  type: 'v1.financial_connections.account.expected_deactivation_date_updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
}
export interface V1FinancialConnectionsAccountExpectedDeactivationDateUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.financial_connections.account.expected_deactivation_date_updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
  fetchEvent(): Promise<
    V1FinancialConnectionsAccountExpectedDeactivationDateUpdatedEvent
  >;
}

/**
 * Occurs when an inferred-balances refresh on a Financial Connections account fails.
 */
export interface V1FinancialConnectionsAccountInferredBalancesRefreshFailedEvent
  extends EventBase {
  type: 'v1.financial_connections.account.inferred_balances_refresh_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
}
export interface V1FinancialConnectionsAccountInferredBalancesRefreshFailedEventNotification
  extends EventNotificationBase {
  type: 'v1.financial_connections.account.inferred_balances_refresh_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
  fetchEvent(): Promise<
    V1FinancialConnectionsAccountInferredBalancesRefreshFailedEvent
  >;
}

/**
 * Occurs when an inferred-balances refresh on a Financial Connections account completes successfully.
 */
export interface V1FinancialConnectionsAccountInferredBalancesRefreshSucceededEvent
  extends EventBase {
  type: 'v1.financial_connections.account.inferred_balances_refresh_succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
}
export interface V1FinancialConnectionsAccountInferredBalancesRefreshSucceededEventNotification
  extends EventNotificationBase {
  type: 'v1.financial_connections.account.inferred_balances_refresh_succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
  fetchEvent(): Promise<
    V1FinancialConnectionsAccountInferredBalancesRefreshSucceededEvent
  >;
}

/**
 * Occurs when an ownership refresh on a Financial Connections account fails.
 */
export interface V1FinancialConnectionsAccountOwnershipRefreshFailedEvent
  extends EventBase {
  type: 'v1.financial_connections.account.ownership_refresh_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
}
export interface V1FinancialConnectionsAccountOwnershipRefreshFailedEventNotification
  extends EventNotificationBase {
  type: 'v1.financial_connections.account.ownership_refresh_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
  fetchEvent(): Promise<
    V1FinancialConnectionsAccountOwnershipRefreshFailedEvent
  >;
}

/**
 * Occurs when an ownership refresh on a Financial Connections account completes successfully.
 */
export interface V1FinancialConnectionsAccountOwnershipRefreshSucceededEvent
  extends EventBase {
  type: 'v1.financial_connections.account.ownership_refresh_succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
}
export interface V1FinancialConnectionsAccountOwnershipRefreshSucceededEventNotification
  extends EventNotificationBase {
  type: 'v1.financial_connections.account.ownership_refresh_succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
  fetchEvent(): Promise<
    V1FinancialConnectionsAccountOwnershipRefreshSucceededEvent
  >;
}

/**
 * Occurs when a Financial Connections account's status is updated from `inactive` to `active`.
 */
export interface V1FinancialConnectionsAccountReactivatedEvent
  extends EventBase {
  type: 'v1.financial_connections.account.reactivated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
}
export interface V1FinancialConnectionsAccountReactivatedEventNotification
  extends EventNotificationBase {
  type: 'v1.financial_connections.account.reactivated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
  fetchEvent(): Promise<V1FinancialConnectionsAccountReactivatedEvent>;
}

/**
 * Occurs when an Account’s `balance_refresh` status transitions from `pending` to either `succeeded` or `failed`.
 */
export interface V1FinancialConnectionsAccountRefreshedBalanceEvent
  extends EventBase {
  type: 'v1.financial_connections.account.refreshed_balance';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
}
export interface V1FinancialConnectionsAccountRefreshedBalanceEventNotification
  extends EventNotificationBase {
  type: 'v1.financial_connections.account.refreshed_balance';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
  fetchEvent(): Promise<V1FinancialConnectionsAccountRefreshedBalanceEvent>;
}

/**
 * Occurs when an Account’s `ownership_refresh` status transitions from `pending` to either `succeeded` or `failed`.
 */
export interface V1FinancialConnectionsAccountRefreshedOwnershipEvent
  extends EventBase {
  type: 'v1.financial_connections.account.refreshed_ownership';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
}
export interface V1FinancialConnectionsAccountRefreshedOwnershipEventNotification
  extends EventNotificationBase {
  type: 'v1.financial_connections.account.refreshed_ownership';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
  fetchEvent(): Promise<V1FinancialConnectionsAccountRefreshedOwnershipEvent>;
}

/**
 * Occurs when an Account’s `transaction_refresh` status transitions from `pending` to either `succeeded` or `failed`.
 */
export interface V1FinancialConnectionsAccountRefreshedTransactionsEvent
  extends EventBase {
  type: 'v1.financial_connections.account.refreshed_transactions';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
}
export interface V1FinancialConnectionsAccountRefreshedTransactionsEventNotification
  extends EventNotificationBase {
  type: 'v1.financial_connections.account.refreshed_transactions';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
  fetchEvent(): Promise<
    V1FinancialConnectionsAccountRefreshedTransactionsEvent
  >;
}

/**
 * Occurs when a risk-intelligence refresh on a Financial Connections account fails.
 */
export interface V1FinancialConnectionsAccountRiskIntelligenceRefreshFailedEvent
  extends EventBase {
  type: 'v1.financial_connections.account.risk_intelligence_refresh_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
}
export interface V1FinancialConnectionsAccountRiskIntelligenceRefreshFailedEventNotification
  extends EventNotificationBase {
  type: 'v1.financial_connections.account.risk_intelligence_refresh_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
  fetchEvent(): Promise<
    V1FinancialConnectionsAccountRiskIntelligenceRefreshFailedEvent
  >;
}

/**
 * Occurs when a risk-intelligence refresh on a Financial Connections account completes successfully.
 */
export interface V1FinancialConnectionsAccountRiskIntelligenceRefreshSucceededEvent
  extends EventBase {
  type: 'v1.financial_connections.account.risk_intelligence_refresh_succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
}
export interface V1FinancialConnectionsAccountRiskIntelligenceRefreshSucceededEventNotification
  extends EventNotificationBase {
  type: 'v1.financial_connections.account.risk_intelligence_refresh_succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
  fetchEvent(): Promise<
    V1FinancialConnectionsAccountRiskIntelligenceRefreshSucceededEvent
  >;
}

/**
 * Occurs when the supported_payment_method_types array on a Financial Connections account changes.
 */
export interface V1FinancialConnectionsAccountSupportedPaymentMethodTypesUpdatedEvent
  extends EventBase {
  type: 'v1.financial_connections.account.supported_payment_method_types_updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
}
export interface V1FinancialConnectionsAccountSupportedPaymentMethodTypesUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.financial_connections.account.supported_payment_method_types_updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
  fetchEvent(): Promise<
    V1FinancialConnectionsAccountSupportedPaymentMethodTypesUpdatedEvent
  >;
}

/**
 * Occurs when a transactions refresh on a Financial Connections account fails.
 */
export interface V1FinancialConnectionsAccountTransactionsRefreshFailedEvent
  extends EventBase {
  type: 'v1.financial_connections.account.transactions_refresh_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
}
export interface V1FinancialConnectionsAccountTransactionsRefreshFailedEventNotification
  extends EventNotificationBase {
  type: 'v1.financial_connections.account.transactions_refresh_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
  fetchEvent(): Promise<
    V1FinancialConnectionsAccountTransactionsRefreshFailedEvent
  >;
}

/**
 * Occurs when a transactions refresh on a Financial Connections account completes successfully.
 */
export interface V1FinancialConnectionsAccountTransactionsRefreshSucceededEvent
  extends EventBase {
  type: 'v1.financial_connections.account.transactions_refresh_succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
}
export interface V1FinancialConnectionsAccountTransactionsRefreshSucceededEventNotification
  extends EventNotificationBase {
  type: 'v1.financial_connections.account.transactions_refresh_succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
  fetchEvent(): Promise<
    V1FinancialConnectionsAccountTransactionsRefreshSucceededEvent
  >;
}

/**
 * Occurs when an Account’s tokenized account number is about to expire.
 */
export interface V1FinancialConnectionsAccountUpcomingAccountNumberExpiryEvent
  extends EventBase {
  type: 'v1.financial_connections.account.upcoming_account_number_expiry';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
}
export interface V1FinancialConnectionsAccountUpcomingAccountNumberExpiryEventNotification
  extends EventNotificationBase {
  type: 'v1.financial_connections.account.upcoming_account_number_expiry';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
  fetchEvent(): Promise<
    V1FinancialConnectionsAccountUpcomingAccountNumberExpiryEvent
  >;
}

/**
 * Occurs when a Financial Connections account is about to become `inactive`.
 */
export interface V1FinancialConnectionsAccountUpcomingDeactivationEvent
  extends EventBase {
  type: 'v1.financial_connections.account.upcoming_deactivation';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
}
export interface V1FinancialConnectionsAccountUpcomingDeactivationEventNotification
  extends EventNotificationBase {
  type: 'v1.financial_connections.account.upcoming_deactivation';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1FinancialConnections.Account>;
  fetchEvent(): Promise<V1FinancialConnectionsAccountUpcomingDeactivationEvent>;
}

/**
 * Occurs whenever a VerificationSession is canceled.
 */
export interface V1IdentityVerificationSessionCanceledEvent extends EventBase {
  type: 'v1.identity.verification_session.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Identity.VerificationSession>;
}
export interface V1IdentityVerificationSessionCanceledEventNotification
  extends EventNotificationBase {
  type: 'v1.identity.verification_session.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Identity.VerificationSession>;
  fetchEvent(): Promise<V1IdentityVerificationSessionCanceledEvent>;
}

/**
 * Occurs whenever a VerificationSession is created.
 */
export interface V1IdentityVerificationSessionCreatedEvent extends EventBase {
  type: 'v1.identity.verification_session.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Identity.VerificationSession>;
}
export interface V1IdentityVerificationSessionCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.identity.verification_session.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Identity.VerificationSession>;
  fetchEvent(): Promise<V1IdentityVerificationSessionCreatedEvent>;
}

/**
 * Occurs whenever a VerificationSession transitions to processing.
 */
export interface V1IdentityVerificationSessionProcessingEvent
  extends EventBase {
  type: 'v1.identity.verification_session.processing';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Identity.VerificationSession>;
}
export interface V1IdentityVerificationSessionProcessingEventNotification
  extends EventNotificationBase {
  type: 'v1.identity.verification_session.processing';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Identity.VerificationSession>;
  fetchEvent(): Promise<V1IdentityVerificationSessionProcessingEvent>;
}

/**
 * Occurs whenever a VerificationSession is redacted.
 */
export interface V1IdentityVerificationSessionRedactedEvent extends EventBase {
  type: 'v1.identity.verification_session.redacted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Identity.VerificationSession>;
}
export interface V1IdentityVerificationSessionRedactedEventNotification
  extends EventNotificationBase {
  type: 'v1.identity.verification_session.redacted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Identity.VerificationSession>;
  fetchEvent(): Promise<V1IdentityVerificationSessionRedactedEvent>;
}

/**
 * Occurs whenever a VerificationSession transitions to require user input.
 */
export interface V1IdentityVerificationSessionRequiresInputEvent
  extends EventBase {
  type: 'v1.identity.verification_session.requires_input';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Identity.VerificationSession>;
}
export interface V1IdentityVerificationSessionRequiresInputEventNotification
  extends EventNotificationBase {
  type: 'v1.identity.verification_session.requires_input';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Identity.VerificationSession>;
  fetchEvent(): Promise<V1IdentityVerificationSessionRequiresInputEvent>;
}

/**
 * Occurs whenever a VerificationSession transitions to verified.
 */
export interface V1IdentityVerificationSessionVerifiedEvent extends EventBase {
  type: 'v1.identity.verification_session.verified';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Identity.VerificationSession>;
}
export interface V1IdentityVerificationSessionVerifiedEventNotification
  extends EventNotificationBase {
  type: 'v1.identity.verification_session.verified';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Identity.VerificationSession>;
  fetchEvent(): Promise<V1IdentityVerificationSessionVerifiedEvent>;
}

/**
 * Occurs whenever a new invoice is created. To learn how webhooks can be used with this event, and how they can affect it, see [Using Webhooks with Subscriptions](https://docs.stripe.com/subscriptions/webhooks).
 */
export interface V1InvoiceCreatedEvent extends EventBase {
  type: 'v1.invoice.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
}
export interface V1InvoiceCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.invoice.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
  fetchEvent(): Promise<V1InvoiceCreatedEvent>;
}

/**
 * Occurs whenever a draft invoice is deleted. Note: This event is not sent for [invoice previews](https://docs.stripe.com/api/invoices/create_preview).
 */
export interface V1InvoiceDeletedEvent extends EventBase {
  type: 'v1.invoice.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
}
export interface V1InvoiceDeletedEventNotification
  extends EventNotificationBase {
  type: 'v1.invoice.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
  fetchEvent(): Promise<V1InvoiceDeletedEvent>;
}

/**
 * Occurs when a discount is added to an invoice.
 */
export interface V1InvoiceDiscountAddedEvent extends EventBase {
  type: 'v1.invoice.discount_added';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
}
export interface V1InvoiceDiscountAddedEventNotification
  extends EventNotificationBase {
  type: 'v1.invoice.discount_added';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
  fetchEvent(): Promise<V1InvoiceDiscountAddedEvent>;
}

/**
 * Occurs when a discount is removed from an invoice.
 */
export interface V1InvoiceDiscountRemovedEvent extends EventBase {
  type: 'v1.invoice.discount_removed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
}
export interface V1InvoiceDiscountRemovedEventNotification
  extends EventNotificationBase {
  type: 'v1.invoice.discount_removed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
  fetchEvent(): Promise<V1InvoiceDiscountRemovedEvent>;
}

/**
 * Occurs whenever a draft invoice cannot be finalized. See the invoice’s [last finalization error](https://docs.stripe.com/api/invoices/object#invoice_object-last_finalization_error) for details.
 */
export interface V1InvoiceFinalizationFailedEvent extends EventBase {
  type: 'v1.invoice.finalization_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
}
export interface V1InvoiceFinalizationFailedEventNotification
  extends EventNotificationBase {
  type: 'v1.invoice.finalization_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
  fetchEvent(): Promise<V1InvoiceFinalizationFailedEvent>;
}

/**
 * Occurs whenever a draft invoice is finalized and updated to be an open invoice.
 */
export interface V1InvoiceFinalizedEvent extends EventBase {
  type: 'v1.invoice.finalized';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
}
export interface V1InvoiceFinalizedEventNotification
  extends EventNotificationBase {
  type: 'v1.invoice.finalized';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
  fetchEvent(): Promise<V1InvoiceFinalizedEvent>;
}

/**
 * Occurs whenever a line item is added to a draft invoice.
 */
export interface V1InvoiceLineItemAddedEvent extends EventBase {
  type: 'v1.invoice.line_item_added';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
}
export interface V1InvoiceLineItemAddedEventNotification
  extends EventNotificationBase {
  type: 'v1.invoice.line_item_added';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
  fetchEvent(): Promise<V1InvoiceLineItemAddedEvent>;
}

/**
 * Occurs when an invoice line item's pricing changes.
 */
export interface V1InvoiceLineItemPricingChangedEvent extends EventBase {
  type: 'v1.invoice.line_item_pricing_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
}
export interface V1InvoiceLineItemPricingChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.invoice.line_item_pricing_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
  fetchEvent(): Promise<V1InvoiceLineItemPricingChangedEvent>;
}

/**
 * Occurs when an invoice line item's quantity changes.
 */
export interface V1InvoiceLineItemQuantityChangedEvent extends EventBase {
  type: 'v1.invoice.line_item_quantity_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
}
export interface V1InvoiceLineItemQuantityChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.invoice.line_item_quantity_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
  fetchEvent(): Promise<V1InvoiceLineItemQuantityChangedEvent>;
}

/**
 * Occurs whenever a line item is removed from a draft invoice.
 */
export interface V1InvoiceLineItemRemovedEvent extends EventBase {
  type: 'v1.invoice.line_item_removed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
}
export interface V1InvoiceLineItemRemovedEventNotification
  extends EventNotificationBase {
  type: 'v1.invoice.line_item_removed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
  fetchEvent(): Promise<V1InvoiceLineItemRemovedEvent>;
}

/**
 * Occurs whenever an invoice is marked uncollectible.
 */
export interface V1InvoiceMarkedUncollectibleEvent extends EventBase {
  type: 'v1.invoice.marked_uncollectible';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
}
export interface V1InvoiceMarkedUncollectibleEventNotification
  extends EventNotificationBase {
  type: 'v1.invoice.marked_uncollectible';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
  fetchEvent(): Promise<V1InvoiceMarkedUncollectibleEvent>;
}

/**
 * Occurs X number of days after an invoice becomes due&mdash;where X is determined by Automations.
 */
export interface V1InvoiceOverdueEvent extends EventBase {
  type: 'v1.invoice.overdue';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
}
export interface V1InvoiceOverdueEventNotification
  extends EventNotificationBase {
  type: 'v1.invoice.overdue';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
  fetchEvent(): Promise<V1InvoiceOverdueEvent>;
}

/**
 * Occurs when an invoice transitions to paid with a non-zero amount_overpaid.
 */
export interface V1InvoiceOverpaidEvent extends EventBase {
  type: 'v1.invoice.overpaid';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
}
export interface V1InvoiceOverpaidEventNotification
  extends EventNotificationBase {
  type: 'v1.invoice.overpaid';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
  fetchEvent(): Promise<V1InvoiceOverpaidEvent>;
}

/**
 * Occurs whenever an invoice payment attempt succeeds or an invoice is marked as paid out-of-band.
 */
export interface V1InvoicePaidEvent extends EventBase {
  type: 'v1.invoice.paid';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
}
export interface V1InvoicePaidEventNotification extends EventNotificationBase {
  type: 'v1.invoice.paid';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
  fetchEvent(): Promise<V1InvoicePaidEvent>;
}

/**
 * Occurs whenever an invoice payment attempt requires further user action to complete.
 */
export interface V1InvoicePaymentActionRequiredEvent extends EventBase {
  type: 'v1.invoice.payment_action_required';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
}
export interface V1InvoicePaymentActionRequiredEventNotification
  extends EventNotificationBase {
  type: 'v1.invoice.payment_action_required';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
  fetchEvent(): Promise<V1InvoicePaymentActionRequiredEvent>;
}

/**
 * Occurs when an invoice requires a payment using a payment method that cannot be processed by Stripe.
 */
export interface V1InvoicePaymentAttemptRequiredEvent extends EventBase {
  type: 'v1.invoice.payment_attempt_required';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
}
export interface V1InvoicePaymentAttemptRequiredEventNotification
  extends EventNotificationBase {
  type: 'v1.invoice.payment_attempt_required';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
  fetchEvent(): Promise<V1InvoicePaymentAttemptRequiredEvent>;
}

/**
 * Occurs whenever an invoice payment attempt fails, due to either a declined payment, including soft decline, or to the lack of a stored payment method.
 */
export interface V1InvoicePaymentFailedEvent extends EventBase {
  type: 'v1.invoice.payment_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
}
export interface V1InvoicePaymentFailedEventNotification
  extends EventNotificationBase {
  type: 'v1.invoice.payment_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
  fetchEvent(): Promise<V1InvoicePaymentFailedEvent>;
}

/**
 * Occurs whenever an invoice payment attempt succeeds.
 */
export interface V1InvoicePaymentSucceededEvent extends EventBase {
  type: 'v1.invoice.payment_succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
}
export interface V1InvoicePaymentSucceededEventNotification
  extends EventNotificationBase {
  type: 'v1.invoice.payment_succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
  fetchEvent(): Promise<V1InvoicePaymentSucceededEvent>;
}

/**
 * Occurs whenever an invoice email is sent out.
 */
export interface V1InvoiceSentEvent extends EventBase {
  type: 'v1.invoice.sent';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
}
export interface V1InvoiceSentEventNotification extends EventNotificationBase {
  type: 'v1.invoice.sent';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
  fetchEvent(): Promise<V1InvoiceSentEvent>;
}

/**
 * Occurs X number of days before a subscription is scheduled to create an invoice that is automatically charged&mdash;where X is determined by your [subscriptions settings](https://dashboard.stripe.com/account/billing/automatic). Note: The received `Invoice` object will not have an invoice ID.
 */
export interface V1InvoiceUpcomingEvent extends EventBase {
  type: 'v1.invoice.upcoming';
  // Retrieves data specific to this event.
  data: V1InvoiceUpcomingEvent.Data;
}
export interface V1InvoiceUpcomingEventNotification
  extends EventNotificationBase {
  type: 'v1.invoice.upcoming';
  fetchEvent(): Promise<V1InvoiceUpcomingEvent>;
}

export namespace V1InvoiceUpcomingEvent {
  export interface Data {
    /**
     * The ID of the customer this upcoming invoice is associated with.
     */
    customer: string;

    /**
     * The ID of the subscription, if any.
     */
    subscription?: string;
  }
}

/**
 * Occurs whenever an invoice changes (e.g., the invoice amount).
 */
export interface V1InvoiceUpdatedEvent extends EventBase {
  type: 'v1.invoice.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
}
export interface V1InvoiceUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.invoice.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
  fetchEvent(): Promise<V1InvoiceUpdatedEvent>;
}

/**
 * Occurs whenever an invoice is voided.
 */
export interface V1InvoiceVoidedEvent extends EventBase {
  type: 'v1.invoice.voided';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
}
export interface V1InvoiceVoidedEventNotification
  extends EventNotificationBase {
  type: 'v1.invoice.voided';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
  fetchEvent(): Promise<V1InvoiceVoidedEvent>;
}

/**
 * Occurs X number of days before an invoice becomes due&mdash;where X is determined by Automations.
 */
export interface V1InvoiceWillBeDueEvent extends EventBase {
  type: 'v1.invoice.will_be_due';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
}
export interface V1InvoiceWillBeDueEventNotification
  extends EventNotificationBase {
  type: 'v1.invoice.will_be_due';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Invoice>;
  fetchEvent(): Promise<V1InvoiceWillBeDueEvent>;
}

/**
 * Occurs whenever an invoice payment is canceled.
 */
export interface V1InvoicePaymentCanceledEvent extends EventBase {
  type: 'v1.invoice_payment.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1InvoicePayment>;
}
export interface V1InvoicePaymentCanceledEventNotification
  extends EventNotificationBase {
  type: 'v1.invoice_payment.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1InvoicePayment>;
  fetchEvent(): Promise<V1InvoicePaymentCanceledEvent>;
}

/**
 * Occurs whenever an invoice payment record is created in open status.
 */
export interface V1InvoicePaymentOpenEvent extends EventBase {
  type: 'v1.invoice_payment.open';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1InvoicePayment>;
}
export interface V1InvoicePaymentOpenEventNotification
  extends EventNotificationBase {
  type: 'v1.invoice_payment.open';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1InvoicePayment>;
  fetchEvent(): Promise<V1InvoicePaymentOpenEvent>;
}

/**
 * Occurs when an InvoicePayment is successfully paid.
 */
export interface V1InvoicePaymentPaidEvent extends EventBase {
  type: 'v1.invoice_payment.paid';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1InvoicePayment>;
}
export interface V1InvoicePaymentPaidEventNotification
  extends EventNotificationBase {
  type: 'v1.invoice_payment.paid';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1InvoicePayment>;
  fetchEvent(): Promise<V1InvoicePaymentPaidEvent>;
}

/**
 * Occurs when an invoice item's amount changes.
 */
export interface V1InvoiceitemAmountChangedEvent extends EventBase {
  type: 'v1.invoiceitem.amount_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1InvoiceItem>;
}
export interface V1InvoiceitemAmountChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.invoiceitem.amount_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1InvoiceItem>;
  fetchEvent(): Promise<V1InvoiceitemAmountChangedEvent>;
}

/**
 * Occurs whenever an invoice item is created.
 */
export interface V1InvoiceitemCreatedEvent extends EventBase {
  type: 'v1.invoiceitem.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1InvoiceItem>;
}
export interface V1InvoiceitemCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.invoiceitem.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1InvoiceItem>;
  fetchEvent(): Promise<V1InvoiceitemCreatedEvent>;
}

/**
 * Occurs whenever an invoice item is deleted.
 */
export interface V1InvoiceitemDeletedEvent extends EventBase {
  type: 'v1.invoiceitem.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1InvoiceItem>;
}
export interface V1InvoiceitemDeletedEventNotification
  extends EventNotificationBase {
  type: 'v1.invoiceitem.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1InvoiceItem>;
  fetchEvent(): Promise<V1InvoiceitemDeletedEvent>;
}

/**
 * Occurs when a discount is added to an invoice item.
 */
export interface V1InvoiceitemDiscountAddedEvent extends EventBase {
  type: 'v1.invoiceitem.discount_added';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1InvoiceItem>;
}
export interface V1InvoiceitemDiscountAddedEventNotification
  extends EventNotificationBase {
  type: 'v1.invoiceitem.discount_added';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1InvoiceItem>;
  fetchEvent(): Promise<V1InvoiceitemDiscountAddedEvent>;
}

/**
 * Occurs when a discount is removed from an invoice item.
 */
export interface V1InvoiceitemDiscountRemovedEvent extends EventBase {
  type: 'v1.invoiceitem.discount_removed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1InvoiceItem>;
}
export interface V1InvoiceitemDiscountRemovedEventNotification
  extends EventNotificationBase {
  type: 'v1.invoiceitem.discount_removed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1InvoiceItem>;
  fetchEvent(): Promise<V1InvoiceitemDiscountRemovedEvent>;
}

/**
 * Occurs whenever an authorization is closed.
 */
export interface V1IssuingAuthorizationClosedEvent extends EventBase {
  type: 'v1.issuing_authorization.closed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Authorization>;
}
export interface V1IssuingAuthorizationClosedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_authorization.closed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Authorization>;
  fetchEvent(): Promise<V1IssuingAuthorizationClosedEvent>;
}

/**
 * Occurs whenever an authorization is created. For verification authorizations, this event is only accessible via private preview.
 */
export interface V1IssuingAuthorizationCreatedEvent extends EventBase {
  type: 'v1.issuing_authorization.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Authorization>;
}
export interface V1IssuingAuthorizationCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_authorization.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Authorization>;
  fetchEvent(): Promise<V1IssuingAuthorizationCreatedEvent>;
}

/**
 * Occurs whenever an authorization expires.
 */
export interface V1IssuingAuthorizationExpiredEvent extends EventBase {
  type: 'v1.issuing_authorization.expired';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Authorization>;
}
export interface V1IssuingAuthorizationExpiredEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_authorization.expired';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Authorization>;
  fetchEvent(): Promise<V1IssuingAuthorizationExpiredEvent>;
}

/**
 * Occurs whenever an authorization is reversed.
 */
export interface V1IssuingAuthorizationReversedEvent extends EventBase {
  type: 'v1.issuing_authorization.reversed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Authorization>;
}
export interface V1IssuingAuthorizationReversedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_authorization.reversed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Authorization>;
  fetchEvent(): Promise<V1IssuingAuthorizationReversedEvent>;
}

/**
 * Occurs whenever an authorization is updated. For verification authorizations, this event is only accessible via private preview.
 */
export interface V1IssuingAuthorizationUpdatedEvent extends EventBase {
  type: 'v1.issuing_authorization.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Authorization>;
}
export interface V1IssuingAuthorizationUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_authorization.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Authorization>;
  fetchEvent(): Promise<V1IssuingAuthorizationUpdatedEvent>;
}

/**
 * Occurs whenever a card is activated.
 */
export interface V1IssuingCardActivatedEvent extends EventBase {
  type: 'v1.issuing_card.activated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
}
export interface V1IssuingCardActivatedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_card.activated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
  fetchEvent(): Promise<V1IssuingCardActivatedEvent>;
}

/**
 * Occurs whenever a card is canceled.
 */
export interface V1IssuingCardCanceledEvent extends EventBase {
  type: 'v1.issuing_card.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
}
export interface V1IssuingCardCanceledEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_card.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
  fetchEvent(): Promise<V1IssuingCardCanceledEvent>;
}

/**
 * Occurs whenever a card is delivered.
 */
export interface V1IssuingCardCardDeliveredEvent extends EventBase {
  type: 'v1.issuing_card.card_delivered';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
}
export interface V1IssuingCardCardDeliveredEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_card.card_delivered';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
  fetchEvent(): Promise<V1IssuingCardCardDeliveredEvent>;
}

/**
 * Occurs whenever a card delivery fails.
 */
export interface V1IssuingCardCardDeliveryFailedEvent extends EventBase {
  type: 'v1.issuing_card.card_delivery_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
}
export interface V1IssuingCardCardDeliveryFailedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_card.card_delivery_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
  fetchEvent(): Promise<V1IssuingCardCardDeliveryFailedEvent>;
}

/**
 * Occurs whenever a card is returned.
 */
export interface V1IssuingCardCardReturnedEvent extends EventBase {
  type: 'v1.issuing_card.card_returned';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
}
export interface V1IssuingCardCardReturnedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_card.card_returned';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
  fetchEvent(): Promise<V1IssuingCardCardReturnedEvent>;
}

/**
 * Occurs whenever a card is shipped.
 */
export interface V1IssuingCardCardShippedEvent extends EventBase {
  type: 'v1.issuing_card.card_shipped';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
}
export interface V1IssuingCardCardShippedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_card.card_shipped';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
  fetchEvent(): Promise<V1IssuingCardCardShippedEvent>;
}

/**
 * Occurs whenever a card is created.
 */
export interface V1IssuingCardCreatedEvent extends EventBase {
  type: 'v1.issuing_card.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
}
export interface V1IssuingCardCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_card.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
  fetchEvent(): Promise<V1IssuingCardCreatedEvent>;
}

/**
 * Occurs whenever a card is deactivated.
 */
export interface V1IssuingCardDeactivatedEvent extends EventBase {
  type: 'v1.issuing_card.deactivated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
}
export interface V1IssuingCardDeactivatedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_card.deactivated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
  fetchEvent(): Promise<V1IssuingCardDeactivatedEvent>;
}

/**
 * Occurs whenever a card's offline PIN becomes active.
 */
export interface V1IssuingCardOfflinePinActiveEvent extends EventBase {
  type: 'v1.issuing_card.offline_pin_active';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
}
export interface V1IssuingCardOfflinePinActiveEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_card.offline_pin_active';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
  fetchEvent(): Promise<V1IssuingCardOfflinePinActiveEvent>;
}

/**
 * Occurs whenever a card's offline PIN is blocked.
 */
export interface V1IssuingCardOfflinePinBlockedEvent extends EventBase {
  type: 'v1.issuing_card.offline_pin_blocked';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
}
export interface V1IssuingCardOfflinePinBlockedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_card.offline_pin_blocked';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
  fetchEvent(): Promise<V1IssuingCardOfflinePinBlockedEvent>;
}

/**
 * Occurs whenever a card's offline PIN begins updating.
 */
export interface V1IssuingCardOfflinePinUpdatingEvent extends EventBase {
  type: 'v1.issuing_card.offline_pin_updating';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
}
export interface V1IssuingCardOfflinePinUpdatingEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_card.offline_pin_updating';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
  fetchEvent(): Promise<V1IssuingCardOfflinePinUpdatingEvent>;
}

/**
 * Occurs whenever a card's online PIN becomes active.
 */
export interface V1IssuingCardOnlinePinActiveEvent extends EventBase {
  type: 'v1.issuing_card.online_pin_active';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
}
export interface V1IssuingCardOnlinePinActiveEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_card.online_pin_active';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
  fetchEvent(): Promise<V1IssuingCardOnlinePinActiveEvent>;
}

/**
 * Occurs whenever a card's online PIN is blocked.
 */
export interface V1IssuingCardOnlinePinBlockedEvent extends EventBase {
  type: 'v1.issuing_card.online_pin_blocked';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
}
export interface V1IssuingCardOnlinePinBlockedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_card.online_pin_blocked';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
  fetchEvent(): Promise<V1IssuingCardOnlinePinBlockedEvent>;
}

/**
 * Occurs whenever a card is replaced.
 */
export interface V1IssuingCardReplacedEvent extends EventBase {
  type: 'v1.issuing_card.replaced';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
}
export interface V1IssuingCardReplacedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_card.replaced';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
  fetchEvent(): Promise<V1IssuingCardReplacedEvent>;
}

/**
 * Occurs whenever a card is updated.
 */
export interface V1IssuingCardUpdatedEvent extends EventBase {
  type: 'v1.issuing_card.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
}
export interface V1IssuingCardUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_card.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Card>;
  fetchEvent(): Promise<V1IssuingCardUpdatedEvent>;
}

/**
 * Occurs whenever a cardholder is activated.
 */
export interface V1IssuingCardholderActivatedEvent extends EventBase {
  type: 'v1.issuing_cardholder.activated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Cardholder>;
}
export interface V1IssuingCardholderActivatedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_cardholder.activated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Cardholder>;
  fetchEvent(): Promise<V1IssuingCardholderActivatedEvent>;
}

/**
 * Occurs whenever a cardholder's billing address changes.
 */
export interface V1IssuingCardholderBillingAddressChangedEvent
  extends EventBase {
  type: 'v1.issuing_cardholder.billing_address_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Cardholder>;
}
export interface V1IssuingCardholderBillingAddressChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_cardholder.billing_address_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Cardholder>;
  fetchEvent(): Promise<V1IssuingCardholderBillingAddressChangedEvent>;
}

/**
 * Occurs whenever a cardholder is blocked.
 */
export interface V1IssuingCardholderBlockedEvent extends EventBase {
  type: 'v1.issuing_cardholder.blocked';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Cardholder>;
}
export interface V1IssuingCardholderBlockedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_cardholder.blocked';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Cardholder>;
  fetchEvent(): Promise<V1IssuingCardholderBlockedEvent>;
}

/**
 * Occurs whenever a cardholder is created.
 */
export interface V1IssuingCardholderCreatedEvent extends EventBase {
  type: 'v1.issuing_cardholder.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Cardholder>;
}
export interface V1IssuingCardholderCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_cardholder.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Cardholder>;
  fetchEvent(): Promise<V1IssuingCardholderCreatedEvent>;
}

/**
 * Occurs whenever a cardholder is deactivated.
 */
export interface V1IssuingCardholderDeactivatedEvent extends EventBase {
  type: 'v1.issuing_cardholder.deactivated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Cardholder>;
}
export interface V1IssuingCardholderDeactivatedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_cardholder.deactivated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Cardholder>;
  fetchEvent(): Promise<V1IssuingCardholderDeactivatedEvent>;
}

/**
 * Occurs whenever a cardholder's requirements change.
 */
export interface V1IssuingCardholderRequirementsChangedEvent extends EventBase {
  type: 'v1.issuing_cardholder.requirements_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Cardholder>;
}
export interface V1IssuingCardholderRequirementsChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_cardholder.requirements_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Cardholder>;
  fetchEvent(): Promise<V1IssuingCardholderRequirementsChangedEvent>;
}

/**
 * Occurs whenever a cardholder's spending controls change.
 */
export interface V1IssuingCardholderSpendingControlsChangedEvent
  extends EventBase {
  type: 'v1.issuing_cardholder.spending_controls_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Cardholder>;
}
export interface V1IssuingCardholderSpendingControlsChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_cardholder.spending_controls_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Cardholder>;
  fetchEvent(): Promise<V1IssuingCardholderSpendingControlsChangedEvent>;
}

/**
 * Occurs whenever a cardholder is updated.
 */
export interface V1IssuingCardholderUpdatedEvent extends EventBase {
  type: 'v1.issuing_cardholder.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Cardholder>;
}
export interface V1IssuingCardholderUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_cardholder.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Cardholder>;
  fetchEvent(): Promise<V1IssuingCardholderUpdatedEvent>;
}

/**
 * Occurs whenever a dispute is won, lost or expired.
 */
export interface V1IssuingDisputeClosedEvent extends EventBase {
  type: 'v1.issuing_dispute.closed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Dispute>;
}
export interface V1IssuingDisputeClosedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_dispute.closed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Dispute>;
  fetchEvent(): Promise<V1IssuingDisputeClosedEvent>;
}

/**
 * Occurs whenever a dispute is created.
 */
export interface V1IssuingDisputeCreatedEvent extends EventBase {
  type: 'v1.issuing_dispute.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Dispute>;
}
export interface V1IssuingDisputeCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_dispute.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Dispute>;
  fetchEvent(): Promise<V1IssuingDisputeCreatedEvent>;
}

/**
 * Occurs whenever a dispute expires.
 */
export interface V1IssuingDisputeExpiredEvent extends EventBase {
  type: 'v1.issuing_dispute.expired';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Dispute>;
}
export interface V1IssuingDisputeExpiredEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_dispute.expired';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Dispute>;
  fetchEvent(): Promise<V1IssuingDisputeExpiredEvent>;
}

/**
 * Occurs whenever funds are reinstated to your account for an Issuing dispute.
 */
export interface V1IssuingDisputeFundsReinstatedEvent extends EventBase {
  type: 'v1.issuing_dispute.funds_reinstated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Dispute>;
}
export interface V1IssuingDisputeFundsReinstatedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_dispute.funds_reinstated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Dispute>;
  fetchEvent(): Promise<V1IssuingDisputeFundsReinstatedEvent>;
}

/**
 * Occurs whenever funds are deducted from your account for an Issuing dispute.
 */
export interface V1IssuingDisputeFundsRescindedEvent extends EventBase {
  type: 'v1.issuing_dispute.funds_rescinded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Dispute>;
}
export interface V1IssuingDisputeFundsRescindedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_dispute.funds_rescinded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Dispute>;
  fetchEvent(): Promise<V1IssuingDisputeFundsRescindedEvent>;
}

/**
 * Occurs whenever a dispute is lost.
 */
export interface V1IssuingDisputeLostEvent extends EventBase {
  type: 'v1.issuing_dispute.lost';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Dispute>;
}
export interface V1IssuingDisputeLostEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_dispute.lost';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Dispute>;
  fetchEvent(): Promise<V1IssuingDisputeLostEvent>;
}

/**
 * Occurs whenever a dispute is submitted.
 */
export interface V1IssuingDisputeSubmittedEvent extends EventBase {
  type: 'v1.issuing_dispute.submitted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Dispute>;
}
export interface V1IssuingDisputeSubmittedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_dispute.submitted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Dispute>;
  fetchEvent(): Promise<V1IssuingDisputeSubmittedEvent>;
}

/**
 * Occurs whenever a dispute is updated.
 */
export interface V1IssuingDisputeUpdatedEvent extends EventBase {
  type: 'v1.issuing_dispute.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Dispute>;
}
export interface V1IssuingDisputeUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_dispute.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Dispute>;
  fetchEvent(): Promise<V1IssuingDisputeUpdatedEvent>;
}

/**
 * Occurs whenever a dispute is won.
 */
export interface V1IssuingDisputeWonEvent extends EventBase {
  type: 'v1.issuing_dispute.won';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Dispute>;
}
export interface V1IssuingDisputeWonEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_dispute.won';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Dispute>;
  fetchEvent(): Promise<V1IssuingDisputeWonEvent>;
}

/**
 * Occurs whenever a personalization design is activated following the activation of the physical bundle that belongs to it.
 */
export interface V1IssuingPersonalizationDesignActivatedEvent
  extends EventBase {
  type: 'v1.issuing_personalization_design.activated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.PersonalizationDesign>;
}
export interface V1IssuingPersonalizationDesignActivatedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_personalization_design.activated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.PersonalizationDesign>;
  fetchEvent(): Promise<V1IssuingPersonalizationDesignActivatedEvent>;
}

/**
 * Occurs whenever a personalization design is created.
 */
export interface V1IssuingPersonalizationDesignCreatedEvent extends EventBase {
  type: 'v1.issuing_personalization_design.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.PersonalizationDesign>;
}
export interface V1IssuingPersonalizationDesignCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_personalization_design.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.PersonalizationDesign>;
  fetchEvent(): Promise<V1IssuingPersonalizationDesignCreatedEvent>;
}

/**
 * Occurs whenever a personalization design is deactivated following the deactivation of the physical bundle that belongs to it.
 */
export interface V1IssuingPersonalizationDesignDeactivatedEvent
  extends EventBase {
  type: 'v1.issuing_personalization_design.deactivated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.PersonalizationDesign>;
}
export interface V1IssuingPersonalizationDesignDeactivatedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_personalization_design.deactivated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.PersonalizationDesign>;
  fetchEvent(): Promise<V1IssuingPersonalizationDesignDeactivatedEvent>;
}

/**
 * Occurs whenever a personalization design is rejected by design review.
 */
export interface V1IssuingPersonalizationDesignRejectedEvent extends EventBase {
  type: 'v1.issuing_personalization_design.rejected';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.PersonalizationDesign>;
}
export interface V1IssuingPersonalizationDesignRejectedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_personalization_design.rejected';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.PersonalizationDesign>;
  fetchEvent(): Promise<V1IssuingPersonalizationDesignRejectedEvent>;
}

/**
 * Occurs whenever a personalization design is updated.
 */
export interface V1IssuingPersonalizationDesignUpdatedEvent extends EventBase {
  type: 'v1.issuing_personalization_design.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.PersonalizationDesign>;
}
export interface V1IssuingPersonalizationDesignUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_personalization_design.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.PersonalizationDesign>;
  fetchEvent(): Promise<V1IssuingPersonalizationDesignUpdatedEvent>;
}

/**
 * Occurs whenever a network token is activated.
 */
export interface V1IssuingTokenActivatedEvent extends EventBase {
  type: 'v1.issuing_token.activated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Token>;
}
export interface V1IssuingTokenActivatedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_token.activated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Token>;
  fetchEvent(): Promise<V1IssuingTokenActivatedEvent>;
}

/**
 * Occurs whenever an issuing digital wallet token is created.
 */
export interface V1IssuingTokenCreatedEvent extends EventBase {
  type: 'v1.issuing_token.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Token>;
}
export interface V1IssuingTokenCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_token.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Token>;
  fetchEvent(): Promise<V1IssuingTokenCreatedEvent>;
}

/**
 * Occurs whenever a network token is deleted.
 */
export interface V1IssuingTokenDeletedEvent extends EventBase {
  type: 'v1.issuing_token.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Token>;
}
export interface V1IssuingTokenDeletedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_token.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Token>;
  fetchEvent(): Promise<V1IssuingTokenDeletedEvent>;
}

/**
 * Occurs whenever a network token is migrated.
 */
export interface V1IssuingTokenMigratedEvent extends EventBase {
  type: 'v1.issuing_token.migrated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Token>;
}
export interface V1IssuingTokenMigratedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_token.migrated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Token>;
  fetchEvent(): Promise<V1IssuingTokenMigratedEvent>;
}

/**
 * Occurs whenever a network token is suspended.
 */
export interface V1IssuingTokenSuspendedEvent extends EventBase {
  type: 'v1.issuing_token.suspended';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Token>;
}
export interface V1IssuingTokenSuspendedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_token.suspended';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Token>;
  fetchEvent(): Promise<V1IssuingTokenSuspendedEvent>;
}

/**
 * Occurs whenever an issuing digital wallet token is updated.
 */
export interface V1IssuingTokenUpdatedEvent extends EventBase {
  type: 'v1.issuing_token.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Token>;
}
export interface V1IssuingTokenUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_token.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Token>;
  fetchEvent(): Promise<V1IssuingTokenUpdatedEvent>;
}

/**
 * Occurs whenever an issuing transaction is created.
 */
export interface V1IssuingTransactionCreatedEvent extends EventBase {
  type: 'v1.issuing_transaction.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Transaction>;
}
export interface V1IssuingTransactionCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_transaction.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Transaction>;
  fetchEvent(): Promise<V1IssuingTransactionCreatedEvent>;
}

/**
 * Occurs whenever a dispute is linked to a transaction.
 */
export interface V1IssuingTransactionDisputeLinkedEvent extends EventBase {
  type: 'v1.issuing_transaction.dispute_linked';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Transaction>;
}
export interface V1IssuingTransactionDisputeLinkedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_transaction.dispute_linked';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Transaction>;
  fetchEvent(): Promise<V1IssuingTransactionDisputeLinkedEvent>;
}

/**
 * Occurs whenever an issuing transaction is updated with receipt data.
 */
export interface V1IssuingTransactionPurchaseDetailsReceiptUpdatedEvent
  extends EventBase {
  type: 'v1.issuing_transaction.purchase_details_receipt_updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Transaction>;
}
export interface V1IssuingTransactionPurchaseDetailsReceiptUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_transaction.purchase_details_receipt_updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Transaction>;
  fetchEvent(): Promise<V1IssuingTransactionPurchaseDetailsReceiptUpdatedEvent>;
}

/**
 * Occurs whenever an issuing transaction is updated.
 */
export interface V1IssuingTransactionUpdatedEvent extends EventBase {
  type: 'v1.issuing_transaction.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Transaction>;
}
export interface V1IssuingTransactionUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.issuing_transaction.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Issuing.Transaction>;
  fetchEvent(): Promise<V1IssuingTransactionUpdatedEvent>;
}

/**
 * Occurs whenever a mandate becomes active.
 */
export interface V1MandateActiveEvent extends EventBase {
  type: 'v1.mandate.active';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Mandate>;
}
export interface V1MandateActiveEventNotification
  extends EventNotificationBase {
  type: 'v1.mandate.active';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Mandate>;
  fetchEvent(): Promise<V1MandateActiveEvent>;
}

/**
 * Occurs whenever a mandate becomes inactive.
 */
export interface V1MandateInactiveEvent extends EventBase {
  type: 'v1.mandate.inactive';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Mandate>;
}
export interface V1MandateInactiveEventNotification
  extends EventNotificationBase {
  type: 'v1.mandate.inactive';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Mandate>;
  fetchEvent(): Promise<V1MandateInactiveEvent>;
}

/**
 * Occurs whenever a mandate becomes pending.
 */
export interface V1MandatePendingEvent extends EventBase {
  type: 'v1.mandate.pending';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Mandate>;
}
export interface V1MandatePendingEventNotification
  extends EventNotificationBase {
  type: 'v1.mandate.pending';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Mandate>;
  fetchEvent(): Promise<V1MandatePendingEvent>;
}

/**
 * Occurs whenever a Mandate is updated.
 */
export interface V1MandateUpdatedEvent extends EventBase {
  type: 'v1.mandate.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Mandate>;
}
export interface V1MandateUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.mandate.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Mandate>;
  fetchEvent(): Promise<V1MandateUpdatedEvent>;
}

/**
 * Occurs whenever a payment attempt is marked anomalously guaranteed.
 */
export interface V1PaymentAttemptRecordEntryAnomalousGuaranteedEvent
  extends EventBase {
  type: 'v1.payment_attempt_record_entry.anomalous_guaranteed';
}
export interface V1PaymentAttemptRecordEntryAnomalousGuaranteedEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_attempt_record_entry.anomalous_guaranteed';
  fetchEvent(): Promise<V1PaymentAttemptRecordEntryAnomalousGuaranteedEvent>;
}

/**
 * Occurs whenever a payment attempt is authenticated.
 */
export interface V1PaymentAttemptRecordEntryAuthenticatedEvent
  extends EventBase {
  type: 'v1.payment_attempt_record_entry.authenticated';
}
export interface V1PaymentAttemptRecordEntryAuthenticatedEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_attempt_record_entry.authenticated';
  fetchEvent(): Promise<V1PaymentAttemptRecordEntryAuthenticatedEvent>;
}

/**
 * Occurs whenever a payment attempt is authorized.
 */
export interface V1PaymentAttemptRecordEntryAuthorizedEvent extends EventBase {
  type: 'v1.payment_attempt_record_entry.authorized';
}
export interface V1PaymentAttemptRecordEntryAuthorizedEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_attempt_record_entry.authorized';
  fetchEvent(): Promise<V1PaymentAttemptRecordEntryAuthorizedEvent>;
}

/**
 * Occurs whenever a payment attempt is canceled.
 */
export interface V1PaymentAttemptRecordEntryCanceledEvent extends EventBase {
  type: 'v1.payment_attempt_record_entry.canceled';
}
export interface V1PaymentAttemptRecordEntryCanceledEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_attempt_record_entry.canceled';
  fetchEvent(): Promise<V1PaymentAttemptRecordEntryCanceledEvent>;
}

/**
 * Occurs whenever capture of a payment attempt is initiated.
 */
export interface V1PaymentAttemptRecordEntryCaptureInitiatedEvent
  extends EventBase {
  type: 'v1.payment_attempt_record_entry.capture_initiated';
}
export interface V1PaymentAttemptRecordEntryCaptureInitiatedEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_attempt_record_entry.capture_initiated';
  fetchEvent(): Promise<V1PaymentAttemptRecordEntryCaptureInitiatedEvent>;
}

/**
 * Occurs whenever a payment attempt's capture settles.
 */
export interface V1PaymentAttemptRecordEntryCaptureSettledEvent
  extends EventBase {
  type: 'v1.payment_attempt_record_entry.capture_settled';
}
export interface V1PaymentAttemptRecordEntryCaptureSettledEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_attempt_record_entry.capture_settled';
  fetchEvent(): Promise<V1PaymentAttemptRecordEntryCaptureSettledEvent>;
}

/**
 * Occurs whenever a payment attempt fails.
 */
export interface V1PaymentAttemptRecordEntryFailedEvent extends EventBase {
  type: 'v1.payment_attempt_record_entry.failed';
}
export interface V1PaymentAttemptRecordEntryFailedEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_attempt_record_entry.failed';
  fetchEvent(): Promise<V1PaymentAttemptRecordEntryFailedEvent>;
}

/**
 * Occurs whenever a payment attempt reaches guaranteed status.
 */
export interface V1PaymentAttemptRecordEntryGuaranteedEvent extends EventBase {
  type: 'v1.payment_attempt_record_entry.guaranteed';
}
export interface V1PaymentAttemptRecordEntryGuaranteedEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_attempt_record_entry.guaranteed';
  fetchEvent(): Promise<V1PaymentAttemptRecordEntryGuaranteedEvent>;
}

/**
 * Occurs whenever a payment attempt is initiated.
 */
export interface V1PaymentAttemptRecordEntryInitiatedEvent extends EventBase {
  type: 'v1.payment_attempt_record_entry.initiated';
}
export interface V1PaymentAttemptRecordEntryInitiatedEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_attempt_record_entry.initiated';
  fetchEvent(): Promise<V1PaymentAttemptRecordEntryInitiatedEvent>;
}

/**
 * Occurs whenever a refund against a payment attempt fails.
 */
export interface V1PaymentAttemptRecordEntryRefundFailedEvent
  extends EventBase {
  type: 'v1.payment_attempt_record_entry.refund_failed';
}
export interface V1PaymentAttemptRecordEntryRefundFailedEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_attempt_record_entry.refund_failed';
  fetchEvent(): Promise<V1PaymentAttemptRecordEntryRefundFailedEvent>;
}

/**
 * Occurs whenever a refund for a payment attempt is initiated.
 */
export interface V1PaymentAttemptRecordEntryRefundInitiatedEvent
  extends EventBase {
  type: 'v1.payment_attempt_record_entry.refund_initiated';
}
export interface V1PaymentAttemptRecordEntryRefundInitiatedEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_attempt_record_entry.refund_initiated';
  fetchEvent(): Promise<V1PaymentAttemptRecordEntryRefundInitiatedEvent>;
}

/**
 * Occurs whenever a payment attempt is refunded.
 */
export interface V1PaymentAttemptRecordEntryRefundedEvent extends EventBase {
  type: 'v1.payment_attempt_record_entry.refunded';
}
export interface V1PaymentAttemptRecordEntryRefundedEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_attempt_record_entry.refunded';
  fetchEvent(): Promise<V1PaymentAttemptRecordEntryRefundedEvent>;
}

/**
 * Occurs when a PaymentIntent has funds to be captured. Check the `amount_capturable` property on the PaymentIntent to determine the amount that can be captured. You may capture the PaymentIntent with an `amount_to_capture` value up to the specified amount. [Learn more about capturing PaymentIntents.](https://docs.stripe.com/api/payment_intents/capture).
 */
export interface V1PaymentIntentAmountCapturableUpdatedEvent extends EventBase {
  type: 'v1.payment_intent.amount_capturable_updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentIntent>;
}
export interface V1PaymentIntentAmountCapturableUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_intent.amount_capturable_updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentIntent>;
  fetchEvent(): Promise<V1PaymentIntentAmountCapturableUpdatedEvent>;
}

/**
 * Occurs when a PaymentIntent is canceled.
 */
export interface V1PaymentIntentCanceledEvent extends EventBase {
  type: 'v1.payment_intent.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentIntent>;
}
export interface V1PaymentIntentCanceledEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_intent.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentIntent>;
  fetchEvent(): Promise<V1PaymentIntentCanceledEvent>;
}

/**
 * Occurs when a new PaymentIntent is created.
 */
export interface V1PaymentIntentCreatedEvent extends EventBase {
  type: 'v1.payment_intent.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentIntent>;
}
export interface V1PaymentIntentCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_intent.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentIntent>;
  fetchEvent(): Promise<V1PaymentIntentCreatedEvent>;
}

/**
 * Occurs when funds are applied to a customer_balance PaymentIntent and the 'amount_remaining' changes.
 */
export interface V1PaymentIntentPartiallyFundedEvent extends EventBase {
  type: 'v1.payment_intent.partially_funded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentIntent>;
}
export interface V1PaymentIntentPartiallyFundedEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_intent.partially_funded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentIntent>;
  fetchEvent(): Promise<V1PaymentIntentPartiallyFundedEvent>;
}

/**
 * Occurs when a PaymentIntent has failed the attempt to create a payment method or a payment.
 */
export interface V1PaymentIntentPaymentFailedEvent extends EventBase {
  type: 'v1.payment_intent.payment_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentIntent>;
}
export interface V1PaymentIntentPaymentFailedEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_intent.payment_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentIntent>;
  fetchEvent(): Promise<V1PaymentIntentPaymentFailedEvent>;
}

/**
 * Occurs when a PaymentIntent has started processing.
 */
export interface V1PaymentIntentProcessingEvent extends EventBase {
  type: 'v1.payment_intent.processing';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentIntent>;
}
export interface V1PaymentIntentProcessingEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_intent.processing';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentIntent>;
  fetchEvent(): Promise<V1PaymentIntentProcessingEvent>;
}

/**
 * Occurs when a PaymentIntent transitions to requires_action state.
 */
export interface V1PaymentIntentRequiresActionEvent extends EventBase {
  type: 'v1.payment_intent.requires_action';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentIntent>;
}
export interface V1PaymentIntentRequiresActionEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_intent.requires_action';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentIntent>;
  fetchEvent(): Promise<V1PaymentIntentRequiresActionEvent>;
}

/**
 * Occurs whenever a PaymentIntent has an authorization ready to capture.
 */
export interface V1PaymentIntentRequiresCaptureEvent extends EventBase {
  type: 'v1.payment_intent.requires_capture';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentIntent>;
}
export interface V1PaymentIntentRequiresCaptureEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_intent.requires_capture';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentIntent>;
  fetchEvent(): Promise<V1PaymentIntentRequiresCaptureEvent>;
}

/**
 * Occurs whenever a PaymentIntent needs its authorization renewed before it can be captured.
 */
export interface V1PaymentIntentRequiresReauthorizationEvent extends EventBase {
  type: 'v1.payment_intent.requires_reauthorization';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentIntent>;
}
export interface V1PaymentIntentRequiresReauthorizationEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_intent.requires_reauthorization';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentIntent>;
  fetchEvent(): Promise<V1PaymentIntentRequiresReauthorizationEvent>;
}

/**
 * Occurs when a PaymentIntent has successfully completed payment.
 */
export interface V1PaymentIntentSucceededEvent extends EventBase {
  type: 'v1.payment_intent.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentIntent>;
}
export interface V1PaymentIntentSucceededEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_intent.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentIntent>;
  fetchEvent(): Promise<V1PaymentIntentSucceededEvent>;
}

/**
 * Occurs whenever a Payment Link is activated.
 */
export interface V1PaymentLinkActivatedEvent extends EventBase {
  type: 'v1.payment_link.activated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentLink>;
}
export interface V1PaymentLinkActivatedEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_link.activated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentLink>;
  fetchEvent(): Promise<V1PaymentLinkActivatedEvent>;
}

/**
 * Occurs when a payment link is created.
 */
export interface V1PaymentLinkCreatedEvent extends EventBase {
  type: 'v1.payment_link.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentLink>;
}
export interface V1PaymentLinkCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_link.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentLink>;
  fetchEvent(): Promise<V1PaymentLinkCreatedEvent>;
}

/**
 * Occurs whenever a Payment Link is deactivated.
 */
export interface V1PaymentLinkDeactivatedEvent extends EventBase {
  type: 'v1.payment_link.deactivated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentLink>;
}
export interface V1PaymentLinkDeactivatedEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_link.deactivated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentLink>;
  fetchEvent(): Promise<V1PaymentLinkDeactivatedEvent>;
}

/**
 * Occurs when a payment link is updated.
 */
export interface V1PaymentLinkUpdatedEvent extends EventBase {
  type: 'v1.payment_link.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentLink>;
}
export interface V1PaymentLinkUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_link.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentLink>;
  fetchEvent(): Promise<V1PaymentLinkUpdatedEvent>;
}

/**
 * Occurs whenever a payment method's allow_redisplay value changes.
 */
export interface V1PaymentMethodAllowRedisplayChangedEvent extends EventBase {
  type: 'v1.payment_method.allow_redisplay_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentMethod>;
}
export interface V1PaymentMethodAllowRedisplayChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_method.allow_redisplay_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentMethod>;
  fetchEvent(): Promise<V1PaymentMethodAllowRedisplayChangedEvent>;
}

/**
 * Occurs whenever a new payment method is attached to a customer.
 */
export interface V1PaymentMethodAttachedEvent extends EventBase {
  type: 'v1.payment_method.attached';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentMethod>;
}
export interface V1PaymentMethodAttachedEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_method.attached';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentMethod>;
  fetchEvent(): Promise<V1PaymentMethodAttachedEvent>;
}

/**
 * Occurs whenever a payment method's details are automatically updated by the network.
 */
export interface V1PaymentMethodAutomaticallyUpdatedEvent extends EventBase {
  type: 'v1.payment_method.automatically_updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentMethod>;
}
export interface V1PaymentMethodAutomaticallyUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_method.automatically_updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentMethod>;
  fetchEvent(): Promise<V1PaymentMethodAutomaticallyUpdatedEvent>;
}

/**
 * Occurs whenever a payment method is created.
 */
export interface V1PaymentMethodCreatedEvent extends EventBase {
  type: 'v1.payment_method.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentMethod>;
}
export interface V1PaymentMethodCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_method.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentMethod>;
  fetchEvent(): Promise<V1PaymentMethodCreatedEvent>;
}

/**
 * Occurs whenever a payment method is detached from a customer.
 */
export interface V1PaymentMethodDetachedEvent extends EventBase {
  type: 'v1.payment_method.detached';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentMethod>;
}
export interface V1PaymentMethodDetachedEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_method.detached';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentMethod>;
  fetchEvent(): Promise<V1PaymentMethodDetachedEvent>;
}

/**
 * Occurs whenever a payment method is updated via the [PaymentMethod update API](https://docs.stripe.com/api/payment_methods/update).
 */
export interface V1PaymentMethodUpdatedEvent extends EventBase {
  type: 'v1.payment_method.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentMethod>;
}
export interface V1PaymentMethodUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.payment_method.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PaymentMethod>;
  fetchEvent(): Promise<V1PaymentMethodUpdatedEvent>;
}

/**
 * Occurs whenever a payout is canceled.
 */
export interface V1PayoutCanceledEvent extends EventBase {
  type: 'v1.payout.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Payout>;
}
export interface V1PayoutCanceledEventNotification
  extends EventNotificationBase {
  type: 'v1.payout.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Payout>;
  fetchEvent(): Promise<V1PayoutCanceledEvent>;
}

/**
 * Occurs whenever a payout is created.
 */
export interface V1PayoutCreatedEvent extends EventBase {
  type: 'v1.payout.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Payout>;
}
export interface V1PayoutCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.payout.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Payout>;
  fetchEvent(): Promise<V1PayoutCreatedEvent>;
}

/**
 * Occurs whenever a payout attempt fails.
 */
export interface V1PayoutFailedEvent extends EventBase {
  type: 'v1.payout.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Payout>;
}
export interface V1PayoutFailedEventNotification extends EventNotificationBase {
  type: 'v1.payout.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Payout>;
  fetchEvent(): Promise<V1PayoutFailedEvent>;
}

/**
 * Occurs when a payout is submitted to the bank and is in transit.
 */
export interface V1PayoutInTransitEvent extends EventBase {
  type: 'v1.payout.in_transit';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Payout>;
}
export interface V1PayoutInTransitEventNotification
  extends EventNotificationBase {
  type: 'v1.payout.in_transit';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Payout>;
  fetchEvent(): Promise<V1PayoutInTransitEvent>;
}

/**
 * Occurs whenever a payout is *expected* to be available in the destination account. If the payout fails, a `payout.failed` notification is also sent, at a later time.
 */
export interface V1PayoutPaidEvent extends EventBase {
  type: 'v1.payout.paid';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Payout>;
}
export interface V1PayoutPaidEventNotification extends EventNotificationBase {
  type: 'v1.payout.paid';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Payout>;
  fetchEvent(): Promise<V1PayoutPaidEvent>;
}

/**
 * Occurs whenever balance transactions paid out in an automatic payout can be queried.
 */
export interface V1PayoutReconciliationCompletedEvent extends EventBase {
  type: 'v1.payout.reconciliation_completed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Payout>;
}
export interface V1PayoutReconciliationCompletedEventNotification
  extends EventNotificationBase {
  type: 'v1.payout.reconciliation_completed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Payout>;
  fetchEvent(): Promise<V1PayoutReconciliationCompletedEvent>;
}

/**
 * Occurs whenever a payout is updated.
 */
export interface V1PayoutUpdatedEvent extends EventBase {
  type: 'v1.payout.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Payout>;
}
export interface V1PayoutUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.payout.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Payout>;
  fetchEvent(): Promise<V1PayoutUpdatedEvent>;
}

/**
 * Occurs whenever a person's address changes.
 */
export interface V1PersonAddressChangedEvent extends EventBase {
  type: 'v1.person.address_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Person>;
}
export interface V1PersonAddressChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.person.address_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Person>;
  fetchEvent(): Promise<V1PersonAddressChangedEvent>;
}

/**
 * Occurs whenever a person associated with an account is created.
 */
export interface V1PersonCreatedEvent extends EventBase {
  type: 'v1.person.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Person>;
}
export interface V1PersonCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.person.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Person>;
  fetchEvent(): Promise<V1PersonCreatedEvent>;
}

/**
 * Occurs whenever a person associated with an account is deleted.
 */
export interface V1PersonDeletedEvent extends EventBase {
  type: 'v1.person.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Person>;
}
export interface V1PersonDeletedEventNotification
  extends EventNotificationBase {
  type: 'v1.person.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Person>;
  fetchEvent(): Promise<V1PersonDeletedEvent>;
}

/**
 * Occurs whenever the ID number for an account's person changes.
 */
export interface V1PersonIdNumberChangedEvent extends EventBase {
  type: 'v1.person.id_number_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Person>;
}
export interface V1PersonIdNumberChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.person.id_number_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Person>;
  fetchEvent(): Promise<V1PersonIdNumberChangedEvent>;
}

/**
 * Occurs whenever a person's relationship to the account changes.
 */
export interface V1PersonRelationshipChangedEvent extends EventBase {
  type: 'v1.person.relationship_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Person>;
}
export interface V1PersonRelationshipChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.person.relationship_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Person>;
  fetchEvent(): Promise<V1PersonRelationshipChangedEvent>;
}

/**
 * Occurs whenever a person's requirements change.
 */
export interface V1PersonRequirementsChangedEvent extends EventBase {
  type: 'v1.person.requirements_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Person>;
}
export interface V1PersonRequirementsChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.person.requirements_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Person>;
  fetchEvent(): Promise<V1PersonRequirementsChangedEvent>;
}

/**
 * Occurs whenever a person associated with an account is updated.
 */
export interface V1PersonUpdatedEvent extends EventBase {
  type: 'v1.person.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Person>;
}
export interface V1PersonUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.person.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Person>;
  fetchEvent(): Promise<V1PersonUpdatedEvent>;
}

/**
 * Occurs whenever a plan is created.
 */
export interface V1PlanCreatedEvent extends EventBase {
  type: 'v1.plan.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Plan>;
}
export interface V1PlanCreatedEventNotification extends EventNotificationBase {
  type: 'v1.plan.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Plan>;
  fetchEvent(): Promise<V1PlanCreatedEvent>;
}

/**
 * Occurs whenever a plan is deleted.
 */
export interface V1PlanDeletedEvent extends EventBase {
  type: 'v1.plan.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Plan>;
}
export interface V1PlanDeletedEventNotification extends EventNotificationBase {
  type: 'v1.plan.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Plan>;
  fetchEvent(): Promise<V1PlanDeletedEvent>;
}

/**
 * Occurs whenever a plan is updated.
 */
export interface V1PlanUpdatedEvent extends EventBase {
  type: 'v1.plan.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Plan>;
}
export interface V1PlanUpdatedEventNotification extends EventNotificationBase {
  type: 'v1.plan.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Plan>;
  fetchEvent(): Promise<V1PlanUpdatedEvent>;
}

/**
 * Occurs whenever a price is activated.
 */
export interface V1PriceActivatedEvent extends EventBase {
  type: 'v1.price.activated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Price>;
}
export interface V1PriceActivatedEventNotification
  extends EventNotificationBase {
  type: 'v1.price.activated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Price>;
  fetchEvent(): Promise<V1PriceActivatedEvent>;
}

/**
 * Occurs whenever a price is created.
 */
export interface V1PriceCreatedEvent extends EventBase {
  type: 'v1.price.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Price>;
}
export interface V1PriceCreatedEventNotification extends EventNotificationBase {
  type: 'v1.price.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Price>;
  fetchEvent(): Promise<V1PriceCreatedEvent>;
}

/**
 * Occurs whenever a price is deactivated.
 */
export interface V1PriceDeactivatedEvent extends EventBase {
  type: 'v1.price.deactivated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Price>;
}
export interface V1PriceDeactivatedEventNotification
  extends EventNotificationBase {
  type: 'v1.price.deactivated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Price>;
  fetchEvent(): Promise<V1PriceDeactivatedEvent>;
}

/**
 * Occurs whenever a price is deleted.
 */
export interface V1PriceDeletedEvent extends EventBase {
  type: 'v1.price.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Price>;
}
export interface V1PriceDeletedEventNotification extends EventNotificationBase {
  type: 'v1.price.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Price>;
  fetchEvent(): Promise<V1PriceDeletedEvent>;
}

/**
 * Occurs whenever a price's lookup key changes.
 */
export interface V1PriceLookupKeyChangedEvent extends EventBase {
  type: 'v1.price.lookup_key_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Price>;
}
export interface V1PriceLookupKeyChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.price.lookup_key_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Price>;
  fetchEvent(): Promise<V1PriceLookupKeyChangedEvent>;
}

/**
 * Occurs whenever a price's tax behavior changes.
 */
export interface V1PriceTaxBehaviorChangedEvent extends EventBase {
  type: 'v1.price.tax_behavior_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Price>;
}
export interface V1PriceTaxBehaviorChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.price.tax_behavior_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Price>;
  fetchEvent(): Promise<V1PriceTaxBehaviorChangedEvent>;
}

/**
 * Occurs whenever a price is updated.
 */
export interface V1PriceUpdatedEvent extends EventBase {
  type: 'v1.price.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Price>;
}
export interface V1PriceUpdatedEventNotification extends EventNotificationBase {
  type: 'v1.price.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Price>;
  fetchEvent(): Promise<V1PriceUpdatedEvent>;
}

/**
 * Occurs whenever a product is activated.
 */
export interface V1ProductActivatedEvent extends EventBase {
  type: 'v1.product.activated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Product>;
}
export interface V1ProductActivatedEventNotification
  extends EventNotificationBase {
  type: 'v1.product.activated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Product>;
  fetchEvent(): Promise<V1ProductActivatedEvent>;
}

/**
 * Occurs whenever a product is created.
 */
export interface V1ProductCreatedEvent extends EventBase {
  type: 'v1.product.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Product>;
}
export interface V1ProductCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.product.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Product>;
  fetchEvent(): Promise<V1ProductCreatedEvent>;
}

/**
 * Occurs whenever a product is deactivated.
 */
export interface V1ProductDeactivatedEvent extends EventBase {
  type: 'v1.product.deactivated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Product>;
}
export interface V1ProductDeactivatedEventNotification
  extends EventNotificationBase {
  type: 'v1.product.deactivated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Product>;
  fetchEvent(): Promise<V1ProductDeactivatedEvent>;
}

/**
 * Occurs whenever a product's default price changes.
 */
export interface V1ProductDefaultPriceChangedEvent extends EventBase {
  type: 'v1.product.default_price_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Product>;
}
export interface V1ProductDefaultPriceChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.product.default_price_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Product>;
  fetchEvent(): Promise<V1ProductDefaultPriceChangedEvent>;
}

/**
 * Occurs whenever a product is deleted.
 */
export interface V1ProductDeletedEvent extends EventBase {
  type: 'v1.product.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Product>;
}
export interface V1ProductDeletedEventNotification
  extends EventNotificationBase {
  type: 'v1.product.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Product>;
  fetchEvent(): Promise<V1ProductDeletedEvent>;
}

/**
 * Occurs whenever a product's tax code changes.
 */
export interface V1ProductTaxCodeChangedEvent extends EventBase {
  type: 'v1.product.tax_code_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Product>;
}
export interface V1ProductTaxCodeChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.product.tax_code_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Product>;
  fetchEvent(): Promise<V1ProductTaxCodeChangedEvent>;
}

/**
 * Occurs whenever a product is updated.
 */
export interface V1ProductUpdatedEvent extends EventBase {
  type: 'v1.product.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Product>;
}
export interface V1ProductUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.product.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Product>;
  fetchEvent(): Promise<V1ProductUpdatedEvent>;
}

/**
 * Occurs whenever a promotion code is created.
 */
export interface V1PromotionCodeCreatedEvent extends EventBase {
  type: 'v1.promotion_code.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PromotionCode>;
}
export interface V1PromotionCodeCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.promotion_code.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PromotionCode>;
  fetchEvent(): Promise<V1PromotionCodeCreatedEvent>;
}

/**
 * Occurs whenever a promotion code is fully redeemed.
 */
export interface V1PromotionCodeFullyRedeemedEvent extends EventBase {
  type: 'v1.promotion_code.fully_redeemed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PromotionCode>;
}
export interface V1PromotionCodeFullyRedeemedEventNotification
  extends EventNotificationBase {
  type: 'v1.promotion_code.fully_redeemed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PromotionCode>;
  fetchEvent(): Promise<V1PromotionCodeFullyRedeemedEvent>;
}

/**
 * Occurs whenever a promotion code is updated.
 */
export interface V1PromotionCodeUpdatedEvent extends EventBase {
  type: 'v1.promotion_code.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PromotionCode>;
}
export interface V1PromotionCodeUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.promotion_code.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1PromotionCode>;
  fetchEvent(): Promise<V1PromotionCodeUpdatedEvent>;
}

/**
 * Occurs whenever a quote is accepted.
 */
export interface V1QuoteAcceptedEvent extends EventBase {
  type: 'v1.quote.accepted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Quote>;
}
export interface V1QuoteAcceptedEventNotification
  extends EventNotificationBase {
  type: 'v1.quote.accepted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Quote>;
  fetchEvent(): Promise<V1QuoteAcceptedEvent>;
}

/**
 * Occurs whenever a quote is canceled.
 */
export interface V1QuoteCanceledEvent extends EventBase {
  type: 'v1.quote.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Quote>;
}
export interface V1QuoteCanceledEventNotification
  extends EventNotificationBase {
  type: 'v1.quote.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Quote>;
  fetchEvent(): Promise<V1QuoteCanceledEvent>;
}

/**
 * Occurs whenever a quote is created.
 */
export interface V1QuoteCreatedEvent extends EventBase {
  type: 'v1.quote.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Quote>;
}
export interface V1QuoteCreatedEventNotification extends EventNotificationBase {
  type: 'v1.quote.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Quote>;
  fetchEvent(): Promise<V1QuoteCreatedEvent>;
}

/**
 * Occurs whenever a quote is finalized.
 */
export interface V1QuoteFinalizedEvent extends EventBase {
  type: 'v1.quote.finalized';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Quote>;
}
export interface V1QuoteFinalizedEventNotification
  extends EventNotificationBase {
  type: 'v1.quote.finalized';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Quote>;
  fetchEvent(): Promise<V1QuoteFinalizedEvent>;
}

/**
 * Occurs whenever an early fraud warning's actionable flag changes.
 */
export interface V1RadarEarlyFraudWarningActionableChangedEvent
  extends EventBase {
  type: 'v1.radar.early_fraud_warning.actionable_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Radar.EarlyFraudWarning>;
}
export interface V1RadarEarlyFraudWarningActionableChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.radar.early_fraud_warning.actionable_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Radar.EarlyFraudWarning>;
  fetchEvent(): Promise<V1RadarEarlyFraudWarningActionableChangedEvent>;
}

/**
 * Occurs whenever an early fraud warning is created.
 */
export interface V1RadarEarlyFraudWarningCreatedEvent extends EventBase {
  type: 'v1.radar.early_fraud_warning.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Radar.EarlyFraudWarning>;
}
export interface V1RadarEarlyFraudWarningCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.radar.early_fraud_warning.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Radar.EarlyFraudWarning>;
  fetchEvent(): Promise<V1RadarEarlyFraudWarningCreatedEvent>;
}

/**
 * Occurs whenever an early fraud warning is updated.
 */
export interface V1RadarEarlyFraudWarningUpdatedEvent extends EventBase {
  type: 'v1.radar.early_fraud_warning.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Radar.EarlyFraudWarning>;
}
export interface V1RadarEarlyFraudWarningUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.radar.early_fraud_warning.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Radar.EarlyFraudWarning>;
  fetchEvent(): Promise<V1RadarEarlyFraudWarningUpdatedEvent>;
}

/**
 * Occurs whenever a refund is canceled.
 */
export interface V1RefundCanceledEvent extends EventBase {
  type: 'v1.refund.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Refund>;
}
export interface V1RefundCanceledEventNotification
  extends EventNotificationBase {
  type: 'v1.refund.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Refund>;
  fetchEvent(): Promise<V1RefundCanceledEvent>;
}

/**
 * Occurs whenever a refund is created.
 */
export interface V1RefundCreatedEvent extends EventBase {
  type: 'v1.refund.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Refund>;
}
export interface V1RefundCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.refund.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Refund>;
  fetchEvent(): Promise<V1RefundCreatedEvent>;
}

/**
 * Occurs whenever a refund has failed.
 */
export interface V1RefundFailedEvent extends EventBase {
  type: 'v1.refund.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Refund>;
}
export interface V1RefundFailedEventNotification extends EventNotificationBase {
  type: 'v1.refund.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Refund>;
  fetchEvent(): Promise<V1RefundFailedEvent>;
}

/**
 * Occurs whenever a refund enters the pending state.
 */
export interface V1RefundPendingEvent extends EventBase {
  type: 'v1.refund.pending';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Refund>;
}
export interface V1RefundPendingEventNotification
  extends EventNotificationBase {
  type: 'v1.refund.pending';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Refund>;
  fetchEvent(): Promise<V1RefundPendingEvent>;
}

/**
 * Occurs whenever a refund requires additional action to complete.
 */
export interface V1RefundRequiresActionEvent extends EventBase {
  type: 'v1.refund.requires_action';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Refund>;
}
export interface V1RefundRequiresActionEventNotification
  extends EventNotificationBase {
  type: 'v1.refund.requires_action';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Refund>;
  fetchEvent(): Promise<V1RefundRequiresActionEvent>;
}

/**
 * Occurs whenever a refund succeeds.
 */
export interface V1RefundSucceededEvent extends EventBase {
  type: 'v1.refund.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Refund>;
}
export interface V1RefundSucceededEventNotification
  extends EventNotificationBase {
  type: 'v1.refund.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Refund>;
  fetchEvent(): Promise<V1RefundSucceededEvent>;
}

/**
 * Occurs whenever a refund is updated.
 */
export interface V1RefundUpdatedEvent extends EventBase {
  type: 'v1.refund.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Refund>;
}
export interface V1RefundUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.refund.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Refund>;
  fetchEvent(): Promise<V1RefundUpdatedEvent>;
}

/**
 * Occurs whenever new data becomes available for a report type.
 */
export interface V1ReportingReportTypeDataAvailableEvent extends EventBase {
  type: 'v1.reporting.report_type.data_available';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Reporting.ReportType>;
}
export interface V1ReportingReportTypeDataAvailableEventNotification
  extends EventNotificationBase {
  type: 'v1.reporting.report_type.data_available';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Reporting.ReportType>;
  fetchEvent(): Promise<V1ReportingReportTypeDataAvailableEvent>;
}

/**
 * Occurs when the release schedule for a reserve hold changes.
 */
export interface V1ReserveHoldReleaseScheduleChangedEvent extends EventBase {
  type: 'v1.reserve.hold.release_schedule_changed';
}
export interface V1ReserveHoldReleaseScheduleChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.reserve.hold.release_schedule_changed';
  fetchEvent(): Promise<V1ReserveHoldReleaseScheduleChangedEvent>;
}

/**
 * Occurs when the reserve percentage per charge on a reserve plan changes.
 */
export interface V1ReservePlanPercentChangedEvent extends EventBase {
  type: 'v1.reserve.plan.percent_changed';
}
export interface V1ReservePlanPercentChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.reserve.plan.percent_changed';
  fetchEvent(): Promise<V1ReservePlanPercentChangedEvent>;
}

/**
 * Occurs whenever a review is approved.
 */
export interface V1ReviewApprovedEvent extends EventBase {
  type: 'v1.review.approved';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Review>;
}
export interface V1ReviewApprovedEventNotification
  extends EventNotificationBase {
  type: 'v1.review.approved';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Review>;
  fetchEvent(): Promise<V1ReviewApprovedEvent>;
}

/**
 * Occurs whenever a review is closed. The review's `reason` field indicates why: `approved`, `disputed`, `refunded`, `refunded_as_fraud`, or `canceled`.
 */
export interface V1ReviewClosedEvent extends EventBase {
  type: 'v1.review.closed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Review>;
}
export interface V1ReviewClosedEventNotification extends EventNotificationBase {
  type: 'v1.review.closed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Review>;
  fetchEvent(): Promise<V1ReviewClosedEvent>;
}

/**
 * Occurs whenever a review is opened.
 */
export interface V1ReviewOpenedEvent extends EventBase {
  type: 'v1.review.opened';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Review>;
}
export interface V1ReviewOpenedEventNotification extends EventNotificationBase {
  type: 'v1.review.opened';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Review>;
  fetchEvent(): Promise<V1ReviewOpenedEvent>;
}

/**
 * Occurs when a SetupIntent is canceled.
 */
export interface V1SetupIntentCanceledEvent extends EventBase {
  type: 'v1.setup_intent.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SetupIntent>;
}
export interface V1SetupIntentCanceledEventNotification
  extends EventNotificationBase {
  type: 'v1.setup_intent.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SetupIntent>;
  fetchEvent(): Promise<V1SetupIntentCanceledEvent>;
}

/**
 * Occurs when a new SetupIntent is created.
 */
export interface V1SetupIntentCreatedEvent extends EventBase {
  type: 'v1.setup_intent.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SetupIntent>;
}
export interface V1SetupIntentCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.setup_intent.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SetupIntent>;
  fetchEvent(): Promise<V1SetupIntentCreatedEvent>;
}

/**
 * Occurs whenever a setup intent enters the processing state.
 */
export interface V1SetupIntentProcessingEvent extends EventBase {
  type: 'v1.setup_intent.processing';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SetupIntent>;
}
export interface V1SetupIntentProcessingEventNotification
  extends EventNotificationBase {
  type: 'v1.setup_intent.processing';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SetupIntent>;
  fetchEvent(): Promise<V1SetupIntentProcessingEvent>;
}

/**
 * Occurs when a SetupIntent is in requires_action state.
 */
export interface V1SetupIntentRequiresActionEvent extends EventBase {
  type: 'v1.setup_intent.requires_action';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SetupIntent>;
}
export interface V1SetupIntentRequiresActionEventNotification
  extends EventNotificationBase {
  type: 'v1.setup_intent.requires_action';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SetupIntent>;
  fetchEvent(): Promise<V1SetupIntentRequiresActionEvent>;
}

/**
 * Occurs whenever a SetupIntent has a payment method attached and awaits confirmation.
 */
export interface V1SetupIntentRequiresConfirmationEvent extends EventBase {
  type: 'v1.setup_intent.requires_confirmation';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SetupIntent>;
}
export interface V1SetupIntentRequiresConfirmationEventNotification
  extends EventNotificationBase {
  type: 'v1.setup_intent.requires_confirmation';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SetupIntent>;
  fetchEvent(): Promise<V1SetupIntentRequiresConfirmationEvent>;
}

/**
 * Occurs whenever a SetupIntent needs a payment method to proceed.
 */
export interface V1SetupIntentRequiresPaymentMethodEvent extends EventBase {
  type: 'v1.setup_intent.requires_payment_method';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SetupIntent>;
}
export interface V1SetupIntentRequiresPaymentMethodEventNotification
  extends EventNotificationBase {
  type: 'v1.setup_intent.requires_payment_method';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SetupIntent>;
  fetchEvent(): Promise<V1SetupIntentRequiresPaymentMethodEvent>;
}

/**
 * Occurs when a SetupIntent has failed the attempt to setup a payment method.
 */
export interface V1SetupIntentSetupFailedEvent extends EventBase {
  type: 'v1.setup_intent.setup_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SetupIntent>;
}
export interface V1SetupIntentSetupFailedEventNotification
  extends EventNotificationBase {
  type: 'v1.setup_intent.setup_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SetupIntent>;
  fetchEvent(): Promise<V1SetupIntentSetupFailedEvent>;
}

/**
 * Occurs when a SetupIntent has successfully setup a payment method.
 */
export interface V1SetupIntentSucceededEvent extends EventBase {
  type: 'v1.setup_intent.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SetupIntent>;
}
export interface V1SetupIntentSucceededEventNotification
  extends EventNotificationBase {
  type: 'v1.setup_intent.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SetupIntent>;
  fetchEvent(): Promise<V1SetupIntentSucceededEvent>;
}

/**
 * Occurs whenever a Sigma scheduled query run finishes.
 */
export interface V1SigmaScheduledQueryRunCreatedEvent extends EventBase {
  type: 'v1.sigma.scheduled_query_run.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Sigma.ScheduledQueryRun>;
}
export interface V1SigmaScheduledQueryRunCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.sigma.scheduled_query_run.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Sigma.ScheduledQueryRun>;
  fetchEvent(): Promise<V1SigmaScheduledQueryRunCreatedEvent>;
}

/**
 * Occurs whenever a source is canceled.
 */
export interface V1SourceCanceledEvent extends EventBase {
  type: 'v1.source.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Source>;
}
export interface V1SourceCanceledEventNotification
  extends EventNotificationBase {
  type: 'v1.source.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Source>;
  fetchEvent(): Promise<V1SourceCanceledEvent>;
}

/**
 * Occurs whenever a source transitions to chargeable.
 */
export interface V1SourceChargeableEvent extends EventBase {
  type: 'v1.source.chargeable';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Source>;
}
export interface V1SourceChargeableEventNotification
  extends EventNotificationBase {
  type: 'v1.source.chargeable';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Source>;
  fetchEvent(): Promise<V1SourceChargeableEvent>;
}

/**
 * Occurs whenever a single-use source is consumed.
 */
export interface V1SourceConsumedEvent extends EventBase {
  type: 'v1.source.consumed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Source>;
}
export interface V1SourceConsumedEventNotification
  extends EventNotificationBase {
  type: 'v1.source.consumed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Source>;
  fetchEvent(): Promise<V1SourceConsumedEvent>;
}

/**
 * Occurs whenever a source fails.
 */
export interface V1SourceFailedEvent extends EventBase {
  type: 'v1.source.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Source>;
}
export interface V1SourceFailedEventNotification extends EventNotificationBase {
  type: 'v1.source.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Source>;
  fetchEvent(): Promise<V1SourceFailedEvent>;
}

/**
 * Occurs whenever a source mandate notification is created in pending state.
 */
export interface V1SourceMandateNotificationPendingEvent extends EventBase {
  type: 'v1.source.mandate_notification.pending';
}
export interface V1SourceMandateNotificationPendingEventNotification
  extends EventNotificationBase {
  type: 'v1.source.mandate_notification.pending';
  fetchEvent(): Promise<V1SourceMandateNotificationPendingEvent>;
}

/**
 * Occurs whenever a mandate notification is successfully submitted.
 */
export interface V1SourceMandateNotificationSubmittedEvent extends EventBase {
  type: 'v1.source.mandate_notification.submitted';
}
export interface V1SourceMandateNotificationSubmittedEventNotification
  extends EventNotificationBase {
  type: 'v1.source.mandate_notification.submitted';
  fetchEvent(): Promise<V1SourceMandateNotificationSubmittedEvent>;
}

/**
 * Occurs whenever a source's mandate is revoked by the payer.
 */
export interface V1SourceMandateRevokedEvent extends EventBase {
  type: 'v1.source.mandate_revoked';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Source>;
}
export interface V1SourceMandateRevokedEventNotification
  extends EventNotificationBase {
  type: 'v1.source.mandate_revoked';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Source>;
  fetchEvent(): Promise<V1SourceMandateRevokedEvent>;
}

/**
 * Occurs whenever a source is created in pending state.
 */
export interface V1SourcePendingEvent extends EventBase {
  type: 'v1.source.pending';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Source>;
}
export interface V1SourcePendingEventNotification
  extends EventNotificationBase {
  type: 'v1.source.pending';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Source>;
  fetchEvent(): Promise<V1SourcePendingEvent>;
}

/**
 * Occurs whenever the refund attributes are required on a receiver source to process a refund or a mispayment.
 */
export interface V1SourceRefundAttributesRequiredEvent extends EventBase {
  type: 'v1.source.refund_attributes_required';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Source>;
}
export interface V1SourceRefundAttributesRequiredEventNotification
  extends EventNotificationBase {
  type: 'v1.source.refund_attributes_required';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Source>;
  fetchEvent(): Promise<V1SourceRefundAttributesRequiredEvent>;
}

/**
 * Occurs whenever a source transaction fails.
 */
export interface V1SourceTransactionFailedEvent extends EventBase {
  type: 'v1.source.transaction.failed';
}
export interface V1SourceTransactionFailedEventNotification
  extends EventNotificationBase {
  type: 'v1.source.transaction.failed';
  fetchEvent(): Promise<V1SourceTransactionFailedEvent>;
}

/**
 * Occurs whenever a source transaction is received in pending state.
 */
export interface V1SourceTransactionPendingEvent extends EventBase {
  type: 'v1.source.transaction.pending';
}
export interface V1SourceTransactionPendingEventNotification
  extends EventNotificationBase {
  type: 'v1.source.transaction.pending';
  fetchEvent(): Promise<V1SourceTransactionPendingEvent>;
}

/**
 * Occurs whenever a source transaction is confirmed.
 */
export interface V1SourceTransactionSucceededEvent extends EventBase {
  type: 'v1.source.transaction.succeeded';
}
export interface V1SourceTransactionSucceededEventNotification
  extends EventNotificationBase {
  type: 'v1.source.transaction.succeeded';
  fetchEvent(): Promise<V1SourceTransactionSucceededEvent>;
}

/**
 * Occurs whenever a subscription schedule is canceled due to the underlying subscription being canceled because of delinquency.
 */
export interface V1SubscriptionScheduleAbortedEvent extends EventBase {
  type: 'v1.subscription_schedule.aborted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SubscriptionSchedule>;
}
export interface V1SubscriptionScheduleAbortedEventNotification
  extends EventNotificationBase {
  type: 'v1.subscription_schedule.aborted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SubscriptionSchedule>;
  fetchEvent(): Promise<V1SubscriptionScheduleAbortedEvent>;
}

/**
 * Occurs whenever a subscription schedule is canceled.
 */
export interface V1SubscriptionScheduleCanceledEvent extends EventBase {
  type: 'v1.subscription_schedule.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SubscriptionSchedule>;
}
export interface V1SubscriptionScheduleCanceledEventNotification
  extends EventNotificationBase {
  type: 'v1.subscription_schedule.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SubscriptionSchedule>;
  fetchEvent(): Promise<V1SubscriptionScheduleCanceledEvent>;
}

/**
 * Occurs whenever a new subscription schedule is completed.
 */
export interface V1SubscriptionScheduleCompletedEvent extends EventBase {
  type: 'v1.subscription_schedule.completed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SubscriptionSchedule>;
}
export interface V1SubscriptionScheduleCompletedEventNotification
  extends EventNotificationBase {
  type: 'v1.subscription_schedule.completed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SubscriptionSchedule>;
  fetchEvent(): Promise<V1SubscriptionScheduleCompletedEvent>;
}

/**
 * Occurs whenever a new subscription schedule is created.
 */
export interface V1SubscriptionScheduleCreatedEvent extends EventBase {
  type: 'v1.subscription_schedule.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SubscriptionSchedule>;
}
export interface V1SubscriptionScheduleCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.subscription_schedule.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SubscriptionSchedule>;
  fetchEvent(): Promise<V1SubscriptionScheduleCreatedEvent>;
}

/**
 * Occurs 7 days before a subscription schedule will expire.
 */
export interface V1SubscriptionScheduleExpiringEvent extends EventBase {
  type: 'v1.subscription_schedule.expiring';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SubscriptionSchedule>;
}
export interface V1SubscriptionScheduleExpiringEventNotification
  extends EventNotificationBase {
  type: 'v1.subscription_schedule.expiring';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SubscriptionSchedule>;
  fetchEvent(): Promise<V1SubscriptionScheduleExpiringEvent>;
}

/**
 * Occurs whenever a phase is added to a subscription schedule.
 */
export interface V1SubscriptionSchedulePhaseAddedEvent extends EventBase {
  type: 'v1.subscription_schedule.phase_added';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SubscriptionSchedule>;
}
export interface V1SubscriptionSchedulePhaseAddedEventNotification
  extends EventNotificationBase {
  type: 'v1.subscription_schedule.phase_added';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SubscriptionSchedule>;
  fetchEvent(): Promise<V1SubscriptionSchedulePhaseAddedEvent>;
}

/**
 * Occurs whenever a subscription schedule phase's default tax rates change.
 */
export interface V1SubscriptionSchedulePhaseDefaultTaxRatesChangedEvent
  extends EventBase {
  type: 'v1.subscription_schedule.phase_default_tax_rates_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SubscriptionSchedule>;
}
export interface V1SubscriptionSchedulePhaseDefaultTaxRatesChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.subscription_schedule.phase_default_tax_rates_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SubscriptionSchedule>;
  fetchEvent(): Promise<V1SubscriptionSchedulePhaseDefaultTaxRatesChangedEvent>;
}

/**
 * Occurs whenever a subscription schedule phase's end date changes.
 */
export interface V1SubscriptionSchedulePhaseEndDateChangedEvent
  extends EventBase {
  type: 'v1.subscription_schedule.phase_end_date_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SubscriptionSchedule>;
}
export interface V1SubscriptionSchedulePhaseEndDateChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.subscription_schedule.phase_end_date_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SubscriptionSchedule>;
  fetchEvent(): Promise<V1SubscriptionSchedulePhaseEndDateChangedEvent>;
}

/**
 * Occurs whenever a phase is removed from a subscription schedule.
 */
export interface V1SubscriptionSchedulePhaseRemovedEvent extends EventBase {
  type: 'v1.subscription_schedule.phase_removed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SubscriptionSchedule>;
}
export interface V1SubscriptionSchedulePhaseRemovedEventNotification
  extends EventNotificationBase {
  type: 'v1.subscription_schedule.phase_removed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SubscriptionSchedule>;
  fetchEvent(): Promise<V1SubscriptionSchedulePhaseRemovedEvent>;
}

/**
 * Occurs when a subscription schedule enters a different current phase.
 */
export interface V1SubscriptionSchedulePhaseStartedEvent extends EventBase {
  type: 'v1.subscription_schedule.phase_started';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SubscriptionSchedule>;
}
export interface V1SubscriptionSchedulePhaseStartedEventNotification
  extends EventNotificationBase {
  type: 'v1.subscription_schedule.phase_started';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SubscriptionSchedule>;
  fetchEvent(): Promise<V1SubscriptionSchedulePhaseStartedEvent>;
}

/**
 * Occurs whenever a subscription schedule phase's trial end changes.
 */
export interface V1SubscriptionSchedulePhaseTrialEndChangedEvent
  extends EventBase {
  type: 'v1.subscription_schedule.phase_trial_end_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SubscriptionSchedule>;
}
export interface V1SubscriptionSchedulePhaseTrialEndChangedEventNotification
  extends EventNotificationBase {
  type: 'v1.subscription_schedule.phase_trial_end_changed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SubscriptionSchedule>;
  fetchEvent(): Promise<V1SubscriptionSchedulePhaseTrialEndChangedEvent>;
}

/**
 * Occurs whenever a new subscription schedule is released.
 */
export interface V1SubscriptionScheduleReleasedEvent extends EventBase {
  type: 'v1.subscription_schedule.released';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SubscriptionSchedule>;
}
export interface V1SubscriptionScheduleReleasedEventNotification
  extends EventNotificationBase {
  type: 'v1.subscription_schedule.released';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SubscriptionSchedule>;
  fetchEvent(): Promise<V1SubscriptionScheduleReleasedEvent>;
}

/**
 * Occurs whenever a subscription schedule is updated.
 */
export interface V1SubscriptionScheduleUpdatedEvent extends EventBase {
  type: 'v1.subscription_schedule.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SubscriptionSchedule>;
}
export interface V1SubscriptionScheduleUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.subscription_schedule.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1SubscriptionSchedule>;
  fetchEvent(): Promise<V1SubscriptionScheduleUpdatedEvent>;
}

/**
 * Occurs whenever tax settings become active.
 */
export interface V1TaxSettingsActiveEvent extends EventBase {
  type: 'v1.tax.settings.active';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedSingletonObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Tax.Settings>;
}
export interface V1TaxSettingsActiveEventNotification
  extends EventNotificationBase {
  type: 'v1.tax.settings.active';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedSingletonObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Tax.Settings>;
  fetchEvent(): Promise<V1TaxSettingsActiveEvent>;
}

/**
 * Occurs whenever tax settings become pending.
 */
export interface V1TaxSettingsPendingEvent extends EventBase {
  type: 'v1.tax.settings.pending';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedSingletonObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Tax.Settings>;
}
export interface V1TaxSettingsPendingEventNotification
  extends EventNotificationBase {
  type: 'v1.tax.settings.pending';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedSingletonObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Tax.Settings>;
  fetchEvent(): Promise<V1TaxSettingsPendingEvent>;
}

/**
 * Occurs whenever tax settings is updated.
 */
export interface V1TaxSettingsUpdatedEvent extends EventBase {
  type: 'v1.tax.settings.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedSingletonObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Tax.Settings>;
}
export interface V1TaxSettingsUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.tax.settings.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedSingletonObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Tax.Settings>;
  fetchEvent(): Promise<V1TaxSettingsUpdatedEvent>;
}

/**
 * Occurs whenever a tax rate is activated.
 */
export interface V1TaxRateActivatedEvent extends EventBase {
  type: 'v1.tax_rate.activated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TaxRate>;
}
export interface V1TaxRateActivatedEventNotification
  extends EventNotificationBase {
  type: 'v1.tax_rate.activated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TaxRate>;
  fetchEvent(): Promise<V1TaxRateActivatedEvent>;
}

/**
 * Occurs whenever a new tax rate is created.
 */
export interface V1TaxRateCreatedEvent extends EventBase {
  type: 'v1.tax_rate.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TaxRate>;
}
export interface V1TaxRateCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.tax_rate.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TaxRate>;
  fetchEvent(): Promise<V1TaxRateCreatedEvent>;
}

/**
 * Occurs whenever a tax rate is deactivated.
 */
export interface V1TaxRateDeactivatedEvent extends EventBase {
  type: 'v1.tax_rate.deactivated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TaxRate>;
}
export interface V1TaxRateDeactivatedEventNotification
  extends EventNotificationBase {
  type: 'v1.tax_rate.deactivated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TaxRate>;
  fetchEvent(): Promise<V1TaxRateDeactivatedEvent>;
}

/**
 * Occurs whenever a tax rate is updated.
 */
export interface V1TaxRateUpdatedEvent extends EventBase {
  type: 'v1.tax_rate.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TaxRate>;
}
export interface V1TaxRateUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.tax_rate.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TaxRate>;
  fetchEvent(): Promise<V1TaxRateUpdatedEvent>;
}

/**
 * Occurs whenever an action sent to a Terminal reader failed.
 */
export interface V1TerminalReaderActionFailedEvent extends EventBase {
  type: 'v1.terminal.reader.action_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Terminal.Reader>;
}
export interface V1TerminalReaderActionFailedEventNotification
  extends EventNotificationBase {
  type: 'v1.terminal.reader.action_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Terminal.Reader>;
  fetchEvent(): Promise<V1TerminalReaderActionFailedEvent>;
}

/**
 * Occurs whenever an action sent to a Terminal reader was successful.
 */
export interface V1TerminalReaderActionSucceededEvent extends EventBase {
  type: 'v1.terminal.reader.action_succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Terminal.Reader>;
}
export interface V1TerminalReaderActionSucceededEventNotification
  extends EventNotificationBase {
  type: 'v1.terminal.reader.action_succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Terminal.Reader>;
  fetchEvent(): Promise<V1TerminalReaderActionSucceededEvent>;
}

/**
 * Occurs whenever an action sent to a Terminal reader is updated.
 */
export interface V1TerminalReaderActionUpdatedEvent extends EventBase {
  type: 'v1.terminal.reader.action_updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Terminal.Reader>;
}
export interface V1TerminalReaderActionUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.terminal.reader.action_updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Terminal.Reader>;
  fetchEvent(): Promise<V1TerminalReaderActionUpdatedEvent>;
}

/**
 * Occurs whenever a test clock starts advancing.
 */
export interface V1TestHelpersTestClockAdvancingEvent extends EventBase {
  type: 'v1.test_helpers.test_clock.advancing';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TestHelpers.TestClock>;
}
export interface V1TestHelpersTestClockAdvancingEventNotification
  extends EventNotificationBase {
  type: 'v1.test_helpers.test_clock.advancing';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TestHelpers.TestClock>;
  fetchEvent(): Promise<V1TestHelpersTestClockAdvancingEvent>;
}

/**
 * Occurs whenever a test clock is created.
 */
export interface V1TestHelpersTestClockCreatedEvent extends EventBase {
  type: 'v1.test_helpers.test_clock.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TestHelpers.TestClock>;
}
export interface V1TestHelpersTestClockCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.test_helpers.test_clock.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TestHelpers.TestClock>;
  fetchEvent(): Promise<V1TestHelpersTestClockCreatedEvent>;
}

/**
 * Occurs whenever a test clock is deleted.
 */
export interface V1TestHelpersTestClockDeletedEvent extends EventBase {
  type: 'v1.test_helpers.test_clock.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TestHelpers.TestClock>;
}
export interface V1TestHelpersTestClockDeletedEventNotification
  extends EventNotificationBase {
  type: 'v1.test_helpers.test_clock.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TestHelpers.TestClock>;
  fetchEvent(): Promise<V1TestHelpersTestClockDeletedEvent>;
}

/**
 * Occurs whenever a test clock fails to advance its frozen time.
 */
export interface V1TestHelpersTestClockInternalFailureEvent extends EventBase {
  type: 'v1.test_helpers.test_clock.internal_failure';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TestHelpers.TestClock>;
}
export interface V1TestHelpersTestClockInternalFailureEventNotification
  extends EventNotificationBase {
  type: 'v1.test_helpers.test_clock.internal_failure';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TestHelpers.TestClock>;
  fetchEvent(): Promise<V1TestHelpersTestClockInternalFailureEvent>;
}

/**
 * Occurs whenever a test clock transitions to a ready status.
 */
export interface V1TestHelpersTestClockReadyEvent extends EventBase {
  type: 'v1.test_helpers.test_clock.ready';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TestHelpers.TestClock>;
}
export interface V1TestHelpersTestClockReadyEventNotification
  extends EventNotificationBase {
  type: 'v1.test_helpers.test_clock.ready';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1TestHelpers.TestClock>;
  fetchEvent(): Promise<V1TestHelpersTestClockReadyEvent>;
}

/**
 * Occurs whenever a top-up is canceled.
 */
export interface V1TopupCanceledEvent extends EventBase {
  type: 'v1.topup.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Topup>;
}
export interface V1TopupCanceledEventNotification
  extends EventNotificationBase {
  type: 'v1.topup.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Topup>;
  fetchEvent(): Promise<V1TopupCanceledEvent>;
}

/**
 * Occurs whenever a top-up is created.
 */
export interface V1TopupCreatedEvent extends EventBase {
  type: 'v1.topup.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Topup>;
}
export interface V1TopupCreatedEventNotification extends EventNotificationBase {
  type: 'v1.topup.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Topup>;
  fetchEvent(): Promise<V1TopupCreatedEvent>;
}

/**
 * Occurs whenever a top-up fails.
 */
export interface V1TopupFailedEvent extends EventBase {
  type: 'v1.topup.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Topup>;
}
export interface V1TopupFailedEventNotification extends EventNotificationBase {
  type: 'v1.topup.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Topup>;
  fetchEvent(): Promise<V1TopupFailedEvent>;
}

/**
 * Occurs whenever a top-up is reversed.
 */
export interface V1TopupReversedEvent extends EventBase {
  type: 'v1.topup.reversed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Topup>;
}
export interface V1TopupReversedEventNotification
  extends EventNotificationBase {
  type: 'v1.topup.reversed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Topup>;
  fetchEvent(): Promise<V1TopupReversedEvent>;
}

/**
 * Occurs whenever a top-up succeeds.
 */
export interface V1TopupSucceededEvent extends EventBase {
  type: 'v1.topup.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Topup>;
}
export interface V1TopupSucceededEventNotification
  extends EventNotificationBase {
  type: 'v1.topup.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Topup>;
  fetchEvent(): Promise<V1TopupSucceededEvent>;
}

/**
 * Occurs whenever a transfer is created.
 */
export interface V1TransferCreatedEvent extends EventBase {
  type: 'v1.transfer.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Transfer>;
}
export interface V1TransferCreatedEventNotification
  extends EventNotificationBase {
  type: 'v1.transfer.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Transfer>;
  fetchEvent(): Promise<V1TransferCreatedEvent>;
}

/**
 * Occurs whenever a transfer is reversed, including partial reversals.
 */
export interface V1TransferReversedEvent extends EventBase {
  type: 'v1.transfer.reversed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Transfer>;
}
export interface V1TransferReversedEventNotification
  extends EventNotificationBase {
  type: 'v1.transfer.reversed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Transfer>;
  fetchEvent(): Promise<V1TransferReversedEvent>;
}

/**
 * Occurs whenever a transfer's description or metadata is updated.
 */
export interface V1TransferUpdatedEvent extends EventBase {
  type: 'v1.transfer.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Transfer>;
}
export interface V1TransferUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v1.transfer.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Transfer>;
  fetchEvent(): Promise<V1TransferUpdatedEvent>;
}

/**
 * Occurs whenever a received_debit transitions to failed state.
 */
export interface V1TreasuryReceivedDebitFailedEvent extends EventBase {
  type: 'v1.treasury.received_debit.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Treasury.ReceivedDebit>;
}
export interface V1TreasuryReceivedDebitFailedEventNotification
  extends EventNotificationBase {
  type: 'v1.treasury.received_debit.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Treasury.ReceivedDebit>;
  fetchEvent(): Promise<V1TreasuryReceivedDebitFailedEvent>;
}

/**
 * Occurs whenever a received_debit transitions to succeeded state.
 */
export interface V1TreasuryReceivedDebitSucceededEvent extends EventBase {
  type: 'v1.treasury.received_debit.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Treasury.ReceivedDebit>;
}
export interface V1TreasuryReceivedDebitSucceededEventNotification
  extends EventNotificationBase {
  type: 'v1.treasury.received_debit.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<V1Treasury.ReceivedDebit>;
  fetchEvent(): Promise<V1TreasuryReceivedDebitSucceededEvent>;
}

/**
 * Occurs when a Contract transitions from Draft to Active.
 */
export interface V2BillingContractActivatedEvent extends EventBase {
  type: 'v2.billing.contract.activated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.Contract>;
}
export interface V2BillingContractActivatedEventNotification
  extends EventNotificationBase {
  type: 'v2.billing.contract.activated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.Contract>;
  fetchEvent(): Promise<V2BillingContractActivatedEvent>;
}

/**
 * Occurs when a Contract transitions to canceled.
 */
export interface V2BillingContractCanceledEvent extends EventBase {
  type: 'v2.billing.contract.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.Contract>;
}
export interface V2BillingContractCanceledEventNotification
  extends EventNotificationBase {
  type: 'v2.billing.contract.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.Contract>;
  fetchEvent(): Promise<V2BillingContractCanceledEvent>;
}

/**
 * Occurs when cancellation of a Contract is scheduled or rescheduled for a future timestamp.
 * Not emitted for immediate cancellation, failed scheduling, or `draft` Contracts.
 */
export interface V2BillingContractCancellationScheduledEvent extends EventBase {
  type: 'v2.billing.contract.cancellation_scheduled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.Contract>;
}
export interface V2BillingContractCancellationScheduledEventNotification
  extends EventNotificationBase {
  type: 'v2.billing.contract.cancellation_scheduled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.Contract>;
  fetchEvent(): Promise<V2BillingContractCancellationScheduledEvent>;
}

/**
 * Occurs when an existing scheduled cancellation is removed from a Contract.
 * Not emitted for `draft` Contracts or when no cancellation was scheduled.
 */
export interface V2BillingContractCancellationUnscheduledEvent
  extends EventBase {
  type: 'v2.billing.contract.cancellation_unscheduled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.Contract>;
}
export interface V2BillingContractCancellationUnscheduledEventNotification
  extends EventNotificationBase {
  type: 'v2.billing.contract.cancellation_unscheduled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.Contract>;
  fetchEvent(): Promise<V2BillingContractCancellationUnscheduledEvent>;
}

/**
 * Occurs when a Contract's collection status transitions to blocked.
 */
export interface V2BillingContractCollectionBlockedEvent extends EventBase {
  type: 'v2.billing.contract.collection_blocked';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.Contract>;
}
export interface V2BillingContractCollectionBlockedEventNotification
  extends EventNotificationBase {
  type: 'v2.billing.contract.collection_blocked';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.Contract>;
  fetchEvent(): Promise<V2BillingContractCollectionBlockedEvent>;
}

/**
 * Occurs when a Contract's collection status transitions to current.
 */
export interface V2BillingContractCollectionCurrentEvent extends EventBase {
  type: 'v2.billing.contract.collection_current';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.Contract>;
}
export interface V2BillingContractCollectionCurrentEventNotification
  extends EventNotificationBase {
  type: 'v2.billing.contract.collection_current';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.Contract>;
  fetchEvent(): Promise<V2BillingContractCollectionCurrentEvent>;
}

/**
 * Occurs when a Contract's collection status transitions to past due.
 */
export interface V2BillingContractCollectionPastDueEvent extends EventBase {
  type: 'v2.billing.contract.collection_past_due';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.Contract>;
}
export interface V2BillingContractCollectionPastDueEventNotification
  extends EventNotificationBase {
  type: 'v2.billing.contract.collection_past_due';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.Contract>;
  fetchEvent(): Promise<V2BillingContractCollectionPastDueEvent>;
}

/**
 * Occurs when a Contract's collection status transitions to unpaid.
 */
export interface V2BillingContractCollectionUnpaidEvent extends EventBase {
  type: 'v2.billing.contract.collection_unpaid';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.Contract>;
}
export interface V2BillingContractCollectionUnpaidEventNotification
  extends EventNotificationBase {
  type: 'v2.billing.contract.collection_unpaid';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.Contract>;
  fetchEvent(): Promise<V2BillingContractCollectionUnpaidEvent>;
}

/**
 * Occurs when a Contract is created.
 */
export interface V2BillingContractCreatedEvent extends EventBase {
  type: 'v2.billing.contract.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.Contract>;
}
export interface V2BillingContractCreatedEventNotification
  extends EventNotificationBase {
  type: 'v2.billing.contract.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.Contract>;
  fetchEvent(): Promise<V2BillingContractCreatedEvent>;
}

/**
 * Occurs when a Contract reaches the end of all its Pricing Lines and transitions to ended.
 */
export interface V2BillingContractEndedEvent extends EventBase {
  type: 'v2.billing.contract.ended';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.Contract>;
}
export interface V2BillingContractEndedEventNotification
  extends EventNotificationBase {
  type: 'v2.billing.contract.ended';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.Contract>;
  fetchEvent(): Promise<V2BillingContractEndedEvent>;
}

/**
 * Occurs when a Contract is updated.
 */
export interface V2BillingContractUpdatedEvent extends EventBase {
  type: 'v2.billing.contract.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.Contract>;
}
export interface V2BillingContractUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.billing.contract.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.Contract>;
  fetchEvent(): Promise<V2BillingContractUpdatedEvent>;
}

/**
 * Occurs when a Contract Term is created.
 */
export interface V2BillingContractTermCreatedEvent extends EventBase {
  type: 'v2.billing.contract_term.created';
  // Retrieves data specific to this event.
  data: V2BillingContractTermCreatedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.ContractTerm>;
}
export interface V2BillingContractTermCreatedEventNotification
  extends EventNotificationBase {
  type: 'v2.billing.contract_term.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.ContractTerm>;
  fetchEvent(): Promise<V2BillingContractTermCreatedEvent>;
}

export namespace V2BillingContractTermCreatedEvent {
  export interface Data {
    /**
     * The Contract containing this term.
     */
    contract: string;
  }
}

/**
 * Occurs when a Contract Term is removed before it starts.
 */
export interface V2BillingContractTermDeletedEvent extends EventBase {
  type: 'v2.billing.contract_term.deleted';
  // Retrieves data specific to this event.
  data: V2BillingContractTermDeletedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.ContractTerm>;
}
export interface V2BillingContractTermDeletedEventNotification
  extends EventNotificationBase {
  type: 'v2.billing.contract_term.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.ContractTerm>;
  fetchEvent(): Promise<V2BillingContractTermDeletedEvent>;
}

export namespace V2BillingContractTermDeletedEvent {
  export interface Data {
    /**
     * The Contract containing this term.
     */
    contract: string;
  }
}

/**
 * Occurs when a Contract Term's pricing override period ends.
 */
export interface V2BillingContractTermPricingOverrideEndedEvent
  extends EventBase {
  type: 'v2.billing.contract_term.pricing_override_ended';
  // Retrieves data specific to this event.
  data: V2BillingContractTermPricingOverrideEndedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.ContractTerm>;
}
export interface V2BillingContractTermPricingOverrideEndedEventNotification
  extends EventNotificationBase {
  type: 'v2.billing.contract_term.pricing_override_ended';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.ContractTerm>;
  fetchEvent(): Promise<V2BillingContractTermPricingOverrideEndedEvent>;
}

export namespace V2BillingContractTermPricingOverrideEndedEvent {
  export interface Data {
    /**
     * The Contract containing this term.
     */
    contract: string;
  }
}

/**
 * Occurs when a Contract Term's pricing override period starts.
 */
export interface V2BillingContractTermPricingOverrideStartedEvent
  extends EventBase {
  type: 'v2.billing.contract_term.pricing_override_started';
  // Retrieves data specific to this event.
  data: V2BillingContractTermPricingOverrideStartedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.ContractTerm>;
}
export interface V2BillingContractTermPricingOverrideStartedEventNotification
  extends EventNotificationBase {
  type: 'v2.billing.contract_term.pricing_override_started';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.ContractTerm>;
  fetchEvent(): Promise<V2BillingContractTermPricingOverrideStartedEvent>;
}

export namespace V2BillingContractTermPricingOverrideStartedEvent {
  export interface Data {
    /**
     * The Contract containing this term.
     */
    contract: string;
  }
}

/**
 * Occurs when a Contract Term's recurring-price period ends.
 */
export interface V2BillingContractTermRecurringPriceEndedEvent
  extends EventBase {
  type: 'v2.billing.contract_term.recurring_price_ended';
  // Retrieves data specific to this event.
  data: V2BillingContractTermRecurringPriceEndedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.ContractTerm>;
}
export interface V2BillingContractTermRecurringPriceEndedEventNotification
  extends EventNotificationBase {
  type: 'v2.billing.contract_term.recurring_price_ended';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.ContractTerm>;
  fetchEvent(): Promise<V2BillingContractTermRecurringPriceEndedEvent>;
}

export namespace V2BillingContractTermRecurringPriceEndedEvent {
  export interface Data {
    /**
     * The Contract containing this term.
     */
    contract: string;
  }
}

/**
 * Occurs when a Contract Term's recurring-price period starts.
 */
export interface V2BillingContractTermRecurringPriceStartedEvent
  extends EventBase {
  type: 'v2.billing.contract_term.recurring_price_started';
  // Retrieves data specific to this event.
  data: V2BillingContractTermRecurringPriceStartedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.ContractTerm>;
}
export interface V2BillingContractTermRecurringPriceStartedEventNotification
  extends EventNotificationBase {
  type: 'v2.billing.contract_term.recurring_price_started';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.ContractTerm>;
  fetchEvent(): Promise<V2BillingContractTermRecurringPriceStartedEvent>;
}

export namespace V2BillingContractTermRecurringPriceStartedEvent {
  export interface Data {
    /**
     * The Contract containing this term.
     */
    contract: string;
  }
}

/**
 * Occurs when a Contract Term's scheduled-fee service period ends.
 */
export interface V2BillingContractTermScheduledFeeServicePeriodEndedEvent
  extends EventBase {
  type: 'v2.billing.contract_term.scheduled_fee_service_period_ended';
  // Retrieves data specific to this event.
  data: V2BillingContractTermScheduledFeeServicePeriodEndedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.ContractTerm>;
}
export interface V2BillingContractTermScheduledFeeServicePeriodEndedEventNotification
  extends EventNotificationBase {
  type: 'v2.billing.contract_term.scheduled_fee_service_period_ended';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.ContractTerm>;
  fetchEvent(): Promise<
    V2BillingContractTermScheduledFeeServicePeriodEndedEvent
  >;
}

export namespace V2BillingContractTermScheduledFeeServicePeriodEndedEvent {
  export interface Data {
    /**
     * The Contract containing this term.
     */
    contract: string;
  }
}

/**
 * Occurs when a Contract Term's scheduled-fee service period starts.
 */
export interface V2BillingContractTermScheduledFeeServicePeriodStartedEvent
  extends EventBase {
  type: 'v2.billing.contract_term.scheduled_fee_service_period_started';
  // Retrieves data specific to this event.
  data: V2BillingContractTermScheduledFeeServicePeriodStartedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.ContractTerm>;
}
export interface V2BillingContractTermScheduledFeeServicePeriodStartedEventNotification
  extends EventNotificationBase {
  type: 'v2.billing.contract_term.scheduled_fee_service_period_started';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.ContractTerm>;
  fetchEvent(): Promise<
    V2BillingContractTermScheduledFeeServicePeriodStartedEvent
  >;
}

export namespace V2BillingContractTermScheduledFeeServicePeriodStartedEvent {
  export interface Data {
    /**
     * The Contract containing this term.
     */
    contract: string;
  }
}

/**
 * Occurs when a Contract Term's time commitment ends, an active commitment is removed,
 * or an active commitment is updated to end at or before the current time.
 * Not emitted for `draft` Contracts or commitments already ended at creation or activation.
 */
export interface V2BillingContractTermTimeCommitmentEndedEvent
  extends EventBase {
  type: 'v2.billing.contract_term.time_commitment_ended';
  // Retrieves data specific to this event.
  data: V2BillingContractTermTimeCommitmentEndedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.ContractTerm>;
}
export interface V2BillingContractTermTimeCommitmentEndedEventNotification
  extends EventNotificationBase {
  type: 'v2.billing.contract_term.time_commitment_ended';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.ContractTerm>;
  fetchEvent(): Promise<V2BillingContractTermTimeCommitmentEndedEvent>;
}

export namespace V2BillingContractTermTimeCommitmentEndedEvent {
  export interface Data {
    /**
     * The Contract containing this term.
     */
    contract: string;
  }
}

/**
 * Occurs when a Contract Term's `recurring_interval` or `billing_period` time commitment
 * enters a new commitment period. Not emitted at initial, final, or historical
 * boundaries, or for `draft` Contracts.
 */
export interface V2BillingContractTermTimeCommitmentRenewedEvent
  extends EventBase {
  type: 'v2.billing.contract_term.time_commitment_renewed';
  // Retrieves data specific to this event.
  data: V2BillingContractTermTimeCommitmentRenewedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.ContractTerm>;
}
export interface V2BillingContractTermTimeCommitmentRenewedEventNotification
  extends EventNotificationBase {
  type: 'v2.billing.contract_term.time_commitment_renewed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.ContractTerm>;
  fetchEvent(): Promise<V2BillingContractTermTimeCommitmentRenewedEvent>;
}

export namespace V2BillingContractTermTimeCommitmentRenewedEvent {
  export interface Data {
    /**
     * The Contract containing this term.
     */
    contract: string;
  }
}

/**
 * Occurs when a Contract Term's time commitment starts.
 * Also occurs when activation, addition, or an update makes the commitment effective,
 * including extending an ended commitment beyond the current time. Not emitted for
 * `draft` Contracts or commitments already ended at creation or activation.
 */
export interface V2BillingContractTermTimeCommitmentStartedEvent
  extends EventBase {
  type: 'v2.billing.contract_term.time_commitment_started';
  // Retrieves data specific to this event.
  data: V2BillingContractTermTimeCommitmentStartedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.ContractTerm>;
}
export interface V2BillingContractTermTimeCommitmentStartedEventNotification
  extends EventNotificationBase {
  type: 'v2.billing.contract_term.time_commitment_started';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.ContractTerm>;
  fetchEvent(): Promise<V2BillingContractTermTimeCommitmentStartedEvent>;
}

export namespace V2BillingContractTermTimeCommitmentStartedEvent {
  export interface Data {
    /**
     * The Contract containing this term.
     */
    contract: string;
  }
}

/**
 * Occurs when a Contract Term is updated.
 */
export interface V2BillingContractTermUpdatedEvent extends EventBase {
  type: 'v2.billing.contract_term.updated';
  // Retrieves data specific to this event.
  data: V2BillingContractTermUpdatedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.ContractTerm>;
}
export interface V2BillingContractTermUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.billing.contract_term.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Billing.ContractTerm>;
  fetchEvent(): Promise<V2BillingContractTermUpdatedEvent>;
}

export namespace V2BillingContractTermUpdatedEvent {
  export interface Data {
    /**
     * The Contract containing this term.
     */
    contract: string;
  }
}

/**
 * Occurs when a product catalog import cannot be processed or if processing fails unexpectedly.
 */
export interface V2CommerceProductCatalogImportsFailedEvent extends EventBase {
  type: 'v2.commerce.product_catalog.imports.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Commerce.ProductCatalogImport>;
}
export interface V2CommerceProductCatalogImportsFailedEventNotification
  extends EventNotificationBase {
  type: 'v2.commerce.product_catalog.imports.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Commerce.ProductCatalogImport>;
  fetchEvent(): Promise<V2CommerceProductCatalogImportsFailedEvent>;
}

/**
 * Occurs when a product catalog import file has been uploaded and has started processing.
 */
export interface V2CommerceProductCatalogImportsProcessingEvent
  extends EventBase {
  type: 'v2.commerce.product_catalog.imports.processing';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Commerce.ProductCatalogImport>;
}
export interface V2CommerceProductCatalogImportsProcessingEventNotification
  extends EventNotificationBase {
  type: 'v2.commerce.product_catalog.imports.processing';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Commerce.ProductCatalogImport>;
  fetchEvent(): Promise<V2CommerceProductCatalogImportsProcessingEvent>;
}

/**
 * Occurs when a product catalog file has been uploaded successfully and passed validation.
 */
export interface V2CommerceProductCatalogImportsSucceededEvent
  extends EventBase {
  type: 'v2.commerce.product_catalog.imports.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Commerce.ProductCatalogImport>;
}
export interface V2CommerceProductCatalogImportsSucceededEventNotification
  extends EventNotificationBase {
  type: 'v2.commerce.product_catalog.imports.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Commerce.ProductCatalogImport>;
  fetchEvent(): Promise<V2CommerceProductCatalogImportsSucceededEvent>;
}

/**
 * Occurs when a product catalog file has been successfully processed but some rows failed validation.
 */
export interface V2CommerceProductCatalogImportsSucceededWithErrorsEvent
  extends EventBase {
  type: 'v2.commerce.product_catalog.imports.succeeded_with_errors';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Commerce.ProductCatalogImport>;
}
export interface V2CommerceProductCatalogImportsSucceededWithErrorsEventNotification
  extends EventNotificationBase {
  type: 'v2.commerce.product_catalog.imports.succeeded_with_errors';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Commerce.ProductCatalogImport>;
  fetchEvent(): Promise<
    V2CommerceProductCatalogImportsSucceededWithErrorsEvent
  >;
}

/**
 * Occurs when an Account is closed.
 */
export interface V2CoreAccountClosedEvent extends EventBase {
  type: 'v2.core.account.closed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
}
export interface V2CoreAccountClosedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.account.closed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
  fetchEvent(): Promise<V2CoreAccountClosedEvent>;
}

/**
 * Occurs when an existing Account connects to your platform or app.
 */
export interface V2CoreAccountConnectedEvent extends EventBase {
  type: 'v2.core.account.connected';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
}
export interface V2CoreAccountConnectedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.account.connected';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
  fetchEvent(): Promise<V2CoreAccountConnectedEvent>;
}

/**
 * Occurs when an Account is created.
 */
export interface V2CoreAccountCreatedEvent extends EventBase {
  type: 'v2.core.account.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
}
export interface V2CoreAccountCreatedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.account.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
  fetchEvent(): Promise<V2CoreAccountCreatedEvent>;
}

/**
 * Occurs when an Account disconnects from your platform or app.
 */
export interface V2CoreAccountDisconnectedEvent extends EventBase {
  type: 'v2.core.account.disconnected';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
}
export interface V2CoreAccountDisconnectedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.account.disconnected';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
  fetchEvent(): Promise<V2CoreAccountDisconnectedEvent>;
}

/**
 * Occurs when an Account is updated.
 */
export interface V2CoreAccountUpdatedEvent extends EventBase {
  type: 'v2.core.account.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
}
export interface V2CoreAccountUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.account.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
  fetchEvent(): Promise<V2CoreAccountUpdatedEvent>;
}

/**
 * Occurs when the status of an Account's customer configuration capability is updated.
 */
export interface V2CoreAccountIncludingConfigurationCustomerCapabilityStatusUpdatedEvent
  extends EventBase {
  type: 'v2.core.account[configuration.customer].capability_status_updated';
  // Retrieves data specific to this event.
  data: V2CoreAccountIncludingConfigurationCustomerCapabilityStatusUpdatedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
}
export interface V2CoreAccountIncludingConfigurationCustomerCapabilityStatusUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.account[configuration.customer].capability_status_updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
  fetchEvent(): Promise<
    V2CoreAccountIncludingConfigurationCustomerCapabilityStatusUpdatedEvent
  >;
}

export namespace V2CoreAccountIncludingConfigurationCustomerCapabilityStatusUpdatedEvent {
  export interface Data {
    /**
     * Open Enum. The capability which had its status updated.
     */
    updated_capability: Data.UpdatedCapability;
  }

  export namespace Data {
    export type UpdatedCapability = 'automatic_indirect_tax' | OtherString;
  }
}

/**
 * Occurs when an Account's customer configuration is updated.
 */
export interface V2CoreAccountIncludingConfigurationCustomerUpdatedEvent
  extends EventBase {
  type: 'v2.core.account[configuration.customer].updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
}
export interface V2CoreAccountIncludingConfigurationCustomerUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.account[configuration.customer].updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
  fetchEvent(): Promise<
    V2CoreAccountIncludingConfigurationCustomerUpdatedEvent
  >;
}

/**
 * Occurs when the status of an Account's merchant configuration capability is updated.
 */
export interface V2CoreAccountIncludingConfigurationMerchantCapabilityStatusUpdatedEvent
  extends EventBase {
  type: 'v2.core.account[configuration.merchant].capability_status_updated';
  // Retrieves data specific to this event.
  data: V2CoreAccountIncludingConfigurationMerchantCapabilityStatusUpdatedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
}
export interface V2CoreAccountIncludingConfigurationMerchantCapabilityStatusUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.account[configuration.merchant].capability_status_updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
  fetchEvent(): Promise<
    V2CoreAccountIncludingConfigurationMerchantCapabilityStatusUpdatedEvent
  >;
}

export namespace V2CoreAccountIncludingConfigurationMerchantCapabilityStatusUpdatedEvent {
  export interface Data {
    /**
     * Open Enum. The capability which had its status updated.
     */
    updated_capability: Data.UpdatedCapability;
  }

  export namespace Data {
    export type UpdatedCapability =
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
      | 'billie_payments'
      | 'blik_payments'
      | 'blik_recurring_payments'
      | 'boleto_payments'
      | 'card_payments'
      | 'cartes_bancaires_payments'
      | 'cashapp_payments'
      | 'eps_payments'
      | 'fpx_payments'
      | 'gb_bank_transfer_payments'
      | 'grabpay_payments'
      | 'ideal_payments'
      | 'jcb_payments'
      | 'jp_bank_transfer_payments'
      | 'kakao_pay_payments'
      | 'klarna_payments'
      | 'konbini_payments'
      | 'kr_card_payments'
      | 'link_payments'
      | 'mb_way_payments'
      | 'mobilepay_payments'
      | 'momo_payments'
      | 'multibanco_payments'
      | 'mx_bank_transfer_payments'
      | 'naver_pay_payments'
      | 'nz_bank_account_becs_debit_payments'
      | 'oxxo_payments'
      | 'p24_payments'
      | 'payco_payments'
      | 'paynow_payments'
      | 'stripe_balance.payouts'
      | 'paypay_payments'
      | 'pay_by_bank_payments'
      | 'pix_payments'
      | 'promptpay_payments'
      | 'revolut_pay_payments'
      | 'samsung_pay_payments'
      | 'satispay_payments'
      | 'sepa_bank_transfer_payments'
      | 'sepa_debit_payments'
      | 'sequra_payments'
      | 'sunbit_payments'
      | 'swish_payments'
      | 'twint_payments'
      | 'us_bank_transfer_payments'
      | 'wero_payments'
      | 'zip_payments'
      | OtherString;
  }
}

/**
 * Occurs when an Account's merchant configuration is updated.
 */
export interface V2CoreAccountIncludingConfigurationMerchantUpdatedEvent
  extends EventBase {
  type: 'v2.core.account[configuration.merchant].updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
}
export interface V2CoreAccountIncludingConfigurationMerchantUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.account[configuration.merchant].updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
  fetchEvent(): Promise<
    V2CoreAccountIncludingConfigurationMerchantUpdatedEvent
  >;
}

/**
 * Occurs when the status of an Account's money manager configuration capability is updated.
 */
export interface V2CoreAccountIncludingConfigurationMoneyManagerCapabilityStatusUpdatedEvent
  extends EventBase {
  type: 'v2.core.account[configuration.money_manager].capability_status_updated';
  // Retrieves data specific to this event.
  data: V2CoreAccountIncludingConfigurationMoneyManagerCapabilityStatusUpdatedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
}
export interface V2CoreAccountIncludingConfigurationMoneyManagerCapabilityStatusUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.account[configuration.money_manager].capability_status_updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
  fetchEvent(): Promise<
    V2CoreAccountIncludingConfigurationMoneyManagerCapabilityStatusUpdatedEvent
  >;
}

export namespace V2CoreAccountIncludingConfigurationMoneyManagerCapabilityStatusUpdatedEvent {
  export interface Data {
    /**
     * Open Enum. The capability which had its status updated.
     */
    updated_capability: Data.UpdatedCapability;
  }

  export namespace Data {
    export type UpdatedCapability =
      | 'business_storage.inbound.eur'
      | 'business_storage.inbound.gbp'
      | 'business_storage.inbound.usd'
      | 'business_storage.inbound.usdc'
      | 'business_storage.outbound.eur'
      | 'business_storage.outbound.gbp'
      | 'business_storage.outbound.usd'
      | 'business_storage.outbound.usdc'
      | 'inbound_transfers.bank_accounts'
      | 'outbound_payments.bank_accounts'
      | 'outbound_payments.cards'
      | 'outbound_payments.crypto_wallets'
      | 'outbound_payments.financial_accounts'
      | 'outbound_transfers.bank_accounts'
      | 'outbound_transfers.crypto_wallets'
      | 'outbound_transfers.financial_accounts'
      | 'received_credits.bank_accounts'
      | 'received_credits.crypto_wallets'
      | 'received_debits.bank_accounts'
      | OtherString;
  }
}

/**
 * Occurs when a MoneyManager's configuration is updated.
 */
export interface V2CoreAccountIncludingConfigurationMoneyManagerUpdatedEvent
  extends EventBase {
  type: 'v2.core.account[configuration.money_manager].updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
}
export interface V2CoreAccountIncludingConfigurationMoneyManagerUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.account[configuration.money_manager].updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
  fetchEvent(): Promise<
    V2CoreAccountIncludingConfigurationMoneyManagerUpdatedEvent
  >;
}

/**
 * Occurs when the status of an Account's recipient configuration capability is updated.
 */
export interface V2CoreAccountIncludingConfigurationRecipientCapabilityStatusUpdatedEvent
  extends EventBase {
  type: 'v2.core.account[configuration.recipient].capability_status_updated';
  // Retrieves data specific to this event.
  data: V2CoreAccountIncludingConfigurationRecipientCapabilityStatusUpdatedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
}
export interface V2CoreAccountIncludingConfigurationRecipientCapabilityStatusUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.account[configuration.recipient].capability_status_updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
  fetchEvent(): Promise<
    V2CoreAccountIncludingConfigurationRecipientCapabilityStatusUpdatedEvent
  >;
}

export namespace V2CoreAccountIncludingConfigurationRecipientCapabilityStatusUpdatedEvent {
  export interface Data {
    /**
     * Open Enum. The capability which had its status updated.
     */
    updated_capability: Data.UpdatedCapability;
  }

  export namespace Data {
    export type UpdatedCapability =
      | 'bank_accounts.ach'
      | 'bank_accounts.fedwire'
      | 'bank_accounts.fps'
      | 'bank_accounts.local'
      | 'bank_accounts.rtp'
      | 'bank_accounts.sepa'
      | 'bank_accounts.sepa_instant'
      | 'bank_accounts.swift'
      | 'bank_accounts.wire'
      | 'cards'
      | 'crypto_wallets_v2'
      | 'stripe_balance.payouts'
      | 'stripe_balance.stripe_transfers'
      | 'stripe.transfers'
      | OtherString;
  }
}

/**
 * Occurs when a Recipient's configuration is updated.
 */
export interface V2CoreAccountIncludingConfigurationRecipientUpdatedEvent
  extends EventBase {
  type: 'v2.core.account[configuration.recipient].updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
}
export interface V2CoreAccountIncludingConfigurationRecipientUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.account[configuration.recipient].updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
  fetchEvent(): Promise<
    V2CoreAccountIncludingConfigurationRecipientUpdatedEvent
  >;
}

/**
 * Occurs when an Account's defaults are created or updated.
 */
export interface V2CoreAccountIncludingDefaultsUpdatedEvent extends EventBase {
  type: 'v2.core.account[defaults].updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
}
export interface V2CoreAccountIncludingDefaultsUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.account[defaults].updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
  fetchEvent(): Promise<V2CoreAccountIncludingDefaultsUpdatedEvent>;
}

/**
 * Occurs when an Account's future requirements are updated.
 */
export interface V2CoreAccountIncludingFutureRequirementsUpdatedEvent
  extends EventBase {
  type: 'v2.core.account[future_requirements].updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
}
export interface V2CoreAccountIncludingFutureRequirementsUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.account[future_requirements].updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
  fetchEvent(): Promise<V2CoreAccountIncludingFutureRequirementsUpdatedEvent>;
}

/**
 * Occurs when an Identity is updated.
 */
export interface V2CoreAccountIncludingIdentityUpdatedEvent extends EventBase {
  type: 'v2.core.account[identity].updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
}
export interface V2CoreAccountIncludingIdentityUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.account[identity].updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
  fetchEvent(): Promise<V2CoreAccountIncludingIdentityUpdatedEvent>;
}

/**
 * Occurs when an Account's requirements are updated.
 */
export interface V2CoreAccountIncludingRequirementsUpdatedEvent
  extends EventBase {
  type: 'v2.core.account[requirements].updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
}
export interface V2CoreAccountIncludingRequirementsUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.account[requirements].updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.Account>;
  fetchEvent(): Promise<V2CoreAccountIncludingRequirementsUpdatedEvent>;
}

/**
 * Occurs when the generated AccountLink is completed.
 */
export interface V2CoreAccountLinkReturnedEvent extends EventBase {
  type: 'v2.core.account_link.returned';
  // Retrieves data specific to this event.
  data: V2CoreAccountLinkReturnedEvent.Data;
}
export interface V2CoreAccountLinkReturnedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.account_link.returned';
  fetchEvent(): Promise<V2CoreAccountLinkReturnedEvent>;
}

export namespace V2CoreAccountLinkReturnedEvent {
  export interface Data {
    /**
     * The ID of the v2 account.
     */
    account_id: string;

    /**
     * Configurations on the Account that was onboarded via the account link.
     */
    configurations: Array<Data.Configuration>;

    /**
     * Open Enum. The use case type of the account link that has been completed.
     */
    use_case: Data.UseCase;
  }

  export namespace Data {
    export type Configuration =
      | 'customer'
      | 'merchant'
      | 'money_manager'
      | 'recipient'
      | 'storer'
      | OtherString;

    export type UseCase = 'account_onboarding' | 'account_update' | OtherString;
  }
}

/**
 * Occurs when a Person is created.
 */
export interface V2CoreAccountPersonCreatedEvent extends EventBase {
  type: 'v2.core.account_person.created';
  // Retrieves data specific to this event.
  data: V2CoreAccountPersonCreatedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.AccountPerson>;
}
export interface V2CoreAccountPersonCreatedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.account_person.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.AccountPerson>;
  fetchEvent(): Promise<V2CoreAccountPersonCreatedEvent>;
}

export namespace V2CoreAccountPersonCreatedEvent {
  export interface Data {
    /**
     * The ID of the v2 account.
     */
    account_id: string;
  }
}

/**
 * Occurs when a Person is deleted.
 */
export interface V2CoreAccountPersonDeletedEvent extends EventBase {
  type: 'v2.core.account_person.deleted';
  // Retrieves data specific to this event.
  data: V2CoreAccountPersonDeletedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.AccountPerson>;
}
export interface V2CoreAccountPersonDeletedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.account_person.deleted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.AccountPerson>;
  fetchEvent(): Promise<V2CoreAccountPersonDeletedEvent>;
}

export namespace V2CoreAccountPersonDeletedEvent {
  export interface Data {
    /**
     * The ID of the v2 account.
     */
    account_id: string;
  }
}

/**
 * Occurs when a Person is updated.
 */
export interface V2CoreAccountPersonUpdatedEvent extends EventBase {
  type: 'v2.core.account_person.updated';
  // Retrieves data specific to this event.
  data: V2CoreAccountPersonUpdatedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.AccountPerson>;
}
export interface V2CoreAccountPersonUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.account_person.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.AccountPerson>;
  fetchEvent(): Promise<V2CoreAccountPersonUpdatedEvent>;
}

export namespace V2CoreAccountPersonUpdatedEvent {
  export interface Data {
    /**
     * The ID of the v2 account.
     */
    account_id: string;
  }
}

/**
 * Occurs when an approval request is approved by a reviewer.
 */
export interface V2CoreApprovalRequestApprovedEvent extends EventBase {
  type: 'v2.core.approval_request.approved';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.ApprovalRequest>;
}
export interface V2CoreApprovalRequestApprovedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.approval_request.approved';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.ApprovalRequest>;
  fetchEvent(): Promise<V2CoreApprovalRequestApprovedEvent>;
}

/**
 * Occurs when an approval request is canceled by the requester.
 */
export interface V2CoreApprovalRequestCanceledEvent extends EventBase {
  type: 'v2.core.approval_request.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.ApprovalRequest>;
}
export interface V2CoreApprovalRequestCanceledEventNotification
  extends EventNotificationBase {
  type: 'v2.core.approval_request.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.ApprovalRequest>;
  fetchEvent(): Promise<V2CoreApprovalRequestCanceledEvent>;
}

/**
 * Occurs when an approval request is created.
 */
export interface V2CoreApprovalRequestCreatedEvent extends EventBase {
  type: 'v2.core.approval_request.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.ApprovalRequest>;
}
export interface V2CoreApprovalRequestCreatedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.approval_request.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.ApprovalRequest>;
  fetchEvent(): Promise<V2CoreApprovalRequestCreatedEvent>;
}

/**
 * Occurs when an approval request expires without being acted upon.
 */
export interface V2CoreApprovalRequestExpiredEvent extends EventBase {
  type: 'v2.core.approval_request.expired';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.ApprovalRequest>;
}
export interface V2CoreApprovalRequestExpiredEventNotification
  extends EventNotificationBase {
  type: 'v2.core.approval_request.expired';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.ApprovalRequest>;
  fetchEvent(): Promise<V2CoreApprovalRequestExpiredEvent>;
}

/**
 * Occurs when the action associated with an approval request fails during execution.
 */
export interface V2CoreApprovalRequestFailedEvent extends EventBase {
  type: 'v2.core.approval_request.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.ApprovalRequest>;
}
export interface V2CoreApprovalRequestFailedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.approval_request.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.ApprovalRequest>;
  fetchEvent(): Promise<V2CoreApprovalRequestFailedEvent>;
}

/**
 * Occurs when an approval request is rejected by a reviewer.
 */
export interface V2CoreApprovalRequestRejectedEvent extends EventBase {
  type: 'v2.core.approval_request.rejected';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.ApprovalRequest>;
}
export interface V2CoreApprovalRequestRejectedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.approval_request.rejected';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.ApprovalRequest>;
  fetchEvent(): Promise<V2CoreApprovalRequestRejectedEvent>;
}

/**
 * Occurs when an approval request is successfully executed.
 */
export interface V2CoreApprovalRequestSucceededEvent extends EventBase {
  type: 'v2.core.approval_request.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.ApprovalRequest>;
}
export interface V2CoreApprovalRequestSucceededEventNotification
  extends EventNotificationBase {
  type: 'v2.core.approval_request.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.ApprovalRequest>;
  fetchEvent(): Promise<V2CoreApprovalRequestSucceededEvent>;
}

/**
 * Occurs when a batch job fails.
 */
export interface V2CoreBatchJobBatchFailedEvent extends EventBase {
  type: 'v2.core.batch_job.batch_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.BatchJob>;
}
export interface V2CoreBatchJobBatchFailedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.batch_job.batch_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.BatchJob>;
  fetchEvent(): Promise<V2CoreBatchJobBatchFailedEvent>;
}

/**
 * Occurs when a batch job is canceled.
 */
export interface V2CoreBatchJobCanceledEvent extends EventBase {
  type: 'v2.core.batch_job.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.BatchJob>;
}
export interface V2CoreBatchJobCanceledEventNotification
  extends EventNotificationBase {
  type: 'v2.core.batch_job.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.BatchJob>;
  fetchEvent(): Promise<V2CoreBatchJobCanceledEvent>;
}

/**
 * Occurs on completion of a batch job.
 */
export interface V2CoreBatchJobCompletedEvent extends EventBase {
  type: 'v2.core.batch_job.completed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.BatchJob>;
}
export interface V2CoreBatchJobCompletedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.batch_job.completed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.BatchJob>;
  fetchEvent(): Promise<V2CoreBatchJobCompletedEvent>;
}

/**
 * Occurs on creation of a batch job.
 */
export interface V2CoreBatchJobCreatedEvent extends EventBase {
  type: 'v2.core.batch_job.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.BatchJob>;
}
export interface V2CoreBatchJobCreatedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.batch_job.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.BatchJob>;
  fetchEvent(): Promise<V2CoreBatchJobCreatedEvent>;
}

/**
 * Occurs on submission of a batch job.
 */
export interface V2CoreBatchJobReadyForUploadEvent extends EventBase {
  type: 'v2.core.batch_job.ready_for_upload';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.BatchJob>;
}
export interface V2CoreBatchJobReadyForUploadEventNotification
  extends EventNotificationBase {
  type: 'v2.core.batch_job.ready_for_upload';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.BatchJob>;
  fetchEvent(): Promise<V2CoreBatchJobReadyForUploadEvent>;
}

/**
 * Occurs when a batch job times out.
 */
export interface V2CoreBatchJobTimeoutEvent extends EventBase {
  type: 'v2.core.batch_job.timeout';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.BatchJob>;
}
export interface V2CoreBatchJobTimeoutEventNotification
  extends EventNotificationBase {
  type: 'v2.core.batch_job.timeout';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.BatchJob>;
  fetchEvent(): Promise<V2CoreBatchJobTimeoutEvent>;
}

/**
 * Occurs when a batch job is updated.
 */
export interface V2CoreBatchJobUpdatedEvent extends EventBase {
  type: 'v2.core.batch_job.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.BatchJob>;
}
export interface V2CoreBatchJobUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.batch_job.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.BatchJob>;
  fetchEvent(): Promise<V2CoreBatchJobUpdatedEvent>;
}

/**
 * Occurs when merchant fails to upload a file in time.
 */
export interface V2CoreBatchJobUploadTimeoutEvent extends EventBase {
  type: 'v2.core.batch_job.upload_timeout';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.BatchJob>;
}
export interface V2CoreBatchJobUploadTimeoutEventNotification
  extends EventNotificationBase {
  type: 'v2.core.batch_job.upload_timeout';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.BatchJob>;
  fetchEvent(): Promise<V2CoreBatchJobUploadTimeoutEvent>;
}

/**
 * Occurs when a batch job proceeds to the validation stage.
 */
export interface V2CoreBatchJobValidatingEvent extends EventBase {
  type: 'v2.core.batch_job.validating';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.BatchJob>;
}
export interface V2CoreBatchJobValidatingEventNotification
  extends EventNotificationBase {
  type: 'v2.core.batch_job.validating';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.BatchJob>;
  fetchEvent(): Promise<V2CoreBatchJobValidatingEvent>;
}

/**
 * Occurs when a batch job fails on validation.
 */
export interface V2CoreBatchJobValidationFailedEvent extends EventBase {
  type: 'v2.core.batch_job.validation_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.BatchJob>;
}
export interface V2CoreBatchJobValidationFailedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.batch_job.validation_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.BatchJob>;
  fetchEvent(): Promise<V2CoreBatchJobValidationFailedEvent>;
}

/**
 * Occurs when a claimable sandbox is claimed.
 */
export interface V2CoreClaimableSandboxClaimedEvent extends EventBase {
  type: 'v2.core.claimable_sandbox.claimed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.ClaimableSandbox>;
}
export interface V2CoreClaimableSandboxClaimedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.claimable_sandbox.claimed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.ClaimableSandbox>;
  fetchEvent(): Promise<V2CoreClaimableSandboxClaimedEvent>;
}

/**
 * Occurs when a claimable sandbox is created.
 */
export interface V2CoreClaimableSandboxCreatedEvent extends EventBase {
  type: 'v2.core.claimable_sandbox.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.ClaimableSandbox>;
}
export interface V2CoreClaimableSandboxCreatedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.claimable_sandbox.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.ClaimableSandbox>;
  fetchEvent(): Promise<V2CoreClaimableSandboxCreatedEvent>;
}

/**
 * Occurs when a claimable sandbox expires.
 */
export interface V2CoreClaimableSandboxExpiredEvent extends EventBase {
  type: 'v2.core.claimable_sandbox.expired';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.ClaimableSandbox>;
}
export interface V2CoreClaimableSandboxExpiredEventNotification
  extends EventNotificationBase {
  type: 'v2.core.claimable_sandbox.expired';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.ClaimableSandbox>;
  fetchEvent(): Promise<V2CoreClaimableSandboxExpiredEvent>;
}

/**
 * Occurs when a claimable sandbox is expiring in 7 days.
 */
export interface V2CoreClaimableSandboxExpiringEvent extends EventBase {
  type: 'v2.core.claimable_sandbox.expiring';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.ClaimableSandbox>;
}
export interface V2CoreClaimableSandboxExpiringEventNotification
  extends EventNotificationBase {
  type: 'v2.core.claimable_sandbox.expiring';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.ClaimableSandbox>;
  fetchEvent(): Promise<V2CoreClaimableSandboxExpiringEvent>;
}

/**
 * Occurs when a claimable sandbox object is updated.
 */
export interface V2CoreClaimableSandboxUpdatedEvent extends EventBase {
  type: 'v2.core.claimable_sandbox.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.ClaimableSandbox>;
}
export interface V2CoreClaimableSandboxUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.claimable_sandbox.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.ClaimableSandbox>;
  fetchEvent(): Promise<V2CoreClaimableSandboxUpdatedEvent>;
}

/**
 * A ping event used to test the connection to an EventDestination.
 */
export interface V2CoreEventDestinationPingEvent extends EventBase {
  type: 'v2.core.event_destination.ping';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.EventDestination>;
}
export interface V2CoreEventDestinationPingEventNotification
  extends EventNotificationBase {
  type: 'v2.core.event_destination.ping';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Core.EventDestination>;
  fetchEvent(): Promise<V2CoreEventDestinationPingEvent>;
}

/**
 * Occurs when an event generation failure alert is resolved.
 */
export interface V2CoreHealthEventGenerationFailureResolvedEvent
  extends EventBase {
  type: 'v2.core.health.event_generation_failure.resolved';
  // Retrieves data specific to this event.
  data: V2CoreHealthEventGenerationFailureResolvedEvent.Data;
}
export interface V2CoreHealthEventGenerationFailureResolvedEventNotification
  extends EventNotificationBase {
  type: 'v2.core.health.event_generation_failure.resolved';
  fetchEvent(): Promise<V2CoreHealthEventGenerationFailureResolvedEvent>;
}

export namespace V2CoreHealthEventGenerationFailureResolvedEvent {
  export interface Data {
    /**
     * The alert ID.
     */
    alert_id: string;

    /**
     * The grouping key for the alert.
     */
    grouping_key: string;

    /**
     * The user impact.
     */
    impact: Data.Impact;

    /**
     * The time when the user experience has returned to expected levels.
     */
    resolved_at: string;

    /**
     * The severity of the alert.
     */
    severity: Data.Severity;

    /**
     * A short description of the alert.
     */
    summary: string;
  }

  export namespace Data {
    export interface Impact {
      /**
       * The context the event should have been generated for. Only present when the account is a connected account.
       */
      context?: string;

      /**
       * The type of event that Stripe failed to generate.
       */
      event_type: string;

      /**
       * The related object details.
       */
      related_object: Impact.RelatedObject;
    }

    export type Severity = 'critical' | 'non_critical' | OtherString;

    export namespace Impact {
      export interface RelatedObject {
        /**
         * The ID of the related object (e.g., "pi_...").
         */
        id: string;

        /**
         * The type of the related object (e.g., "payment_intent").
         */
        type: string;

        /**
         * The API URL for the related object (e.g., "/v1/payment_intents/pi_...").
         */
        url: string;
      }
    }
  }
}

/**
 * Occurs when a QueryRun is created.
 */
export interface V2DataQueryRunCreatedEvent extends EventBase {
  type: 'v2.data.query_run.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Data.QueryRun>;
}
export interface V2DataQueryRunCreatedEventNotification
  extends EventNotificationBase {
  type: 'v2.data.query_run.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Data.QueryRun>;
  fetchEvent(): Promise<V2DataQueryRunCreatedEvent>;
}

/**
 * Occurs when a QueryRun has failed to complete.
 */
export interface V2DataQueryRunFailedEvent extends EventBase {
  type: 'v2.data.query_run.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Data.QueryRun>;
}
export interface V2DataQueryRunFailedEventNotification
  extends EventNotificationBase {
  type: 'v2.data.query_run.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Data.QueryRun>;
  fetchEvent(): Promise<V2DataQueryRunFailedEvent>;
}

/**
 * Occurs when a QueryRun has successfully completed.
 */
export interface V2DataQueryRunSucceededEvent extends EventBase {
  type: 'v2.data.query_run.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Data.QueryRun>;
}
export interface V2DataQueryRunSucceededEventNotification
  extends EventNotificationBase {
  type: 'v2.data.query_run.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Data.QueryRun>;
  fetchEvent(): Promise<V2DataQueryRunSucceededEvent>;
}

/**
 * Occurs when a QueryRun is updated.
 */
export interface V2DataQueryRunUpdatedEvent extends EventBase {
  type: 'v2.data.query_run.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Data.QueryRun>;
}
export interface V2DataQueryRunUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.data.query_run.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Data.QueryRun>;
  fetchEvent(): Promise<V2DataQueryRunUpdatedEvent>;
}

/**
 * Occurs when a ReportRun is created.
 */
export interface V2DataReportRunCreatedEvent extends EventBase {
  type: 'v2.data.report_run.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Data.ReportRun>;
}
export interface V2DataReportRunCreatedEventNotification
  extends EventNotificationBase {
  type: 'v2.data.report_run.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Data.ReportRun>;
  fetchEvent(): Promise<V2DataReportRunCreatedEvent>;
}

/**
 * Occurs when a ReportRun has failed to complete.
 */
export interface V2DataReportRunFailedEvent extends EventBase {
  type: 'v2.data.report_run.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Data.ReportRun>;
}
export interface V2DataReportRunFailedEventNotification
  extends EventNotificationBase {
  type: 'v2.data.report_run.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Data.ReportRun>;
  fetchEvent(): Promise<V2DataReportRunFailedEvent>;
}

/**
 * Occurs when a ReportRun has successfully completed.
 */
export interface V2DataReportRunSucceededEvent extends EventBase {
  type: 'v2.data.report_run.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Data.ReportRun>;
}
export interface V2DataReportRunSucceededEventNotification
  extends EventNotificationBase {
  type: 'v2.data.report_run.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Data.ReportRun>;
  fetchEvent(): Promise<V2DataReportRunSucceededEvent>;
}

/**
 * Occurs when a ReportRun is updated.
 */
export interface V2DataReportRunUpdatedEvent extends EventBase {
  type: 'v2.data.report_run.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Data.ReportRun>;
}
export interface V2DataReportRunUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.data.report_run.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Data.ReportRun>;
  fetchEvent(): Promise<V2DataReportRunUpdatedEvent>;
}

/**
 * Occurs when a QueryRun is created.
 */
export interface V2DataReportingQueryRunCreatedEvent extends EventBase {
  type: 'v2.data.reporting.query_run.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Data.Reporting.QueryRun>;
}
export interface V2DataReportingQueryRunCreatedEventNotification
  extends EventNotificationBase {
  type: 'v2.data.reporting.query_run.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Data.Reporting.QueryRun>;
  fetchEvent(): Promise<V2DataReportingQueryRunCreatedEvent>;
}

/**
 * Occurs when a QueryRun has failed to complete.
 */
export interface V2DataReportingQueryRunFailedEvent extends EventBase {
  type: 'v2.data.reporting.query_run.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Data.Reporting.QueryRun>;
}
export interface V2DataReportingQueryRunFailedEventNotification
  extends EventNotificationBase {
  type: 'v2.data.reporting.query_run.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Data.Reporting.QueryRun>;
  fetchEvent(): Promise<V2DataReportingQueryRunFailedEvent>;
}

/**
 * Occurs when a QueryRun has successfully completed.
 */
export interface V2DataReportingQueryRunSucceededEvent extends EventBase {
  type: 'v2.data.reporting.query_run.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Data.Reporting.QueryRun>;
}
export interface V2DataReportingQueryRunSucceededEventNotification
  extends EventNotificationBase {
  type: 'v2.data.reporting.query_run.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Data.Reporting.QueryRun>;
  fetchEvent(): Promise<V2DataReportingQueryRunSucceededEvent>;
}

/**
 * Occurs when a QueryRun is updated.
 */
export interface V2DataReportingQueryRunUpdatedEvent extends EventBase {
  type: 'v2.data.reporting.query_run.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Data.Reporting.QueryRun>;
}
export interface V2DataReportingQueryRunUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.data.reporting.query_run.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Data.Reporting.QueryRun>;
  fetchEvent(): Promise<V2DataReportingQueryRunUpdatedEvent>;
}

/**
 * Occurs when a Workflow Run fails.
 */
export interface V2ExtendWorkflowRunFailedEvent extends EventBase {
  type: 'v2.extend.workflow_run.failed';
  // Retrieves data specific to this event.
  data: V2ExtendWorkflowRunFailedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Extend.WorkflowRun>;
}
export interface V2ExtendWorkflowRunFailedEventNotification
  extends EventNotificationBase {
  type: 'v2.extend.workflow_run.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Extend.WorkflowRun>;
  fetchEvent(): Promise<V2ExtendWorkflowRunFailedEvent>;
}

export namespace V2ExtendWorkflowRunFailedEvent {
  export interface Data {
    /**
     * A Stripe dashboard URL with more information about the Workflow Run failure.
     */
    dashboard_url: string;

    /**
     * Details about the Workflow Run's transition into the FAILED state.
     */
    failure_details: Data.FailureDetails;
  }

  export namespace Data {
    export interface FailureDetails {
      /**
       * Optional details about the failure result.
       */
      error_message?: string;
    }
  }
}

/**
 * Occurs when a Workflow Run starts.
 */
export interface V2ExtendWorkflowRunStartedEvent extends EventBase {
  type: 'v2.extend.workflow_run.started';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Extend.WorkflowRun>;
}
export interface V2ExtendWorkflowRunStartedEventNotification
  extends EventNotificationBase {
  type: 'v2.extend.workflow_run.started';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Extend.WorkflowRun>;
  fetchEvent(): Promise<V2ExtendWorkflowRunStartedEvent>;
}

/**
 * Occurs when a Workflow Run succeeds.
 */
export interface V2ExtendWorkflowRunSucceededEvent extends EventBase {
  type: 'v2.extend.workflow_run.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Extend.WorkflowRun>;
}
export interface V2ExtendWorkflowRunSucceededEventNotification
  extends EventNotificationBase {
  type: 'v2.extend.workflow_run.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Extend.WorkflowRun>;
  fetchEvent(): Promise<V2ExtendWorkflowRunSucceededEvent>;
}

/**
 * Occurs when an Adjustment is created.
 */
export interface V2MoneyManagementAdjustmentCreatedEvent extends EventBase {
  type: 'v2.money_management.adjustment.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.Adjustment>;
}
export interface V2MoneyManagementAdjustmentCreatedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.adjustment.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.Adjustment>;
  fetchEvent(): Promise<V2MoneyManagementAdjustmentCreatedEvent>;
}

/**
 * Occurs when a FinancialAccount is created.
 */
export interface V2MoneyManagementFinancialAccountCreatedEvent
  extends EventBase {
  type: 'v2.money_management.financial_account.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.FinancialAccount>;
}
export interface V2MoneyManagementFinancialAccountCreatedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.financial_account.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.FinancialAccount>;
  fetchEvent(): Promise<V2MoneyManagementFinancialAccountCreatedEvent>;
}

/**
 * Occurs when a FinancialAccount is updated.
 */
export interface V2MoneyManagementFinancialAccountUpdatedEvent
  extends EventBase {
  type: 'v2.money_management.financial_account.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.FinancialAccount>;
}
export interface V2MoneyManagementFinancialAccountUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.financial_account.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.FinancialAccount>;
  fetchEvent(): Promise<V2MoneyManagementFinancialAccountUpdatedEvent>;
}

/**
 * Occurs when a FinancialAddress is activated and is ready to receive funds.
 */
export interface V2MoneyManagementFinancialAddressActivatedEvent
  extends EventBase {
  type: 'v2.money_management.financial_address.activated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.FinancialAddress>;
}
export interface V2MoneyManagementFinancialAddressActivatedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.financial_address.activated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.FinancialAddress>;
  fetchEvent(): Promise<V2MoneyManagementFinancialAddressActivatedEvent>;
}

/**
 * Occurs when a FinancialAddress fails to activate and can not receive funds.
 */
export interface V2MoneyManagementFinancialAddressFailedEvent
  extends EventBase {
  type: 'v2.money_management.financial_address.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.FinancialAddress>;
}
export interface V2MoneyManagementFinancialAddressFailedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.financial_address.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.FinancialAddress>;
  fetchEvent(): Promise<V2MoneyManagementFinancialAddressFailedEvent>;
}

/**
 * Occurs when an InboundTransfer's funds are made available.
 */
export interface V2MoneyManagementInboundTransferAvailableEvent
  extends EventBase {
  type: 'v2.money_management.inbound_transfer.available';
  // Retrieves data specific to this event.
  data: V2MoneyManagementInboundTransferAvailableEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.InboundTransfer>;
}
export interface V2MoneyManagementInboundTransferAvailableEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.inbound_transfer.available';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.InboundTransfer>;
  fetchEvent(): Promise<V2MoneyManagementInboundTransferAvailableEvent>;
}

export namespace V2MoneyManagementInboundTransferAvailableEvent {
  export interface Data {
    /**
     * The ID of the Transaction that credited the InboundTransfer's funds to the FinancialAccount.
     */
    transaction_id: string;
  }
}

/**
 * Occurs when an InboundTransfer fails.
 */
export interface V2MoneyManagementInboundTransferBankDebitFailedEvent
  extends EventBase {
  type: 'v2.money_management.inbound_transfer.bank_debit_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.InboundTransfer>;
}
export interface V2MoneyManagementInboundTransferBankDebitFailedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.inbound_transfer.bank_debit_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.InboundTransfer>;
  fetchEvent(): Promise<V2MoneyManagementInboundTransferBankDebitFailedEvent>;
}

/**
 * Occurs when an InboundTransfer starts processing.
 */
export interface V2MoneyManagementInboundTransferBankDebitProcessingEvent
  extends EventBase {
  type: 'v2.money_management.inbound_transfer.bank_debit_processing';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.InboundTransfer>;
}
export interface V2MoneyManagementInboundTransferBankDebitProcessingEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.inbound_transfer.bank_debit_processing';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.InboundTransfer>;
  fetchEvent(): Promise<
    V2MoneyManagementInboundTransferBankDebitProcessingEvent
  >;
}

/**
 * Occurs when an InboundTransfer is queued.
 */
export interface V2MoneyManagementInboundTransferBankDebitQueuedEvent
  extends EventBase {
  type: 'v2.money_management.inbound_transfer.bank_debit_queued';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.InboundTransfer>;
}
export interface V2MoneyManagementInboundTransferBankDebitQueuedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.inbound_transfer.bank_debit_queued';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.InboundTransfer>;
  fetchEvent(): Promise<V2MoneyManagementInboundTransferBankDebitQueuedEvent>;
}

/**
 * Occurs when an InboundTransfer is returned.
 */
export interface V2MoneyManagementInboundTransferBankDebitReturnedEvent
  extends EventBase {
  type: 'v2.money_management.inbound_transfer.bank_debit_returned';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.InboundTransfer>;
}
export interface V2MoneyManagementInboundTransferBankDebitReturnedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.inbound_transfer.bank_debit_returned';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.InboundTransfer>;
  fetchEvent(): Promise<V2MoneyManagementInboundTransferBankDebitReturnedEvent>;
}

/**
 * Occurs when an InboundTransfer succeeds.
 */
export interface V2MoneyManagementInboundTransferBankDebitSucceededEvent
  extends EventBase {
  type: 'v2.money_management.inbound_transfer.bank_debit_succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.InboundTransfer>;
}
export interface V2MoneyManagementInboundTransferBankDebitSucceededEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.inbound_transfer.bank_debit_succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.InboundTransfer>;
  fetchEvent(): Promise<
    V2MoneyManagementInboundTransferBankDebitSucceededEvent
  >;
}

/**
 * Occurs when an OutboundPayment transitions into the canceled state.
 */
export interface V2MoneyManagementOutboundPaymentCanceledEvent
  extends EventBase {
  type: 'v2.money_management.outbound_payment.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundPayment>;
}
export interface V2MoneyManagementOutboundPaymentCanceledEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.outbound_payment.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundPayment>;
  fetchEvent(): Promise<V2MoneyManagementOutboundPaymentCanceledEvent>;
}

/**
 * Occurs when an OutboundPayment is created.
 */
export interface V2MoneyManagementOutboundPaymentCreatedEvent
  extends EventBase {
  type: 'v2.money_management.outbound_payment.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundPayment>;
}
export interface V2MoneyManagementOutboundPaymentCreatedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.outbound_payment.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundPayment>;
  fetchEvent(): Promise<V2MoneyManagementOutboundPaymentCreatedEvent>;
}

/**
 * Occurs when an OutboundPayment transitions into the failed state.
 */
export interface V2MoneyManagementOutboundPaymentFailedEvent extends EventBase {
  type: 'v2.money_management.outbound_payment.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundPayment>;
}
export interface V2MoneyManagementOutboundPaymentFailedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.outbound_payment.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundPayment>;
  fetchEvent(): Promise<V2MoneyManagementOutboundPaymentFailedEvent>;
}

/**
 * Occurs when an OutboundPayment transitions into the posted state.
 */
export interface V2MoneyManagementOutboundPaymentPostedEvent extends EventBase {
  type: 'v2.money_management.outbound_payment.posted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundPayment>;
}
export interface V2MoneyManagementOutboundPaymentPostedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.outbound_payment.posted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundPayment>;
  fetchEvent(): Promise<V2MoneyManagementOutboundPaymentPostedEvent>;
}

/**
 * Occurs when an OutboundPayment transitions into the returned state.
 */
export interface V2MoneyManagementOutboundPaymentReturnedEvent
  extends EventBase {
  type: 'v2.money_management.outbound_payment.returned';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundPayment>;
}
export interface V2MoneyManagementOutboundPaymentReturnedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.outbound_payment.returned';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundPayment>;
  fetchEvent(): Promise<V2MoneyManagementOutboundPaymentReturnedEvent>;
}

/**
 * Occurs when an OutboundPayment is placed under review.
 */
export interface V2MoneyManagementOutboundPaymentUnderReviewEvent
  extends EventBase {
  type: 'v2.money_management.outbound_payment.under_review';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundPayment>;
}
export interface V2MoneyManagementOutboundPaymentUnderReviewEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.outbound_payment.under_review';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundPayment>;
  fetchEvent(): Promise<V2MoneyManagementOutboundPaymentUnderReviewEvent>;
}

/**
 * Occurs when an OutboundPayment is updated.
 */
export interface V2MoneyManagementOutboundPaymentUpdatedEvent
  extends EventBase {
  type: 'v2.money_management.outbound_payment.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundPayment>;
}
export interface V2MoneyManagementOutboundPaymentUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.outbound_payment.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundPayment>;
  fetchEvent(): Promise<V2MoneyManagementOutboundPaymentUpdatedEvent>;
}

/**
 * Occurs when an OutboundTransfer transitions into the canceled state.
 */
export interface V2MoneyManagementOutboundTransferCanceledEvent
  extends EventBase {
  type: 'v2.money_management.outbound_transfer.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundTransfer>;
}
export interface V2MoneyManagementOutboundTransferCanceledEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.outbound_transfer.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundTransfer>;
  fetchEvent(): Promise<V2MoneyManagementOutboundTransferCanceledEvent>;
}

/**
 * Occurs when an OutboundTransfer is created.
 */
export interface V2MoneyManagementOutboundTransferCreatedEvent
  extends EventBase {
  type: 'v2.money_management.outbound_transfer.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundTransfer>;
}
export interface V2MoneyManagementOutboundTransferCreatedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.outbound_transfer.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundTransfer>;
  fetchEvent(): Promise<V2MoneyManagementOutboundTransferCreatedEvent>;
}

/**
 * Occurs when an OutboundTransfer transitions into the failed state.
 */
export interface V2MoneyManagementOutboundTransferFailedEvent
  extends EventBase {
  type: 'v2.money_management.outbound_transfer.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundTransfer>;
}
export interface V2MoneyManagementOutboundTransferFailedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.outbound_transfer.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundTransfer>;
  fetchEvent(): Promise<V2MoneyManagementOutboundTransferFailedEvent>;
}

/**
 * Occurs when an OutboundTransfer transitions into the posted state.
 */
export interface V2MoneyManagementOutboundTransferPostedEvent
  extends EventBase {
  type: 'v2.money_management.outbound_transfer.posted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundTransfer>;
}
export interface V2MoneyManagementOutboundTransferPostedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.outbound_transfer.posted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundTransfer>;
  fetchEvent(): Promise<V2MoneyManagementOutboundTransferPostedEvent>;
}

/**
 * Occurs when an OutboundTransfer transitions into the returned state.
 */
export interface V2MoneyManagementOutboundTransferReturnedEvent
  extends EventBase {
  type: 'v2.money_management.outbound_transfer.returned';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundTransfer>;
}
export interface V2MoneyManagementOutboundTransferReturnedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.outbound_transfer.returned';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundTransfer>;
  fetchEvent(): Promise<V2MoneyManagementOutboundTransferReturnedEvent>;
}

/**
 * Occurs when an OutboundTransfer is placed under review.
 */
export interface V2MoneyManagementOutboundTransferUnderReviewEvent
  extends EventBase {
  type: 'v2.money_management.outbound_transfer.under_review';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundTransfer>;
}
export interface V2MoneyManagementOutboundTransferUnderReviewEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.outbound_transfer.under_review';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundTransfer>;
  fetchEvent(): Promise<V2MoneyManagementOutboundTransferUnderReviewEvent>;
}

/**
 * Event that is emitted every time an Outbound Transfer is updated.
 */
export interface V2MoneyManagementOutboundTransferUpdatedEvent
  extends EventBase {
  type: 'v2.money_management.outbound_transfer.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundTransfer>;
}
export interface V2MoneyManagementOutboundTransferUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.outbound_transfer.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.OutboundTransfer>;
  fetchEvent(): Promise<V2MoneyManagementOutboundTransferUpdatedEvent>;
}

/**
 * Occurs when a PayoutIntent transitions into the canceled state.
 */
export interface V2MoneyManagementPayoutIntentCanceledEvent extends EventBase {
  type: 'v2.money_management.payout_intent.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.PayoutIntent>;
}
export interface V2MoneyManagementPayoutIntentCanceledEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.payout_intent.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.PayoutIntent>;
  fetchEvent(): Promise<V2MoneyManagementPayoutIntentCanceledEvent>;
}

/**
 * Occurs when a PayoutIntent is created.
 */
export interface V2MoneyManagementPayoutIntentCreatedEvent extends EventBase {
  type: 'v2.money_management.payout_intent.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.PayoutIntent>;
}
export interface V2MoneyManagementPayoutIntentCreatedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.payout_intent.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.PayoutIntent>;
  fetchEvent(): Promise<V2MoneyManagementPayoutIntentCreatedEvent>;
}

/**
 * Occurs when a PayoutIntent transitions into the pending state.
 */
export interface V2MoneyManagementPayoutIntentPendingEvent extends EventBase {
  type: 'v2.money_management.payout_intent.pending';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.PayoutIntent>;
}
export interface V2MoneyManagementPayoutIntentPendingEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.payout_intent.pending';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.PayoutIntent>;
  fetchEvent(): Promise<V2MoneyManagementPayoutIntentPendingEvent>;
}

/**
 * Occurs when a PayoutIntent transitions into the posted state.
 */
export interface V2MoneyManagementPayoutIntentPostedEvent extends EventBase {
  type: 'v2.money_management.payout_intent.posted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.PayoutIntent>;
}
export interface V2MoneyManagementPayoutIntentPostedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.payout_intent.posted';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.PayoutIntent>;
  fetchEvent(): Promise<V2MoneyManagementPayoutIntentPostedEvent>;
}

/**
 * Occurs when a PayoutIntent transitions into the processing state.
 */
export interface V2MoneyManagementPayoutIntentProcessingEvent
  extends EventBase {
  type: 'v2.money_management.payout_intent.processing';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.PayoutIntent>;
}
export interface V2MoneyManagementPayoutIntentProcessingEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.payout_intent.processing';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.PayoutIntent>;
  fetchEvent(): Promise<V2MoneyManagementPayoutIntentProcessingEvent>;
}

/**
 * Occurs when a PayoutIntent transitions into the requires_action state.
 */
export interface V2MoneyManagementPayoutIntentRequiresActionEvent
  extends EventBase {
  type: 'v2.money_management.payout_intent.requires_action';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.PayoutIntent>;
}
export interface V2MoneyManagementPayoutIntentRequiresActionEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.payout_intent.requires_action';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.PayoutIntent>;
  fetchEvent(): Promise<V2MoneyManagementPayoutIntentRequiresActionEvent>;
}

/**
 * Occurs when a PayoutIntent is updated.
 */
export interface V2MoneyManagementPayoutIntentUpdatedEvent extends EventBase {
  type: 'v2.money_management.payout_intent.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.PayoutIntent>;
}
export interface V2MoneyManagementPayoutIntentUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.payout_intent.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.PayoutIntent>;
  fetchEvent(): Promise<V2MoneyManagementPayoutIntentUpdatedEvent>;
}

/**
 * Occurs when a PayoutMethod is created.
 */
export interface V2MoneyManagementPayoutMethodCreatedEvent extends EventBase {
  type: 'v2.money_management.payout_method.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.PayoutMethod>;
}
export interface V2MoneyManagementPayoutMethodCreatedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.payout_method.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.PayoutMethod>;
  fetchEvent(): Promise<V2MoneyManagementPayoutMethodCreatedEvent>;
}

/**
 * Occurs when a PayoutMethod is updated.
 */
export interface V2MoneyManagementPayoutMethodUpdatedEvent extends EventBase {
  type: 'v2.money_management.payout_method.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.PayoutMethod>;
}
export interface V2MoneyManagementPayoutMethodUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.payout_method.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.PayoutMethod>;
  fetchEvent(): Promise<V2MoneyManagementPayoutMethodUpdatedEvent>;
}

/**
 * Occurs when a ReceivedCredit's funds are received and are available in your balance.
 */
export interface V2MoneyManagementReceivedCreditAvailableEvent
  extends EventBase {
  type: 'v2.money_management.received_credit.available';
  // Retrieves data specific to this event.
  data: V2MoneyManagementReceivedCreditAvailableEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.ReceivedCredit>;
}
export interface V2MoneyManagementReceivedCreditAvailableEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.received_credit.available';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.ReceivedCredit>;
  fetchEvent(): Promise<V2MoneyManagementReceivedCreditAvailableEvent>;
}

export namespace V2MoneyManagementReceivedCreditAvailableEvent {
  export interface Data {
    /**
     * The transaction ID of the received credit.
     */
    transaction_id: string;
  }
}

/**
 * Occurs when a ReceivedCredit is attempted to your balance and fails. See the status_details for more information.
 */
export interface V2MoneyManagementReceivedCreditFailedEvent extends EventBase {
  type: 'v2.money_management.received_credit.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.ReceivedCredit>;
}
export interface V2MoneyManagementReceivedCreditFailedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.received_credit.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.ReceivedCredit>;
  fetchEvent(): Promise<V2MoneyManagementReceivedCreditFailedEvent>;
}

/**
 * Occurs when a ReceivedCredit is reversed, returned to the originator, and deducted from your balance.
 */
export interface V2MoneyManagementReceivedCreditReturnedEvent
  extends EventBase {
  type: 'v2.money_management.received_credit.returned';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.ReceivedCredit>;
}
export interface V2MoneyManagementReceivedCreditReturnedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.received_credit.returned';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.ReceivedCredit>;
  fetchEvent(): Promise<V2MoneyManagementReceivedCreditReturnedEvent>;
}

/**
 * Occurs when a ReceivedCredit succeeds.
 */
export interface V2MoneyManagementReceivedCreditSucceededEvent
  extends EventBase {
  type: 'v2.money_management.received_credit.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.ReceivedCredit>;
}
export interface V2MoneyManagementReceivedCreditSucceededEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.received_credit.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.ReceivedCredit>;
  fetchEvent(): Promise<V2MoneyManagementReceivedCreditSucceededEvent>;
}

/**
 * Occurs when a ReceivedDebit is canceled.
 */
export interface V2MoneyManagementReceivedDebitCanceledEvent extends EventBase {
  type: 'v2.money_management.received_debit.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.ReceivedDebit>;
}
export interface V2MoneyManagementReceivedDebitCanceledEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.received_debit.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.ReceivedDebit>;
  fetchEvent(): Promise<V2MoneyManagementReceivedDebitCanceledEvent>;
}

/**
 * Occurs when a ReceivedDebit fails.
 */
export interface V2MoneyManagementReceivedDebitFailedEvent extends EventBase {
  type: 'v2.money_management.received_debit.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.ReceivedDebit>;
}
export interface V2MoneyManagementReceivedDebitFailedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.received_debit.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.ReceivedDebit>;
  fetchEvent(): Promise<V2MoneyManagementReceivedDebitFailedEvent>;
}

/**
 * Occurs when a ReceivedDebit is set to pending.
 */
export interface V2MoneyManagementReceivedDebitPendingEvent extends EventBase {
  type: 'v2.money_management.received_debit.pending';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.ReceivedDebit>;
}
export interface V2MoneyManagementReceivedDebitPendingEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.received_debit.pending';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.ReceivedDebit>;
  fetchEvent(): Promise<V2MoneyManagementReceivedDebitPendingEvent>;
}

/**
 * Occurs when a ReceivedDebit succeeds.
 */
export interface V2MoneyManagementReceivedDebitSucceededEvent
  extends EventBase {
  type: 'v2.money_management.received_debit.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.ReceivedDebit>;
}
export interface V2MoneyManagementReceivedDebitSucceededEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.received_debit.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.ReceivedDebit>;
  fetchEvent(): Promise<V2MoneyManagementReceivedDebitSucceededEvent>;
}

/**
 * Occurs when a ReceivedDebit is updated.
 */
export interface V2MoneyManagementReceivedDebitUpdatedEvent extends EventBase {
  type: 'v2.money_management.received_debit.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.ReceivedDebit>;
}
export interface V2MoneyManagementReceivedDebitUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.received_debit.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.ReceivedDebit>;
  fetchEvent(): Promise<V2MoneyManagementReceivedDebitUpdatedEvent>;
}

/**
 * Occurs when a RecipientVerification is created.
 */
export interface V2MoneyManagementRecipientVerificationCreatedEvent
  extends EventBase {
  type: 'v2.money_management.recipient_verification.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.RecipientVerification>;
}
export interface V2MoneyManagementRecipientVerificationCreatedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.recipient_verification.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.RecipientVerification>;
  fetchEvent(): Promise<V2MoneyManagementRecipientVerificationCreatedEvent>;
}

/**
 * Occurs when a RecipientVerification is updated.
 */
export interface V2MoneyManagementRecipientVerificationUpdatedEvent
  extends EventBase {
  type: 'v2.money_management.recipient_verification.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.RecipientVerification>;
}
export interface V2MoneyManagementRecipientVerificationUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.recipient_verification.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.RecipientVerification>;
  fetchEvent(): Promise<V2MoneyManagementRecipientVerificationUpdatedEvent>;
}

/**
 * Occurs when a SpendingMandate is successfully canceled.
 */
export interface V2MoneyManagementSpendingMandateCanceledEvent
  extends EventBase {
  type: 'v2.money_management.spending_mandate.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.SpendingMandate>;
}
export interface V2MoneyManagementSpendingMandateCanceledEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.spending_mandate.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.SpendingMandate>;
  fetchEvent(): Promise<V2MoneyManagementSpendingMandateCanceledEvent>;
}

/**
 * Occurs when a SpendingMandate is created, either when a mandate is received from an external
 * party or when a user authorizes a counterparty to pull money from a Financial Account.
 */
export interface V2MoneyManagementSpendingMandateCreatedEvent
  extends EventBase {
  type: 'v2.money_management.spending_mandate.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.SpendingMandate>;
}
export interface V2MoneyManagementSpendingMandateCreatedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.spending_mandate.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.SpendingMandate>;
  fetchEvent(): Promise<V2MoneyManagementSpendingMandateCreatedEvent>;
}

/**
 * Occurs when a SpendingMandate is updated.
 */
export interface V2MoneyManagementSpendingMandateUpdatedEvent
  extends EventBase {
  type: 'v2.money_management.spending_mandate.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.SpendingMandate>;
}
export interface V2MoneyManagementSpendingMandateUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.spending_mandate.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.SpendingMandate>;
  fetchEvent(): Promise<V2MoneyManagementSpendingMandateUpdatedEvent>;
}

/**
 * Occurs when a Transaction is created.
 */
export interface V2MoneyManagementTransactionCreatedEvent extends EventBase {
  type: 'v2.money_management.transaction.created';
  // Retrieves data specific to this event.
  data: V2MoneyManagementTransactionCreatedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.Transaction>;
}
export interface V2MoneyManagementTransactionCreatedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.transaction.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.Transaction>;
  fetchEvent(): Promise<V2MoneyManagementTransactionCreatedEvent>;
}

export namespace V2MoneyManagementTransactionCreatedEvent {
  export interface Data {
    /**
     * Id of the v1 Treasury Transaction corresponding to this Transaction.
     */
    treasury_transaction?: string;

    /**
     * Id of the v1 Transaction corresponding to this Transaction.
     */
    v1_id?: string;
  }
}

/**
 * Occurs when a Transaction is updated.
 */
export interface V2MoneyManagementTransactionUpdatedEvent extends EventBase {
  type: 'v2.money_management.transaction.updated';
  // Retrieves data specific to this event.
  data: V2MoneyManagementTransactionUpdatedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.Transaction>;
}
export interface V2MoneyManagementTransactionUpdatedEventNotification
  extends EventNotificationBase {
  type: 'v2.money_management.transaction.updated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<MoneyManagement.Transaction>;
  fetchEvent(): Promise<V2MoneyManagementTransactionUpdatedEvent>;
}

export namespace V2MoneyManagementTransactionUpdatedEvent {
  export interface Data {
    /**
     * Id of the v1 Treasury Transaction corresponding to this Transaction.
     */
    treasury_transaction?: string;
  }
}

/**
 * Occurs when an Agreement is confirmed by one party.
 */
export interface V2OrchestratedCommerceAgreementConfirmedEvent
  extends EventBase {
  type: 'v2.orchestrated_commerce.agreement.confirmed';
  // Retrieves data specific to this event.
  data: V2OrchestratedCommerceAgreementConfirmedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<OrchestratedCommerce.Agreement>;
}
export interface V2OrchestratedCommerceAgreementConfirmedEventNotification
  extends EventNotificationBase {
  type: 'v2.orchestrated_commerce.agreement.confirmed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<OrchestratedCommerce.Agreement>;
  fetchEvent(): Promise<V2OrchestratedCommerceAgreementConfirmedEvent>;
}

export namespace V2OrchestratedCommerceAgreementConfirmedEvent {
  export interface Data {
    /**
     * The time at which the orchestrator confirmed the agreement.
     */
    orchestrator_confirmed_at: string;

    /**
     * Details about the orchestrator.
     */
    orchestrator_details: Data.OrchestratorDetails;

    /**
     * The time at which the seller confirmed the agreement.
     */
    seller_confirmed_at: string;

    /**
     * Details about the seller.
     */
    seller_details: Data.SellerDetails;
  }

  export namespace Data {
    export interface OrchestratorDetails {
      /**
       * The name of the orchestrator. This can be the name of the agent or the name of the business.
       */
      name: string;

      /**
       * The Network ID of the orchestrator.
       */
      network_business_profile: string;
    }

    export interface SellerDetails {
      /**
       * The Network ID of the seller.
       */
      network_business_profile: string;
    }
  }
}

/**
 * Occurs when an Agreement is created.
 */
export interface V2OrchestratedCommerceAgreementCreatedEvent extends EventBase {
  type: 'v2.orchestrated_commerce.agreement.created';
  // Retrieves data specific to this event.
  data: V2OrchestratedCommerceAgreementCreatedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<OrchestratedCommerce.Agreement>;
}
export interface V2OrchestratedCommerceAgreementCreatedEventNotification
  extends EventNotificationBase {
  type: 'v2.orchestrated_commerce.agreement.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<OrchestratedCommerce.Agreement>;
  fetchEvent(): Promise<V2OrchestratedCommerceAgreementCreatedEvent>;
}

export namespace V2OrchestratedCommerceAgreementCreatedEvent {
  export interface Data {
    /**
     * The time at which the agreement was created.
     */
    created: string;

    /**
     * The party that initiated the agreement.
     */
    initiated_by: Data.InitiatedBy;

    /**
     * Details about the orchestrator.
     */
    orchestrator_details: Data.OrchestratorDetails;

    /**
     * Details about the seller.
     */
    seller_details: Data.SellerDetails;
  }

  export namespace Data {
    export type InitiatedBy = 'orchestrator' | 'seller';

    export interface OrchestratorDetails {
      /**
       * The name of the orchestrator. This can be the name of the agent or the name of the business.
       */
      name: string;

      /**
       * The Network ID of the orchestrator.
       */
      network_business_profile: string;
    }

    export interface SellerDetails {
      /**
       * The Network ID of the seller.
       */
      network_business_profile: string;
    }
  }
}

/**
 * Occurs when an Agreement is partially confirmed (confirmed by one party but not both).
 */
export interface V2OrchestratedCommerceAgreementPartiallyConfirmedEvent
  extends EventBase {
  type: 'v2.orchestrated_commerce.agreement.partially_confirmed';
  // Retrieves data specific to this event.
  data: V2OrchestratedCommerceAgreementPartiallyConfirmedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<OrchestratedCommerce.Agreement>;
}
export interface V2OrchestratedCommerceAgreementPartiallyConfirmedEventNotification
  extends EventNotificationBase {
  type: 'v2.orchestrated_commerce.agreement.partially_confirmed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<OrchestratedCommerce.Agreement>;
  fetchEvent(): Promise<V2OrchestratedCommerceAgreementPartiallyConfirmedEvent>;
}

export namespace V2OrchestratedCommerceAgreementPartiallyConfirmedEvent {
  export interface Data {
    /**
     * The time at which the orchestrator confirmed the agreement.
     */
    orchestrator_confirmed_at: string;

    /**
     * Details about the orchestrator.
     */
    orchestrator_details: Data.OrchestratorDetails;

    /**
     * The time at which the seller confirmed the agreement.
     */
    seller_confirmed_at: string;

    /**
     * Details about the seller.
     */
    seller_details: Data.SellerDetails;
  }

  export namespace Data {
    export interface OrchestratorDetails {
      /**
       * The name of the orchestrator. This can be the name of the agent or the name of the business.
       */
      name: string;

      /**
       * The Network ID of the orchestrator.
       */
      network_business_profile: string;
    }

    export interface SellerDetails {
      /**
       * The Network ID of the seller.
       */
      network_business_profile: string;
    }
  }
}

/**
 * Occurs when an Agreement is terminated.
 */
export interface V2OrchestratedCommerceAgreementTerminatedEvent
  extends EventBase {
  type: 'v2.orchestrated_commerce.agreement.terminated';
  // Retrieves data specific to this event.
  data: V2OrchestratedCommerceAgreementTerminatedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<OrchestratedCommerce.Agreement>;
}
export interface V2OrchestratedCommerceAgreementTerminatedEventNotification
  extends EventNotificationBase {
  type: 'v2.orchestrated_commerce.agreement.terminated';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<OrchestratedCommerce.Agreement>;
  fetchEvent(): Promise<V2OrchestratedCommerceAgreementTerminatedEvent>;
}

export namespace V2OrchestratedCommerceAgreementTerminatedEvent {
  export interface Data {
    /**
     * Details about the orchestrator.
     */
    orchestrator_details: Data.OrchestratorDetails;

    /**
     * Details about the seller.
     */
    seller_details: Data.SellerDetails;

    /**
     * The time at which the agreement was terminated.
     */
    terminated_at: string;

    /**
     * The party that terminated the agreement.
     */
    terminated_by: Data.TerminatedBy;
  }

  export namespace Data {
    export interface OrchestratorDetails {
      /**
       * The name of the orchestrator. This can be the name of the agent or the name of the business.
       */
      name: string;

      /**
       * The Network ID of the orchestrator.
       */
      network_business_profile: string;
    }

    export interface SellerDetails {
      /**
       * The Network ID of the seller.
       */
      network_business_profile: string;
    }

    export type TerminatedBy = 'orchestrator' | 'seller';
  }
}

/**
 * Sent after a failed attempt if there are still retries available on the OffSessionPayment.
 */
export interface V2PaymentsOffSessionPaymentAttemptFailedEvent
  extends EventBase {
  type: 'v2.payments.off_session_payment.attempt_failed';
  // Retrieves data specific to this event.
  data: V2PaymentsOffSessionPaymentAttemptFailedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Payments.OffSessionPayment>;
}
export interface V2PaymentsOffSessionPaymentAttemptFailedEventNotification
  extends EventNotificationBase {
  type: 'v2.payments.off_session_payment.attempt_failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Payments.OffSessionPayment>;
  fetchEvent(): Promise<V2PaymentsOffSessionPaymentAttemptFailedEvent>;
}

export namespace V2PaymentsOffSessionPaymentAttemptFailedEvent {
  export interface Data {
    /**
     * The ID of the payment attempt record associated with this failed attempt.
     */
    payment_attempt_record: string;
  }
}

/**
 * Sent when our internal scheduling system kicks off an attempt, whether it's a
 * retry or an initial attempt.
 */
export interface V2PaymentsOffSessionPaymentAttemptStartedEvent
  extends EventBase {
  type: 'v2.payments.off_session_payment.attempt_started';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Payments.OffSessionPayment>;
}
export interface V2PaymentsOffSessionPaymentAttemptStartedEventNotification
  extends EventNotificationBase {
  type: 'v2.payments.off_session_payment.attempt_started';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Payments.OffSessionPayment>;
  fetchEvent(): Promise<V2PaymentsOffSessionPaymentAttemptStartedEvent>;
}

/**
 * Sent immediately following a user's call to the Off-Session Payments cancel endpoint.
 */
export interface V2PaymentsOffSessionPaymentCanceledEvent extends EventBase {
  type: 'v2.payments.off_session_payment.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Payments.OffSessionPayment>;
}
export interface V2PaymentsOffSessionPaymentCanceledEventNotification
  extends EventNotificationBase {
  type: 'v2.payments.off_session_payment.canceled';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Payments.OffSessionPayment>;
  fetchEvent(): Promise<V2PaymentsOffSessionPaymentCanceledEvent>;
}

/**
 * Sent immediately following a user's call to the Off-Session Payments create endpoint.
 */
export interface V2PaymentsOffSessionPaymentCreatedEvent extends EventBase {
  type: 'v2.payments.off_session_payment.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Payments.OffSessionPayment>;
}
export interface V2PaymentsOffSessionPaymentCreatedEventNotification
  extends EventNotificationBase {
  type: 'v2.payments.off_session_payment.created';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Payments.OffSessionPayment>;
  fetchEvent(): Promise<V2PaymentsOffSessionPaymentCreatedEvent>;
}

/**
 * Sent after a failed authorization if there are no retries remaining, or if the failure is unretryable.
 */
export interface V2PaymentsOffSessionPaymentFailedEvent extends EventBase {
  type: 'v2.payments.off_session_payment.failed';
  // Retrieves data specific to this event.
  data: V2PaymentsOffSessionPaymentFailedEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Payments.OffSessionPayment>;
}
export interface V2PaymentsOffSessionPaymentFailedEventNotification
  extends EventNotificationBase {
  type: 'v2.payments.off_session_payment.failed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Payments.OffSessionPayment>;
  fetchEvent(): Promise<V2PaymentsOffSessionPaymentFailedEvent>;
}

export namespace V2PaymentsOffSessionPaymentFailedEvent {
  export interface Data {
    /**
     * The ID of the payment attempt record associated with this terminal failure. Equal to the `latest_payment_attempt_record` on the Off-Session Payment object.
     */
    payment_attempt_record: string;
  }
}

/**
 * Sent immediately following a user's call to the Off-Session Payments pause endpoint.
 */
export interface V2PaymentsOffSessionPaymentPausedEvent extends EventBase {
  type: 'v2.payments.off_session_payment.paused';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Payments.OffSessionPayment>;
}
export interface V2PaymentsOffSessionPaymentPausedEventNotification
  extends EventNotificationBase {
  type: 'v2.payments.off_session_payment.paused';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Payments.OffSessionPayment>;
  fetchEvent(): Promise<V2PaymentsOffSessionPaymentPausedEvent>;
}

/**
 * Sent immediately following a user's call to the Off-Session Payments resume endpoint.
 */
export interface V2PaymentsOffSessionPaymentResumedEvent extends EventBase {
  type: 'v2.payments.off_session_payment.resumed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Payments.OffSessionPayment>;
}
export interface V2PaymentsOffSessionPaymentResumedEventNotification
  extends EventNotificationBase {
  type: 'v2.payments.off_session_payment.resumed';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Payments.OffSessionPayment>;
  fetchEvent(): Promise<V2PaymentsOffSessionPaymentResumedEvent>;
}

/**
 * Sent immediately after a successful authorization.
 */
export interface V2PaymentsOffSessionPaymentSucceededEvent extends EventBase {
  type: 'v2.payments.off_session_payment.succeeded';
  // Retrieves data specific to this event.
  data: V2PaymentsOffSessionPaymentSucceededEvent.Data;
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Payments.OffSessionPayment>;
}
export interface V2PaymentsOffSessionPaymentSucceededEventNotification
  extends EventNotificationBase {
  type: 'v2.payments.off_session_payment.succeeded';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Payments.OffSessionPayment>;
  fetchEvent(): Promise<V2PaymentsOffSessionPaymentSucceededEvent>;
}

export namespace V2PaymentsOffSessionPaymentSucceededEvent {
  export interface Data {
    /**
     * The ID of the payment attempt record associated with this successful attempt.
     */
    payment_attempt_record: string;
  }
}

/**
 * Occurs when all requested signals for an account evaluation are complete.
 */
export interface V2SignalsAccountEvaluationCompleteEvent extends EventBase {
  type: 'v2.signals.account_evaluation.complete';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Signals.AccountEvaluation>;
}
export interface V2SignalsAccountEvaluationCompleteEventNotification
  extends EventNotificationBase {
  type: 'v2.signals.account_evaluation.complete';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Signals.AccountEvaluation>;
  fetchEvent(): Promise<V2SignalsAccountEvaluationCompleteEvent>;
}

/**
 * Occurs when a fraudulent merchant signal is ready for an account.
 */
export interface V2SignalsAccountSignalFraudulentMerchantReadyEvent
  extends EventBase {
  type: 'v2.signals.account_signal.fraudulent_merchant_ready';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Signals.AccountSignal>;
}
export interface V2SignalsAccountSignalFraudulentMerchantReadyEventNotification
  extends EventNotificationBase {
  type: 'v2.signals.account_signal.fraudulent_merchant_ready';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Signals.AccountSignal>;
  fetchEvent(): Promise<V2SignalsAccountSignalFraudulentMerchantReadyEvent>;
}

/**
 * Occurs when a fraudulent website signal is ready for an account.
 */
export interface V2SignalsAccountSignalFraudulentWebsiteReadyEvent
  extends EventBase {
  type: 'v2.signals.account_signal.fraudulent_website_ready';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Signals.AccountSignal>;
}
export interface V2SignalsAccountSignalFraudulentWebsiteReadyEventNotification
  extends EventNotificationBase {
  type: 'v2.signals.account_signal.fraudulent_website_ready';
  // Object containing the reference to API resource relevant to the event.
  related_object: V2.Core.Events.RelatedObject;
  // Retrieves the object associated with the event.
  fetchRelatedObject(): Promise<Signals.AccountSignal>;
  fetchEvent(): Promise<V2SignalsAccountSignalFraudulentWebsiteReadyEvent>;
}

export declare namespace Events {
  export {
    UnknownEventNotification,
    V1AccountApplicationAuthorizedEvent,
    V1AccountApplicationDeauthorizedEvent,
    V1AccountBusinessTypeChangedEvent,
    V1AccountDetailsSubmittedEvent,
    V1AccountExternalAccountCreatedEvent,
    V1AccountExternalAccountDefaultForCurrencyChangedEvent,
    V1AccountExternalAccountDeletedEvent,
    V1AccountExternalAccountErroredEvent,
    V1AccountExternalAccountPayoutMethodAddedEvent,
    V1AccountExternalAccountPayoutMethodRemovedEvent,
    V1AccountExternalAccountTokenizedAccountNumberDeactivatedEvent,
    V1AccountExternalAccountUpdatedEvent,
    V1AccountExternalAccountVerificationFailedEvent,
    V1AccountRequirementsChangedEvent,
    V1AccountTosAcceptanceChangedEvent,
    V1AccountUpdatedEvent,
    V1ApplicationFeeCreatedEvent,
    V1ApplicationFeeRefundUpdatedEvent,
    V1ApplicationFeeRefundedEvent,
    V1AppsInstallCreatedEvent,
    V1AppsInstallDeletedEvent,
    V1AppsInstallUpdatedEvent,
    V1BalanceAvailableEvent,
    V1BalanceSettingsUpdatedEvent,
    V1BillingAlertTriggeredEvent,
    V1BillingCreditBalanceTransactionCreatedEvent,
    V1BillingCreditGrantCreatedEvent,
    V1BillingCreditGrantExpiresAtChangedEvent,
    V1BillingCreditGrantUpdatedEvent,
    V1BillingCreditGrantVoidedEvent,
    V1BillingMeterCreatedEvent,
    V1BillingMeterDeactivatedEvent,
    V1BillingMeterErrorReportTriggeredEvent,
    V1BillingMeterNoMeterFoundEvent,
    V1BillingMeterReactivatedEvent,
    V1BillingMeterUpdatedEvent,
    V1BillingPortalConfigurationCreatedEvent,
    V1BillingPortalConfigurationDeactivatedEvent,
    V1BillingPortalConfigurationFeaturesChangedEvent,
    V1BillingPortalConfigurationReactivatedEvent,
    V1BillingPortalConfigurationUpdatedEvent,
    V1BillingPortalSessionCreatedEvent,
    V1CapabilityActiveEvent,
    V1CapabilityInactiveEvent,
    V1CapabilityRequirementsChangedEvent,
    V1CapabilityUnrequestedEvent,
    V1CapabilityUpdatedEvent,
    V1CashBalanceFundsAvailableEvent,
    V1ChargeBalanceTransactionCreatedEvent,
    V1ChargeCapturedEvent,
    V1ChargeDisputeAppealNeedsResponseEvent,
    V1ChargeDisputeAppealUnderReviewEvent,
    V1ChargeDisputeClosedEvent,
    V1ChargeDisputeCreatedEvent,
    V1ChargeDisputeEnhancedEligibilityChangedEvent,
    V1ChargeDisputeEvidenceDueByChangedEvent,
    V1ChargeDisputeFundsReinstatedEvent,
    V1ChargeDisputeFundsWithdrawnEvent,
    V1ChargeDisputeLostEvent,
    V1ChargeDisputeNeedsResponseEvent,
    V1ChargeDisputePreventedEvent,
    V1ChargeDisputeSmartDisputesAvailableEvent,
    V1ChargeDisputeSmartDisputesRequiresEvidenceEvent,
    V1ChargeDisputeSmartDisputesUnavailableEvent,
    V1ChargeDisputeUnderReviewEvent,
    V1ChargeDisputeUpdatedEvent,
    V1ChargeDisputeWarningClosedEvent,
    V1ChargeDisputeWarningNeedsResponseEvent,
    V1ChargeDisputeWarningUnderReviewEvent,
    V1ChargeDisputeWonEvent,
    V1ChargeDisputedEvent,
    V1ChargeExpiredEvent,
    V1ChargeFailedEvent,
    V1ChargeFraudDetailsUpdatedEvent,
    V1ChargePendingEvent,
    V1ChargeReauthorizationFailedEvent,
    V1ChargeReauthorizationSucceededEvent,
    V1ChargeRefundUpdatedEvent,
    V1ChargeRefundedEvent,
    V1ChargeSucceededEvent,
    V1ChargeUpdatedEvent,
    V1CheckoutSessionAsyncPaymentFailedEvent,
    V1CheckoutSessionAsyncPaymentSucceededEvent,
    V1CheckoutSessionCompletedEvent,
    V1CheckoutSessionCreatedEvent,
    V1CheckoutSessionExpiredEvent,
    V1ClimateOrderCanceledEvent,
    V1ClimateOrderCreatedEvent,
    V1ClimateOrderDelayedEvent,
    V1ClimateOrderDeliveredEvent,
    V1ClimateOrderProductSubstitutedEvent,
    V1ClimateProductCreatedEvent,
    V1ClimateProductPricingUpdatedEvent,
    V1CouponCreatedEvent,
    V1CouponDeletedEvent,
    V1CouponUpdatedEvent,
    V1CreditNoteCreatedEvent,
    V1CreditNoteUpdatedEvent,
    V1CreditNoteVoidedEvent,
    V1CustomerAddressChangedEvent,
    V1CustomerCreatedEvent,
    V1CustomerDefaultSourceChangedEvent,
    V1CustomerDeletedEvent,
    V1CustomerDelinquentEvent,
    V1CustomerDiscountCreatedEvent,
    V1CustomerDiscountDeletedEvent,
    V1CustomerDiscountSourceChangedEvent,
    V1CustomerDiscountUpdatedEvent,
    V1CustomerInvoiceSettingsChangedEvent,
    V1CustomerNoLongerDelinquentEvent,
    V1CustomerNoLongerTaxExemptEvent,
    V1CustomerSourceErroredEvent,
    V1CustomerSourceExpirationChangedEvent,
    V1CustomerSourceTokenizedAccountNumberDeactivatedEvent,
    V1CustomerSourceValidatedEvent,
    V1CustomerSourceVerificationFailedEvent,
    V1CustomerSourceVerifiedEvent,
    V1CustomerSubscriptionActiveEvent,
    V1CustomerSubscriptionCancelAtChangedEvent,
    V1CustomerSubscriptionCreatedEvent,
    V1CustomerSubscriptionDefaultPaymentMethodChangedEvent,
    V1CustomerSubscriptionDeletedEvent,
    V1CustomerSubscriptionIncompleteEvent,
    V1CustomerSubscriptionIncompleteExpiredEvent,
    V1CustomerSubscriptionItemAddedEvent,
    V1CustomerSubscriptionItemPriceChangedEvent,
    V1CustomerSubscriptionItemQuantityChangedEvent,
    V1CustomerSubscriptionItemRemovedEvent,
    V1CustomerSubscriptionItemTaxRatesChangedEvent,
    V1CustomerSubscriptionPastDueEvent,
    V1CustomerSubscriptionPausedEvent,
    V1CustomerSubscriptionPendingUpdateAppliedEvent,
    V1CustomerSubscriptionPendingUpdateExpiredEvent,
    V1CustomerSubscriptionResumedEvent,
    V1CustomerSubscriptionTrialEndChangedEvent,
    V1CustomerSubscriptionTrialWillEndEvent,
    V1CustomerSubscriptionTrialingEvent,
    V1CustomerSubscriptionUnpaidEvent,
    V1CustomerSubscriptionUpdatedEvent,
    V1CustomerTaxExemptEvent,
    V1CustomerTaxExemptReverseEvent,
    V1CustomerTaxIdCreatedEvent,
    V1CustomerTaxIdDeletedEvent,
    V1CustomerTaxIdUnavailableEvent,
    V1CustomerTaxIdUnverifiedEvent,
    V1CustomerTaxIdUpdatedEvent,
    V1CustomerTaxIdVerifiedEvent,
    V1CustomerUpdatedEvent,
    V1CustomerCashBalanceTransactionCreatedEvent,
    V1EntitlementsActiveEntitlementSummaryEntitlementAddedEvent,
    V1EntitlementsActiveEntitlementSummaryEntitlementRemovedEvent,
    V1EntitlementsActiveEntitlementSummaryUpdatedEvent,
    V1FileCreatedEvent,
    V1FinancialConnectionsAccountAccountNumbersUpdatedEvent,
    V1FinancialConnectionsAccountBalanceRefreshFailedEvent,
    V1FinancialConnectionsAccountBalanceRefreshSucceededEvent,
    V1FinancialConnectionsAccountCreatedEvent,
    V1FinancialConnectionsAccountDeactivatedEvent,
    V1FinancialConnectionsAccountDisconnectedEvent,
    V1FinancialConnectionsAccountExpectedDeactivationDateUpdatedEvent,
    V1FinancialConnectionsAccountInferredBalancesRefreshFailedEvent,
    V1FinancialConnectionsAccountInferredBalancesRefreshSucceededEvent,
    V1FinancialConnectionsAccountOwnershipRefreshFailedEvent,
    V1FinancialConnectionsAccountOwnershipRefreshSucceededEvent,
    V1FinancialConnectionsAccountReactivatedEvent,
    V1FinancialConnectionsAccountRefreshedBalanceEvent,
    V1FinancialConnectionsAccountRefreshedOwnershipEvent,
    V1FinancialConnectionsAccountRefreshedTransactionsEvent,
    V1FinancialConnectionsAccountRiskIntelligenceRefreshFailedEvent,
    V1FinancialConnectionsAccountRiskIntelligenceRefreshSucceededEvent,
    V1FinancialConnectionsAccountSupportedPaymentMethodTypesUpdatedEvent,
    V1FinancialConnectionsAccountTransactionsRefreshFailedEvent,
    V1FinancialConnectionsAccountTransactionsRefreshSucceededEvent,
    V1FinancialConnectionsAccountUpcomingAccountNumberExpiryEvent,
    V1FinancialConnectionsAccountUpcomingDeactivationEvent,
    V1IdentityVerificationSessionCanceledEvent,
    V1IdentityVerificationSessionCreatedEvent,
    V1IdentityVerificationSessionProcessingEvent,
    V1IdentityVerificationSessionRedactedEvent,
    V1IdentityVerificationSessionRequiresInputEvent,
    V1IdentityVerificationSessionVerifiedEvent,
    V1InvoiceCreatedEvent,
    V1InvoiceDeletedEvent,
    V1InvoiceDiscountAddedEvent,
    V1InvoiceDiscountRemovedEvent,
    V1InvoiceFinalizationFailedEvent,
    V1InvoiceFinalizedEvent,
    V1InvoiceLineItemAddedEvent,
    V1InvoiceLineItemPricingChangedEvent,
    V1InvoiceLineItemQuantityChangedEvent,
    V1InvoiceLineItemRemovedEvent,
    V1InvoiceMarkedUncollectibleEvent,
    V1InvoiceOverdueEvent,
    V1InvoiceOverpaidEvent,
    V1InvoicePaidEvent,
    V1InvoicePaymentActionRequiredEvent,
    V1InvoicePaymentAttemptRequiredEvent,
    V1InvoicePaymentFailedEvent,
    V1InvoicePaymentSucceededEvent,
    V1InvoiceSentEvent,
    V1InvoiceUpcomingEvent,
    V1InvoiceUpdatedEvent,
    V1InvoiceVoidedEvent,
    V1InvoiceWillBeDueEvent,
    V1InvoicePaymentCanceledEvent,
    V1InvoicePaymentOpenEvent,
    V1InvoicePaymentPaidEvent,
    V1InvoiceitemAmountChangedEvent,
    V1InvoiceitemCreatedEvent,
    V1InvoiceitemDeletedEvent,
    V1InvoiceitemDiscountAddedEvent,
    V1InvoiceitemDiscountRemovedEvent,
    V1IssuingAuthorizationClosedEvent,
    V1IssuingAuthorizationCreatedEvent,
    V1IssuingAuthorizationExpiredEvent,
    V1IssuingAuthorizationReversedEvent,
    V1IssuingAuthorizationUpdatedEvent,
    V1IssuingCardActivatedEvent,
    V1IssuingCardCanceledEvent,
    V1IssuingCardCardDeliveredEvent,
    V1IssuingCardCardDeliveryFailedEvent,
    V1IssuingCardCardReturnedEvent,
    V1IssuingCardCardShippedEvent,
    V1IssuingCardCreatedEvent,
    V1IssuingCardDeactivatedEvent,
    V1IssuingCardOfflinePinActiveEvent,
    V1IssuingCardOfflinePinBlockedEvent,
    V1IssuingCardOfflinePinUpdatingEvent,
    V1IssuingCardOnlinePinActiveEvent,
    V1IssuingCardOnlinePinBlockedEvent,
    V1IssuingCardReplacedEvent,
    V1IssuingCardUpdatedEvent,
    V1IssuingCardholderActivatedEvent,
    V1IssuingCardholderBillingAddressChangedEvent,
    V1IssuingCardholderBlockedEvent,
    V1IssuingCardholderCreatedEvent,
    V1IssuingCardholderDeactivatedEvent,
    V1IssuingCardholderRequirementsChangedEvent,
    V1IssuingCardholderSpendingControlsChangedEvent,
    V1IssuingCardholderUpdatedEvent,
    V1IssuingDisputeClosedEvent,
    V1IssuingDisputeCreatedEvent,
    V1IssuingDisputeExpiredEvent,
    V1IssuingDisputeFundsReinstatedEvent,
    V1IssuingDisputeFundsRescindedEvent,
    V1IssuingDisputeLostEvent,
    V1IssuingDisputeSubmittedEvent,
    V1IssuingDisputeUpdatedEvent,
    V1IssuingDisputeWonEvent,
    V1IssuingPersonalizationDesignActivatedEvent,
    V1IssuingPersonalizationDesignCreatedEvent,
    V1IssuingPersonalizationDesignDeactivatedEvent,
    V1IssuingPersonalizationDesignRejectedEvent,
    V1IssuingPersonalizationDesignUpdatedEvent,
    V1IssuingTokenActivatedEvent,
    V1IssuingTokenCreatedEvent,
    V1IssuingTokenDeletedEvent,
    V1IssuingTokenMigratedEvent,
    V1IssuingTokenSuspendedEvent,
    V1IssuingTokenUpdatedEvent,
    V1IssuingTransactionCreatedEvent,
    V1IssuingTransactionDisputeLinkedEvent,
    V1IssuingTransactionPurchaseDetailsReceiptUpdatedEvent,
    V1IssuingTransactionUpdatedEvent,
    V1MandateActiveEvent,
    V1MandateInactiveEvent,
    V1MandatePendingEvent,
    V1MandateUpdatedEvent,
    V1PaymentAttemptRecordEntryAnomalousGuaranteedEvent,
    V1PaymentAttemptRecordEntryAuthenticatedEvent,
    V1PaymentAttemptRecordEntryAuthorizedEvent,
    V1PaymentAttemptRecordEntryCanceledEvent,
    V1PaymentAttemptRecordEntryCaptureInitiatedEvent,
    V1PaymentAttemptRecordEntryCaptureSettledEvent,
    V1PaymentAttemptRecordEntryFailedEvent,
    V1PaymentAttemptRecordEntryGuaranteedEvent,
    V1PaymentAttemptRecordEntryInitiatedEvent,
    V1PaymentAttemptRecordEntryRefundFailedEvent,
    V1PaymentAttemptRecordEntryRefundInitiatedEvent,
    V1PaymentAttemptRecordEntryRefundedEvent,
    V1PaymentIntentAmountCapturableUpdatedEvent,
    V1PaymentIntentCanceledEvent,
    V1PaymentIntentCreatedEvent,
    V1PaymentIntentPartiallyFundedEvent,
    V1PaymentIntentPaymentFailedEvent,
    V1PaymentIntentProcessingEvent,
    V1PaymentIntentRequiresActionEvent,
    V1PaymentIntentRequiresCaptureEvent,
    V1PaymentIntentRequiresReauthorizationEvent,
    V1PaymentIntentSucceededEvent,
    V1PaymentLinkActivatedEvent,
    V1PaymentLinkCreatedEvent,
    V1PaymentLinkDeactivatedEvent,
    V1PaymentLinkUpdatedEvent,
    V1PaymentMethodAllowRedisplayChangedEvent,
    V1PaymentMethodAttachedEvent,
    V1PaymentMethodAutomaticallyUpdatedEvent,
    V1PaymentMethodCreatedEvent,
    V1PaymentMethodDetachedEvent,
    V1PaymentMethodUpdatedEvent,
    V1PayoutCanceledEvent,
    V1PayoutCreatedEvent,
    V1PayoutFailedEvent,
    V1PayoutInTransitEvent,
    V1PayoutPaidEvent,
    V1PayoutReconciliationCompletedEvent,
    V1PayoutUpdatedEvent,
    V1PersonAddressChangedEvent,
    V1PersonCreatedEvent,
    V1PersonDeletedEvent,
    V1PersonIdNumberChangedEvent,
    V1PersonRelationshipChangedEvent,
    V1PersonRequirementsChangedEvent,
    V1PersonUpdatedEvent,
    V1PlanCreatedEvent,
    V1PlanDeletedEvent,
    V1PlanUpdatedEvent,
    V1PriceActivatedEvent,
    V1PriceCreatedEvent,
    V1PriceDeactivatedEvent,
    V1PriceDeletedEvent,
    V1PriceLookupKeyChangedEvent,
    V1PriceTaxBehaviorChangedEvent,
    V1PriceUpdatedEvent,
    V1ProductActivatedEvent,
    V1ProductCreatedEvent,
    V1ProductDeactivatedEvent,
    V1ProductDefaultPriceChangedEvent,
    V1ProductDeletedEvent,
    V1ProductTaxCodeChangedEvent,
    V1ProductUpdatedEvent,
    V1PromotionCodeCreatedEvent,
    V1PromotionCodeFullyRedeemedEvent,
    V1PromotionCodeUpdatedEvent,
    V1QuoteAcceptedEvent,
    V1QuoteCanceledEvent,
    V1QuoteCreatedEvent,
    V1QuoteFinalizedEvent,
    V1RadarEarlyFraudWarningActionableChangedEvent,
    V1RadarEarlyFraudWarningCreatedEvent,
    V1RadarEarlyFraudWarningUpdatedEvent,
    V1RefundCanceledEvent,
    V1RefundCreatedEvent,
    V1RefundFailedEvent,
    V1RefundPendingEvent,
    V1RefundRequiresActionEvent,
    V1RefundSucceededEvent,
    V1RefundUpdatedEvent,
    V1ReportingReportTypeDataAvailableEvent,
    V1ReserveHoldReleaseScheduleChangedEvent,
    V1ReservePlanPercentChangedEvent,
    V1ReviewApprovedEvent,
    V1ReviewClosedEvent,
    V1ReviewOpenedEvent,
    V1SetupIntentCanceledEvent,
    V1SetupIntentCreatedEvent,
    V1SetupIntentProcessingEvent,
    V1SetupIntentRequiresActionEvent,
    V1SetupIntentRequiresConfirmationEvent,
    V1SetupIntentRequiresPaymentMethodEvent,
    V1SetupIntentSetupFailedEvent,
    V1SetupIntentSucceededEvent,
    V1SigmaScheduledQueryRunCreatedEvent,
    V1SourceCanceledEvent,
    V1SourceChargeableEvent,
    V1SourceConsumedEvent,
    V1SourceFailedEvent,
    V1SourceMandateNotificationPendingEvent,
    V1SourceMandateNotificationSubmittedEvent,
    V1SourceMandateRevokedEvent,
    V1SourcePendingEvent,
    V1SourceRefundAttributesRequiredEvent,
    V1SourceTransactionFailedEvent,
    V1SourceTransactionPendingEvent,
    V1SourceTransactionSucceededEvent,
    V1SubscriptionScheduleAbortedEvent,
    V1SubscriptionScheduleCanceledEvent,
    V1SubscriptionScheduleCompletedEvent,
    V1SubscriptionScheduleCreatedEvent,
    V1SubscriptionScheduleExpiringEvent,
    V1SubscriptionSchedulePhaseAddedEvent,
    V1SubscriptionSchedulePhaseDefaultTaxRatesChangedEvent,
    V1SubscriptionSchedulePhaseEndDateChangedEvent,
    V1SubscriptionSchedulePhaseRemovedEvent,
    V1SubscriptionSchedulePhaseStartedEvent,
    V1SubscriptionSchedulePhaseTrialEndChangedEvent,
    V1SubscriptionScheduleReleasedEvent,
    V1SubscriptionScheduleUpdatedEvent,
    V1TaxSettingsActiveEvent,
    V1TaxSettingsPendingEvent,
    V1TaxSettingsUpdatedEvent,
    V1TaxRateActivatedEvent,
    V1TaxRateCreatedEvent,
    V1TaxRateDeactivatedEvent,
    V1TaxRateUpdatedEvent,
    V1TerminalReaderActionFailedEvent,
    V1TerminalReaderActionSucceededEvent,
    V1TerminalReaderActionUpdatedEvent,
    V1TestHelpersTestClockAdvancingEvent,
    V1TestHelpersTestClockCreatedEvent,
    V1TestHelpersTestClockDeletedEvent,
    V1TestHelpersTestClockInternalFailureEvent,
    V1TestHelpersTestClockReadyEvent,
    V1TopupCanceledEvent,
    V1TopupCreatedEvent,
    V1TopupFailedEvent,
    V1TopupReversedEvent,
    V1TopupSucceededEvent,
    V1TransferCreatedEvent,
    V1TransferReversedEvent,
    V1TransferUpdatedEvent,
    V1TreasuryReceivedDebitFailedEvent,
    V1TreasuryReceivedDebitSucceededEvent,
    V2BillingContractActivatedEvent,
    V2BillingContractCanceledEvent,
    V2BillingContractCancellationScheduledEvent,
    V2BillingContractCancellationUnscheduledEvent,
    V2BillingContractCollectionBlockedEvent,
    V2BillingContractCollectionCurrentEvent,
    V2BillingContractCollectionPastDueEvent,
    V2BillingContractCollectionUnpaidEvent,
    V2BillingContractCreatedEvent,
    V2BillingContractEndedEvent,
    V2BillingContractUpdatedEvent,
    V2BillingContractTermCreatedEvent,
    V2BillingContractTermDeletedEvent,
    V2BillingContractTermPricingOverrideEndedEvent,
    V2BillingContractTermPricingOverrideStartedEvent,
    V2BillingContractTermRecurringPriceEndedEvent,
    V2BillingContractTermRecurringPriceStartedEvent,
    V2BillingContractTermScheduledFeeServicePeriodEndedEvent,
    V2BillingContractTermScheduledFeeServicePeriodStartedEvent,
    V2BillingContractTermTimeCommitmentEndedEvent,
    V2BillingContractTermTimeCommitmentRenewedEvent,
    V2BillingContractTermTimeCommitmentStartedEvent,
    V2BillingContractTermUpdatedEvent,
    V2CommerceProductCatalogImportsFailedEvent,
    V2CommerceProductCatalogImportsProcessingEvent,
    V2CommerceProductCatalogImportsSucceededEvent,
    V2CommerceProductCatalogImportsSucceededWithErrorsEvent,
    V2CoreAccountClosedEvent,
    V2CoreAccountConnectedEvent,
    V2CoreAccountCreatedEvent,
    V2CoreAccountDisconnectedEvent,
    V2CoreAccountUpdatedEvent,
    V2CoreAccountIncludingConfigurationCustomerCapabilityStatusUpdatedEvent,
    V2CoreAccountIncludingConfigurationCustomerUpdatedEvent,
    V2CoreAccountIncludingConfigurationMerchantCapabilityStatusUpdatedEvent,
    V2CoreAccountIncludingConfigurationMerchantUpdatedEvent,
    V2CoreAccountIncludingConfigurationMoneyManagerCapabilityStatusUpdatedEvent,
    V2CoreAccountIncludingConfigurationMoneyManagerUpdatedEvent,
    V2CoreAccountIncludingConfigurationRecipientCapabilityStatusUpdatedEvent,
    V2CoreAccountIncludingConfigurationRecipientUpdatedEvent,
    V2CoreAccountIncludingDefaultsUpdatedEvent,
    V2CoreAccountIncludingFutureRequirementsUpdatedEvent,
    V2CoreAccountIncludingIdentityUpdatedEvent,
    V2CoreAccountIncludingRequirementsUpdatedEvent,
    V2CoreAccountLinkReturnedEvent,
    V2CoreAccountPersonCreatedEvent,
    V2CoreAccountPersonDeletedEvent,
    V2CoreAccountPersonUpdatedEvent,
    V2CoreApprovalRequestApprovedEvent,
    V2CoreApprovalRequestCanceledEvent,
    V2CoreApprovalRequestCreatedEvent,
    V2CoreApprovalRequestExpiredEvent,
    V2CoreApprovalRequestFailedEvent,
    V2CoreApprovalRequestRejectedEvent,
    V2CoreApprovalRequestSucceededEvent,
    V2CoreBatchJobBatchFailedEvent,
    V2CoreBatchJobCanceledEvent,
    V2CoreBatchJobCompletedEvent,
    V2CoreBatchJobCreatedEvent,
    V2CoreBatchJobReadyForUploadEvent,
    V2CoreBatchJobTimeoutEvent,
    V2CoreBatchJobUpdatedEvent,
    V2CoreBatchJobUploadTimeoutEvent,
    V2CoreBatchJobValidatingEvent,
    V2CoreBatchJobValidationFailedEvent,
    V2CoreClaimableSandboxClaimedEvent,
    V2CoreClaimableSandboxCreatedEvent,
    V2CoreClaimableSandboxExpiredEvent,
    V2CoreClaimableSandboxExpiringEvent,
    V2CoreClaimableSandboxUpdatedEvent,
    V2CoreEventDestinationPingEvent,
    V2CoreHealthEventGenerationFailureResolvedEvent,
    V2DataQueryRunCreatedEvent,
    V2DataQueryRunFailedEvent,
    V2DataQueryRunSucceededEvent,
    V2DataQueryRunUpdatedEvent,
    V2DataReportRunCreatedEvent,
    V2DataReportRunFailedEvent,
    V2DataReportRunSucceededEvent,
    V2DataReportRunUpdatedEvent,
    V2DataReportingQueryRunCreatedEvent,
    V2DataReportingQueryRunFailedEvent,
    V2DataReportingQueryRunSucceededEvent,
    V2DataReportingQueryRunUpdatedEvent,
    V2ExtendWorkflowRunFailedEvent,
    V2ExtendWorkflowRunStartedEvent,
    V2ExtendWorkflowRunSucceededEvent,
    V2MoneyManagementAdjustmentCreatedEvent,
    V2MoneyManagementFinancialAccountCreatedEvent,
    V2MoneyManagementFinancialAccountUpdatedEvent,
    V2MoneyManagementFinancialAddressActivatedEvent,
    V2MoneyManagementFinancialAddressFailedEvent,
    V2MoneyManagementInboundTransferAvailableEvent,
    V2MoneyManagementInboundTransferBankDebitFailedEvent,
    V2MoneyManagementInboundTransferBankDebitProcessingEvent,
    V2MoneyManagementInboundTransferBankDebitQueuedEvent,
    V2MoneyManagementInboundTransferBankDebitReturnedEvent,
    V2MoneyManagementInboundTransferBankDebitSucceededEvent,
    V2MoneyManagementOutboundPaymentCanceledEvent,
    V2MoneyManagementOutboundPaymentCreatedEvent,
    V2MoneyManagementOutboundPaymentFailedEvent,
    V2MoneyManagementOutboundPaymentPostedEvent,
    V2MoneyManagementOutboundPaymentReturnedEvent,
    V2MoneyManagementOutboundPaymentUnderReviewEvent,
    V2MoneyManagementOutboundPaymentUpdatedEvent,
    V2MoneyManagementOutboundTransferCanceledEvent,
    V2MoneyManagementOutboundTransferCreatedEvent,
    V2MoneyManagementOutboundTransferFailedEvent,
    V2MoneyManagementOutboundTransferPostedEvent,
    V2MoneyManagementOutboundTransferReturnedEvent,
    V2MoneyManagementOutboundTransferUnderReviewEvent,
    V2MoneyManagementOutboundTransferUpdatedEvent,
    V2MoneyManagementPayoutIntentCanceledEvent,
    V2MoneyManagementPayoutIntentCreatedEvent,
    V2MoneyManagementPayoutIntentPendingEvent,
    V2MoneyManagementPayoutIntentPostedEvent,
    V2MoneyManagementPayoutIntentProcessingEvent,
    V2MoneyManagementPayoutIntentRequiresActionEvent,
    V2MoneyManagementPayoutIntentUpdatedEvent,
    V2MoneyManagementPayoutMethodCreatedEvent,
    V2MoneyManagementPayoutMethodUpdatedEvent,
    V2MoneyManagementReceivedCreditAvailableEvent,
    V2MoneyManagementReceivedCreditFailedEvent,
    V2MoneyManagementReceivedCreditReturnedEvent,
    V2MoneyManagementReceivedCreditSucceededEvent,
    V2MoneyManagementReceivedDebitCanceledEvent,
    V2MoneyManagementReceivedDebitFailedEvent,
    V2MoneyManagementReceivedDebitPendingEvent,
    V2MoneyManagementReceivedDebitSucceededEvent,
    V2MoneyManagementReceivedDebitUpdatedEvent,
    V2MoneyManagementRecipientVerificationCreatedEvent,
    V2MoneyManagementRecipientVerificationUpdatedEvent,
    V2MoneyManagementSpendingMandateCanceledEvent,
    V2MoneyManagementSpendingMandateCreatedEvent,
    V2MoneyManagementSpendingMandateUpdatedEvent,
    V2MoneyManagementTransactionCreatedEvent,
    V2MoneyManagementTransactionUpdatedEvent,
    V2OrchestratedCommerceAgreementConfirmedEvent,
    V2OrchestratedCommerceAgreementCreatedEvent,
    V2OrchestratedCommerceAgreementPartiallyConfirmedEvent,
    V2OrchestratedCommerceAgreementTerminatedEvent,
    V2PaymentsOffSessionPaymentAttemptFailedEvent,
    V2PaymentsOffSessionPaymentAttemptStartedEvent,
    V2PaymentsOffSessionPaymentCanceledEvent,
    V2PaymentsOffSessionPaymentCreatedEvent,
    V2PaymentsOffSessionPaymentFailedEvent,
    V2PaymentsOffSessionPaymentPausedEvent,
    V2PaymentsOffSessionPaymentResumedEvent,
    V2PaymentsOffSessionPaymentSucceededEvent,
    V2SignalsAccountEvaluationCompleteEvent,
    V2SignalsAccountSignalFraudulentMerchantReadyEvent,
    V2SignalsAccountSignalFraudulentWebsiteReadyEvent,
    V1AccountApplicationAuthorizedEventNotification,
    V1AccountApplicationDeauthorizedEventNotification,
    V1AccountBusinessTypeChangedEventNotification,
    V1AccountDetailsSubmittedEventNotification,
    V1AccountExternalAccountCreatedEventNotification,
    V1AccountExternalAccountDefaultForCurrencyChangedEventNotification,
    V1AccountExternalAccountDeletedEventNotification,
    V1AccountExternalAccountErroredEventNotification,
    V1AccountExternalAccountPayoutMethodAddedEventNotification,
    V1AccountExternalAccountPayoutMethodRemovedEventNotification,
    V1AccountExternalAccountTokenizedAccountNumberDeactivatedEventNotification,
    V1AccountExternalAccountUpdatedEventNotification,
    V1AccountExternalAccountVerificationFailedEventNotification,
    V1AccountRequirementsChangedEventNotification,
    V1AccountTosAcceptanceChangedEventNotification,
    V1AccountUpdatedEventNotification,
    V1ApplicationFeeCreatedEventNotification,
    V1ApplicationFeeRefundUpdatedEventNotification,
    V1ApplicationFeeRefundedEventNotification,
    V1AppsInstallCreatedEventNotification,
    V1AppsInstallDeletedEventNotification,
    V1AppsInstallUpdatedEventNotification,
    V1BalanceAvailableEventNotification,
    V1BalanceSettingsUpdatedEventNotification,
    V1BillingAlertTriggeredEventNotification,
    V1BillingCreditBalanceTransactionCreatedEventNotification,
    V1BillingCreditGrantCreatedEventNotification,
    V1BillingCreditGrantExpiresAtChangedEventNotification,
    V1BillingCreditGrantUpdatedEventNotification,
    V1BillingCreditGrantVoidedEventNotification,
    V1BillingMeterCreatedEventNotification,
    V1BillingMeterDeactivatedEventNotification,
    V1BillingMeterErrorReportTriggeredEventNotification,
    V1BillingMeterNoMeterFoundEventNotification,
    V1BillingMeterReactivatedEventNotification,
    V1BillingMeterUpdatedEventNotification,
    V1BillingPortalConfigurationCreatedEventNotification,
    V1BillingPortalConfigurationDeactivatedEventNotification,
    V1BillingPortalConfigurationFeaturesChangedEventNotification,
    V1BillingPortalConfigurationReactivatedEventNotification,
    V1BillingPortalConfigurationUpdatedEventNotification,
    V1BillingPortalSessionCreatedEventNotification,
    V1CapabilityActiveEventNotification,
    V1CapabilityInactiveEventNotification,
    V1CapabilityRequirementsChangedEventNotification,
    V1CapabilityUnrequestedEventNotification,
    V1CapabilityUpdatedEventNotification,
    V1CashBalanceFundsAvailableEventNotification,
    V1ChargeBalanceTransactionCreatedEventNotification,
    V1ChargeCapturedEventNotification,
    V1ChargeDisputeAppealNeedsResponseEventNotification,
    V1ChargeDisputeAppealUnderReviewEventNotification,
    V1ChargeDisputeClosedEventNotification,
    V1ChargeDisputeCreatedEventNotification,
    V1ChargeDisputeEnhancedEligibilityChangedEventNotification,
    V1ChargeDisputeEvidenceDueByChangedEventNotification,
    V1ChargeDisputeFundsReinstatedEventNotification,
    V1ChargeDisputeFundsWithdrawnEventNotification,
    V1ChargeDisputeLostEventNotification,
    V1ChargeDisputeNeedsResponseEventNotification,
    V1ChargeDisputePreventedEventNotification,
    V1ChargeDisputeSmartDisputesAvailableEventNotification,
    V1ChargeDisputeSmartDisputesRequiresEvidenceEventNotification,
    V1ChargeDisputeSmartDisputesUnavailableEventNotification,
    V1ChargeDisputeUnderReviewEventNotification,
    V1ChargeDisputeUpdatedEventNotification,
    V1ChargeDisputeWarningClosedEventNotification,
    V1ChargeDisputeWarningNeedsResponseEventNotification,
    V1ChargeDisputeWarningUnderReviewEventNotification,
    V1ChargeDisputeWonEventNotification,
    V1ChargeDisputedEventNotification,
    V1ChargeExpiredEventNotification,
    V1ChargeFailedEventNotification,
    V1ChargeFraudDetailsUpdatedEventNotification,
    V1ChargePendingEventNotification,
    V1ChargeReauthorizationFailedEventNotification,
    V1ChargeReauthorizationSucceededEventNotification,
    V1ChargeRefundUpdatedEventNotification,
    V1ChargeRefundedEventNotification,
    V1ChargeSucceededEventNotification,
    V1ChargeUpdatedEventNotification,
    V1CheckoutSessionAsyncPaymentFailedEventNotification,
    V1CheckoutSessionAsyncPaymentSucceededEventNotification,
    V1CheckoutSessionCompletedEventNotification,
    V1CheckoutSessionCreatedEventNotification,
    V1CheckoutSessionExpiredEventNotification,
    V1ClimateOrderCanceledEventNotification,
    V1ClimateOrderCreatedEventNotification,
    V1ClimateOrderDelayedEventNotification,
    V1ClimateOrderDeliveredEventNotification,
    V1ClimateOrderProductSubstitutedEventNotification,
    V1ClimateProductCreatedEventNotification,
    V1ClimateProductPricingUpdatedEventNotification,
    V1CouponCreatedEventNotification,
    V1CouponDeletedEventNotification,
    V1CouponUpdatedEventNotification,
    V1CreditNoteCreatedEventNotification,
    V1CreditNoteUpdatedEventNotification,
    V1CreditNoteVoidedEventNotification,
    V1CustomerAddressChangedEventNotification,
    V1CustomerCreatedEventNotification,
    V1CustomerDefaultSourceChangedEventNotification,
    V1CustomerDeletedEventNotification,
    V1CustomerDelinquentEventNotification,
    V1CustomerDiscountCreatedEventNotification,
    V1CustomerDiscountDeletedEventNotification,
    V1CustomerDiscountSourceChangedEventNotification,
    V1CustomerDiscountUpdatedEventNotification,
    V1CustomerInvoiceSettingsChangedEventNotification,
    V1CustomerNoLongerDelinquentEventNotification,
    V1CustomerNoLongerTaxExemptEventNotification,
    V1CustomerSourceErroredEventNotification,
    V1CustomerSourceExpirationChangedEventNotification,
    V1CustomerSourceTokenizedAccountNumberDeactivatedEventNotification,
    V1CustomerSourceValidatedEventNotification,
    V1CustomerSourceVerificationFailedEventNotification,
    V1CustomerSourceVerifiedEventNotification,
    V1CustomerSubscriptionActiveEventNotification,
    V1CustomerSubscriptionCancelAtChangedEventNotification,
    V1CustomerSubscriptionCreatedEventNotification,
    V1CustomerSubscriptionDefaultPaymentMethodChangedEventNotification,
    V1CustomerSubscriptionDeletedEventNotification,
    V1CustomerSubscriptionIncompleteEventNotification,
    V1CustomerSubscriptionIncompleteExpiredEventNotification,
    V1CustomerSubscriptionItemAddedEventNotification,
    V1CustomerSubscriptionItemPriceChangedEventNotification,
    V1CustomerSubscriptionItemQuantityChangedEventNotification,
    V1CustomerSubscriptionItemRemovedEventNotification,
    V1CustomerSubscriptionItemTaxRatesChangedEventNotification,
    V1CustomerSubscriptionPastDueEventNotification,
    V1CustomerSubscriptionPausedEventNotification,
    V1CustomerSubscriptionPendingUpdateAppliedEventNotification,
    V1CustomerSubscriptionPendingUpdateExpiredEventNotification,
    V1CustomerSubscriptionResumedEventNotification,
    V1CustomerSubscriptionTrialEndChangedEventNotification,
    V1CustomerSubscriptionTrialWillEndEventNotification,
    V1CustomerSubscriptionTrialingEventNotification,
    V1CustomerSubscriptionUnpaidEventNotification,
    V1CustomerSubscriptionUpdatedEventNotification,
    V1CustomerTaxExemptEventNotification,
    V1CustomerTaxExemptReverseEventNotification,
    V1CustomerTaxIdCreatedEventNotification,
    V1CustomerTaxIdDeletedEventNotification,
    V1CustomerTaxIdUnavailableEventNotification,
    V1CustomerTaxIdUnverifiedEventNotification,
    V1CustomerTaxIdUpdatedEventNotification,
    V1CustomerTaxIdVerifiedEventNotification,
    V1CustomerUpdatedEventNotification,
    V1CustomerCashBalanceTransactionCreatedEventNotification,
    V1EntitlementsActiveEntitlementSummaryEntitlementAddedEventNotification,
    V1EntitlementsActiveEntitlementSummaryEntitlementRemovedEventNotification,
    V1EntitlementsActiveEntitlementSummaryUpdatedEventNotification,
    V1FileCreatedEventNotification,
    V1FinancialConnectionsAccountAccountNumbersUpdatedEventNotification,
    V1FinancialConnectionsAccountBalanceRefreshFailedEventNotification,
    V1FinancialConnectionsAccountBalanceRefreshSucceededEventNotification,
    V1FinancialConnectionsAccountCreatedEventNotification,
    V1FinancialConnectionsAccountDeactivatedEventNotification,
    V1FinancialConnectionsAccountDisconnectedEventNotification,
    V1FinancialConnectionsAccountExpectedDeactivationDateUpdatedEventNotification,
    V1FinancialConnectionsAccountInferredBalancesRefreshFailedEventNotification,
    V1FinancialConnectionsAccountInferredBalancesRefreshSucceededEventNotification,
    V1FinancialConnectionsAccountOwnershipRefreshFailedEventNotification,
    V1FinancialConnectionsAccountOwnershipRefreshSucceededEventNotification,
    V1FinancialConnectionsAccountReactivatedEventNotification,
    V1FinancialConnectionsAccountRefreshedBalanceEventNotification,
    V1FinancialConnectionsAccountRefreshedOwnershipEventNotification,
    V1FinancialConnectionsAccountRefreshedTransactionsEventNotification,
    V1FinancialConnectionsAccountRiskIntelligenceRefreshFailedEventNotification,
    V1FinancialConnectionsAccountRiskIntelligenceRefreshSucceededEventNotification,
    V1FinancialConnectionsAccountSupportedPaymentMethodTypesUpdatedEventNotification,
    V1FinancialConnectionsAccountTransactionsRefreshFailedEventNotification,
    V1FinancialConnectionsAccountTransactionsRefreshSucceededEventNotification,
    V1FinancialConnectionsAccountUpcomingAccountNumberExpiryEventNotification,
    V1FinancialConnectionsAccountUpcomingDeactivationEventNotification,
    V1IdentityVerificationSessionCanceledEventNotification,
    V1IdentityVerificationSessionCreatedEventNotification,
    V1IdentityVerificationSessionProcessingEventNotification,
    V1IdentityVerificationSessionRedactedEventNotification,
    V1IdentityVerificationSessionRequiresInputEventNotification,
    V1IdentityVerificationSessionVerifiedEventNotification,
    V1InvoiceCreatedEventNotification,
    V1InvoiceDeletedEventNotification,
    V1InvoiceDiscountAddedEventNotification,
    V1InvoiceDiscountRemovedEventNotification,
    V1InvoiceFinalizationFailedEventNotification,
    V1InvoiceFinalizedEventNotification,
    V1InvoiceLineItemAddedEventNotification,
    V1InvoiceLineItemPricingChangedEventNotification,
    V1InvoiceLineItemQuantityChangedEventNotification,
    V1InvoiceLineItemRemovedEventNotification,
    V1InvoiceMarkedUncollectibleEventNotification,
    V1InvoiceOverdueEventNotification,
    V1InvoiceOverpaidEventNotification,
    V1InvoicePaidEventNotification,
    V1InvoicePaymentActionRequiredEventNotification,
    V1InvoicePaymentAttemptRequiredEventNotification,
    V1InvoicePaymentFailedEventNotification,
    V1InvoicePaymentSucceededEventNotification,
    V1InvoiceSentEventNotification,
    V1InvoiceUpcomingEventNotification,
    V1InvoiceUpdatedEventNotification,
    V1InvoiceVoidedEventNotification,
    V1InvoiceWillBeDueEventNotification,
    V1InvoicePaymentCanceledEventNotification,
    V1InvoicePaymentOpenEventNotification,
    V1InvoicePaymentPaidEventNotification,
    V1InvoiceitemAmountChangedEventNotification,
    V1InvoiceitemCreatedEventNotification,
    V1InvoiceitemDeletedEventNotification,
    V1InvoiceitemDiscountAddedEventNotification,
    V1InvoiceitemDiscountRemovedEventNotification,
    V1IssuingAuthorizationClosedEventNotification,
    V1IssuingAuthorizationCreatedEventNotification,
    V1IssuingAuthorizationExpiredEventNotification,
    V1IssuingAuthorizationReversedEventNotification,
    V1IssuingAuthorizationUpdatedEventNotification,
    V1IssuingCardActivatedEventNotification,
    V1IssuingCardCanceledEventNotification,
    V1IssuingCardCardDeliveredEventNotification,
    V1IssuingCardCardDeliveryFailedEventNotification,
    V1IssuingCardCardReturnedEventNotification,
    V1IssuingCardCardShippedEventNotification,
    V1IssuingCardCreatedEventNotification,
    V1IssuingCardDeactivatedEventNotification,
    V1IssuingCardOfflinePinActiveEventNotification,
    V1IssuingCardOfflinePinBlockedEventNotification,
    V1IssuingCardOfflinePinUpdatingEventNotification,
    V1IssuingCardOnlinePinActiveEventNotification,
    V1IssuingCardOnlinePinBlockedEventNotification,
    V1IssuingCardReplacedEventNotification,
    V1IssuingCardUpdatedEventNotification,
    V1IssuingCardholderActivatedEventNotification,
    V1IssuingCardholderBillingAddressChangedEventNotification,
    V1IssuingCardholderBlockedEventNotification,
    V1IssuingCardholderCreatedEventNotification,
    V1IssuingCardholderDeactivatedEventNotification,
    V1IssuingCardholderRequirementsChangedEventNotification,
    V1IssuingCardholderSpendingControlsChangedEventNotification,
    V1IssuingCardholderUpdatedEventNotification,
    V1IssuingDisputeClosedEventNotification,
    V1IssuingDisputeCreatedEventNotification,
    V1IssuingDisputeExpiredEventNotification,
    V1IssuingDisputeFundsReinstatedEventNotification,
    V1IssuingDisputeFundsRescindedEventNotification,
    V1IssuingDisputeLostEventNotification,
    V1IssuingDisputeSubmittedEventNotification,
    V1IssuingDisputeUpdatedEventNotification,
    V1IssuingDisputeWonEventNotification,
    V1IssuingPersonalizationDesignActivatedEventNotification,
    V1IssuingPersonalizationDesignCreatedEventNotification,
    V1IssuingPersonalizationDesignDeactivatedEventNotification,
    V1IssuingPersonalizationDesignRejectedEventNotification,
    V1IssuingPersonalizationDesignUpdatedEventNotification,
    V1IssuingTokenActivatedEventNotification,
    V1IssuingTokenCreatedEventNotification,
    V1IssuingTokenDeletedEventNotification,
    V1IssuingTokenMigratedEventNotification,
    V1IssuingTokenSuspendedEventNotification,
    V1IssuingTokenUpdatedEventNotification,
    V1IssuingTransactionCreatedEventNotification,
    V1IssuingTransactionDisputeLinkedEventNotification,
    V1IssuingTransactionPurchaseDetailsReceiptUpdatedEventNotification,
    V1IssuingTransactionUpdatedEventNotification,
    V1MandateActiveEventNotification,
    V1MandateInactiveEventNotification,
    V1MandatePendingEventNotification,
    V1MandateUpdatedEventNotification,
    V1PaymentAttemptRecordEntryAnomalousGuaranteedEventNotification,
    V1PaymentAttemptRecordEntryAuthenticatedEventNotification,
    V1PaymentAttemptRecordEntryAuthorizedEventNotification,
    V1PaymentAttemptRecordEntryCanceledEventNotification,
    V1PaymentAttemptRecordEntryCaptureInitiatedEventNotification,
    V1PaymentAttemptRecordEntryCaptureSettledEventNotification,
    V1PaymentAttemptRecordEntryFailedEventNotification,
    V1PaymentAttemptRecordEntryGuaranteedEventNotification,
    V1PaymentAttemptRecordEntryInitiatedEventNotification,
    V1PaymentAttemptRecordEntryRefundFailedEventNotification,
    V1PaymentAttemptRecordEntryRefundInitiatedEventNotification,
    V1PaymentAttemptRecordEntryRefundedEventNotification,
    V1PaymentIntentAmountCapturableUpdatedEventNotification,
    V1PaymentIntentCanceledEventNotification,
    V1PaymentIntentCreatedEventNotification,
    V1PaymentIntentPartiallyFundedEventNotification,
    V1PaymentIntentPaymentFailedEventNotification,
    V1PaymentIntentProcessingEventNotification,
    V1PaymentIntentRequiresActionEventNotification,
    V1PaymentIntentRequiresCaptureEventNotification,
    V1PaymentIntentRequiresReauthorizationEventNotification,
    V1PaymentIntentSucceededEventNotification,
    V1PaymentLinkActivatedEventNotification,
    V1PaymentLinkCreatedEventNotification,
    V1PaymentLinkDeactivatedEventNotification,
    V1PaymentLinkUpdatedEventNotification,
    V1PaymentMethodAllowRedisplayChangedEventNotification,
    V1PaymentMethodAttachedEventNotification,
    V1PaymentMethodAutomaticallyUpdatedEventNotification,
    V1PaymentMethodCreatedEventNotification,
    V1PaymentMethodDetachedEventNotification,
    V1PaymentMethodUpdatedEventNotification,
    V1PayoutCanceledEventNotification,
    V1PayoutCreatedEventNotification,
    V1PayoutFailedEventNotification,
    V1PayoutInTransitEventNotification,
    V1PayoutPaidEventNotification,
    V1PayoutReconciliationCompletedEventNotification,
    V1PayoutUpdatedEventNotification,
    V1PersonAddressChangedEventNotification,
    V1PersonCreatedEventNotification,
    V1PersonDeletedEventNotification,
    V1PersonIdNumberChangedEventNotification,
    V1PersonRelationshipChangedEventNotification,
    V1PersonRequirementsChangedEventNotification,
    V1PersonUpdatedEventNotification,
    V1PlanCreatedEventNotification,
    V1PlanDeletedEventNotification,
    V1PlanUpdatedEventNotification,
    V1PriceActivatedEventNotification,
    V1PriceCreatedEventNotification,
    V1PriceDeactivatedEventNotification,
    V1PriceDeletedEventNotification,
    V1PriceLookupKeyChangedEventNotification,
    V1PriceTaxBehaviorChangedEventNotification,
    V1PriceUpdatedEventNotification,
    V1ProductActivatedEventNotification,
    V1ProductCreatedEventNotification,
    V1ProductDeactivatedEventNotification,
    V1ProductDefaultPriceChangedEventNotification,
    V1ProductDeletedEventNotification,
    V1ProductTaxCodeChangedEventNotification,
    V1ProductUpdatedEventNotification,
    V1PromotionCodeCreatedEventNotification,
    V1PromotionCodeFullyRedeemedEventNotification,
    V1PromotionCodeUpdatedEventNotification,
    V1QuoteAcceptedEventNotification,
    V1QuoteCanceledEventNotification,
    V1QuoteCreatedEventNotification,
    V1QuoteFinalizedEventNotification,
    V1RadarEarlyFraudWarningActionableChangedEventNotification,
    V1RadarEarlyFraudWarningCreatedEventNotification,
    V1RadarEarlyFraudWarningUpdatedEventNotification,
    V1RefundCanceledEventNotification,
    V1RefundCreatedEventNotification,
    V1RefundFailedEventNotification,
    V1RefundPendingEventNotification,
    V1RefundRequiresActionEventNotification,
    V1RefundSucceededEventNotification,
    V1RefundUpdatedEventNotification,
    V1ReportingReportTypeDataAvailableEventNotification,
    V1ReserveHoldReleaseScheduleChangedEventNotification,
    V1ReservePlanPercentChangedEventNotification,
    V1ReviewApprovedEventNotification,
    V1ReviewClosedEventNotification,
    V1ReviewOpenedEventNotification,
    V1SetupIntentCanceledEventNotification,
    V1SetupIntentCreatedEventNotification,
    V1SetupIntentProcessingEventNotification,
    V1SetupIntentRequiresActionEventNotification,
    V1SetupIntentRequiresConfirmationEventNotification,
    V1SetupIntentRequiresPaymentMethodEventNotification,
    V1SetupIntentSetupFailedEventNotification,
    V1SetupIntentSucceededEventNotification,
    V1SigmaScheduledQueryRunCreatedEventNotification,
    V1SourceCanceledEventNotification,
    V1SourceChargeableEventNotification,
    V1SourceConsumedEventNotification,
    V1SourceFailedEventNotification,
    V1SourceMandateNotificationPendingEventNotification,
    V1SourceMandateNotificationSubmittedEventNotification,
    V1SourceMandateRevokedEventNotification,
    V1SourcePendingEventNotification,
    V1SourceRefundAttributesRequiredEventNotification,
    V1SourceTransactionFailedEventNotification,
    V1SourceTransactionPendingEventNotification,
    V1SourceTransactionSucceededEventNotification,
    V1SubscriptionScheduleAbortedEventNotification,
    V1SubscriptionScheduleCanceledEventNotification,
    V1SubscriptionScheduleCompletedEventNotification,
    V1SubscriptionScheduleCreatedEventNotification,
    V1SubscriptionScheduleExpiringEventNotification,
    V1SubscriptionSchedulePhaseAddedEventNotification,
    V1SubscriptionSchedulePhaseDefaultTaxRatesChangedEventNotification,
    V1SubscriptionSchedulePhaseEndDateChangedEventNotification,
    V1SubscriptionSchedulePhaseRemovedEventNotification,
    V1SubscriptionSchedulePhaseStartedEventNotification,
    V1SubscriptionSchedulePhaseTrialEndChangedEventNotification,
    V1SubscriptionScheduleReleasedEventNotification,
    V1SubscriptionScheduleUpdatedEventNotification,
    V1TaxSettingsActiveEventNotification,
    V1TaxSettingsPendingEventNotification,
    V1TaxSettingsUpdatedEventNotification,
    V1TaxRateActivatedEventNotification,
    V1TaxRateCreatedEventNotification,
    V1TaxRateDeactivatedEventNotification,
    V1TaxRateUpdatedEventNotification,
    V1TerminalReaderActionFailedEventNotification,
    V1TerminalReaderActionSucceededEventNotification,
    V1TerminalReaderActionUpdatedEventNotification,
    V1TestHelpersTestClockAdvancingEventNotification,
    V1TestHelpersTestClockCreatedEventNotification,
    V1TestHelpersTestClockDeletedEventNotification,
    V1TestHelpersTestClockInternalFailureEventNotification,
    V1TestHelpersTestClockReadyEventNotification,
    V1TopupCanceledEventNotification,
    V1TopupCreatedEventNotification,
    V1TopupFailedEventNotification,
    V1TopupReversedEventNotification,
    V1TopupSucceededEventNotification,
    V1TransferCreatedEventNotification,
    V1TransferReversedEventNotification,
    V1TransferUpdatedEventNotification,
    V1TreasuryReceivedDebitFailedEventNotification,
    V1TreasuryReceivedDebitSucceededEventNotification,
    V2BillingContractActivatedEventNotification,
    V2BillingContractCanceledEventNotification,
    V2BillingContractCancellationScheduledEventNotification,
    V2BillingContractCancellationUnscheduledEventNotification,
    V2BillingContractCollectionBlockedEventNotification,
    V2BillingContractCollectionCurrentEventNotification,
    V2BillingContractCollectionPastDueEventNotification,
    V2BillingContractCollectionUnpaidEventNotification,
    V2BillingContractCreatedEventNotification,
    V2BillingContractEndedEventNotification,
    V2BillingContractUpdatedEventNotification,
    V2BillingContractTermCreatedEventNotification,
    V2BillingContractTermDeletedEventNotification,
    V2BillingContractTermPricingOverrideEndedEventNotification,
    V2BillingContractTermPricingOverrideStartedEventNotification,
    V2BillingContractTermRecurringPriceEndedEventNotification,
    V2BillingContractTermRecurringPriceStartedEventNotification,
    V2BillingContractTermScheduledFeeServicePeriodEndedEventNotification,
    V2BillingContractTermScheduledFeeServicePeriodStartedEventNotification,
    V2BillingContractTermTimeCommitmentEndedEventNotification,
    V2BillingContractTermTimeCommitmentRenewedEventNotification,
    V2BillingContractTermTimeCommitmentStartedEventNotification,
    V2BillingContractTermUpdatedEventNotification,
    V2CommerceProductCatalogImportsFailedEventNotification,
    V2CommerceProductCatalogImportsProcessingEventNotification,
    V2CommerceProductCatalogImportsSucceededEventNotification,
    V2CommerceProductCatalogImportsSucceededWithErrorsEventNotification,
    V2CoreAccountClosedEventNotification,
    V2CoreAccountConnectedEventNotification,
    V2CoreAccountCreatedEventNotification,
    V2CoreAccountDisconnectedEventNotification,
    V2CoreAccountUpdatedEventNotification,
    V2CoreAccountIncludingConfigurationCustomerCapabilityStatusUpdatedEventNotification,
    V2CoreAccountIncludingConfigurationCustomerUpdatedEventNotification,
    V2CoreAccountIncludingConfigurationMerchantCapabilityStatusUpdatedEventNotification,
    V2CoreAccountIncludingConfigurationMerchantUpdatedEventNotification,
    V2CoreAccountIncludingConfigurationMoneyManagerCapabilityStatusUpdatedEventNotification,
    V2CoreAccountIncludingConfigurationMoneyManagerUpdatedEventNotification,
    V2CoreAccountIncludingConfigurationRecipientCapabilityStatusUpdatedEventNotification,
    V2CoreAccountIncludingConfigurationRecipientUpdatedEventNotification,
    V2CoreAccountIncludingDefaultsUpdatedEventNotification,
    V2CoreAccountIncludingFutureRequirementsUpdatedEventNotification,
    V2CoreAccountIncludingIdentityUpdatedEventNotification,
    V2CoreAccountIncludingRequirementsUpdatedEventNotification,
    V2CoreAccountLinkReturnedEventNotification,
    V2CoreAccountPersonCreatedEventNotification,
    V2CoreAccountPersonDeletedEventNotification,
    V2CoreAccountPersonUpdatedEventNotification,
    V2CoreApprovalRequestApprovedEventNotification,
    V2CoreApprovalRequestCanceledEventNotification,
    V2CoreApprovalRequestCreatedEventNotification,
    V2CoreApprovalRequestExpiredEventNotification,
    V2CoreApprovalRequestFailedEventNotification,
    V2CoreApprovalRequestRejectedEventNotification,
    V2CoreApprovalRequestSucceededEventNotification,
    V2CoreBatchJobBatchFailedEventNotification,
    V2CoreBatchJobCanceledEventNotification,
    V2CoreBatchJobCompletedEventNotification,
    V2CoreBatchJobCreatedEventNotification,
    V2CoreBatchJobReadyForUploadEventNotification,
    V2CoreBatchJobTimeoutEventNotification,
    V2CoreBatchJobUpdatedEventNotification,
    V2CoreBatchJobUploadTimeoutEventNotification,
    V2CoreBatchJobValidatingEventNotification,
    V2CoreBatchJobValidationFailedEventNotification,
    V2CoreClaimableSandboxClaimedEventNotification,
    V2CoreClaimableSandboxCreatedEventNotification,
    V2CoreClaimableSandboxExpiredEventNotification,
    V2CoreClaimableSandboxExpiringEventNotification,
    V2CoreClaimableSandboxUpdatedEventNotification,
    V2CoreEventDestinationPingEventNotification,
    V2CoreHealthEventGenerationFailureResolvedEventNotification,
    V2DataQueryRunCreatedEventNotification,
    V2DataQueryRunFailedEventNotification,
    V2DataQueryRunSucceededEventNotification,
    V2DataQueryRunUpdatedEventNotification,
    V2DataReportRunCreatedEventNotification,
    V2DataReportRunFailedEventNotification,
    V2DataReportRunSucceededEventNotification,
    V2DataReportRunUpdatedEventNotification,
    V2DataReportingQueryRunCreatedEventNotification,
    V2DataReportingQueryRunFailedEventNotification,
    V2DataReportingQueryRunSucceededEventNotification,
    V2DataReportingQueryRunUpdatedEventNotification,
    V2ExtendWorkflowRunFailedEventNotification,
    V2ExtendWorkflowRunStartedEventNotification,
    V2ExtendWorkflowRunSucceededEventNotification,
    V2MoneyManagementAdjustmentCreatedEventNotification,
    V2MoneyManagementFinancialAccountCreatedEventNotification,
    V2MoneyManagementFinancialAccountUpdatedEventNotification,
    V2MoneyManagementFinancialAddressActivatedEventNotification,
    V2MoneyManagementFinancialAddressFailedEventNotification,
    V2MoneyManagementInboundTransferAvailableEventNotification,
    V2MoneyManagementInboundTransferBankDebitFailedEventNotification,
    V2MoneyManagementInboundTransferBankDebitProcessingEventNotification,
    V2MoneyManagementInboundTransferBankDebitQueuedEventNotification,
    V2MoneyManagementInboundTransferBankDebitReturnedEventNotification,
    V2MoneyManagementInboundTransferBankDebitSucceededEventNotification,
    V2MoneyManagementOutboundPaymentCanceledEventNotification,
    V2MoneyManagementOutboundPaymentCreatedEventNotification,
    V2MoneyManagementOutboundPaymentFailedEventNotification,
    V2MoneyManagementOutboundPaymentPostedEventNotification,
    V2MoneyManagementOutboundPaymentReturnedEventNotification,
    V2MoneyManagementOutboundPaymentUnderReviewEventNotification,
    V2MoneyManagementOutboundPaymentUpdatedEventNotification,
    V2MoneyManagementOutboundTransferCanceledEventNotification,
    V2MoneyManagementOutboundTransferCreatedEventNotification,
    V2MoneyManagementOutboundTransferFailedEventNotification,
    V2MoneyManagementOutboundTransferPostedEventNotification,
    V2MoneyManagementOutboundTransferReturnedEventNotification,
    V2MoneyManagementOutboundTransferUnderReviewEventNotification,
    V2MoneyManagementOutboundTransferUpdatedEventNotification,
    V2MoneyManagementPayoutIntentCanceledEventNotification,
    V2MoneyManagementPayoutIntentCreatedEventNotification,
    V2MoneyManagementPayoutIntentPendingEventNotification,
    V2MoneyManagementPayoutIntentPostedEventNotification,
    V2MoneyManagementPayoutIntentProcessingEventNotification,
    V2MoneyManagementPayoutIntentRequiresActionEventNotification,
    V2MoneyManagementPayoutIntentUpdatedEventNotification,
    V2MoneyManagementPayoutMethodCreatedEventNotification,
    V2MoneyManagementPayoutMethodUpdatedEventNotification,
    V2MoneyManagementReceivedCreditAvailableEventNotification,
    V2MoneyManagementReceivedCreditFailedEventNotification,
    V2MoneyManagementReceivedCreditReturnedEventNotification,
    V2MoneyManagementReceivedCreditSucceededEventNotification,
    V2MoneyManagementReceivedDebitCanceledEventNotification,
    V2MoneyManagementReceivedDebitFailedEventNotification,
    V2MoneyManagementReceivedDebitPendingEventNotification,
    V2MoneyManagementReceivedDebitSucceededEventNotification,
    V2MoneyManagementReceivedDebitUpdatedEventNotification,
    V2MoneyManagementRecipientVerificationCreatedEventNotification,
    V2MoneyManagementRecipientVerificationUpdatedEventNotification,
    V2MoneyManagementSpendingMandateCanceledEventNotification,
    V2MoneyManagementSpendingMandateCreatedEventNotification,
    V2MoneyManagementSpendingMandateUpdatedEventNotification,
    V2MoneyManagementTransactionCreatedEventNotification,
    V2MoneyManagementTransactionUpdatedEventNotification,
    V2OrchestratedCommerceAgreementConfirmedEventNotification,
    V2OrchestratedCommerceAgreementCreatedEventNotification,
    V2OrchestratedCommerceAgreementPartiallyConfirmedEventNotification,
    V2OrchestratedCommerceAgreementTerminatedEventNotification,
    V2PaymentsOffSessionPaymentAttemptFailedEventNotification,
    V2PaymentsOffSessionPaymentAttemptStartedEventNotification,
    V2PaymentsOffSessionPaymentCanceledEventNotification,
    V2PaymentsOffSessionPaymentCreatedEventNotification,
    V2PaymentsOffSessionPaymentFailedEventNotification,
    V2PaymentsOffSessionPaymentPausedEventNotification,
    V2PaymentsOffSessionPaymentResumedEventNotification,
    V2PaymentsOffSessionPaymentSucceededEventNotification,
    V2SignalsAccountEvaluationCompleteEventNotification,
    V2SignalsAccountSignalFraudulentMerchantReadyEventNotification,
    V2SignalsAccountSignalFraudulentWebsiteReadyEventNotification,
  };
  export type RelatedObject = V2.Core.Events.RelatedObject;
  export type RelatedSingletonObject = V2.Core.Events.RelatedSingletonObject;
}
