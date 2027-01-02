// File generated from our OpenAPI spec

import {StripeResource} from '../StripeResource.js';
import {
  Emptyable,
  MetadataParam,
  PaginationParams,
  Metadata,
} from '../shared.js';
import {RequestOptions, Response, ApiListPromise} from '../lib.js';

export class WebhookEndpointResource extends StripeResource {
  /**
   * You can also delete webhook endpoints via the [webhook endpoint management](https://dashboard.stripe.com/account/webhooks) page of the Stripe dashboard.
   */
  del(
    id: string,
    params?: WebhookEndpointDeleteParams,
    options?: RequestOptions
  ): Promise<Response<DeletedWebhookEndpoint>> {
    return this._makeRequest(
      'DELETE',
      `/v1/webhook_endpoints/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Retrieves the webhook endpoint with the given ID.
   */
  retrieve(
    id: string,
    params?: WebhookEndpointRetrieveParams,
    options?: RequestOptions
  ): Promise<Response<WebhookEndpoint>> {
    return this._makeRequest(
      'GET',
      `/v1/webhook_endpoints/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Updates the webhook endpoint. You may edit the url, the list of enabled_events, and the status of your endpoint.
   */
  update(
    id: string,
    params?: WebhookEndpointUpdateParams,
    options?: RequestOptions
  ): Promise<Response<WebhookEndpoint>> {
    return this._makeRequest(
      'POST',
      `/v1/webhook_endpoints/${encodeURIComponent(id)}`,
      params,
      options
    ) as any;
  }
  /**
   * Returns a list of your webhook endpoints.
   */
  list(
    params?: WebhookEndpointListParams,
    options?: RequestOptions
  ): ApiListPromise<WebhookEndpoint> {
    return this._makeRequest('GET', '/v1/webhook_endpoints', params, options, {
      methodType: 'list',
    }) as any;
  }
  /**
   * A webhook endpoint must have a url and a list of enabled_events. You may optionally specify the Boolean connect parameter. If set to true, then a Connect webhook endpoint that notifies the specified url about events from all connected accounts is created; otherwise an account webhook endpoint that notifies the specified url only about events from your account is created. You can also create webhook endpoints in the [webhooks settings](https://dashboard.stripe.com/account/webhooks) section of the Dashboard.
   */
  create(
    params: WebhookEndpointCreateParams,
    options?: RequestOptions
  ): Promise<Response<WebhookEndpoint>> {
    return this._makeRequest(
      'POST',
      '/v1/webhook_endpoints',
      params,
      options
    ) as any;
  }
}
export interface WebhookEndpoint {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'webhook_endpoint';

  /**
   * The API version that events are rendered as for this webhook endpoint. You can't change this value after you create the endpoint.
   */
  api_version: string | null;

  /**
   * The ID of the associated Connect application.
   */
  application: string | null;

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created: number;

  /**
   * Always true for a deleted object
   */
  deleted?: void;

  /**
   * An optional description of what the webhook is used for.
   */
  description: string | null;

  /**
   * The list of events to enable for this endpoint. `['*']` indicates that all events are enabled, except those that require explicit selection.
   */
  enabled_events: Array<string>;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format.
   */
  metadata: Metadata;

  /**
   * The endpoint's secret, used to generate [webhook signatures](https://docs.stripe.com/webhooks/signatures). Only returned at creation.
   */
  secret?: string;

  /**
   * The status of the webhook. It can be `enabled` or `disabled`.
   */
  status: string;

  /**
   * The URL of the webhook endpoint.
   */
  url: string;
}
export interface DeletedWebhookEndpoint {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'webhook_endpoint';

  /**
   * Always true for a deleted object
   */
  deleted: true;
}
export interface WebhookEndpointCreateParams {
  /**
   * The list of events to enable for this endpoint. You may specify `['*']` to enable all events, except those that require explicit selection.
   */
  enabled_events: Array<WebhookEndpointCreateParams.EnabledEvent>;

  /**
   * The URL of the webhook endpoint.
   */
  url: string;

  /**
   * Events sent to this endpoint will be generated with this Stripe Version instead of your account's default Stripe Version.
   */
  api_version?: WebhookEndpointCreateParams.ApiVersion;

  /**
   * Whether this endpoint should receive events from connected accounts (`true`), or from your account (`false`). Defaults to `false`.
   */
  connect?: boolean;

  /**
   * An optional description of what the webhook is used for.
   */
  description?: Emptyable<string>;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: Emptyable<MetadataParam>;
}
export namespace WebhookEndpointCreateParams {
  export type EnabledEvent =
    | '*'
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

  export type ApiVersion =
    | '2011-01-01'
    | '2011-06-21'
    | '2011-06-28'
    | '2011-08-01'
    | '2011-09-15'
    | '2011-11-17'
    | '2012-02-23'
    | '2012-03-25'
    | '2012-06-18'
    | '2012-06-28'
    | '2012-07-09'
    | '2012-09-24'
    | '2012-10-26'
    | '2012-11-07'
    | '2013-02-11'
    | '2013-02-13'
    | '2013-07-05'
    | '2013-08-12'
    | '2013-08-13'
    | '2013-10-29'
    | '2013-12-03'
    | '2014-01-31'
    | '2014-03-13'
    | '2014-03-28'
    | '2014-05-19'
    | '2014-06-13'
    | '2014-06-17'
    | '2014-07-22'
    | '2014-07-26'
    | '2014-08-04'
    | '2014-08-20'
    | '2014-09-08'
    | '2014-10-07'
    | '2014-11-05'
    | '2014-11-20'
    | '2014-12-08'
    | '2014-12-17'
    | '2014-12-22'
    | '2015-01-11'
    | '2015-01-26'
    | '2015-02-10'
    | '2015-02-16'
    | '2015-02-18'
    | '2015-03-24'
    | '2015-04-07'
    | '2015-06-15'
    | '2015-07-07'
    | '2015-07-13'
    | '2015-07-28'
    | '2015-08-07'
    | '2015-08-19'
    | '2015-09-03'
    | '2015-09-08'
    | '2015-09-23'
    | '2015-10-01'
    | '2015-10-12'
    | '2015-10-16'
    | '2016-02-03'
    | '2016-02-19'
    | '2016-02-22'
    | '2016-02-23'
    | '2016-02-29'
    | '2016-03-07'
    | '2016-06-15'
    | '2016-07-06'
    | '2016-10-19'
    | '2017-01-27'
    | '2017-02-14'
    | '2017-04-06'
    | '2017-05-25'
    | '2017-06-05'
    | '2017-08-15'
    | '2017-12-14'
    | '2018-01-23'
    | '2018-02-05'
    | '2018-02-06'
    | '2018-02-28'
    | '2018-05-21'
    | '2018-07-27'
    | '2018-08-23'
    | '2018-09-06'
    | '2018-09-24'
    | '2018-10-31'
    | '2018-11-08'
    | '2019-02-11'
    | '2019-02-19'
    | '2019-03-14'
    | '2019-05-16'
    | '2019-08-14'
    | '2019-09-09'
    | '2019-10-08'
    | '2019-10-17'
    | '2019-11-05'
    | '2019-12-03'
    | '2020-03-02'
    | '2020-08-27'
    | '2022-08-01'
    | '2022-11-15'
    | '2023-08-16'
    | '2023-10-16'
    | '2024-04-10'
    | '2024-06-20'
    | '2024-09-30.acacia'
    | '2024-10-28.acacia'
    | '2024-11-20.acacia'
    | '2024-12-18.acacia'
    | '2025-01-27.acacia'
    | '2025-02-24.acacia'
    | '2025-03-01.dashboard'
    | '2025-03-31.basil'
    | '2025-04-30.basil'
    | '2025-05-28.basil'
    | '2025-06-30.basil'
    | '2025-07-30.basil'
    | '2025-08-27.basil'
    | '2025-09-30.clover'
    | '2025-10-29.clover'
    | '2025-11-17.clover'
    | '2025-12-15.clover'
    | '2026-01-28.clover'
    | '2026-02-25.clover'
    | '2026-03-25.dahlia'
    | '2026-04-22.dahlia'
    | '2026-05-27.dahlia'
    | '2026-06-24.dahlia'
    | '2026-07-29.dahlia'
    | '2026-08-26.dahlia'
    | '2026-09-30.endive'
    | '2026-10-28.endive'
    | '2026-11-18.endive'
    | '2026-12-16.endive'
    | '2027-01-27.endive';
}
export interface WebhookEndpointRetrieveParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface WebhookEndpointUpdateParams {
  /**
   * An optional description of what the webhook is used for.
   */
  description?: Emptyable<string>;

  /**
   * Disable the webhook endpoint if set to true.
   */
  disabled?: boolean;

  /**
   * The list of events to enable for this endpoint. You may specify `['*']` to enable all events, except those that require explicit selection.
   */
  enabled_events?: Array<WebhookEndpointUpdateParams.EnabledEvent>;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;

  /**
   * Set of [key-value pairs](https://docs.stripe.com/api/metadata) that you can attach to an object. This can be useful for storing additional information about the object in a structured format. Individual keys can be unset by posting an empty value to them. All keys can be unset by posting an empty value to `metadata`.
   */
  metadata?: Emptyable<MetadataParam>;

  /**
   * The URL of the webhook endpoint.
   */
  url?: string;
}
export namespace WebhookEndpointUpdateParams {
  export type EnabledEvent =
    | '*'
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
}
export interface WebhookEndpointListParams extends PaginationParams {
  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export interface WebhookEndpointDeleteParams {}
