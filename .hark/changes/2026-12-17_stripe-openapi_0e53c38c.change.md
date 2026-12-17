---
title: Update generated code
pr_url: https://github.com/stripe/stripe-node/pull/2954
semver_level: major
is_stripe_api_change: true
released_in_version: 23.5.0-alpha.1
---

* Add support for new resources `V2.Extend.ExtensionRun`, `V2.Extend.ExtensionVersion`, and `V2.Extend.Extension`
* Add support for `list` and `retrieve` methods on resource `V2.Extend.Extension`
* Add support for `invoke`, `list`, and `retrieve` methods on resource `V2.Extend.ExtensionVersion`
* Add support for `create_from_token` method on resource `V2.MoneyManagement.OutboundSetupIntent`
* ⚠️ Change `V2.Billing.ContractTerm.pricing_override.priority` to be optional
* Add support for `collection_options` on `AccountLink`
* Add support for `mandate` on `Charge.payment_method_details.swish`
* Add support for `payment_method` on `Checkout.Session.collected_information`
* Add support for `line_items` on `InvoiceRenderingTemplate.rendering_settings`, `InvoiceRenderingTemplateCreateParams.rendering_settings`, and `InvoiceRenderingTemplateUpdateParams.rendering_settings`
* Add support for `atm_data` on `Issuing.AuthorizationCaptureParams.testHelpers`, `Issuing.TransactionCreateForceCaptureParams.testHelpers`, `Issuing.TransactionCreateUnlinkedRefundParams.testHelpers`, and `Issuing.TransactionRefundParams.testHelpers`
* Add support for `address` and `chain` on `Issuing.CardUpdateParams.crypto_wallet`
* Change `Issuing.CardUpdateParams.crypto_wallet.currency` to be optional
* Add support for `tracking_events` on `Issuing.Card.shipping`
* Add support for new values `rerouted` and `returning_to_sender` on enum `Issuing.Card.shipping.latest_tracking_event.event_type`
* Add support for `swish` on `Mandate.payment_method_details` and `SetupAttempt.payment_method_details`
* Add support for `vipps` on `Mandate.payment_method_details`, `SetupAttempt.payment_method_details`, `SetupIntent.payment_method_options`, `SetupIntentConfirmParams.payment_method_options`, `SetupIntentCreateParams.payment_method_options`, and `SetupIntentUpdateParams.payment_method_options`
* Add support for `mcc` on `PaymentAttemptRecord.payment_method_details.card`, `PaymentRecord.payment_method_details.card`, `PaymentRecordReportPaymentAttemptParams.payment_method_details.card`, and `PaymentRecordReportPaymentParams.payment_method_details.card`
* Add support for `mandate_options` on `PaymentIntent.payment_method_options.vipps`, `PaymentIntentConfirmParams.payment_method_options.vipps`, `PaymentIntentCreateParams.payment_method_options.vipps`, and `PaymentIntentUpdateParams.payment_method_options.vipps`
* Change type of `PaymentIntentConfirmParams.payment_method_options.vipps.setup_future_usage`, `PaymentIntentCreateParams.payment_method_options.vipps.setup_future_usage`, and `PaymentIntentUpdateParams.payment_method_options.vipps.setup_future_usage` from `literal('none')` to `enum('none'|'off_session')`
* ⚠️ Remove support for `radar_options` on `PaymentIntent` and `SetupIntent`
* Add support for `swish_await_authorization` on `PaymentIntent.next_action` and `SetupIntent.next_action`
* ⚠️ Change type of `PaymentIntent.payment_method_options.vipps.setup_future_usage` from `literal('none')` to `enum('none'|'off_session')`
* Add support for `customer_presence` on `PaymentRecordReportPaymentAttemptParams`
* Add support for `network_advice_code`, `network_decline_code`, and `network` on `PaymentRecordReportPaymentAttemptParams.payment_method_details.card` and `PaymentRecordReportPaymentParams.payment_method_details.card`
* Add support for `cashapp`, `paypal`, and `type` on `Radar.PaymentEvaluation.payment_details.payment_method_details` and `Radar.PaymentEvaluationCreateParams.payment_details.payment_method_details`
* Add support for `dependencies`, `pending`, and `status` on `Radar.PaymentEvaluation.rules`
* ⚠️ Change type of `Refund.payment_record` from `string` to `expandable(PaymentRecord) | null`
* Add support for `is_free_trial` on `SetupIntentConfirmParams.radar_options` and `SetupIntentCreateParams.radar_options`
* ⚠️ Remove support for `session` on `SetupIntentConfirmParams.radar_options` and `SetupIntentCreateParams.radar_options`
* Add support for `swish_handle_redirect_or_display_qr_code` on `SetupIntent.next_action`
* Add support for new value `off` on enums `V2.Billing.BillSetting.calculation.tax.type`, `V2.Billing.BillSettingCreateParams.calculation.tax.type`, `V2.Billing.BillSettingUpdateParams.calculation.tax.type`, and `V2.Billing.BillSettingVersion.calculation.tax.type`
* Add support for `test_clock` on `V2.Billing.Contract`
* ⚠️ Remove support for `one_time_fees`, `pricing_lines`, and `pricing_overrides` on `V2.Billing.Contract`
* Add support for `collection_method`, `default_payment_method`, `invoice_time_until_due`, `payment_method_configuration`, and `tax` on `V2.Billing.Contract.billing_settings`, `V2.Billing.ContractCreateParams.billing_settings`, and `V2.Billing.ContractUpdateParams.billing_settings`
* ⚠️ Remove support for `bill_settings_details`, `billing_profile_details`, and `collection_settings_details` on `V2.Billing.Contract.billing_settings`, `V2.Billing.ContractCreateParams.billing_settings`, and `V2.Billing.ContractUpdateParams.billing_settings`
* Add support for `has_more` on `V2.Billing.Contract.terms`
* ⚠️ Change `V2.Billing.Group.next_billing_date` to be optional
* ⚠️ Add support for new value `subscription_details` on enums `V2.Billing.IntentAction.deactivate.type`, `V2.Billing.IntentAction.modify.type`, `V2.Billing.IntentAction.subscribe.type`, `V2.Billing.IntentCreateParams.actions[].deactivate.type`, `V2.Billing.IntentCreateParams.actions[].modify.type`, and `V2.Billing.IntentCreateParams.actions[].subscribe.type`
* ⚠️ Remove support for value `v1_subscription_details` from enums `V2.Billing.IntentAction.deactivate.type`, `V2.Billing.IntentAction.modify.type`, `V2.Billing.IntentAction.subscribe.type`, `V2.Billing.IntentCreateParams.actions[].deactivate.type`, `V2.Billing.IntentCreateParams.actions[].modify.type`, and `V2.Billing.IntentCreateParams.actions[].subscribe.type`
* Add support for `subscription_details` on `V2.Billing.IntentAction.subscribe` and `V2.Billing.IntentCreateParams.actions[].subscribe`
* ⚠️ Remove support for `v1_subscription_details` on `V2.Billing.IntentAction.subscribe` and `V2.Billing.IntentCreateParams.actions[].subscribe`
* Add support for `momo_payments` on `V2.Core.Account.configuration.merchant.capabilities`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities`, and `V2.Core.AccountUpdateParams.configuration.merchant.capabilities`
* Add support for `event_filters_api_version` and `event_filters` on `V2.Core.EventDestinationCreateParams`, `V2.Core.EventDestinationUpdateParams`, and `V2.Core.EventDestination`
* Add support for `underlying_card` on `V2.Core.Vault.NetworkToken`
* Add support for `balance_type` on `V2.MoneyManagement.CurrencyConversionCreateParams` and `V2.MoneyManagement.CurrencyConversion`
* Add support for `base_rate` on `V2.MoneyManagement.CurrencyConversion`
* ⚠️ Remove support for `exchange_rate` on `V2.MoneyManagement.CurrencyConversion`
* Add support for new values `account_closed`, `account_frozen_or_blocked`, `altered_or_fictitious_item`, `branch_or_account_sold`, `cannot_be_represented`, `cannot_determine_amount`, `could_not_process`, `duplicate_presentment`, `endorsement_irregular`, `endorsement_missing`, `forged_and_counterfeit_warranty_breach`, `forgery`, `image_security_check_failed`, `item_exceeds_dollar_limit`, `non_cash_item`, `post_dated`, `rcc_warranty_breach`, `refer_to_image`, `refer_to_maker`, `retired_or_ineligible_routing_number`, `signature_irregular`, `signature_missing`, `stale_dated`, `stop_payment`, `unable_to_locate_account`, `uncollected_funds`, `unusable_image`, and `warranty_breach` on enum `V2.MoneyManagement.FundingIntent.next_action.handle_failure.reason`
* Add support for `return_code` on `V2.MoneyManagement.InboundTransfer.transfer_history[].bank_debit_failed`, `V2.MoneyManagement.InboundTransfer.transfer_history[].bank_debit_returned`, and `V2.MoneyManagement.InboundTransferFailParams`
* Add support for `amount_total`, `presentment_details`, `retries`, and `total_details` on `V2.Payments.OffSessionPayment`
* Add support for `automatic_tax`, `currency`, `customer_account`, `future_payment_context`, and `items` on `V2.Payments.OffSessionPaymentCreateParams` and `V2.Payments.OffSessionPayment`
* ⚠️ Remove support for `amount_requested` and `last_authorization_attempt_error` on `V2.Payments.OffSessionPayment`
* ⚠️ Remove support for `cadence` and `retry_details` on `V2.Payments.OffSessionPaymentCreateParams` and `V2.Payments.OffSessionPayment`
* ⚠️ Add support for new values `customer_invalid` and `payment_method_currency_invalid` on enum `V2.Payments.OffSessionPayment.failure_reason`
* ⚠️ Remove support for value `authorization_expired` from enum `V2.Payments.OffSessionPayment.failure_reason`
* ⚠️ Add support for new value `pending_initial_attempt` on enum `V2.Payments.OffSessionPayment.status`
* ⚠️ Remove support for value `pending` from enum `V2.Payments.OffSessionPayment.status`
* ⚠️ Change `V2.Payments.OffSessionPayment.customer` to be optional
* ⚠️ Remove support for values `account_restricted`, `account_reviewed`, `account_suspended`, `custom_marketing_action`, `login_decision`, and `registration_decision` from enum `V2.Signals.AccountEvaluationCreateParams.account_activity_details.data.type`
* Add support for `raw_amount` on `V2.Payments.OffSessionPaymentCreateParams`
* ⚠️ Add support for `retries` on `V2.Payments.OffSessionPaymentCreateParams`
* ⚠️ Remove support for `amount` on `V2.Payments.OffSessionPaymentCreateParams`
* Add support for `last4` and `network_token` on `V2.Payments.OffSessionPaymentCreateParams.payment_method_data.card`
* ⚠️ Add support for `stored_credential_usage` on `V2.Payments.OffSessionPaymentCreateParams.payment_method_options.card`
* Change `V2.Payments.OffSessionPaymentCreateParams.customer` to be optional
* ⚠️ Remove support for values `one_time_fees`, `pricing_lines`, and `pricing_overrides` from enums `V2.Billing.ContractActivateParams.include`, `V2.Billing.ContractCancelParams.include`, `V2.Billing.ContractCreateParams.include`, `V2.Billing.ContractListParams.include`, `V2.Billing.ContractRetrieveParams.include`, and `V2.Billing.ContractUpdateParams.include`
* ⚠️ Add support for `customer` on `V2.Billing.ContractCreateParams`
* ⚠️ Remove support for `last_attempt_error` on `EventsV2PaymentsOffSessionPaymentAttemptFailedEvent` and `EventsV2PaymentsOffSessionPaymentFailedEvent`
* Add support for event notifications `V2CoreHealthPaymentMethodMaintenanceWindowRescheduledEvent` and `V2CoreHealthPaymentMethodMaintenanceWindowScheduledEvent`
* Add support for event notification `V2CoreVaultNetworkTokenUnderlyingCardUpdatedEvent` with related object `V2.Core.Vault.NetworkToken`
* ⚠️ Remove error type `FeatureNotEnabledError` on `V2.MoneyManagement.CurrencyConversion#create`
* ⚠️ Add error type `ServiceUnavailableError` on `V2.Core.Vault.NetworkToken#create_from_credential`, `V2.Core.Vault.NetworkToken#create`, and `V2.Core.Vault.NetworkToken#generate_cryptogram`
* ⚠️ Add error type `CannotProceedError` on `V2.Billing.Contract#activate`, `V2.Billing.Contract#cancel`, and `V2.Billing.Contract#del`
* Add support for error codes `cash_funding_intent_daily_transaction_count_exceeded_3`, `cash_funding_intent_monthly_transaction_count_exceeded_20`, and `cash_funding_intent_weekly_transaction_count_exceeded_12` on `CannotProceedError`
* ⚠️ Remove support for error code `one_time_fee_already_billed` on `CannotProceedError`
* Add support for error code `network_unavailable` on `ServiceUnavailableError`
