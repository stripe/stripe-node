import {Stripe} from './stripe.core.js';
import * as Events from './resources/V2/Core/Events.js';
import {WebhookHeader, WebhookPayload} from './Webhooks.js';
import {isBlankWebhookSecret} from './utils.js';

export interface UnhandledNotificationDetails {
  isKnownEventType: boolean;
}

export type FallbackCallback = (
  event: Events.UnknownEventNotification,
  client: Stripe,
  details: UnhandledNotificationDetails
) => Promise<void>;

export type PreHandleCallback = (
  event: Stripe.V2.Core.EventNotification,
  client: Stripe
) => Promise<boolean>;

// this is an internal-only type; we write a user-facing one separately
type HandlerCallback = (event: any, client: any) => Promise<void>;

// Distribute over T so an unknown member of a union gets the fallback.
type NotificationForType<T extends string> = T extends string
  ? [Extract<Stripe.V2.Core.EventNotification, {type: T}>] extends [never]
    ? Stripe.V2.Core.EventNotification
    : Extract<Stripe.V2.Core.EventNotification, {type: T}>
  : never;

// most languages can check if we have an UnknownEventNotification at runtime
// but JS only has interfaces so we fall back to a string match to determine known events
const KNOWN_EVENT_TYPES = new Set([
  // event-types: The beginning of the section generated from our OpenAPI spec
  'v1.account.application.authorized',
  'v1.account.application.deauthorized',
  'v1.account.business_type_changed',
  'v1.account.details_submitted',
  'v1.account.external_account.created',
  'v1.account.external_account.default_for_currency_changed',
  'v1.account.external_account.deleted',
  'v1.account.external_account.errored',
  'v1.account.external_account.payout_method_added',
  'v1.account.external_account.payout_method_removed',
  'v1.account.external_account.tokenized_account_number_deactivated',
  'v1.account.external_account.updated',
  'v1.account.external_account.verification_failed',
  'v1.account.requirements_changed',
  'v1.account.tos_acceptance_changed',
  'v1.account.updated',
  'v1.account_signals[delinquency].created',
  'v1.application_fee.created',
  'v1.application_fee.refund.updated',
  'v1.application_fee.refunded',
  'v1.balance.available',
  'v1.balance_settings.updated',
  'v1.billing.alert.triggered',
  'v1.billing.credit_balance_transaction.created',
  'v1.billing.credit_grant.created',
  'v1.billing.credit_grant.expires_at_changed',
  'v1.billing.credit_grant.updated',
  'v1.billing.credit_grant.voided',
  'v1.billing.meter.created',
  'v1.billing.meter.deactivated',
  'v1.billing.meter.error_report_triggered',
  'v1.billing.meter.no_meter_found',
  'v1.billing.meter.reactivated',
  'v1.billing.meter.updated',
  'v1.billing_portal.configuration.created',
  'v1.billing_portal.configuration.deactivated',
  'v1.billing_portal.configuration.features_changed',
  'v1.billing_portal.configuration.reactivated',
  'v1.billing_portal.configuration.updated',
  'v1.billing_portal.session.created',
  'v1.capability.active',
  'v1.capability.inactive',
  'v1.capability.requirements_changed',
  'v1.capability.unrequested',
  'v1.capability.updated',
  'v1.cash_balance.funds_available',
  'v1.charge.balance_transaction_created',
  'v1.charge.captured',
  'v1.charge.dispute.appeal_needs_response',
  'v1.charge.dispute.appeal_under_review',
  'v1.charge.dispute.closed',
  'v1.charge.dispute.created',
  'v1.charge.dispute.enhanced_eligibility_changed',
  'v1.charge.dispute.evidence_due_by_changed',
  'v1.charge.dispute.funds_reinstated',
  'v1.charge.dispute.funds_withdrawn',
  'v1.charge.dispute.lost',
  'v1.charge.dispute.needs_response',
  'v1.charge.dispute.prevented',
  'v1.charge.dispute.smart_disputes_available',
  'v1.charge.dispute.smart_disputes_requires_evidence',
  'v1.charge.dispute.smart_disputes_unavailable',
  'v1.charge.dispute.under_review',
  'v1.charge.dispute.updated',
  'v1.charge.dispute.warning_closed',
  'v1.charge.dispute.warning_needs_response',
  'v1.charge.dispute.warning_under_review',
  'v1.charge.dispute.won',
  'v1.charge.disputed',
  'v1.charge.expired',
  'v1.charge.failed',
  'v1.charge.fraud_details_updated',
  'v1.charge.pending',
  'v1.charge.reauthorization_failed',
  'v1.charge.reauthorization_succeeded',
  'v1.charge.refund.updated',
  'v1.charge.refunded',
  'v1.charge.succeeded',
  'v1.charge.updated',
  'v1.checkout.session.async_payment_failed',
  'v1.checkout.session.async_payment_succeeded',
  'v1.checkout.session.completed',
  'v1.checkout.session.created',
  'v1.checkout.session.expired',
  'v1.climate.order.canceled',
  'v1.climate.order.created',
  'v1.climate.order.delayed',
  'v1.climate.order.delivered',
  'v1.climate.order.product_substituted',
  'v1.climate.product.created',
  'v1.climate.product.pricing_updated',
  'v1.coupon.created',
  'v1.coupon.deleted',
  'v1.coupon.updated',
  'v1.credit_note.created',
  'v1.credit_note.updated',
  'v1.credit_note.voided',
  'v1.customer.address_changed',
  'v1.customer.created',
  'v1.customer.default_source_changed',
  'v1.customer.deleted',
  'v1.customer.delinquent',
  'v1.customer.discount.source_changed',
  'v1.customer.invoice_settings_changed',
  'v1.customer.no_longer_delinquent',
  'v1.customer.no_longer_tax_exempt',
  'v1.customer.source.errored',
  'v1.customer.source.expiration_changed',
  'v1.customer.source.tokenized_account_number_deactivated',
  'v1.customer.source.validated',
  'v1.customer.source.verification_failed',
  'v1.customer.source.verified',
  'v1.customer.subscription.active',
  'v1.customer.subscription.cancel_at_changed',
  'v1.customer.subscription.created',
  'v1.customer.subscription.default_payment_method_changed',
  'v1.customer.subscription.deleted',
  'v1.customer.subscription.incomplete',
  'v1.customer.subscription.incomplete_expired',
  'v1.customer.subscription.item_added',
  'v1.customer.subscription.item_price_changed',
  'v1.customer.subscription.item_quantity_changed',
  'v1.customer.subscription.item_removed',
  'v1.customer.subscription.item_tax_rates_changed',
  'v1.customer.subscription.past_due',
  'v1.customer.subscription.paused',
  'v1.customer.subscription.pending_update_applied',
  'v1.customer.subscription.pending_update_expired',
  'v1.customer.subscription.resumed',
  'v1.customer.subscription.trial_end_changed',
  'v1.customer.subscription.trial_will_end',
  'v1.customer.subscription.trialing',
  'v1.customer.subscription.unpaid',
  'v1.customer.subscription.updated',
  'v1.customer.tax_exempt',
  'v1.customer.tax_exempt_reverse',
  'v1.customer.tax_id.created',
  'v1.customer.tax_id.deleted',
  'v1.customer.tax_id.unavailable',
  'v1.customer.tax_id.unverified',
  'v1.customer.tax_id.updated',
  'v1.customer.tax_id.verified',
  'v1.customer.updated',
  'v1.customer_cash_balance_transaction.created',
  'v1.entitlements.active_entitlement_summary.entitlement_added',
  'v1.entitlements.active_entitlement_summary.entitlement_removed',
  'v1.entitlements.active_entitlement_summary.updated',
  'v1.file.created',
  'v1.financial_connections.account.account_numbers_updated',
  'v1.financial_connections.account.balance_refresh_failed',
  'v1.financial_connections.account.balance_refresh_succeeded',
  'v1.financial_connections.account.created',
  'v1.financial_connections.account.deactivated',
  'v1.financial_connections.account.disconnected',
  'v1.financial_connections.account.expected_deactivation_date_updated',
  'v1.financial_connections.account.inferred_balances_refresh_failed',
  'v1.financial_connections.account.inferred_balances_refresh_succeeded',
  'v1.financial_connections.account.ownership_refresh_failed',
  'v1.financial_connections.account.ownership_refresh_succeeded',
  'v1.financial_connections.account.reactivated',
  'v1.financial_connections.account.refreshed_balance',
  'v1.financial_connections.account.refreshed_ownership',
  'v1.financial_connections.account.refreshed_transactions',
  'v1.financial_connections.account.risk_intelligence_refresh_failed',
  'v1.financial_connections.account.risk_intelligence_refresh_succeeded',
  'v1.financial_connections.account.supported_payment_method_types_updated',
  'v1.financial_connections.account.transactions_refresh_failed',
  'v1.financial_connections.account.transactions_refresh_succeeded',
  'v1.financial_connections.account.upcoming_account_number_expiry',
  'v1.financial_connections.account.upcoming_deactivation',
  'v1.identity.verification_session.canceled',
  'v1.identity.verification_session.created',
  'v1.identity.verification_session.processing',
  'v1.identity.verification_session.redacted',
  'v1.identity.verification_session.requires_input',
  'v1.identity.verification_session.verified',
  'v1.invoice.created',
  'v1.invoice.deleted',
  'v1.invoice.discount_added',
  'v1.invoice.discount_removed',
  'v1.invoice.finalization_failed',
  'v1.invoice.finalized',
  'v1.invoice.line_item_added',
  'v1.invoice.line_item_pricing_changed',
  'v1.invoice.line_item_quantity_changed',
  'v1.invoice.line_item_removed',
  'v1.invoice.marked_uncollectible',
  'v1.invoice.overdue',
  'v1.invoice.overpaid',
  'v1.invoice.paid',
  'v1.invoice.payment_action_required',
  'v1.invoice.payment_attempt_required',
  'v1.invoice.payment_failed',
  'v1.invoice.payment_succeeded',
  'v1.invoice.sent',
  'v1.invoice.upcoming',
  'v1.invoice.updated',
  'v1.invoice.voided',
  'v1.invoice.will_be_due',
  'v1.invoice_payment.canceled',
  'v1.invoice_payment.open',
  'v1.invoice_payment.paid',
  'v1.invoiceitem.amount_changed',
  'v1.invoiceitem.created',
  'v1.invoiceitem.deleted',
  'v1.invoiceitem.discount_added',
  'v1.invoiceitem.discount_removed',
  'v1.issuing_authorization.closed',
  'v1.issuing_authorization.created',
  'v1.issuing_authorization.expired',
  'v1.issuing_authorization.request',
  'v1.issuing_authorization.reversed',
  'v1.issuing_authorization.updated',
  'v1.issuing_card.activated',
  'v1.issuing_card.canceled',
  'v1.issuing_card.card_delivered',
  'v1.issuing_card.card_delivery_failed',
  'v1.issuing_card.card_returned',
  'v1.issuing_card.card_shipped',
  'v1.issuing_card.created',
  'v1.issuing_card.deactivated',
  'v1.issuing_card.offline_pin_active',
  'v1.issuing_card.offline_pin_blocked',
  'v1.issuing_card.offline_pin_updating',
  'v1.issuing_card.online_pin_active',
  'v1.issuing_card.online_pin_blocked',
  'v1.issuing_card.replaced',
  'v1.issuing_card.updated',
  'v1.issuing_cardholder.activated',
  'v1.issuing_cardholder.billing_address_changed',
  'v1.issuing_cardholder.blocked',
  'v1.issuing_cardholder.created',
  'v1.issuing_cardholder.deactivated',
  'v1.issuing_cardholder.requirements_changed',
  'v1.issuing_cardholder.spending_controls_changed',
  'v1.issuing_cardholder.updated',
  'v1.issuing_dispute.closed',
  'v1.issuing_dispute.created',
  'v1.issuing_dispute.expired',
  'v1.issuing_dispute.funds_reinstated',
  'v1.issuing_dispute.funds_rescinded',
  'v1.issuing_dispute.lost',
  'v1.issuing_dispute.submitted',
  'v1.issuing_dispute.updated',
  'v1.issuing_dispute.won',
  'v1.issuing_personalization_design.activated',
  'v1.issuing_personalization_design.created',
  'v1.issuing_personalization_design.deactivated',
  'v1.issuing_personalization_design.rejected',
  'v1.issuing_personalization_design.updated',
  'v1.issuing_token.activated',
  'v1.issuing_token.created',
  'v1.issuing_token.deleted',
  'v1.issuing_token.migrated',
  'v1.issuing_token.suspended',
  'v1.issuing_token.updated',
  'v1.issuing_transaction.created',
  'v1.issuing_transaction.dispute_linked',
  'v1.issuing_transaction.purchase_details_receipt_updated',
  'v1.issuing_transaction.updated',
  'v1.mandate.active',
  'v1.mandate.inactive',
  'v1.mandate.pending',
  'v1.mandate.updated',
  'v1.payment_attempt_record_entry.anomalous_guaranteed',
  'v1.payment_attempt_record_entry.authenticated',
  'v1.payment_attempt_record_entry.authorized',
  'v1.payment_attempt_record_entry.canceled',
  'v1.payment_attempt_record_entry.capture_initiated',
  'v1.payment_attempt_record_entry.capture_settled',
  'v1.payment_attempt_record_entry.failed',
  'v1.payment_attempt_record_entry.guaranteed',
  'v1.payment_attempt_record_entry.initiated',
  'v1.payment_attempt_record_entry.refund_failed',
  'v1.payment_attempt_record_entry.refund_initiated',
  'v1.payment_attempt_record_entry.refunded',
  'v1.payment_intent.amount_capturable_updated',
  'v1.payment_intent.canceled',
  'v1.payment_intent.created',
  'v1.payment_intent.partially_funded',
  'v1.payment_intent.payment_failed',
  'v1.payment_intent.processing',
  'v1.payment_intent.requires_action',
  'v1.payment_intent.requires_capture',
  'v1.payment_intent.requires_reauthorization',
  'v1.payment_intent.succeeded',
  'v1.payment_link.activated',
  'v1.payment_link.created',
  'v1.payment_link.deactivated',
  'v1.payment_link.updated',
  'v1.payment_method.allow_redisplay_changed',
  'v1.payment_method.attached',
  'v1.payment_method.automatically_updated',
  'v1.payment_method.created',
  'v1.payment_method.detached',
  'v1.payment_method.updated',
  'v1.payout.canceled',
  'v1.payout.created',
  'v1.payout.failed',
  'v1.payout.in_transit',
  'v1.payout.paid',
  'v1.payout.reconciliation_completed',
  'v1.payout.updated',
  'v1.person.address_changed',
  'v1.person.created',
  'v1.person.deleted',
  'v1.person.id_number_changed',
  'v1.person.relationship_changed',
  'v1.person.requirements_changed',
  'v1.person.updated',
  'v1.plan.created',
  'v1.plan.deleted',
  'v1.plan.updated',
  'v1.price.activated',
  'v1.price.created',
  'v1.price.deactivated',
  'v1.price.deleted',
  'v1.price.lookup_key_changed',
  'v1.price.tax_behavior_changed',
  'v1.price.updated',
  'v1.product.activated',
  'v1.product.created',
  'v1.product.deactivated',
  'v1.product.default_price_changed',
  'v1.product.deleted',
  'v1.product.tax_code_changed',
  'v1.product.updated',
  'v1.promotion_code.created',
  'v1.promotion_code.fully_redeemed',
  'v1.promotion_code.updated',
  'v1.quote.accepted',
  'v1.quote.canceled',
  'v1.quote.created',
  'v1.quote.finalized',
  'v1.radar.early_fraud_warning.actionable_changed',
  'v1.radar.early_fraud_warning.created',
  'v1.radar.early_fraud_warning.updated',
  'v1.refund.canceled',
  'v1.refund.created',
  'v1.refund.failed',
  'v1.refund.pending',
  'v1.refund.requires_action',
  'v1.refund.succeeded',
  'v1.refund.updated',
  'v1.reporting.report_type.data_available',
  'v1.reserve.hold.release_schedule_changed',
  'v1.reserve.plan.percent_changed',
  'v1.review.approved',
  'v1.review.closed',
  'v1.review.opened',
  'v1.setup_intent.canceled',
  'v1.setup_intent.created',
  'v1.setup_intent.processing',
  'v1.setup_intent.requires_action',
  'v1.setup_intent.requires_confirmation',
  'v1.setup_intent.requires_payment_method',
  'v1.setup_intent.setup_failed',
  'v1.setup_intent.succeeded',
  'v1.sigma.scheduled_query_run.created',
  'v1.source.canceled',
  'v1.source.chargeable',
  'v1.source.consumed',
  'v1.source.failed',
  'v1.source.mandate_notification.pending',
  'v1.source.mandate_notification.submitted',
  'v1.source.mandate_revoked',
  'v1.source.pending',
  'v1.source.refund_attributes_required',
  'v1.source.transaction.failed',
  'v1.source.transaction.pending',
  'v1.source.transaction.succeeded',
  'v1.subscription_schedule.aborted',
  'v1.subscription_schedule.canceled',
  'v1.subscription_schedule.completed',
  'v1.subscription_schedule.created',
  'v1.subscription_schedule.expiring',
  'v1.subscription_schedule.phase_added',
  'v1.subscription_schedule.phase_default_tax_rates_changed',
  'v1.subscription_schedule.phase_end_date_changed',
  'v1.subscription_schedule.phase_removed',
  'v1.subscription_schedule.phase_started',
  'v1.subscription_schedule.phase_trial_end_changed',
  'v1.subscription_schedule.released',
  'v1.subscription_schedule.updated',
  'v1.tax.settings.active',
  'v1.tax.settings.pending',
  'v1.tax.settings.updated',
  'v1.tax_rate.activated',
  'v1.tax_rate.created',
  'v1.tax_rate.deactivated',
  'v1.tax_rate.updated',
  'v1.terminal.reader.action_failed',
  'v1.terminal.reader.action_succeeded',
  'v1.terminal.reader.action_updated',
  'v1.test_helpers.test_clock.advancing',
  'v1.test_helpers.test_clock.created',
  'v1.test_helpers.test_clock.deleted',
  'v1.test_helpers.test_clock.internal_failure',
  'v1.test_helpers.test_clock.ready',
  'v1.topup.canceled',
  'v1.topup.created',
  'v1.topup.failed',
  'v1.topup.reversed',
  'v1.topup.succeeded',
  'v1.transfer.created',
  'v1.transfer.reversed',
  'v1.transfer.updated',
  'v1.treasury.received_debit.failed',
  'v1.treasury.received_debit.succeeded',
  'v2.billing.contract.activated',
  'v2.billing.contract.canceled',
  'v2.billing.contract.collection_blocked',
  'v2.billing.contract.collection_current',
  'v2.billing.contract.collection_past_due',
  'v2.billing.contract.collection_unpaid',
  'v2.billing.contract.created',
  'v2.billing.contract.ended',
  'v2.billing.contract.updated',
  'v2.billing.contract_term.created',
  'v2.billing.contract_term.deleted',
  'v2.billing.contract_term.pricing_override_ended',
  'v2.billing.contract_term.pricing_override_started',
  'v2.billing.contract_term.recurring_price_ended',
  'v2.billing.contract_term.recurring_price_started',
  'v2.billing.contract_term.scheduled_fee_service_period_ended',
  'v2.billing.contract_term.scheduled_fee_service_period_started',
  'v2.billing.contract_term.updated',
  'v2.billing.license_fee.created',
  'v2.billing.license_fee.updated',
  'v2.billing.license_fee_version.created',
  'v2.billing.licensed_item.created',
  'v2.billing.licensed_item.updated',
  'v2.billing.metered_item.created',
  'v2.billing.metered_item.updated',
  'v2.billing.pricing_plan.created',
  'v2.billing.pricing_plan.updated',
  'v2.billing.pricing_plan_component.created',
  'v2.billing.pricing_plan_component.updated',
  'v2.billing.pricing_plan_subscription.collection_awaiting_customer_action',
  'v2.billing.pricing_plan_subscription.collection_current',
  'v2.billing.pricing_plan_subscription.collection_past_due',
  'v2.billing.pricing_plan_subscription.collection_paused',
  'v2.billing.pricing_plan_subscription.collection_unpaid',
  'v2.billing.pricing_plan_subscription.servicing_activated',
  'v2.billing.pricing_plan_subscription.servicing_canceled',
  'v2.billing.pricing_plan_subscription.servicing_paused',
  'v2.billing.pricing_plan_version.created',
  'v2.billing.rate_card.created',
  'v2.billing.rate_card.updated',
  'v2.billing.rate_card_custom_pricing_unit_overage_rate.created',
  'v2.billing.rate_card_rate.created',
  'v2.billing.rate_card_subscription.activated',
  'v2.billing.rate_card_subscription.canceled',
  'v2.billing.rate_card_subscription.collection_awaiting_customer_action',
  'v2.billing.rate_card_subscription.collection_current',
  'v2.billing.rate_card_subscription.collection_past_due',
  'v2.billing.rate_card_subscription.collection_paused',
  'v2.billing.rate_card_subscription.collection_unpaid',
  'v2.billing.rate_card_subscription.servicing_activated',
  'v2.billing.rate_card_subscription.servicing_canceled',
  'v2.billing.rate_card_subscription.servicing_paused',
  'v2.billing.rate_card_version.created',
  'v2.commerce.product_catalog.imports.failed',
  'v2.commerce.product_catalog.imports.processing',
  'v2.commerce.product_catalog.imports.succeeded',
  'v2.commerce.product_catalog.imports.succeeded_with_errors',
  'v2.core.account.closed',
  'v2.core.account.connected',
  'v2.core.account.created',
  'v2.core.account.disconnected',
  'v2.core.account.updated',
  'v2.core.account[configuration.card_creator].capability_status_updated',
  'v2.core.account[configuration.card_creator].updated',
  'v2.core.account[configuration.customer].capability_status_updated',
  'v2.core.account[configuration.customer].updated',
  'v2.core.account[configuration.merchant].capability_status_updated',
  'v2.core.account[configuration.merchant].updated',
  'v2.core.account[configuration.money_manager].capability_status_updated',
  'v2.core.account[configuration.money_manager].updated',
  'v2.core.account[configuration.recipient].capability_status_updated',
  'v2.core.account[configuration.recipient].updated',
  'v2.core.account[defaults].updated',
  'v2.core.account[future_requirements].updated',
  'v2.core.account[identity].updated',
  'v2.core.account[requirements].updated',
  'v2.core.account_link.returned',
  'v2.core.account_merge.created',
  'v2.core.account_merge.failed',
  'v2.core.account_merge.pending',
  'v2.core.account_merge.reverted',
  'v2.core.account_merge.succeeded',
  'v2.core.account_merge.updated',
  'v2.core.account_person.created',
  'v2.core.account_person.deleted',
  'v2.core.account_person.updated',
  'v2.core.account_signals.fraudulent_website_ready',
  'v2.core.approval_request.approved',
  'v2.core.approval_request.canceled',
  'v2.core.approval_request.created',
  'v2.core.approval_request.expired',
  'v2.core.approval_request.failed',
  'v2.core.approval_request.rejected',
  'v2.core.approval_request.succeeded',
  'v2.core.batch_job.batch_failed',
  'v2.core.batch_job.canceled',
  'v2.core.batch_job.completed',
  'v2.core.batch_job.created',
  'v2.core.batch_job.ready_for_upload',
  'v2.core.batch_job.timeout',
  'v2.core.batch_job.updated',
  'v2.core.batch_job.upload_timeout',
  'v2.core.batch_job.validating',
  'v2.core.batch_job.validation_failed',
  'v2.core.claimable_sandbox.claimed',
  'v2.core.claimable_sandbox.created',
  'v2.core.claimable_sandbox.expired',
  'v2.core.claimable_sandbox.expiring',
  'v2.core.claimable_sandbox.updated',
  'v2.core.event_destination.ping',
  'v2.core.health.api_error.firing',
  'v2.core.health.api_error.resolved',
  'v2.core.health.api_latency.firing',
  'v2.core.health.api_latency.resolved',
  'v2.core.health.authorization_rate_drop.firing',
  'v2.core.health.authorization_rate_drop.resolved',
  'v2.core.health.custom_payment_method_adapter_degraded.firing',
  'v2.core.health.custom_payment_method_adapter_degraded.resolved',
  'v2.core.health.elements_error.firing',
  'v2.core.health.elements_error.resolved',
  'v2.core.health.event_generation_failure.resolved',
  'v2.core.health.fraud_rate.increased',
  'v2.core.health.invoice_count_dropped.firing',
  'v2.core.health.invoice_count_dropped.resolved',
  'v2.core.health.issuing_authorization_request_errors.firing',
  'v2.core.health.issuing_authorization_request_errors.resolved',
  'v2.core.health.issuing_authorization_request_timeout.firing',
  'v2.core.health.issuing_authorization_request_timeout.resolved',
  'v2.core.health.meter_event_summaries_delayed.firing',
  'v2.core.health.meter_event_summaries_delayed.resolved',
  'v2.core.health.metronome_notification_latency.firing',
  'v2.core.health.metronome_notification_latency.resolved',
  'v2.core.health.payment_method_error.firing',
  'v2.core.health.payment_method_error.resolved',
  'v2.core.health.payment_method_maintenance_window.rescheduled',
  'v2.core.health.payment_method_maintenance_window.scheduled',
  'v2.core.health.sepa_debit_delayed.firing',
  'v2.core.health.sepa_debit_delayed.resolved',
  'v2.core.health.traffic_volume_drop.firing',
  'v2.core.health.traffic_volume_drop.resolved',
  'v2.core.health.webhook_latency.firing',
  'v2.core.health.webhook_latency.resolved',
  'v2.core.vault.network_token.activated',
  'v2.core.vault.network_token.authorization_requirements_changed',
  'v2.core.vault.network_token.deactivated',
  'v2.core.vault.network_token.details_updated',
  'v2.core.vault.network_token.suspended',
  'v2.core.vault.network_token.underlying_card_updated',
  'v2.core.vault.outbound_route.created',
  'v2.core.vault.outbound_route.deleted',
  'v2.core.vault.outbound_route.updated',
  'v2.data.query_run.created',
  'v2.data.query_run.failed',
  'v2.data.query_run.succeeded',
  'v2.data.query_run.updated',
  'v2.data.report_run.created',
  'v2.data.report_run.failed',
  'v2.data.report_run.succeeded',
  'v2.data.report_run.updated',
  'v2.data.reporting.query_run.created',
  'v2.data.reporting.query_run.failed',
  'v2.data.reporting.query_run.succeeded',
  'v2.data.reporting.query_run.updated',
  'v2.extend.extension_run.failed',
  'v2.extend.object_definition.created',
  'v2.extend.object_definition_version.created',
  'v2.extend.workflow_run.failed',
  'v2.extend.workflow_run.started',
  'v2.extend.workflow_run.succeeded',
  'v2.iam.api_key.created',
  'v2.iam.api_key.default_secret_revealed',
  'v2.iam.api_key.expired',
  'v2.iam.api_key.permissions_updated',
  'v2.iam.api_key.rotated',
  'v2.iam.api_key.updated',
  'v2.iam.stripe_access_grant.approved',
  'v2.iam.stripe_access_grant.canceled',
  'v2.iam.stripe_access_grant.denied',
  'v2.iam.stripe_access_grant.removed',
  'v2.iam.stripe_access_grant.requested',
  'v2.iam.stripe_access_grant.updated',
  'v2.money_management.adjustment.created',
  'v2.money_management.debit_dispute.failed',
  'v2.money_management.debit_dispute.submitted',
  'v2.money_management.debit_dispute.succeeded',
  'v2.money_management.dispute.created',
  'v2.money_management.dispute.lost',
  'v2.money_management.dispute.updated',
  'v2.money_management.dispute.won',
  'v2.money_management.dispute_adjustment.created',
  'v2.money_management.earned_credit.succeeded',
  'v2.money_management.financial_account.created',
  'v2.money_management.financial_account.updated',
  'v2.money_management.financial_account.wallet_export.completed',
  'v2.money_management.financial_account.wallet_export.pending',
  'v2.money_management.financial_account.wallet_export.ready',
  'v2.money_management.financial_account_statement.created',
  'v2.money_management.financial_account_statement.restated',
  'v2.money_management.financial_address.activated',
  'v2.money_management.financial_address.failed',
  'v2.money_management.funding_intent.canceled',
  'v2.money_management.funding_intent.created',
  'v2.money_management.funding_intent.processing',
  'v2.money_management.funding_intent.requires_action',
  'v2.money_management.funding_intent.requires_confirmation',
  'v2.money_management.funding_intent.succeeded',
  'v2.money_management.funding_intent.updated',
  'v2.money_management.funding_intent.validating',
  'v2.money_management.inbound_funding.available',
  'v2.money_management.inbound_funding.check_failed',
  'v2.money_management.inbound_funding.check_processing',
  'v2.money_management.inbound_funding.check_queued',
  'v2.money_management.inbound_funding.check_returned',
  'v2.money_management.inbound_funding.check_succeeded',
  'v2.money_management.inbound_funding.created',
  'v2.money_management.inbound_funding.updated',
  'v2.money_management.inbound_transfer.available',
  'v2.money_management.inbound_transfer.bank_debit_failed',
  'v2.money_management.inbound_transfer.bank_debit_processing',
  'v2.money_management.inbound_transfer.bank_debit_queued',
  'v2.money_management.inbound_transfer.bank_debit_returned',
  'v2.money_management.inbound_transfer.bank_debit_succeeded',
  'v2.money_management.inbound_transfer_mandate.activated',
  'v2.money_management.inbound_transfer_mandate.created',
  'v2.money_management.inbound_transfer_mandate.expired',
  'v2.money_management.inbound_transfer_mandate.refused',
  'v2.money_management.inbound_transfer_mandate.revoked',
  'v2.money_management.outbound_payment.canceled',
  'v2.money_management.outbound_payment.created',
  'v2.money_management.outbound_payment.failed',
  'v2.money_management.outbound_payment.posted',
  'v2.money_management.outbound_payment.returned',
  'v2.money_management.outbound_payment.under_review',
  'v2.money_management.outbound_payment.updated',
  'v2.money_management.outbound_transfer.canceled',
  'v2.money_management.outbound_transfer.created',
  'v2.money_management.outbound_transfer.failed',
  'v2.money_management.outbound_transfer.posted',
  'v2.money_management.outbound_transfer.returned',
  'v2.money_management.outbound_transfer.under_review',
  'v2.money_management.outbound_transfer.updated',
  'v2.money_management.payout_intent.canceled',
  'v2.money_management.payout_intent.created',
  'v2.money_management.payout_intent.pending',
  'v2.money_management.payout_intent.posted',
  'v2.money_management.payout_intent.processing',
  'v2.money_management.payout_intent.requires_action',
  'v2.money_management.payout_intent.updated',
  'v2.money_management.payout_method.created',
  'v2.money_management.payout_method.updated',
  'v2.money_management.received_credit.available',
  'v2.money_management.received_credit.failed',
  'v2.money_management.received_credit.returned',
  'v2.money_management.received_credit.succeeded',
  'v2.money_management.received_debit.canceled',
  'v2.money_management.received_debit.created',
  'v2.money_management.received_debit.failed',
  'v2.money_management.received_debit.pending',
  'v2.money_management.received_debit.scheduled',
  'v2.money_management.received_debit.succeeded',
  'v2.money_management.received_debit.updated',
  'v2.money_management.received_debit_mandate.canceled',
  'v2.money_management.received_debit_mandate.created',
  'v2.money_management.received_debit_mandate.expired',
  'v2.money_management.received_debit_mandate.pending_cancellation',
  'v2.money_management.received_debit_mandate.updated',
  'v2.money_management.recipient_verification.created',
  'v2.money_management.recipient_verification.updated',
  'v2.money_management.reward_program.reward_earned',
  'v2.money_management.reward_program.reward_reversed',
  'v2.money_management.spending_mandate.canceled',
  'v2.money_management.spending_mandate.created',
  'v2.money_management.spending_mandate.expired',
  'v2.money_management.spending_mandate.pending_cancellation',
  'v2.money_management.spending_mandate.updated',
  'v2.money_management.transaction.created',
  'v2.money_management.transaction.updated',
  'v2.orchestrated_commerce.agreement.confirmed',
  'v2.orchestrated_commerce.agreement.created',
  'v2.orchestrated_commerce.agreement.partially_confirmed',
  'v2.orchestrated_commerce.agreement.terminated',
  'v2.payments.off_session_payment.attempt_failed',
  'v2.payments.off_session_payment.attempt_started',
  'v2.payments.off_session_payment.canceled',
  'v2.payments.off_session_payment.created',
  'v2.payments.off_session_payment.failed',
  'v2.payments.off_session_payment.paused',
  'v2.payments.off_session_payment.resumed',
  'v2.payments.off_session_payment.succeeded',
  'v2.payments.settlement_allocation_intent.canceled',
  'v2.payments.settlement_allocation_intent.created',
  'v2.payments.settlement_allocation_intent.errored',
  'v2.payments.settlement_allocation_intent.funds_not_received',
  'v2.payments.settlement_allocation_intent.matched',
  'v2.payments.settlement_allocation_intent.not_found',
  'v2.payments.settlement_allocation_intent.settled',
  'v2.payments.settlement_allocation_intent.submitted',
  'v2.payments.settlement_allocation_intent_split.canceled',
  'v2.payments.settlement_allocation_intent_split.created',
  'v2.payments.settlement_allocation_intent_split.settled',
  'v2.reporting.report_run.created',
  'v2.reporting.report_run.failed',
  'v2.reporting.report_run.succeeded',
  'v2.reporting.report_run.updated',
  'v2.risk.evaluation_outcome.delinquency_ready',
  'v2.signals.account_evaluation.complete',
  'v2.signals.account_signal.customer_risk_ready',
  'v2.signals.account_signal.fraudulent_merchant_ready',
  'v2.signals.account_signal.fraudulent_website_ready',
  'v2.signals.account_signal.merchant_delinquency_ready',
  'v2.signals.account_signal.payment_delinquency_exposure_ready',
  'v2.signals.payment_retry_evaluation.canceled',
  'v2.signals.payment_retry_evaluation.completed',
  'v2.signals.payment_retry_evaluation.created',
  'v2.signals.payment_retry_evaluation.expired',
  'v2.signals.payment_retry_evaluation.updated',
  'v2.signals.payment_retry_evaluations.retry_recommended',
  // event-types: The end of the section generated from our OpenAPI spec
]);

