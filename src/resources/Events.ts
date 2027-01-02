// File generated from our OpenAPI spec

import {StripeResource} from '../StripeResource.js';
import {PaginationParams, RangeQueryParam, OtherString} from '../shared.js';
import {RequestOptions, ApiListPromise, Response} from '../lib.js';

export class EventResource extends StripeResource {
  /**
   * List events, going back up to 30 days. Each event data is rendered according to Stripe API version at its creation time, specified in [event object api_version attribute (not according to your current Stripe API version or Stripe-Version header). The list includes only events for the account that makes the request. A platform's list doesn't include events from its connected accounts. To list a connected account's events, make the request <a href="https://docs.stripe.com/connect/authentication">as the connected account](https://docs.stripe.com/api/events/object) using the Stripe-Account header.
   */
  list(
    params?: EventListParams,
    options?: RequestOptions
  ): ApiListPromise<Event> {
    return this._makeRequest('GET', '/v1/events', params, options, {
      methodType: 'list',
    }) as any;
  }
  /**
   * Retrieves the details of an event if it was created in the last 30 days. Supply the unique identifier of the event, which you might have received in a webhook.
   */
  retrieve(
    id: string,
    params?: EventRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<Event>> {
    return this._makeRequest(
      'GET',
      `/v1/events/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
}
export interface EventBase {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'event';

  /**
   * The connected account that originates the event.
   */
  account?: string;

  /**
   * The Stripe API version used to render `data` when the event was created. The contents of `data` never change, so this value remains static regardless of the API version currently in use. This property is populated only for events created on or after October 31, 2014.
   */
  api_version: string | null;

  /**
   * Authentication context needed to fetch the event or related object.
   */
  context?: string;

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created: number;

  data: Event.Data;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * Number of webhooks that haven't been successfully delivered (for example, to return a 20x response). This count can include deliveries to endpoints that belong to Connect platforms or apps with access to your account. These endpoints don't appear when you list your account's webhook endpoints or event destinations. To see the delivery status for each endpoint, view the event in [Workbench](https://docs.stripe.com/workbench/overview#events).
   */
  pending_webhooks: number;

  /**
   * Information about the action that causes the event. Only present when the event is triggered by an API request or an [Automation](https://docs.stripe.com/billing/automations) action.
   */
  reason?: Event.Reason | null;

  /**
   * Information on the API request that triggers the event.
   */
  request: Event.Request | null;

  /**
   * Description of the event (for example, `invoice.created` or `charge.refunded`).
   */
  type: Event.Type;
}
export namespace Event {
  export interface Data {
    /**
     * Object containing the API resource relevant to the event. For example, an `invoice.created` event will have a full [invoice object](https://docs.stripe.com/api#invoice_object) as the value of the object key.
     */
    object: Data.Object;

    /**
     * Object containing the names of the updated attributes and their values prior to the event (only included in events of type `*.updated`). If an array attribute has any updated elements, this object contains the entire array. In Stripe API versions 2017-04-06 or earlier, an updated array attribute in this object includes only the updated array elements.
     */
    previous_attributes?: Data.PreviousAttributes;
  }

  export interface Reason {
    automation_action?: Reason.AutomationAction;

    request?: Reason.Request;

    /**
     * The type of the reason for the event.
     */
    type: Reason.Type;
  }

  export interface Request {
    /**
     * ID of the API request that caused the event. If null, the event was automatic (e.g., Stripe's automatic subscription handling). Request logs are available in the [dashboard](https://dashboard.stripe.com/logs), but currently not in the API.
     */
    id: string | null;

    /**
     * The idempotency key transmitted during the request, if any. *Note: This property is populated only for events on or after May 23, 2017*.
     */
    idempotency_key: string | null;
  }

  export type Type =
    | 'account.application.authorized'
    | 'account.application.deauthorized'
    | 'account.external_account.created'
    | 'account.external_account.deleted'
    | 'account.external_account.updated'
    | 'account.updated'
    | 'account_notice.created'
    | 'account_notice.updated'
    | 'application_fee.created'
    | 'application_fee.refund.updated'
    | 'application_fee.refunded'
    | 'apps.install.created'
    | 'apps.install.deleted'
    | 'apps.install.updated'
    | 'balance.available'
    | 'balance_settings.updated'
    | 'billing.alert.recovered'
    | 'billing.alert.triggered'
    | 'billing.credit_balance_transaction.created'
    | 'billing.credit_grant.created'
    | 'billing.credit_grant.updated'
    | 'billing.meter.created'
    | 'billing.meter.deactivated'
    | 'billing.meter.reactivated'
    | 'billing.meter.updated'
    | 'billing_portal.configuration.created'
    | 'billing_portal.configuration.updated'
    | 'billing_portal.session.created'
    | 'capability.updated'
    | 'capital.financing_offer.accepted'
    | 'capital.financing_offer.accepted_other_offer'
    | 'capital.financing_offer.canceled'
    | 'capital.financing_offer.created'
    | 'capital.financing_offer.expired'
    | 'capital.financing_offer.fully_repaid'
    | 'capital.financing_offer.paid_out'
    | 'capital.financing_offer.rejected'
    | 'capital.financing_offer.replacement_created'
    | 'capital.financing_summary.line_of_credit_update'
    | 'capital.financing_transaction.created'
    | 'cash_balance.funds_available'
    | 'charge.captured'
    | 'charge.dispute.closed'
    | 'charge.dispute.created'
    | 'charge.dispute.funds_reinstated'
    | 'charge.dispute.funds_withdrawn'
    | 'charge.dispute.updated'
    | 'charge.expired'
    | 'charge.failed'
    | 'charge.pending'
    | 'charge.refund.updated'
    | 'charge.refunded'
    | 'charge.succeeded'
    | 'charge.updated'
    | 'checkout.session.async_payment_failed'
    | 'checkout.session.async_payment_succeeded'
    | 'checkout.session.completed'
    | 'checkout.session.expired'
    | 'climate.order.canceled'
    | 'climate.order.created'
    | 'climate.order.delayed'
    | 'climate.order.delivered'
    | 'climate.order.product_substituted'
    | 'climate.product.created'
    | 'climate.product.pricing_updated'
    | 'coupon.created'
    | 'coupon.deleted'
    | 'coupon.updated'
    | 'credit_note.created'
    | 'credit_note.updated'
    | 'credit_note.voided'
    | 'customer.created'
    | 'customer.deleted'
    | 'customer.discount.created'
    | 'customer.discount.deleted'
    | 'customer.discount.updated'
    | 'customer.source.created'
    | 'customer.source.deleted'
    | 'customer.source.expiring'
    | 'customer.source.updated'
    | 'customer.subscription.collection_paused'
    | 'customer.subscription.collection_resumed'
    | 'customer.subscription.created'
    | 'customer.subscription.custom_event'
    | 'customer.subscription.deleted'
    | 'customer.subscription.paused'
    | 'customer.subscription.pending_update_applied'
    | 'customer.subscription.pending_update_expired'
    | 'customer.subscription.price_migration_failed'
    | 'customer.subscription.resumed'
    | 'customer.subscription.trial_will_end'
    | 'customer.subscription.updated'
    | 'customer.tax_id.created'
    | 'customer.tax_id.deleted'
    | 'customer.tax_id.updated'
    | 'customer.updated'
    | 'customer_cash_balance_transaction.created'
    | 'entitlements.active_entitlement_summary.updated'
    | 'file.created'
    | 'financial_connections.account.account_numbers_updated'
    | 'financial_connections.account.created'
    | 'financial_connections.account.deactivated'
    | 'financial_connections.account.disconnected'
    | 'financial_connections.account.expected_deactivation_date_updated'
    | 'financial_connections.account.reactivated'
    | 'financial_connections.account.refreshed_balance'
    | 'financial_connections.account.refreshed_inferred_balances'
    | 'financial_connections.account.refreshed_ownership'
    | 'financial_connections.account.refreshed_transactions'
    | 'financial_connections.account.supported_payment_method_types_updated'
    | 'financial_connections.account.upcoming_account_number_expiry'
    | 'financial_connections.account.upcoming_deactivation'
    | 'financial_connections.authorization.expected_deactivation_date_updated'
    | 'financial_connections.authorization.upcoming_deactivation'
    | 'financial_connections.session.updated'
    | 'fx_quote.expired'
    | 'identity.verification_session.canceled'
    | 'identity.verification_session.created'
    | 'identity.verification_session.processing'
    | 'identity.verification_session.redacted'
    | 'identity.verification_session.requires_input'
    | 'identity.verification_session.verified'
    | 'invoice.created'
    | 'invoice.deleted'
    | 'invoice.finalization_failed'
    | 'invoice.finalized'
    | 'invoice.marked_uncollectible'
    | 'invoice.overdue'
    | 'invoice.overpaid'
    | 'invoice.paid'
    | 'invoice.payment.overpaid'
    | 'invoice.payment_action_required'
    | 'invoice.payment_attempt_required'
    | 'invoice.payment_failed'
    | 'invoice.payment_succeeded'
    | 'invoice.sent'
    | 'invoice.upcoming'
    | 'invoice.updated'
    | 'invoice.voided'
    | 'invoice.will_be_due'
    | 'invoice_payment.detached'
    | 'invoice_payment.paid'
    | 'invoiceitem.created'
    | 'invoiceitem.deleted'
    | 'issuing_authorization.created'
    | 'issuing_authorization.request'
    | 'issuing_authorization.updated'
    | 'issuing_card.created'
    | 'issuing_card.updated'
    | 'issuing_cardholder.created'
    | 'issuing_cardholder.updated'
    | 'issuing_dispute.closed'
    | 'issuing_dispute.created'
    | 'issuing_dispute.funds_reinstated'
    | 'issuing_dispute.funds_rescinded'
    | 'issuing_dispute.submitted'
    | 'issuing_dispute.updated'
    | 'issuing_dispute_settlement_detail.created'
    | 'issuing_dispute_settlement_detail.updated'
    | 'issuing_fraud_liability_debit.created'
    | 'issuing_personalization_design.activated'
    | 'issuing_personalization_design.deactivated'
    | 'issuing_personalization_design.rejected'
    | 'issuing_personalization_design.updated'
    | 'issuing_settlement.created'
    | 'issuing_settlement.updated'
    | 'issuing_token.created'
    | 'issuing_token.updated'
    | 'issuing_transaction.created'
    | 'issuing_transaction.purchase_details_receipt_updated'
    | 'issuing_transaction.updated'
    | 'mandate.updated'
    | 'payment_intent.amount_capturable_updated'
    | 'payment_intent.canceled'
    | 'payment_intent.created'
    | 'payment_intent.expired'
    | 'payment_intent.partially_funded'
    | 'payment_intent.payment_failed'
    | 'payment_intent.processing'
    | 'payment_intent.requires_action'
    | 'payment_intent.succeeded'
    | 'payment_link.created'
    | 'payment_link.updated'
    | 'payment_method.attached'
    | 'payment_method.automatically_updated'
    | 'payment_method.detached'
    | 'payment_method.updated'
    | 'payment_plan.created'
    | 'payment_plan.installment_due'
    | 'payment_plan.installment_paid'
    | 'payment_plan.installment_will_be_due'
    | 'payment_plan.updated'
    | 'payout.canceled'
    | 'payout.created'
    | 'payout.failed'
    | 'payout.paid'
    | 'payout.reconciliation_completed'
    | 'payout.updated'
    | 'person.created'
    | 'person.deleted'
    | 'person.updated'
    | 'plan.created'
    | 'plan.deleted'
    | 'plan.updated'
    | 'price.created'
    | 'price.deleted'
    | 'price.updated'
    | 'pricing_group.created'
    | 'pricing_group.deleted'
    | 'pricing_group.updated'
    | 'pricing_group_membership.updated'
    | 'privacy.redaction_job.canceled'
    | 'privacy.redaction_job.created'
    | 'privacy.redaction_job.ready'
    | 'privacy.redaction_job.succeeded'
    | 'privacy.redaction_job.validation_error'
    | 'product.created'
    | 'product.deleted'
    | 'product.updated'
    | 'promotion_code.created'
    | 'promotion_code.updated'
    | 'quote.accept_failed'
    | 'quote.accepted'
    | 'quote.accepting'
    | 'quote.canceled'
    | 'quote.created'
    | 'quote.draft'
    | 'quote.finalized'
    | 'quote.reestimate_failed'
    | 'quote.reestimated'
    | 'quote.stale'
    | 'radar.early_fraud_warning.created'
    | 'radar.early_fraud_warning.updated'
    | 'refund.created'
    | 'refund.failed'
    | 'refund.updated'
    | 'reporting.report_run.failed'
    | 'reporting.report_run.succeeded'
    | 'reporting.report_type.updated'
    | 'reserve.hold.created'
    | 'reserve.hold.updated'
    | 'reserve.plan.created'
    | 'reserve.plan.disabled'
    | 'reserve.plan.expired'
    | 'reserve.plan.updated'
    | 'reserve.release.created'
    | 'review.closed'
    | 'review.opened'
    | 'setup_intent.canceled'
    | 'setup_intent.created'
    | 'setup_intent.requires_action'
    | 'setup_intent.setup_failed'
    | 'setup_intent.succeeded'
    | 'sigma.scheduled_query_run.created'
    | 'source.canceled'
    | 'source.chargeable'
    | 'source.failed'
    | 'source.mandate_notification'
    | 'source.refund_attributes_required'
    | 'source.transaction.created'
    | 'source.transaction.updated'
    | 'subscription_schedule.aborted'
    | 'subscription_schedule.canceled'
    | 'subscription_schedule.completed'
    | 'subscription_schedule.created'
    | 'subscription_schedule.expiring'
    | 'subscription_schedule.price_migration_failed'
    | 'subscription_schedule.released'
    | 'subscription_schedule.updated'
    | 'tax.form.updated'
    | 'tax.settings.updated'
    | 'tax_rate.created'
    | 'tax_rate.updated'
    | 'terminal.device_asset_version.app_review_approved'
    | 'terminal.device_asset_version.app_review_rejected'
    | 'terminal.reader.action_failed'
    | 'terminal.reader.action_succeeded'
    | 'terminal.reader.action_updated'
    | 'terminal.reader.deployment_deferred'
    | 'terminal.reader.deployment_failed'
    | 'terminal.reader.deployment_succeeded'
    | 'test_helpers.test_clock.advancing'
    | 'test_helpers.test_clock.created'
    | 'test_helpers.test_clock.deleted'
    | 'test_helpers.test_clock.internal_failure'
    | 'test_helpers.test_clock.ready'
    | 'three_d_secure.authentication.canceled'
    | 'three_d_secure.authentication.challenge_started'
    | 'three_d_secure.authentication.errored'
    | 'three_d_secure.authentication.failed'
    | 'three_d_secure.authentication.requires_challenge'
    | 'three_d_secure.authentication.requires_submission'
    | 'three_d_secure.authentication.succeeded'
    | 'topup.canceled'
    | 'topup.created'
    | 'topup.failed'
    | 'topup.reversed'
    | 'topup.succeeded'
    | 'transfer.created'
    | 'transfer.reversed'
    | 'transfer.updated'
    | 'treasury.credit_reversal.created'
    | 'treasury.credit_reversal.posted'
    | 'treasury.debit_reversal.completed'
    | 'treasury.debit_reversal.created'
    | 'treasury.debit_reversal.initial_credit_granted'
    | 'treasury.financial_account.closed'
    | 'treasury.financial_account.created'
    | 'treasury.financial_account.features_status_updated'
    | 'treasury.inbound_transfer.canceled'
    | 'treasury.inbound_transfer.created'
    | 'treasury.inbound_transfer.failed'
    | 'treasury.inbound_transfer.succeeded'
    | 'treasury.outbound_payment.canceled'
    | 'treasury.outbound_payment.created'
    | 'treasury.outbound_payment.expected_arrival_date_updated'
    | 'treasury.outbound_payment.failed'
    | 'treasury.outbound_payment.posted'
    | 'treasury.outbound_payment.returned'
    | 'treasury.outbound_payment.tracking_details_updated'
    | 'treasury.outbound_transfer.canceled'
    | 'treasury.outbound_transfer.created'
    | 'treasury.outbound_transfer.expected_arrival_date_updated'
    | 'treasury.outbound_transfer.failed'
    | 'treasury.outbound_transfer.posted'
    | 'treasury.outbound_transfer.returned'
    | 'treasury.outbound_transfer.tracking_details_updated'
    | 'treasury.received_credit.created'
    | 'treasury.received_credit.failed'
    | 'treasury.received_credit.succeeded'
    | 'treasury.received_debit.created';

  export namespace Data {
    export interface Object {}

    export interface PreviousAttributes {}
  }

  export namespace Reason {
    export interface AutomationAction {
      stripe_send_webhook_custom_event?: AutomationAction.StripeSendWebhookCustomEvent;

      /**
       * The trigger name of the automation that triggered this action.
       *  Please visit [Revenue and retention automations](https://docs.stripe.com/billing/automations#choose-a-trigger) for all possible trigger names.
       */
      trigger: string;

      /**
       * The type of the `automation_action`.
       */
      type: 'stripe_send_webhook_custom_event';
    }

    export interface Request {
      /**
       * ID of the API request that caused the event. If null, the event was automatic (e.g., Stripe's automatic subscription handling). Request logs are available in the [dashboard](https://dashboard.stripe.com/logs), but currently not in the API.
       */
      id: string | null;

      /**
       * The idempotency key transmitted during the request, if any. *Note: This property is populated only for events on or after May 23, 2017*.
       */
      idempotency_key: string | null;
    }

    export type Type = 'automation_action' | 'request' | OtherString;

    export namespace AutomationAction {
      export interface StripeSendWebhookCustomEvent {
        /**
         * Set of key-value pairs attached to the action when creating an Automation.
         */
        custom_data: {
          [key: string]: string;
        } | null;
      }
    }
  }
}
export interface EventRetrieveParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface EventListParams extends PaginationParams {
  /**
   * Only return events that were created during the given date interval.
   */
  created?: RangeQueryParam | number;

  /**
   * Filter events by whether all webhooks were successfully delivered. If false, events which are still pending or have failed all delivery attempts to a webhook endpoint will be returned.
   */
  delivery_success?: boolean;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * A string containing a specific event name, or group of events using * as a wildcard. The list will be filtered to include only events with a matching event property.
   */
  type?: string;

  /**
   * An array of up to 20 strings containing specific event names. The list will be filtered to include only events with a matching event property. You may pass either `type` or `types`, but not both.
   */
  types?: Array<string>;
}
import {Apps} from './Apps/index.js';
import {Billing} from './Billing/index.js';
import {BillingPortal} from './BillingPortal/index.js';
import {Capital} from './Capital/index.js';
import {Checkout} from './Checkout/index.js';
import {Climate} from './Climate/index.js';
import {Entitlements} from './Entitlements/index.js';
import {FinancialConnections} from './FinancialConnections/index.js';
import {Identity} from './Identity/index.js';
import {Issuing} from './Issuing/index.js';
import {Privacy} from './Privacy/index.js';
import {Radar} from './Radar/index.js';
import {Reporting} from './Reporting/index.js';
import {Reserve} from './Reserve/index.js';
import {Sigma} from './Sigma/index.js';
import {Tax} from './Tax/index.js';
import {Terminal} from './Terminal/index.js';
import {TestHelpers} from './TestHelpers/index.js';
import {ThreeDSecure} from './ThreeDSecure/index.js';
import {Treasury} from './Treasury/index.js';
import {Application} from './Applications.js';
import {ExternalAccount} from './ExternalAccounts.js';
import {Account} from './Accounts.js';
import {AccountNotice} from './AccountNotices.js';
import {ApplicationFee} from './ApplicationFees.js';
import {FeeRefund} from './FeeRefunds.js';
import {Balance} from './Balance.js';
import {BalanceSettings} from './BalanceSettings.js';
import {Capability} from './Capabilities.js';
import {CashBalance} from './CashBalances.js';
import {Charge} from './Charges.js';
import {Dispute} from './Disputes.js';
import {Refund} from './Refunds.js';
import {Coupon} from './Coupons.js';
import {CreditNote} from './CreditNotes.js';
import {Customer} from './Customers.js';
import {Discount} from './Discounts.js';
import {CustomerSource} from './CustomerSources.js';
import {Subscription} from './Subscriptions.js';
import {TaxId} from './TaxIds.js';
import {CustomerCashBalanceTransaction} from './CustomerCashBalanceTransactions.js';
import {File} from './Files.js';
import {FxQuote} from './FxQuotes.js';
import {Invoice} from './Invoices.js';
import {InvoicePayment} from './InvoicePayments.js';
import {InvoiceItem} from './InvoiceItems.js';
import {Mandate} from './Mandates.js';
import {PaymentIntent} from './PaymentIntents.js';
import {PaymentLink} from './PaymentLinks.js';
import {PaymentMethod} from './PaymentMethods.js';
import {PaymentPlan} from './PaymentPlans.js';
import {Payout} from './Payouts.js';
import {Person} from './Persons.js';
import {Plan} from './Plans.js';
import {Price} from './Prices.js';
import {PricingGroup} from './PricingGroups.js';
import {PricingGroupMembership} from './PricingGroupMemberships.js';
import {Product} from './Products.js';
import {PromotionCode} from './PromotionCodes.js';
import {Quote} from './Quotes.js';
import {Review} from './Reviews.js';
import {SetupIntent} from './SetupIntents.js';
import {Source} from './Sources.js';
import {SourceMandateNotification} from './SourceMandateNotifications.js';
import {SourceTransaction} from './SourceTransactions.js';
import {SubscriptionSchedule} from './SubscriptionSchedules.js';
import {TaxRate} from './TaxRates.js';
import {Topup} from './Topups.js';
import {Transfer} from './Transfers.js';
export type Event =
  | AccountApplicationAuthorizedEvent
  | AccountApplicationDeauthorizedEvent
  | AccountExternalAccountCreatedEvent
  | AccountExternalAccountDeletedEvent
  | AccountExternalAccountUpdatedEvent
  | AccountUpdatedEvent
  | AccountNoticeCreatedEvent
  | AccountNoticeUpdatedEvent
  | ApplicationFeeCreatedEvent
  | ApplicationFeeRefundUpdatedEvent
  | ApplicationFeeRefundedEvent
  | AppsInstallCreatedEvent
  | AppsInstallDeletedEvent
  | AppsInstallUpdatedEvent
  | BalanceAvailableEvent
  | BalanceSettingsUpdatedEvent
  | BillingAlertRecoveredEvent
  | BillingAlertTriggeredEvent
  | BillingCreditBalanceTransactionCreatedEvent
  | BillingCreditGrantCreatedEvent
  | BillingCreditGrantUpdatedEvent
  | BillingMeterCreatedEvent
  | BillingMeterDeactivatedEvent
  | BillingMeterReactivatedEvent
  | BillingMeterUpdatedEvent
  | BillingPortalConfigurationCreatedEvent
  | BillingPortalConfigurationUpdatedEvent
  | BillingPortalSessionCreatedEvent
  | CapabilityUpdatedEvent
  | CapitalFinancingOfferAcceptedEvent
  | CapitalFinancingOfferCanceledEvent
  | CapitalFinancingOfferCreatedEvent
  | CapitalFinancingOfferExpiredEvent
  | CapitalFinancingOfferFullyRepaidEvent
  | CapitalFinancingOfferPaidOutEvent
  | CapitalFinancingOfferRejectedEvent
  | CapitalFinancingOfferReplacementCreatedEvent
  | CapitalFinancingTransactionCreatedEvent
  | CashBalanceFundsAvailableEvent
  | ChargeCapturedEvent
  | ChargeDisputeClosedEvent
  | ChargeDisputeCreatedEvent
  | ChargeDisputeFundsReinstatedEvent
  | ChargeDisputeFundsWithdrawnEvent
  | ChargeDisputeUpdatedEvent
  | ChargeExpiredEvent
  | ChargeFailedEvent
  | ChargePendingEvent
  | ChargeRefundUpdatedEvent
  | ChargeRefundedEvent
  | ChargeSucceededEvent
  | ChargeUpdatedEvent
  | CheckoutSessionAsyncPaymentFailedEvent
  | CheckoutSessionAsyncPaymentSucceededEvent
  | CheckoutSessionCompletedEvent
  | CheckoutSessionExpiredEvent
  | ClimateOrderCanceledEvent
  | ClimateOrderCreatedEvent
  | ClimateOrderDelayedEvent
  | ClimateOrderDeliveredEvent
  | ClimateOrderProductSubstitutedEvent
  | ClimateProductCreatedEvent
  | ClimateProductPricingUpdatedEvent
  | CouponCreatedEvent
  | CouponDeletedEvent
  | CouponUpdatedEvent
  | CreditNoteCreatedEvent
  | CreditNoteUpdatedEvent
  | CreditNoteVoidedEvent
  | CustomerCreatedEvent
  | CustomerDeletedEvent
  | CustomerDiscountCreatedEvent
  | CustomerDiscountDeletedEvent
  | CustomerDiscountUpdatedEvent
  | CustomerSourceCreatedEvent
  | CustomerSourceDeletedEvent
  | CustomerSourceExpiringEvent
  | CustomerSourceUpdatedEvent
  | CustomerSubscriptionCollectionPausedEvent
  | CustomerSubscriptionCollectionResumedEvent
  | CustomerSubscriptionCreatedEvent
  | CustomerSubscriptionCustomEventEvent
  | CustomerSubscriptionDeletedEvent
  | CustomerSubscriptionPausedEvent
  | CustomerSubscriptionPendingUpdateAppliedEvent
  | CustomerSubscriptionPendingUpdateExpiredEvent
  | CustomerSubscriptionPriceMigrationFailedEvent
  | CustomerSubscriptionResumedEvent
  | CustomerSubscriptionTrialWillEndEvent
  | CustomerSubscriptionUpdatedEvent
  | CustomerTaxIdCreatedEvent
  | CustomerTaxIdDeletedEvent
  | CustomerTaxIdUpdatedEvent
  | CustomerUpdatedEvent
  | CustomerCashBalanceTransactionCreatedEvent
  | EntitlementsActiveEntitlementSummaryUpdatedEvent
  | FileCreatedEvent
  | FinancialConnectionsAccountAccountNumbersUpdatedEvent
  | FinancialConnectionsAccountCreatedEvent
  | FinancialConnectionsAccountDeactivatedEvent
  | FinancialConnectionsAccountDisconnectedEvent
  | FinancialConnectionsAccountExpectedDeactivationDateUpdatedEvent
  | FinancialConnectionsAccountReactivatedEvent
  | FinancialConnectionsAccountRefreshedBalanceEvent
  | FinancialConnectionsAccountRefreshedInferredBalancesEvent
  | FinancialConnectionsAccountRefreshedOwnershipEvent
  | FinancialConnectionsAccountRefreshedTransactionsEvent
  | FinancialConnectionsAccountSupportedPaymentMethodTypesUpdatedEvent
  | FinancialConnectionsAccountUpcomingAccountNumberExpiryEvent
  | FinancialConnectionsAccountUpcomingDeactivationEvent
  | FinancialConnectionsAuthorizationExpectedDeactivationDateUpdatedEvent
  | FinancialConnectionsAuthorizationUpcomingDeactivationEvent
  | FinancialConnectionsSessionUpdatedEvent
  | FxQuoteExpiredEvent
  | IdentityVerificationSessionCanceledEvent
  | IdentityVerificationSessionCreatedEvent
  | IdentityVerificationSessionProcessingEvent
  | IdentityVerificationSessionRedactedEvent
  | IdentityVerificationSessionRequiresInputEvent
  | IdentityVerificationSessionVerifiedEvent
  | InvoiceCreatedEvent
  | InvoiceDeletedEvent
  | InvoiceFinalizationFailedEvent
  | InvoiceFinalizedEvent
  | InvoiceMarkedUncollectibleEvent
  | InvoiceOverdueEvent
  | InvoiceOverpaidEvent
  | InvoicePaidEvent
  | InvoicePaymentOverpaidEvent
  | InvoicePaymentActionRequiredEvent
  | InvoicePaymentAttemptRequiredEvent
  | InvoicePaymentFailedEvent
  | InvoicePaymentSucceededEvent
  | InvoiceSentEvent
  | InvoiceUpcomingEvent
  | InvoiceUpdatedEvent
  | InvoiceVoidedEvent
  | InvoiceWillBeDueEvent
  | InvoicePaymentDetachedEvent
  | InvoicePaymentPaidEvent
  | InvoiceItemCreatedEvent
  | InvoiceItemDeletedEvent
  | IssuingAuthorizationCreatedEvent
  | IssuingAuthorizationRequestEvent
  | IssuingAuthorizationUpdatedEvent
  | IssuingCardCreatedEvent
  | IssuingCardUpdatedEvent
  | IssuingCardholderCreatedEvent
  | IssuingCardholderUpdatedEvent
  | IssuingDisputeClosedEvent
  | IssuingDisputeCreatedEvent
  | IssuingDisputeFundsReinstatedEvent
  | IssuingDisputeFundsRescindedEvent
  | IssuingDisputeSubmittedEvent
  | IssuingDisputeUpdatedEvent
  | IssuingDisputeSettlementDetailCreatedEvent
  | IssuingDisputeSettlementDetailUpdatedEvent
  | IssuingFraudLiabilityDebitCreatedEvent
  | IssuingPersonalizationDesignActivatedEvent
  | IssuingPersonalizationDesignDeactivatedEvent
  | IssuingPersonalizationDesignRejectedEvent
  | IssuingPersonalizationDesignUpdatedEvent
  | IssuingSettlementCreatedEvent
  | IssuingSettlementUpdatedEvent
  | IssuingTokenCreatedEvent
  | IssuingTokenUpdatedEvent
  | IssuingTransactionCreatedEvent
  | IssuingTransactionPurchaseDetailsReceiptUpdatedEvent
  | IssuingTransactionUpdatedEvent
  | MandateUpdatedEvent
  | PaymentIntentAmountCapturableUpdatedEvent
  | PaymentIntentCanceledEvent
  | PaymentIntentCreatedEvent
  | PaymentIntentExpiredEvent
  | PaymentIntentPartiallyFundedEvent
  | PaymentIntentPaymentFailedEvent
  | PaymentIntentProcessingEvent
  | PaymentIntentRequiresActionEvent
  | PaymentIntentSucceededEvent
  | PaymentLinkCreatedEvent
  | PaymentLinkUpdatedEvent
  | PaymentMethodAttachedEvent
  | PaymentMethodAutomaticallyUpdatedEvent
  | PaymentMethodDetachedEvent
  | PaymentMethodUpdatedEvent
  | PaymentPlanCreatedEvent
  | PaymentPlanInstallmentDueEvent
  | PaymentPlanInstallmentPaidEvent
  | PaymentPlanInstallmentWillBeDueEvent
  | PaymentPlanUpdatedEvent
  | PayoutCanceledEvent
  | PayoutCreatedEvent
  | PayoutFailedEvent
  | PayoutPaidEvent
  | PayoutReconciliationCompletedEvent
  | PayoutUpdatedEvent
  | PersonCreatedEvent
  | PersonDeletedEvent
  | PersonUpdatedEvent
  | PlanCreatedEvent
  | PlanDeletedEvent
  | PlanUpdatedEvent
  | PriceCreatedEvent
  | PriceDeletedEvent
  | PriceUpdatedEvent
  | PricingGroupCreatedEvent
  | PricingGroupDeletedEvent
  | PricingGroupUpdatedEvent
  | PricingGroupMembershipUpdatedEvent
  | PrivacyRedactionJobCanceledEvent
  | PrivacyRedactionJobCreatedEvent
  | PrivacyRedactionJobReadyEvent
  | PrivacyRedactionJobSucceededEvent
  | PrivacyRedactionJobValidationErrorEvent
  | ProductCreatedEvent
  | ProductDeletedEvent
  | ProductUpdatedEvent
  | PromotionCodeCreatedEvent
  | PromotionCodeUpdatedEvent
  | QuoteAcceptFailedEvent
  | QuoteAcceptedEvent
  | QuoteAcceptingEvent
  | QuoteCanceledEvent
  | QuoteCreatedEvent
  | QuoteDraftEvent
  | QuoteFinalizedEvent
  | QuoteReestimateFailedEvent
  | QuoteReestimatedEvent
  | QuoteStaleEvent
  | RadarEarlyFraudWarningCreatedEvent
  | RadarEarlyFraudWarningUpdatedEvent
  | RefundCreatedEvent
  | RefundFailedEvent
  | RefundUpdatedEvent
  | ReportingReportRunFailedEvent
  | ReportingReportRunSucceededEvent
  | ReportingReportTypeUpdatedEvent
  | ReserveHoldCreatedEvent
  | ReserveHoldUpdatedEvent
  | ReservePlanCreatedEvent
  | ReservePlanDisabledEvent
  | ReservePlanExpiredEvent
  | ReservePlanUpdatedEvent
  | ReserveReleaseCreatedEvent
  | ReviewClosedEvent
  | ReviewOpenedEvent
  | SetupIntentCanceledEvent
  | SetupIntentCreatedEvent
  | SetupIntentRequiresActionEvent
  | SetupIntentSetupFailedEvent
  | SetupIntentSucceededEvent
  | SigmaScheduledQueryRunCreatedEvent
  | SourceCanceledEvent
  | SourceChargeableEvent
  | SourceFailedEvent
  | SourceMandateNotificationEvent
  | SourceRefundAttributesRequiredEvent
  | SourceTransactionCreatedEvent
  | SourceTransactionUpdatedEvent
  | SubscriptionScheduleAbortedEvent
  | SubscriptionScheduleCanceledEvent
  | SubscriptionScheduleCompletedEvent
  | SubscriptionScheduleCreatedEvent
  | SubscriptionScheduleExpiringEvent
  | SubscriptionSchedulePriceMigrationFailedEvent
  | SubscriptionScheduleReleasedEvent
  | SubscriptionScheduleUpdatedEvent
  | TaxFormUpdatedEvent
  | TaxSettingsUpdatedEvent
  | TaxRateCreatedEvent
  | TaxRateUpdatedEvent
  | TerminalDeviceAssetVersionAppReviewApprovedEvent
  | TerminalDeviceAssetVersionAppReviewRejectedEvent
  | TerminalReaderActionFailedEvent
  | TerminalReaderActionSucceededEvent
  | TerminalReaderActionUpdatedEvent
  | TerminalReaderDeploymentDeferredEvent
  | TerminalReaderDeploymentFailedEvent
  | TerminalReaderDeploymentSucceededEvent
  | TestHelpersTestClockAdvancingEvent
  | TestHelpersTestClockCreatedEvent
  | TestHelpersTestClockDeletedEvent
  | TestHelpersTestClockInternalFailureEvent
  | TestHelpersTestClockReadyEvent
  | ThreeDSecureAuthenticationCanceledEvent
  | ThreeDSecureAuthenticationChallengeStartedEvent
  | ThreeDSecureAuthenticationErroredEvent
  | ThreeDSecureAuthenticationFailedEvent
  | ThreeDSecureAuthenticationRequiresChallengeEvent
  | ThreeDSecureAuthenticationRequiresSubmissionEvent
  | ThreeDSecureAuthenticationSucceededEvent
  | TopupCanceledEvent
  | TopupCreatedEvent
  | TopupFailedEvent
  | TopupReversedEvent
  | TopupSucceededEvent
  | TransferCreatedEvent
  | TransferReversedEvent
  | TransferUpdatedEvent
  | TreasuryCreditReversalCreatedEvent
  | TreasuryCreditReversalPostedEvent
  | TreasuryDebitReversalCompletedEvent
  | TreasuryDebitReversalCreatedEvent
  | TreasuryDebitReversalInitialCreditGrantedEvent
  | TreasuryFinancialAccountClosedEvent
  | TreasuryFinancialAccountCreatedEvent
  | TreasuryFinancialAccountFeaturesStatusUpdatedEvent
  | TreasuryInboundTransferCanceledEvent
  | TreasuryInboundTransferCreatedEvent
  | TreasuryInboundTransferFailedEvent
  | TreasuryInboundTransferSucceededEvent
  | TreasuryOutboundPaymentCanceledEvent
  | TreasuryOutboundPaymentCreatedEvent
  | TreasuryOutboundPaymentExpectedArrivalDateUpdatedEvent
  | TreasuryOutboundPaymentFailedEvent
  | TreasuryOutboundPaymentPostedEvent
  | TreasuryOutboundPaymentReturnedEvent
  | TreasuryOutboundPaymentTrackingDetailsUpdatedEvent
  | TreasuryOutboundTransferCanceledEvent
  | TreasuryOutboundTransferCreatedEvent
  | TreasuryOutboundTransferExpectedArrivalDateUpdatedEvent
  | TreasuryOutboundTransferFailedEvent
  | TreasuryOutboundTransferPostedEvent
  | TreasuryOutboundTransferReturnedEvent
  | TreasuryOutboundTransferTrackingDetailsUpdatedEvent
  | TreasuryReceivedCreditCreatedEvent
  | TreasuryReceivedCreditFailedEvent
  | TreasuryReceivedCreditSucceededEvent
  | TreasuryReceivedDebitCreatedEvent;

/**
 * Occurs whenever a user authorizes an application. Sent to the related application only.
 */
export interface AccountApplicationAuthorizedEvent extends EventBase {
  type: 'account.application.authorized';
  data: AccountApplicationAuthorizedEvent.Data;
}

export namespace AccountApplicationAuthorizedEvent {
  export interface Data extends Event.Data {
    object: Application;

    previous_attributes?: Partial<Application>;
  }
}

/**
 * Occurs whenever a user deauthorizes an application. Sent to the related application only.
 */
export interface AccountApplicationDeauthorizedEvent extends EventBase {
  type: 'account.application.deauthorized';
  data: AccountApplicationDeauthorizedEvent.Data;
}

export namespace AccountApplicationDeauthorizedEvent {
  export interface Data extends Event.Data {
    object: Application;

    previous_attributes?: Partial<Application>;
  }
}

/**
 * Occurs whenever an external account is created.
 */
export interface AccountExternalAccountCreatedEvent extends EventBase {
  type: 'account.external_account.created';
  data: AccountExternalAccountCreatedEvent.Data;
}

export namespace AccountExternalAccountCreatedEvent {
  export interface Data extends Event.Data {
    object: ExternalAccount;

    previous_attributes?: Partial<ExternalAccount>;
  }
}

/**
 * Occurs whenever an external account is deleted.
 */
export interface AccountExternalAccountDeletedEvent extends EventBase {
  type: 'account.external_account.deleted';
  data: AccountExternalAccountDeletedEvent.Data;
}

export namespace AccountExternalAccountDeletedEvent {
  export interface Data extends Event.Data {
    object: ExternalAccount;

    previous_attributes?: Partial<ExternalAccount>;
  }
}

/**
 * Occurs whenever an external account is updated.
 */
export interface AccountExternalAccountUpdatedEvent extends EventBase {
  type: 'account.external_account.updated';
  data: AccountExternalAccountUpdatedEvent.Data;
}

export namespace AccountExternalAccountUpdatedEvent {
  export interface Data extends Event.Data {
    object: ExternalAccount;

    previous_attributes?: Partial<ExternalAccount>;
  }
}

/**
 * Occurs whenever an account status or property has changed.
 */
export interface AccountUpdatedEvent extends EventBase {
  type: 'account.updated';
  data: AccountUpdatedEvent.Data;
}

export namespace AccountUpdatedEvent {
  export interface Data extends Event.Data {
    object: Account;

    previous_attributes?: Partial<Account>;
  }
}

/**
 * Occurs whenever an AccountNotice is created.
 */
export interface AccountNoticeCreatedEvent extends EventBase {
  type: 'account_notice.created';
  data: AccountNoticeCreatedEvent.Data;
}

export namespace AccountNoticeCreatedEvent {
  export interface Data extends Event.Data {
    object: AccountNotice;

    previous_attributes?: Partial<AccountNotice>;
  }
}

/**
 * Occurs whenever an AccountNotice is updated.
 */
export interface AccountNoticeUpdatedEvent extends EventBase {
  type: 'account_notice.updated';
  data: AccountNoticeUpdatedEvent.Data;
}

export namespace AccountNoticeUpdatedEvent {
  export interface Data extends Event.Data {
    object: AccountNotice;

    previous_attributes?: Partial<AccountNotice>;
  }
}

/**
 * Occurs whenever an application fee is created on a charge.
 */
export interface ApplicationFeeCreatedEvent extends EventBase {
  type: 'application_fee.created';
  data: ApplicationFeeCreatedEvent.Data;
}

export namespace ApplicationFeeCreatedEvent {
  export interface Data extends Event.Data {
    object: ApplicationFee;

    previous_attributes?: Partial<ApplicationFee>;
  }
}

/**
 * Occurs whenever an application fee refund is updated.
 */
export interface ApplicationFeeRefundUpdatedEvent extends EventBase {
  type: 'application_fee.refund.updated';
  data: ApplicationFeeRefundUpdatedEvent.Data;
}

export namespace ApplicationFeeRefundUpdatedEvent {
  export interface Data extends Event.Data {
    object: FeeRefund;

    previous_attributes?: Partial<FeeRefund>;
  }
}

/**
 * Occurs whenever an application fee is refunded, whether from refunding a charge or from [refunding the application fee directly](#fee_refunds). This includes partial refunds.
 */
export interface ApplicationFeeRefundedEvent extends EventBase {
  type: 'application_fee.refunded';
  data: ApplicationFeeRefundedEvent.Data;
}

export namespace ApplicationFeeRefundedEvent {
  export interface Data extends Event.Data {
    object: ApplicationFee;

    previous_attributes?: Partial<ApplicationFee>;
  }
}

/**
 * Occurs whenever a user installs a Stripe app. Sent to the app developer, embedding platform, and installing merchant.
 */
export interface AppsInstallCreatedEvent extends EventBase {
  type: 'apps.install.created';
  data: AppsInstallCreatedEvent.Data;
}

export namespace AppsInstallCreatedEvent {
  export interface Data extends Event.Data {
    object: Apps.Install;

    previous_attributes?: Partial<Apps.Install>;
  }
}

/**
 * Occurs whenever a user uninstalls a Stripe app. Sent to the app developer, embedding platform, and installing merchant.
 */
export interface AppsInstallDeletedEvent extends EventBase {
  type: 'apps.install.deleted';
  data: AppsInstallDeletedEvent.Data;
}

export namespace AppsInstallDeletedEvent {
  export interface Data extends Event.Data {
    object: Apps.Install;

    previous_attributes?: Partial<Apps.Install>;
  }
}

/**
 * Occurs whenever a user updates a Stripe app. Sent to the app developer, embedding platform, and installing merchant.
 */
export interface AppsInstallUpdatedEvent extends EventBase {
  type: 'apps.install.updated';
  data: AppsInstallUpdatedEvent.Data;
}

export namespace AppsInstallUpdatedEvent {
  export interface Data extends Event.Data {
    object: Apps.Install;

    previous_attributes?: Partial<Apps.Install>;
  }
}

/**
 * Occurs whenever your Stripe balance has been updated (e.g., when a charge is available to be paid out). By default, Stripe automatically transfers funds in your balance to your bank account on a daily basis. This event is not fired for negative transactions.
 */
export interface BalanceAvailableEvent extends EventBase {
  type: 'balance.available';
  data: BalanceAvailableEvent.Data;
}

export namespace BalanceAvailableEvent {
  export interface Data extends Event.Data {
    object: Balance;

    previous_attributes?: Partial<Balance>;
  }
}

/**
 * Occurs whenever a balance settings status or property has changed.
 */
export interface BalanceSettingsUpdatedEvent extends EventBase {
  type: 'balance_settings.updated';
  data: BalanceSettingsUpdatedEvent.Data;
}

export namespace BalanceSettingsUpdatedEvent {
  export interface Data extends Event.Data {
    object: BalanceSettings;

    previous_attributes?: Partial<BalanceSettings>;
  }
}

/**
 * Occurs whenever your custom alert threshold is recovered from a previous exceeded state.
 */
export interface BillingAlertRecoveredEvent extends EventBase {
  type: 'billing.alert.recovered';
  data: BillingAlertRecoveredEvent.Data;
}

export namespace BillingAlertRecoveredEvent {
  export interface Data extends Event.Data {
    object: Billing.AlertRecovered;

    previous_attributes?: Partial<Billing.AlertRecovered>;
  }
}

/**
 * Occurs whenever your custom alert threshold is met.
 */
export interface BillingAlertTriggeredEvent extends EventBase {
  type: 'billing.alert.triggered';
  data: BillingAlertTriggeredEvent.Data;
}

export namespace BillingAlertTriggeredEvent {
  export interface Data extends Event.Data {
    object: Billing.AlertTriggered;

    previous_attributes?: Partial<Billing.AlertTriggered>;
  }
}

/**
 * Occurs when a credit balance transaction is created
 */
export interface BillingCreditBalanceTransactionCreatedEvent extends EventBase {
  type: 'billing.credit_balance_transaction.created';
  data: BillingCreditBalanceTransactionCreatedEvent.Data;
}

export namespace BillingCreditBalanceTransactionCreatedEvent {
  export interface Data extends Event.Data {
    object: Billing.CreditBalanceTransaction;

    previous_attributes?: Partial<Billing.CreditBalanceTransaction>;
  }
}

/**
 * Occurs when a credit grant is created
 */
export interface BillingCreditGrantCreatedEvent extends EventBase {
  type: 'billing.credit_grant.created';
  data: BillingCreditGrantCreatedEvent.Data;
}

export namespace BillingCreditGrantCreatedEvent {
  export interface Data extends Event.Data {
    object: Billing.CreditGrant;

    previous_attributes?: Partial<Billing.CreditGrant>;
  }
}

/**
 * Occurs when a credit grant is updated
 */
export interface BillingCreditGrantUpdatedEvent extends EventBase {
  type: 'billing.credit_grant.updated';
  data: BillingCreditGrantUpdatedEvent.Data;
}

export namespace BillingCreditGrantUpdatedEvent {
  export interface Data extends Event.Data {
    object: Billing.CreditGrant;

    previous_attributes?: Partial<Billing.CreditGrant>;
  }
}

/**
 * Occurs when a meter is created
 */
export interface BillingMeterCreatedEvent extends EventBase {
  type: 'billing.meter.created';
  data: BillingMeterCreatedEvent.Data;
}

export namespace BillingMeterCreatedEvent {
  export interface Data extends Event.Data {
    object: Billing.Meter;

    previous_attributes?: Partial<Billing.Meter>;
  }
}

/**
 * Occurs when a meter is deactivated
 */
export interface BillingMeterDeactivatedEvent extends EventBase {
  type: 'billing.meter.deactivated';
  data: BillingMeterDeactivatedEvent.Data;
}

export namespace BillingMeterDeactivatedEvent {
  export interface Data extends Event.Data {
    object: Billing.Meter;

    previous_attributes?: Partial<Billing.Meter>;
  }
}

/**
 * Occurs when a meter is reactivated
 */
export interface BillingMeterReactivatedEvent extends EventBase {
  type: 'billing.meter.reactivated';
  data: BillingMeterReactivatedEvent.Data;
}

export namespace BillingMeterReactivatedEvent {
  export interface Data extends Event.Data {
    object: Billing.Meter;

    previous_attributes?: Partial<Billing.Meter>;
  }
}

/**
 * Occurs when a meter is updated
 */
export interface BillingMeterUpdatedEvent extends EventBase {
  type: 'billing.meter.updated';
  data: BillingMeterUpdatedEvent.Data;
}

export namespace BillingMeterUpdatedEvent {
  export interface Data extends Event.Data {
    object: Billing.Meter;

    previous_attributes?: Partial<Billing.Meter>;
  }
}

/**
 * Occurs whenever a portal configuration is created.
 */
export interface BillingPortalConfigurationCreatedEvent extends EventBase {
  type: 'billing_portal.configuration.created';
  data: BillingPortalConfigurationCreatedEvent.Data;
}

export namespace BillingPortalConfigurationCreatedEvent {
  export interface Data extends Event.Data {
    object: BillingPortal.Configuration;

    previous_attributes?: Partial<BillingPortal.Configuration>;
  }
}

/**
 * Occurs whenever a portal configuration is updated.
 */
export interface BillingPortalConfigurationUpdatedEvent extends EventBase {
  type: 'billing_portal.configuration.updated';
  data: BillingPortalConfigurationUpdatedEvent.Data;
}

export namespace BillingPortalConfigurationUpdatedEvent {
  export interface Data extends Event.Data {
    object: BillingPortal.Configuration;

    previous_attributes?: Partial<BillingPortal.Configuration>;
  }
}

/**
 * Occurs whenever a portal session is created.
 */
export interface BillingPortalSessionCreatedEvent extends EventBase {
  type: 'billing_portal.session.created';
  data: BillingPortalSessionCreatedEvent.Data;
}

export namespace BillingPortalSessionCreatedEvent {
  export interface Data extends Event.Data {
    object: BillingPortal.Session;

    previous_attributes?: Partial<BillingPortal.Session>;
  }
}

/**
 * Occurs whenever a capability has new requirements or a new status.
 */
export interface CapabilityUpdatedEvent extends EventBase {
  type: 'capability.updated';
  data: CapabilityUpdatedEvent.Data;
}

export namespace CapabilityUpdatedEvent {
  export interface Data extends Event.Data {
    object: Capability;

    previous_attributes?: Partial<Capability>;
  }
}

/**
 * Occurs whenever a connected account accepts a financing offer.
 */
export interface CapitalFinancingOfferAcceptedEvent extends EventBase {
  type: 'capital.financing_offer.accepted';
  data: CapitalFinancingOfferAcceptedEvent.Data;
}

export namespace CapitalFinancingOfferAcceptedEvent {
  export interface Data extends Event.Data {
    object: Capital.FinancingOffer;

    previous_attributes?: Partial<Capital.FinancingOffer>;
  }
}

/**
 * Occurs whenever a financing offer is canceled.
 */
export interface CapitalFinancingOfferCanceledEvent extends EventBase {
  type: 'capital.financing_offer.canceled';
  data: CapitalFinancingOfferCanceledEvent.Data;
}

export namespace CapitalFinancingOfferCanceledEvent {
  export interface Data extends Event.Data {
    object: Capital.FinancingOffer;

    previous_attributes?: Partial<Capital.FinancingOffer>;
  }
}

/**
 * Occurs whenever a new financing offer is created for a connected account.
 */
export interface CapitalFinancingOfferCreatedEvent extends EventBase {
  type: 'capital.financing_offer.created';
  data: CapitalFinancingOfferCreatedEvent.Data;
}

export namespace CapitalFinancingOfferCreatedEvent {
  export interface Data extends Event.Data {
    object: Capital.FinancingOffer;

    previous_attributes?: Partial<Capital.FinancingOffer>;
  }
}

/**
 * Occurs whenever a financing offer expires.
 */
export interface CapitalFinancingOfferExpiredEvent extends EventBase {
  type: 'capital.financing_offer.expired';
  data: CapitalFinancingOfferExpiredEvent.Data;
}

export namespace CapitalFinancingOfferExpiredEvent {
  export interface Data extends Event.Data {
    object: Capital.FinancingOffer;

    previous_attributes?: Partial<Capital.FinancingOffer>;
  }
}

/**
 * Occurs whenever a financing offer is fully repaid.
 */
export interface CapitalFinancingOfferFullyRepaidEvent extends EventBase {
  type: 'capital.financing_offer.fully_repaid';
  data: CapitalFinancingOfferFullyRepaidEvent.Data;
}

export namespace CapitalFinancingOfferFullyRepaidEvent {
  export interface Data extends Event.Data {
    object: Capital.FinancingOffer;

    previous_attributes?: Partial<Capital.FinancingOffer>;
  }
}

/**
 * Occurs whenever a financing offer is paid out.
 */
export interface CapitalFinancingOfferPaidOutEvent extends EventBase {
  type: 'capital.financing_offer.paid_out';
  data: CapitalFinancingOfferPaidOutEvent.Data;
}

export namespace CapitalFinancingOfferPaidOutEvent {
  export interface Data extends Event.Data {
    object: Capital.FinancingOffer;

    previous_attributes?: Partial<Capital.FinancingOffer>;
  }
}

/**
 * Occurs whenever a financing offer is rejected.
 */
export interface CapitalFinancingOfferRejectedEvent extends EventBase {
  type: 'capital.financing_offer.rejected';
  data: CapitalFinancingOfferRejectedEvent.Data;
}

export namespace CapitalFinancingOfferRejectedEvent {
  export interface Data extends Event.Data {
    object: Capital.FinancingOffer;

    previous_attributes?: Partial<Capital.FinancingOffer>;
  }
}

/**
 * Occurs whenever a replacement for a financing offer has been created. More details can be [found here](https://docs.stripe.com/capital/replacements).
 */
export interface CapitalFinancingOfferReplacementCreatedEvent
  extends EventBase {
  type: 'capital.financing_offer.replacement_created';
  data: CapitalFinancingOfferReplacementCreatedEvent.Data;
}

export namespace CapitalFinancingOfferReplacementCreatedEvent {
  export interface Data extends Event.Data {
    object: Capital.FinancingOffer;

    previous_attributes?: Partial<Capital.FinancingOffer>;
  }
}

/**
 * Occurs whenever a financing transaction is created.
 */
export interface CapitalFinancingTransactionCreatedEvent extends EventBase {
  type: 'capital.financing_transaction.created';
  data: CapitalFinancingTransactionCreatedEvent.Data;
}

export namespace CapitalFinancingTransactionCreatedEvent {
  export interface Data extends Event.Data {
    object: Capital.FinancingTransaction;

    previous_attributes?: Partial<Capital.FinancingTransaction>;
  }
}

/**
 * Occurs whenever there is a positive remaining cash balance after Stripe automatically reconciles new funds into the cash balance. If you enabled manual reconciliation, this webhook will fire whenever there are new funds into the cash balance.
 */
export interface CashBalanceFundsAvailableEvent extends EventBase {
  type: 'cash_balance.funds_available';
  data: CashBalanceFundsAvailableEvent.Data;
}

export namespace CashBalanceFundsAvailableEvent {
  export interface Data extends Event.Data {
    object: CashBalance;

    previous_attributes?: Partial<CashBalance>;
  }
}

/**
 * Occurs whenever a previously uncaptured charge is captured.
 */
export interface ChargeCapturedEvent extends EventBase {
  type: 'charge.captured';
  data: ChargeCapturedEvent.Data;
}

export namespace ChargeCapturedEvent {
  export interface Data extends Event.Data {
    object: Charge;

    previous_attributes?: Partial<Charge>;
  }
}

/**
 * Occurs when a dispute is closed and the dispute status changes to `lost`, `warning_closed`, or `won`.
 */
export interface ChargeDisputeClosedEvent extends EventBase {
  type: 'charge.dispute.closed';
  data: ChargeDisputeClosedEvent.Data;
}

export namespace ChargeDisputeClosedEvent {
  export interface Data extends Event.Data {
    object: Dispute;

    previous_attributes?: Partial<Dispute>;
  }
}

/**
 * Occurs whenever a customer disputes a charge with their bank.
 */
export interface ChargeDisputeCreatedEvent extends EventBase {
  type: 'charge.dispute.created';
  data: ChargeDisputeCreatedEvent.Data;
}

export namespace ChargeDisputeCreatedEvent {
  export interface Data extends Event.Data {
    object: Dispute;

    previous_attributes?: Partial<Dispute>;
  }
}

/**
 * Occurs when funds are reinstated to your account after a dispute is closed. This includes [partially refunded payments](https://docs.stripe.com/disputes#disputes-on-partially-refunded-payments).
 */
export interface ChargeDisputeFundsReinstatedEvent extends EventBase {
  type: 'charge.dispute.funds_reinstated';
  data: ChargeDisputeFundsReinstatedEvent.Data;
}

export namespace ChargeDisputeFundsReinstatedEvent {
  export interface Data extends Event.Data {
    object: Dispute;

    previous_attributes?: Partial<Dispute>;
  }
}

/**
 * Occurs when funds are removed from your account due to a dispute.
 */
export interface ChargeDisputeFundsWithdrawnEvent extends EventBase {
  type: 'charge.dispute.funds_withdrawn';
  data: ChargeDisputeFundsWithdrawnEvent.Data;
}

export namespace ChargeDisputeFundsWithdrawnEvent {
  export interface Data extends Event.Data {
    object: Dispute;

    previous_attributes?: Partial<Dispute>;
  }
}

/**
 * Occurs when the dispute is updated (usually with evidence).
 */
export interface ChargeDisputeUpdatedEvent extends EventBase {
  type: 'charge.dispute.updated';
  data: ChargeDisputeUpdatedEvent.Data;
}

export namespace ChargeDisputeUpdatedEvent {
  export interface Data extends Event.Data {
    object: Dispute;

    previous_attributes?: Partial<Dispute>;
  }
}

/**
 * Occurs whenever an uncaptured charge expires.
 */
export interface ChargeExpiredEvent extends EventBase {
  type: 'charge.expired';
  data: ChargeExpiredEvent.Data;
}

export namespace ChargeExpiredEvent {
  export interface Data extends Event.Data {
    object: Charge;

    previous_attributes?: Partial<Charge>;
  }
}

/**
 * Occurs whenever a failed charge attempt occurs.
 */
export interface ChargeFailedEvent extends EventBase {
  type: 'charge.failed';
  data: ChargeFailedEvent.Data;
}

export namespace ChargeFailedEvent {
  export interface Data extends Event.Data {
    object: Charge;

    previous_attributes?: Partial<Charge>;
  }
}

/**
 * Occurs whenever a pending charge is created.
 */
export interface ChargePendingEvent extends EventBase {
  type: 'charge.pending';
  data: ChargePendingEvent.Data;
}

export namespace ChargePendingEvent {
  export interface Data extends Event.Data {
    object: Charge;

    previous_attributes?: Partial<Charge>;
  }
}

/**
 * Occurs whenever a refund is updated on selected payment methods. For updates on all refunds, listen to `refund.updated` instead.
 */
export interface ChargeRefundUpdatedEvent extends EventBase {
  type: 'charge.refund.updated';
  data: ChargeRefundUpdatedEvent.Data;
}

export namespace ChargeRefundUpdatedEvent {
  export interface Data extends Event.Data {
    object: Refund;

    previous_attributes?: Partial<Refund>;
  }
}

/**
 * Occurs whenever a charge is refunded, including partial refunds. Listen to `refund.created` for information about the refund.
 */
export interface ChargeRefundedEvent extends EventBase {
  type: 'charge.refunded';
  data: ChargeRefundedEvent.Data;
}

export namespace ChargeRefundedEvent {
  export interface Data extends Event.Data {
    object: Charge;

    previous_attributes?: Partial<Charge>;
  }
}

/**
 * Occurs whenever a charge is successful.
 */
export interface ChargeSucceededEvent extends EventBase {
  type: 'charge.succeeded';
  data: ChargeSucceededEvent.Data;
}

export namespace ChargeSucceededEvent {
  export interface Data extends Event.Data {
    object: Charge;

    previous_attributes?: Partial<Charge>;
  }
}

/**
 * Occurs whenever a charge description or metadata is updated, or upon an asynchronous capture.
 */
export interface ChargeUpdatedEvent extends EventBase {
  type: 'charge.updated';
  data: ChargeUpdatedEvent.Data;
}

export namespace ChargeUpdatedEvent {
  export interface Data extends Event.Data {
    object: Charge;

    previous_attributes?: Partial<Charge>;
  }
}

/**
 * Occurs when a payment intent using a delayed payment method fails.
 */
export interface CheckoutSessionAsyncPaymentFailedEvent extends EventBase {
  type: 'checkout.session.async_payment_failed';
  data: CheckoutSessionAsyncPaymentFailedEvent.Data;
}

export namespace CheckoutSessionAsyncPaymentFailedEvent {
  export interface Data extends Event.Data {
    object: Checkout.Session;

    previous_attributes?: Partial<Checkout.Session>;
  }
}

/**
 * Occurs when a payment intent using a delayed payment method finally succeeds.
 */
export interface CheckoutSessionAsyncPaymentSucceededEvent extends EventBase {
  type: 'checkout.session.async_payment_succeeded';
  data: CheckoutSessionAsyncPaymentSucceededEvent.Data;
}

export namespace CheckoutSessionAsyncPaymentSucceededEvent {
  export interface Data extends Event.Data {
    object: Checkout.Session;

    previous_attributes?: Partial<Checkout.Session>;
  }
}

/**
 * Occurs when a Checkout Session has been successfully completed.
 */
export interface CheckoutSessionCompletedEvent extends EventBase {
  type: 'checkout.session.completed';
  data: CheckoutSessionCompletedEvent.Data;
}

export namespace CheckoutSessionCompletedEvent {
  export interface Data extends Event.Data {
    object: Checkout.Session;

    previous_attributes?: Partial<Checkout.Session>;
  }
}

/**
 * Occurs when a Checkout Session is expired.
 */
export interface CheckoutSessionExpiredEvent extends EventBase {
  type: 'checkout.session.expired';
  data: CheckoutSessionExpiredEvent.Data;
}

export namespace CheckoutSessionExpiredEvent {
  export interface Data extends Event.Data {
    object: Checkout.Session;

    previous_attributes?: Partial<Checkout.Session>;
  }
}

/**
 * Occurs when a Climate order is canceled.
 */
export interface ClimateOrderCanceledEvent extends EventBase {
  type: 'climate.order.canceled';
  data: ClimateOrderCanceledEvent.Data;
}

export namespace ClimateOrderCanceledEvent {
  export interface Data extends Event.Data {
    object: Climate.Order;

    previous_attributes?: Partial<Climate.Order>;
  }
}

/**
 * Occurs when a Climate order is created.
 */
export interface ClimateOrderCreatedEvent extends EventBase {
  type: 'climate.order.created';
  data: ClimateOrderCreatedEvent.Data;
}

export namespace ClimateOrderCreatedEvent {
  export interface Data extends Event.Data {
    object: Climate.Order;

    previous_attributes?: Partial<Climate.Order>;
  }
}

/**
 * Occurs when a Climate order is delayed.
 */
export interface ClimateOrderDelayedEvent extends EventBase {
  type: 'climate.order.delayed';
  data: ClimateOrderDelayedEvent.Data;
}

export namespace ClimateOrderDelayedEvent {
  export interface Data extends Event.Data {
    object: Climate.Order;

    previous_attributes?: Partial<Climate.Order>;
  }
}

/**
 * Occurs when a Climate order is delivered.
 */
export interface ClimateOrderDeliveredEvent extends EventBase {
  type: 'climate.order.delivered';
  data: ClimateOrderDeliveredEvent.Data;
}

export namespace ClimateOrderDeliveredEvent {
  export interface Data extends Event.Data {
    object: Climate.Order;

    previous_attributes?: Partial<Climate.Order>;
  }
}

/**
 * Occurs when a Climate order's product is substituted for another.
 */
export interface ClimateOrderProductSubstitutedEvent extends EventBase {
  type: 'climate.order.product_substituted';
  data: ClimateOrderProductSubstitutedEvent.Data;
}

export namespace ClimateOrderProductSubstitutedEvent {
  export interface Data extends Event.Data {
    object: Climate.Order;

    previous_attributes?: Partial<Climate.Order>;
  }
}

/**
 * Occurs when a Climate product is created.
 */
export interface ClimateProductCreatedEvent extends EventBase {
  type: 'climate.product.created';
  data: ClimateProductCreatedEvent.Data;
}

export namespace ClimateProductCreatedEvent {
  export interface Data extends Event.Data {
    object: Climate.Product;

    previous_attributes?: Partial<Climate.Product>;
  }
}

/**
 * Occurs when a Climate product is updated.
 */
export interface ClimateProductPricingUpdatedEvent extends EventBase {
  type: 'climate.product.pricing_updated';
  data: ClimateProductPricingUpdatedEvent.Data;
}

export namespace ClimateProductPricingUpdatedEvent {
  export interface Data extends Event.Data {
    object: Climate.Product;

    previous_attributes?: Partial<Climate.Product>;
  }
}

/**
 * Occurs whenever a coupon is created.
 */
export interface CouponCreatedEvent extends EventBase {
  type: 'coupon.created';
  data: CouponCreatedEvent.Data;
}

export namespace CouponCreatedEvent {
  export interface Data extends Event.Data {
    object: Coupon;

    previous_attributes?: Partial<Coupon>;
  }
}

/**
 * Occurs whenever a coupon is deleted.
 */
export interface CouponDeletedEvent extends EventBase {
  type: 'coupon.deleted';
  data: CouponDeletedEvent.Data;
}

export namespace CouponDeletedEvent {
  export interface Data extends Event.Data {
    object: Coupon;

    previous_attributes?: Partial<Coupon>;
  }
}

/**
 * Occurs whenever a coupon is updated.
 */
export interface CouponUpdatedEvent extends EventBase {
  type: 'coupon.updated';
  data: CouponUpdatedEvent.Data;
}

export namespace CouponUpdatedEvent {
  export interface Data extends Event.Data {
    object: Coupon;

    previous_attributes?: Partial<Coupon>;
  }
}

/**
 * Occurs whenever a credit note is created.
 */
export interface CreditNoteCreatedEvent extends EventBase {
  type: 'credit_note.created';
  data: CreditNoteCreatedEvent.Data;
}

export namespace CreditNoteCreatedEvent {
  export interface Data extends Event.Data {
    object: CreditNote;

    previous_attributes?: Partial<CreditNote>;
  }
}

/**
 * Occurs whenever a credit note is updated.
 */
export interface CreditNoteUpdatedEvent extends EventBase {
  type: 'credit_note.updated';
  data: CreditNoteUpdatedEvent.Data;
}

export namespace CreditNoteUpdatedEvent {
  export interface Data extends Event.Data {
    object: CreditNote;

    previous_attributes?: Partial<CreditNote>;
  }
}

/**
 * Occurs whenever a credit note is voided.
 */
export interface CreditNoteVoidedEvent extends EventBase {
  type: 'credit_note.voided';
  data: CreditNoteVoidedEvent.Data;
}

export namespace CreditNoteVoidedEvent {
  export interface Data extends Event.Data {
    object: CreditNote;

    previous_attributes?: Partial<CreditNote>;
  }
}

/**
 * Occurs whenever a new customer is created.
 */
export interface CustomerCreatedEvent extends EventBase {
  type: 'customer.created';
  data: CustomerCreatedEvent.Data;
}

export namespace CustomerCreatedEvent {
  export interface Data extends Event.Data {
    object: Customer;

    previous_attributes?: Partial<Customer>;
  }
}

/**
 * Occurs whenever a customer is deleted.
 */
export interface CustomerDeletedEvent extends EventBase {
  type: 'customer.deleted';
  data: CustomerDeletedEvent.Data;
}

export namespace CustomerDeletedEvent {
  export interface Data extends Event.Data {
    object: Customer;

    previous_attributes?: Partial<Customer>;
  }
}

/**
 * Occurs whenever a coupon is attached to a customer.
 */
export interface CustomerDiscountCreatedEvent extends EventBase {
  type: 'customer.discount.created';
  data: CustomerDiscountCreatedEvent.Data;
}

export namespace CustomerDiscountCreatedEvent {
  export interface Data extends Event.Data {
    object: Discount;

    previous_attributes?: Partial<Discount>;
  }
}

/**
 * Occurs whenever a coupon is removed from a customer.
 */
export interface CustomerDiscountDeletedEvent extends EventBase {
  type: 'customer.discount.deleted';
  data: CustomerDiscountDeletedEvent.Data;
}

export namespace CustomerDiscountDeletedEvent {
  export interface Data extends Event.Data {
    object: Discount;

    previous_attributes?: Partial<Discount>;
  }
}

/**
 * Occurs whenever a customer is switched from one coupon to another.
 */
export interface CustomerDiscountUpdatedEvent extends EventBase {
  type: 'customer.discount.updated';
  data: CustomerDiscountUpdatedEvent.Data;
}

export namespace CustomerDiscountUpdatedEvent {
  export interface Data extends Event.Data {
    object: Discount;

    previous_attributes?: Partial<Discount>;
  }
}

/**
 * Occurs whenever a new source is created for a customer.
 */
export interface CustomerSourceCreatedEvent extends EventBase {
  type: 'customer.source.created';
  data: CustomerSourceCreatedEvent.Data;
}

export namespace CustomerSourceCreatedEvent {
  export interface Data extends Event.Data {
    object: CustomerSource;

    previous_attributes?: Partial<CustomerSource>;
  }
}

/**
 * Occurs whenever a source is removed from a customer.
 */
export interface CustomerSourceDeletedEvent extends EventBase {
  type: 'customer.source.deleted';
  data: CustomerSourceDeletedEvent.Data;
}

export namespace CustomerSourceDeletedEvent {
  export interface Data extends Event.Data {
    object: CustomerSource;

    previous_attributes?: Partial<CustomerSource>;
  }
}

/**
 * Occurs whenever a card or source will expire at the end of the month. This event only works with legacy integrations using Card or Source objects. If you use the PaymentMethod API, this event won't occur.
 */
export interface CustomerSourceExpiringEvent extends EventBase {
  type: 'customer.source.expiring';
  data: CustomerSourceExpiringEvent.Data;
}

export namespace CustomerSourceExpiringEvent {
  export interface Data extends Event.Data {
    object: CustomerSource;

    previous_attributes?: Partial<CustomerSource>;
  }
}

/**
 * Occurs whenever a source's details are changed.
 */
export interface CustomerSourceUpdatedEvent extends EventBase {
  type: 'customer.source.updated';
  data: CustomerSourceUpdatedEvent.Data;
}

export namespace CustomerSourceUpdatedEvent {
  export interface Data extends Event.Data {
    object: CustomerSource;

    previous_attributes?: Partial<CustomerSource>;
  }
}

/**
 * Occurs whenever collection is paused on a customer's subscription. Only applies when [payment collection](https://docs.stripe.com/billing/subscriptions/pause) is paused, not when subscriptions enter `status=paused`.
 */
export interface CustomerSubscriptionCollectionPausedEvent extends EventBase {
  type: 'customer.subscription.collection_paused';
  data: CustomerSubscriptionCollectionPausedEvent.Data;
}

export namespace CustomerSubscriptionCollectionPausedEvent {
  export interface Data extends Event.Data {
    object: Subscription;

    previous_attributes?: Partial<Subscription>;
  }
}

/**
 * Occurs whenever collection is resumed on a customer's subscription that is currently paused. Only applies when [payment collection](https://docs.stripe.com/billing/subscriptions/pause) is resumed, not when subscriptions exit `status=paused`.
 */
export interface CustomerSubscriptionCollectionResumedEvent extends EventBase {
  type: 'customer.subscription.collection_resumed';
  data: CustomerSubscriptionCollectionResumedEvent.Data;
}

export namespace CustomerSubscriptionCollectionResumedEvent {
  export interface Data extends Event.Data {
    object: Subscription;

    previous_attributes?: Partial<Subscription>;
  }
}

/**
 * Occurs whenever a customer is signed up for a new plan.
 */
export interface CustomerSubscriptionCreatedEvent extends EventBase {
  type: 'customer.subscription.created';
  data: CustomerSubscriptionCreatedEvent.Data;
}

export namespace CustomerSubscriptionCreatedEvent {
  export interface Data extends Event.Data {
    object: Subscription;

    previous_attributes?: Partial<Subscription>;
  }
}

/**
 * An ad-hoc custom event that is sent based on user configured [Automation](https://docs.stripe.com/billing/automations#send-custom-webhook-event-action).
 */
export interface CustomerSubscriptionCustomEventEvent extends EventBase {
  type: 'customer.subscription.custom_event';
  data: CustomerSubscriptionCustomEventEvent.Data;
}

export namespace CustomerSubscriptionCustomEventEvent {
  export interface Data extends Event.Data {
    object: Subscription;

    previous_attributes?: Partial<Subscription>;
  }
}

/**
 * Occurs whenever a customer's subscription ends.
 */
export interface CustomerSubscriptionDeletedEvent extends EventBase {
  type: 'customer.subscription.deleted';
  data: CustomerSubscriptionDeletedEvent.Data;
}

export namespace CustomerSubscriptionDeletedEvent {
  export interface Data extends Event.Data {
    object: Subscription;

    previous_attributes?: Partial<Subscription>;
  }
}

/**
 * Occurs whenever a customer's subscription is paused. Only applies when subscriptions enter `status=paused`, not when [payment collection](https://docs.stripe.com/billing/subscriptions/pause) is paused.
 */
export interface CustomerSubscriptionPausedEvent extends EventBase {
  type: 'customer.subscription.paused';
  data: CustomerSubscriptionPausedEvent.Data;
}

export namespace CustomerSubscriptionPausedEvent {
  export interface Data extends Event.Data {
    object: Subscription;

    previous_attributes?: Partial<Subscription>;
  }
}

/**
 * Occurs whenever a customer's subscription's pending update is applied, and the subscription is updated.
 */
export interface CustomerSubscriptionPendingUpdateAppliedEvent
  extends EventBase {
  type: 'customer.subscription.pending_update_applied';
  data: CustomerSubscriptionPendingUpdateAppliedEvent.Data;
}

export namespace CustomerSubscriptionPendingUpdateAppliedEvent {
  export interface Data extends Event.Data {
    object: Subscription;

    previous_attributes?: Partial<Subscription>;
  }
}

/**
 * Occurs whenever a customer's subscription's pending update expires before the related invoice is paid.
 */
export interface CustomerSubscriptionPendingUpdateExpiredEvent
  extends EventBase {
  type: 'customer.subscription.pending_update_expired';
  data: CustomerSubscriptionPendingUpdateExpiredEvent.Data;
}

export namespace CustomerSubscriptionPendingUpdateExpiredEvent {
  export interface Data extends Event.Data {
    object: Subscription;

    previous_attributes?: Partial<Subscription>;
  }
}

/**
 * Occurs whenever a price migration failed to transition prices on a subscription.
 */
export interface CustomerSubscriptionPriceMigrationFailedEvent
  extends EventBase {
  type: 'customer.subscription.price_migration_failed';
  data: CustomerSubscriptionPriceMigrationFailedEvent.Data;
}

export namespace CustomerSubscriptionPriceMigrationFailedEvent {
  export interface Data extends Event.Data {
    object: Subscription;

    previous_attributes?: Partial<Subscription>;
  }
}

/**
 * Occurs whenever a customer's subscription is no longer paused. Only applies when a `status=paused` subscription is [resumed](https://docs.stripe.com/api/subscriptions/resume), not when [payment collection](https://docs.stripe.com/billing/subscriptions/pause) is resumed.
 */
export interface CustomerSubscriptionResumedEvent extends EventBase {
  type: 'customer.subscription.resumed';
  data: CustomerSubscriptionResumedEvent.Data;
}

export namespace CustomerSubscriptionResumedEvent {
  export interface Data extends Event.Data {
    object: Subscription;

    previous_attributes?: Partial<Subscription>;
  }
}

/**
 * Occurs three days before a subscription's trial period is scheduled to end, or immediately when a trial is ended early (for example, with `trial_end=now` or when a Customer Portal plan change ends a trial). If a trial is shortened so that fewer than three days remain, this event can fire immediately, including during the same transaction that collects payment. Before sending payment-reminder communications from this webhook, check the subscription status and latest invoice to determine whether payment has already been collected.
 */
export interface CustomerSubscriptionTrialWillEndEvent extends EventBase {
  type: 'customer.subscription.trial_will_end';
  data: CustomerSubscriptionTrialWillEndEvent.Data;
}

export namespace CustomerSubscriptionTrialWillEndEvent {
  export interface Data extends Event.Data {
    object: Subscription;

    previous_attributes?: Partial<Subscription>;
  }
}

/**
 * Occurs whenever a subscription changes (e.g., switching from one plan to another, or changing the status from trial to active).
 */
export interface CustomerSubscriptionUpdatedEvent extends EventBase {
  type: 'customer.subscription.updated';
  data: CustomerSubscriptionUpdatedEvent.Data;
}

export namespace CustomerSubscriptionUpdatedEvent {
  export interface Data extends Event.Data {
    object: Subscription;

    previous_attributes?: Partial<Subscription>;
  }
}

/**
 * Occurs whenever a tax ID is created for a customer.
 */
export interface CustomerTaxIdCreatedEvent extends EventBase {
  type: 'customer.tax_id.created';
  data: CustomerTaxIdCreatedEvent.Data;
}

export namespace CustomerTaxIdCreatedEvent {
  export interface Data extends Event.Data {
    object: TaxId;

    previous_attributes?: Partial<TaxId>;
  }
}

/**
 * Occurs whenever a tax ID is deleted from a customer.
 */
export interface CustomerTaxIdDeletedEvent extends EventBase {
  type: 'customer.tax_id.deleted';
  data: CustomerTaxIdDeletedEvent.Data;
}

export namespace CustomerTaxIdDeletedEvent {
  export interface Data extends Event.Data {
    object: TaxId;

    previous_attributes?: Partial<TaxId>;
  }
}

/**
 * Occurs whenever a customer's tax ID is updated.
 */
export interface CustomerTaxIdUpdatedEvent extends EventBase {
  type: 'customer.tax_id.updated';
  data: CustomerTaxIdUpdatedEvent.Data;
}

export namespace CustomerTaxIdUpdatedEvent {
  export interface Data extends Event.Data {
    object: TaxId;

    previous_attributes?: Partial<TaxId>;
  }
}

/**
 * Occurs whenever any property of a customer changes.
 */
export interface CustomerUpdatedEvent extends EventBase {
  type: 'customer.updated';
  data: CustomerUpdatedEvent.Data;
}

export namespace CustomerUpdatedEvent {
  export interface Data extends Event.Data {
    object: Customer;

    previous_attributes?: Partial<Customer>;
  }
}

/**
 * Occurs whenever a new customer cash balance transactions is created.
 */
export interface CustomerCashBalanceTransactionCreatedEvent extends EventBase {
  type: 'customer_cash_balance_transaction.created';
  data: CustomerCashBalanceTransactionCreatedEvent.Data;
}

export namespace CustomerCashBalanceTransactionCreatedEvent {
  export interface Data extends Event.Data {
    object: CustomerCashBalanceTransaction;

    previous_attributes?: Partial<CustomerCashBalanceTransaction>;
  }
}

/**
 * Occurs whenever a customer's entitlements change.
 */
export interface EntitlementsActiveEntitlementSummaryUpdatedEvent
  extends EventBase {
  type: 'entitlements.active_entitlement_summary.updated';
  data: EntitlementsActiveEntitlementSummaryUpdatedEvent.Data;
}

export namespace EntitlementsActiveEntitlementSummaryUpdatedEvent {
  export interface Data extends Event.Data {
    object: Entitlements.ActiveEntitlementSummary;

    previous_attributes?: Partial<Entitlements.ActiveEntitlementSummary>;
  }
}

/**
 * Occurs whenever a new Stripe-generated file is available for your account.
 */
export interface FileCreatedEvent extends EventBase {
  type: 'file.created';
  data: FileCreatedEvent.Data;
}

export namespace FileCreatedEvent {
  export interface Data extends Event.Data {
    object: File;

    previous_attributes?: Partial<File>;
  }
}

/**
 * Occurs when a Financial Connections account's account numbers are updated.
 */
export interface FinancialConnectionsAccountAccountNumbersUpdatedEvent
  extends EventBase {
  type: 'financial_connections.account.account_numbers_updated';
  data: FinancialConnectionsAccountAccountNumbersUpdatedEvent.Data;
}

export namespace FinancialConnectionsAccountAccountNumbersUpdatedEvent {
  export interface Data extends Event.Data {
    object: FinancialConnections.Account;

    previous_attributes?: Partial<FinancialConnections.Account>;
  }
}

/**
 * Occurs when a new Financial Connections account is created.
 */
export interface FinancialConnectionsAccountCreatedEvent extends EventBase {
  type: 'financial_connections.account.created';
  data: FinancialConnectionsAccountCreatedEvent.Data;
}

export namespace FinancialConnectionsAccountCreatedEvent {
  export interface Data extends Event.Data {
    object: FinancialConnections.Account;

    previous_attributes?: Partial<FinancialConnections.Account>;
  }
}

/**
 * Occurs when a Financial Connections account's status is updated from `active` to `inactive`.
 */
export interface FinancialConnectionsAccountDeactivatedEvent extends EventBase {
  type: 'financial_connections.account.deactivated';
  data: FinancialConnectionsAccountDeactivatedEvent.Data;
}

export namespace FinancialConnectionsAccountDeactivatedEvent {
  export interface Data extends Event.Data {
    object: FinancialConnections.Account;

    previous_attributes?: Partial<FinancialConnections.Account>;
  }
}

/**
 * Occurs when a Financial Connections account is disconnected.
 */
export interface FinancialConnectionsAccountDisconnectedEvent
  extends EventBase {
  type: 'financial_connections.account.disconnected';
  data: FinancialConnectionsAccountDisconnectedEvent.Data;
}

export namespace FinancialConnectionsAccountDisconnectedEvent {
  export interface Data extends Event.Data {
    object: FinancialConnections.Account;

    previous_attributes?: Partial<FinancialConnections.Account>;
  }
}

/**
 * Occurs when a Financial Connections account’s `expected_deactivation_date` changes.
 */
export interface FinancialConnectionsAccountExpectedDeactivationDateUpdatedEvent
  extends EventBase {
  type: 'financial_connections.account.expected_deactivation_date_updated';
  data: FinancialConnectionsAccountExpectedDeactivationDateUpdatedEvent.Data;
}

export namespace FinancialConnectionsAccountExpectedDeactivationDateUpdatedEvent {
  export interface Data extends Event.Data {
    object: FinancialConnections.Account;

    previous_attributes?: Partial<FinancialConnections.Account>;
  }
}

/**
 * Occurs when a Financial Connections account's status is updated from `inactive` to `active`.
 */
export interface FinancialConnectionsAccountReactivatedEvent extends EventBase {
  type: 'financial_connections.account.reactivated';
  data: FinancialConnectionsAccountReactivatedEvent.Data;
}

export namespace FinancialConnectionsAccountReactivatedEvent {
  export interface Data extends Event.Data {
    object: FinancialConnections.Account;

    previous_attributes?: Partial<FinancialConnections.Account>;
  }
}

/**
 * Occurs when an Account’s `balance_refresh` status transitions from `pending` to either `succeeded` or `failed`.
 */
export interface FinancialConnectionsAccountRefreshedBalanceEvent
  extends EventBase {
  type: 'financial_connections.account.refreshed_balance';
  data: FinancialConnectionsAccountRefreshedBalanceEvent.Data;
}

export namespace FinancialConnectionsAccountRefreshedBalanceEvent {
  export interface Data extends Event.Data {
    object: FinancialConnections.Account;

    previous_attributes?: Partial<FinancialConnections.Account>;
  }
}

/**
 * Occurs when an Account’s `inferred_balances_refresh` status transitions from `pending` to either `succeeded` or `failed`.
 */
export interface FinancialConnectionsAccountRefreshedInferredBalancesEvent
  extends EventBase {
  type: 'financial_connections.account.refreshed_inferred_balances';
  data: FinancialConnectionsAccountRefreshedInferredBalancesEvent.Data;
}

export namespace FinancialConnectionsAccountRefreshedInferredBalancesEvent {
  export interface Data extends Event.Data {
    object: FinancialConnections.Account;

    previous_attributes?: Partial<FinancialConnections.Account>;
  }
}

/**
 * Occurs when an Account’s `ownership_refresh` status transitions from `pending` to either `succeeded` or `failed`.
 */
export interface FinancialConnectionsAccountRefreshedOwnershipEvent
  extends EventBase {
  type: 'financial_connections.account.refreshed_ownership';
  data: FinancialConnectionsAccountRefreshedOwnershipEvent.Data;
}

export namespace FinancialConnectionsAccountRefreshedOwnershipEvent {
  export interface Data extends Event.Data {
    object: FinancialConnections.Account;

    previous_attributes?: Partial<FinancialConnections.Account>;
  }
}

/**
 * Occurs when an Account’s `transaction_refresh` status transitions from `pending` to either `succeeded` or `failed`.
 */
export interface FinancialConnectionsAccountRefreshedTransactionsEvent
  extends EventBase {
  type: 'financial_connections.account.refreshed_transactions';
  data: FinancialConnectionsAccountRefreshedTransactionsEvent.Data;
}

export namespace FinancialConnectionsAccountRefreshedTransactionsEvent {
  export interface Data extends Event.Data {
    object: FinancialConnections.Account;

    previous_attributes?: Partial<FinancialConnections.Account>;
  }
}

/**
 * Occurs when the supported_payment_method_types array on a Financial Connections account changes.
 */
export interface FinancialConnectionsAccountSupportedPaymentMethodTypesUpdatedEvent
  extends EventBase {
  type: 'financial_connections.account.supported_payment_method_types_updated';
  data: FinancialConnectionsAccountSupportedPaymentMethodTypesUpdatedEvent.Data;
}

export namespace FinancialConnectionsAccountSupportedPaymentMethodTypesUpdatedEvent {
  export interface Data extends Event.Data {
    object: FinancialConnections.Account;

    previous_attributes?: Partial<FinancialConnections.Account>;
  }
}

/**
 * Occurs when an Account’s tokenized account number is about to expire.
 */
export interface FinancialConnectionsAccountUpcomingAccountNumberExpiryEvent
  extends EventBase {
  type: 'financial_connections.account.upcoming_account_number_expiry';
  data: FinancialConnectionsAccountUpcomingAccountNumberExpiryEvent.Data;
}

export namespace FinancialConnectionsAccountUpcomingAccountNumberExpiryEvent {
  export interface Data extends Event.Data {
    object: FinancialConnections.Account;

    previous_attributes?: Partial<FinancialConnections.Account>;
  }
}

/**
 * Occurs when a Financial Connections account is about to become `inactive`.
 */
export interface FinancialConnectionsAccountUpcomingDeactivationEvent
  extends EventBase {
  type: 'financial_connections.account.upcoming_deactivation';
  data: FinancialConnectionsAccountUpcomingDeactivationEvent.Data;
}

export namespace FinancialConnectionsAccountUpcomingDeactivationEvent {
  export interface Data extends Event.Data {
    object: FinancialConnections.Account;

    previous_attributes?: Partial<FinancialConnections.Account>;
  }
}

/**
 * Occurs when a Financial Connections authorization’s `expected_deactivation_date` changes.
 */
export interface FinancialConnectionsAuthorizationExpectedDeactivationDateUpdatedEvent
  extends EventBase {
  type: 'financial_connections.authorization.expected_deactivation_date_updated';
  data: FinancialConnectionsAuthorizationExpectedDeactivationDateUpdatedEvent.Data;
}

export namespace FinancialConnectionsAuthorizationExpectedDeactivationDateUpdatedEvent {
  export interface Data extends Event.Data {
    object: FinancialConnections.Authorization;

    previous_attributes?: Partial<FinancialConnections.Authorization>;
  }
}

/**
 * Occurs when a Financial Connections authorization is about to become `inactive`.
 */
export interface FinancialConnectionsAuthorizationUpcomingDeactivationEvent
  extends EventBase {
  type: 'financial_connections.authorization.upcoming_deactivation';
  data: FinancialConnectionsAuthorizationUpcomingDeactivationEvent.Data;
}

export namespace FinancialConnectionsAuthorizationUpcomingDeactivationEvent {
  export interface Data extends Event.Data {
    object: FinancialConnections.Authorization;

    previous_attributes?: Partial<FinancialConnections.Authorization>;
  }
}

/**
 * Occurs when a Financial Connections Session `status` transitions from `pending` to `failed`, `cancelled`, or `completed`.
 */
export interface FinancialConnectionsSessionUpdatedEvent extends EventBase {
  type: 'financial_connections.session.updated';
  data: FinancialConnectionsSessionUpdatedEvent.Data;
}

export namespace FinancialConnectionsSessionUpdatedEvent {
  export interface Data extends Event.Data {
    object: FinancialConnections.Session;

    previous_attributes?: Partial<FinancialConnections.Session>;
  }
}

/**
 * Occurs when FX Quote's lock_status field transitions to 'Expired'.
 */
export interface FxQuoteExpiredEvent extends EventBase {
  type: 'fx_quote.expired';
  data: FxQuoteExpiredEvent.Data;
}

export namespace FxQuoteExpiredEvent {
  export interface Data extends Event.Data {
    object: FxQuote;

    previous_attributes?: Partial<FxQuote>;
  }
}

/**
 * Occurs whenever a VerificationSession is canceled
 */
export interface IdentityVerificationSessionCanceledEvent extends EventBase {
  type: 'identity.verification_session.canceled';
  data: IdentityVerificationSessionCanceledEvent.Data;
}

export namespace IdentityVerificationSessionCanceledEvent {
  export interface Data extends Event.Data {
    object: Identity.VerificationSession;

    previous_attributes?: Partial<Identity.VerificationSession>;
  }
}

/**
 * Occurs whenever a VerificationSession is created
 */
export interface IdentityVerificationSessionCreatedEvent extends EventBase {
  type: 'identity.verification_session.created';
  data: IdentityVerificationSessionCreatedEvent.Data;
}

export namespace IdentityVerificationSessionCreatedEvent {
  export interface Data extends Event.Data {
    object: Identity.VerificationSession;

    previous_attributes?: Partial<Identity.VerificationSession>;
  }
}

/**
 * Occurs whenever a VerificationSession transitions to processing
 */
export interface IdentityVerificationSessionProcessingEvent extends EventBase {
  type: 'identity.verification_session.processing';
  data: IdentityVerificationSessionProcessingEvent.Data;
}

export namespace IdentityVerificationSessionProcessingEvent {
  export interface Data extends Event.Data {
    object: Identity.VerificationSession;

    previous_attributes?: Partial<Identity.VerificationSession>;
  }
}

/**
 * Occurs whenever a VerificationSession is redacted.
 */
export interface IdentityVerificationSessionRedactedEvent extends EventBase {
  type: 'identity.verification_session.redacted';
  data: IdentityVerificationSessionRedactedEvent.Data;
}

export namespace IdentityVerificationSessionRedactedEvent {
  export interface Data extends Event.Data {
    object: Identity.VerificationSession;

    previous_attributes?: Partial<Identity.VerificationSession>;
  }
}

/**
 * Occurs whenever a VerificationSession transitions to require user input
 */
export interface IdentityVerificationSessionRequiresInputEvent
  extends EventBase {
  type: 'identity.verification_session.requires_input';
  data: IdentityVerificationSessionRequiresInputEvent.Data;
}

export namespace IdentityVerificationSessionRequiresInputEvent {
  export interface Data extends Event.Data {
    object: Identity.VerificationSession;

    previous_attributes?: Partial<Identity.VerificationSession>;
  }
}

/**
 * Occurs whenever a VerificationSession transitions to verified
 */
export interface IdentityVerificationSessionVerifiedEvent extends EventBase {
  type: 'identity.verification_session.verified';
  data: IdentityVerificationSessionVerifiedEvent.Data;
}

export namespace IdentityVerificationSessionVerifiedEvent {
  export interface Data extends Event.Data {
    object: Identity.VerificationSession;

    previous_attributes?: Partial<Identity.VerificationSession>;
  }
}

/**
 * Occurs whenever a new invoice is created. To learn how webhooks can be used with this event, and how they can affect it, see [Using Webhooks with Subscriptions](https://docs.stripe.com/subscriptions/webhooks).
 */
export interface InvoiceCreatedEvent extends EventBase {
  type: 'invoice.created';
  data: InvoiceCreatedEvent.Data;
}

export namespace InvoiceCreatedEvent {
  export interface Data extends Event.Data {
    object: Invoice;

    previous_attributes?: Partial<Invoice>;
  }
}

/**
 * Occurs whenever a draft invoice is deleted. Note: This event is not sent for [invoice previews](https://docs.stripe.com/api/invoices/create_preview).
 */
export interface InvoiceDeletedEvent extends EventBase {
  type: 'invoice.deleted';
  data: InvoiceDeletedEvent.Data;
}

export namespace InvoiceDeletedEvent {
  export interface Data extends Event.Data {
    object: Invoice;

    previous_attributes?: Partial<Invoice>;
  }
}

/**
 * Occurs whenever a draft invoice cannot be finalized. See the invoice’s [last finalization error](https://docs.stripe.com/api/invoices/object#invoice_object-last_finalization_error) for details.
 */
export interface InvoiceFinalizationFailedEvent extends EventBase {
  type: 'invoice.finalization_failed';
  data: InvoiceFinalizationFailedEvent.Data;
}

export namespace InvoiceFinalizationFailedEvent {
  export interface Data extends Event.Data {
    object: Invoice;

    previous_attributes?: Partial<Invoice>;
  }
}

/**
 * Occurs whenever a draft invoice is finalized and updated to be an open invoice.
 */
export interface InvoiceFinalizedEvent extends EventBase {
  type: 'invoice.finalized';
  data: InvoiceFinalizedEvent.Data;
}

export namespace InvoiceFinalizedEvent {
  export interface Data extends Event.Data {
    object: Invoice;

    previous_attributes?: Partial<Invoice>;
  }
}

/**
 * Occurs whenever an invoice is marked uncollectible.
 */
export interface InvoiceMarkedUncollectibleEvent extends EventBase {
  type: 'invoice.marked_uncollectible';
  data: InvoiceMarkedUncollectibleEvent.Data;
}

export namespace InvoiceMarkedUncollectibleEvent {
  export interface Data extends Event.Data {
    object: Invoice;

    previous_attributes?: Partial<Invoice>;
  }
}

/**
 * Occurs X number of days after an invoice becomes due&mdash;where X is determined by Automations
 */
export interface InvoiceOverdueEvent extends EventBase {
  type: 'invoice.overdue';
  data: InvoiceOverdueEvent.Data;
}

export namespace InvoiceOverdueEvent {
  export interface Data extends Event.Data {
    object: Invoice;

    previous_attributes?: Partial<Invoice>;
  }
}

/**
 * Occurs when an invoice transitions to paid with a non-zero amount_overpaid.
 */
export interface InvoiceOverpaidEvent extends EventBase {
  type: 'invoice.overpaid';
  data: InvoiceOverpaidEvent.Data;
}

export namespace InvoiceOverpaidEvent {
  export interface Data extends Event.Data {
    object: Invoice;

    previous_attributes?: Partial<Invoice>;
  }
}

/**
 * Occurs whenever an invoice payment attempt succeeds or an invoice is marked as paid out-of-band.
 */
export interface InvoicePaidEvent extends EventBase {
  type: 'invoice.paid';
  data: InvoicePaidEvent.Data;
}

export namespace InvoicePaidEvent {
  export interface Data extends Event.Data {
    object: Invoice;

    previous_attributes?: Partial<Invoice>;
  }
}

/**
 * Occurs when an InvoicePayment transitions to paid with a non-zero amount_overpaid.
 */
export interface InvoicePaymentOverpaidEvent extends EventBase {
  type: 'invoice.payment.overpaid';
  data: InvoicePaymentOverpaidEvent.Data;
}

export namespace InvoicePaymentOverpaidEvent {
  export interface Data extends Event.Data {
    object: InvoicePayment;

    previous_attributes?: Partial<InvoicePayment>;
  }
}

/**
 * Occurs whenever an invoice payment attempt requires further user action to complete.
 */
export interface InvoicePaymentActionRequiredEvent extends EventBase {
  type: 'invoice.payment_action_required';
  data: InvoicePaymentActionRequiredEvent.Data;
}

export namespace InvoicePaymentActionRequiredEvent {
  export interface Data extends Event.Data {
    object: Invoice;

    previous_attributes?: Partial<Invoice>;
  }
}

/**
 * Occurs when an invoice requires a payment using a payment method that cannot be processed by Stripe.
 */
export interface InvoicePaymentAttemptRequiredEvent extends EventBase {
  type: 'invoice.payment_attempt_required';
  data: InvoicePaymentAttemptRequiredEvent.Data;
}

export namespace InvoicePaymentAttemptRequiredEvent {
  export interface Data extends Event.Data {
    object: Invoice;

    previous_attributes?: Partial<Invoice>;
  }
}

/**
 * Occurs whenever an invoice payment attempt fails, due to either a declined payment, including soft decline, or to the lack of a stored payment method.
 */
export interface InvoicePaymentFailedEvent extends EventBase {
  type: 'invoice.payment_failed';
  data: InvoicePaymentFailedEvent.Data;
}

export namespace InvoicePaymentFailedEvent {
  export interface Data extends Event.Data {
    object: Invoice;

    previous_attributes?: Partial<Invoice>;
  }
}

/**
 * Occurs whenever an invoice payment attempt succeeds.
 */
export interface InvoicePaymentSucceededEvent extends EventBase {
  type: 'invoice.payment_succeeded';
  data: InvoicePaymentSucceededEvent.Data;
}

export namespace InvoicePaymentSucceededEvent {
  export interface Data extends Event.Data {
    object: Invoice;

    previous_attributes?: Partial<Invoice>;
  }
}

/**
 * Occurs whenever an invoice email is sent out.
 */
export interface InvoiceSentEvent extends EventBase {
  type: 'invoice.sent';
  data: InvoiceSentEvent.Data;
}

export namespace InvoiceSentEvent {
  export interface Data extends Event.Data {
    object: Invoice;

    previous_attributes?: Partial<Invoice>;
  }
}

/**
 * Occurs X number of days before a subscription is scheduled to create an invoice that is automatically charged&mdash;where X is determined by your [subscriptions settings](https://dashboard.stripe.com/account/billing/automatic). Note: The received `Invoice` object will not have an invoice ID.
 */
export interface InvoiceUpcomingEvent extends EventBase {
  type: 'invoice.upcoming';
  data: InvoiceUpcomingEvent.Data;
}

export namespace InvoiceUpcomingEvent {
  export interface Data extends Event.Data {
    object: Invoice;

    previous_attributes?: Partial<Invoice>;
  }
}

/**
 * Occurs whenever an invoice changes (e.g., the invoice amount).
 */
export interface InvoiceUpdatedEvent extends EventBase {
  type: 'invoice.updated';
  data: InvoiceUpdatedEvent.Data;
}

export namespace InvoiceUpdatedEvent {
  export interface Data extends Event.Data {
    object: Invoice;

    previous_attributes?: Partial<Invoice>;
  }
}

/**
 * Occurs whenever an invoice is voided.
 */
export interface InvoiceVoidedEvent extends EventBase {
  type: 'invoice.voided';
  data: InvoiceVoidedEvent.Data;
}

export namespace InvoiceVoidedEvent {
  export interface Data extends Event.Data {
    object: Invoice;

    previous_attributes?: Partial<Invoice>;
  }
}

/**
 * Occurs X number of days before an invoice becomes due&mdash;where X is determined by Automations
 */
export interface InvoiceWillBeDueEvent extends EventBase {
  type: 'invoice.will_be_due';
  data: InvoiceWillBeDueEvent.Data;
}

export namespace InvoiceWillBeDueEvent {
  export interface Data extends Event.Data {
    object: Invoice;

    previous_attributes?: Partial<Invoice>;
  }
}

/**
 * Occurs when an InvoicePayment is detached from an invoice.
 */
export interface InvoicePaymentDetachedEvent extends EventBase {
  type: 'invoice_payment.detached';
  data: InvoicePaymentDetachedEvent.Data;
}

export namespace InvoicePaymentDetachedEvent {
  export interface Data extends Event.Data {
    object: InvoicePayment;

    previous_attributes?: Partial<InvoicePayment>;
  }
}

/**
 * Occurs when an InvoicePayment is successfully paid.
 */
export interface InvoicePaymentPaidEvent extends EventBase {
  type: 'invoice_payment.paid';
  data: InvoicePaymentPaidEvent.Data;
}

export namespace InvoicePaymentPaidEvent {
  export interface Data extends Event.Data {
    object: InvoicePayment;

    previous_attributes?: Partial<InvoicePayment>;
  }
}

/**
 * Occurs whenever an invoice item is created.
 */
export interface InvoiceItemCreatedEvent extends EventBase {
  type: 'invoiceitem.created';
  data: InvoiceItemCreatedEvent.Data;
}

export namespace InvoiceItemCreatedEvent {
  export interface Data extends Event.Data {
    object: InvoiceItem;

    previous_attributes?: Partial<InvoiceItem>;
  }
}

/**
 * Occurs whenever an invoice item is deleted.
 */
export interface InvoiceItemDeletedEvent extends EventBase {
  type: 'invoiceitem.deleted';
  data: InvoiceItemDeletedEvent.Data;
}

export namespace InvoiceItemDeletedEvent {
  export interface Data extends Event.Data {
    object: InvoiceItem;

    previous_attributes?: Partial<InvoiceItem>;
  }
}

/**
 * Occurs whenever an authorization is created. For verification authorizations, this event is only accessible via private preview.
 */
export interface IssuingAuthorizationCreatedEvent extends EventBase {
  type: 'issuing_authorization.created';
  data: IssuingAuthorizationCreatedEvent.Data;
}

export namespace IssuingAuthorizationCreatedEvent {
  export interface Data extends Event.Data {
    object: Issuing.Authorization;

    previous_attributes?: Partial<Issuing.Authorization>;
  }
}

/**
 * Represents a synchronous request for authorization, see [Using your integration to handle authorization requests](https://docs.stripe.com/issuing/purchases/authorizations#authorization-handling).
 */
export interface IssuingAuthorizationRequestEvent extends EventBase {
  type: 'issuing_authorization.request';
  data: IssuingAuthorizationRequestEvent.Data;
}

export namespace IssuingAuthorizationRequestEvent {
  export interface Data extends Event.Data {
    object: Issuing.Authorization;

    previous_attributes?: Partial<Issuing.Authorization>;
  }
}

/**
 * Occurs whenever an authorization is updated. For verification authorizations, this event is only accessible via private preview.
 */
export interface IssuingAuthorizationUpdatedEvent extends EventBase {
  type: 'issuing_authorization.updated';
  data: IssuingAuthorizationUpdatedEvent.Data;
}

export namespace IssuingAuthorizationUpdatedEvent {
  export interface Data extends Event.Data {
    object: Issuing.Authorization;

    previous_attributes?: Partial<Issuing.Authorization>;
  }
}

/**
 * Occurs whenever a card is created.
 */
export interface IssuingCardCreatedEvent extends EventBase {
  type: 'issuing_card.created';
  data: IssuingCardCreatedEvent.Data;
}

export namespace IssuingCardCreatedEvent {
  export interface Data extends Event.Data {
    object: Issuing.Card;

    previous_attributes?: Partial<Issuing.Card>;
  }
}

/**
 * Occurs whenever a card is updated.
 */
export interface IssuingCardUpdatedEvent extends EventBase {
  type: 'issuing_card.updated';
  data: IssuingCardUpdatedEvent.Data;
}

export namespace IssuingCardUpdatedEvent {
  export interface Data extends Event.Data {
    object: Issuing.Card;

    previous_attributes?: Partial<Issuing.Card>;
  }
}

/**
 * Occurs whenever a cardholder is created.
 */
export interface IssuingCardholderCreatedEvent extends EventBase {
  type: 'issuing_cardholder.created';
  data: IssuingCardholderCreatedEvent.Data;
}

export namespace IssuingCardholderCreatedEvent {
  export interface Data extends Event.Data {
    object: Issuing.Cardholder;

    previous_attributes?: Partial<Issuing.Cardholder>;
  }
}

/**
 * Occurs whenever a cardholder is updated.
 */
export interface IssuingCardholderUpdatedEvent extends EventBase {
  type: 'issuing_cardholder.updated';
  data: IssuingCardholderUpdatedEvent.Data;
}

export namespace IssuingCardholderUpdatedEvent {
  export interface Data extends Event.Data {
    object: Issuing.Cardholder;

    previous_attributes?: Partial<Issuing.Cardholder>;
  }
}

/**
 * Occurs whenever a dispute is won, lost or expired.
 */
export interface IssuingDisputeClosedEvent extends EventBase {
  type: 'issuing_dispute.closed';
  data: IssuingDisputeClosedEvent.Data;
}

export namespace IssuingDisputeClosedEvent {
  export interface Data extends Event.Data {
    object: Issuing.Dispute;

    previous_attributes?: Partial<Issuing.Dispute>;
  }
}

/**
 * Occurs whenever a dispute is created.
 */
export interface IssuingDisputeCreatedEvent extends EventBase {
  type: 'issuing_dispute.created';
  data: IssuingDisputeCreatedEvent.Data;
}

export namespace IssuingDisputeCreatedEvent {
  export interface Data extends Event.Data {
    object: Issuing.Dispute;

    previous_attributes?: Partial<Issuing.Dispute>;
  }
}

/**
 * Occurs whenever funds are reinstated to your account for an Issuing dispute.
 */
export interface IssuingDisputeFundsReinstatedEvent extends EventBase {
  type: 'issuing_dispute.funds_reinstated';
  data: IssuingDisputeFundsReinstatedEvent.Data;
}

export namespace IssuingDisputeFundsReinstatedEvent {
  export interface Data extends Event.Data {
    object: Issuing.Dispute;

    previous_attributes?: Partial<Issuing.Dispute>;
  }
}

/**
 * Occurs whenever funds are deducted from your account for an Issuing dispute.
 */
export interface IssuingDisputeFundsRescindedEvent extends EventBase {
  type: 'issuing_dispute.funds_rescinded';
  data: IssuingDisputeFundsRescindedEvent.Data;
}

export namespace IssuingDisputeFundsRescindedEvent {
  export interface Data extends Event.Data {
    object: Issuing.Dispute;

    previous_attributes?: Partial<Issuing.Dispute>;
  }
}

/**
 * Occurs whenever a dispute is submitted.
 */
export interface IssuingDisputeSubmittedEvent extends EventBase {
  type: 'issuing_dispute.submitted';
  data: IssuingDisputeSubmittedEvent.Data;
}

export namespace IssuingDisputeSubmittedEvent {
  export interface Data extends Event.Data {
    object: Issuing.Dispute;

    previous_attributes?: Partial<Issuing.Dispute>;
  }
}

/**
 * Occurs whenever a dispute is updated.
 */
export interface IssuingDisputeUpdatedEvent extends EventBase {
  type: 'issuing_dispute.updated';
  data: IssuingDisputeUpdatedEvent.Data;
}

export namespace IssuingDisputeUpdatedEvent {
  export interface Data extends Event.Data {
    object: Issuing.Dispute;

    previous_attributes?: Partial<Issuing.Dispute>;
  }
}

/**
 * Emitted when the DisputeSettlementDetail object is created
 */
export interface IssuingDisputeSettlementDetailCreatedEvent extends EventBase {
  type: 'issuing_dispute_settlement_detail.created';
  data: IssuingDisputeSettlementDetailCreatedEvent.Data;
}

export namespace IssuingDisputeSettlementDetailCreatedEvent {
  export interface Data extends Event.Data {
    object: Issuing.DisputeSettlementDetail;

    previous_attributes?: Partial<Issuing.DisputeSettlementDetail>;
  }
}

/**
 * Emitted when the DisputeSettlementDetail object is updated
 */
export interface IssuingDisputeSettlementDetailUpdatedEvent extends EventBase {
  type: 'issuing_dispute_settlement_detail.updated';
  data: IssuingDisputeSettlementDetailUpdatedEvent.Data;
}

export namespace IssuingDisputeSettlementDetailUpdatedEvent {
  export interface Data extends Event.Data {
    object: Issuing.DisputeSettlementDetail;

    previous_attributes?: Partial<Issuing.DisputeSettlementDetail>;
  }
}

/**
 * Occurs whenever funds are deducted from your account for fraud dispute loss liability.
 */
export interface IssuingFraudLiabilityDebitCreatedEvent extends EventBase {
  type: 'issuing_fraud_liability_debit.created';
  data: IssuingFraudLiabilityDebitCreatedEvent.Data;
}

export namespace IssuingFraudLiabilityDebitCreatedEvent {
  export interface Data extends Event.Data {
    object: Issuing.FraudLiabilityDebit;

    previous_attributes?: Partial<Issuing.FraudLiabilityDebit>;
  }
}

/**
 * Occurs whenever a personalization design is activated following the activation of the physical bundle that belongs to it.
 */
export interface IssuingPersonalizationDesignActivatedEvent extends EventBase {
  type: 'issuing_personalization_design.activated';
  data: IssuingPersonalizationDesignActivatedEvent.Data;
}

export namespace IssuingPersonalizationDesignActivatedEvent {
  export interface Data extends Event.Data {
    object: Issuing.PersonalizationDesign;

    previous_attributes?: Partial<Issuing.PersonalizationDesign>;
  }
}

/**
 * Occurs whenever a personalization design is deactivated following the deactivation of the physical bundle that belongs to it.
 */
export interface IssuingPersonalizationDesignDeactivatedEvent
  extends EventBase {
  type: 'issuing_personalization_design.deactivated';
  data: IssuingPersonalizationDesignDeactivatedEvent.Data;
}

export namespace IssuingPersonalizationDesignDeactivatedEvent {
  export interface Data extends Event.Data {
    object: Issuing.PersonalizationDesign;

    previous_attributes?: Partial<Issuing.PersonalizationDesign>;
  }
}

/**
 * Occurs whenever a personalization design is rejected by design review.
 */
export interface IssuingPersonalizationDesignRejectedEvent extends EventBase {
  type: 'issuing_personalization_design.rejected';
  data: IssuingPersonalizationDesignRejectedEvent.Data;
}

export namespace IssuingPersonalizationDesignRejectedEvent {
  export interface Data extends Event.Data {
    object: Issuing.PersonalizationDesign;

    previous_attributes?: Partial<Issuing.PersonalizationDesign>;
  }
}

/**
 * Occurs whenever a personalization design is updated.
 */
export interface IssuingPersonalizationDesignUpdatedEvent extends EventBase {
  type: 'issuing_personalization_design.updated';
  data: IssuingPersonalizationDesignUpdatedEvent.Data;
}

export namespace IssuingPersonalizationDesignUpdatedEvent {
  export interface Data extends Event.Data {
    object: Issuing.PersonalizationDesign;

    previous_attributes?: Partial<Issuing.PersonalizationDesign>;
  }
}

/**
 * Occurs whenever an issuing settlement is created.
 */
export interface IssuingSettlementCreatedEvent extends EventBase {
  type: 'issuing_settlement.created';
  data: IssuingSettlementCreatedEvent.Data;
}

export namespace IssuingSettlementCreatedEvent {
  export interface Data extends Event.Data {
    object: Issuing.Settlement;

    previous_attributes?: Partial<Issuing.Settlement>;
  }
}

/**
 * Occurs whenever an issuing settlement is updated.
 */
export interface IssuingSettlementUpdatedEvent extends EventBase {
  type: 'issuing_settlement.updated';
  data: IssuingSettlementUpdatedEvent.Data;
}

export namespace IssuingSettlementUpdatedEvent {
  export interface Data extends Event.Data {
    object: Issuing.Settlement;

    previous_attributes?: Partial<Issuing.Settlement>;
  }
}

/**
 * Occurs whenever an issuing digital wallet token is created.
 */
export interface IssuingTokenCreatedEvent extends EventBase {
  type: 'issuing_token.created';
  data: IssuingTokenCreatedEvent.Data;
}

export namespace IssuingTokenCreatedEvent {
  export interface Data extends Event.Data {
    object: Issuing.Token;

    previous_attributes?: Partial<Issuing.Token>;
  }
}

/**
 * Occurs whenever an issuing digital wallet token is updated.
 */
export interface IssuingTokenUpdatedEvent extends EventBase {
  type: 'issuing_token.updated';
  data: IssuingTokenUpdatedEvent.Data;
}

export namespace IssuingTokenUpdatedEvent {
  export interface Data extends Event.Data {
    object: Issuing.Token;

    previous_attributes?: Partial<Issuing.Token>;
  }
}

/**
 * Occurs whenever an issuing transaction is created.
 */
export interface IssuingTransactionCreatedEvent extends EventBase {
  type: 'issuing_transaction.created';
  data: IssuingTransactionCreatedEvent.Data;
}

export namespace IssuingTransactionCreatedEvent {
  export interface Data extends Event.Data {
    object: Issuing.Transaction;

    previous_attributes?: Partial<Issuing.Transaction>;
  }
}

/**
 * Occurs whenever an issuing transaction is updated with receipt data.
 */
export interface IssuingTransactionPurchaseDetailsReceiptUpdatedEvent
  extends EventBase {
  type: 'issuing_transaction.purchase_details_receipt_updated';
  data: IssuingTransactionPurchaseDetailsReceiptUpdatedEvent.Data;
}

export namespace IssuingTransactionPurchaseDetailsReceiptUpdatedEvent {
  export interface Data extends Event.Data {
    object: Issuing.Transaction;

    previous_attributes?: Partial<Issuing.Transaction>;
  }
}

/**
 * Occurs whenever an issuing transaction is updated.
 */
export interface IssuingTransactionUpdatedEvent extends EventBase {
  type: 'issuing_transaction.updated';
  data: IssuingTransactionUpdatedEvent.Data;
}

export namespace IssuingTransactionUpdatedEvent {
  export interface Data extends Event.Data {
    object: Issuing.Transaction;

    previous_attributes?: Partial<Issuing.Transaction>;
  }
}

/**
 * Occurs whenever a Mandate is updated.
 */
export interface MandateUpdatedEvent extends EventBase {
  type: 'mandate.updated';
  data: MandateUpdatedEvent.Data;
}

export namespace MandateUpdatedEvent {
  export interface Data extends Event.Data {
    object: Mandate;

    previous_attributes?: Partial<Mandate>;
  }
}

/**
 * Occurs when a PaymentIntent has funds to be captured. Check the `amount_capturable` property on the PaymentIntent to determine the amount that can be captured. You may capture the PaymentIntent with an `amount_to_capture` value up to the specified amount. [Learn more about capturing PaymentIntents.](https://docs.stripe.com/api/payment_intents/capture)
 */
export interface PaymentIntentAmountCapturableUpdatedEvent extends EventBase {
  type: 'payment_intent.amount_capturable_updated';
  data: PaymentIntentAmountCapturableUpdatedEvent.Data;
}

export namespace PaymentIntentAmountCapturableUpdatedEvent {
  export interface Data extends Event.Data {
    object: PaymentIntent;

    previous_attributes?: Partial<PaymentIntent>;
  }
}

/**
 * Occurs when a PaymentIntent is canceled.
 */
export interface PaymentIntentCanceledEvent extends EventBase {
  type: 'payment_intent.canceled';
  data: PaymentIntentCanceledEvent.Data;
}

export namespace PaymentIntentCanceledEvent {
  export interface Data extends Event.Data {
    object: PaymentIntent;

    previous_attributes?: Partial<PaymentIntent>;
  }
}

/**
 * Occurs when a new PaymentIntent is created.
 */
export interface PaymentIntentCreatedEvent extends EventBase {
  type: 'payment_intent.created';
  data: PaymentIntentCreatedEvent.Data;
}

export namespace PaymentIntentCreatedEvent {
  export interface Data extends Event.Data {
    object: PaymentIntent;

    previous_attributes?: Partial<PaymentIntent>;
  }
}

/**
 * Occurs when the authorization of a PaymentIntent expires.
 */
export interface PaymentIntentExpiredEvent extends EventBase {
  type: 'payment_intent.expired';
  data: PaymentIntentExpiredEvent.Data;
}

export namespace PaymentIntentExpiredEvent {
  export interface Data extends Event.Data {
    object: PaymentIntent;

    previous_attributes?: Partial<PaymentIntent>;
  }
}

/**
 * Occurs when funds are applied to a customer_balance PaymentIntent and the 'amount_remaining' changes.
 */
export interface PaymentIntentPartiallyFundedEvent extends EventBase {
  type: 'payment_intent.partially_funded';
  data: PaymentIntentPartiallyFundedEvent.Data;
}

export namespace PaymentIntentPartiallyFundedEvent {
  export interface Data extends Event.Data {
    object: PaymentIntent;

    previous_attributes?: Partial<PaymentIntent>;
  }
}

/**
 * Occurs when a PaymentIntent has failed the attempt to create a payment method or a payment.
 */
export interface PaymentIntentPaymentFailedEvent extends EventBase {
  type: 'payment_intent.payment_failed';
  data: PaymentIntentPaymentFailedEvent.Data;
}

export namespace PaymentIntentPaymentFailedEvent {
  export interface Data extends Event.Data {
    object: PaymentIntent;

    previous_attributes?: Partial<PaymentIntent>;
  }
}

/**
 * Occurs when a PaymentIntent has started processing.
 */
export interface PaymentIntentProcessingEvent extends EventBase {
  type: 'payment_intent.processing';
  data: PaymentIntentProcessingEvent.Data;
}

export namespace PaymentIntentProcessingEvent {
  export interface Data extends Event.Data {
    object: PaymentIntent;

    previous_attributes?: Partial<PaymentIntent>;
  }
}

/**
 * Occurs when a PaymentIntent transitions to requires_action state
 */
export interface PaymentIntentRequiresActionEvent extends EventBase {
  type: 'payment_intent.requires_action';
  data: PaymentIntentRequiresActionEvent.Data;
}

export namespace PaymentIntentRequiresActionEvent {
  export interface Data extends Event.Data {
    object: PaymentIntent;

    previous_attributes?: Partial<PaymentIntent>;
  }
}

/**
 * Occurs when a PaymentIntent has successfully completed payment.
 */
export interface PaymentIntentSucceededEvent extends EventBase {
  type: 'payment_intent.succeeded';
  data: PaymentIntentSucceededEvent.Data;
}

export namespace PaymentIntentSucceededEvent {
  export interface Data extends Event.Data {
    object: PaymentIntent;

    previous_attributes?: Partial<PaymentIntent>;
  }
}

/**
 * Occurs when a payment link is created.
 */
export interface PaymentLinkCreatedEvent extends EventBase {
  type: 'payment_link.created';
  data: PaymentLinkCreatedEvent.Data;
}

export namespace PaymentLinkCreatedEvent {
  export interface Data extends Event.Data {
    object: PaymentLink;

    previous_attributes?: Partial<PaymentLink>;
  }
}

/**
 * Occurs when a payment link is updated.
 */
export interface PaymentLinkUpdatedEvent extends EventBase {
  type: 'payment_link.updated';
  data: PaymentLinkUpdatedEvent.Data;
}

export namespace PaymentLinkUpdatedEvent {
  export interface Data extends Event.Data {
    object: PaymentLink;

    previous_attributes?: Partial<PaymentLink>;
  }
}

/**
 * Occurs whenever a new payment method is attached to a customer.
 */
export interface PaymentMethodAttachedEvent extends EventBase {
  type: 'payment_method.attached';
  data: PaymentMethodAttachedEvent.Data;
}

export namespace PaymentMethodAttachedEvent {
  export interface Data extends Event.Data {
    object: PaymentMethod;

    previous_attributes?: Partial<PaymentMethod>;
  }
}

/**
 * Occurs whenever a payment method's details are automatically updated by the network.
 */
export interface PaymentMethodAutomaticallyUpdatedEvent extends EventBase {
  type: 'payment_method.automatically_updated';
  data: PaymentMethodAutomaticallyUpdatedEvent.Data;
}

export namespace PaymentMethodAutomaticallyUpdatedEvent {
  export interface Data extends Event.Data {
    object: PaymentMethod;

    previous_attributes?: Partial<PaymentMethod>;
  }
}

/**
 * Occurs whenever a payment method is detached from a customer.
 */
export interface PaymentMethodDetachedEvent extends EventBase {
  type: 'payment_method.detached';
  data: PaymentMethodDetachedEvent.Data;
}

export namespace PaymentMethodDetachedEvent {
  export interface Data extends Event.Data {
    object: PaymentMethod;

    previous_attributes?: Partial<PaymentMethod>;
  }
}

/**
 * Occurs whenever a payment method is updated via the [PaymentMethod update API](https://docs.stripe.com/api/payment_methods/update).
 */
export interface PaymentMethodUpdatedEvent extends EventBase {
  type: 'payment_method.updated';
  data: PaymentMethodUpdatedEvent.Data;
}

export namespace PaymentMethodUpdatedEvent {
  export interface Data extends Event.Data {
    object: PaymentMethod;

    previous_attributes?: Partial<PaymentMethod>;
  }
}

/**
 * Occurs whenever a new payment plan is created.
 */
export interface PaymentPlanCreatedEvent extends EventBase {
  type: 'payment_plan.created';
  data: PaymentPlanCreatedEvent.Data;
}

export namespace PaymentPlanCreatedEvent {
  export interface Data extends Event.Data {
    object: PaymentPlan;

    previous_attributes?: Partial<PaymentPlan>;
  }
}

/**
 * Occurs whenever a payment plan installment becomes due.
 */
export interface PaymentPlanInstallmentDueEvent extends EventBase {
  type: 'payment_plan.installment_due';
  data: PaymentPlanInstallmentDueEvent.Data;
}

export namespace PaymentPlanInstallmentDueEvent {
  export interface Data extends Event.Data {
    object: PaymentPlan;

    previous_attributes?: Partial<PaymentPlan>;
  }
}

/**
 * Occurs whenever a payment plan installment is paid.
 */
export interface PaymentPlanInstallmentPaidEvent extends EventBase {
  type: 'payment_plan.installment_paid';
  data: PaymentPlanInstallmentPaidEvent.Data;
}

export namespace PaymentPlanInstallmentPaidEvent {
  export interface Data extends Event.Data {
    object: PaymentPlan;

    previous_attributes?: Partial<PaymentPlan>;
  }
}

/**
 * Occurs whenever a payment plan installment is about to become due.
 */
export interface PaymentPlanInstallmentWillBeDueEvent extends EventBase {
  type: 'payment_plan.installment_will_be_due';
  data: PaymentPlanInstallmentWillBeDueEvent.Data;
}

export namespace PaymentPlanInstallmentWillBeDueEvent {
  export interface Data extends Event.Data {
    object: PaymentPlan;

    previous_attributes?: Partial<PaymentPlan>;
  }
}

/**
 * Occurs whenever a payment plan is updated.
 */
export interface PaymentPlanUpdatedEvent extends EventBase {
  type: 'payment_plan.updated';
  data: PaymentPlanUpdatedEvent.Data;
}

export namespace PaymentPlanUpdatedEvent {
  export interface Data extends Event.Data {
    object: PaymentPlan;

    previous_attributes?: Partial<PaymentPlan>;
  }
}

/**
 * Occurs whenever a payout is canceled.
 */
export interface PayoutCanceledEvent extends EventBase {
  type: 'payout.canceled';
  data: PayoutCanceledEvent.Data;
}

export namespace PayoutCanceledEvent {
  export interface Data extends Event.Data {
    object: Payout;

    previous_attributes?: Partial<Payout>;
  }
}

/**
 * Occurs whenever a payout is created.
 */
export interface PayoutCreatedEvent extends EventBase {
  type: 'payout.created';
  data: PayoutCreatedEvent.Data;
}

export namespace PayoutCreatedEvent {
  export interface Data extends Event.Data {
    object: Payout;

    previous_attributes?: Partial<Payout>;
  }
}

/**
 * Occurs whenever a payout attempt fails.
 */
export interface PayoutFailedEvent extends EventBase {
  type: 'payout.failed';
  data: PayoutFailedEvent.Data;
}

export namespace PayoutFailedEvent {
  export interface Data extends Event.Data {
    object: Payout;

    previous_attributes?: Partial<Payout>;
  }
}

/**
 * Occurs whenever a payout is *expected* to be available in the destination account. If the payout fails, a `payout.failed` notification is also sent, at a later time.
 */
export interface PayoutPaidEvent extends EventBase {
  type: 'payout.paid';
  data: PayoutPaidEvent.Data;
}

export namespace PayoutPaidEvent {
  export interface Data extends Event.Data {
    object: Payout;

    previous_attributes?: Partial<Payout>;
  }
}

/**
 * Occurs whenever balance transactions paid out in an automatic payout can be queried.
 */
export interface PayoutReconciliationCompletedEvent extends EventBase {
  type: 'payout.reconciliation_completed';
  data: PayoutReconciliationCompletedEvent.Data;
}

export namespace PayoutReconciliationCompletedEvent {
  export interface Data extends Event.Data {
    object: Payout;

    previous_attributes?: Partial<Payout>;
  }
}

/**
 * Occurs whenever a payout is updated.
 */
export interface PayoutUpdatedEvent extends EventBase {
  type: 'payout.updated';
  data: PayoutUpdatedEvent.Data;
}

export namespace PayoutUpdatedEvent {
  export interface Data extends Event.Data {
    object: Payout;

    previous_attributes?: Partial<Payout>;
  }
}

/**
 * Occurs whenever a person associated with an account is created.
 */
export interface PersonCreatedEvent extends EventBase {
  type: 'person.created';
  data: PersonCreatedEvent.Data;
}

export namespace PersonCreatedEvent {
  export interface Data extends Event.Data {
    object: Person;

    previous_attributes?: Partial<Person>;
  }
}

/**
 * Occurs whenever a person associated with an account is deleted.
 */
export interface PersonDeletedEvent extends EventBase {
  type: 'person.deleted';
  data: PersonDeletedEvent.Data;
}

export namespace PersonDeletedEvent {
  export interface Data extends Event.Data {
    object: Person;

    previous_attributes?: Partial<Person>;
  }
}

/**
 * Occurs whenever a person associated with an account is updated.
 */
export interface PersonUpdatedEvent extends EventBase {
  type: 'person.updated';
  data: PersonUpdatedEvent.Data;
}

export namespace PersonUpdatedEvent {
  export interface Data extends Event.Data {
    object: Person;

    previous_attributes?: Partial<Person>;
  }
}

/**
 * Occurs whenever a plan is created.
 */
export interface PlanCreatedEvent extends EventBase {
  type: 'plan.created';
  data: PlanCreatedEvent.Data;
}

export namespace PlanCreatedEvent {
  export interface Data extends Event.Data {
    object: Plan;

    previous_attributes?: Partial<Plan>;
  }
}

/**
 * Occurs whenever a plan is deleted.
 */
export interface PlanDeletedEvent extends EventBase {
  type: 'plan.deleted';
  data: PlanDeletedEvent.Data;
}

export namespace PlanDeletedEvent {
  export interface Data extends Event.Data {
    object: Plan;

    previous_attributes?: Partial<Plan>;
  }
}

/**
 * Occurs whenever a plan is updated.
 */
export interface PlanUpdatedEvent extends EventBase {
  type: 'plan.updated';
  data: PlanUpdatedEvent.Data;
}

export namespace PlanUpdatedEvent {
  export interface Data extends Event.Data {
    object: Plan;

    previous_attributes?: Partial<Plan>;
  }
}

/**
 * Occurs whenever a price is created.
 */
export interface PriceCreatedEvent extends EventBase {
  type: 'price.created';
  data: PriceCreatedEvent.Data;
}

export namespace PriceCreatedEvent {
  export interface Data extends Event.Data {
    object: Price;

    previous_attributes?: Partial<Price>;
  }
}

/**
 * Occurs whenever a price is deleted.
 */
export interface PriceDeletedEvent extends EventBase {
  type: 'price.deleted';
  data: PriceDeletedEvent.Data;
}

export namespace PriceDeletedEvent {
  export interface Data extends Event.Data {
    object: Price;

    previous_attributes?: Partial<Price>;
  }
}

/**
 * Occurs whenever a price is updated.
 */
export interface PriceUpdatedEvent extends EventBase {
  type: 'price.updated';
  data: PriceUpdatedEvent.Data;
}

export namespace PriceUpdatedEvent {
  export interface Data extends Event.Data {
    object: Price;

    previous_attributes?: Partial<Price>;
  }
}

/**
 * Occurs when the pricing groups API creates a group and assigns its profile config.
 */
export interface PricingGroupCreatedEvent extends EventBase {
  type: 'pricing_group.created';
  data: PricingGroupCreatedEvent.Data;
}

export namespace PricingGroupCreatedEvent {
  export interface Data extends Event.Data {
    object: PricingGroup;

    previous_attributes?: Partial<PricingGroup>;
  }
}

/**
 * Occurs when the pricing groups API deletes a group. Contains the group as it appeared before deletion. No membership or pricing config events are sent for its members.
 */
export interface PricingGroupDeletedEvent extends EventBase {
  type: 'pricing_group.deleted';
  data: PricingGroupDeletedEvent.Data;
}

export namespace PricingGroupDeletedEvent {
  export interface Data extends Event.Data {
    object: PricingGroup;

    previous_attributes?: Partial<PricingGroup>;
  }
}

/**
 * Occurs when the pricing groups API changes a group's display name or assigned profile config. A combined update emits one event for the group.
 */
export interface PricingGroupUpdatedEvent extends EventBase {
  type: 'pricing_group.updated';
  data: PricingGroupUpdatedEvent.Data;
}

export namespace PricingGroupUpdatedEvent {
  export interface Data extends Event.Data {
    object: PricingGroup;

    previous_attributes?: Partial<PricingGroup>;
  }
}

/**
 * Occurs when the Accounts API or pricing group membership API updates a connected account's effective pricing groups.
 */
export interface PricingGroupMembershipUpdatedEvent extends EventBase {
  type: 'pricing_group_membership.updated';
  data: PricingGroupMembershipUpdatedEvent.Data;
}

export namespace PricingGroupMembershipUpdatedEvent {
  export interface Data extends Event.Data {
    object: PricingGroupMembership;

    previous_attributes?: Partial<PricingGroupMembership>;
  }
}

/**
 * Occurs whenever a redaction job is canceled.
 */
export interface PrivacyRedactionJobCanceledEvent extends EventBase {
  type: 'privacy.redaction_job.canceled';
  data: PrivacyRedactionJobCanceledEvent.Data;
}

export namespace PrivacyRedactionJobCanceledEvent {
  export interface Data extends Event.Data {
    object: Privacy.RedactionJob;

    previous_attributes?: Partial<Privacy.RedactionJob>;
  }
}

/**
 * Occurs whenever a redaction job is created.
 */
export interface PrivacyRedactionJobCreatedEvent extends EventBase {
  type: 'privacy.redaction_job.created';
  data: PrivacyRedactionJobCreatedEvent.Data;
}

export namespace PrivacyRedactionJobCreatedEvent {
  export interface Data extends Event.Data {
    object: Privacy.RedactionJob;

    previous_attributes?: Partial<Privacy.RedactionJob>;
  }
}

/**
 * Occurs whenever a redaction job has been successfully validated and is ready to run.
 */
export interface PrivacyRedactionJobReadyEvent extends EventBase {
  type: 'privacy.redaction_job.ready';
  data: PrivacyRedactionJobReadyEvent.Data;
}

export namespace PrivacyRedactionJobReadyEvent {
  export interface Data extends Event.Data {
    object: Privacy.RedactionJob;

    previous_attributes?: Partial<Privacy.RedactionJob>;
  }
}

/**
 * Occurs whenever a redaction job finishes running.
 */
export interface PrivacyRedactionJobSucceededEvent extends EventBase {
  type: 'privacy.redaction_job.succeeded';
  data: PrivacyRedactionJobSucceededEvent.Data;
}

export namespace PrivacyRedactionJobSucceededEvent {
  export interface Data extends Event.Data {
    object: Privacy.RedactionJob;

    previous_attributes?: Partial<Privacy.RedactionJob>;
  }
}

/**
 * Occurs whenever a redaction job fails validation.
 */
export interface PrivacyRedactionJobValidationErrorEvent extends EventBase {
  type: 'privacy.redaction_job.validation_error';
  data: PrivacyRedactionJobValidationErrorEvent.Data;
}

export namespace PrivacyRedactionJobValidationErrorEvent {
  export interface Data extends Event.Data {
    object: Privacy.RedactionJob;

    previous_attributes?: Partial<Privacy.RedactionJob>;
  }
}

/**
 * Occurs whenever a product is created.
 */
export interface ProductCreatedEvent extends EventBase {
  type: 'product.created';
  data: ProductCreatedEvent.Data;
}

export namespace ProductCreatedEvent {
  export interface Data extends Event.Data {
    object: Product;

    previous_attributes?: Partial<Product>;
  }
}

/**
 * Occurs whenever a product is deleted.
 */
export interface ProductDeletedEvent extends EventBase {
  type: 'product.deleted';
  data: ProductDeletedEvent.Data;
}

export namespace ProductDeletedEvent {
  export interface Data extends Event.Data {
    object: Product;

    previous_attributes?: Partial<Product>;
  }
}

/**
 * Occurs whenever a product is updated.
 */
export interface ProductUpdatedEvent extends EventBase {
  type: 'product.updated';
  data: ProductUpdatedEvent.Data;
}

export namespace ProductUpdatedEvent {
  export interface Data extends Event.Data {
    object: Product;

    previous_attributes?: Partial<Product>;
  }
}

/**
 * Occurs whenever a promotion code is created.
 */
export interface PromotionCodeCreatedEvent extends EventBase {
  type: 'promotion_code.created';
  data: PromotionCodeCreatedEvent.Data;
}

export namespace PromotionCodeCreatedEvent {
  export interface Data extends Event.Data {
    object: PromotionCode;

    previous_attributes?: Partial<PromotionCode>;
  }
}

/**
 * Occurs whenever a promotion code is updated.
 */
export interface PromotionCodeUpdatedEvent extends EventBase {
  type: 'promotion_code.updated';
  data: PromotionCodeUpdatedEvent.Data;
}

export namespace PromotionCodeUpdatedEvent {
  export interface Data extends Event.Data {
    object: PromotionCode;

    previous_attributes?: Partial<PromotionCode>;
  }
}

/**
 * Occurs whenever a quote acceptance fails
 */
export interface QuoteAcceptFailedEvent extends EventBase {
  type: 'quote.accept_failed';
  data: QuoteAcceptFailedEvent.Data;
}

export namespace QuoteAcceptFailedEvent {
  export interface Data extends Event.Data {
    object: Quote;

    previous_attributes?: Partial<Quote>;
  }
}

/**
 * Occurs whenever a quote is accepted.
 */
export interface QuoteAcceptedEvent extends EventBase {
  type: 'quote.accepted';
  data: QuoteAcceptedEvent.Data;
}

export namespace QuoteAcceptedEvent {
  export interface Data extends Event.Data {
    object: Quote;

    previous_attributes?: Partial<Quote>;
  }
}

/**
 * Occurs whenever a quote's status changes to accepting
 */
export interface QuoteAcceptingEvent extends EventBase {
  type: 'quote.accepting';
  data: QuoteAcceptingEvent.Data;
}

export namespace QuoteAcceptingEvent {
  export interface Data extends Event.Data {
    object: Quote;

    previous_attributes?: Partial<Quote>;
  }
}

/**
 * Occurs whenever a quote is canceled.
 */
export interface QuoteCanceledEvent extends EventBase {
  type: 'quote.canceled';
  data: QuoteCanceledEvent.Data;
}

export namespace QuoteCanceledEvent {
  export interface Data extends Event.Data {
    object: Quote;

    previous_attributes?: Partial<Quote>;
  }
}

/**
 * Occurs whenever a quote is created.
 */
export interface QuoteCreatedEvent extends EventBase {
  type: 'quote.created';
  data: QuoteCreatedEvent.Data;
}

export namespace QuoteCreatedEvent {
  export interface Data extends Event.Data {
    object: Quote;

    previous_attributes?: Partial<Quote>;
  }
}

/**
 * Occurs when a quote's status changes from stale to draft
 */
export interface QuoteDraftEvent extends EventBase {
  type: 'quote.draft';
  data: QuoteDraftEvent.Data;
}

export namespace QuoteDraftEvent {
  export interface Data extends Event.Data {
    object: Quote;

    previous_attributes?: Partial<Quote>;
  }
}

/**
 * Occurs whenever a quote is finalized.
 */
export interface QuoteFinalizedEvent extends EventBase {
  type: 'quote.finalized';
  data: QuoteFinalizedEvent.Data;
}

export namespace QuoteFinalizedEvent {
  export interface Data extends Event.Data {
    object: Quote;

    previous_attributes?: Partial<Quote>;
  }
}

/**
 * Occurs whenever a quote reestimate fails
 */
export interface QuoteReestimateFailedEvent extends EventBase {
  type: 'quote.reestimate_failed';
  data: QuoteReestimateFailedEvent.Data;
}

export namespace QuoteReestimateFailedEvent {
  export interface Data extends Event.Data {
    object: Quote;

    previous_attributes?: Partial<Quote>;
  }
}

/**
 * Occurs whenever an async job to compute preview subscription schedules/upcoming invoices for the quote has completed.
 */
export interface QuoteReestimatedEvent extends EventBase {
  type: 'quote.reestimated';
  data: QuoteReestimatedEvent.Data;
}

export namespace QuoteReestimatedEvent {
  export interface Data extends Event.Data {
    object: Quote;

    previous_attributes?: Partial<Quote>;
  }
}

/**
 * Occurs whenever a quote's status changes to stale
 */
export interface QuoteStaleEvent extends EventBase {
  type: 'quote.stale';
  data: QuoteStaleEvent.Data;
}

export namespace QuoteStaleEvent {
  export interface Data extends Event.Data {
    object: Quote;

    previous_attributes?: Partial<Quote>;
  }
}

/**
 * Occurs whenever an early fraud warning is created.
 */
export interface RadarEarlyFraudWarningCreatedEvent extends EventBase {
  type: 'radar.early_fraud_warning.created';
  data: RadarEarlyFraudWarningCreatedEvent.Data;
}

export namespace RadarEarlyFraudWarningCreatedEvent {
  export interface Data extends Event.Data {
    object: Radar.EarlyFraudWarning;

    previous_attributes?: Partial<Radar.EarlyFraudWarning>;
  }
}

/**
 * Occurs whenever an early fraud warning is updated.
 */
export interface RadarEarlyFraudWarningUpdatedEvent extends EventBase {
  type: 'radar.early_fraud_warning.updated';
  data: RadarEarlyFraudWarningUpdatedEvent.Data;
}

export namespace RadarEarlyFraudWarningUpdatedEvent {
  export interface Data extends Event.Data {
    object: Radar.EarlyFraudWarning;

    previous_attributes?: Partial<Radar.EarlyFraudWarning>;
  }
}

/**
 * Occurs whenever a refund is created.
 */
export interface RefundCreatedEvent extends EventBase {
  type: 'refund.created';
  data: RefundCreatedEvent.Data;
}

export namespace RefundCreatedEvent {
  export interface Data extends Event.Data {
    object: Refund;

    previous_attributes?: Partial<Refund>;
  }
}

/**
 * Occurs whenever a refund has failed.
 */
export interface RefundFailedEvent extends EventBase {
  type: 'refund.failed';
  data: RefundFailedEvent.Data;
}

export namespace RefundFailedEvent {
  export interface Data extends Event.Data {
    object: Refund;

    previous_attributes?: Partial<Refund>;
  }
}

/**
 * Occurs whenever a refund is updated.
 */
export interface RefundUpdatedEvent extends EventBase {
  type: 'refund.updated';
  data: RefundUpdatedEvent.Data;
}

export namespace RefundUpdatedEvent {
  export interface Data extends Event.Data {
    object: Refund;

    previous_attributes?: Partial<Refund>;
  }
}

/**
 * Occurs whenever a requested `ReportRun` failed to complete.
 */
export interface ReportingReportRunFailedEvent extends EventBase {
  type: 'reporting.report_run.failed';
  data: ReportingReportRunFailedEvent.Data;
}

export namespace ReportingReportRunFailedEvent {
  export interface Data extends Event.Data {
    object: Reporting.ReportRun;

    previous_attributes?: Partial<Reporting.ReportRun>;
  }
}

/**
 * Occurs whenever a requested `ReportRun` completed successfully.
 */
export interface ReportingReportRunSucceededEvent extends EventBase {
  type: 'reporting.report_run.succeeded';
  data: ReportingReportRunSucceededEvent.Data;
}

export namespace ReportingReportRunSucceededEvent {
  export interface Data extends Event.Data {
    object: Reporting.ReportRun;

    previous_attributes?: Partial<Reporting.ReportRun>;
  }
}

/**
 * Occurs whenever a `ReportType` is updated (typically to indicate that a new day's data has come available).
 */
export interface ReportingReportTypeUpdatedEvent extends EventBase {
  type: 'reporting.report_type.updated';
  data: ReportingReportTypeUpdatedEvent.Data;
}

export namespace ReportingReportTypeUpdatedEvent {
  export interface Data extends Event.Data {
    object: Reporting.ReportType;

    previous_attributes?: Partial<Reporting.ReportType>;
  }
}

/**
 * Occurs when a reserve hold is created.
 */
export interface ReserveHoldCreatedEvent extends EventBase {
  type: 'reserve.hold.created';
  data: ReserveHoldCreatedEvent.Data;
}

export namespace ReserveHoldCreatedEvent {
  export interface Data extends Event.Data {
    object: Reserve.Hold;

    previous_attributes?: Partial<Reserve.Hold>;
  }
}

/**
 * Occurs when a reserve hold is updated.
 */
export interface ReserveHoldUpdatedEvent extends EventBase {
  type: 'reserve.hold.updated';
  data: ReserveHoldUpdatedEvent.Data;
}

export namespace ReserveHoldUpdatedEvent {
  export interface Data extends Event.Data {
    object: Reserve.Hold;

    previous_attributes?: Partial<Reserve.Hold>;
  }
}

/**
 * Occurs when a reserve plan is created.
 */
export interface ReservePlanCreatedEvent extends EventBase {
  type: 'reserve.plan.created';
  data: ReservePlanCreatedEvent.Data;
}

export namespace ReservePlanCreatedEvent {
  export interface Data extends Event.Data {
    object: Reserve.Plan;

    previous_attributes?: Partial<Reserve.Plan>;
  }
}

/**
 * Occurs when a reserve plan is disabled.
 */
export interface ReservePlanDisabledEvent extends EventBase {
  type: 'reserve.plan.disabled';
  data: ReservePlanDisabledEvent.Data;
}

export namespace ReservePlanDisabledEvent {
  export interface Data extends Event.Data {
    object: Reserve.Plan;

    previous_attributes?: Partial<Reserve.Plan>;
  }
}

/**
 * Occurs when a reserve plan expires.
 */
export interface ReservePlanExpiredEvent extends EventBase {
  type: 'reserve.plan.expired';
  data: ReservePlanExpiredEvent.Data;
}

export namespace ReservePlanExpiredEvent {
  export interface Data extends Event.Data {
    object: Reserve.Plan;

    previous_attributes?: Partial<Reserve.Plan>;
  }
}

/**
 * Occurs when a reserve plan is updated.
 */
export interface ReservePlanUpdatedEvent extends EventBase {
  type: 'reserve.plan.updated';
  data: ReservePlanUpdatedEvent.Data;
}

export namespace ReservePlanUpdatedEvent {
  export interface Data extends Event.Data {
    object: Reserve.Plan;

    previous_attributes?: Partial<Reserve.Plan>;
  }
}

/**
 * Occurs when a reserve release is created.
 */
export interface ReserveReleaseCreatedEvent extends EventBase {
  type: 'reserve.release.created';
  data: ReserveReleaseCreatedEvent.Data;
}

export namespace ReserveReleaseCreatedEvent {
  export interface Data extends Event.Data {
    object: Reserve.Release;

    previous_attributes?: Partial<Reserve.Release>;
  }
}

/**
 * Occurs whenever a review is closed. The review's `reason` field indicates why: `approved`, `disputed`, `refunded`, `refunded_as_fraud`, or `canceled`.
 */
export interface ReviewClosedEvent extends EventBase {
  type: 'review.closed';
  data: ReviewClosedEvent.Data;
}

export namespace ReviewClosedEvent {
  export interface Data extends Event.Data {
    object: Review;

    previous_attributes?: Partial<Review>;
  }
}

/**
 * Occurs whenever a review is opened.
 */
export interface ReviewOpenedEvent extends EventBase {
  type: 'review.opened';
  data: ReviewOpenedEvent.Data;
}

export namespace ReviewOpenedEvent {
  export interface Data extends Event.Data {
    object: Review;

    previous_attributes?: Partial<Review>;
  }
}

/**
 * Occurs when a SetupIntent is canceled.
 */
export interface SetupIntentCanceledEvent extends EventBase {
  type: 'setup_intent.canceled';
  data: SetupIntentCanceledEvent.Data;
}

export namespace SetupIntentCanceledEvent {
  export interface Data extends Event.Data {
    object: SetupIntent;

    previous_attributes?: Partial<SetupIntent>;
  }
}

/**
 * Occurs when a new SetupIntent is created.
 */
export interface SetupIntentCreatedEvent extends EventBase {
  type: 'setup_intent.created';
  data: SetupIntentCreatedEvent.Data;
}

export namespace SetupIntentCreatedEvent {
  export interface Data extends Event.Data {
    object: SetupIntent;

    previous_attributes?: Partial<SetupIntent>;
  }
}

/**
 * Occurs when a SetupIntent is in requires_action state.
 */
export interface SetupIntentRequiresActionEvent extends EventBase {
  type: 'setup_intent.requires_action';
  data: SetupIntentRequiresActionEvent.Data;
}

export namespace SetupIntentRequiresActionEvent {
  export interface Data extends Event.Data {
    object: SetupIntent;

    previous_attributes?: Partial<SetupIntent>;
  }
}

/**
 * Occurs when a SetupIntent has failed the attempt to setup a payment method.
 */
export interface SetupIntentSetupFailedEvent extends EventBase {
  type: 'setup_intent.setup_failed';
  data: SetupIntentSetupFailedEvent.Data;
}

export namespace SetupIntentSetupFailedEvent {
  export interface Data extends Event.Data {
    object: SetupIntent;

    previous_attributes?: Partial<SetupIntent>;
  }
}

/**
 * Occurs when a SetupIntent has successfully setup a payment method.
 */
export interface SetupIntentSucceededEvent extends EventBase {
  type: 'setup_intent.succeeded';
  data: SetupIntentSucceededEvent.Data;
}

export namespace SetupIntentSucceededEvent {
  export interface Data extends Event.Data {
    object: SetupIntent;

    previous_attributes?: Partial<SetupIntent>;
  }
}

/**
 * Occurs whenever a Sigma scheduled query run finishes.
 */
export interface SigmaScheduledQueryRunCreatedEvent extends EventBase {
  type: 'sigma.scheduled_query_run.created';
  data: SigmaScheduledQueryRunCreatedEvent.Data;
}

export namespace SigmaScheduledQueryRunCreatedEvent {
  export interface Data extends Event.Data {
    object: Sigma.ScheduledQueryRun;

    previous_attributes?: Partial<Sigma.ScheduledQueryRun>;
  }
}

/**
 * Occurs whenever a source is canceled.
 */
export interface SourceCanceledEvent extends EventBase {
  type: 'source.canceled';
  data: SourceCanceledEvent.Data;
}

export namespace SourceCanceledEvent {
  export interface Data extends Event.Data {
    object: Source;

    previous_attributes?: Partial<Source>;
  }
}

/**
 * Occurs whenever a source transitions to chargeable.
 */
export interface SourceChargeableEvent extends EventBase {
  type: 'source.chargeable';
  data: SourceChargeableEvent.Data;
}

export namespace SourceChargeableEvent {
  export interface Data extends Event.Data {
    object: Source;

    previous_attributes?: Partial<Source>;
  }
}

/**
 * Occurs whenever a source fails.
 */
export interface SourceFailedEvent extends EventBase {
  type: 'source.failed';
  data: SourceFailedEvent.Data;
}

export namespace SourceFailedEvent {
  export interface Data extends Event.Data {
    object: Source;

    previous_attributes?: Partial<Source>;
  }
}

/**
 * Occurs whenever a source mandate notification method is set to manual.
 */
export interface SourceMandateNotificationEvent extends EventBase {
  type: 'source.mandate_notification';
  data: SourceMandateNotificationEvent.Data;
}

export namespace SourceMandateNotificationEvent {
  export interface Data extends Event.Data {
    object: SourceMandateNotification;

    previous_attributes?: Partial<SourceMandateNotification>;
  }
}

/**
 * Occurs whenever the refund attributes are required on a receiver source to process a refund or a mispayment.
 */
export interface SourceRefundAttributesRequiredEvent extends EventBase {
  type: 'source.refund_attributes_required';
  data: SourceRefundAttributesRequiredEvent.Data;
}

export namespace SourceRefundAttributesRequiredEvent {
  export interface Data extends Event.Data {
    object: Source;

    previous_attributes?: Partial<Source>;
  }
}

/**
 * Occurs whenever a source transaction is created.
 */
export interface SourceTransactionCreatedEvent extends EventBase {
  type: 'source.transaction.created';
  data: SourceTransactionCreatedEvent.Data;
}

export namespace SourceTransactionCreatedEvent {
  export interface Data extends Event.Data {
    object: SourceTransaction;

    previous_attributes?: Partial<SourceTransaction>;
  }
}

/**
 * Occurs whenever a source transaction is updated.
 */
export interface SourceTransactionUpdatedEvent extends EventBase {
  type: 'source.transaction.updated';
  data: SourceTransactionUpdatedEvent.Data;
}

export namespace SourceTransactionUpdatedEvent {
  export interface Data extends Event.Data {
    object: SourceTransaction;

    previous_attributes?: Partial<SourceTransaction>;
  }
}

/**
 * Occurs whenever a subscription schedule is canceled due to the underlying subscription being canceled because of delinquency.
 */
export interface SubscriptionScheduleAbortedEvent extends EventBase {
  type: 'subscription_schedule.aborted';
  data: SubscriptionScheduleAbortedEvent.Data;
}

export namespace SubscriptionScheduleAbortedEvent {
  export interface Data extends Event.Data {
    object: SubscriptionSchedule;

    previous_attributes?: Partial<SubscriptionSchedule>;
  }
}

/**
 * Occurs whenever a subscription schedule is canceled.
 */
export interface SubscriptionScheduleCanceledEvent extends EventBase {
  type: 'subscription_schedule.canceled';
  data: SubscriptionScheduleCanceledEvent.Data;
}

export namespace SubscriptionScheduleCanceledEvent {
  export interface Data extends Event.Data {
    object: SubscriptionSchedule;

    previous_attributes?: Partial<SubscriptionSchedule>;
  }
}

/**
 * Occurs whenever a new subscription schedule is completed.
 */
export interface SubscriptionScheduleCompletedEvent extends EventBase {
  type: 'subscription_schedule.completed';
  data: SubscriptionScheduleCompletedEvent.Data;
}

export namespace SubscriptionScheduleCompletedEvent {
  export interface Data extends Event.Data {
    object: SubscriptionSchedule;

    previous_attributes?: Partial<SubscriptionSchedule>;
  }
}

/**
 * Occurs whenever a new subscription schedule is created.
 */
export interface SubscriptionScheduleCreatedEvent extends EventBase {
  type: 'subscription_schedule.created';
  data: SubscriptionScheduleCreatedEvent.Data;
}

export namespace SubscriptionScheduleCreatedEvent {
  export interface Data extends Event.Data {
    object: SubscriptionSchedule;

    previous_attributes?: Partial<SubscriptionSchedule>;
  }
}

/**
 * Occurs 7 days before a subscription schedule will expire.
 */
export interface SubscriptionScheduleExpiringEvent extends EventBase {
  type: 'subscription_schedule.expiring';
  data: SubscriptionScheduleExpiringEvent.Data;
}

export namespace SubscriptionScheduleExpiringEvent {
  export interface Data extends Event.Data {
    object: SubscriptionSchedule;

    previous_attributes?: Partial<SubscriptionSchedule>;
  }
}

/**
 * Occurs whenever a price migration failed to transition prices on a subscription schedule.
 */
export interface SubscriptionSchedulePriceMigrationFailedEvent
  extends EventBase {
  type: 'subscription_schedule.price_migration_failed';
  data: SubscriptionSchedulePriceMigrationFailedEvent.Data;
}

export namespace SubscriptionSchedulePriceMigrationFailedEvent {
  export interface Data extends Event.Data {
    object: SubscriptionSchedule;

    previous_attributes?: Partial<SubscriptionSchedule>;
  }
}

/**
 * Occurs whenever a new subscription schedule is released.
 */
export interface SubscriptionScheduleReleasedEvent extends EventBase {
  type: 'subscription_schedule.released';
  data: SubscriptionScheduleReleasedEvent.Data;
}

export namespace SubscriptionScheduleReleasedEvent {
  export interface Data extends Event.Data {
    object: SubscriptionSchedule;

    previous_attributes?: Partial<SubscriptionSchedule>;
  }
}

/**
 * Occurs whenever a subscription schedule is updated.
 */
export interface SubscriptionScheduleUpdatedEvent extends EventBase {
  type: 'subscription_schedule.updated';
  data: SubscriptionScheduleUpdatedEvent.Data;
}

export namespace SubscriptionScheduleUpdatedEvent {
  export interface Data extends Event.Data {
    object: SubscriptionSchedule;

    previous_attributes?: Partial<SubscriptionSchedule>;
  }
}

/**
 * Occurs when a tax form is updated.
 */
export interface TaxFormUpdatedEvent extends EventBase {
  type: 'tax.form.updated';
  data: TaxFormUpdatedEvent.Data;
}

export namespace TaxFormUpdatedEvent {
  export interface Data extends Event.Data {
    object: Tax.Form;

    previous_attributes?: Partial<Tax.Form>;
  }
}

/**
 * Occurs whenever tax settings is updated.
 */
export interface TaxSettingsUpdatedEvent extends EventBase {
  type: 'tax.settings.updated';
  data: TaxSettingsUpdatedEvent.Data;
}

export namespace TaxSettingsUpdatedEvent {
  export interface Data extends Event.Data {
    object: Tax.Settings;

    previous_attributes?: Partial<Tax.Settings>;
  }
}

/**
 * Occurs whenever a new tax rate is created.
 */
export interface TaxRateCreatedEvent extends EventBase {
  type: 'tax_rate.created';
  data: TaxRateCreatedEvent.Data;
}

export namespace TaxRateCreatedEvent {
  export interface Data extends Event.Data {
    object: TaxRate;

    previous_attributes?: Partial<TaxRate>;
  }
}

/**
 * Occurs whenever a tax rate is updated.
 */
export interface TaxRateUpdatedEvent extends EventBase {
  type: 'tax_rate.updated';
  data: TaxRateUpdatedEvent.Data;
}

export namespace TaxRateUpdatedEvent {
  export interface Data extends Event.Data {
    object: TaxRate;

    previous_attributes?: Partial<TaxRate>;
  }
}

/**
 * Occurs whenever a device asset version has been reviewed and approved.
 */
export interface TerminalDeviceAssetVersionAppReviewApprovedEvent
  extends EventBase {
  type: 'terminal.device_asset_version.app_review_approved';
  data: TerminalDeviceAssetVersionAppReviewApprovedEvent.Data;
}

export namespace TerminalDeviceAssetVersionAppReviewApprovedEvent {
  export interface Data extends Event.Data {
    object: Terminal.DeviceAssetVersion;

    previous_attributes?: Partial<Terminal.DeviceAssetVersion>;
  }
}

/**
 * Occurs whenever a device asset version has been reviewed and rejected.
 */
export interface TerminalDeviceAssetVersionAppReviewRejectedEvent
  extends EventBase {
  type: 'terminal.device_asset_version.app_review_rejected';
  data: TerminalDeviceAssetVersionAppReviewRejectedEvent.Data;
}

export namespace TerminalDeviceAssetVersionAppReviewRejectedEvent {
  export interface Data extends Event.Data {
    object: Terminal.DeviceAssetVersion;

    previous_attributes?: Partial<Terminal.DeviceAssetVersion>;
  }
}

/**
 * Occurs whenever an action sent to a Terminal reader failed.
 */
export interface TerminalReaderActionFailedEvent extends EventBase {
  type: 'terminal.reader.action_failed';
  data: TerminalReaderActionFailedEvent.Data;
}

export namespace TerminalReaderActionFailedEvent {
  export interface Data extends Event.Data {
    object: Terminal.Reader;

    previous_attributes?: Partial<Terminal.Reader>;
  }
}

/**
 * Occurs whenever an action sent to a Terminal reader was successful.
 */
export interface TerminalReaderActionSucceededEvent extends EventBase {
  type: 'terminal.reader.action_succeeded';
  data: TerminalReaderActionSucceededEvent.Data;
}

export namespace TerminalReaderActionSucceededEvent {
  export interface Data extends Event.Data {
    object: Terminal.Reader;

    previous_attributes?: Partial<Terminal.Reader>;
  }
}

/**
 * Occurs whenever an action sent to a Terminal reader is updated.
 */
export interface TerminalReaderActionUpdatedEvent extends EventBase {
  type: 'terminal.reader.action_updated';
  data: TerminalReaderActionUpdatedEvent.Data;
}

export namespace TerminalReaderActionUpdatedEvent {
  export interface Data extends Event.Data {
    object: Terminal.Reader;

    previous_attributes?: Partial<Terminal.Reader>;
  }
}

/**
 * Occurs whenever a reader's asset deployment has deferred
 */
export interface TerminalReaderDeploymentDeferredEvent extends EventBase {
  type: 'terminal.reader.deployment_deferred';
  data: TerminalReaderDeploymentDeferredEvent.Data;
}

export namespace TerminalReaderDeploymentDeferredEvent {
  export interface Data extends Event.Data {
    object: Terminal.Reader;

    previous_attributes?: Partial<Terminal.Reader>;
  }
}

/**
 * Occurs whenever a reader's asset deployment has failed.
 */
export interface TerminalReaderDeploymentFailedEvent extends EventBase {
  type: 'terminal.reader.deployment_failed';
  data: TerminalReaderDeploymentFailedEvent.Data;
}

export namespace TerminalReaderDeploymentFailedEvent {
  export interface Data extends Event.Data {
    object: Terminal.Reader;

    previous_attributes?: Partial<Terminal.Reader>;
  }
}

/**
 * Occurs whenever a reader's asset deployment has succeeded.
 */
export interface TerminalReaderDeploymentSucceededEvent extends EventBase {
  type: 'terminal.reader.deployment_succeeded';
  data: TerminalReaderDeploymentSucceededEvent.Data;
}

export namespace TerminalReaderDeploymentSucceededEvent {
  export interface Data extends Event.Data {
    object: Terminal.Reader;

    previous_attributes?: Partial<Terminal.Reader>;
  }
}

/**
 * Occurs whenever a test clock starts advancing.
 */
export interface TestHelpersTestClockAdvancingEvent extends EventBase {
  type: 'test_helpers.test_clock.advancing';
  data: TestHelpersTestClockAdvancingEvent.Data;
}

export namespace TestHelpersTestClockAdvancingEvent {
  export interface Data extends Event.Data {
    object: TestHelpers.TestClock;

    previous_attributes?: Partial<TestHelpers.TestClock>;
  }
}

/**
 * Occurs whenever a test clock is created.
 */
export interface TestHelpersTestClockCreatedEvent extends EventBase {
  type: 'test_helpers.test_clock.created';
  data: TestHelpersTestClockCreatedEvent.Data;
}

export namespace TestHelpersTestClockCreatedEvent {
  export interface Data extends Event.Data {
    object: TestHelpers.TestClock;

    previous_attributes?: Partial<TestHelpers.TestClock>;
  }
}

/**
 * Occurs whenever a test clock is deleted.
 */
export interface TestHelpersTestClockDeletedEvent extends EventBase {
  type: 'test_helpers.test_clock.deleted';
  data: TestHelpersTestClockDeletedEvent.Data;
}

export namespace TestHelpersTestClockDeletedEvent {
  export interface Data extends Event.Data {
    object: TestHelpers.TestClock;

    previous_attributes?: Partial<TestHelpers.TestClock>;
  }
}

/**
 * Occurs whenever a test clock fails to advance its frozen time.
 */
export interface TestHelpersTestClockInternalFailureEvent extends EventBase {
  type: 'test_helpers.test_clock.internal_failure';
  data: TestHelpersTestClockInternalFailureEvent.Data;
}

export namespace TestHelpersTestClockInternalFailureEvent {
  export interface Data extends Event.Data {
    object: TestHelpers.TestClock;

    previous_attributes?: Partial<TestHelpers.TestClock>;
  }
}

/**
 * Occurs whenever a test clock transitions to a ready status.
 */
export interface TestHelpersTestClockReadyEvent extends EventBase {
  type: 'test_helpers.test_clock.ready';
  data: TestHelpersTestClockReadyEvent.Data;
}

export namespace TestHelpersTestClockReadyEvent {
  export interface Data extends Event.Data {
    object: TestHelpers.TestClock;

    previous_attributes?: Partial<TestHelpers.TestClock>;
  }
}

/**
 * Occurs when a 3DS Authentication's status transitions to 'canceled'
 */
export interface ThreeDSecureAuthenticationCanceledEvent extends EventBase {
  type: 'three_d_secure.authentication.canceled';
  data: ThreeDSecureAuthenticationCanceledEvent.Data;
}

export namespace ThreeDSecureAuthenticationCanceledEvent {
  export interface Data extends Event.Data {
    object: ThreeDSecure.Authentication;

    previous_attributes?: Partial<ThreeDSecure.Authentication>;
  }
}

/**
 * Occurs when a 3DS Authentication's 'challenge_url' was loaded.
 */
export interface ThreeDSecureAuthenticationChallengeStartedEvent
  extends EventBase {
  type: 'three_d_secure.authentication.challenge_started';
  data: ThreeDSecureAuthenticationChallengeStartedEvent.Data;
}

export namespace ThreeDSecureAuthenticationChallengeStartedEvent {
  export interface Data extends Event.Data {
    object: ThreeDSecure.Authentication;

    previous_attributes?: Partial<ThreeDSecure.Authentication>;
  }
}

/**
 * Occurs when a 3DS Authentication's status transitions to 'error'
 */
export interface ThreeDSecureAuthenticationErroredEvent extends EventBase {
  type: 'three_d_secure.authentication.errored';
  data: ThreeDSecureAuthenticationErroredEvent.Data;
}

export namespace ThreeDSecureAuthenticationErroredEvent {
  export interface Data extends Event.Data {
    object: ThreeDSecure.Authentication;

    previous_attributes?: Partial<ThreeDSecure.Authentication>;
  }
}

/**
 * Occurs when a 3DS Authentication's status transitions to 'failed'
 */
export interface ThreeDSecureAuthenticationFailedEvent extends EventBase {
  type: 'three_d_secure.authentication.failed';
  data: ThreeDSecureAuthenticationFailedEvent.Data;
}

export namespace ThreeDSecureAuthenticationFailedEvent {
  export interface Data extends Event.Data {
    object: ThreeDSecure.Authentication;

    previous_attributes?: Partial<ThreeDSecure.Authentication>;
  }
}

/**
 * Occurs when a 3DS Authentication's status transitions to 'requires_challenge'
 */
export interface ThreeDSecureAuthenticationRequiresChallengeEvent
  extends EventBase {
  type: 'three_d_secure.authentication.requires_challenge';
  data: ThreeDSecureAuthenticationRequiresChallengeEvent.Data;
}

export namespace ThreeDSecureAuthenticationRequiresChallengeEvent {
  export interface Data extends Event.Data {
    object: ThreeDSecure.Authentication;

    previous_attributes?: Partial<ThreeDSecure.Authentication>;
  }
}

/**
 * Occurs when a 3DS Authentication's status transitions to 'requires_submission'
 */
export interface ThreeDSecureAuthenticationRequiresSubmissionEvent
  extends EventBase {
  type: 'three_d_secure.authentication.requires_submission';
  data: ThreeDSecureAuthenticationRequiresSubmissionEvent.Data;
}

export namespace ThreeDSecureAuthenticationRequiresSubmissionEvent {
  export interface Data extends Event.Data {
    object: ThreeDSecure.Authentication;

    previous_attributes?: Partial<ThreeDSecure.Authentication>;
  }
}

/**
 * Occurs when a 3DS Authentication's status transitions to 'succeeded'
 */
export interface ThreeDSecureAuthenticationSucceededEvent extends EventBase {
  type: 'three_d_secure.authentication.succeeded';
  data: ThreeDSecureAuthenticationSucceededEvent.Data;
}

export namespace ThreeDSecureAuthenticationSucceededEvent {
  export interface Data extends Event.Data {
    object: ThreeDSecure.Authentication;

    previous_attributes?: Partial<ThreeDSecure.Authentication>;
  }
}

/**
 * Occurs whenever a top-up is canceled.
 */
export interface TopupCanceledEvent extends EventBase {
  type: 'topup.canceled';
  data: TopupCanceledEvent.Data;
}

export namespace TopupCanceledEvent {
  export interface Data extends Event.Data {
    object: Topup;

    previous_attributes?: Partial<Topup>;
  }
}

/**
 * Occurs whenever a top-up is created.
 */
export interface TopupCreatedEvent extends EventBase {
  type: 'topup.created';
  data: TopupCreatedEvent.Data;
}

export namespace TopupCreatedEvent {
  export interface Data extends Event.Data {
    object: Topup;

    previous_attributes?: Partial<Topup>;
  }
}

/**
 * Occurs whenever a top-up fails.
 */
export interface TopupFailedEvent extends EventBase {
  type: 'topup.failed';
  data: TopupFailedEvent.Data;
}

export namespace TopupFailedEvent {
  export interface Data extends Event.Data {
    object: Topup;

    previous_attributes?: Partial<Topup>;
  }
}

/**
 * Occurs whenever a top-up is reversed.
 */
export interface TopupReversedEvent extends EventBase {
  type: 'topup.reversed';
  data: TopupReversedEvent.Data;
}

export namespace TopupReversedEvent {
  export interface Data extends Event.Data {
    object: Topup;

    previous_attributes?: Partial<Topup>;
  }
}

/**
 * Occurs whenever a top-up succeeds.
 */
export interface TopupSucceededEvent extends EventBase {
  type: 'topup.succeeded';
  data: TopupSucceededEvent.Data;
}

export namespace TopupSucceededEvent {
  export interface Data extends Event.Data {
    object: Topup;

    previous_attributes?: Partial<Topup>;
  }
}

/**
 * Occurs whenever a transfer is created.
 */
export interface TransferCreatedEvent extends EventBase {
  type: 'transfer.created';
  data: TransferCreatedEvent.Data;
}

export namespace TransferCreatedEvent {
  export interface Data extends Event.Data {
    object: Transfer;

    previous_attributes?: Partial<Transfer>;
  }
}

/**
 * Occurs whenever a transfer is reversed, including partial reversals.
 */
export interface TransferReversedEvent extends EventBase {
  type: 'transfer.reversed';
  data: TransferReversedEvent.Data;
}

export namespace TransferReversedEvent {
  export interface Data extends Event.Data {
    object: Transfer;

    previous_attributes?: Partial<Transfer>;
  }
}

/**
 * Occurs whenever a transfer's description or metadata is updated.
 */
export interface TransferUpdatedEvent extends EventBase {
  type: 'transfer.updated';
  data: TransferUpdatedEvent.Data;
}

export namespace TransferUpdatedEvent {
  export interface Data extends Event.Data {
    object: Transfer;

    previous_attributes?: Partial<Transfer>;
  }
}

/**
 * Occurs whenever a CreditReversal is submitted and created.
 */
export interface TreasuryCreditReversalCreatedEvent extends EventBase {
  type: 'treasury.credit_reversal.created';
  data: TreasuryCreditReversalCreatedEvent.Data;
}

export namespace TreasuryCreditReversalCreatedEvent {
  export interface Data extends Event.Data {
    object: Treasury.CreditReversal;

    previous_attributes?: Partial<Treasury.CreditReversal>;
  }
}

/**
 * Occurs whenever a CreditReversal post is posted.
 */
export interface TreasuryCreditReversalPostedEvent extends EventBase {
  type: 'treasury.credit_reversal.posted';
  data: TreasuryCreditReversalPostedEvent.Data;
}

export namespace TreasuryCreditReversalPostedEvent {
  export interface Data extends Event.Data {
    object: Treasury.CreditReversal;

    previous_attributes?: Partial<Treasury.CreditReversal>;
  }
}

/**
 * Occurs whenever a DebitReversal is completed.
 */
export interface TreasuryDebitReversalCompletedEvent extends EventBase {
  type: 'treasury.debit_reversal.completed';
  data: TreasuryDebitReversalCompletedEvent.Data;
}

export namespace TreasuryDebitReversalCompletedEvent {
  export interface Data extends Event.Data {
    object: Treasury.DebitReversal;

    previous_attributes?: Partial<Treasury.DebitReversal>;
  }
}

/**
 * Occurs whenever a DebitReversal is created.
 */
export interface TreasuryDebitReversalCreatedEvent extends EventBase {
  type: 'treasury.debit_reversal.created';
  data: TreasuryDebitReversalCreatedEvent.Data;
}

export namespace TreasuryDebitReversalCreatedEvent {
  export interface Data extends Event.Data {
    object: Treasury.DebitReversal;

    previous_attributes?: Partial<Treasury.DebitReversal>;
  }
}

/**
 * Occurs whenever an initial credit is granted on a DebitReversal.
 */
export interface TreasuryDebitReversalInitialCreditGrantedEvent
  extends EventBase {
  type: 'treasury.debit_reversal.initial_credit_granted';
  data: TreasuryDebitReversalInitialCreditGrantedEvent.Data;
}

export namespace TreasuryDebitReversalInitialCreditGrantedEvent {
  export interface Data extends Event.Data {
    object: Treasury.DebitReversal;

    previous_attributes?: Partial<Treasury.DebitReversal>;
  }
}

/**
 * Occurs whenever the status of the FinancialAccount becomes closed.
 */
export interface TreasuryFinancialAccountClosedEvent extends EventBase {
  type: 'treasury.financial_account.closed';
  data: TreasuryFinancialAccountClosedEvent.Data;
}

export namespace TreasuryFinancialAccountClosedEvent {
  export interface Data extends Event.Data {
    object: Treasury.FinancialAccount;

    previous_attributes?: Partial<Treasury.FinancialAccount>;
  }
}

/**
 * Occurs whenever a new FinancialAccount is created.
 */
export interface TreasuryFinancialAccountCreatedEvent extends EventBase {
  type: 'treasury.financial_account.created';
  data: TreasuryFinancialAccountCreatedEvent.Data;
}

export namespace TreasuryFinancialAccountCreatedEvent {
  export interface Data extends Event.Data {
    object: Treasury.FinancialAccount;

    previous_attributes?: Partial<Treasury.FinancialAccount>;
  }
}

/**
 * Occurs whenever the statuses of any features within an existing FinancialAccount are updated.
 */
export interface TreasuryFinancialAccountFeaturesStatusUpdatedEvent
  extends EventBase {
  type: 'treasury.financial_account.features_status_updated';
  data: TreasuryFinancialAccountFeaturesStatusUpdatedEvent.Data;
}

export namespace TreasuryFinancialAccountFeaturesStatusUpdatedEvent {
  export interface Data extends Event.Data {
    object: Treasury.FinancialAccount;

    previous_attributes?: Partial<Treasury.FinancialAccount>;
  }
}

/**
 * Occurs whenever an InboundTransfer is canceled.
 */
export interface TreasuryInboundTransferCanceledEvent extends EventBase {
  type: 'treasury.inbound_transfer.canceled';
  data: TreasuryInboundTransferCanceledEvent.Data;
}

export namespace TreasuryInboundTransferCanceledEvent {
  export interface Data extends Event.Data {
    object: Treasury.InboundTransfer;

    previous_attributes?: Partial<Treasury.InboundTransfer>;
  }
}

/**
 * Occurs whenever an InboundTransfer is created.
 */
export interface TreasuryInboundTransferCreatedEvent extends EventBase {
  type: 'treasury.inbound_transfer.created';
  data: TreasuryInboundTransferCreatedEvent.Data;
}

export namespace TreasuryInboundTransferCreatedEvent {
  export interface Data extends Event.Data {
    object: Treasury.InboundTransfer;

    previous_attributes?: Partial<Treasury.InboundTransfer>;
  }
}

/**
 * Occurs whenever an InboundTransfer has failed.
 */
export interface TreasuryInboundTransferFailedEvent extends EventBase {
  type: 'treasury.inbound_transfer.failed';
  data: TreasuryInboundTransferFailedEvent.Data;
}

export namespace TreasuryInboundTransferFailedEvent {
  export interface Data extends Event.Data {
    object: Treasury.InboundTransfer;

    previous_attributes?: Partial<Treasury.InboundTransfer>;
  }
}

/**
 * Occurs whenever an InboundTransfer has succeeded.
 */
export interface TreasuryInboundTransferSucceededEvent extends EventBase {
  type: 'treasury.inbound_transfer.succeeded';
  data: TreasuryInboundTransferSucceededEvent.Data;
}

export namespace TreasuryInboundTransferSucceededEvent {
  export interface Data extends Event.Data {
    object: Treasury.InboundTransfer;

    previous_attributes?: Partial<Treasury.InboundTransfer>;
  }
}

/**
 * Occurs whenever an OutboundPayment is canceled.
 */
export interface TreasuryOutboundPaymentCanceledEvent extends EventBase {
  type: 'treasury.outbound_payment.canceled';
  data: TreasuryOutboundPaymentCanceledEvent.Data;
}

export namespace TreasuryOutboundPaymentCanceledEvent {
  export interface Data extends Event.Data {
    object: Treasury.OutboundPayment;

    previous_attributes?: Partial<Treasury.OutboundPayment>;
  }
}

/**
 * Occurs whenever a new OutboundPayment is successfully created.
 */
export interface TreasuryOutboundPaymentCreatedEvent extends EventBase {
  type: 'treasury.outbound_payment.created';
  data: TreasuryOutboundPaymentCreatedEvent.Data;
}

export namespace TreasuryOutboundPaymentCreatedEvent {
  export interface Data extends Event.Data {
    object: Treasury.OutboundPayment;

    previous_attributes?: Partial<Treasury.OutboundPayment>;
  }
}

/**
 * Occurs whenever the arrival date on an OutboundPayment updates.
 */
export interface TreasuryOutboundPaymentExpectedArrivalDateUpdatedEvent
  extends EventBase {
  type: 'treasury.outbound_payment.expected_arrival_date_updated';
  data: TreasuryOutboundPaymentExpectedArrivalDateUpdatedEvent.Data;
}

export namespace TreasuryOutboundPaymentExpectedArrivalDateUpdatedEvent {
  export interface Data extends Event.Data {
    object: Treasury.OutboundPayment;

    previous_attributes?: Partial<Treasury.OutboundPayment>;
  }
}

/**
 * Occurs whenever an OutboundPayment fails.
 */
export interface TreasuryOutboundPaymentFailedEvent extends EventBase {
  type: 'treasury.outbound_payment.failed';
  data: TreasuryOutboundPaymentFailedEvent.Data;
}

export namespace TreasuryOutboundPaymentFailedEvent {
  export interface Data extends Event.Data {
    object: Treasury.OutboundPayment;

    previous_attributes?: Partial<Treasury.OutboundPayment>;
  }
}

/**
 * Occurs whenever an OutboundPayment posts.
 */
export interface TreasuryOutboundPaymentPostedEvent extends EventBase {
  type: 'treasury.outbound_payment.posted';
  data: TreasuryOutboundPaymentPostedEvent.Data;
}

export namespace TreasuryOutboundPaymentPostedEvent {
  export interface Data extends Event.Data {
    object: Treasury.OutboundPayment;

    previous_attributes?: Partial<Treasury.OutboundPayment>;
  }
}

/**
 * Occurs whenever an OutboundPayment was returned.
 */
export interface TreasuryOutboundPaymentReturnedEvent extends EventBase {
  type: 'treasury.outbound_payment.returned';
  data: TreasuryOutboundPaymentReturnedEvent.Data;
}

export namespace TreasuryOutboundPaymentReturnedEvent {
  export interface Data extends Event.Data {
    object: Treasury.OutboundPayment;

    previous_attributes?: Partial<Treasury.OutboundPayment>;
  }
}

/**
 * Occurs whenever tracking_details on an OutboundPayment is updated.
 */
export interface TreasuryOutboundPaymentTrackingDetailsUpdatedEvent
  extends EventBase {
  type: 'treasury.outbound_payment.tracking_details_updated';
  data: TreasuryOutboundPaymentTrackingDetailsUpdatedEvent.Data;
}

export namespace TreasuryOutboundPaymentTrackingDetailsUpdatedEvent {
  export interface Data extends Event.Data {
    object: Treasury.OutboundPayment;

    previous_attributes?: Partial<Treasury.OutboundPayment>;
  }
}

/**
 * Occurs whenever an OutboundTransfer is canceled.
 */
export interface TreasuryOutboundTransferCanceledEvent extends EventBase {
  type: 'treasury.outbound_transfer.canceled';
  data: TreasuryOutboundTransferCanceledEvent.Data;
}

export namespace TreasuryOutboundTransferCanceledEvent {
  export interface Data extends Event.Data {
    object: Treasury.OutboundTransfer;

    previous_attributes?: Partial<Treasury.OutboundTransfer>;
  }
}

/**
 * Occurs whenever an OutboundTransfer is created.
 */
export interface TreasuryOutboundTransferCreatedEvent extends EventBase {
  type: 'treasury.outbound_transfer.created';
  data: TreasuryOutboundTransferCreatedEvent.Data;
}

export namespace TreasuryOutboundTransferCreatedEvent {
  export interface Data extends Event.Data {
    object: Treasury.OutboundTransfer;

    previous_attributes?: Partial<Treasury.OutboundTransfer>;
  }
}

/**
 * Occurs whenever the arrival date on an OutboundTransfer updates.
 */
export interface TreasuryOutboundTransferExpectedArrivalDateUpdatedEvent
  extends EventBase {
  type: 'treasury.outbound_transfer.expected_arrival_date_updated';
  data: TreasuryOutboundTransferExpectedArrivalDateUpdatedEvent.Data;
}

export namespace TreasuryOutboundTransferExpectedArrivalDateUpdatedEvent {
  export interface Data extends Event.Data {
    object: Treasury.OutboundTransfer;

    previous_attributes?: Partial<Treasury.OutboundTransfer>;
  }
}

/**
 * Occurs whenever an OutboundTransfer has failed.
 */
export interface TreasuryOutboundTransferFailedEvent extends EventBase {
  type: 'treasury.outbound_transfer.failed';
  data: TreasuryOutboundTransferFailedEvent.Data;
}

export namespace TreasuryOutboundTransferFailedEvent {
  export interface Data extends Event.Data {
    object: Treasury.OutboundTransfer;

    previous_attributes?: Partial<Treasury.OutboundTransfer>;
  }
}

/**
 * Occurs whenever an OutboundTransfer is posted.
 */
export interface TreasuryOutboundTransferPostedEvent extends EventBase {
  type: 'treasury.outbound_transfer.posted';
  data: TreasuryOutboundTransferPostedEvent.Data;
}

export namespace TreasuryOutboundTransferPostedEvent {
  export interface Data extends Event.Data {
    object: Treasury.OutboundTransfer;

    previous_attributes?: Partial<Treasury.OutboundTransfer>;
  }
}

/**
 * Occurs whenever an OutboundTransfer is returned.
 */
export interface TreasuryOutboundTransferReturnedEvent extends EventBase {
  type: 'treasury.outbound_transfer.returned';
  data: TreasuryOutboundTransferReturnedEvent.Data;
}

export namespace TreasuryOutboundTransferReturnedEvent {
  export interface Data extends Event.Data {
    object: Treasury.OutboundTransfer;

    previous_attributes?: Partial<Treasury.OutboundTransfer>;
  }
}

/**
 * Occurs whenever tracking_details on an OutboundTransfer is updated.
 */
export interface TreasuryOutboundTransferTrackingDetailsUpdatedEvent
  extends EventBase {
  type: 'treasury.outbound_transfer.tracking_details_updated';
  data: TreasuryOutboundTransferTrackingDetailsUpdatedEvent.Data;
}

export namespace TreasuryOutboundTransferTrackingDetailsUpdatedEvent {
  export interface Data extends Event.Data {
    object: Treasury.OutboundTransfer;

    previous_attributes?: Partial<Treasury.OutboundTransfer>;
  }
}

/**
 * Occurs whenever a received_credit is created as a result of funds being pushed by another account.
 */
export interface TreasuryReceivedCreditCreatedEvent extends EventBase {
  type: 'treasury.received_credit.created';
  data: TreasuryReceivedCreditCreatedEvent.Data;
}

export namespace TreasuryReceivedCreditCreatedEvent {
  export interface Data extends Event.Data {
    object: Treasury.ReceivedCredit;

    previous_attributes?: Partial<Treasury.ReceivedCredit>;
  }
}

/**
 * Occurs whenever a received_credit transitions to failed state. Only applicable for check deposits.
 */
export interface TreasuryReceivedCreditFailedEvent extends EventBase {
  type: 'treasury.received_credit.failed';
  data: TreasuryReceivedCreditFailedEvent.Data;
}

export namespace TreasuryReceivedCreditFailedEvent {
  export interface Data extends Event.Data {
    object: Treasury.ReceivedCredit;

    previous_attributes?: Partial<Treasury.ReceivedCredit>;
  }
}

/**
 * Occurs whenever a received_credit transitions to succeeded state. Only applicable for check deposits.
 */
export interface TreasuryReceivedCreditSucceededEvent extends EventBase {
  type: 'treasury.received_credit.succeeded';
  data: TreasuryReceivedCreditSucceededEvent.Data;
}

export namespace TreasuryReceivedCreditSucceededEvent {
  export interface Data extends Event.Data {
    object: Treasury.ReceivedCredit;

    previous_attributes?: Partial<Treasury.ReceivedCredit>;
  }
}

/**
 * Occurs whenever a received_debit is created as a result of funds being pulled by another account.
 */
export interface TreasuryReceivedDebitCreatedEvent extends EventBase {
  type: 'treasury.received_debit.created';
  data: TreasuryReceivedDebitCreatedEvent.Data;
}

export namespace TreasuryReceivedDebitCreatedEvent {
  export interface Data extends Event.Data {
    object: Treasury.ReceivedDebit;

    previous_attributes?: Partial<Treasury.ReceivedDebit>;
  }
}