/**
 * Shared registration and dispatch machinery for the two handlers below.
 *
 * Deliberately does not declare `handle`, and is not exported. TypeScript won't
 * let a subclass add a required parameter to an inherited method, so a verifying
 * handler cannot extend a non-verifying one (or vice versa) without either
 * loosening a signature or suppressing the error. Making them siblings lets each
 * declare its own exact `handle` while sharing everything else.
 */
class BaseEventNotificationHandler {
  private registeredHandlers: Record<string, HandlerCallback> = {};
  private preHandleCallback: PreHandleCallback | null = null;
  protected hasHandledEvent = false;

  // the body is empty but the parameter properties are not, so the lint is ignorable
  // eslint-disable-next-line no-useless-constructor
  constructor(
    protected client: Stripe,
    private fallbackCallback: FallbackCallback
  ) {}

  // these types are duplicated in the manual types
  public on<T extends string>(
    type: T,
    callback: (event: NotificationForType<T>, client: Stripe) => Promise<void>
  ): this;
  public on(type: string, callback: HandlerCallback): this {
    this.assertCanRegister();
    // the matched types are validated by the type system
    if (this.registeredHandlers[type]) {
      throw new Error(
        `Callback for event type "${type}" is already registered.`
      );
    }

    this.registeredHandlers[type] = callback;
    return this;
  }

  /**
   * Callbacks are expected to be registered once on startup, so registering
   * anything after handling has begun indicates a bug.
   */
  private assertCanRegister(): void {
    if (this.hasHandledEvent) {
      throw new Error(
        'Cannot register new callbacks after an event has been handled. This is indicative of a bug.'
      );
    }
  }

  /**
   * Registers a function that will be run before any event-specific callbacks. A useful place to store event-agnostic logic, such as logging or checking for [duplicate event deliveries](https://docs.stripe.com/webhooks#handle-duplicate-events).
   *
   * Returning `true` causes handling to continue as normal; returning `false` returns from `.handle()` immediately, so neither the registered callback nor the fallback callback are called.
   */
  public preHandle(callback: PreHandleCallback): this {
    this.assertCanRegister();
    if (this.preHandleCallback) {
      throw new Error('A preHandle callback is already registered');
    }

    this.preHandleCallback = callback;
    return this;
  }

  public registeredEventTypes(): string[] {
    const keys = Object.keys(this.registeredHandlers);
    keys.sort();
    return keys;
  }

  protected async dispatchEvent(
    event: Stripe.V2.Core.EventNotification
  ): Promise<void> {
    const eventClient = this.client.withStripeContext(event.context);

    if (
      this.preHandleCallback &&
      !(await this.preHandleCallback(event, eventClient))
    ) {
      return;
    }

    const handler = this.registeredHandlers[event.type];
    if (handler) {
      return await handler(event, eventClient);
    } else {
      return await this.fallbackCallback(
        event as Events.UnknownEventNotification,
        eventClient,
        {
          isKnownEventType: KNOWN_EVENT_TYPES.has(event.type),
        }
      );
    }
  }
}

// Keep signing secrets off instances so inspecting a handler cannot read them.
const webhookSecrets = new WeakMap<StripeEventNotificationHandler, string>();

export class StripeEventNotificationHandler extends BaseEventNotificationHandler {
  constructor(
    client: Stripe,
    webhookSecret: string,
    fallbackCallback: FallbackCallback
  ) {
    super(client, fallbackCallback);
    if (isBlankWebhookSecret(webhookSecret)) {
      throw new Error('webhookSecret must be a non-empty string');
    }
    webhookSecrets.set(this, webhookSecret);
  }

  static withoutVerification(
    client: Stripe,
    fallbackCallback: FallbackCallback
  ): StripeEventNotificationHandlerWithoutVerification {
    return new StripeEventNotificationHandlerWithoutVerification(
      client,
      fallbackCallback
    );
  }

  public async handle(
    rawBody: WebhookPayload,
    signature: WebhookHeader
  ): Promise<void> {
    // set before parsing, so that even a failed parse locks out registration.
    // we're not worried about thread safety here because we expect callbacks will be registered synchronously on app startup
    this.hasHandledEvent = true;

    const webhookSecret = webhookSecrets.get(this);
    if (webhookSecret === undefined) {
      throw new TypeError('Webhook secret is missing for this handler');
    }

    return await this.dispatchEvent(
      await this.client.parseEventNotificationAsync(
        rawBody,
        signature,
        webhookSecret
      )
    );
  }
}

/**
 * A variant of StripeEventNotificationHandler that parses events without
 * verifying webhook signatures. Intended for pre-authenticated channels
 * like AWS EventBridge or Azure Event Grid.
 *
 * Prefer StripeEventNotificationHandler.withoutVerification() or
 * client.notificationHandlerWithoutVerification() to construct one.
 */
export class StripeEventNotificationHandlerWithoutVerification extends BaseEventNotificationHandler {
  public async handle(rawBody: WebhookPayload): Promise<void> {
    this.hasHandledEvent = true;

    return await this.dispatchEvent(
      this.client.parseEventNotificationWithoutVerification(rawBody)
    );
  }
}
