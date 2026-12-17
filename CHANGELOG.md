<!--
THIS IS A GENERATED FILE. Any changes you make to it directly will be blown away.
Instead, edit a corresponding `.change.md` file and run `hark build`.
-->

# Changelog

> This changelog only covers the **private preview** releases. Each release builds on the most recent GA release; see those notes in [the GA changelog](https://github.com/stripe/stripe-node/blob/master/CHANGELOG.md).

## <a id="23-5-0-alpha-1"></a>23.5.0-alpha.1 - 2026-12-17
This release changes the pinned API version to `2026-12-16.preview`.

* ⚠️ [#2954](https://github.com/stripe/stripe-node/pull/2954) Update generated code <!-- .hark/changes/2026-12-17_stripe-openapi_0e53c38c.change.md -->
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

## <a id="23-4-0-alpha-1"></a>23.4.0-alpha.1 - 2026-12-09
* [#2946](https://github.com/stripe/stripe-node/pull/2946) Update generated code <!-- .hark/changes/2026-12-08_stripe-openapi_3ced1190.change.md -->
  * Add support for new resources `PricingExperimentAssignment`, `PricingExperiment`, `V2.Core.AccountMerge`, `V2.Core.AccountTaxInformationRequirementsUpdateResult`, and `V2.Core.Vault.OutboundRoute`
  * Add support for `resolve` and `retrieve` methods on resource `PricingExperiment`
  * Add support for `create`, `del`, `list`, `retrieve`, and `update` methods on resource `V2.Core.Vault.OutboundRoute`
  * Add support for `create` and `retrieve` methods on resource `V2.Core.AccountMerge`
  * Add support for `update_tax_information_requirements` method on resource `V2.Core.Account`
  * Add support for `country` on `Capital.FinancingOffer`
  * Change `Charge.payment_method_details.pix.bank_transaction_id`, `PaymentAttemptRecord.payment_method_details.pix.bank_transaction_id`, and `PaymentRecord.payment_method_details.pix.bank_transaction_id` to be required
  * Add support for `pricing_experiment_assignment` on `Checkout.SessionCreateParams` and `Checkout.Session`
  * Add support for new values `carecredit`, `getflex`, and `sezzle` on enum `Checkout.SessionCreateParams.allowed_payment_method_types`
  * Add support for new values `carecredit`, `getflex`, and `sezzle` on enum `Checkout.SessionCreateParams.excluded_payment_method_types`
  * Add support for `tax_rates` on `Checkout.Session.items[].subscription.items[]` and `Checkout.SessionCreateParams.items[].subscription.items[]`
  * Add support for `payment_record` on `Dispute` and `Review`
  * Add support for `ownership_verified` on `Identity.VerificationReport.email` and `Identity.VerificationReport.phone`
  * Add support for `contract_details` on `Invoice.parent`, `InvoiceItem.parent`, `InvoiceLineItem.parent`, and `QuotePreviewInvoice.parent`
  * Add support for new value `contract_details` on enum `InvoiceItem.parent.type`
  * Add support for new value `toss_pay` on enums `Invoice.payment_settings.payment_method_types`, `InvoiceCreateParams.payment_settings.payment_method_types`, `InvoiceUpdateParams.payment_settings.payment_method_types`, `QuotePreviewInvoice.payment_settings.payment_method_types`, `Subscription.payment_settings.payment_method_types`, `SubscriptionCreateParams.payment_settings.payment_method_types`, and `SubscriptionUpdateParams.payment_settings.payment_method_types`
  * Add support for `contract` on `InvoiceListParams`
  * Add support for new value `contract_details` on enums `Invoice.parent.type` and `QuotePreviewInvoice.parent.type`
  * Add support for new value `contract_details` on enum `InvoiceLineItem.parent.type`
  * Add support for `atm_data` on `Issuing.AuthorizationCreateParams.testHelpers`
  * Add support for `latest_tracking_event` on `Issuing.Card.shipping`
  * Add support for new value `australia_post` on enum `Issuing.Card.shipping.carrier`
  * Add support for `funding_source_group` on `PaymentAttemptRecord.payment_method_details.card.wallet.link` and `PaymentRecord.payment_method_details.card.wallet.link`
  * Add support for `funding_sources` on `PaymentAttemptRecord.payment_method_details.link` and `PaymentRecord.payment_method_details.link`
  * Add support for `derived_transfers` on `PaymentAttemptRecord.processor_details.stripe` and `PaymentRecord.processor_details.stripe`
  * Change `PaymentIntent.next_action.pix_display_qr_code.data` to be required
  * Change `PaymentIntent.next_action.pix_display_qr_code.expires_at` to be required
  * Change `PaymentIntent.next_action.pix_display_qr_code.hosted_instructions_url` to be required
  * Change `PaymentIntent.next_action.pix_display_qr_code.image_url_png` to be required
  * Change `PaymentIntent.next_action.pix_display_qr_code.image_url_svg` to be required
  * Add support for new values `carecredit`, `getflex`, and `sezzle` on enums `PaymentLink.payment_method_types`, `PaymentLinkCreateParams.payment_method_types`, and `PaymentLinkUpdateParams.payment_method_types`
  * Add support for `additional_details` on `Radar.CustomerEvaluation.signals.account_sharing`, `Radar.CustomerEvaluation.signals.multi_accounting`, and `Radar.PaymentEvaluation`
  * Add support for new value `bot` on enums `Radar.PaymentEvaluation.requested_signals` and `Radar.PaymentEvaluationCreateParams.requested_signals`
  * Add support for `bot` on `Radar.PaymentEvaluation.signals`
  * Add support for `issuing_card` on `SharedPayment.IssuedTokenCreateParams`
  * Change `SharedPayment.IssuedTokenCreateParams.payment_method` to be optional
  * Add support for `payment_instruction` on `V2.Core.Account.configuration.merchant.capabilities`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities`, and `V2.Core.AccountUpdateParams.configuration.merchant.capabilities`
  * Add support for `eur` and `gbp` on `V2.Core.Account.configuration.money_manager.capabilities.consumer_storage.inbound`, `V2.Core.Account.configuration.money_manager.capabilities.consumer_storage.outbound`, `V2.Core.AccountCreateParams.configuration.money_manager.capabilities.consumer_storage.inbound`, `V2.Core.AccountCreateParams.configuration.money_manager.capabilities.consumer_storage.outbound`, `V2.Core.AccountUpdateParams.configuration.money_manager.capabilities.consumer_storage.inbound`, and `V2.Core.AccountUpdateParams.configuration.money_manager.capabilities.consumer_storage.outbound`
  * Add support for new values `consumer_storage.inbound.eur`, `consumer_storage.inbound.gbp`, `consumer_storage.outbound.eur`, `consumer_storage.outbound.gbp`, and `payment_instruction` on enums `V2.Core.Account.future_requirements.entries[].impact.restricts_capabilities[].capability` and `V2.Core.Account.requirements.entries[].impact.restricts_capabilities[].capability`
  * Add support for `metadata` on `V2.MoneyManagement.InboundTransferCreateParams` and `V2.MoneyManagement.InboundTransfer`
  * Add support for new value `chf` on enum `V2.MoneyManagement.FinancialAddressCreateParams.bank_account.currency`
  * Add support for new value `payment_instruction` on enum `EventsV2CoreAccountIncludingConfigurationMerchantCapabilityStatusUpdatedEvent.updated_capability`
  * Add support for new values `consumer_storage.inbound.eur`, `consumer_storage.inbound.gbp`, `consumer_storage.outbound.eur`, and `consumer_storage.outbound.gbp` on enum `EventsV2CoreAccountIncludingConfigurationMoneyManagerCapabilityStatusUpdatedEvent.updated_capability`
  * Add support for event notifications `V2CoreAccountMergeCreatedEvent`, `V2CoreAccountMergeFailedEvent`, `V2CoreAccountMergePendingEvent`, `V2CoreAccountMergeRevertedEvent`, `V2CoreAccountMergeSucceededEvent`, and `V2CoreAccountMergeUpdatedEvent` with related object `V2.Core.AccountMerge`
  * Add support for event notifications `V2CoreVaultOutboundRouteCreatedEvent`, `V2CoreVaultOutboundRouteDeletedEvent`, and `V2CoreVaultOutboundRouteUpdatedEvent` with related object `V2.Core.Vault.OutboundRoute`
  * Add support for error codes `tokenization_in_progress` and `unsupported_card_reference` on `CannotProceedError`

## <a id="23-3-0-alpha-2"></a>23.3.0-alpha.2 - 2026-12-02
This release changes the pinned API version to `2026-12-02.preview`.

* ⚠️ [#2935](https://github.com/stripe/stripe-node/pull/2935) Update generated code <!-- .hark/changes/2026-12-02_stripe-openapi_fe353b12.change.md -->
  * Add support for new resources `V2.MoneyManagement.DisputeAdjustment`, `V2.MoneyManagement.Dispute`, and `V2.Risk.EvaluationOutcome`
  * ⚠️ Remove support for `update_crypto_refund_address` method on resource `PaymentIntent`
  * ⚠️ Remove support for `attach_cadence` method on resource `Subscription`
  * Add support for `fail` and `succeed` methods on resource `V2.MoneyManagement.InboundTransfer`
  * Add support for `list` and `retrieve` methods on resources `V2.MoneyManagement.DisputeAdjustment` and `V2.Risk.EvaluationOutcome`
  * Add support for `create`, `list`, and `retrieve` methods on resource `V2.MoneyManagement.Dispute`
  * Add support for `create` and `update` methods on resource `V2.MoneyManagement.SpendingMandate`
  * Add support for `billing_scheme`, `tiers_mode`, and `tiers` on `V2.Billing.Contract.pricing_lines.data[].pricing.price_details.pricing_overrides.data[].overwrite_price`, `V2.Billing.ContractCreateParams.terms[].pricing_override.overwrite`, `V2.Billing.ContractTerm.pricing_override.overwrite`, and `V2.Billing.ContractUpdateParams.actions[].add_term.pricing_override.overwrite`
  * Add support for `quantity` on `V2.Billing.ContractCreateParams.terms[].scheduled_fee.bill_schedule.custom[]`, `V2.Billing.ContractTerm.scheduled_fee.bill_schedule.custom[]`, `V2.Billing.ContractUpdateParams.actions[].add_term.scheduled_fee.bill_schedule.custom[]`, and `V2.Billing.ContractUpdateParams.actions[].update_term.scheduled_fee.bill_schedule.custom[]`
  * Add support for `unit_amount_decimal` on `V2.Billing.ContractTerm.scheduled_fee.bill_schedule.custom[]`
  * ⚠️ Remove support for `amount` on `V2.Billing.ContractCreateParams.terms[].scheduled_fee.bill_schedule.custom[]`, `V2.Billing.ContractTerm.scheduled_fee.bill_schedule.custom[]`, `V2.Billing.ContractUpdateParams.actions[].add_term.scheduled_fee.bill_schedule.custom[]`, and `V2.Billing.ContractUpdateParams.actions[].update_term.scheduled_fee.bill_schedule.custom[]`
  * Change `BalanceSettings.payments.default_settlement_currency` to be required
  * Change `BalanceSettings.payments.settlement_currencies` to be required
  * Add support for `payment_method_update` on `BillingPortal.Session.flow` and `BillingPortal.SessionCreateParams.flow_data`
  * Add support for `benefits` on `Charge.payment_method_details.card_present`, `ConfirmationToken.payment_method_preview.card.generated_from.payment_method_details.card_present`, `ConfirmationToken.payment_method_preview.card_present`, `PaymentAttemptRecord.payment_method_details.card_present`, `PaymentMethod.card.generated_from.payment_method_details.card_present`, `PaymentMethod.card_present`, and `PaymentRecord.payment_method_details.card_present`
  * Add support for `mandate` on `Charge.payment_method_details.toss_pay`
  * Add support for new values `aeon_pay`, `au_pay`, `dbarai`, `merpay`, and `rakuten_pay` on enum `Checkout.SessionCreateParams.allowed_payment_method_types`
  * Add support for new values `aeon_pay`, `au_pay`, `dbarai`, `merpay`, and `rakuten_pay` on enum `Checkout.SessionCreateParams.excluded_payment_method_types`
  * Add support for `template_version` on `Checkout.Session.invoice_creation.invoice_data.rendering_options`, `Checkout.SessionCreateParams.invoice_creation.invoice_data.rendering_options`, and `PaymentLink.invoice_creation.invoice_data.rendering_options`
  * Add support for `one_time_price` on `Checkout.Session.items[]` and `Checkout.SessionCreateParams.items[]`
  * Add support for new value `one_time_price` on enums `Checkout.Session.items[].type` and `Checkout.SessionCreateParams.items[].type`
  * Add support for `source_url` and `user_agent` on `Checkout.Session.marketing_attributions[].ad_conversion`, `Checkout.SessionCreateParams.marketing_attributions[].ad_conversion`, `Customer.marketing_attributions[].ad_conversion`, `CustomerCreateParams.marketing_attributions[].ad_conversion`, and `CustomerUpdateParams.marketing_attributions[].ad_conversion`
  * Add support for new value `heycentric` on enums `Checkout.Session.automatic_surcharge.provider` and `PaymentLink.automatic_surcharge.provider`
  * ⚠️ Change type of `Crypto.DepositAddress.supported_tokens[].token_currency` from `literal('usdc')` to `enum('ousd'|'phantom_cash'|'usdc')`
  * Add support for `payment_method` on `Crypto.OnrampSessionCreateParams`
  * Add support for `payment_method_options` on `Crypto.OnrampSessionCheckoutParams`
  * Add support for `creation_source` on `CustomerTaxExemption`
  * Add support for `appeal_method` on `Dispute.evidence_details`
  * Add support for `dispute_id` on `Dispute.payment_method_details.klarna`
  * Add support for `suspicious_behavior` on `Identity.VerificationReport.signals`
  * ⚠️ Add support for new value `presentation_attack` on enum `Identity.VerificationReport.signals.fraudulent_document.indicators[].indicator`
  * ⚠️ Remove support for value `static_document` from enum `Identity.VerificationReport.signals.fraudulent_document.indicators[].indicator`
  * ⚠️ Add support for new value `presentation_attack` on enum `Identity.VerificationReport.signals.fraudulent_selfie.indicators[].indicator`
  * ⚠️ Remove support for value `static_selfie` from enum `Identity.VerificationReport.signals.fraudulent_selfie.indicators[].indicator`
  * Add support for `custom_plain_text` on `InvoiceRenderingTemplate.rendering_settings.invoice_pdf.blocks[]`, `InvoiceRenderingTemplateCreateParams.rendering_settings.invoice_pdf.blocks[]`, and `InvoiceRenderingTemplateUpdateParams.rendering_settings.invoice_pdf.blocks[]`
  * Add support for new value `custom_plain_text` on enums `InvoiceRenderingTemplate.rendering_settings.invoice_pdf.blocks[].type`, `InvoiceRenderingTemplateCreateParams.rendering_settings.invoice_pdf.blocks[].type`, and `InvoiceRenderingTemplateUpdateParams.rendering_settings.invoice_pdf.blocks[].type`
  * ⚠️ Remove support for `applied_credit_memos` on `Invoice` and `QuotePreviewInvoice`
  * Add support for `atm_data` on `Issuing.Authorization` and `Issuing.Transaction`
  * Add support for `flexible_credential` on `Issuing.Card`
  * Add support for `aeon_pay`, `au_pay`, `dbarai`, `merpay`, and `rakuten_pay` on `Mandate.payment_method_details`, `PaymentIntent.payment_method_options`, `PaymentIntentConfirmParams.payment_method_options`, `PaymentIntentCreateParams.payment_method_options`, `PaymentIntentUpdateParams.payment_method_options`, and `SetupAttempt.payment_method_details`
  * Add support for `stripe` on `PaymentAttemptRecord.processor_details` and `PaymentRecord.processor_details`
  * Add support for new value `stripe` on enums `PaymentAttemptRecord.processor_details.type` and `PaymentRecord.processor_details.type`
  * ⚠️ Remove support for `static_address` on `PaymentIntent.payment_method_options.crypto.deposit_options`, `PaymentIntentConfirmParams.payment_method_options.crypto.deposit_options`, `PaymentIntentCreateParams.payment_method_options.crypto.deposit_options`, and `PaymentIntentUpdateParams.payment_method_options.crypto.deposit_options`
  * ⚠️ Remove support for values `ethereum` and `polygon` from enums `PaymentIntent.payment_method_options.crypto.deposit_options.networks`, `PaymentIntentConfirmParams.payment_method_options.crypto.deposit_options.networks`, `PaymentIntentCreateParams.payment_method_options.crypto.deposit_options.networks`, and `PaymentIntentUpdateParams.payment_method_options.crypto.deposit_options.networks`
  * ⚠️ Remove support for values `ethereum` and `polygon` from enums `PaymentIntent.payment_method_options.crypto.transaction_verification_options.network`, `PaymentIntentConfirmParams.payment_method_options.crypto.transaction_verification_options.network`, `PaymentIntentCreateParams.payment_method_options.crypto.transaction_verification_options.network`, `PaymentIntentSimulateCryptoDepositParams.testHelpers.network`, and `PaymentIntentUpdateParams.payment_method_options.crypto.transaction_verification_options.network`
  * ⚠️ Add support for new values `ousd` and `phantom_cash` on enums `PaymentIntent.next_action.crypto_display_details.deposit_addresses.base.supported_tokens[].token_currency`, `PaymentIntent.next_action.crypto_display_details.deposit_addresses.solana.supported_tokens[].token_currency`, `PaymentIntent.next_action.crypto_display_details.deposit_addresses.tempo.supported_tokens[].token_currency`, and `PaymentIntentSimulateCryptoDepositParams.testHelpers.token_currency`
  * ⚠️ Remove support for values `usdg` and `usdp` from enums `PaymentIntent.next_action.crypto_display_details.deposit_addresses.base.supported_tokens[].token_currency`, `PaymentIntent.next_action.crypto_display_details.deposit_addresses.solana.supported_tokens[].token_currency`, `PaymentIntent.next_action.crypto_display_details.deposit_addresses.tempo.supported_tokens[].token_currency`, and `PaymentIntentSimulateCryptoDepositParams.testHelpers.token_currency`
  * ⚠️ Remove support for `ethereum` and `polygon` on `PaymentIntent.next_action.crypto_display_details.deposit_addresses`
  * ⚠️ Remove support for `refund_address` on `PaymentIntent.next_action.crypto_display_details.deposit_addresses.base`, `PaymentIntent.next_action.crypto_display_details.deposit_addresses.solana`, and `PaymentIntent.next_action.crypto_display_details.deposit_addresses.tempo`
  * Change type of `PaymentIntent.radar_options.is_free_trial_transaction` and `SetupIntent.radar_options.is_free_trial_transaction` from `boolean | null` to `boolean`
  * Add support for new values `aeon_pay`, `au_pay`, `dbarai`, `merpay`, and `rakuten_pay` on enums `PaymentLink.payment_method_types`, `PaymentLinkCreateParams.payment_method_types`, and `PaymentLinkUpdateParams.payment_method_types`
  * Add support for `carecredit` and `getflex` on `PaymentMethodConfigurationCreateParams`, `PaymentMethodConfigurationUpdateParams`, `PaymentMethodConfiguration`, and `SetupAttempt.payment_method_details`
  * Add support for `sezzle` on `PaymentMethodConfigurationCreateParams`, `PaymentMethodConfigurationUpdateParams`, and `PaymentMethodConfiguration`
  * Add support for `additional_details` on `Radar.AccountEvaluation.signals.account_sharing` and `Radar.AccountEvaluation.signals.multi_accounting`
  * ⚠️ Change type of `RefundCreateParams.payment_method_data.type` from `enum` to `literal('gift_card')`
  * Change `SharedPayment.IssuedTokenCreateParams.seller_details` to be optional
  * Add support for `treasury_tipped_occupation_code` on `Tax.Form.us_1099_k`, `Tax.Form.us_1099_misc`, and `Tax.Form.us_1099_nec`
  * Add support for `gift_card` on `Terminal.Reader.action.refund_payment.refund_payment_config` and `Terminal.ReaderRefundPaymentParams.refund_payment_config`
  * Add support for `tiering_mode` on `V2.Billing.Contract.pricing_lines.data[].pricing.price_details.pricing_overrides.data[].overwrite_price`
  * Add support for new value `user_buyer_classification` on enum `V2.Core.AccountEvaluation.evaluations_triggered`
  * Add support for `chf`, `hkd`, `huf`, `jpy`, `ron`, and `zar` on `V2.Core.Account.configuration.money_manager.capabilities.business_storage.inbound`, `V2.Core.Account.configuration.money_manager.capabilities.business_storage.outbound`, `V2.Core.AccountCreateParams.configuration.money_manager.capabilities.business_storage.inbound`, `V2.Core.AccountCreateParams.configuration.money_manager.capabilities.business_storage.outbound`, `V2.Core.AccountUpdateParams.configuration.money_manager.capabilities.business_storage.inbound`, and `V2.Core.AccountUpdateParams.configuration.money_manager.capabilities.business_storage.outbound`
  * Add support for `reserves_funds` on `V2.Core.Account.future_requirements.entries[].impact` and `V2.Core.Account.requirements.entries[].impact`
  * Add support for `self_custodial_wallet` on `V2.Core.Account.identity.attestations.terms_of_service`, `V2.Core.AccountCreateParams.identity.attestations.terms_of_service`, and `V2.Core.AccountUpdateParams.identity.attestations.terms_of_service`
  * Add support for new value `shared_payment_token_issuer` on enums `V2.Core.FeeBatch.collected_by.type` and `V2.Core.FeeEntry.charged_by.type`
  * Add support for new value `canceled` on enum `V2.Core.FeeBatch.status`
  * Add support for `canceled_at` on `V2.Core.FeeBatch.status_transitions`
  * Add support for `status` on `V2.Core.FeeEntry`
  * Add support for `shared_payment_token_issuer` on `V2.Core.FeeEntry.charged_by`
  * Add support for new value `referral_fee` on enum `V2.Core.FeeEntry.type`
  * Add support for `flow_settings` on `V2.MoneyManagement.FinancialAccountUpdateParams` and `V2.MoneyManagement.FinancialAccount`
  * Add support for `disputed` on `V2.MoneyManagement.ReceivedDebit`
  * Add support for new value `sepa` on enums `V2.MoneyManagement.FinancialAddressDebitSimulationDebitParams.network` and `V2.MoneyManagement.ReceivedDebit.bank_transfer.network`
  * Add support for new value `sepa_bank_account` on enum `V2.MoneyManagement.ReceivedDebit.bank_transfer.origin_type`
  * Add support for `iban` on `V2.MoneyManagement.ReceivedDebit.bank_transfer.originating_bank_account`
  * Add support for new value `iban` on enum `V2.MoneyManagement.ReceivedDebit.bank_transfer.originating_bank_account.type`
  * Add support for new value `sepa_bank_account` on enum `V2.MoneyManagement.ReceivedDebit.bank_transfer.payment_method_type`
  * Add support for new values `debits_disabled` and `transaction_limit_exceeded` on enum `V2.MoneyManagement.ReceivedDebit.status_details.failed.reason`
  * Add support for new value `dispute_won` on enum `V2.MoneyManagement.ReceivedDebit.status_details.returned.reason`
  * Add support for `ach` on `V2.MoneyManagement.SpendingMandate.bank_transfer`
  * Add support for new values `ach` and `sepa` on enum `V2.MoneyManagement.SpendingMandate.bank_transfer.network`
  * Add support for new value `dispute_adjustment` on enums `V2.MoneyManagement.Transaction.category` and `V2.MoneyManagement.TransactionEntry.transaction_details.category`
  * Add support for `dispute_adjustment` on `V2.MoneyManagement.Transaction.flow` and `V2.MoneyManagement.TransactionEntry.transaction_details.flow`
  * Add support for new value `dispute_adjustment` on enums `V2.MoneyManagement.Transaction.flow.type` and `V2.MoneyManagement.TransactionEntry.transaction_details.flow.type`
  * Add support for `user_buyer_classification` on `V2.Signals.AccountEvaluation.evaluated_signals` and `V2.Signals.AccountSignal`
  * Add support for new value `user_buyer_classification` on enum `V2.Signals.AccountEvaluation.pending_signals`
  * Add support for new value `user_buyer_classification` on enums `V2.Signals.AccountEvaluation.requested_signals` and `V2.Signals.AccountEvaluationCreateParams.requested_signals`
  * Add support for new value `user_buyer_classification` on enums `V2.Signals.AccountSignal.type` and `V2.Signals.AccountSignalListParams.type`
  * Add support for `network_details` on `V2.MoneyManagement.FinancialAddressDebitSimulationDebitParams`
  * Add support for `network` on `V2.MoneyManagement.SpendingMandateListParams`
  * Add support for `statuses` on `V2.Core.FeeBatchListParams`
  * Add support for new value `user_buyer_classification` on enum `V2.Core.AccountEvaluationCreateParams.signals`
  * ⚠️ Add support for `unit_amount_decimal` on `V2.Billing.ContractCreateParams.terms[].scheduled_fee.bill_schedule.custom[]`, `V2.Billing.ContractUpdateParams.actions[].add_term.scheduled_fee.bill_schedule.custom[]`, and `V2.Billing.ContractUpdateParams.actions[].update_term.scheduled_fee.bill_schedule.custom[]`
  * Add support for new values `business_storage.inbound.chf`, `business_storage.inbound.hkd`, `business_storage.inbound.huf`, `business_storage.inbound.jpy`, `business_storage.inbound.ron`, `business_storage.inbound.zar`, `business_storage.outbound.chf`, `business_storage.outbound.hkd`, `business_storage.outbound.huf`, `business_storage.outbound.jpy`, `business_storage.outbound.ron`, and `business_storage.outbound.zar` on enum `EventsV2CoreAccountIncludingConfigurationMoneyManagerCapabilityStatusUpdatedEvent.updated_capability`
  * Add support for event notifications `V2MoneyManagementDisputeCreatedEvent`, `V2MoneyManagementDisputeLostEvent`, `V2MoneyManagementDisputeUpdatedEvent`, and `V2MoneyManagementDisputeWonEvent` with related object `V2.MoneyManagement.Dispute`
  * Add support for event notification `V2MoneyManagementDisputeAdjustmentCreatedEvent` with related object `V2.MoneyManagement.DisputeAdjustment`
  * Add support for event notification `V2RiskEvaluationOutcomeDelinquencyReadyEvent` with related object `V2.Risk.EvaluationOutcome`
  * Add support for error code `dispute_already_exists` on `AlreadyExistsError`
  * Add support for error codes `cash_funding_intent_amount_too_large`, `cash_funding_intent_amount_too_small`, `cash_funding_intent_cannot_be_confirmed`, `dispute_path_unavailable`, `dispute_reason_not_supported`, `dispute_target_invalid_status`, and `dispute_window_closed` on `CannotProceedError`

## <a id="23-3-0-alpha-1"></a>23.3.0-alpha.1 - 2026-11-18
This release changes the pinned API version to `2026-11-18.preview`.

* ⚠️ [#2932](https://github.com/stripe/stripe-node/pull/2932) Update generated code <!-- .hark/changes/2026-11-19_stripe-openapi_0cb0aff0.change.md -->
  * Add support for new resources `V2.Billing.GroupInvoice`, `V2.Billing.GroupSpendModifier`, and `V2.Billing.Group`
  * ⚠️ Remove support for resources `V2.Billing.CadenceSpendModifier` and `V2.Billing.ContractPricingLineQuantityChange`
  * Add support for `create` and `update` methods on resource `InvoiceRenderingTemplate`
  * Add support for `cancel`, `create`, `list`, `retrieve`, and `update` methods on resource `V2.Billing.Group`
  * Add support for `retrieve` method on resource `V2.Billing.GroupSpendModifier`
  * Add support for `create` method on resource `V2.Billing.GroupInvoice`
  * ⚠️ Remove support for `retrieve` method on resource `V2.Billing.CadenceSpendModifier`
  * ⚠️ Remove support for `billing_cadence` on `Billing.Alert.spend_threshold.filters`, `Billing.AlertCreateParams.spend_threshold.filters`, `Billing.AlertTriggered.group_by`, `InvoiceCreatePreviewParams`, `InvoiceListParams`, `SubscriptionCreateParams`, `SubscriptionListParams`, `SubscriptionUpdateParams`, `Subscription`, `V2.Billing.PricingPlanSubscriptionListParams`, `V2.Billing.PricingPlanSubscription`, `V2.Billing.RateCardSubscriptionCreateParams`, `V2.Billing.RateCardSubscriptionListParams`, and `V2.Billing.RateCardSubscription`
  * ⚠️ Add support for new value `billing_group` on enum `Billing.AlertTriggered.group_by.type`
  * ⚠️ Remove support for value `billing_cadence` from enum `Billing.AlertTriggered.group_by.type`
  * Add support for `scheduled_fee` on `V2.Billing.ContractCreateParams.terms[]`, `V2.Billing.ContractTerm`, `V2.Billing.ContractUpdateParams.actions[].add_term`, and `V2.Billing.ContractUpdateParams.actions[].update_term`
  * ⚠️ Remove support for `ad_hoc_product` on `V2.Billing.ContractCreateParams.terms[]`, `V2.Billing.ContractTerm`, `V2.Billing.ContractUpdateParams.actions[].add_term`, and `V2.Billing.ContractUpdateParams.actions[].update_term`
  * ⚠️ Add support for new value `scheduled_fee` on enums `V2.Billing.ContractCreateParams.terms[].type`, `V2.Billing.ContractTerm.type`, `V2.Billing.ContractTermListContractTermsParams.type`, and `V2.Billing.ContractUpdateParams.actions[].add_term.type`
  * ⚠️ Remove support for value `ad_hoc_product` from enums `V2.Billing.ContractCreateParams.terms[].type`, `V2.Billing.ContractTerm.type`, `V2.Billing.ContractTermListContractTermsParams.type`, and `V2.Billing.ContractUpdateParams.actions[].add_term.type`
  * ⚠️ Add support for new value `billing_group` on enums `Billing.Alert.spend_threshold.group_by` and `Billing.AlertCreateParams.spend_threshold.group_by`
  * ⚠️ Remove support for value `billing_cadence` from enums `Billing.Alert.spend_threshold.group_by` and `Billing.AlertCreateParams.spend_threshold.group_by`
  * ⚠️ Remove support for `cadence` on `Billing.AlertListAlertNotificationsParams`, `Billing.AlertNotification`, `V2.Billing.IntentCreateParams`, and `V2.Billing.Intent`
  * ⚠️ Remove support for `pricing_token` on `Checkout.SessionCreateParams`
  * Add support for `pass_through_fee_cost` on `Checkout.Session`
  * Add support for new value `dealerfx` on enums `Checkout.Session.automatic_surcharge.provider` and `PaymentLink.automatic_surcharge.provider`
  * Add support for `amount_pass_through_fee` on `Checkout.Session.total_details`
  * ⚠️ Change `GiftCardOperation.activation.balance` and `GiftCardOperation.reload.balance` to be optional
  * Add support for `link_shared_data` on `Identity.VerificationSessionCreateParams`
  * Add support for `line_item_policy`, `rendering_settings`, and `summary_item_policies` on `InvoiceRenderingTemplate`
  * Add support for `billing_group` on `InvoiceCreatePreviewParams`, `InvoiceListParams`, `V2.Billing.IntentCreateParams`, `V2.Billing.Intent`, `V2.Billing.PricingPlanSubscriptionListParams`, `V2.Billing.PricingPlanSubscription`, `V2.Billing.RateCardSubscriptionListParams`, and `V2.Billing.RateCardSubscription`
  * Add support for `applied_credit_memos` on `Invoice` and `QuotePreviewInvoice`
  * Add support for `billing_group_details` on `Invoice.parent` and `QuotePreviewInvoice.parent`
  * ⚠️ Remove support for `billing_cadence_details` on `Invoice.parent` and `QuotePreviewInvoice.parent`
  * ⚠️ Add support for new value `billing_group_details` on enums `Invoice.parent.type` and `QuotePreviewInvoice.parent.type`
  * ⚠️ Remove support for value `billing_cadence_details` from enums `Invoice.parent.type` and `QuotePreviewInvoice.parent.type`
  * Add support for `token_service_provider_id` on `Issuing.Authorization.token_details.network_data.visa` and `Issuing.Token.network_data.visa`
  * Add support for `amount_type`, `amount`, `currency`, `description`, `end_date`, `interval_count`, `interval`, `reference`, and `start_date` on `Mandate.payment_method_details.card.india`
  * Add support for `three_d_secure` on `PaymentAttemptRecordReportFailedParams.payment_method_details.card` and `PaymentRecordReportPaymentAttemptFailedParams.payment_method_details.card`
  * Add support for `provider_signature_data` and `provider_signature` on `PaymentIntent.payment_method_options.card_present.aade_data`, `PaymentIntentConfirmParams.payment_method_options.card_present.aade_data`, `PaymentIntentCreateParams.payment_method_options.card_present.aade_data`, and `PaymentIntentUpdateParams.payment_method_options.card_present.aade_data`
  * ⚠️ Remove support for `mark_data` and `signed_mark` on `PaymentIntent.payment_method_options.card_present.aade_data`, `PaymentIntentConfirmParams.payment_method_options.card_present.aade_data`, `PaymentIntentCreateParams.payment_method_options.card_present.aade_data`, and `PaymentIntentUpdateParams.payment_method_options.card_present.aade_data`
  * Add support for `request_multicapture` on `PaymentIntent.payment_method_options.vipps`, `PaymentIntentConfirmParams.payment_method_options.vipps`, `PaymentIntentCreateParams.payment_method_options.vipps`, and `PaymentIntentUpdateParams.payment_method_options.vipps`
  * Add support for `is_free_trial_transaction` on `PaymentIntentConfirmParams.radar_options` and `PaymentIntentCreateParams.radar_options`
  * Add support for new value `tron` on enum `PaymentIntentUpdateCryptoRefundAddressParams.network`
  * Add support for `radar_options` on `PaymentIntent`
  * Add support for `aeon_pay`, `au_pay`, `dbarai`, and `merpay` on `PaymentMethodConfigurationCreateParams`, `PaymentMethodConfigurationUpdateParams`, and `PaymentMethodConfiguration`
  * Add support for `requested_signals` on `Radar.PaymentEvaluationCreateParams` and `Radar.PaymentEvaluation`
  * Add support for `gift_card` on `Refund.destination_details`
  * Add support for `days_after_fulfillment` on `Reserve.Plan.rolling_release`
  * Add support for `rendering` on `SubscriptionScheduleCreateParams.default_settings.invoice_settings` and `SubscriptionScheduleUpdateParams.default_settings.invoice_settings`
  * Add support for `debit_behavior` on `Subscription.payment_settings.payment_method_options.card`, `Subscription.payment_settings.payment_method_options.pix`, `Subscription.payment_settings.payment_method_options.upi`, `SubscriptionCreateParams.payment_settings.payment_method_options.card`, `SubscriptionCreateParams.payment_settings.payment_method_options.pix`, `SubscriptionCreateParams.payment_settings.payment_method_options.upi`, `SubscriptionUpdateParams.payment_settings.payment_method_options.card`, `SubscriptionUpdateParams.payment_settings.payment_method_options.pix`, and `SubscriptionUpdateParams.payment_settings.payment_method_options.upi`
  * Add support for `presentment_details` on `Subscription.pending_update`
  * ⚠️ Remove support for `device_health_details` and `device_health` on `Terminal.Reader`
  * Add support for `billing_group_data` on `V2.Billing.IntentCreateParams` and `V2.Billing.Intent`
  * ⚠️ Remove support for `cadence_data` on `V2.Billing.IntentCreateParams` and `V2.Billing.Intent`
  * Add support for new value `group` on enums `V2.Billing.IntentAction.apply.invoice_discount_rule.applies_to` and `V2.Billing.IntentCreateParams.actions[].apply.invoice_discount_rule.applies_to`
  * Add support for new value `account_dashboard` on enums `V2.Core.AccountLink.use_case.type` and `V2.Core.AccountLinkCreateParams.use_case.type`
  * Add support for `touch_n_go_payments`, `truemoney_payments`, `wechat_pay_mobile_web_payments`, `wechat_pay_payments`, and `wero_payments` on `V2.Core.Account.configuration.merchant.capabilities`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities`, and `V2.Core.AccountUpdateParams.configuration.merchant.capabilities`
  * Add support for `business_demand_deposit_account_fifth_third_storage` on `V2.Core.Account.configuration.money_manager.capabilities`, `V2.Core.AccountCreateParams.configuration.money_manager.capabilities`, and `V2.Core.AccountUpdateParams.configuration.money_manager.capabilities`
  * Add support for `tips` on `V2.Core.Account.configuration.recipient.capabilities.bank_accounts`, `V2.Core.AccountCreateParams.configuration.recipient.capabilities.bank_accounts`, and `V2.Core.AccountUpdateParams.configuration.recipient.capabilities.bank_accounts`
  * Add support for `business_demand_deposit_account_fifth_third` on `V2.Core.Account.identity.attestations.terms_of_service`, `V2.Core.AccountCreateParams.identity.attestations.terms_of_service`, and `V2.Core.AccountUpdateParams.identity.attestations.terms_of_service`
  * Add support for `channel` on `V2.Core.ClaimableSandboxCreateParams` and `V2.Core.ClaimableSandbox`
  * ⚠️ Remove support for `app_channel` on `V2.Core.ClaimableSandboxCreateParams` and `V2.Core.ClaimableSandbox`
  * Add support for `return_url` on `V2.Core.ClaimableSandbox.onboarding_link_details`, `V2.Core.ClaimableSandboxCreateParams.onboarding_link_details`, and `V2.Core.ClaimableSandboxRenewOnboardingLinkParams.onboarding_link_details`
  * ⚠️ Change type of `V2.Core.ClaimableSandbox.sandbox_details.api_keys.mcp` from `string` to `an object`
  * ⚠️ Change type of `V2.Core.ClaimableSandbox.sandbox_details.api_keys.publishable` from `string` to `an object`
  * ⚠️ Change type of `V2.Core.ClaimableSandbox.sandbox_details.api_keys.secret` from `string` to `an object`
  * ⚠️ Change `V2.Core.ClaimableSandbox.onboarding_link_details` to be optional
  * ⚠️ Change `V2.Core.ClaimableSandbox.owner_details.app_install_status` to be optional
  * Add support for `custom_payment_method_adapter_degraded` on `V2.Core.Health.AlertHistoryEntry` and `V2.Core.Health.Alert`
  * Add support for new value `custom_payment_method_adapter_degraded` on enums `V2.Core.Health.Alert.type` and `V2.Core.Health.AlertHistoryEntry.type`
  * Add support for `funds_holding_structure` on `V2.MoneyManagement.FinancialAccount.storage` and `V2.MoneyManagement.FinancialAccountCreateParams.storage`
  * Add support for `au_becs_debit` on `V2.MoneyManagement.InboundTransfer.from.payment_method`
  * Add support for new value `tips` on enums `V2.MoneyManagement.OutboundPaymentQuote.estimated_fees[].network_fee_details.network` and `V2.MoneyManagement.PayoutIntent.estimated_fees[].network_fee_details.network`
  * Add support for new value `tips` on enums `V2.MoneyManagement.OutboundPayment.to.payout_method_options.bank_account.preferred_networks`, `V2.MoneyManagement.OutboundPaymentCreateParams.to.payout_method_options.bank_account.preferred_networks`, `V2.MoneyManagement.OutboundPaymentQuote.to.payout_method_options.bank_account.preferred_networks`, `V2.MoneyManagement.OutboundPaymentQuoteCreateParams.to.payout_method_options.bank_account.preferred_networks`, `V2.MoneyManagement.OutboundTransfer.to.payout_method_options.bank_account.preferred_networks`, `V2.MoneyManagement.OutboundTransferCreateParams.to.payout_method_options.bank_account.preferred_networks`, `V2.MoneyManagement.PayoutIntent.to.payout_method_options.bank_account.preferred_networks`, `V2.MoneyManagement.PayoutIntentCreateParams.to.payout_method_options.bank_account.preferred_networks`, and `V2.MoneyManagement.PayoutIntentUpdateParams.to.payout_method_options.bank_account.preferred_networks`
  * Add support for `network` on `V2.MoneyManagement.ReceivedDebit.bank_transfer`
  * Add support for new values `inbound_funding_reversal` and `inbound_funding` on enums `V2.MoneyManagement.Transaction.category` and `V2.MoneyManagement.TransactionEntry.transaction_details.category`
  * Add support for new value `inbound_funding` on enums `V2.MoneyManagement.Transaction.flow.type` and `V2.MoneyManagement.TransactionEntry.transaction_details.flow.type`
  * Add support for `settlement_timing` on `V2.MoneyManagement.FundingIntentUpdateParams`
  * Add support for new value `custom_payment_method_adapter_degraded` on enum `V2.Core.Health.AlertListParams.types`
  * Add support for `include` on `V2.Core.ClaimableSandboxRetrieveParams`
  * Change `V2.Core.ClaimableSandboxRenewOnboardingLinkParams.onboarding_link_details.refresh_url` to be optional
  * ⚠️ Add support for `billing_group` on `V2.Billing.RateCardSubscriptionCreateParams`
  * ⚠️ Remove support for `one_time_fees`, `pricing_lines`, and `pricing_overrides` on `V2.Billing.ContractCreateParams`
  * Add support for new value `now` on enums `V2.Billing.ContractCreateParams.terms[].pricing_override.ends_at.type`, `V2.Billing.ContractCreateParams.terms[].recurring_price.ends_at.type`, `V2.Billing.ContractUpdateParams.actions[].add_term.pricing_override.ends_at.type`, `V2.Billing.ContractUpdateParams.actions[].add_term.recurring_price.ends_at.type`, `V2.Billing.ContractUpdateParams.actions[].update_term.pricing_override.ends_at.type`, and `V2.Billing.ContractUpdateParams.actions[].update_term.recurring_price.ends_at.type`
  * Add support for new value `now` on enums `V2.Billing.ContractCreateParams.terms[].pricing_override.starts_at.type`, `V2.Billing.ContractCreateParams.terms[].recurring_price.starts_at.type`, `V2.Billing.ContractUpdateParams.actions[].add_term.pricing_override.starts_at.type`, `V2.Billing.ContractUpdateParams.actions[].add_term.recurring_price.starts_at.type`, `V2.Billing.ContractUpdateParams.actions[].update_term.pricing_override.starts_at.type`, and `V2.Billing.ContractUpdateParams.actions[].update_term.recurring_price.starts_at.type`
  * Add support for `contract_number` on `V2.Billing.ContractUpdateParams`
  * ⚠️ Remove support for `one_time_fee_actions`, `pricing_line_actions`, and `pricing_override_actions` on `V2.Billing.ContractUpdateParams`
  * ⚠️ Remove support for `cancel_pricing_lines` on `V2.Billing.ContractCancelParams`
  * Add support for new values `business_demand_deposit_account_fifth_third_storage.inbound.usd` and `business_demand_deposit_account_fifth_third_storage.outbound.usd` on enum `EventsV2CoreAccountIncludingConfigurationMoneyManagerCapabilityStatusUpdatedEvent.updated_capability`
  * Add support for new value `bank_accounts.tips` on enum `EventsV2CoreAccountIncludingConfigurationRecipientCapabilityStatusUpdatedEvent.updated_capability`
  * Add support for `charge` on `EventsV2PaymentsOffSessionPaymentAttemptFailedEvent`, `EventsV2PaymentsOffSessionPaymentFailedEvent`, and `EventsV2PaymentsOffSessionPaymentSucceededEvent`
  * Add support for `last_attempt_error` on `EventsV2PaymentsOffSessionPaymentAttemptFailedEvent` and `EventsV2PaymentsOffSessionPaymentFailedEvent`
  * Add support for `payment_attempt_record` on `EventsV2PaymentsOffSessionPaymentSucceededEvent`
  * Add support for event notifications `V2BillingContractTermPricingOverrideEndedEvent`, `V2BillingContractTermPricingOverrideStartedEvent`, `V2BillingContractTermRecurringPriceEndedEvent`, `V2BillingContractTermRecurringPriceStartedEvent`, `V2BillingContractTermScheduledFeeServicePeriodEndedEvent`, and `V2BillingContractTermScheduledFeeServicePeriodStartedEvent` with related object `V2.Billing.ContractTerm`
  * Add support for event notifications `V2CoreHealthCustomPaymentMethodAdapterDegradedFiringEvent` and `V2CoreHealthCustomPaymentMethodAdapterDegradedResolvedEvent`
  * Add support for event notifications `V2SignalsPaymentRetryEvaluationCanceledEvent`, `V2SignalsPaymentRetryEvaluationCompletedEvent`, `V2SignalsPaymentRetryEvaluationCreatedEvent`, `V2SignalsPaymentRetryEvaluationExpiredEvent`, and `V2SignalsPaymentRetryEvaluationUpdatedEvent` with related object `V2.Signals.PaymentRetryEvaluation`
  * ⚠️ Remove support for event notifications `V2BillingCadenceBilledEvent`, `V2BillingCadenceCanceledEvent`, and `V2BillingCadenceCreatedEvent` with related object `V2.Billing.Cadence`
  * ⚠️ Add error type `RateLimitError` on `V2.Core.ClaimableSandbox#create`
  * Add support for error code `scheduled_cancellation_conflicts_with_updated_terms` on `CannotProceedError`

## <a id="23-2-0-alpha-3"></a>23.2.0-alpha.3 - 2026-11-11
* ⚠️ [#2925](https://github.com/stripe/stripe-node/pull/2925) Update generated code <!-- .hark/changes/2026-11-09_stripe-openapi_2861b0e7.change.md -->
  * Add support for new resource `V2.MoneyManagement.SpendingMandate`
  * Add support for `cancel`, `list`, and `retrieve` methods on resource `V2.MoneyManagement.SpendingMandate`
  * Add support for `cardholder_message` on `Charge.payment_method_details.card_present.receipt`, `ConfirmationToken.payment_method_preview.card.generated_from.payment_method_details.card_present.receipt`, `PaymentAttemptRecord.payment_method_details.card_present.receipt`, `PaymentMethod.card.generated_from.payment_method_details.card_present.receipt`, and `PaymentRecord.payment_method_details.card_present.receipt`
  * Add support for `pricing_token` on `Checkout.SessionCreateParams`
  * Add support for `marketing_attributions` on `CustomerUpdateParams`
  * Add support for `fraudulent_selfie` on `Identity.VerificationReport.signals`
  * Add support for `toss_pay` on `Mandate.payment_method_details`, `PaymentMethodConfigurationCreateParams`, `PaymentMethodConfigurationUpdateParams`, `PaymentMethodConfiguration`, and `SetupAttempt.payment_method_details`
  * Add support for `payment_evaluations` on `PaymentAttemptRecordReportAuthenticatedParams`
  * Add support for `three_d_secure` on `PaymentAttemptRecordReportAuthorizedParams.payment_method_details.card`, `PaymentAttemptRecordReportGuaranteedParams.payment_method_details.card`, `PaymentRecordReportPaymentAttemptGuaranteedParams.payment_method_details.card`, `PaymentRecordReportPaymentAttemptParams.payment_method_details.card`, and `PaymentRecordReportPaymentParams.payment_method_details.card`
  * Add support for `wechat_pay_redirect_to_mini_program` on `PaymentIntent.next_action`
  * Add support for `customer_presence` and `payment_type` on `Radar.PaymentEvaluation.payment_details.money_movement_details.sepa_debit` and `Radar.PaymentEvaluationCreateParams.payment_details.money_movement_details.sepa_debit`
  * Add support for `financial_connections` on `SetupIntent.payment_method_options.bacs_debit`, `SetupIntentConfirmParams.payment_method_options.bacs_debit`, `SetupIntentCreateParams.payment_method_options.bacs_debit`, and `SetupIntentUpdateParams.payment_method_options.bacs_debit`
  * Add support for `referral_fee_details` on `SharedPayment.GrantedToken`, `SharedPayment.IssuedTokenCreateParams`, and `SharedPayment.IssuedToken`
  * Add support for new values `stripe_s700_devkit`, `stripe_s710_devkit`, `stripe_t600_devkit`, `verifone_ux700_devkit`, and `verifone_v660p_devkit` on enum `Terminal.ReaderListParams.device_type`
  * Add support for `device_health_details` and `device_health` on `Terminal.Reader`
  * Add support for new values `check_attachment_too_large`, `check_expired`, and `check_undeliverable` on enum `V2.MoneyManagement.OutboundPayment.status_details.failed.reason`
  * Add support for `check_send` on `V2.MoneyManagement.OutboundPayment.to.payout_method_options`, `V2.MoneyManagement.OutboundPayment.tracking_details`, `V2.MoneyManagement.OutboundPaymentCreateParams.to.payout_method_options`, `V2.MoneyManagement.OutboundSetupIntentCreateParams.payout_method_data`, `V2.MoneyManagement.PayoutIntent.to.payout_method_options`, `V2.MoneyManagement.PayoutIntentCreateParams.to.payout_method_options`, `V2.MoneyManagement.PayoutIntentUpdateParams.to.payout_method_options`, and `V2.MoneyManagement.PayoutMethod`
  * Add support for new values `check_attachment_too_large`, `check_expired`, and `check_undeliverable` on enum `V2.MoneyManagement.PayoutIntent.next_action.handle_failure.failure_reason`
  * Add support for new value `check_send` on enums `V2.MoneyManagement.OutboundSetupIntentCreateParams.payout_method_data.type`, `V2.MoneyManagement.OutboundSetupIntentUpdateParams.payout_method_data.type`, and `V2.MoneyManagement.PayoutMethod.type`
  * Add support for `spending_mandate` on `V2.MoneyManagement.ReceivedDebit.bank_transfer` and `V2.MoneyManagement.ReceivedDebitListParams`
  * Add support for event notifications `V2MoneyManagementSpendingMandateCanceledEvent`, `V2MoneyManagementSpendingMandateCreatedEvent`, `V2MoneyManagementSpendingMandateExpiredEvent`, `V2MoneyManagementSpendingMandatePendingCancellationEvent`, and `V2MoneyManagementSpendingMandateUpdatedEvent` with related object `V2.MoneyManagement.SpendingMandate`
  * ⚠️ Add error type `MerchantNotGatedError` on `V2.Core.Vault.NetworkToken#create_from_credential`

## <a id="23-2-0-alpha-2"></a>23.2.0-alpha.2 - 2026-11-05
* ⚠️ [#2917](https://github.com/stripe/stripe-node/pull/2917) Update generated code <!-- .hark/changes/2026-11-06_stripe-openapi_5be68976.change.md -->
  * Add support for new resources `Tax.Certificate`, `Tax.FormCorrection`, `V2.Extend.ObjectDefinitionVersion`, and `V2.Extend.ObjectDefinition`
  * Add support for `create`, `del`, `list`, and `retrieve` methods on resource `Tax.Certificate`
  * Add support for `create` method on resource `Tax.Form`
  * Add support for `list` and `retrieve` methods on resources `V2.Extend.ObjectDefinitionVersion` and `V2.Extend.ObjectDefinition`
  * Add support for `bills`, `financial_account_rewards`, `financial_accounts_transactions`, `financial_accounts`, `network_cost_passthrough_report`, and `recipients_list` on `AccountSessionCreateParams.components`
  * Add support for `business_profile_management` on `AccountSessionCreateParams.components`, `V2.Core.AccountSession.components`, and `V2.Core.AccountSessionCreateParams.components`
  * Add support for `export_tax_transactions`, `product_tax_code_selector`, and `tax_threshold_monitoring` on `AccountSession.components`
  * Add support for `aeon_pay`, `au_pay`, `dbarai`, and `merpay` on `Charge.payment_method_details`, `ConfirmationToken.payment_method_preview`, `ConfirmationTokenCreateParams.testHelpers.payment_method_data`, `PaymentAttemptRecord.payment_method_details`, `PaymentIntentConfirmParams.payment_method_data`, `PaymentIntentCreateParams.payment_method_data`, `PaymentIntentUpdateParams.payment_method_data`, `PaymentMethodCreateParams`, `PaymentMethod`, `PaymentRecord.payment_method_details`, `SetupIntentConfirmParams.payment_method_data`, `SetupIntentCreateParams.payment_method_data`, and `SetupIntentUpdateParams.payment_method_data`
  * Add support for `funding_sources` on `Charge.payment_method_details.card.wallet.link` and `Charge.payment_method_details.link`
  * Add support for `fleet` on `Charge.payment_method_details.card_present`, `ConfirmationToken.payment_method_preview.card.generated_from.payment_method_details.card_present`, `PaymentAttemptRecord.payment_method_details.card_present`, `PaymentMethod.card.generated_from.payment_method_details.card_present`, and `PaymentRecord.payment_method_details.card_present`
  * Add support for `fingerprint` on `Charge.payment_method_details.paypay`, `PaymentAttemptRecord.payment_method_details.paypay`, `PaymentRecord.payment_method_details.paypay`, and `SetupAttempt.payment_method_details.paypay`
  * Add support for `custom_payment_method_options` on `Checkout.SessionCreateParams`
  * Add support for new value `tamara` on enum `Checkout.SessionCreateParams.allowed_payment_method_types`
  * Add support for new value `tamara` on enum `Checkout.SessionCreateParams.excluded_payment_method_types`
  * Add support for `stripe_balance` on `Checkout.Session.payment_method_options` and `Checkout.SessionCreateParams.payment_method_options`
  * Add support for new value `buyer_choice` on enums `Checkout.Session.payment_method_options.acss_debit.mandate_options.transaction_type` and `Checkout.SessionCreateParams.payment_method_options.acss_debit.mandate_options.transaction_type`
  * Add support for new value `instant` on enums `Checkout.Session.payment_method_options.bacs_debit.verification_method`, `Checkout.SessionCreateParams.payment_method_options.bacs_debit.verification_method`, `Invoice.payment_settings.payment_method_options.bacs_debit.verification_method`, `InvoiceCreateParams.payment_settings.payment_method_options.bacs_debit.verification_method`, `InvoiceUpdateParams.payment_settings.payment_method_options.bacs_debit.verification_method`, `PaymentIntent.payment_method_options.bacs_debit.verification_method`, `PaymentIntentConfirmParams.payment_method_options.bacs_debit.verification_method`, `PaymentIntentCreateParams.payment_method_options.bacs_debit.verification_method`, `PaymentIntentUpdateParams.payment_method_options.bacs_debit.verification_method`, `QuotePreviewInvoice.payment_settings.payment_method_options.bacs_debit.verification_method`, `SetupIntent.payment_method_options.bacs_debit.verification_method`, `SetupIntentConfirmParams.payment_method_options.bacs_debit.verification_method`, `SetupIntentCreateParams.payment_method_options.bacs_debit.verification_method`, `SetupIntentUpdateParams.payment_method_options.bacs_debit.verification_method`, `Subscription.payment_settings.payment_method_options.bacs_debit.verification_method`, `SubscriptionCreateParams.payment_settings.payment_method_options.bacs_debit.verification_method`, and `SubscriptionUpdateParams.payment_settings.payment_method_options.bacs_debit.verification_method`
  * Add support for `setup_future_usage` on `Checkout.Session.payment_method_options.paypay` and `Checkout.SessionCreateParams.payment_method_options.paypay`
  * Add support for new values `aeon_pay`, `au_pay`, `dbarai`, and `merpay` on enums `ConfirmationTokenCreateParams.testHelpers.payment_method_data.type`, `PaymentIntentConfirmParams.payment_method_data.type`, `PaymentIntentCreateParams.payment_method_data.type`, `PaymentIntentUpdateParams.payment_method_data.type`, `SetupIntentConfirmParams.payment_method_data.type`, `SetupIntentCreateParams.payment_method_data.type`, and `SetupIntentUpdateParams.payment_method_data.type`
  * Add support for new values `aeon_pay`, `au_pay`, `dbarai`, and `merpay` on enums `ConfirmationToken.payment_method_preview.type` and `PaymentMethod.type`
  * Add support for new values `aeon_pay`, `au_pay`, `dbarai`, and `merpay` on enums `CustomerListPaymentMethodsParams.type`, `PaymentMethodCreateParams.type`, and `PaymentMethodListParams.type`
  * Add support for `reason_details` and `reason` on `CustomerCreateCustomerTaxExemptionParams` and `CustomerTaxExemption`
  * Add support for `tax_code_group` on `CustomerCreateCustomerTaxExemptionParams.us` and `CustomerTaxExemption.us`
  * Change `Dispute.evidence.appeal` to be required
  * Add support for `target_date` on `Invoice.payment_settings.payment_method_options.sepa_debit`, `InvoiceCreateParams.payment_settings.payment_method_options.sepa_debit`, and `InvoiceUpdateParams.payment_settings.payment_method_options.sepa_debit`
  * Change `Issuing.Card.shipping.delivered_at` to be required
  * Change `Issuing.Card.shipping.shipped_at` to be required
  * Add support for `payment_method_details` on `PaymentAttemptRecordReportAuthenticatedParams`
  * Change type of `PaymentAttemptRecordReportGuaranteedParams.payment_method_details.type` and `PaymentRecordReportPaymentAttemptGuaranteedParams.payment_method_details.type` from `literal('card')` to `enum('card'|'us_bank_account')`
  * Add support for `dispute_details` on `PaymentAttemptRecord` and `PaymentRecord`
  * Add support for new values `aeon_pay`, `au_pay`, `dbarai`, and `merpay` on enums `PaymentIntent.allowed_payment_method_types`, `PaymentIntentConfirmParams.allowed_payment_method_types`, `PaymentIntentCreateParams.allowed_payment_method_types`, `PaymentIntentUpdateParams.allowed_payment_method_types`, `SetupIntent.allowed_payment_method_types`, `SetupIntentConfirmParams.allowed_payment_method_types`, `SetupIntentCreateParams.allowed_payment_method_types`, and `SetupIntentUpdateParams.allowed_payment_method_types`
  * Add support for `ev_charging` and `fleet_data` on `PaymentIntentAmountDetailsLineItem.payment_method_options.card_present`, `PaymentIntentCaptureParams.amount_details.line_items[].payment_method_options.card_present`, `PaymentIntentConfirmParams.amount_details.line_items[].payment_method_options.card_present`, `PaymentIntentCreateParams.amount_details.line_items[].payment_method_options.card_present`, `PaymentIntentDecrementAuthorizationParams.amount_details.line_items[].payment_method_options.card_present`, `PaymentIntentIncrementAuthorizationParams.amount_details.line_items[].payment_method_options.card_present`, and `PaymentIntentUpdateParams.amount_details.line_items[].payment_method_options.card_present`
  * Add support for new values `aeon_pay`, `au_pay`, `dbarai`, and `merpay` on enums `PaymentIntent.excluded_payment_method_types`, `PaymentIntentConfirmParams.excluded_payment_method_types`, `PaymentIntentCreateParams.excluded_payment_method_types`, `PaymentIntentUpdateParams.excluded_payment_method_types`, `SetupIntent.excluded_payment_method_types`, `SetupIntentCreateParams.excluded_payment_method_types`, and `SetupIntentUpdateParams.excluded_payment_method_types`
  * Add support for `financial_connections` on `PaymentIntent.payment_method_options.bacs_debit`, `PaymentIntentConfirmParams.payment_method_options.bacs_debit`, `PaymentIntentCreateParams.payment_method_options.bacs_debit`, and `PaymentIntentUpdateParams.payment_method_options.bacs_debit`
  * ⚠️ Remove support for value `on_session` from enums `PaymentIntent.payment_method_options.paypay.setup_future_usage`, `PaymentIntentConfirmParams.payment_method_options.paypay.setup_future_usage`, `PaymentIntentCreateParams.payment_method_options.paypay.setup_future_usage`, and `PaymentIntentUpdateParams.payment_method_options.paypay.setup_future_usage`
  * Add support for `payment_details` on `PaymentIntent.payment_method_options.card_present` and `PaymentIntent.payment_method_options.card`
  * Add support for new value `tamara` on enums `PaymentLink.payment_method_types`, `PaymentLinkCreateParams.payment_method_types`, and `PaymentLinkUpdateParams.payment_method_types`
  * Add support for `rakuten_pay` on `PaymentMethodConfigurationCreateParams`, `PaymentMethodConfigurationUpdateParams`, and `PaymentMethodConfiguration`
  * Add support for `sepa_debit` on `Radar.PaymentEvaluation.payment_details.money_movement_details` and `Radar.PaymentEvaluationCreateParams.payment_details.money_movement_details`
  * Add support for new value `sepa_debit` on enums `Radar.PaymentEvaluation.payment_details.money_movement_details.money_movement_type` and `Radar.PaymentEvaluationCreateParams.payment_details.money_movement_details.money_movement_type`
  * Add support for new value `continue_with_manual_review` on enum `Radar.PaymentEvaluation.recommended_action`
  * Add support for `card_testing` on `Radar.PaymentEvaluation.signals`
  * Add support for `payment_method` on `RefundCreateParams`
  * Add support for new values `aeon_pay`, `au_pay`, `dbarai`, and `merpay` on enum `RefundCreateParams.payment_method_data.type`
  * Add support for `payment_record` on `Refund`
  * Add support for `bizum` and `upi` on `Refund.destination_details`
  * Add support for `tax_invoice_month` on `Reporting.ReportRun.parameters`
  * Add support for `radar_options` on `SetupIntentConfirmParams`, `SetupIntentCreateParams`, and `SetupIntent`
  * Add support for `billing_group` on `SubscriptionCreateParams`, `SubscriptionListParams`, `SubscriptionUpdateParams`, and `Subscription`
  * Add support for `network_details` on `Treasury.InboundTransfer.failure_details`, `Treasury.OutboundPayment.returned_details`, and `Treasury.OutboundTransfer.returned_details`
  * Add support for event notification `V2ExtendObjectDefinitionCreatedEvent` with related object `V2.Extend.ObjectDefinition`
  * Add support for event notification `V2ExtendObjectDefinitionVersionCreatedEvent` with related object `V2.Extend.ObjectDefinitionVersion`

## <a id="23-2-0-alpha-1"></a>23.2.0-alpha.1 - 2026-10-30
This release changes the pinned API version to `2026-10-28.preview`.

* ⚠️ [#2910](https://github.com/stripe/stripe-node/pull/2910) Update generated code <!-- .hark/changes/2026-10-30_stripe-openapi_c2e93f4f.change.md -->
  * Add support for new resources `V2.Billing.ContractTermQuantityChange`, `V2.Billing.ContractTerm`, `V2.Core.AccountSession`, `V2.MoneyManagement.FundingIntent`, `V2.MoneyManagement.InboundFunding`, `V2.MoneyManagement.RewardProgramEnrollment`, `V2.MoneyManagement.RewardProgramRule`, `V2.MoneyManagement.RewardProgram`, and `V2.Risk.Form`
  * ⚠️ Remove support for resource `V2.Risk.Inquiry`
  * Add support for `retrieve` and `update` methods on resource `V2.Risk.Form`
  * Add support for `activate`, `create`, `deactivate`, `list`, and `retrieve` methods on resource `V2.MoneyManagement.RewardProgramEnrollment`
  * Add support for `activate`, `create`, `deactivate`, `list`, `retrieve`, and `update` methods on resources `V2.MoneyManagement.RewardProgramRule` and `V2.MoneyManagement.RewardProgram`
  * Add support for `list` and `retrieve` methods on resource `V2.MoneyManagement.InboundFunding`
  * Add support for `cancel`, `confirm`, `create`, `list`, `retrieve`, and `update` methods on resource `V2.MoneyManagement.FundingIntent`
  * Add support for `create` method on resource `V2.Core.AccountSession`
  * Add support for `list_contract_terms` and `retrieve_contract_term` methods on resource `V2.Billing.ContractTerm`
  * ⚠️ Remove support for `list`, `retrieve`, and `update` methods on resource `V2.Risk.Inquiry`
  * ⚠️ Remove support for `fx_quote` method on resource `V2.MoneyManagement.PayoutIntent`
  * Add support for `reject` and `unreject` methods on resource `V2.Core.Account`
  * Add support for `billing_group` on `Billing.Alert.spend_threshold.filters`, `Billing.AlertCreateParams.spend_threshold.filters`, `Billing.AlertListAlertNotificationsParams`, `Billing.AlertNotification`, and `Billing.AlertTriggered.group_by`
  * Add support for `toss_pay` on `Charge.payment_method_details`, `ConfirmationToken.payment_method_preview`, `ConfirmationTokenCreateParams.testHelpers.payment_method_data`, `PaymentAttemptRecord.payment_method_details`, `PaymentIntent.payment_method_options`, `PaymentIntentConfirmParams.payment_method_data`, `PaymentIntentConfirmParams.payment_method_options`, `PaymentIntentCreateParams.payment_method_data`, `PaymentIntentCreateParams.payment_method_options`, `PaymentIntentUpdateParams.payment_method_data`, `PaymentIntentUpdateParams.payment_method_options`, `PaymentMethodCreateParams`, `PaymentMethod`, `PaymentRecord.payment_method_details`, `SetupIntentConfirmParams.payment_method_data`, `SetupIntentCreateParams.payment_method_data`, and `SetupIntentUpdateParams.payment_method_data`
  * Add support for `mandate` on `Charge.payment_method_details.paypay`, `PaymentAttemptRecord.payment_method_details.paypay`, `PaymentRecord.payment_method_details.paypay`, `Subscription.payment_settings`, `SubscriptionCreateParams.payment_settings`, and `SubscriptionUpdateParams.payment_settings`
  * Add support for `automatic_pass_through_fee` on `Checkout.SessionCreateParams` and `Checkout.Session`
  * Add support for `paypay` on `Checkout.Session.payment_method_options` and `Checkout.SessionCreateParams.payment_method_options`
  * Change `Checkout.SessionCreateParams.marketing_attributions[].ad_conversion` to be optional
  * Add support for `adjustable_quantity` on `Checkout.Session.items[].subscription.items[]`
  * ⚠️ Change `Checkout.Session.marketing_attributions[].ad_conversion` to be optional
  * Add support for `marketing_attributions` on `CustomerCreateParams` and `Customer`
  * Add support for `merchant_of_record` on `PaymentIntent.payment_details.money_services.account_funding`, `PaymentIntentConfirmParams.payment_details.money_services.account_funding`, `PaymentIntentCreateParams.payment_details.money_services.account_funding`, and `PaymentIntentUpdateParams.payment_details.money_services.account_funding`
  * ⚠️ Change type of `Radar.PaymentEvaluation.signals.early_fraud_warning` from `Payment Evaluation Signal` to `Payment Evaluation Signal | null`
  * Change `Radar.PaymentEvaluation.signals.early_fraud_warning` to be required
  * Add support for `payment_method_data` and `payment_method_options` on `RefundCreateParams`
  * Add support for new value `toss_pay` on enum `SetupIntentConfirmParams.allowed_payment_method_types`
  * Add support for `debit_behavior` on `Subscription.payment_settings.payment_method_options.sepa_debit`, `SubscriptionCreateParams.payment_settings.payment_method_options.sepa_debit`, and `SubscriptionUpdateParams.payment_settings.payment_method_options.sepa_debit`
  * Add support for `terms` on `V2.Billing.ContractCancelParams`, `V2.Billing.ContractCreateParams`, and `V2.Billing.Contract`
  * ⚠️ Add support for new value `user_affinity` on enum `V2.Core.AccountEvaluation.evaluations_triggered`
  * ⚠️ Remove support for value `user_merchant_fit` from enum `V2.Core.AccountEvaluation.evaluations_triggered`
  * Add support for `rejection` on `V2.Core.Account`
  * Add support for `alipay_payments`, `scalapay_payments`, and `upi_payments` on `V2.Core.Account.configuration.merchant.capabilities`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities`, and `V2.Core.AccountUpdateParams.configuration.merchant.capabilities`
  * Add support for `inbound_fundings` on `V2.Core.Account.configuration.money_manager.capabilities`, `V2.Core.AccountCreateParams.configuration.money_manager.capabilities`, and `V2.Core.AccountUpdateParams.configuration.money_manager.capabilities`
  * ⚠️ Remove support for `instant` and `sepa_credit` on `V2.Core.Account.configuration.recipient.capabilities.bank_accounts`, `V2.Core.AccountCreateParams.configuration.recipient.capabilities.bank_accounts`, and `V2.Core.AccountUpdateParams.configuration.recipient.capabilities.bank_accounts`
  * Add support for `compression` on `V2.Data.QueryRun.result_options`, `V2.Data.QueryRunCreateParams.result_options`, `V2.Data.ReportRun.result_options`, and `V2.Data.ReportRunCreateParams.result_options`
  * ⚠️ Remove support for `compress_file` on `V2.Data.QueryRun.result_options`, `V2.Data.QueryRunCreateParams.result_options`, `V2.Data.ReportRun.result_options`, and `V2.Data.ReportRunCreateParams.result_options`
  * Add support for `query_errors` on `V2.Data.QueryRun.status_details` and `V2.Data.ReportRun.status_details`
  * Add support for new values `execution_failed` and `resource_limit_exceeded` on enums `V2.Data.QueryRun.status_details.code` and `V2.Data.ReportRun.status_details.code`
  * Add support for `format` on `V2.Data.ReportRun`
  * Add support for `refreshed_at` on `V2.Data.Report`
  * Add support for `schema_name` on `V2.Data.Schema.columns[].foreign_keys_from[]` and `V2.Data.Schema.columns[].foreign_keys_to[]`
  * ⚠️ Remove support for `authentication` and `session_fingerprint` on `V2.Iam.ActivityLog.details.user_access`
  * Add support for `user_agent` on `V2.Iam.ActivityLog.details.user_access.dashboard_client`
  * ⚠️ Remove support for `browser_version`, `browser`, `device_type`, and `os` on `V2.Iam.ActivityLog.details.user_access.dashboard_client`
  * ⚠️ Remove support for `level` on `V2.Iam.ActivityLog.details.user_access.risk`
  * Add support for `reference` on `V2.MoneyManagement.FinancialAddress.bank_account.iban`
  * Add support for new value `sepa` on enums `V2.MoneyManagement.OutboundPayment.to.payout_method_options.bank_account.preferred_networks`, `V2.MoneyManagement.OutboundPaymentCreateParams.to.payout_method_options.bank_account.preferred_networks`, `V2.MoneyManagement.OutboundPaymentQuote.to.payout_method_options.bank_account.preferred_networks`, `V2.MoneyManagement.OutboundPaymentQuoteCreateParams.to.payout_method_options.bank_account.preferred_networks`, `V2.MoneyManagement.OutboundTransfer.to.payout_method_options.bank_account.preferred_networks`, `V2.MoneyManagement.OutboundTransferCreateParams.to.payout_method_options.bank_account.preferred_networks`, `V2.MoneyManagement.PayoutIntent.to.payout_method_options.bank_account.preferred_networks`, `V2.MoneyManagement.PayoutIntentCreateParams.to.payout_method_options.bank_account.preferred_networks`, and `V2.MoneyManagement.PayoutIntentUpdateParams.to.payout_method_options.bank_account.preferred_networks`
  * ⚠️ Change `V2.MoneyManagement.OutboundPayment.to.payout_method_options.bank_account.preferred_networks`, `V2.MoneyManagement.OutboundPaymentQuote.to.payout_method_options.bank_account.preferred_networks`, and `V2.MoneyManagement.PayoutIntent.to.payout_method_options.bank_account.preferred_networks` to be optional
  * Add support for `bank_account`, `card`, `crypto_wallet`, `status`, and `type` on `V2.MoneyManagement.OutboundPayment.tracking_details`
  * Add support for `recipient_verification` on `V2.MoneyManagement.PayoutIntent`
  * Add support for `fields_to_review` on `V2.MoneyManagement.PayoutIntent.next_action.confirm`
  * ⚠️ Add support for new values `payout_method_invalid` and `recipient_capability_not_active` on enum `V2.MoneyManagement.PayoutIntent.next_action.handle_failure.failure_reason`
  * ⚠️ Remove support for value `currency_required` from enum `V2.MoneyManagement.PayoutIntent.next_action.handle_failure.failure_reason`
  * ⚠️ Change `V2.MoneyManagement.PayoutIntent.latest_payout` to be optional
  * ⚠️ Remove support for `ca_bank_account`, `eu_bank_account`, and `mx_bank_account` on `V2.MoneyManagement.ReceivedCredit.bank_transfer`
  * ⚠️ Remove support for `network` on `V2.MoneyManagement.ReceivedCredit.bank_transfer.originating_bank_account.aba`, `V2.MoneyManagement.ReceivedCredit.bank_transfer.originating_bank_account.bre_b`, `V2.MoneyManagement.ReceivedCredit.bank_transfer.originating_bank_account.clabe`, `V2.MoneyManagement.ReceivedCredit.bank_transfer.originating_bank_account.cpa`, `V2.MoneyManagement.ReceivedCredit.bank_transfer.originating_bank_account.iban`, `V2.MoneyManagement.ReceivedCredit.bank_transfer.originating_bank_account.nip`, `V2.MoneyManagement.ReceivedCredit.bank_transfer.originating_bank_account.pix`, and `V2.MoneyManagement.ReceivedCredit.bank_transfer.originating_bank_account.sort_code`
  * Add support for `payout_method`, `recipient`, and `verification_type` on `V2.MoneyManagement.RecipientVerification`
  * ⚠️ Change type of `V2.MoneyManagement.RecipientVerification.consumed_by` from `string` to `an object`
  * Add support for `matched_business_type` and `provided_business_type` on `V2.MoneyManagement.RecipientVerification.match_result_details`
  * ⚠️ Change `V2.MoneyManagement.RecipientVerification.expires_at` to be optional
  * ⚠️ Remove support for value `requires_capture` from enum `V2.Payments.OffSessionPayment.status`
  * Add support for `configuration` on `V2.Provisioning.Resource`
  * Add support for `custom_marketing_action` and `triggering_signal` on `V2.Signals.AccountActivityCreateParams` and `V2.Signals.AccountActivity`
  * Add support for `mfa_challenges` on `V2.Signals.AccountActivity.login_decision` and `V2.Signals.AccountActivityCreateParams.login_decision`
  * Add support for new value `custom_marketing_action` on enums `V2.Signals.AccountActivity.type`, `V2.Signals.AccountActivityCreateParams.type`, and `V2.Signals.AccountEvaluationCreateParams.account_activity_details.data.type`
  * Add support for `user_affinity` on `V2.Signals.AccountEvaluation.evaluated_signals` and `V2.Signals.AccountSignal`
  * ⚠️ Remove support for `user_merchant_fit` on `V2.Signals.AccountEvaluation.evaluated_signals` and `V2.Signals.AccountSignal`
  * ⚠️ Add support for new value `user_affinity` on enum `V2.Signals.AccountEvaluation.pending_signals`
  * ⚠️ Remove support for value `user_merchant_fit` from enum `V2.Signals.AccountEvaluation.pending_signals`
  * ⚠️ Add support for new value `user_affinity` on enums `V2.Signals.AccountEvaluation.requested_signals` and `V2.Signals.AccountEvaluationCreateParams.requested_signals`
  * ⚠️ Remove support for value `user_merchant_fit` from enums `V2.Signals.AccountEvaluation.requested_signals` and `V2.Signals.AccountEvaluationCreateParams.requested_signals`
  * Add support for `additional_details` on `V2.Signals.AccountSignal.customer_risk`
  * ⚠️ Add support for new value `user_affinity` on enums `V2.Signals.AccountSignal.type` and `V2.Signals.AccountSignalListParams.type`
  * ⚠️ Remove support for value `user_merchant_fit` from enums `V2.Signals.AccountSignal.type` and `V2.Signals.AccountSignalListParams.type`
  * Add support for `subscriptions` on `V2.Tax.IntegrationConfigurationUpdateParams` and `V2.Tax.IntegrationConfiguration`
  * Add support for `include` on `V2.Provisioning.ResourceRetrieveParams`
  * Change `V2.MoneyManagement.OutboundPaymentCreateParams.to.payout_method_options.bank_account.preferred_networks`, `V2.MoneyManagement.OutboundPaymentQuoteCreateParams.to.payout_method_options.bank_account.preferred_networks`, `V2.MoneyManagement.PayoutIntentCreateParams.to.payout_method_options.bank_account.preferred_networks`, and `V2.MoneyManagement.PayoutIntentUpdateParams.to.payout_method_options.bank_account.preferred_networks` to be optional
  * ⚠️ Remove support for `amount` and `from` on `V2.MoneyManagement.PayoutIntentUpdateParams`
  * Add support for new value `pln` on enum `V2.MoneyManagement.FinancialAddressCreateParams.bank_account.currency`
  * Add support for `parameters` on `V2.Data.QueryRunCreateParams`
  * Add support for new value `dynamic_cvc` on enum `V2.Core.Vault.NetworkTokenGenerateCryptogramParams.type`
  * ⚠️ Add support for new value `user_affinity` on enum `V2.Core.AccountEvaluationCreateParams.signals`
  * ⚠️ Remove support for value `user_merchant_fit` from enum `V2.Core.AccountEvaluationCreateParams.signals`
  * Add support for new value `terms` on enums `V2.Billing.ContractActivateParams.include`, `V2.Billing.ContractCancelParams.include`, `V2.Billing.ContractCreateParams.include`, `V2.Billing.ContractListParams.include`, `V2.Billing.ContractRetrieveParams.include`, and `V2.Billing.ContractUpdateParams.include`
  * Add support for `actions` on `V2.Billing.ContractUpdateParams`
  * Add support for new values `alipay_payments`, `scalapay_payments`, and `upi_payments` on enum `EventsV2CoreAccountIncludingConfigurationMerchantCapabilityStatusUpdatedEvent.updated_capability`
  * Add support for new value `inbound_fundings.paper_checks` on enum `EventsV2CoreAccountIncludingConfigurationMoneyManagerCapabilityStatusUpdatedEvent.updated_capability`
  * Add support for `severity` on `EventsV2CoreHealthApiErrorFiringEvent`, `EventsV2CoreHealthApiErrorResolvedEvent`, `EventsV2CoreHealthApiLatencyFiringEvent`, `EventsV2CoreHealthApiLatencyResolvedEvent`, `EventsV2CoreHealthAuthorizationRateDropFiringEvent`, `EventsV2CoreHealthAuthorizationRateDropResolvedEvent`, `EventsV2CoreHealthElementsErrorFiringEvent`, `EventsV2CoreHealthElementsErrorResolvedEvent`, `EventsV2CoreHealthFraudRateIncreasedEvent`, `EventsV2CoreHealthInvoiceCountDroppedFiringEvent`, `EventsV2CoreHealthInvoiceCountDroppedResolvedEvent`, `EventsV2CoreHealthIssuingAuthorizationRequestErrorsFiringEvent`, `EventsV2CoreHealthIssuingAuthorizationRequestErrorsResolvedEvent`, `EventsV2CoreHealthIssuingAuthorizationRequestTimeoutFiringEvent`, `EventsV2CoreHealthIssuingAuthorizationRequestTimeoutResolvedEvent`, `EventsV2CoreHealthMeterEventSummariesDelayedFiringEvent`, `EventsV2CoreHealthMeterEventSummariesDelayedResolvedEvent`, `EventsV2CoreHealthMetronomeNotificationLatencyFiringEvent`, `EventsV2CoreHealthMetronomeNotificationLatencyResolvedEvent`, `EventsV2CoreHealthPaymentMethodErrorFiringEvent`, `EventsV2CoreHealthPaymentMethodErrorResolvedEvent`, `EventsV2CoreHealthSepaDebitDelayedFiringEvent`, `EventsV2CoreHealthSepaDebitDelayedResolvedEvent`, `EventsV2CoreHealthTrafficVolumeDropFiringEvent`, `EventsV2CoreHealthTrafficVolumeDropResolvedEvent`, `EventsV2CoreHealthWebhookLatencyFiringEvent`, and `EventsV2CoreHealthWebhookLatencyResolvedEvent`
  * Add support for event notifications `V2BillingContractTermCreatedEvent`, `V2BillingContractTermDeletedEvent`, and `V2BillingContractTermUpdatedEvent` with related object `V2.Billing.ContractTerm`
  * Add support for event notifications `V2MoneyManagementFundingIntentCanceledEvent`, `V2MoneyManagementFundingIntentCreatedEvent`, `V2MoneyManagementFundingIntentProcessingEvent`, `V2MoneyManagementFundingIntentRequiresActionEvent`, `V2MoneyManagementFundingIntentRequiresConfirmationEvent`, `V2MoneyManagementFundingIntentSucceededEvent`, `V2MoneyManagementFundingIntentUpdatedEvent`, and `V2MoneyManagementFundingIntentValidatingEvent` with related object `V2.MoneyManagement.FundingIntent`
  * Add support for event notifications `V2MoneyManagementInboundFundingAvailableEvent`, `V2MoneyManagementInboundFundingCheckFailedEvent`, `V2MoneyManagementInboundFundingCheckProcessingEvent`, `V2MoneyManagementInboundFundingCheckQueuedEvent`, `V2MoneyManagementInboundFundingCheckReturnedEvent`, `V2MoneyManagementInboundFundingCheckSucceededEvent`, `V2MoneyManagementInboundFundingCreatedEvent`, and `V2MoneyManagementInboundFundingUpdatedEvent` with related object `V2.MoneyManagement.InboundFunding`
  * Add support for event notifications `V2MoneyManagementRewardProgramRewardEarnedEvent` and `V2MoneyManagementRewardProgramRewardReversedEvent` with related object `V2.MoneyManagement.RewardProgram`
  * ⚠️ Remove support for event notifications `V2PaymentsOffSessionPaymentAuthorizationAttemptFailedEvent` and `V2PaymentsOffSessionPaymentAuthorizationAttemptStartedEvent` with related object `V2.Payments.OffSessionPayment`
  * Add support for error codes `check_funding_intent_confirmation_method_cannot_be_updated`, `check_funding_intent_details_cannot_be_updated`, `check_funding_intent_too_large`, `funding_intent_cannot_be_canceled`, and `funding_intent_cannot_be_confirmed` on `CannotProceedError`
  * Add support for error code `funding_intent_settlement_timing_not_available_for_account_type` on `FeatureNotEnabledError`

## <a id="23-1-0-alpha-4"></a>23.1.0-alpha.4 - 2026-10-21
* ⚠️ [#2894](https://github.com/stripe/stripe-node/pull/2894) Update generated code <!-- .hark/changes/2026-10-21_stripe-openapi_b7e719c9.change.md -->
  * Add support for new resources `Risk.Form` and `V2.Data.SearchResultList`
  * Add support for `retrieve` and `update` methods on resource `Risk.Form`
  * Add support for `search` method on resource `V2.Data.SearchResultList`
  * Add support for `business_profile_management` and `reporting_chart` on `AccountSession.components`
  * Change type of `AccountSession.components.terminal_hardware_orders` from `ConnectEmbeddedBaseConfig | null` to `ConnectEmbeddedBaseConfig`
  * Change type of `AccountSession.components.terminal_hardware_shop` from `ConnectEmbeddedBaseConfig | null` to `ConnectEmbeddedBaseConfig`
  * Change `AccountSession.components.terminal_hardware_orders` to be required
  * Change `AccountSession.components.terminal_hardware_shop` to be required
  * Add support for `subscription_pause` on `BillingPortal.Configuration.features`
  * Change `BillingPortal.Session.flow.subscription_pause` to be required
  * Add support for new value `mandiri` on enums `Charge.payment_method_details.id_bank_transfer.bank`, `ConfirmationToken.payment_method_preview.id_bank_transfer.bank`, `PaymentAttemptRecord.payment_method_details.id_bank_transfer.bank`, `PaymentMethod.id_bank_transfer.bank`, `PaymentRecord.payment_method_details.id_bank_transfer.bank`, and `SetupAttempt.payment_method_details.id_bank_transfer.bank`
  * Add support for `marketing_attributions` on `Checkout.SessionCreateParams` and `Checkout.Session`
  * Add support for `metronome_commit` on `Checkout.Session.items[]` and `Checkout.SessionCreateParams.items[]`
  * Add support for `adjustable_quantity` on `Checkout.SessionCreateParams.items[].subscription.items[]`
  * Add support for new value `metronome_commit` on enums `Checkout.Session.items[].type` and `Checkout.SessionCreateParams.items[].type`
  * Add support for new values `au_acn`, `au_wpn`, `cz_dic`, `fr_siren`, `fr_siret`, `fr_spi`, `is_kt`, `md_cf`, `mu_vat`, `mz_nuit`, `nz_bn`, `pt_nif`, `sm_coe`, `tt_bir`, and `tt_vat` on enums `Checkout.Session.collected_information.tax_id.type`, `Checkout.Session.customer_details.tax_ids[].type`, `Invoice.customer_tax_ids[].type`, `Order.tax_details.tax_ids[].type`, `QuotePreviewInvoice.customer_tax_ids[].type`, `Tax.Calculation.customer_details.tax_ids[].type`, and `Tax.Transaction.customer_details.tax_ids[].type`
  * Add support for `mandate_options` on `Checkout.Session.payment_method_options.card`
  * ⚠️ Change type of `Dispute.evidence.appeal` from `DisputeAppeal` to `DisputeAppeal | null`
  * Change `Dispute.evidence_details.submission_method` to be required
  * ⚠️ Remove support for value `email` from enums `Identity.VerificationReportListParams.type`, `Identity.VerificationSessionCreateParams.type`, and `Identity.VerificationSessionUpdateParams.type`
  * ⚠️ Remove support for `details` on `Identity.VerificationReport.email`
  * ⚠️ Remove support for value `email` from enums `Identity.VerificationReport.type` and `Identity.VerificationSession.type`
  * Add support for `merchant_amount_exchange_rate` on `Issuing.AuthorizationCaptureParams.testHelpers`, `Issuing.AuthorizationCreateParams.testHelpers`, and `Issuing.TransactionCreateForceCaptureParams.testHelpers`
  * Add support for `type` on `Issuing.AuthorizationCreateParams.testHelpers` and `Issuing.Authorization`
  * Add support for `settlement_details` on `Issuing.AuthorizationCaptureParams.testHelpers` and `Issuing.TransactionCreateForceCaptureParams.testHelpers`
  * ⚠️ Remove support for `healthcare` on `Issuing.AuthorizationCaptureParams.testHelpers.purchase_details`, `Issuing.TransactionCreateForceCaptureParams.testHelpers.purchase_details`, and `Issuing.TransactionCreateUnlinkedRefundParams.testHelpers.purchase_details`
  * Add support for `product_eligibility_inquiry` on `Issuing.Authorization`
  * Add support for `account_tax_ids`, `custom_fields`, `description`, and `footer` on `PaymentLink.subscription_data.invoice_settings`
  * Change type of `Radar.PaymentEvaluation.signals.early_fraud_warning` from `Payment Evaluation Signal | null` to `Payment Evaluation Signal`
  * ⚠️ Change `Radar.PaymentEvaluation.signals.early_fraud_warning` to be optional
  * Add support for `reference_status` and `reference` on `Refund.destination_details.afterpay_clearpay`, `Refund.destination_details.klarna`, and `Refund.destination_details.paypal`
  * Add support for `bw`, `ci`, `gh`, and `mu` on `Tax.Registration.country_options`
  * Add support for new value `account_takeover` on enum `V2.Core.AccountEvaluation.evaluations_triggered`
  * Add support for `czk`, `nok`, `pln`, and `sek` on `V2.Core.Account.configuration.money_manager.capabilities.business_storage.inbound`, `V2.Core.Account.configuration.money_manager.capabilities.business_storage.outbound`, `V2.Core.AccountCreateParams.configuration.money_manager.capabilities.business_storage.inbound`, `V2.Core.AccountCreateParams.configuration.money_manager.capabilities.business_storage.outbound`, `V2.Core.AccountUpdateParams.configuration.money_manager.capabilities.business_storage.inbound`, and `V2.Core.AccountUpdateParams.configuration.money_manager.capabilities.business_storage.outbound`
  * Add support for `stablecoin_custodial` on `V2.Core.Account.configuration.recipient.capabilities.stripe_balance`, `V2.Core.AccountCreateParams.configuration.recipient.capabilities.stripe_balance`, and `V2.Core.AccountUpdateParams.configuration.recipient.capabilities.stripe_balance`
  * Add support for new value `stripe_balance.stablecoin_custodial` on enums `V2.Core.Account.future_requirements.entries[].impact.restricts_capabilities[].capability` and `V2.Core.Account.requirements.entries[].impact.restricts_capabilities[].capability`
  * Add support for `account_takeover_confirmation`, `account_takeover_report`, `credential_change`, `mfa_addition`, and `mfa_removal` on `V2.Signals.AccountActivityCreateParams`, `V2.Signals.AccountActivity`, and `V2.Signals.AccountEvaluationCreateParams.account_activity_details.data`
  * Add support for new values `account_takeover_confirmation`, `account_takeover_mitigation`, `account_takeover_report`, `credential_change`, `mfa_addition`, and `mfa_removal` on enums `V2.Signals.AccountActivity.type`, `V2.Signals.AccountActivityCreateParams.type`, and `V2.Signals.AccountEvaluationCreateParams.account_activity_details.data.type`
  * Add support for `account_takeover` on `V2.Signals.AccountEvaluation.evaluated_signals` and `V2.Signals.AccountSignal`
  * Add support for new value `account_takeover` on enum `V2.Signals.AccountEvaluation.pending_signals`
  * Add support for new value `account_takeover` on enums `V2.Signals.AccountEvaluation.requested_signals` and `V2.Signals.AccountEvaluationCreateParams.requested_signals`
  * Add support for `customer_risk` on `V2.Signals.AccountSignal`
  * Add support for new values `account_takeover` and `customer_risk` on enums `V2.Signals.AccountSignal.type` and `V2.Signals.AccountSignalListParams.type`
  * Add support for new value `account_takeover` on enum `V2.Core.AccountEvaluationCreateParams.signals`
  * Add support for new values `business_storage.inbound.czk`, `business_storage.inbound.nok`, `business_storage.inbound.pln`, `business_storage.inbound.sek`, `business_storage.outbound.czk`, `business_storage.outbound.nok`, `business_storage.outbound.pln`, and `business_storage.outbound.sek` on enum `EventsV2CoreAccountIncludingConfigurationMoneyManagerCapabilityStatusUpdatedEvent.updated_capability`
  * Add support for new value `stripe_balance.stablecoin_custodial` on enum `EventsV2CoreAccountIncludingConfigurationRecipientCapabilityStatusUpdatedEvent.updated_capability`
  * Add support for event notification `V2SignalsAccountSignalCustomerRiskReadyEvent` with related object `V2.Signals.AccountSignal`

## <a id="23-1-0-alpha-3"></a>23.1.0-alpha.3 - 2026-10-14
This release changes the pinned API version to `2026-10-14.preview`.

* Add workload identity authentication for AWS (private preview) <!-- .hark/changes/2026-09-30_markkogan_workload-identity-aws.change.md -->
  - Add `Stripe.forWorkloadIdentity(clientId, provider)` with the `@stripe/workload-identity` package, currently supporting AWS to authenticate using AWS Secure Token Service.
* ⚠️ [#2889](https://github.com/stripe/stripe-node/pull/2889) Update generated code <!-- .hark/changes/2026-10-14_stripe-openapi_9fea6e78.change.md -->
  * ⚠️ Remove support for `capture` method on resource `V2.Payments.OffSessionPayment`
  * ⚠️ Remove support for `acknowledge_confirmation_of_payee` and `initiate_confirmation_of_payee` methods on resource `V2.Core.Vault.GbBankAccount`
  * Add support for `wechat_pay_mobile_web_payments` on `Account.settings`, `AccountCreateParams.settings`, and `AccountUpdateParams.settings`
  * ⚠️ Remove support for `wechat_pay_payments` on `Account.settings`, `AccountCreateParams.settings`, and `AccountUpdateParams.settings`
  * Add support for `settlement_reserved` on `Balance`
  * Change type of `BalanceSettings.payments.default_settlement_currency` from `string | null` to `string`
  * Add support for new value `settlement_reserved` on enum `BalanceTransaction.balance_type`
  * Add support for `carecredit`, `getflex`, and `sezzle` on `Charge.payment_method_details`, `ConfirmationToken.payment_method_preview`, `ConfirmationTokenCreateParams.testHelpers.payment_method_data`, `PaymentAttemptRecord.payment_method_details`, `PaymentIntent.payment_method_options`, `PaymentIntentConfirmParams.payment_method_data`, `PaymentIntentConfirmParams.payment_method_options`, `PaymentIntentCreateParams.payment_method_data`, `PaymentIntentCreateParams.payment_method_options`, `PaymentIntentUpdateParams.payment_method_data`, `PaymentIntentUpdateParams.payment_method_options`, `PaymentMethodCreateParams`, `PaymentMethod`, `PaymentRecord.payment_method_details`, `SetupIntentConfirmParams.payment_method_data`, `SetupIntentCreateParams.payment_method_data`, and `SetupIntentUpdateParams.payment_method_data`
  * Add support for `rakuten_pay` on `Charge.payment_method_details`, `ConfirmationToken.payment_method_preview`, `ConfirmationTokenCreateParams.testHelpers.payment_method_data`, `PaymentAttemptRecord.payment_method_details`, `PaymentIntentConfirmParams.payment_method_data`, `PaymentIntentCreateParams.payment_method_data`, `PaymentIntentUpdateParams.payment_method_data`, `PaymentMethodCreateParams`, `PaymentMethod`, `PaymentRecord.payment_method_details`, `SetupIntentConfirmParams.payment_method_data`, `SetupIntentCreateParams.payment_method_data`, and `SetupIntentUpdateParams.payment_method_data`
  * Add support for new value `auto` on enums `Checkout.Session.payment_method_collection` and `Checkout.SessionCreateParams.payment_method_collection`
  * Add support for `mandate_options` on `Checkout.SessionCreateParams.payment_method_options.card`
  * Change `Checkout.Session.items[].subscription.backdate_start_date` to be required
  * Add support for new values `carecredit`, `getflex`, `rakuten_pay`, and `sezzle` on enums `ConfirmationTokenCreateParams.testHelpers.payment_method_data.type`, `PaymentIntentConfirmParams.payment_method_data.type`, `PaymentIntentCreateParams.payment_method_data.type`, `PaymentIntentUpdateParams.payment_method_data.type`, `SetupIntentConfirmParams.payment_method_data.type`, `SetupIntentCreateParams.payment_method_data.type`, and `SetupIntentUpdateParams.payment_method_data.type`
  * Add support for new values `carecredit`, `getflex`, `rakuten_pay`, and `sezzle` on enums `ConfirmationToken.payment_method_preview.type` and `PaymentMethod.type`
  * Add support for new values `carecredit`, `getflex`, `rakuten_pay`, and `sezzle` on enums `CustomerListPaymentMethodsParams.type`, `PaymentMethodCreateParams.type`, and `PaymentMethodListParams.type`
  * Add support for new values `three_d_secure.authentication.canceled`, `three_d_secure.authentication.challenge_started`, `three_d_secure.authentication.errored`, `three_d_secure.authentication.failed`, `three_d_secure.authentication.requires_challenge`, `three_d_secure.authentication.requires_submission`, and `three_d_secure.authentication.succeeded` on enum `Event.type`
  * Add support for `fraudulent_document` on `Identity.VerificationReport.signals`
  * Add support for new values `carecredit`, `getflex`, `rakuten_pay`, and `sezzle` on enums `PaymentIntent.allowed_payment_method_types`, `PaymentIntentConfirmParams.allowed_payment_method_types`, `PaymentIntentCreateParams.allowed_payment_method_types`, `PaymentIntentUpdateParams.allowed_payment_method_types`, `SetupIntent.allowed_payment_method_types`, `SetupIntentConfirmParams.allowed_payment_method_types`, `SetupIntentCreateParams.allowed_payment_method_types`, and `SetupIntentUpdateParams.allowed_payment_method_types`
  * Add support for new values `carecredit`, `getflex`, `rakuten_pay`, and `sezzle` on enums `PaymentIntent.excluded_payment_method_types`, `PaymentIntentConfirmParams.excluded_payment_method_types`, `PaymentIntentCreateParams.excluded_payment_method_types`, `PaymentIntentUpdateParams.excluded_payment_method_types`, `SetupIntent.excluded_payment_method_types`, `SetupIntentCreateParams.excluded_payment_method_types`, and `SetupIntentUpdateParams.excluded_payment_method_types`
  * Add support for new values `simulated_stripe_t600` and `stripe_t600` on enum `Terminal.ReaderListParams.device_type`
  * Add support for new values `three_d_secure.authentication.canceled`, `three_d_secure.authentication.challenge_started`, `three_d_secure.authentication.errored`, `three_d_secure.authentication.failed`, `three_d_secure.authentication.requires_challenge`, `three_d_secure.authentication.requires_submission`, and `three_d_secure.authentication.succeeded` on enums `WebhookEndpointCreateParams.enabled_events` and `WebhookEndpointUpdateParams.enabled_events`
  * Add support for `contact_email` on `V2.Core.AccountEvaluation.account_data`, `V2.Core.AccountEvaluationCreateParams.account_data`, `V2.Signals.AccountActivity.account_details.data`, `V2.Signals.AccountActivityCreateParams.account_details.data`, `V2.Signals.AccountEvaluation.account_details.data`, and `V2.Signals.AccountEvaluationCreateParams.account_details.data`
  * Add support for new value `user_merchant_fit` on enum `V2.Core.AccountEvaluation.evaluations_triggered`
  * ⚠️ Change type of `V2.Core.Account.identity.individual.additional_addresses[].purpose` and `V2.Core.AccountPerson.additional_addresses[].purpose` from `literal('registered')` to `enum('birthplace'|'registered')`
  * Add support for `bre_b`, `nip`, and `pix` on `V2.MoneyManagement.FinancialAddress.bank_account` and `V2.MoneyManagement.ReceivedCredit.bank_transfer.originating_bank_account`
  * Add support for new value `ousd` on enum `V2.MoneyManagement.FinancialAddress.crypto_wallet.supported_network_details.value.supported_token_currencies`
  * Add support for new values `bre_b`, `nip`, and `pix` on enum `V2.MoneyManagement.ReceivedCredit.bank_transfer.originating_bank_account.type`
  * ⚠️ Remove support for `amount_capturable` on `V2.Payments.OffSessionPayment`
  * ⚠️ Remove support for `capture` on `V2.Payments.OffSessionPaymentCreateParams` and `V2.Payments.OffSessionPayment`
  * Add support for `user_merchant_fit` on `V2.Signals.AccountEvaluation.evaluated_signals` and `V2.Signals.AccountSignal`
  * Add support for new value `user_merchant_fit` on enum `V2.Signals.AccountEvaluation.pending_signals`
  * Add support for new value `user_merchant_fit` on enums `V2.Signals.AccountEvaluation.requested_signals` and `V2.Signals.AccountEvaluationCreateParams.requested_signals`
  * Add support for new value `user_merchant_fit` on enums `V2.Signals.AccountSignal.type` and `V2.Signals.AccountSignalListParams.type`
  * Add support for new values `bre_b` and `pix` on enum `V2.MoneyManagement.FinancialAddressCreditSimulationCreditParams.network`
  * Change type of `V2.Core.AccountCreateParams.identity.individual.additional_addresses[].purpose`, `V2.Core.AccountPersonCreateParams.additional_addresses[].purpose`, `V2.Core.AccountPersonTokenCreateParams.additional_addresses[].purpose`, `V2.Core.AccountPersonUpdateParams.additional_addresses[].purpose`, `V2.Core.AccountTokenCreateParams.identity.individual.additional_addresses[].purpose`, and `V2.Core.AccountUpdateParams.identity.individual.additional_addresses[].purpose` from `literal('registered')` to `enum('birthplace'|'registered')`
  * Add support for new value `user_merchant_fit` on enum `V2.Core.AccountEvaluationCreateParams.signals`
  * Add support for snapshot events `ThreeDSecureAuthenticationCanceledEvent`, `ThreeDSecureAuthenticationChallengeStartedEvent`, `ThreeDSecureAuthenticationErroredEvent`, `ThreeDSecureAuthenticationFailedEvent`, `ThreeDSecureAuthenticationRequiresChallengeEvent`, `ThreeDSecureAuthenticationRequiresSubmissionEvent`, and `ThreeDSecureAuthenticationSucceededEvent` with resource `ThreeDSecure.Authentication`
  * ⚠️ Remove support for event notification `V2PaymentsOffSessionPaymentRequiresCaptureEvent` with related object `V2.Payments.OffSessionPayment`

## <a id="23-1-0-alpha-2"></a>23.1.0-alpha.2 - 2026-10-07
This release changes the pinned API version to `2026-10-07.preview`.

* ⚠️ [#2882](https://github.com/stripe/stripe-node/pull/2882) Update generated code <!-- .hark/changes/2026-10-08_stripe-openapi_0b761770.change.md -->
  * Add support for new resources `Radar.Rule`, `V2.MoneyManagement.FundingSession`, and `V2.MoneyManagement.InboundTransferMandate`
  * Add support for `cancel`, `create`, `list`, and `retrieve` methods on resource `V2.MoneyManagement.InboundTransferMandate`
  * Add support for `create` method on resource `V2.MoneyManagement.FundingSession`
  * Add support for `excluded_payout_destinations` on `AccountUpdateParams.settings.capital`
  * Add support for `wero_payments` on `Account.capabilities`
  * ⚠️ Change type of `Charge.outcome.rule` from `RadarRule` to `Radar.Rule`
  * Add support for new value `ousd` on enums `Charge.payment_method_details.crypto.token_currency`, `PaymentAttemptRecord.payment_method_details.crypto.token_currency`, and `PaymentRecord.payment_method_details.crypto.token_currency`
  * Add support for `location` and `reader` on `Charge.payment_method_details.swish`, `PaymentAttemptRecord.payment_method_details.swish`, and `PaymentRecord.payment_method_details.swish`
  * Add support for `payment_settings` on `Checkout.SessionCreateParams` and `Checkout.Session`
  * Add support for `on_behalf_of` on `Checkout.Session`
  * Add support for new values `fednow` and `rtp` on enum `CustomerCashBalanceTransaction.funded.bank_transfer.us_bank_transfer.network`
  * Add support for `flexible_credential` on `Issuing.Authorization`
  * Add support for `fuels` on `Issuing.Transaction.purchase_details`
  * Add support for `us_bank_account` on `PaymentAttemptRecordReportFailedParams.payment_method_details`, `PaymentRecordReportPaymentAttemptFailedParams.payment_method_details`, `PaymentRecordReportPaymentAttemptParams.payment_method_details`, `PaymentRecordReportPaymentParams.payment_method_details`, `Radar.PaymentEvaluation.payment_details.money_movement_details`, and `Radar.PaymentEvaluationCreateParams.payment_details.money_movement_details`
  * Change type of `PaymentAttemptRecordReportFailedParams.payment_method_details.type` and `PaymentRecordReportPaymentAttemptFailedParams.payment_method_details.type` from `literal('card')` to `enum('card'|'us_bank_account')`
  * Add support for `fleet` on `PaymentIntent.payment_method_options.card_present`, `PaymentIntentConfirmParams.payment_method_options.card_present`, `PaymentIntentCreateParams.payment_method_options.card_present`, and `PaymentIntentUpdateParams.payment_method_options.card_present`
  * Add support for `subscription_reference` on `PaymentIntent.payment_method_options.paypay`, `PaymentIntentConfirmParams.payment_method_options.paypay`, `PaymentIntentCreateParams.payment_method_options.paypay`, and `PaymentIntentUpdateParams.payment_method_options.paypay`
  * Add support for new value `us_bank_account` on enums `PaymentRecordReportPaymentAttemptParams.payment_method_details.type` and `PaymentRecordReportPaymentParams.payment_method_details.type`
  * Add support for `enablement_details` on `QuotePreviewSubscriptionSchedule.default_settings.automatic_tax`, `QuotePreviewSubscriptionSchedule.phases[].automatic_tax`, `Subscription.automatic_tax`, `SubscriptionSchedule.default_settings.automatic_tax`, and `SubscriptionSchedule.phases[].automatic_tax`
  * Change type of `Radar.PaymentEvaluationCreateParams.payment_details.money_movement_details.money_movement_type` from `literal('card')` to `enum('card'|'us_bank_account')`
  * Add support for `rules` on `Radar.PaymentEvaluation`
  * ⚠️ Change type of `Radar.PaymentEvaluation.payment_details.money_movement_details.money_movement_type` from `literal('card')` to `enum('card'|'us_bank_account')`
  * Add support for new values `request_three_d_secure` and `reroute` on enum `Radar.PaymentEvaluation.recommended_action`
  * Add support for `bank_initiated_return` on `Radar.PaymentEvaluation.signals`
  * Add support for new value `hour` on enums `SharedPayment.GrantedToken.usage_limits.recurring.interval`, `SharedPayment.GrantedTokenCreateParams.testHelpers.usage_limits.recurring.interval`, `SharedPayment.IssuedToken.usage_limits.recurring.interval`, and `SharedPayment.IssuedTokenCreateParams.usage_limits.recurring.interval`
  * Add support for new values `digital_excise_tax` and `utility_users_tax` on enums `Tax.Registration.country_options.us.type` and `Tax.RegistrationCreateParams.country_options.us.type`
  * Add support for `utility_users_tax` on `Tax.Registration.country_options.us`
  * Add support for `enable_customer_cancellation` on `Terminal.ReaderActivateGiftCardParams`, `Terminal.ReaderCashoutGiftCardParams`, `Terminal.ReaderCheckGiftCardBalanceParams`, and `Terminal.ReaderReloadGiftCardParams`
  * Add support for `vipps_payments` on `V2.Core.Account.configuration.merchant.capabilities`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities`, and `V2.Core.AccountUpdateParams.configuration.merchant.capabilities`
  * Add support for `business_custodial_storage` on `V2.Core.Account.configuration.money_manager.capabilities`, `V2.Core.AccountCreateParams.configuration.money_manager.capabilities`, and `V2.Core.AccountUpdateParams.configuration.money_manager.capabilities`
  * Add support for `offramp` and `onramp` on `V2.Core.Account.configuration.money_manager.capabilities.outbound_payments`, `V2.Core.Account.configuration.money_manager.capabilities.outbound_transfers`, `V2.Core.Account.configuration.money_manager.capabilities.received_credits`, `V2.Core.AccountCreateParams.configuration.money_manager.capabilities.outbound_payments`, `V2.Core.AccountCreateParams.configuration.money_manager.capabilities.outbound_transfers`, `V2.Core.AccountCreateParams.configuration.money_manager.capabilities.received_credits`, `V2.Core.AccountUpdateParams.configuration.money_manager.capabilities.outbound_payments`, `V2.Core.AccountUpdateParams.configuration.money_manager.capabilities.outbound_transfers`, and `V2.Core.AccountUpdateParams.configuration.money_manager.capabilities.received_credits`
  * Add support for `pix` on `V2.Core.Account.configuration.recipient.capabilities`, `V2.Core.AccountCreateParams.configuration.recipient.capabilities`, `V2.Core.AccountUpdateParams.configuration.recipient.capabilities`, `V2.MoneyManagement.OutboundSetupIntentCreateParams.payout_method_data`, and `V2.MoneyManagement.PayoutMethod`
  * ⚠️ Add support for new value `pix` on enum `V2.Core.Account.configuration.recipient.default_outbound_destination.type`
  * Add support for new values `pix` and `vipps_payments` on enums `V2.Core.Account.future_requirements.entries[].impact.restricts_capabilities[].capability` and `V2.Core.Account.requirements.entries[].impact.restricts_capabilities[].capability`
  * Add support for `account` on `V2.MoneyManagement.FinancialAddressCreateParams`, `V2.MoneyManagement.FinancialAddressListParams`, and `V2.MoneyManagement.FinancialAddress`
  * Add support for new values `bre_b`, `nip`, and `pix` on enum `V2.MoneyManagement.FinancialAddress.bank_account.type`
  * Add support for `supported_network_details` on `V2.MoneyManagement.FinancialAddress.crypto_wallet`
  * Add support for new value `bitcoin` on enums `V2.MoneyManagement.FinancialAddress.crypto_wallet.network`, `V2.MoneyManagement.FinancialAddressCreateParams.crypto_wallet.network`, and `V2.MoneyManagement.ReceivedCredit.crypto_wallet_transfer.crypto_wallet.network`
  * Add support for `network_details` on `V2.MoneyManagement.InboundTransferCreateParams` and `V2.MoneyManagement.InboundTransfer`
  * Add support for `bacs_debit` on `V2.MoneyManagement.InboundTransfer.from.payment_method`
  * Add support for new value `pix` on enums `V2.MoneyManagement.OutboundSetupIntentCreateParams.payout_method_data.type`, `V2.MoneyManagement.OutboundSetupIntentUpdateParams.payout_method_data.type`, and `V2.MoneyManagement.PayoutMethod.type`
  * Add support for `bic` on `V2.MoneyManagement.ReceivedCredit.bank_transfer.originating_bank_account.aba` and `V2.MoneyManagement.ReceivedCredit.bank_transfer.originating_bank_account.sort_code`
  * Add support for `originating_crypto_wallet`, `token_currency`, and `transaction_hash` on `V2.MoneyManagement.ReceivedCredit.crypto_wallet_transfer`
  * Add support for `invoices` on `V2.Tax.IntegrationConfigurationUpdateParams` and `V2.Tax.IntegrationConfiguration`
  * ⚠️ Remove support for `account` on `V2.Risk.InquiryListParams`
  * Add support for new values `brl`, `cop`, and `ngn` on enum `V2.MoneyManagement.FinancialAddressCreateParams.bank_account.currency`
  * Add support for `customer` and `subscription` on `EventsV1InvoiceUpcomingEvent`
  * Add support for new value `vipps_payments` on enum `EventsV2CoreAccountIncludingConfigurationMerchantCapabilityStatusUpdatedEvent.updated_capability`
  * Add support for new values `business_custodial_storage.inbound.ousd`, `business_custodial_storage.inbound.usdc`, `business_custodial_storage.outbound.ousd`, `business_custodial_storage.outbound.usdc`, `outbound_payments.offramp.bank_accounts.brl`, `outbound_payments.offramp.bank_accounts.cop`, `outbound_payments.offramp.bank_accounts.eur`, `outbound_payments.offramp.bank_accounts.gbp`, `outbound_payments.offramp.bank_accounts.mxn`, `outbound_payments.offramp.bank_accounts.usd`, `outbound_payments.onramp.crypto_wallets.brl`, `outbound_payments.onramp.crypto_wallets.cop`, `outbound_payments.onramp.crypto_wallets.eur`, `outbound_payments.onramp.crypto_wallets.gbp`, `outbound_payments.onramp.crypto_wallets.mxn`, `outbound_payments.onramp.crypto_wallets.usd`, `outbound_transfers.offramp.bank_accounts.brl`, `outbound_transfers.offramp.bank_accounts.cop`, `outbound_transfers.offramp.bank_accounts.eur`, `outbound_transfers.offramp.bank_accounts.gbp`, `outbound_transfers.offramp.bank_accounts.mxn`, `outbound_transfers.offramp.bank_accounts.usd`, `outbound_transfers.onramp.crypto_wallets.brl`, `outbound_transfers.onramp.crypto_wallets.cop`, `outbound_transfers.onramp.crypto_wallets.eur`, `outbound_transfers.onramp.crypto_wallets.gbp`, `outbound_transfers.onramp.crypto_wallets.mxn`, `outbound_transfers.onramp.crypto_wallets.usd`, `received_credits.offramp.bank_accounts.brl`, `received_credits.offramp.bank_accounts.cop`, `received_credits.offramp.bank_accounts.eur`, `received_credits.offramp.bank_accounts.gbp`, `received_credits.offramp.bank_accounts.mxn`, `received_credits.offramp.bank_accounts.usd`, `received_credits.onramp.crypto_wallets.brl`, `received_credits.onramp.crypto_wallets.cop`, `received_credits.onramp.crypto_wallets.eur`, `received_credits.onramp.crypto_wallets.gbp`, `received_credits.onramp.crypto_wallets.mxn`, and `received_credits.onramp.crypto_wallets.usd` on enum `EventsV2CoreAccountIncludingConfigurationMoneyManagerCapabilityStatusUpdatedEvent.updated_capability`
  * Add support for new value `pix` on enum `EventsV2CoreAccountIncludingConfigurationRecipientCapabilityStatusUpdatedEvent.updated_capability`
  * Add support for event notifications `V2MoneyManagementInboundTransferMandateActivatedEvent`, `V2MoneyManagementInboundTransferMandateCreatedEvent`, `V2MoneyManagementInboundTransferMandateExpiredEvent`, `V2MoneyManagementInboundTransferMandateRefusedEvent`, and `V2MoneyManagementInboundTransferMandateRevokedEvent` with related object `V2.MoneyManagement.InboundTransferMandate`
  * Add support for error code `service_unavailable` on `ServiceUnavailableError`

## <a id="23-1-0-alpha-1"></a>23.1.0-alpha.1 - 2026-09-30
This release changes the pinned API version to `2026-09-30.preview`.

* [#2877](https://github.com/stripe/stripe-node/pull/2877) Update generated code <!-- .hark/changes/2026-09-30_stripe-openapi_2c0ab698.change.md -->
  * Release specs are identical.
* ⚠️ [#2863](https://github.com/stripe/stripe-node/pull/2863) Update generated code <!-- .hark/changes/2026-09-30_stripe-openapi_421b61cb.change.md -->
  * Add support for new resources `V2.Data.QueryRun`, `V2.Data.ReportRun`, `V2.Data.Report`, `V2.Data.Schema`, `V2.MoneyManagement.EarnedCreditSimulation`, `V2.MoneyManagement.EarnedCredit`, and `V2.Provisioning.ResourceAccessConfiguration`
  * Add support for `earned_credits` method on resource `V2.MoneyManagement.EarnedCreditSimulation`
  * Add support for `list` and `retrieve` methods on resources `V2.Data.Report`, `V2.Data.Schema`, and `V2.MoneyManagement.EarnedCredit`
  * Add support for `create` and `retrieve` methods on resources `V2.Data.QueryRun` and `V2.Data.ReportRun`
  * Add support for `reveal_access_configuration` method on resource `V2.Provisioning.Resource`
  * Add support for `refresh_regulatory_receipt` method on resource `V2.MoneyManagement.Transaction`
  * Add support for `capital_financing_manual_payment` on `AccountSessionCreateParams.components`
  * ⚠️ Remove support for `authorized_content_security_policy`, `authorized_endpoints`, `authorized_permissions`, and `state` on `Apps.Install`
  * ⚠️ Change type of `Apps.Install.channel` from `string` to `enum`
  * Change type of `Apps.Install.content_security_policy_granted` from `AppServiceResourceInstallContentSecurityPolicy | null` to `AppServiceResourceInstallContentSecurityPolicy`
  * Change type of `Apps.Install.endpoints_granted` from `array(string) | null` to `array(string)`
  * Change type of `Apps.Install.permissions_granted` from `array(string) | null` to `array(string)`
  * Change type of `Apps.Install.status` from `enum | null` to `enum`
  * Add support for `financing_documents` on `Capital.FinancingOffer`
  * Add support for `enabled_payment_types` and `overdue_amount` on `Capital.FinancingSummary.details`
  * Add support for `card_account_update` on `Charge.payment_method_details.card`
  * Add support for `on_behalf_of` on `Checkout.SessionCreateParams`
  * Add support for `billing_cycle_anchor` on `Checkout.Session.items[].subscription.trial_settings.end_behavior`, `Checkout.SessionCreateParams.items[].subscription.trial_settings.end_behavior`, `Checkout.SessionCreateParams.subscription_data.trial_settings.end_behavior`, `PaymentLink.subscription_data.trial_settings.end_behavior`, `PaymentLinkCreateParams.subscription_data.trial_settings.end_behavior`, and `PaymentLinkUpdateParams.subscription_data.trial_settings.end_behavior`
  * Add support for `payment_method_preselect` on `Checkout.Session.saved_payment_method_options` and `Checkout.SessionCreateParams.saved_payment_method_options`
  * Add support for `es` on `CustomerCreateCustomerTaxExemptionParams` and `CustomerTaxExemption`
  * ⚠️ Remove support for `financial_activity` on `FinancialConnections.Transaction.classifications[]`
  * Add support for `enablement_details` on `Invoice.automatic_tax` and `QuotePreviewInvoice.automatic_tax`
  * Add support for new value `squads` on enums `Issuing.Card.crypto_wallet.type` and `Issuing.CardCreateParams.crypto_wallet.type`
  * Add support for new value `rerouted` on enums `PaymentAttemptRecordReportCanceledParams.reason`, `PaymentRecordReportPaymentAttemptCanceledParams.reason`, `PaymentRecordReportPaymentAttemptParams.canceled.reason`, and `PaymentRecordReportPaymentParams.canceled.reason`
  * Add support for `return_code` on `PaymentAttemptRecord.payment_method_details.us_bank_account` and `PaymentRecord.payment_method_details.us_bank_account`
  * Add support for `request_card_account_update` on `PaymentIntent.payment_method_options.card`, `PaymentIntentConfirmParams.payment_method_options.card`, `PaymentIntentCreateParams.payment_method_options.card`, and `PaymentIntentUpdateParams.payment_method_options.card`
  * ⚠️ Remove support for `name` on `ProductCatalog.TrialOffer`
  * ⚠️ Change type of `Radar.PaymentEvaluation.signals.early_fraud_warning.score` and `Radar.PaymentEvaluation.signals.fraudulent_dispute.score` from `number` to `number | null`
  * Add support for `status` on `Tax.FormListParams` and `Tax.Form`
  * Add support for `card_not_present_transactions`, `gross_amount_of_transactions_decimal`, `monthly_volumes`, `payment_transactions_count`, and `state_income_tax_withheld` on `Tax.Form.us_1099_k`
  * Add support for `cash_tips`, `currency`, and `federal_income_tax_withheld` on `Tax.Form.us_1099_k`, `Tax.Form.us_1099_misc`, and `Tax.Form.us_1099_nec`
  * Add support for `crop_insurance_proceeds`, `direct_sales_for_resale`, `excess_golden_parachute_payments`, `fatca_filing_required`, `fish_purchased_for_resale`, `fishing_boat_proceeds`, `gross_proceeds_paid_to_an_attorney`, `medical_and_health_care_payments`, `nonqualified_deferred_compensation`, `other_income`, `rents`, `royalties`, `section_409a_deferrals`, and `substitute_payments` on `Tax.Form.us_1099_misc`
  * Add support for `overtime_compensation`, `state_income`, and `state_tax_withheld` on `Tax.Form.us_1099_misc` and `Tax.Form.us_1099_nec`
  * Add support for `direct_sales_indicator`, `fatca_filing_requirement`, and `nonemployee_compensation` on `Tax.Form.us_1099_nec`
  * ⚠️ Remove support for `tamper_state` on `Terminal.ReaderListParams`
  * ⚠️ Remove support for `configurations` on `V2.Core.AccountLink.use_case.recipient_onboarding`, `V2.Core.AccountLink.use_case.recipient_update`, `V2.Core.AccountLinkCreateParams.use_case.recipient_onboarding`, and `V2.Core.AccountLinkCreateParams.use_case.recipient_update`
  * ⚠️ Add support for new value `rejected` on enums `V2.Core.Account.configuration.card_creator.capabilities.commercial.celtic.charge_card.status`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.celtic.spend_card.status`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.cross_river_bank.charge_card.status`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.cross_river_bank.prepaid_card.status`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.cross_river_bank.spend_card.status`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.fifth_third.charge_card.status`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.lead.prepaid_card.status`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.stripe.charge_card.status`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.stripe.prepaid_card.status`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.stripe.spend_card.status`, `V2.Core.Account.configuration.card_creator.capabilities.consumer.celtic.revolving_credit_card.status`, `V2.Core.Account.configuration.card_creator.capabilities.consumer.cross_river_bank.prepaid_card.status`, `V2.Core.Account.configuration.card_creator.capabilities.consumer.lead.debit_card.status`, `V2.Core.Account.configuration.card_creator.capabilities.consumer.lead.prepaid_card.status`, `V2.Core.Account.configuration.developer.capabilities.projects.status`, `V2.Core.Account.configuration.merchant.capabilities.blik_recurring_payments.status`, `V2.Core.Account.configuration.money_manager.capabilities.business_storage.inbound.usdc.status`, `V2.Core.Account.configuration.money_manager.capabilities.business_storage.outbound.usdc.status`, `V2.Core.Account.configuration.money_manager.capabilities.consumer_storage.inbound.usd.status`, `V2.Core.Account.configuration.money_manager.capabilities.consumer_storage.inbound.usdc.status`, `V2.Core.Account.configuration.money_manager.capabilities.consumer_storage.outbound.usd.status`, `V2.Core.Account.configuration.money_manager.capabilities.consumer_storage.outbound.usdc.status`, `V2.Core.Account.configuration.money_manager.capabilities.outbound_payments.crypto_wallets.status`, `V2.Core.Account.configuration.money_manager.capabilities.outbound_payments.paper_checks.status`, `V2.Core.Account.configuration.money_manager.capabilities.outbound_transfers.crypto_wallets.status`, `V2.Core.Account.configuration.money_manager.capabilities.received_credits.crypto_wallets.status`, `V2.Core.Account.configuration.recipient.capabilities.bank_accounts.ach.status`, `V2.Core.Account.configuration.recipient.capabilities.bank_accounts.becs.status`, `V2.Core.Account.configuration.recipient.capabilities.bank_accounts.eft.status`, `V2.Core.Account.configuration.recipient.capabilities.bank_accounts.fedwire.status`, `V2.Core.Account.configuration.recipient.capabilities.bank_accounts.fps.status`, `V2.Core.Account.configuration.recipient.capabilities.bank_accounts.instant.status`, `V2.Core.Account.configuration.recipient.capabilities.bank_accounts.npp.status`, `V2.Core.Account.configuration.recipient.capabilities.bank_accounts.rtp.status`, `V2.Core.Account.configuration.recipient.capabilities.bank_accounts.sepa_credit.status`, `V2.Core.Account.configuration.recipient.capabilities.bank_accounts.sepa_instant.status`, `V2.Core.Account.configuration.recipient.capabilities.bank_accounts.swift.status`, `V2.Core.Account.configuration.recipient.capabilities.crypto_wallets.status`, and `V2.Core.Account.configuration.recipient.capabilities.paper_checks.status`
  * ⚠️ Add support for new values `rejected_fraud`, `rejected_incomplete_verification`, `rejected_listed`, `rejected_other`, `rejected_platform_fraud`, `rejected_platform_other`, `rejected_platform_terms_of_service`, and `rejected_terms_of_service` on enums `V2.Core.Account.configuration.card_creator.capabilities.commercial.celtic.charge_card.status_details[].code`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.celtic.spend_card.status_details[].code`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.cross_river_bank.charge_card.status_details[].code`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.cross_river_bank.prepaid_card.status_details[].code`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.cross_river_bank.spend_card.status_details[].code`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.fifth_third.charge_card.status_details[].code`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.lead.prepaid_card.status_details[].code`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.stripe.charge_card.status_details[].code`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.stripe.prepaid_card.status_details[].code`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.stripe.spend_card.status_details[].code`, `V2.Core.Account.configuration.card_creator.capabilities.consumer.celtic.revolving_credit_card.status_details[].code`, `V2.Core.Account.configuration.card_creator.capabilities.consumer.cross_river_bank.prepaid_card.status_details[].code`, `V2.Core.Account.configuration.card_creator.capabilities.consumer.lead.debit_card.status_details[].code`, `V2.Core.Account.configuration.card_creator.capabilities.consumer.lead.prepaid_card.status_details[].code`, `V2.Core.Account.configuration.developer.capabilities.projects.status_details[].code`, `V2.Core.Account.configuration.merchant.capabilities.blik_recurring_payments.status_details[].code`, `V2.Core.Account.configuration.money_manager.capabilities.business_storage.inbound.usdc.status_details[].code`, `V2.Core.Account.configuration.money_manager.capabilities.business_storage.outbound.usdc.status_details[].code`, `V2.Core.Account.configuration.money_manager.capabilities.consumer_storage.inbound.usd.status_details[].code`, `V2.Core.Account.configuration.money_manager.capabilities.consumer_storage.inbound.usdc.status_details[].code`, `V2.Core.Account.configuration.money_manager.capabilities.consumer_storage.outbound.usd.status_details[].code`, `V2.Core.Account.configuration.money_manager.capabilities.consumer_storage.outbound.usdc.status_details[].code`, `V2.Core.Account.configuration.money_manager.capabilities.outbound_payments.crypto_wallets.status_details[].code`, `V2.Core.Account.configuration.money_manager.capabilities.outbound_payments.paper_checks.status_details[].code`, `V2.Core.Account.configuration.money_manager.capabilities.outbound_transfers.crypto_wallets.status_details[].code`, `V2.Core.Account.configuration.money_manager.capabilities.received_credits.crypto_wallets.status_details[].code`, `V2.Core.Account.configuration.recipient.capabilities.bank_accounts.ach.status_details[].code`, `V2.Core.Account.configuration.recipient.capabilities.bank_accounts.becs.status_details[].code`, `V2.Core.Account.configuration.recipient.capabilities.bank_accounts.eft.status_details[].code`, `V2.Core.Account.configuration.recipient.capabilities.bank_accounts.fedwire.status_details[].code`, `V2.Core.Account.configuration.recipient.capabilities.bank_accounts.fps.status_details[].code`, `V2.Core.Account.configuration.recipient.capabilities.bank_accounts.instant.status_details[].code`, `V2.Core.Account.configuration.recipient.capabilities.bank_accounts.npp.status_details[].code`, `V2.Core.Account.configuration.recipient.capabilities.bank_accounts.rtp.status_details[].code`, `V2.Core.Account.configuration.recipient.capabilities.bank_accounts.sepa_credit.status_details[].code`, `V2.Core.Account.configuration.recipient.capabilities.bank_accounts.sepa_instant.status_details[].code`, `V2.Core.Account.configuration.recipient.capabilities.bank_accounts.swift.status_details[].code`, `V2.Core.Account.configuration.recipient.capabilities.crypto_wallets.status_details[].code`, and `V2.Core.Account.configuration.recipient.capabilities.paper_checks.status_details[].code`
  * Add support for `ousd` on `V2.Core.Account.configuration.money_manager.capabilities.business_storage.inbound`, `V2.Core.Account.configuration.money_manager.capabilities.business_storage.outbound`, `V2.Core.AccountCreateParams.configuration.money_manager.capabilities.business_storage.inbound`, `V2.Core.AccountCreateParams.configuration.money_manager.capabilities.business_storage.outbound`, `V2.Core.AccountUpdateParams.configuration.money_manager.capabilities.business_storage.inbound`, and `V2.Core.AccountUpdateParams.configuration.money_manager.capabilities.business_storage.outbound`
  * Add support for `origin` on `V2.Core.Vault.NetworkToken`
  * Add support for new values `account_security`, `authentication`, `issuing`, `payout`, `scim`, `sso`, and `user_profile` on enum `V2.Iam.ActivityLog.details.type`
  * Add support for `bic` on `V2.MoneyManagement.FinancialAddress.bank_account.aba`, `V2.MoneyManagement.FinancialAddress.bank_account.cpa`, `V2.MoneyManagement.FinancialAddress.bank_account.iban`, and `V2.MoneyManagement.FinancialAddress.bank_account.sort_code`
  * Add support for `iban` on `V2.MoneyManagement.FinancialAddress.bank_account.sort_code`
  * Add support for `statement_descriptor` on `V2.MoneyManagement.InboundTransferCreateParams` and `V2.MoneyManagement.InboundTransfer`
  * Add support for `network_fee_details` on `V2.MoneyManagement.PayoutIntent.estimated_fees[]`
  * Add support for new value `network_fee` on enum `V2.MoneyManagement.PayoutIntent.estimated_fees[].type`
  * ⚠️ Remove support for `archived` on `V2.MoneyManagement.PayoutMethod.crypto_wallet`
  * Add support for new value `swift` on enums `V2.MoneyManagement.ReceivedCredit.bank_transfer.ca_bank_account.network` and `V2.MoneyManagement.ReceivedCredit.bank_transfer.originating_bank_account.cpa.network`
  * Add support for new value `swift` on enums `V2.MoneyManagement.ReceivedCredit.bank_transfer.gb_bank_account.network` and `V2.MoneyManagement.ReceivedCredit.bank_transfer.originating_bank_account.sort_code.network`
  * Add support for new value `swift` on enums `V2.MoneyManagement.ReceivedCredit.bank_transfer.originating_bank_account.aba.network` and `V2.MoneyManagement.ReceivedCredit.bank_transfer.us_bank_account.network`
  * Add support for new value `swift` on enums `V2.MoneyManagement.ReceivedCredit.bank_transfer.originating_bank_account.iban.network` and `V2.MoneyManagement.ReceivedCredit.bank_transfer.sepa_bank_account.network`
  * Add support for `network_details` on `V2.MoneyManagement.ReceivedDebit.bank_transfer`
  * Add support for new value `earned_credit` on enums `V2.MoneyManagement.Transaction.category` and `V2.MoneyManagement.TransactionEntry.transaction_details.category`
  * Add support for `earned_credit` on `V2.MoneyManagement.Transaction.flow` and `V2.MoneyManagement.TransactionEntry.transaction_details.flow`
  * Add support for new value `earned_credit` on enums `V2.MoneyManagement.Transaction.flow.type` and `V2.MoneyManagement.TransactionEntry.transaction_details.flow.type`
  * Add support for `regulatory_receipt` on `V2.MoneyManagement.Transaction`
  * ⚠️ Remove support for `retry_until` on `V2.Payments.OffSessionPayment.retry_details`
  * ⚠️ Remove support for `cvc` on `V2.Payments.OffSessionPaymentCreateParams.payment_method_data.card`
  * Add support for `from_resource` on `V2.MoneyManagement.OutboundSetupIntentCreateParams`
  * Add support for new value `storage.deposit_insurance_eligibility` on enums `V2.MoneyManagement.FinancialAccountListParams.include` and `V2.MoneyManagement.FinancialAccountRetrieveParams.include`
  * Add support for new values `account_security`, `authentication`, `issuing`, `payout`, `scim`, `sso`, and `user_profile` on enum `V2.Iam.ActivityLogListParams.action_groups`
  * Change type of `V2.Core.Vault.NetworkTokenCreateFromCredentialParams.card.origin` and `V2.Core.Vault.NetworkTokenCreateParams.card.origin` from `literal('card_on_file')` to `enum('card_on_file'|'wallet')`
  * Change type of `V2.Core.Vault.NetworkTokenCreateFromCredentialParams.type` and `V2.Core.Vault.NetworkTokenCreateParams.type` from `literal('card')` to `enum('card')`
  * Change type of `V2.Core.Vault.NetworkTokenGenerateCryptogramParams.type` from `literal('token_cryptogram')` to `enum('token_cryptogram')`
  * ⚠️ Change type of `V2.Billing.ContractCreateParams.pricing_lines[].pricing.price_details.pricing_overrides[].overwrite_price.unit_amount`, `V2.Billing.ContractUpdateParams.pricing_line_actions[].add.pricing.price_details.pricing_overrides[].overwrite_price.unit_amount`, and `V2.Billing.ContractUpdateParams.pricing_line_actions[].update.pricing.price_details.pricing_override_actions[].add.overwrite_price.unit_amount` from `string` to `decimal_string`
  * ⚠️ Change type of `V2.Billing.ContractCreateParams.pricing_overrides[].multiply_pricing.factor` from `string` to `decimal_string`
  * Add support for `billing_settings` on `V2.Billing.ContractUpdateParams`
  * Add support for new values `business_storage.inbound.ousd` and `business_storage.outbound.ousd` on enum `EventsV2CoreAccountIncludingConfigurationMoneyManagerCapabilityStatusUpdatedEvent.updated_capability`
  * ⚠️ Remove support for `account`, `evaluated_at`, `fraudulent_merchant`, and `type` on `EventsV2SignalsAccountSignalFraudulentMerchantReadyEvent`
  * Add support for event notifications `V2DataQueryRunCreatedEvent`, `V2DataQueryRunFailedEvent`, `V2DataQueryRunSucceededEvent`, and `V2DataQueryRunUpdatedEvent` with related object `V2.Data.QueryRun`
  * Add support for event notifications `V2DataReportRunCreatedEvent`, `V2DataReportRunFailedEvent`, `V2DataReportRunSucceededEvent`, and `V2DataReportRunUpdatedEvent` with related object `V2.Data.ReportRun`
  * Add support for event notification `V2MoneyManagementEarnedCreditSucceededEvent` with related object `V2.MoneyManagement.EarnedCredit`
  * Add support for error code `contract_test_clock_advancing` on `CannotProceedError`

## <a id="22-7-0-alpha-5"></a>22.7.0-alpha.5 - 2026-09-23
This release changes the pinned API version to `2026-09-23.preview`.

* ⚠️ [#2854](https://github.com/stripe/stripe-node/pull/2854) Update generated code <!-- .hark/changes/2026-09-23_stripe-openapi_633203bf.change.md -->
  * Add support for new resources `FinancialConnections.Consent`, `V2.MoneyManagement.FinancialAccountWalletExportCredentials`, `V2.MoneyManagement.FinancialAccountWalletExport`, `V2.Provisioning.Eligibility`, `V2.Provisioning.PaymentMethodRequest`, `V2.Provisioning.PaymentProfile`, `V2.Provisioning.Project`, `V2.Provisioning.ProviderConnectionRequest`, `V2.Provisioning.ProviderConnection`, `V2.Provisioning.ProviderServiceDetail`, `V2.Provisioning.Provider`, and `V2.Provisioning.Resource`
  * ⚠️ Remove support for resource `Radar.BillingEvaluation`
  * Add support for `create` and `retrieve` methods on resource `FinancialConnections.Consent`
  * ⚠️ Remove support for `create` method on resource `Radar.BillingEvaluation`
  * Add support for `create`, `link`, `remove`, `retrieve`, `rotate_credentials`, `submit_information`, `unlink`, and `update` methods on resource `V2.Provisioning.Resource`
  * Add support for `create`, `retrieve`, and `submit_information` methods on resource `V2.Provisioning.ProviderConnectionRequest`
  * Add support for `list` and `unlink` methods on resource `V2.Provisioning.ProviderConnection`
  * Add support for `create` method on resources `V2.Provisioning.PaymentMethodRequest` and `V2.Provisioning.Project`
  * Add support for `retrieve` and `update_limit` methods on resource `V2.Provisioning.PaymentProfile`
  * Add support for `retrieve` method on resource `V2.Provisioning.Eligibility`
  * Add support for `export_credentials` and `retrieve` methods on resource `V2.MoneyManagement.FinancialAccountWalletExport`
  * Add support for `blik_recurring_payments` on `Account.capabilities`
  * ⚠️ Add support for new values `invalid_address_cmra_address` and `invalid_address_registered_agent_address` on enums `Account.future_requirements.errors[].code`, `Account.requirements.errors[].code`, `BankAccount.future_requirements.errors[].code`, `BankAccount.requirements.errors[].code`, `Capability.future_requirements.errors[].code`, `Capability.requirements.errors[].code`, `Person.future_requirements.errors[].code`, and `Person.requirements.errors[].code`
  * Add support for `capital` on `Account.settings`
  * Change `Account.business_profile.specified_commercial_transactions_act_url` to be required
  * Add support for new values `digital_excise_tax`, `recycling_fee`, and `utility_users_tax` on enums `Tax.Calculation.shipping_cost.tax_breakdown[].tax_rate_details.tax_type`, `Tax.Calculation.tax_breakdown[].tax_rate_details.tax_type`, `Tax.CalculationLineItem.tax_breakdown[].tax_rate_details.tax_type`, and `Tax.Transaction.shipping_cost.tax_breakdown[].tax_rate_details.tax_type`
  * Change type of `Apps.Install.content_security_policy_granted.connect_src` and `Apps.Install.content_security_policy_pending.connect_src` from `array(string) | null` to `array(string)`
  * Change type of `Apps.Install.content_security_policy_granted.image_src` and `Apps.Install.content_security_policy_pending.image_src` from `array(string) | null` to `array(string)`
  * Add support for `payout_method` on `Balance.instant_available[].net_available[]`
  * Add support for `destination_currency` on `BalanceSettingUpdateParams.payments.payouts.automatic_transfer_rules_by_currency.value[]` and `BalanceSettings.payments.payouts.automatic_transfer_rules_by_currency.value[]`
  * Add support for `total_due_amount` on `Capital.FinancingOffer.accepted_terms` and `Capital.FinancingSummary.details`
  * Add support for `incremental_interval_target_amount` and `starts_at` on `Capital.FinancingSummary.details.current_repayment_interval`
  * Add support for `setup_credential_usage` on `Charge.payment_method_details.card`, `PaymentIntent.payment_method_options.card`, and `SetupIntent.payment_method_options.card`
  * Add support for `stored_credential_usage` on `Charge.payment_method_details.card`, `PaymentAttemptRecord.payment_method_details.card`, `PaymentIntent.payment_method_options.card`, and `PaymentRecord.payment_method_details.card`
  * Change `Charge.payment_method_details.card.electronic_commerce_indicator` to be required
  * Add support for `payment_method_options` on `Checkout.SessionApproveParams`
  * Add support for `payment_reservation` on `Checkout.Session`
  * Add support for `custom` on `Checkout.Session.current_attempt.payment_method_details`
  * Change type of `Checkout.Session.items[].subscription` from `PaymentPagesCheckoutSessionSubscription | null` to `PaymentPagesCheckoutSessionSubscription`
  * Add support for `payment_method_preselect` on `CustomerSession.components.payment_element.features` and `CustomerSessionCreateParams.components.payment_element.features`
  * Add support for `bic`, `iban_last4`, and `network` on `CustomerCashBalanceTransaction.funded.bank_transfer.gb_bank_transfer`
  * Add support for new values `apps.install.created`, `apps.install.deleted`, and `apps.install.updated` on enum `Event.type`
  * Add support for new values `expired` and `pending` on enum `FinancialConnections.Account.account_numbers[].status`
  * Add support for `pre_collected_consent` on `FinancialConnections.Session`
  * Add support for `financial_activity` on `FinancialConnections.Transaction.classifications[]`
  * ⚠️ Remove support for `credit` on `FinancialConnections.Transaction.classifications[]`
  * Add support for new value `touch_n_go` on enums `Invoice.payment_settings.payment_method_types`, `InvoiceCreateParams.payment_settings.payment_method_types`, `InvoiceUpdateParams.payment_settings.payment_method_types`, `QuotePreviewInvoice.payment_settings.payment_method_types`, `Subscription.payment_settings.payment_method_types`, `SubscriptionCreateParams.payment_settings.payment_method_types`, and `SubscriptionUpdateParams.payment_settings.payment_method_types`
  * Add support for `fuels` on `Issuing.Authorization`
  * ⚠️ Change type of `Mandate.payment_method_details.blik.type` from `enum('off_session'|'on_session')` to `literal('off_session')`
  * Add support for new values `additive_dosage`, `additized_diesel_2`, `additized_diesel_3`, `air_filter`, `antifreeze`, `automotive_merchandise`, `batteries`, `biodiesel_b100`, `biodiesel_b10`, `biodiesel_b11`, `biodiesel_b15`, `biodiesel_b1`, `biodiesel_b20`, `biodiesel_b2`, `biodiesel_b5`, `biodiesel_b75`, `biodiesel_b99`, `blended_diesel_1_and_2`, `body_work`, `brake_fluid`, `brake_service`, `car_wash`, `def_at_pump`, `e85`, `engine_service`, `ethanol_e16_to_e84`, `exhaust_service`, `federal_tire_excise_tax`, `fuel_additive_treatment`, `fuel_system`, `heating_oil`, `hoses`, `hydrogen_h35`, `hydrogen_h70`, `inspection`, `kerosene_low_sulfur_non_taxable`, `kerosene_low_sulfur`, `kerosene_ultra_low_sulfur_non_taxable`, `kerosene_ultra_low_sulfur`, `labor`, `lamps`, `low_octane_unleaded`, `lube`, `marine_fuel_1`, `marine_fuel_2`, `marine_fuel_3`, `marine_fuel_4`, `marine_fuel_5`, `marine_other`, `mid_plus_2_10`, `mid_plus_2_e15`, `mid_plus_2_reformulated`, `mid_plus_2`, `mid_plus_e10`, `mid_plus_e15`, `mid_plus_reformulated`, `motor_oil`, `off_road_b100`, `off_road_b10`, `off_road_b11`, `off_road_b15`, `off_road_b1`, `off_road_b20`, `off_road_b2`, `off_road_b5`, `off_road_b75`, `off_road_b99`, `off_road_biodiesel`, `off_road_diesel_1`, `off_road_diesel_2`, `off_road_mid_plus_2`, `off_road_mid_plus`, `off_road_premium_diesel_1`, `off_road_premium_diesel_2`, `off_road_premium_super_2`, `off_road_premium_super`, `off_road_regular`, `off_road_renewable_diesel_b6_to_b20`, `off_road_renewable_diesel_r95`, `oil_change`, `oil_filter`, `other_lubricants`, `premium_diesel_2`, `premium_diesel_b20_plus`, `premium_diesel_under_b20`, `premium_super_2_10`, `premium_super_2_e15`, `premium_super_2_reformulated`, `premium_super_2`, `premium_super_e10`, `premium_super_e15`, `premium_super_reformulated`, `racing_fuel`, `recreational_fuel_90_octane`, `regular_diesel_2`, `regular_e10`, `regular_e15`, `regular_reformulated`, `renewable_diesel_b6_to_b20`, `renewable_diesel_r95`, `road_service`, `rv_dump_fee`, `scales`, `service_package`, `synthetic_oil`, `tire_related`, `tire_repair`, `tire_rotation`, `tires`, `toll_payments`, `towing`, `trailer_wash`, `transmission_service`, `truck_tank_cleaning`, `vehicle_glass`, `vehicle_prep`, `vehicle_rental`, `vehicle_work_order`, `washer_fluid`, `white_gas`, and `wipers` on enums `PaymentIntentCaptureParams.amount_details.line_items[].payment_method_options.card.fleet_data.product_type`, `PaymentIntentConfirmParams.amount_details.line_items[].payment_method_options.card.fleet_data.product_type`, `PaymentIntentCreateParams.amount_details.line_items[].payment_method_options.card.fleet_data.product_type`, `PaymentIntentDecrementAuthorizationParams.amount_details.line_items[].payment_method_options.card.fleet_data.product_type`, `PaymentIntentIncrementAuthorizationParams.amount_details.line_items[].payment_method_options.card.fleet_data.product_type`, and `PaymentIntentUpdateParams.amount_details.line_items[].payment_method_options.card.fleet_data.product_type`
  * Add support for `mandate_options` on `PaymentIntent.payment_method_options.blik`
  * ⚠️ Change type of `PaymentIntent.payment_method_options.blik.setup_future_usage` from `literal('none')` to `enum('none'|'off_session')`
  * Add support for `payout_method_options` on `Payout`
  * Add support for new value `rerouted` on enum `Radar.PaymentEvaluation.outcome.type`
  * Add support for `blik` on `SetupAttempt.payment_method_details` and `SetupIntent.payment_method_options`
  * Add support for `cancel_at_period_end` on `Subscription.pending_update`
  * Change `TaxCode.requirements.performance_location` to be required
  * Add support for `tamper_state` on `Terminal.ReaderListParams`
  * Add support for `origin_payment_method_options` on `Treasury.InboundTransferCreateParams`
  * Add support for `ach` on `Treasury.InboundTransfer.origin_payment_method_details.us_bank_account`
  * Add support for new values `apps.install.created`, `apps.install.deleted`, and `apps.install.updated` on enums `WebhookEndpointCreateParams.enabled_events` and `WebhookEndpointUpdateParams.enabled_events`
  * Add support for `collection_status_transitions` and `collection_status` on `V2.Billing.Contract`
  * ⚠️ Change `V2.Billing.Contract.pricing_lines.data[].ends_at`, `V2.Billing.Contract.pricing_lines.data[].pricing.price_details.pricing_overrides.data[].ends_at`, and `V2.Billing.Contract.pricing_overrides.data[].ends_at` to be optional
  * Add support for new value `developer` on enums `EventsV2CoreAccountLinkReturnedEvent.configurations`, `V2.Core.AccountLink.use_case.account_onboarding.configurations`, `V2.Core.AccountLink.use_case.account_update.configurations`, `V2.Core.AccountLinkCreateParams.use_case.account_onboarding.configurations`, and `V2.Core.AccountLinkCreateParams.use_case.account_update.configurations`
  * ⚠️ Add support for new value `developer` on enum `V2.Core.Account.applied_configurations`
  * Add support for `developer` on `V2.Core.Account.configuration`, `V2.Core.AccountCreateParams.configuration`, and `V2.Core.AccountUpdateParams.configuration`
  * ⚠️ Add support for new value `apple_pay` on enum `V2.Core.Account.configuration.recipient.default_outbound_destination.type`
  * Add support for new value `projects` on enums `V2.Core.Account.future_requirements.entries[].impact.restricts_capabilities[].capability` and `V2.Core.Account.requirements.entries[].impact.restricts_capabilities[].capability`
  * Add support for new value `developer` on enums `V2.Core.Account.future_requirements.entries[].impact.restricts_capabilities[].configuration` and `V2.Core.Account.requirements.entries[].impact.restricts_capabilities[].configuration`
  * Add support for `skip_exportable_balances` on `V2.MoneyManagement.FinancialAccount.status_details.closed.forwarding_settings` and `V2.MoneyManagement.FinancialAccountCloseParams.forwarding_settings`
  * Add support for `crypto` on `V2.MoneyManagement.FinancialAccount.storage`, `V2.MoneyManagement.FinancialAccountCreateParams.storage`, and `V2.MoneyManagement.FinancialAccountUpdateParams.storage`
  * Add support for `addenda` on `V2.MoneyManagement.OutboundPayment.to.payout_method_options.bank_account.preferred_network_options.ach`, `V2.MoneyManagement.OutboundPaymentCreateParams.to.payout_method_options.bank_account.preferred_network_options.ach`, `V2.MoneyManagement.OutboundPaymentQuote.to.payout_method_options.bank_account.preferred_network_options.ach`, `V2.MoneyManagement.OutboundPaymentQuoteCreateParams.to.payout_method_options.bank_account.preferred_network_options.ach`, `V2.MoneyManagement.PayoutIntent.to.payout_method_options.bank_account.preferred_network_options.ach`, `V2.MoneyManagement.PayoutIntentCreateParams.to.payout_method_options.bank_account.preferred_network_options.ach`, and `V2.MoneyManagement.PayoutIntentUpdateParams.to.payout_method_options.bank_account.preferred_network_options.ach`
  * Add support for `preferred_network_options` on `V2.MoneyManagement.OutboundTransfer.to.payout_method_options.bank_account` and `V2.MoneyManagement.OutboundTransferCreateParams.to.payout_method_options.bank_account`
  * Add support for `apple_pay` on `V2.MoneyManagement.OutboundSetupIntentCreateParams.payout_method_data` and `V2.MoneyManagement.PayoutMethod`
  * Add support for new value `apple_pay` on enums `V2.MoneyManagement.OutboundSetupIntentCreateParams.payout_method_data.type`, `V2.MoneyManagement.OutboundSetupIntentUpdateParams.payout_method_data.type`, and `V2.MoneyManagement.PayoutMethod.type`
  * Add support for `network_details` on `V2.MoneyManagement.ReceivedCredit.bank_transfer`
  * Add support for new value `crypto_wallet_export` on enums `V2.MoneyManagement.Transaction.category` and `V2.MoneyManagement.TransactionEntry.transaction_details.category`
  * Change type of `V2.MoneyManagement.FinancialAccountListParams.include` and `V2.MoneyManagement.FinancialAccountRetrieveParams.include` from `literal('payments.balance_by_funds_type')` to `enum('payments.balance_by_funds_type'|'storage.crypto')`
  * Add support for `forwarding_settings` on `V2.MoneyManagement.FinancialAccountUpdateParams`
  * Add support for new value `developer` on enums `V2.Core.AccountCloseParams.applied_configurations` and `V2.Core.AccountListParams.applied_configurations`
  * Add support for new value `configuration.developer` on enums `V2.Core.AccountCreateParams.include`, `V2.Core.AccountRetrieveParams.include`, and `V2.Core.AccountUpdateParams.include`
  * Add support for new value `never` on enums `V2.Billing.ContractCreateParams.pricing_lines[].ends_at.type`, `V2.Billing.ContractCreateParams.pricing_lines[].pricing.price_details.pricing_overrides[].ends_at.type`, `V2.Billing.ContractCreateParams.pricing_overrides[].ends_at.type`, and `V2.Billing.ContractUpdateParams.pricing_line_actions[].add.pricing.price_details.pricing_overrides[].ends_at.type`
  * Change `V2.Billing.ContractCreateParams.pricing_lines[].ends_at`, `V2.Billing.ContractCreateParams.pricing_overrides[].ends_at`, `V2.Billing.ContractUpdateParams.pricing_line_actions[].add.ends_at`, `V2.Billing.ContractUpdateParams.pricing_line_actions[].update.pricing.price_details.pricing_override_actions[].add.ends_at`, and `V2.Billing.ContractUpdateParams.pricing_override_actions[].add.ends_at` to be optional
  * Add support for new values `never` and `now` on enums `V2.Billing.ContractUpdateParams.pricing_line_actions[].add.ends_at.type`, `V2.Billing.ContractUpdateParams.pricing_line_actions[].update.ends_at.type`, `V2.Billing.ContractUpdateParams.pricing_line_actions[].update.pricing.price_details.pricing_override_actions[].add.ends_at.type`, `V2.Billing.ContractUpdateParams.pricing_line_actions[].update.pricing.price_details.pricing_override_actions[].update.ends_at.type`, `V2.Billing.ContractUpdateParams.pricing_override_actions[].add.ends_at.type`, and `V2.Billing.ContractUpdateParams.pricing_override_actions[].update.ends_at.type`
  * Add support for snapshot events `AppsInstallCreatedEvent`, `AppsInstallDeletedEvent`, and `AppsInstallUpdatedEvent` with resource `Apps.Install`
  * Add support for event notifications `V2BillingContractCollectionBlockedEvent`, `V2BillingContractCollectionCurrentEvent`, `V2BillingContractCollectionPastDueEvent`, and `V2BillingContractCollectionUnpaidEvent` with related object `V2.Billing.Contract`
  * Add support for event notifications `V2CoreVaultNetworkTokenActivatedEvent`, `V2CoreVaultNetworkTokenAuthorizationRequirementsChangedEvent`, `V2CoreVaultNetworkTokenDeactivatedEvent`, `V2CoreVaultNetworkTokenDetailsUpdatedEvent`, and `V2CoreVaultNetworkTokenSuspendedEvent` with related object `V2.Core.Vault.NetworkToken`
  * Add support for event notifications `V2MoneyManagementFinancialAccountWalletExportCompletedEvent`, `V2MoneyManagementFinancialAccountWalletExportPendingEvent`, and `V2MoneyManagementFinancialAccountWalletExportReadyEvent` with related object `V2.MoneyManagement.FinancialAccount`
  * Add support for error type `ServiceUnavailableError`

## <a id="22-7-0-alpha-4"></a>22.7.0-alpha.4 - 2026-09-16
This release changes the pinned API version to `2026-09-16.preview`.

* ⚠️ [#2843](https://github.com/stripe/stripe-node/pull/2843) Update generated code <!-- .hark/changes/2026-09-16_stripe-openapi_a18b90cb.change.md -->
  * Add support for new resources `Apps.Install` and `V2.Core.Vault.NetworkToken`
  * Add support for `create_from_credential`, `create`, `generate_cryptogram`, and `retrieve` methods on resource `V2.Core.Vault.NetworkToken`
  * ⚠️ Remove support for `nesting_demo` on `AccountSession.components`
  * Add support for `shared_payment_granted_token` on `Charge.payment_method_details`
  * ⚠️ Change type of `Charge.payment_method_details.card.mandate` from `string` to `expandable(Mandate)`
  * Add support for `current_trial` on `Checkout.Session.items[].subscription.items[]` and `Checkout.SessionCreateParams.items[].subscription.items[]`
  * Add support for `verification_method` on `Checkout.Session.payment_method_options.bacs_debit` and `Checkout.SessionCreateParams.payment_method_options.bacs_debit`
  * Add support for new value `sequra` on enum `Checkout.SessionCreateParams.payment_method_types`
  * Add support for new values `address_validation_failed` and `person_verification_failed` on enum `Crypto.Customer.kyc_tiers[].verification_errors`
  * Add support for new values `address_validation_failed` and `person_verification_failed` on enum `Crypto.Customer.verifications[].errors`
  * Add support for new value `ripusd` on enums `Crypto.OnrampSession.transaction_details.destination_currency`, `Crypto.OnrampSessionCreateParams.destination_currency`, and `Crypto.OnrampSessionListParams.destination_currency`
  * Add support for new value `ripusd` on enums `Crypto.OnrampSession.transaction_details.destination_currencies` and `Crypto.OnrampSessionCreateParams.destination_currencies`
  * Add support for new values `cad`, `cop`, and `php` on enums `Crypto.OnrampSession.transaction_details.source_currency` and `Crypto.OnrampSessionCreateParams.source_currency`
  * Add support for `appeal` on `Dispute.evidence`
  * Add support for `bacs_debit` on `Invoice.payment_settings.payment_method_options`, `InvoiceCreateParams.payment_settings.payment_method_options`, `InvoiceUpdateParams.payment_settings.payment_method_options`, `QuotePreviewInvoice.payment_settings.payment_method_options`, `Subscription.payment_settings.payment_method_options`, `SubscriptionCreateParams.payment_settings.payment_method_options`, and `SubscriptionUpdateParams.payment_settings.payment_method_options`
  * Add support for `pricing_token` on `InvoiceCreatePreviewParams`
  * Add support for `expires_at` on `Mandate.payment_method_details.blik`, `PaymentIntent.next_action.swish_handle_redirect_or_display_qr_code.qr_code`, and `Subscription.payment_settings.payment_method_options.blik.mandate_options`
  * ⚠️ Remove support for `expires_after` on `Mandate.payment_method_details.blik` and `Subscription.payment_settings.payment_method_options.blik.mandate_options`
  * Add support for `momo` on `PaymentAttemptRecord.payment_method_details` and `PaymentRecord.payment_method_details`
  * Add support for new values `2.3.0` and `2.3.1` on enums `PaymentAttemptRecord.payment_method_details.card.three_d_secure.version` and `PaymentRecord.payment_method_details.card.three_d_secure.version`
  * Add support for `link` on `PaymentAttemptRecord.payment_method_details.card.wallet` and `PaymentRecord.payment_method_details.card.wallet`
  * Add support for `funding_source_group` on `PaymentAttemptRecord.payment_method_details.link` and `PaymentRecord.payment_method_details.link`
  * Add support for `payout_method_options` on `PayoutCreateParams`
  * ⚠️ Change `ProductCatalog.TrialOffer.end_behavior.transition` to be optional
  * Add support for `early_fraud_warning` and `fraudulent_dispute` on `Radar.PaymentEvaluation.signals`
  * ⚠️ Remove support for `igic` on `Tax.Registration.country_options.at`, `Tax.Registration.country_options.be`, `Tax.Registration.country_options.bg`, `Tax.Registration.country_options.cy`, `Tax.Registration.country_options.cz`, `Tax.Registration.country_options.de`, `Tax.Registration.country_options.dk`, `Tax.Registration.country_options.ee`, `Tax.Registration.country_options.fi`, `Tax.Registration.country_options.fr`, `Tax.Registration.country_options.gr`, `Tax.Registration.country_options.hr`, `Tax.Registration.country_options.hu`, `Tax.Registration.country_options.ie`, `Tax.Registration.country_options.it`, `Tax.Registration.country_options.lt`, `Tax.Registration.country_options.lu`, `Tax.Registration.country_options.lv`, `Tax.Registration.country_options.mt`, `Tax.Registration.country_options.nl`, `Tax.Registration.country_options.pl`, `Tax.Registration.country_options.pt`, `Tax.Registration.country_options.ro`, `Tax.Registration.country_options.se`, `Tax.Registration.country_options.si`, and `Tax.Registration.country_options.sk`
  * Add support for new value `igic` on enum `Tax.Registration.country_options.es.type`
  * Add support for `metadata` on `V2.Billing.Contract.one_time_fees.data[]`, `V2.Billing.ContractCreateParams.one_time_fees[]`, `V2.Billing.ContractUpdateParams.one_time_fee_actions[].add`, and `V2.Billing.ContractUpdateParams.one_time_fee_actions[].update`
  * Add support for `bank_account` and `crypto_wallet` on `V2.MoneyManagement.FinancialAddressCreateParams` and `V2.MoneyManagement.FinancialAddress`
  * Add support for `type` on `V2.MoneyManagement.FinancialAddress` and `V2.MoneyManagement.ReceivedCredit.crypto_wallet_transfer`
  * ⚠️ Remove support for `credentials` and `currency` on `V2.MoneyManagement.FinancialAddress`
  * Add support for `amount_received` on `V2.MoneyManagement.ReceivedCredit`
  * Add support for `originating_bank_account` on `V2.MoneyManagement.ReceivedCredit.bank_transfer`
  * ⚠️ Remove support for `origin_type` on `V2.MoneyManagement.ReceivedCredit.bank_transfer` and `V2.MoneyManagement.ReceivedCredit.crypto_wallet_transfer`
  * Add support for `latest_payment_attempt_record_details` on `V2.Payments.OffSessionPayment`
  * Add support for `account_reviewed` on `V2.Signals.AccountActivityCreateParams` and `V2.Signals.AccountActivity`
  * Add support for new value `account_reviewed` on enums `V2.Signals.AccountActivity.type`, `V2.Signals.AccountActivityCreateParams.type`, and `V2.Signals.AccountEvaluationCreateParams.account_activity_details.data.type`
  * ⚠️ Change `V2.Signals.PaymentRetrySignal.payment_record` to be optional
  * Add support for `include` on `V2.Payments.OffSessionPaymentCreateParams`
  * ⚠️ Remove support for `include` on `V2.MoneyManagement.FinancialAddressListParams` and `V2.MoneyManagement.FinancialAddressRetrieveParams`
  * ⚠️ Remove support for `crypto_properties` and `sepa_bank_account` on `V2.MoneyManagement.FinancialAddressCreateParams`
  * ⚠️ Add support for new value `bank_account` on enum `V2.MoneyManagement.FinancialAddressCreateParams.type`
  * ⚠️ Remove support for values `ca_bank_account`, `gb_bank_account`, `mx_bank_account`, `sepa_bank_account`, and `us_bank_account` from enum `V2.MoneyManagement.FinancialAddressCreateParams.type`
  * Add support for error type `MerchantNotGatedError`
  * Add support for error code `merchant_not_enrolled` on `BlockedByStripeError`
  * Add support for error codes `card_brand_not_supported`, `cryptogram_type_unsupported`, `network_token_not_active`, and `tokenization_not_supported` on `CannotProceedError`
  * Add support for error codes `billing_contract_rate_limit_exceeded` and `cryptogram_rate_limit` on `RateLimitError`

## <a id="22-7-0-alpha-3"></a>22.7.0-alpha.3 - 2026-09-09
* [#2839](https://github.com/stripe/stripe-node/pull/2839) Update generated code for private-preview <!-- .hark/changes/2026-09-09_stripe-openapi_update-generated-code.change.md -->
  * Add support for `customer_tax_exemption` on `Tax.Calculation.shipping_cost.tax_breakdown[]`, `Tax.CalculationLineItem.tax_breakdown[]`, and `Tax.Transaction.shipping_cost.tax_breakdown[]`
  * Add support for new value `data_share_only` on enums `Charge.payment_method_details.card.three_d_secure.result`, `PaymentAttemptRecord.payment_method_details.card.three_d_secure.result`, `PaymentRecord.payment_method_details.card.three_d_secure.result`, and `SetupAttempt.payment_method_details.card.three_d_secure.result`
  * Add support for `backdate_start_date` on `Checkout.Session.items[].subscription` and `Checkout.SessionCreateParams.items[].subscription`
  * Add support for `signals` on `Identity.VerificationReport`
  * Add support for `network_response_code` on `Issuing.Authorization.request_history[]`
  * Add support for `unit_cost_precision` on `PaymentIntentAmountDetailsLineItem`, `PaymentIntentCaptureParams.amount_details.line_items[]`, `PaymentIntentConfirmParams.amount_details.line_items[]`, `PaymentIntentCreateParams.amount_details.line_items[]`, `PaymentIntentDecrementAuthorizationParams.amount_details.line_items[]`, `PaymentIntentIncrementAuthorizationParams.amount_details.line_items[]`, and `PaymentIntentUpdateParams.amount_details.line_items[]`
  * Change `PaymentIntent.payment_record` to be required
  * Add support for `active` on `ProductCatalog.TrialOfferListParams`
  * Change `Subscription.trial_settings.end_behavior.billing_cycle_anchor` to be required
  * Add support for new value `rtp` on enum `Treasury.FinancialAccount.financial_addresses[].supported_networks`
  * Add support for new value `blik_recurring_payments` on enums `V2.Core.Account.future_requirements.entries[].impact.restricts_capabilities[].capability` and `V2.Core.Account.requirements.entries[].impact.restricts_capabilities[].capability`

## <a id="22-7-0-alpha-2"></a>22.7.0-alpha.2 - 2026-09-02
* ⚠️ [#2825](https://github.com/stripe/stripe-node/pull/2825) Update generated code for private-preview <!-- .hark/changes/2026-09-02_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resources `Radar.BillingEvaluation`, `V2.Signals.PaymentRetryEvaluation`, `V2.Signals.PaymentRetrySignal`, and `V2.Tax.IntegrationConfiguration`
  * Add support for `create` method on resource `Radar.BillingEvaluation`
  * Add support for `create`, `deactivate`, `list`, `retrieve`, and `update` methods on resource `Billing.FeedbackOption`
  * Add support for `retrieve` and `update` methods on resource `V2.Tax.IntegrationConfiguration`
  * Add support for `retrieve` method on resource `V2.Signals.PaymentRetrySignal`
  * Add support for `cancel`, `create`, `retrieve`, and `update` methods on resource `V2.Signals.PaymentRetryEvaluation`
  * Add support for `disable` method on resource `V2.MoneyManagement.PayoutMethod`
  * Add support for `update` method on resource `V2.Core.ApprovalRequest`
  * ⚠️ Remove support for `execute` and `submit` methods on resource `V2.Core.ApprovalRequest`
  * Add support for `sequra_payments` on `Account.capabilities`
  * Add support for `disable_stripe_user_authentication` on `AccountSessionCreateParams.components.payment_method_settings.features`
  * Add support for `capital_financing_manual_payment` on `AccountSession.components`
  * Add support for `feedback_options` on `BillingPortal.ConfigurationCreateParams.features.subscription_cancel.cancellation_reason` and `BillingPortal.ConfigurationUpdateParams.features.subscription_cancel.cancellation_reason`
  * Add support for new value `fundbox_ca_financing` on enum `Capital.FinancingSummary.details.disclaimer_variant`
  * Add support for `sequra` on `Charge.payment_method_details`, `Checkout.Session.payment_method_options`, `ConfirmationToken.payment_method_preview`, `PaymentAttemptRecord.payment_method_details`, `PaymentIntent.payment_method_options`, and `PaymentRecord.payment_method_details`
  * ⚠️ Remove support for value `data_share_only` from enums `Charge.payment_method_details.card.three_d_secure.result`, `PaymentAttemptRecord.payment_method_details.card.three_d_secure.result`, `PaymentRecord.payment_method_details.card.three_d_secure.result`, and `SetupAttempt.payment_method_details.card.three_d_secure.result`
  * Add support for `funding_types_blocked` on `Checkout.SessionCreateParams.payment_method_options.card.restrictions`
  * Add support for `payment_intent_data` on `Checkout.SessionUpdateParams`
  * ⚠️ Change type of `Checkout.Session.payment_method_options.bancontact.setup_future_usage` from `literal('none')` to `enum('none'|'off_session')`
  * Add support for new value `sequra` on enums `ConfirmationTokenCreateParams.testHelpers.payment_method_data.type`, `PaymentIntentConfirmParams.payment_method_data.type`, `PaymentIntentCreateParams.payment_method_data.type`, `PaymentIntentUpdateParams.payment_method_data.type`, `SetupIntentConfirmParams.payment_method_data.type`, `SetupIntentCreateParams.payment_method_data.type`, and `SetupIntentUpdateParams.payment_method_data.type`
  * Add support for `metadata` on `ConfirmationToken`, `V2.Signals.AccountActivityCreateParams`, and `V2.Signals.AccountActivity`
  * Add support for new value `sequra` on enums `ConfirmationToken.payment_method_preview.type` and `PaymentMethod.type`
  * Add support for `active_entitlements` and `customer_portal` on `CustomerSessionCreateParams.components`
  * Add support for new value `sequra` on enums `CustomerListPaymentMethodsParams.type`, `PaymentMethodCreateParams.type`, and `PaymentMethodListParams.type`
  * Add support for `address_match_confidence` and `name_match_confidence` on `Identity.VerificationReport.email` and `Identity.VerificationReport.phone`
  * Add support for `domain_country`, `email_exists_confidence`, `observed_domain_tenure_days`, `observed_email_tenure_days`, and `phone_match_confidence` on `Identity.VerificationReport.email`
  * Add support for new values `email_address_mismatch`, `email_name_mismatch`, `email_ownership_unverified`, `email_phone_mismatch`, and `email_short_tenure` on enum `Identity.VerificationReport.email.error.code`
  * Add support for `carrier`, `line_type`, and `observed_phone_tenure_days` on `Identity.VerificationReport.phone`
  * Add support for new values `phone_address_mismatch`, `phone_invalid_line_type`, `phone_invalid`, `phone_name_mismatch`, `phone_ownership_unverified`, `phone_short_tenure`, and `phone_unsupported_country` on enum `Identity.VerificationReport.phone.error.code`
  * Add support for new values `email_address_mismatch`, `email_name_mismatch`, `email_ownership_unverified`, `email_phone_mismatch`, `email_short_tenure`, `phone_address_mismatch`, `phone_invalid_line_type`, `phone_invalid`, `phone_name_mismatch`, `phone_ownership_unverified`, `phone_short_tenure`, and `phone_unsupported_country` on enum `Identity.VerificationSession.last_error.code`
  * Add support for new value `truemoney` on enums `Invoice.payment_settings.payment_method_types`, `InvoiceCreateParams.payment_settings.payment_method_types`, `InvoiceUpdateParams.payment_settings.payment_method_types`, `QuotePreviewInvoice.payment_settings.payment_method_types`, `Subscription.payment_settings.payment_method_types`, `SubscriptionCreateParams.payment_settings.payment_method_types`, and `SubscriptionUpdateParams.payment_settings.payment_method_types`
  * Add support for new value `merchant_canceled` on enums `PaymentAttemptRecordReportCanceledParams.reason` and `PaymentRecordReportPaymentAttemptCanceledParams.reason`
  * ⚠️ Remove support for `payment_method_types` on `PaymentIntentConfirmParams`, `PaymentIntentCreateParams`, `PaymentIntentUpdateParams`, `SetupIntentCreateParams`, and `SetupIntentUpdateParams`
  * Add support for new value `touch_n_go` on enums `PaymentIntent.allowed_payment_method_types`, `PaymentIntentConfirmParams.allowed_payment_method_types`, `PaymentIntentCreateParams.allowed_payment_method_types`, `PaymentIntentUpdateParams.allowed_payment_method_types`, `SetupIntent.allowed_payment_method_types`, `SetupIntentConfirmParams.allowed_payment_method_types`, `SetupIntentCreateParams.allowed_payment_method_types`, and `SetupIntentUpdateParams.allowed_payment_method_types`
  * Add support for new value `sequra` on enums `PaymentIntent.excluded_payment_method_types`, `PaymentIntentConfirmParams.excluded_payment_method_types`, `PaymentIntentCreateParams.excluded_payment_method_types`, `PaymentIntentUpdateParams.excluded_payment_method_types`, `SetupIntent.excluded_payment_method_types`, `SetupIntentCreateParams.excluded_payment_method_types`, and `SetupIntentUpdateParams.excluded_payment_method_types`
  * Add support for `verification_method` on `PaymentIntent.payment_method_options.bacs_debit`, `PaymentIntentConfirmParams.payment_method_options.bacs_debit`, `PaymentIntentCreateParams.payment_method_options.bacs_debit`, `PaymentIntentUpdateParams.payment_method_options.bacs_debit`, `SetupIntent.payment_method_options.bacs_debit`, `SetupIntentConfirmParams.payment_method_options.bacs_debit`, `SetupIntentCreateParams.payment_method_options.bacs_debit`, and `SetupIntentUpdateParams.payment_method_options.bacs_debit`
  * Change `PaymentIntent.allowed_payment_method_types` and `SetupIntent.allowed_payment_method_types` to be required
  * Add support for `application_fee_amount`, `application_fee_percent`, `on_behalf_of`, and `transfer_data` on `PaymentLinkUpdateParams`
  * Add support for `canceled` on `PaymentRecordReportPaymentAttemptParams` and `PaymentRecordReportPaymentParams`
  * ⚠️ Change type of `ProductCatalog.TrialOffer.price` from `Price` to `deletable($Price)`
  * ⚠️ Change `ProductCatalog.TrialOffer.name` to be optional
  * Add support for `recurring` on `SharedPayment.GrantedToken.usage_limits`, `SharedPayment.GrantedTokenCreateParams.testHelpers.usage_limits`, `SharedPayment.IssuedToken.usage_limits`, and `SharedPayment.IssuedTokenCreateParams.usage_limits`
  * Add support for `feedback_option` on `SubscriptionCancelParams.cancellation_details` and `SubscriptionUpdateParams.cancellation_details`
  * Add support for `pricing_token` on `SubscriptionUpdateParams`
  * Add support for `igic` on `Tax.RegistrationCreateParams.country_options.at`, `Tax.RegistrationCreateParams.country_options.be`, `Tax.RegistrationCreateParams.country_options.bg`, `Tax.RegistrationCreateParams.country_options.cy`, `Tax.RegistrationCreateParams.country_options.cz`, `Tax.RegistrationCreateParams.country_options.de`, `Tax.RegistrationCreateParams.country_options.dk`, `Tax.RegistrationCreateParams.country_options.ee`, `Tax.RegistrationCreateParams.country_options.es`, `Tax.RegistrationCreateParams.country_options.fi`, `Tax.RegistrationCreateParams.country_options.fr`, `Tax.RegistrationCreateParams.country_options.gr`, `Tax.RegistrationCreateParams.country_options.hr`, `Tax.RegistrationCreateParams.country_options.hu`, `Tax.RegistrationCreateParams.country_options.ie`, `Tax.RegistrationCreateParams.country_options.it`, `Tax.RegistrationCreateParams.country_options.lt`, `Tax.RegistrationCreateParams.country_options.lu`, `Tax.RegistrationCreateParams.country_options.lv`, `Tax.RegistrationCreateParams.country_options.mt`, `Tax.RegistrationCreateParams.country_options.nl`, `Tax.RegistrationCreateParams.country_options.pl`, `Tax.RegistrationCreateParams.country_options.pt`, `Tax.RegistrationCreateParams.country_options.ro`, `Tax.RegistrationCreateParams.country_options.se`, `Tax.RegistrationCreateParams.country_options.si`, and `Tax.RegistrationCreateParams.country_options.sk`
  * Add support for new value `2026-08-26.dahlia` on enum `WebhookEndpointCreateParams.api_version`
  * Add support for `one_time_fees` on `V2.Billing.ContractCreateParams` and `V2.Billing.Contract`
  * ⚠️ Remove support for `payment_method_collection` on `V2.Core.Account.configuration.merchant.gross_settlement`, `V2.Core.AccountCreateParams.configuration.merchant.gross_settlement`, and `V2.Core.AccountUpdateParams.configuration.merchant.gross_settlement`
  * Add support for `payout_methods` on `V2.Core.Account.defaults` and `V2.Core.AccountUpdateParams.defaults`
  * Add support for `reason` on `V2.Core.ApprovalRequest`
  * ⚠️ Remove support for `description` on `V2.Core.ApprovalRequest`
  * Add support for `api_key`, `type`, and `user` on `V2.Core.ApprovalRequest.requested_by` and `V2.Core.ApprovalRequest.review.reviewed_by`
  * ⚠️ Remove support for `id` and `name` on `V2.Core.ApprovalRequest.requested_by` and `V2.Core.ApprovalRequest.review.reviewed_by`
  * Add support for `approved_at` on `V2.Core.ApprovalRequest.status_transitions`
  * ⚠️ Remove support for `requires_execution_at` on `V2.Core.ApprovalRequest.status_transitions`
  * Add support for `crypto_transaction` on `V2.Core.FeeBatch.collection_records[]`
  * Add support for new value `crypto_transaction` on enum `V2.Core.FeeBatch.collection_records[].type`
  * Add support for `restricted` on `V2.Core.Vault.GbBankAccount` and `V2.Core.Vault.UsBankAccount`
  * Add support for `savings` on `V2.MoneyManagement.FinancialAccountCreateParams` and `V2.MoneyManagement.FinancialAccount`
  * ⚠️ Add support for new value `savings` on enum `V2.MoneyManagement.FinancialAccount.type`
  * Add support for `enabled_delivery_schemes` on `V2.MoneyManagement.PayoutMethod.bank_account`
  * ⚠️ Remove support for `enabled_delivery_options` on `V2.MoneyManagement.PayoutMethod.bank_account`
  * ⚠️ Add support for new value `disabled` on enum `V2.MoneyManagement.PayoutMethod.usage_status.payments`
  * ⚠️ Add support for new value `disabled` on enum `V2.MoneyManagement.PayoutMethod.usage_status.transfers`
  * Add support for `to_account` on `V2.MoneyManagement.ReceivedDebit.balance_transfer`
  * Add support for `account_restricted` and `account_suspended` on `V2.Signals.AccountActivityCreateParams` and `V2.Signals.AccountActivity`
  * Add support for new values `account_restricted` and `account_suspended` on enums `V2.Signals.AccountActivity.type`, `V2.Signals.AccountActivityCreateParams.type`, and `V2.Signals.AccountEvaluationCreateParams.account_activity_details.data.type`
  * ⚠️ Remove support for value `not_assessed` from enums `V2.Signals.AccountEvaluation.evaluated_signals.fraudulent_website.risk_level`, `V2.Signals.AccountEvaluation.evaluated_signals.user_account_sharing.risk_level`, `V2.Signals.AccountEvaluation.evaluated_signals.user_multi_accounting.risk_level`, `V2.Signals.AccountSignal.fraudulent_merchant.risk_level`, `V2.Signals.AccountSignal.fraudulent_website.risk_level`, `V2.Signals.AccountSignal.merchant_delinquency.risk_level`, `V2.Signals.AccountSignal.user_account_sharing.risk_level`, and `V2.Signals.AccountSignal.user_multi_accounting.risk_level`
  * Add support for `additional_details` on `V2.Signals.AccountSignal.fraudulent_merchant` and `V2.Signals.AccountSignal.merchant_delinquency`
  * ⚠️ Remove support for `indicators` on `V2.Signals.AccountSignal.fraudulent_merchant` and `V2.Signals.AccountSignal.merchant_delinquency`
  * Add support for new value `disabled` on enum `V2.MoneyManagement.PayoutMethodListParams.usage_status.payments`
  * Add support for new value `disabled` on enum `V2.MoneyManagement.PayoutMethodListParams.usage_status.transfers`
  * Add support for new value `savings` on enum `V2.MoneyManagement.FinancialAccountListParams.types`
  * Add support for new value `savings` on enum `V2.MoneyManagement.FinancialAccountCreateParams.type`
  * Add support for `action`, `created`, and `status` on `V2.Core.ApprovalRequestListParams`
  * Add support for `one_time_fee_actions` on `V2.Billing.ContractUpdateParams`
  * Add support for event notifications `V2CoreHealthMetronomeNotificationLatencyFiringEvent`, `V2CoreHealthMetronomeNotificationLatencyResolvedEvent`, and `V2SignalsPaymentRetryEvaluationsRetryRecommendedEvent`
  * Add support for event notifications `V2MoneyManagementPayoutIntentCanceledEvent`, `V2MoneyManagementPayoutIntentCreatedEvent`, `V2MoneyManagementPayoutIntentPostedEvent`, `V2MoneyManagementPayoutIntentProcessingEvent`, and `V2MoneyManagementPayoutIntentRequiresActionEvent` with related object `V2.MoneyManagement.PayoutIntent`
  * Add support for error codes `authentication_failure`, `capability_not_active`, `expired_payment_method`, `incorrect_postal_code`, `invalid_canceled_subscription_fields`, and `payment_method_restricted` on `Invoice.last_finalization_error`, `PaymentIntent.last_payment_error`, `QuotePreviewInvoice.last_finalization_error`, `SetupAttempt.setup_error`, `SetupIntent.last_setup_error`, `StripeError`, and `Terminal.Reader.action.api_error`
  * Add support for error code `contract_number_already_exists` on `AlreadyExistsError`
  * Add support for error codes `default_payout_method_cannot_be_disabled`, `evaluation_not_monitoring`, `missing_payment_data_for_evaluation`, `one_time_fee_already_billed`, `payment_not_eligible`, and `webhook_endpoint_not_configured` on `CannotProceedError`

## <a id="22-7-0-alpha-1"></a>22.7.0-alpha.1 - 2026-08-26
This release changes the pinned API version to `2026-08-26.preview`.

* [#2817](https://github.com/stripe/stripe-node/pull/2817) Add non-verified manged handlers <!-- .hark/changes/2026-08-19_xavdid_add-non-verified.change.md -->
* ⚠️ [#2822](https://github.com/stripe/stripe-node/pull/2822) Update generated code for private-preview <!-- .hark/changes/2026-08-26_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resource `CustomerTaxExemption`
  * Add support for `create`, `del`, `list`, and `retrieve` methods on resource `CustomerTaxExemption`
  * ⚠️ Remove support for `sequra_payments` on `Account.capabilities`
  * Add support for `details` on `Account.future_requirements.errors[]`, `Account.requirements.errors[]`, `BankAccount.future_requirements.errors[]`, `BankAccount.requirements.errors[]`, `Capability.future_requirements.errors[]`, `Capability.requirements.errors[]`, `Person.future_requirements.errors[]`, and `Person.requirements.errors[]`
  * Add support for `subscription_pause` on `BillingPortal.SessionCreateParams.flow_data`
  * ⚠️ Remove support for `sequra` on `Charge.payment_method_details`, `Checkout.Session.payment_method_options`, `ConfirmationToken.payment_method_preview`, `PaymentAttemptRecord.payment_method_details`, `PaymentIntent.payment_method_options`, and `PaymentRecord.payment_method_details`
  * Add support for `enablement_details` on `Checkout.Session.automatic_tax`
  * ⚠️ Remove support for value `sequra` from enums `ConfirmationTokenCreateParams.testHelpers.payment_method_data.type`, `PaymentIntentConfirmParams.payment_method_data.type`, `PaymentIntentCreateParams.payment_method_data.type`, `PaymentIntentUpdateParams.payment_method_data.type`, `SetupIntentConfirmParams.payment_method_data.type`, `SetupIntentCreateParams.payment_method_data.type`, and `SetupIntentUpdateParams.payment_method_data.type`
  * ⚠️ Remove support for value `sequra` from enums `ConfirmationToken.payment_method_preview.type` and `PaymentMethod.type`
  * ⚠️ Remove support for value `sequra` from enums `CustomerListPaymentMethodsParams.type`, `PaymentMethodCreateParams.type`, and `PaymentMethodListParams.type`
  * Add support for `credit` on `FinancialConnections.Transaction.classifications[]`
  * Change type of `FinancialConnections.Transaction.classifications[].money_movement` from `BankConnectionsResourceTransactionResourceClassificationsLabels | null` to `BankConnectionsResourceTransactionResourceClassificationsLabels`
  * Change type of `FinancialConnections.Transaction.classifications[].personal_finance` from `BankConnectionsResourceTransactionResourceClassificationsLabels | null` to `BankConnectionsResourceTransactionResourceClassificationsLabels`
  * ⚠️ Change `FinancialConnections.Transaction.classifications[].money_movement` to be optional
  * ⚠️ Change `FinancialConnections.Transaction.classifications[].personal_finance` to be optional
  * Add support for `user_consent` on `Identity.VerificationSessionCreateParams` and `Identity.VerificationSessionUpdateParams`
  * Add support for `company_details` on `Invoice.payment_settings.payment_method_options.billie`, `PaymentIntent.payment_method_options.billie`, `PaymentIntentConfirmParams.payment_method_options.billie`, `PaymentIntentCreateParams.payment_method_options.billie`, `PaymentIntentUpdateParams.payment_method_options.billie`, `QuotePreviewInvoice.payment_settings.payment_method_options.billie`, and `Subscription.payment_settings.payment_method_options.billie`
  * Add support for `reference` on `Invoice.payment_settings.payment_method_options.billie`, `PaymentIntent.payment_method_options.billie`, `PaymentIntentConfirmParams.payment_method_options.billie`, `PaymentIntentCreateParams.payment_method_options.billie`, `PaymentIntentUpdateParams.payment_method_options.billie`, and `QuotePreviewInvoice.payment_settings.payment_method_options.billie`
  * Add support for `pos_condition` on `Issuing.AuthorizationCreateParams.testHelpers` and `Issuing.Authorization`
  * Add support for `crypto_wallet` on `Issuing.CardCreateParams`, `Issuing.CardUpdateParams`, and `Issuing.Card`
  * Add support for `payment_evaluations` and `payment_method_details` on `PaymentAttemptRecordReportAuthorizedParams`
  * Add support for `aade_data` on `PaymentIntentConfirmParams.payment_method_options.card_present`, `PaymentIntentCreateParams.payment_method_options.card_present`, and `PaymentIntentUpdateParams.payment_method_options.card_present`
  * ⚠️ Remove support for `cancel_at_period_end` on `Subscription.pending_update`
  * Add support for `blik_recurring_payments` on `V2.Core.Account.configuration.merchant.capabilities`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities`, and `V2.Core.AccountUpdateParams.configuration.merchant.capabilities`
  * Add support for `user_access` on `V2.Iam.ActivityLog.details`
  * Add support for new value `user_access` on enum `V2.Iam.ActivityLog.details.type`
  * Add support for new value `user_access_started` on enum `V2.Iam.ActivityLog.type`
  * Add support for new value `user_access` on enum `V2.Iam.ActivityLogListParams.action_groups`
  * Add support for new value `user_access_started` on enum `V2.Iam.ActivityLogListParams.actions`
  * Add support for new value `blik_recurring_payments` on enum `EventsV2CoreAccountIncludingConfigurationMerchantCapabilityStatusUpdatedEvent.updated_capability`

## <a id="22-6-0-alpha-2"></a>22.6.0-alpha.2 - 2026-08-19
* ⚠️ [#2810](https://github.com/stripe/stripe-node/pull/2810) Update generated code for private-preview <!-- .hark/changes/2026-08-19_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resources `Billing.FeedbackOption` and `PaymentPlan`
  * ⚠️ Remove support for resource `Billing.FeedbackOptions`
  * Add support for `create`, `list`, `retrieve`, and `update` methods on resource `PaymentPlan`
  * Add support for `update` method on resource `V2.MoneyManagement.Transaction`
  * Add support for `wechat_pay_payments` on `Account.settings`, `AccountCreateParams.settings`, and `AccountUpdateParams.settings`
  * ⚠️ Change type of `BillingPortal.Configuration.features.subscription_cancel.cancellation_reason.feedback_options` from `Billing.FeedbackOptions` to `Billing.FeedbackOption`
  * Change `BillingPortal.Configuration.features.subscription_cancel.cancellation_reason.feedback_options` to be required
  * Add support for `subscription_pause` on `BillingPortal.Session.flow`
  * Add support for new value `subscription_pause` on enum `BillingPortal.Session.flow.type`
  * Add support for new value `usdt` on enums `Crypto.OnrampSession.transaction_details.destination_currency`, `Crypto.OnrampSessionCreateParams.destination_currency`, and `Crypto.OnrampSessionListParams.destination_currency`
  * Add support for new value `usdt` on enums `Crypto.OnrampSession.transaction_details.destination_currencies` and `Crypto.OnrampSessionCreateParams.destination_currencies`
  * Add support for `active_entitlements` on `CustomerSession.components`
  * Add support for `shared_payment_issued_token` on `DelegatedCheckout.RequestedSessionConfirmParams`
  * Add support for new values `payment_plan.created`, `payment_plan.installment_due`, `payment_plan.installment_paid`, `payment_plan.installment_will_be_due`, and `payment_plan.updated` on enum `Event.type`
  * Add support for `managed_payments` on `InvoiceCreateParams`, `InvoiceItemCreateParams`, `InvoiceItem`, `Invoice`, and `QuotePreviewInvoice`
  * Add support for `payment_plan` on `Invoice`
  * Add support for `estimated_fee_details` and `estimated_fee` on `Issuing.Authorization.pending_request.hold_amount_details` and `Issuing.Authorization.request_history[].hold_amount_details`
  * ⚠️ Remove support for `cryptogram` on `PaymentAttemptRecord.payment_method_details.card.three_d_secure` and `PaymentRecord.payment_method_details.card.three_d_secure`
  * ⚠️ Change type of `ProductCatalog.TrialOffer.end_behavior.transition.price` from `Price` to `deletable($Price)`
  * ⚠️ Change type of `Subscription.cancellation_details.feedback_option` from `Billing.FeedbackOptions` to `Billing.FeedbackOption`
  * Add support for `cancel_at_period_end` on `Subscription.pending_update`
  * Change `Subscription.cancellation_details.feedback_option` to be required
  * Add support for `igic` on `Tax.Registration.country_options.at`, `Tax.Registration.country_options.be`, `Tax.Registration.country_options.bg`, `Tax.Registration.country_options.cy`, `Tax.Registration.country_options.cz`, `Tax.Registration.country_options.de`, `Tax.Registration.country_options.dk`, `Tax.Registration.country_options.ee`, `Tax.Registration.country_options.es`, `Tax.Registration.country_options.fi`, `Tax.Registration.country_options.fr`, `Tax.Registration.country_options.gr`, `Tax.Registration.country_options.hr`, `Tax.Registration.country_options.hu`, `Tax.Registration.country_options.ie`, `Tax.Registration.country_options.it`, `Tax.Registration.country_options.lt`, `Tax.Registration.country_options.lu`, `Tax.Registration.country_options.lv`, `Tax.Registration.country_options.mt`, `Tax.Registration.country_options.nl`, `Tax.Registration.country_options.pl`, `Tax.Registration.country_options.pt`, `Tax.Registration.country_options.ro`, `Tax.Registration.country_options.se`, `Tax.Registration.country_options.si`, and `Tax.Registration.country_options.sk`
  * Add support for `metadata` on `V2.Billing.Contract.pricing_lines.data[].pricing.price_details.pricing_overrides.data[]`, `V2.Billing.Contract.pricing_overrides.data[]`, `V2.Billing.ContractCreateParams.pricing_overrides[]`, `V2.Billing.ContractUpdateParams.pricing_line_actions[].update`, `V2.Billing.ContractUpdateParams.pricing_override_actions[].add`, `V2.Billing.ContractUpdateParams.pricing_override_actions[].update`, `V2.Billing.ContractUpdateParams`, and `V2.MoneyManagement.Transaction`
  * Add support for `tax_amount` on `V2.MoneyManagement.OutboundPaymentQuote.estimated_fees[]`
  * Add support for `payout_method_options` on `V2.MoneyManagement.OutboundPaymentQuote.to` and `V2.MoneyManagement.OutboundPaymentQuoteCreateParams.to`
  * Change type of `V2.Billing.ContractUpdateParams.pricing_line_actions[].update.pricing.price_details.pricing_override_actions[].update.metadata` from `string` to `emptyable(string)`
  * Add support for snapshot events `PaymentPlanCreatedEvent`, `PaymentPlanInstallmentDueEvent`, `PaymentPlanInstallmentPaidEvent`, `PaymentPlanInstallmentWillBeDueEvent`, and `PaymentPlanUpdatedEvent` with resource `PaymentPlan`

## <a id="22-6-0-alpha-1"></a>22.6.0-alpha.1 - 2026-08-12
This release changes the pinned API version to `2026-08-12.preview`.

* ⚠️ [#2804](https://github.com/stripe/stripe-node/pull/2804) Update generated code for private-preview <!-- .hark/changes/2026-08-13_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resource `V2.Tax.OperationsResolveAddressResult`
  * Add support for `resolve_address` method on resource `V2.Tax.OperationsResolveAddressResult`
  * Add support for `confirm` and `fx_quote` methods on resource `V2.MoneyManagement.PayoutIntent`
  * ⚠️ Add support for new value `partner_disabled` on enums `Account.future_requirements.errors[].code`, `Account.requirements.errors[].code`, `BankAccount.future_requirements.errors[].code`, `BankAccount.requirements.errors[].code`, `Capability.future_requirements.errors[].code`, `Capability.requirements.errors[].code`, `Person.future_requirements.errors[].code`, and `Person.requirements.errors[].code`
  * ⚠️ Remove support for values `partner_disabled_dispute_rate`, `partner_disabled_responsibilities`, `partner_disabled_restricted_business`, and `partner_disabled_suspected_fraud` from enums `Account.future_requirements.errors[].code`, `Account.requirements.errors[].code`, `BankAccount.future_requirements.errors[].code`, `BankAccount.requirements.errors[].code`, `Capability.future_requirements.errors[].code`, `Capability.requirements.errors[].code`, `Person.future_requirements.errors[].code`, and `Person.requirements.errors[].code`
  * Add support for `customer_update` on `BillingPortal.Session.flow`
  * Add support for new value `customer_update` on enum `BillingPortal.Session.flow.type`
  * Add support for `funding_source_group` on `Charge.payment_method_details.link`
  * ⚠️ Remove support for `pricing_group` on `Charge.payment_method_details.link`
  * Add support for new value `celo` on enum `Crypto.CustomerConsumerWallet.network`
  * Add support for new value `celo` on enums `Crypto.OnrampSession.transaction_details.destination_network`, `Crypto.OnrampSessionCreateParams.destination_network`, `Crypto.OnrampSessionListParams.destination_network`, and `Crypto.OnrampTransactionLimitRetrieveParams.destination_network`
  * Add support for new value `celo` on enums `Crypto.OnrampSession.transaction_details.destination_networks` and `Crypto.OnrampSessionCreateParams.destination_networks`
  * Add support for `celo` on `Crypto.OnrampSession.transaction_details.wallet_addresses`
  * Add support for `customer_portal` on `CustomerSession.components`
  * Add support for `applied_to_invoice` and `type` on `CustomerCreateCustomerBalanceTransactionParams`
  * Add support for `classification_state` and `enrichment_state` on `FinancialConnections.Account`
  * Add support for `country` on `FinancialConnections.Session.filters`
  * Add support for `classifications` and `enrichments` on `FinancialConnections.Transaction`
  * Add support for new values `billie`, `paypay`, and `vipps` on enums `Invoice.payment_settings.payment_method_types`, `InvoiceCreateParams.payment_settings.payment_method_types`, `InvoiceUpdateParams.payment_settings.payment_method_types`, `QuotePreviewInvoice.payment_settings.payment_method_types`, `Subscription.payment_settings.payment_method_types`, `SubscriptionCreateParams.payment_settings.payment_method_types`, and `SubscriptionUpdateParams.payment_settings.payment_method_types`
  * Add support for `customer_balance` on `Invoice` and `QuotePreviewInvoice`
  * Add support for `billie` on `Invoice.payment_settings.payment_method_options`, `QuotePreviewInvoice.payment_settings.payment_method_options`, and `Subscription.payment_settings.payment_method_options`
  * Add support for `hold_amount_details` and `hold_amount` on `Issuing.Authorization.pending_request` and `Issuing.Authorization.request_history[]`
  * Add support for new values `hu` and `ro` on enums `Issuing.Cardholder.preferred_locales`, `Issuing.CardholderCreateParams.preferred_locales`, and `Issuing.CardholderUpdateParams.preferred_locales`
  * Add support for new values `authentication_failure`, `expired_payment_method`, `incorrect_cvc`, `incorrect_number`, `incorrect_postal_code`, `insufficient_funds`, `payment_method_restricted`, and `processing_error` on enums `PaymentAttemptRecordReportFailedParams.failure_code`, `PaymentRecordReportPaymentAttemptFailedParams.failure_code`, `PaymentRecordReportPaymentAttemptParams.failed.failure_code`, and `PaymentRecordReportPaymentParams.failed.failure_code`
  * Add support for `network_decline_code` on `PaymentAttemptRecordReportFailedParams.payment_method_details.card` and `PaymentRecordReportPaymentAttemptFailedParams.payment_method_details.card`
  * Add support for `setup_future_usage` on `PaymentIntent.payment_method_options.sequra`
  * Add support for `status` on `QuotePreviewSubscriptionSchedule.pause_schedules[].pause`, `QuotePreviewSubscriptionSchedule.pause_schedules[].resume`, `SubscriptionSchedule.pause_schedules[].pause`, and `SubscriptionSchedule.pause_schedules[].resume`
  * Change `SubscriptionScheduleCreateParams.pause_schedules[].pause` to be optional
  * Change type of `SubscriptionScheduleUpdateParams.pause_schedules[].resume` from `pause_schedule_update_resume_params` to `emptyable(pause_schedule_update_resume_params)`
  * Add support for `acquirer` on `EventsV2CoreHealthAuthorizationRateDropFiringEvent.impact.dimensions[]`, `EventsV2CoreHealthAuthorizationRateDropResolvedEvent.impact.dimensions[]`, `V2.Core.Health.Alert.authorization_rate_drop.dimensions[]`, and `V2.Core.Health.AlertHistoryEntry.authorization_rate_drop.dimensions[]`
  * ⚠️ Change type of `EventsV2CoreHealthAuthorizationRateDropFiringEvent.impact.dimensions[].type`, `EventsV2CoreHealthAuthorizationRateDropResolvedEvent.impact.dimensions[].type`, `V2.Core.Health.Alert.authorization_rate_drop.dimensions[].type`, and `V2.Core.Health.AlertHistoryEntry.authorization_rate_drop.dimensions[].type` from `literal('issuer')` to `enum('acquirer'|'issuer')`
  * Add support for `confirmation_method` on `V2.MoneyManagement.PayoutIntentCreateParams` and `V2.MoneyManagement.PayoutIntent`
  * Add support for `estimated_fees` and `fx_quote` on `V2.MoneyManagement.PayoutIntent`
  * Add support for `debited` on `V2.MoneyManagement.PayoutIntent.from`
  * Add support for `confirm` on `V2.MoneyManagement.PayoutIntent.next_action`
  * ⚠️ Change type of `V2.MoneyManagement.PayoutIntent.next_action.type` from `literal('handle_failure')` to `enum('confirm'|'handle_failure')`
  * Add support for `credited` on `V2.MoneyManagement.PayoutIntent.to`
  * Add support for new value `one_time_fees` on enums `V2.Billing.ContractActivateParams.include`, `V2.Billing.ContractCancelParams.include`, `V2.Billing.ContractCreateParams.include`, `V2.Billing.ContractListParams.include`, `V2.Billing.ContractRetrieveParams.include`, and `V2.Billing.ContractUpdateParams.include`
  * Add support for event notification `V1BalanceSettingsUpdatedEvent` with related object `BalanceSettings`
  * Add support for event notification `V1BillingCreditBalanceTransactionCreatedEvent` with related object `Billing.CreditBalanceTransaction`
  * Add support for event notifications `V1BillingCreditGrantCreatedEvent` and `V1BillingCreditGrantUpdatedEvent` with related object `Billing.CreditGrant`
  * Add support for event notifications `V1BillingMeterCreatedEvent`, `V1BillingMeterDeactivatedEvent`, `V1BillingMeterReactivatedEvent`, and `V1BillingMeterUpdatedEvent` with related object `Billing.Meter`
  * Add support for event notifications `V1FinancialConnectionsAccountAccountNumbersUpdatedEvent`, `V1FinancialConnectionsAccountExpectedDeactivationDateUpdatedEvent`, `V1FinancialConnectionsAccountSupportedPaymentMethodTypesUpdatedEvent`, `V1FinancialConnectionsAccountUpcomingAccountNumberExpiryEvent`, and `V1FinancialConnectionsAccountUpcomingDeactivationEvent` with related object `FinancialConnections.Account`
  * Add support for event notification `V1InvoicePaymentAttemptRequiredEvent` with related object `Invoice`
  * Add support for error type `FxQuoteNeedsRefreshError`

## <a id="22-5-0-alpha-2"></a>22.5.0-alpha.2 - 2026-08-05
* ⚠️ [#2797](https://github.com/stripe/stripe-node/pull/2797) Update generated code for private-preview <!-- .hark/changes/2026-08-05_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resource `Billing.FeedbackOptions`
  * Add support for `sequra_payments` on `Account.capabilities`
  * Add support for `feedback_options` on `BillingPortal.Configuration.features.subscription_cancel.cancellation_reason`
  * Add support for `sequra` on `Charge.payment_method_details`, `Checkout.Session.payment_method_options`, `ConfirmationToken.payment_method_preview`, `PaymentAttemptRecord.payment_method_details`, `PaymentIntent.payment_method_options`, and `PaymentRecord.payment_method_details`
  * Add support for `retrieval_reference_number` on `Charge.payment_method_details.card_present`, `ConfirmationToken.payment_method_preview.card.generated_from.payment_method_details.card_present`, `PaymentAttemptRecord.payment_method_details.card_present`, `PaymentMethod.card.generated_from.payment_method_details.card_present`, and `PaymentRecord.payment_method_details.card_present`
  * Add support for `pricing_group` on `Charge.payment_method_details.link`
  * Add support for `tax_rates` on `Checkout.Session.shipping_options[]`, `Checkout.SessionCreateParams.shipping_options[]`, and `Checkout.SessionUpdateParams.shipping_options[]`
  * ⚠️ Add support for new value `daikin` on enums `Checkout.Session.automatic_surcharge.provider` and `PaymentLink.automatic_surcharge.provider`
  * Add support for `funding_types_blocked` on `Checkout.Session.payment_method_options.card.restrictions`
  * Add support for new value `sequra` on enums `ConfirmationTokenCreateParams.testHelpers.payment_method_data.type`, `PaymentIntentConfirmParams.payment_method_data.type`, `PaymentIntentCreateParams.payment_method_data.type`, `PaymentIntentUpdateParams.payment_method_data.type`, `SetupIntentConfirmParams.payment_method_data.type`, `SetupIntentCreateParams.payment_method_data.type`, and `SetupIntentUpdateParams.payment_method_data.type`
  * Add support for new value `sequra` on enums `ConfirmationToken.payment_method_preview.type` and `PaymentMethod.type`
  * Add support for new value `sequra` on enums `CustomerListPaymentMethodsParams.type`, `PaymentMethodCreateParams.type`, and `PaymentMethodListParams.type`
  * Add support for `healthcare` on `Issuing.AuthorizationCaptureParams.testHelpers.purchase_details`, `Issuing.AuthorizationCreateParams.testHelpers`, `Issuing.TransactionCreateForceCaptureParams.testHelpers.purchase_details`, and `Issuing.TransactionCreateUnlinkedRefundParams.testHelpers.purchase_details`
  * Change type of `Issuing.Authorization.healthcare.verification_status` from `enum('iias_merchant_exempt'|'iias_merchant_not_certified'|'iias_verified'|'not_verified') | null` to `enum('iias_merchant_exempt'|'iias_merchant_not_certified'|'iias_verified'|'not_verified')`
  * Add support for `is_anomalous` on `PaymentAttemptRecordReportGuaranteedParams`
  * Add support for new value `sequra` on enums `PaymentIntent.excluded_payment_method_types`, `PaymentIntentConfirmParams.excluded_payment_method_types`, `PaymentIntentCreateParams.excluded_payment_method_types`, `PaymentIntentUpdateParams.excluded_payment_method_types`, `SetupIntent.excluded_payment_method_types`, `SetupIntentCreateParams.excluded_payment_method_types`, and `SetupIntentUpdateParams.excluded_payment_method_types`
  * Add support for `aade_data` on `PaymentIntent.payment_method_options.card_present`
  * Change `Radar.PaymentEvaluation.payment_details.payment_method_details.card.first6` to be required
  * Change `Radar.PaymentEvaluation.payment_details.payment_method_details.card.last4` to be required
  * Add support for `feedback_option` on `Subscription.cancellation_details`
  * Add support for `application` on `V2.Payments.OffSessionPayment`
  * Add support for `status` on `V2.MoneyManagement.FinancialAccountStatementListParams`
  * Change `V2.Billing.ContractCreateParams.pricing_lines` to be optional

## <a id="22-5-0-alpha-1"></a>22.5.0-alpha.1 - 2026-07-29
This release changes the pinned API version to `2026-07-29.preview`.

* ⚠️ [#2793](https://github.com/stripe/stripe-node/pull/2793) Update generated code for private-preview <!-- .hark/changes/2026-07-30_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resources `V2.MoneyManagement.ReceivedDebitMandate`, `V2.Risk.Inquiry`, `V2.Signals.AccountActivity`, and `V2.Signals.AccountEvaluation`
  * Add support for `create` and `retrieve` methods on resource `V2.Signals.AccountEvaluation`
  * Add support for `create`, `del`, and `retrieve` methods on resource `V2.Signals.AccountActivity`
  * Add support for `list`, `retrieve`, and `update` methods on resource `V2.Risk.Inquiry`
  * Add support for `cancel`, `list`, and `retrieve` methods on resource `V2.MoneyManagement.ReceivedDebitMandate`
  * Add support for `rate_cards` on `Billing.CreditBalanceSummaryRetrieveParams.filter.applicability_scope`, `Billing.CreditGrant.applicability_config.scope`, and `Billing.CreditGrantCreateParams.applicability_config.scope`
  * ⚠️ Change type of `ConfirmationToken.payment_method_preview.gift_card.brand`, `GiftCard.brand`, `GiftCardCreateParams.brand`, `PaymentMethod.gift_card.brand`, `Terminal.ReaderActivateGiftCardParams.brand`, `Terminal.ReaderCashoutGiftCardParams.brand`, `Terminal.ReaderCheckGiftCardBalanceParams.brand`, and `Terminal.ReaderReloadGiftCardParams.brand` from `enum('fiserv_valuelink'|'givex'|'svs')` to `literal('svs')`
  * Add support for new value `tempo` on enum `Crypto.CustomerConsumerWallet.network`
  * Add support for new value `tempo` on enums `Crypto.OnrampSession.transaction_details.destination_network`, `Crypto.OnrampSessionCreateParams.destination_network`, `Crypto.OnrampSessionListParams.destination_network`, and `Crypto.OnrampTransactionLimitRetrieveParams.destination_network`
  * Add support for new value `tempo` on enums `Crypto.OnrampSession.transaction_details.destination_networks` and `Crypto.OnrampSessionCreateParams.destination_networks`
  * Add support for `tempo` on `Crypto.OnrampSession.transaction_details.wallet_addresses`
  * Add support for new value `try_again_later` on enum `GiftCardOperation.failure_code`
  * Add support for `healthcare` on `Issuing.Authorization`
  * Add support for `product_code` on `Issuing.CardCreateParams`, `Issuing.CardUpdateParams`, and `Issuing.Card`
  * Add support for `product_graduation_state` on `Issuing.Card`
  * Add support for `cvc` and `number` on `Radar.PaymentEvaluationCreateParams.payment_details.payment_method_details.card`
  * Change `Radar.PaymentEvaluationCreateParams.payment_details.payment_method_details.card.first6` to be optional
  * Change `Radar.PaymentEvaluationCreateParams.payment_details.payment_method_details.card.last4` to be optional
  * Add support for `card` on `Radar.PaymentEvaluation.payment_details.payment_method_details`
  * ⚠️ Change type of `Terminal.ReaderCollectPaymentMethodParams.collect_config.gift_card_brand` and `Terminal.ReaderProcessPaymentIntentParams.process_config.gift_card_brand` from `enum('fiserv_valuelink'|'givex'|'svs')` to `literal('svs')`
  * Add support for `gift_card` on `Terminal.ReaderPresentPaymentMethodParams.testHelpers`
  * Add support for new value `gift_card` on enum `Terminal.ReaderPresentPaymentMethodParams.testHelpers.type`
  * Add support for `amount_due` and `customer_balance_applied` on `V2.Billing.Intent.amount_details`
  * ⚠️ Change type of `V2.Core.AccountEvaluation.evaluations_triggered` from `literal('fraudulent_website')` to `enum('fraudulent_website'|'user_account_sharing'|'user_multi_accounting')`
  * Add support for `gross_settlement` on `V2.Core.Account.configuration.merchant`, `V2.Core.AccountCreateParams.configuration.merchant`, and `V2.Core.AccountUpdateParams.configuration.merchant`
  * ⚠️ Change type of `V2.MoneyManagement.DebitDispute.bank_transfer.network` from `literal('ach')` to `enum('ach'|'bacs')`
  * Add support for new values `beneficiary_unrecognized`, `mandate_canceled_by_stripe`, `mandate_canceled`, `no_advance_notice`, `originator_requested`, and `signature_invalid` on enum `V2.MoneyManagement.DebitDispute.bank_transfer.reason`
  * ⚠️ Remove support for `managed_by` on `V2.MoneyManagement.FinancialAccount`
  * Add support for `payout_intent` on `V2.MoneyManagement.OutboundPayment`
  * Add support for `settles_at` on `V2.MoneyManagement.ReceivedDebit`
  * Add support for `gb_bank_account` on `V2.MoneyManagement.ReceivedDebit.bank_transfer`
  * ⚠️ Change type of `V2.MoneyManagement.ReceivedDebit.bank_transfer.origin_type` from `literal('us_bank_account')` to `enum('gb_bank_account'|'us_bank_account')`
  * ⚠️ Change type of `V2.MoneyManagement.ReceivedDebit.bank_transfer.payment_method_type` from `literal('us_bank_account')` to `enum('gb_bank_account'|'us_bank_account')`
  * Add support for new value `scheduled` on enum `V2.MoneyManagement.ReceivedDebit.status`
  * Add support for new value `no_mandate` on enum `V2.MoneyManagement.ReceivedDebit.status_details.failed.reason`
  * Add support for `target_date` on `V2.Payments.OffSessionPaymentCreateParams` and `V2.Payments.OffSessionPayment`
  * Add support for `account_evaluation`, `fraudulent_website`, `payment_delinquency_exposure`, `user_account_sharing`, and `user_multi_accounting` on `V2.Signals.AccountSignal`
  * Add support for new values `fraudulent_website`, `user_account_sharing`, and `user_multi_accounting` on enums `V2.Signals.AccountSignal.type` and `V2.Signals.AccountSignalListParams.type`
  * Change type of `V2.MoneyManagement.FinancialAddressDebitSimulationDebitParams.network` from `literal('ach')` to `enum('ach'|'bacs')`
  * Add support for `received_debit_mandate` on `V2.MoneyManagement.ReceivedDebitListParams`
  * ⚠️ Remove support for `payout_intent` on `V2.MoneyManagement.OutboundPaymentCreateParams`
  * Change type of `V2.Core.AccountEvaluationCreateParams.signals` from `literal('fraudulent_website')` to `enum('fraudulent_website'|'user_account_sharing'|'user_multi_accounting')`
  * ⚠️ Remove support for `id` on `EventsV2SignalsAccountSignalFraudulentMerchantReadyEvent`
  * Add support for event notifications `V2MoneyManagementReceivedDebitCreatedEvent` and `V2MoneyManagementReceivedDebitScheduledEvent` with related object `V2.MoneyManagement.ReceivedDebit`
  * Add support for event notifications `V2MoneyManagementReceivedDebitMandateCanceledEvent`, `V2MoneyManagementReceivedDebitMandateCreatedEvent`, `V2MoneyManagementReceivedDebitMandateExpiredEvent`, `V2MoneyManagementReceivedDebitMandatePendingCancellationEvent`, and `V2MoneyManagementReceivedDebitMandateUpdatedEvent` with related object `V2.MoneyManagement.ReceivedDebitMandate`
  * Add support for event notification `V2SignalsAccountEvaluationCompleteEvent` with related object `V2.Signals.AccountEvaluation`
  * Add support for event notifications `V2SignalsAccountSignalFraudulentWebsiteReadyEvent` and `V2SignalsAccountSignalPaymentDelinquencyExposureReadyEvent` with related object `V2.Signals.AccountSignal`

## <a id="22-4-0-alpha-5"></a>22.4.0-alpha.5 - 2026-07-22
* ⚠️ [#2791](https://github.com/stripe/stripe-node/pull/2791) Update generated code for private-preview <!-- .hark/changes/2026-07-23_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resources `Billing.AlertNotification` and `Crypto.DepositAddress`
  * Add support for `create`, `list`, and `retrieve` methods on resource `Crypto.DepositAddress`
  * Add support for `list` method on resource `Billing.AlertNotification`
  * ⚠️ Add support for new values `partner_disabled_dispute_rate`, `partner_disabled_responsibilities`, `partner_disabled_restricted_business`, and `partner_disabled_suspected_fraud` on enums `Account.future_requirements.errors[].code`, `Account.requirements.errors[].code`, `BankAccount.future_requirements.errors[].code`, `BankAccount.requirements.errors[].code`, `Capability.future_requirements.errors[].code`, `Capability.requirements.errors[].code`, `Person.future_requirements.errors[].code`, and `Person.requirements.errors[].code`
  * Add support for new value `data_share_only` on enums `Charge.payment_method_details.card.three_d_secure.result`, `PaymentAttemptRecord.payment_method_details.card.three_d_secure.result`, `PaymentRecord.payment_method_details.card.three_d_secure.result`, and `SetupAttempt.payment_method_details.card.three_d_secure.result`
  * Add support for `vipps` on `ConfirmationToken.payment_method_preview`, `ConfirmationTokenCreateParams.testHelpers.payment_method_data`, `PaymentIntent.payment_method_options`, `PaymentIntentConfirmParams.payment_method_data`, `PaymentIntentConfirmParams.payment_method_options`, `PaymentIntentCreateParams.payment_method_data`, `PaymentIntentCreateParams.payment_method_options`, `PaymentIntentUpdateParams.payment_method_data`, `PaymentIntentUpdateParams.payment_method_options`, `PaymentMethodConfigurationCreateParams`, `PaymentMethodConfigurationUpdateParams`, `PaymentMethodConfiguration`, `PaymentMethodCreateParams`, `PaymentMethod`, `SetupIntentConfirmParams.payment_method_data`, `SetupIntentCreateParams.payment_method_data`, and `SetupIntentUpdateParams.payment_method_data`
  * Add support for new value `vipps` on enums `ConfirmationTokenCreateParams.testHelpers.payment_method_data.type`, `PaymentIntentConfirmParams.payment_method_data.type`, `PaymentIntentCreateParams.payment_method_data.type`, `PaymentIntentUpdateParams.payment_method_data.type`, `SetupIntentConfirmParams.payment_method_data.type`, `SetupIntentCreateParams.payment_method_data.type`, and `SetupIntentUpdateParams.payment_method_data.type`
  * Add support for new value `vipps` on enums `ConfirmationToken.payment_method_preview.type` and `PaymentMethod.type`
  * Add support for new value `sui` on enum `Crypto.CustomerConsumerWallet.network`
  * Add support for new value `sui` on enums `Crypto.OnrampSession.transaction_details.destination_network`, `Crypto.OnrampSessionCreateParams.destination_network`, `Crypto.OnrampSessionListParams.destination_network`, and `Crypto.OnrampTransactionLimitRetrieveParams.destination_network`
  * Add support for new value `sui` on enums `Crypto.OnrampSession.transaction_details.destination_networks` and `Crypto.OnrampSessionCreateParams.destination_networks`
  * Add support for `sui` on `Crypto.OnrampSession.transaction_details.wallet_addresses`
  * Add support for new value `vipps` on enums `CustomerListPaymentMethodsParams.type`, `PaymentMethodCreateParams.type`, and `PaymentMethodListParams.type`
  * Add support for `use_stripe_sdk` on `DelegatedCheckout.RequestedSessionConfirmParams`
  * Add support for new value `mb_way` on enums `Invoice.payment_settings.payment_method_types`, `InvoiceCreateParams.payment_settings.payment_method_types`, `InvoiceUpdateParams.payment_settings.payment_method_types`, `QuotePreviewInvoice.payment_settings.payment_method_types`, `Subscription.payment_settings.payment_method_types`, `SubscriptionCreateParams.payment_settings.payment_method_types`, and `SubscriptionUpdateParams.payment_settings.payment_method_types`
  * Add support for `ev_charging` on `PaymentIntentAmountDetailsLineItem.payment_method_options.card`, `PaymentIntentCaptureParams.amount_details.line_items[].payment_method_options.card`, `PaymentIntentConfirmParams.amount_details.line_items[].payment_method_options.card`, `PaymentIntentCreateParams.amount_details.line_items[].payment_method_options.card`, `PaymentIntentDecrementAuthorizationParams.amount_details.line_items[].payment_method_options.card`, `PaymentIntentIncrementAuthorizationParams.amount_details.line_items[].payment_method_options.card`, and `PaymentIntentUpdateParams.amount_details.line_items[].payment_method_options.card`
  * Add support for new values `ev_battery_exchanges`, `ev_charging_fee`, `evc_level_1`, `evc_level_2`, `evc_level_3`, `evc_level_4`, and `evc_level_5` on enums `PaymentIntentCaptureParams.amount_details.line_items[].payment_method_options.card.fleet_data.product_type`, `PaymentIntentConfirmParams.amount_details.line_items[].payment_method_options.card.fleet_data.product_type`, `PaymentIntentCreateParams.amount_details.line_items[].payment_method_options.card.fleet_data.product_type`, `PaymentIntentDecrementAuthorizationParams.amount_details.line_items[].payment_method_options.card.fleet_data.product_type`, `PaymentIntentIncrementAuthorizationParams.amount_details.line_items[].payment_method_options.card.fleet_data.product_type`, and `PaymentIntentUpdateParams.amount_details.line_items[].payment_method_options.card.fleet_data.product_type`
  * Add support for new value `vipps` on enums `PaymentIntent.excluded_payment_method_types`, `PaymentIntentConfirmParams.excluded_payment_method_types`, `PaymentIntentCreateParams.excluded_payment_method_types`, `PaymentIntentUpdateParams.excluded_payment_method_types`, `SetupIntent.excluded_payment_method_types`, `SetupIntentCreateParams.excluded_payment_method_types`, and `SetupIntentUpdateParams.excluded_payment_method_types`
  * ⚠️ Change type of `PaymentIntent.allowed_payment_method_types` from `string` to `enum`
  * Add support for `tax_items` on `PaymentIntent.payment_details.car_rental_data[].total.tax`, `PaymentIntent.payment_details.flight_data[].total.tax`, and `PaymentIntent.payment_details.lodging_data[].total.tax`
  * ⚠️ Remove support for `taxes` on `PaymentIntent.payment_details.car_rental_data[].total.tax`, `PaymentIntent.payment_details.flight_data[].total.tax`, and `PaymentIntent.payment_details.lodging_data[].total.tax`
  * Change `PaymentRecordCreateParams.closed` to be optional
  * Change `PaymentRecordCreateParams.funded` to be optional
  * Add support for `card` on `Radar.PaymentEvaluationCreateParams.payment_details.payment_method_details`
  * ⚠️ Remove support for `acss_debit`, `afterpay_clearpay`, `alipay`, `alma`, `amazon_pay`, `au_becs_debit`, `bacs_debit`, `bancontact`, `billie`, `bizum`, `blik`, `boleto`, `card_present`, `cashapp`, `crypto`, `customer_balance`, `eps`, `fpx`, `gift_card`, `giropay`, `gopay`, `grabpay`, `id_bank_transfer`, `ideal`, `interac_present`, `kakao_pay`, `konbini`, `kr_card`, `mb_way`, `mobilepay`, `multibanco`, `naver_pay`, `nz_bank_account`, `oxxo`, `p24`, `pay_by_bank`, `payco`, `paynow`, `paypal`, `paypay`, `payto`, `pix`, `promptpay`, `qris`, `rechnung`, `revolut_pay`, `samsung_pay`, `satispay`, `scalapay`, `sepa_debit`, `shopeepay`, `sofort`, `stripe_balance`, `sunbit`, `swish`, `tamara`, `twint`, `upi`, `us_bank_account`, `wechat_pay`, and `zip` on `SharedPayment.GrantedToken.payment_method_details`
  * ⚠️ Add support for new value `shop_pay` on enum `SharedPayment.GrantedToken.payment_method_details.type`
  * ⚠️ Remove support for values `acss_debit`, `afterpay_clearpay`, `alipay`, `alma`, `amazon_pay`, `au_becs_debit`, `bacs_debit`, `bancontact`, `billie`, `bizum`, `blik`, `boleto`, `card_present`, `cashapp`, `crypto`, `custom`, `customer_balance`, `eps`, `fpx`, `gift_card`, `giropay`, `gopay`, `grabpay`, `id_bank_transfer`, `ideal`, `interac_present`, `kakao_pay`, `konbini`, `kr_card`, `mb_way`, `mobilepay`, `multibanco`, `naver_pay`, `nz_bank_account`, `oxxo`, `p24`, `pay_by_bank`, `payco`, `paynow`, `paypal`, `paypay`, `payto`, `pix`, `promptpay`, `qris`, `rechnung`, `revolut_pay`, `samsung_pay`, `satispay`, `scalapay`, `sepa_debit`, `shopeepay`, `sofort`, `stripe_balance`, `sunbit`, `swish`, `tamara`, `twint`, `upi`, `us_bank_account`, `wechat_pay`, and `zip` from enum `SharedPayment.GrantedToken.payment_method_details.type`
  * Add support for `spend_card` on `V2.Core.Account.configuration.card_creator.capabilities.commercial.stripe`, `V2.Core.AccountCreateParams.configuration.card_creator.capabilities.commercial.stripe`, and `V2.Core.AccountUpdateParams.configuration.card_creator.capabilities.commercial.stripe`
  * Add support for new value `commercial.stripe.spend_card` on enums `V2.Core.Account.future_requirements.entries[].impact.restricts_capabilities[].capability` and `V2.Core.Account.requirements.entries[].impact.restricts_capabilities[].capability`
  * Add support for new value `payment_delinquency_exposure` on enums `V2.Signals.AccountSignal.type` and `V2.Signals.AccountSignalListParams.type`
  * Add support for new value `commercial.stripe.spend_card` on enum `EventsV2CoreAccountIncludingConfigurationCardCreatorCapabilityStatusUpdatedEvent.updated_capability`

## <a id="22-4-0-alpha-4"></a>22.4.0-alpha.4 - 2026-07-16
* ⚠️ [#2782](https://github.com/stripe/stripe-node/pull/2782) Update generated code for private-preview <!-- .hark/changes/2026-07-16_stripe-openapi_update-generated-code.change.md -->
  * ⚠️ Remove support for resource `FrMealVouchersOnboarding`
  * ⚠️ Remove support for `create`, `list`, `retrieve`, and `update` methods on resource `FrMealVouchersOnboarding`
  * Add support for `create` method on resource `PaymentRecord`
  * Add support for new value `chaps` on enums `FundingInstructions.bank_transfer.financial_addresses[].supported_networks` and `PaymentIntent.next_action.display_bank_transfer_instructions.financial_addresses[].supported_networks`
  * ⚠️ Remove support for `financial_accounts_transactions`, `financial_accounts`, and `recipients_list` on `AccountSessionCreateParams.components`
  * Add support for `smart_disputes_management` on `AccountSession.components.disputes_list.features`, `AccountSession.components.payment_details.features`, `AccountSession.components.payment_disputes.features`, and `AccountSession.components.payments.features`
  * ⚠️ Add support for new value `ic_nif` on enums `Checkout.Session.collected_information.tax_id.type`, `Checkout.Session.customer_details.tax_ids[].type`, `Invoice.customer_tax_ids[].type`, `Order.tax_details.tax_ids[].type`, `QuotePreviewInvoice.customer_tax_ids[].type`, `Tax.Calculation.customer_details.tax_ids[].type`, and `Tax.Transaction.customer_details.tax_ids[].type`
  * Add support for new values `financial_connections.account.expected_deactivation_date_updated`, `financial_connections.account.supported_payment_method_types_updated`, `financial_connections.account.upcoming_deactivation`, `financial_connections.authorization.expected_deactivation_date_updated`, and `financial_connections.authorization.upcoming_deactivation` on enum `Event.type`
  * Add support for `mode` on `FinancialConnections.Session.manual_entry`
  * Add support for new values `alipay` and `sequra` on enums `Invoice.payment_settings.payment_method_types`, `InvoiceCreateParams.payment_settings.payment_method_types`, `InvoiceUpdateParams.payment_settings.payment_method_types`, `QuotePreviewInvoice.payment_settings.payment_method_types`, `Subscription.payment_settings.payment_method_types`, `SubscriptionCreateParams.payment_settings.payment_method_types`, and `SubscriptionUpdateParams.payment_settings.payment_method_types`
  * Add support for new value `stripe_internal_error` on enum `Issuing.Authorization.request_history[].reason`
  * Add support for `business_name` on `Issuing.Card.shipping`
  * Add support for new value `correos` on enum `Issuing.Card.shipping.carrier`
  * ⚠️ Change type of `Issuing.Transaction.network_data.trace_id` from `IssuingTransactionTraceId` to `IssuingTransactionTraceId | null`
  * Add support for `pause_schedules` on `QuotePreviewSubscriptionSchedule`, `SubscriptionScheduleCreateParams`, `SubscriptionScheduleUpdateParams`, and `SubscriptionSchedule`
  * Add support for `trial` on `QuotePreviewSubscriptionSchedule.phases[]` and `SubscriptionSchedule.phases[]`
  * Add support for `payment_record` on `RefundCreateParams`
  * Add support for `redirect_to_url` on `SharedPayment.IssuedToken.next_action`
  * ⚠️ Change type of `SharedPayment.IssuedToken.next_action.type` from `literal('use_stripe_sdk')` to `enum('redirect_to_url'|'use_stripe_sdk')`
  * Add support for new values `financial_connections.account.expected_deactivation_date_updated`, `financial_connections.account.supported_payment_method_types_updated`, `financial_connections.account.upcoming_deactivation`, `financial_connections.authorization.expected_deactivation_date_updated`, and `financial_connections.authorization.upcoming_deactivation` on enums `WebhookEndpointCreateParams.enabled_events` and `WebhookEndpointUpdateParams.enabled_events`
  * Add support for snapshot events `FinancialConnectionsAccountExpectedDeactivationDateUpdatedEvent`, `FinancialConnectionsAccountSupportedPaymentMethodTypesUpdatedEvent`, and `FinancialConnectionsAccountUpcomingDeactivationEvent` with resource `FinancialConnections.Account`
  * Add support for snapshot events `FinancialConnectionsAuthorizationExpectedDeactivationDateUpdatedEvent` and `FinancialConnectionsAuthorizationUpcomingDeactivationEvent` with resource `FinancialConnections.Authorization`

## <a id="22-4-0-alpha-3"></a>22.4.0-alpha.3 - 2026-07-08
This release changes the pinned API version to `2026-07-08.preview`.

* ⚠️ [#2777](https://github.com/stripe/stripe-node/pull/2777) Update generated code for private-preview <!-- .hark/changes/2026-07-08_stripe-openapi_update-generated-code.change.md -->
  * Add support for `activate_gift_card`, `cashout_gift_card`, `check_gift_card_balance`, and `reload_gift_card` methods on resource `Terminal.Reader`
  * Add support for `administrative_address` and `principal_place_of_business` on `Account.company`
  * Add support for `aggregation_period` on `Billing.AlertRecovered`
  * ⚠️ Add support for new values `mass_transit_parking_tax` and `parking_tax` on enums `Tax.Calculation.shipping_cost.tax_breakdown[].tax_rate_details.tax_type`, `Tax.Calculation.tax_breakdown[].tax_rate_details.tax_type`, `Tax.CalculationLineItem.tax_breakdown[].tax_rate_details.tax_type`, and `Tax.Transaction.shipping_cost.tax_breakdown[].tax_rate_details.tax_type`
  * ⚠️ Add support for new values `bnp_paribas`, `citibank`, and `mbsb_bank` on enums `Charge.payment_method_details.fpx.bank`, `ConfirmationToken.payment_method_preview.fpx.bank`, `PaymentAttemptRecord.payment_method_details.fpx.bank`, `PaymentMethod.fpx.bank`, `PaymentRecord.payment_method_details.fpx.bank`, and `SharedPayment.GrantedToken.payment_method_details.fpx.bank`
  * Add support for `address_collection_precision` on `Checkout.Session.automatic_tax`
  * Add support for `tax_id` on `Checkout.Session.collected_information`
  * ⚠️ Remove support for `tax_ids` on `Checkout.Session.collected_information`
  * Add support for `setup_future_usage` on `Checkout.Session.payment_method_options.payco`, `Checkout.Session.payment_method_options.samsung_pay`, `PaymentIntent.payment_method_options.payco`, `PaymentIntent.payment_method_options.paypay`, `PaymentIntent.payment_method_options.samsung_pay`, `PaymentIntentConfirmParams.payment_method_options.paypay`, `PaymentIntentCreateParams.payment_method_options.paypay`, and `PaymentIntentUpdateParams.payment_method_options.paypay`
  * Add support for `network` on `Dispute.payment_method_details.card`
  * Add support for `require_payment_method_support` on `FinancialConnections.Session.filters`
  * Add support for `network_data` on `Issuing.Authorization.request_history[]`
  * Add support for `acquiring_institution_country`, `acquiring_institution_id`, `retrieval_reference_number`, `routed_network`, and `trace_id` on `Issuing.Transaction.network_data`
  * Add support for new values `boku_promptpay`, `capchase_pay`, `check_scan`, `click_to_pay`, `demo_pay`, `duitnow`, `dummy_auth_push`, `dummy_passthrough_card`, `edenred`, `gcash`, `getbalance`, `knet`, `kr_market`, `kriya`, `momo`, `mondu`, `netbanking`, `ng_bank_transfer`, `ng_bank`, `ng_card`, `ng_market`, `ng_ussd`, `ng_wallet`, `octopus`, `paper_check`, `sequra`, `shop_pay`, `south_korea_market`, `test_pay`, `truemoney`, `us_cash_voucher`, `vipps`, and `wero` on enums `PaymentIntentConfirmParams.allowed_payment_method_types`, `PaymentIntentCreateParams.allowed_payment_method_types`, and `PaymentIntentUpdateParams.allowed_payment_method_types`
  * Add support for `custom_fields`, `description`, and `footer` on `Quote.invoice_settings`, `QuotePreviewSubscriptionSchedule.default_settings.invoice_settings`, `QuotePreviewSubscriptionSchedule.phases[].invoice_settings`, `SubscriptionSchedule.default_settings.invoice_settings`, and `SubscriptionSchedule.phases[].invoice_settings`
  * Add support for `paypay` on `SetupAttempt.payment_method_details`
  * Add support for new values `mass_transit_parking_tax` and `parking_tax` on enum `Tax.RegistrationCreateParams.country_options.us.type`
  * Add support for `mass_transit_parking_tax` and `parking_tax` on `Tax.Registration.country_options.us`
  * ⚠️ Add support for new values `mass_transit_parking_tax` and `parking_tax` on enum `Tax.Registration.country_options.us.type`
  * Add support for `gift_card_brand` on `Terminal.ReaderCollectPaymentMethodParams.collect_config` and `Terminal.ReaderProcessPaymentIntentParams.process_config`
  * Add support for `activate_gift_card`, `cashout_gift_card`, `check_gift_card_balance`, `deactivate_gift_card`, and `reload_gift_card` on `Terminal.Reader.action`
  * ⚠️ Add support for new values `activate_gift_card`, `cashout_gift_card`, `check_gift_card_balance`, `deactivate_gift_card`, and `reload_gift_card` on enum `Terminal.Reader.action.type`
  * Add support for `status_transitions` on `V2.Billing.Contract`
  * ⚠️ Remove support for `one_time_fees` on `V2.Billing.ContractCreateParams` and `V2.Billing.Contract`
  * ⚠️ Remove support for `status_details` on `V2.Billing.Contract`
  * Add support for `id` and `priority` on `V2.Billing.Contract.pricing_lines.data[].pricing.price_details.pricing_overrides.data[]`
  * ⚠️ Remove support for `pricing_override` on `V2.Billing.Contract.pricing_lines.data[].pricing.price_details.pricing_overrides.data[]`
  * ⚠️ Remove support for `tiering_mode` and `tiers` on `V2.Billing.Contract.pricing_lines.data[].pricing.price_details.pricing_overrides.data[].overwrite_price`, `V2.Billing.ContractCreateParams.pricing_lines[].pricing.price_details.pricing_overrides[].overwrite_price`, `V2.Billing.ContractUpdateParams.pricing_line_actions[].add.pricing.price_details.pricing_overrides[].overwrite_price`, `V2.Billing.ContractUpdateParams.pricing_line_actions[].update.pricing.price_details.pricing_override_actions[].add.overwrite_price`, and `V2.Billing.ContractUpdateParams.pricing_override_actions[].add.overwrite_price`
  * Add support for `multiply_pricing` on `V2.Billing.Contract.pricing_overrides.data[]`, `V2.Billing.ContractCreateParams.pricing_overrides[]`, and `V2.Billing.ContractUpdateParams.pricing_override_actions[].add`
  * ⚠️ Remove support for `multiplier` on `V2.Billing.Contract.pricing_overrides.data[]`, `V2.Billing.ContractCreateParams.pricing_overrides[]`, and `V2.Billing.ContractUpdateParams.pricing_override_actions[].add`
  * ⚠️ Change type of `V2.Billing.Contract.pricing_overrides.data[].type`, `V2.Billing.ContractCreateParams.pricing_overrides[].type`, and `V2.Billing.ContractUpdateParams.pricing_override_actions[].add.type` from `literal('multiplier')` to `literal('multiply_pricing')`
  * Add support for `related_network_object` on `V2.Core.AccountListParams` and `V2.Core.Account`
  * ⚠️ Add support for new value `network_business_profile_wallet` on enum `V2.Core.Account.configuration.recipient.default_outbound_destination.type`
  * Add support for `network_business_profile_wallet` on `V2.MoneyManagement.PayoutMethod`
  * Add support for new value `network_business_profile_wallet` on enums `V2.MoneyManagement.OutboundSetupIntentCreateParams.payout_method_data.type`, `V2.MoneyManagement.OutboundSetupIntentUpdateParams.payout_method_data.type`, and `V2.MoneyManagement.PayoutMethod.type`
  * Add support for `stripe_network_transfer` on `V2.MoneyManagement.ReceivedCredit`
  * Add support for new value `stripe_network_transfer` on enum `V2.MoneyManagement.ReceivedCredit.type`
  * ⚠️ Remove support for value `one_time_fees` from enums `V2.Billing.ContractActivateParams.include`, `V2.Billing.ContractCancelParams.include`, `V2.Billing.ContractCreateParams.include`, `V2.Billing.ContractListParams.include`, `V2.Billing.ContractRetrieveParams.include`, and `V2.Billing.ContractUpdateParams.include`
  * ⚠️ Change type of `V2.Billing.ContractCreateParams.pricing_lines[].ends_at.type`, `V2.Billing.ContractCreateParams.pricing_lines[].pricing.price_details.pricing_overrides[].ends_at.type`, `V2.Billing.ContractCreateParams.pricing_overrides[].ends_at.type`, and `V2.Billing.ContractUpdateParams.pricing_line_actions[].add.pricing.price_details.pricing_overrides[].ends_at.type` from `enum('contract_end'|'timestamp')` to `literal('timestamp')`
  * ⚠️ Change type of `V2.Billing.ContractCreateParams.pricing_lines[].pricing.price_details.pricing_overrides[].starts_at.type`, `V2.Billing.ContractCreateParams.pricing_lines[].starts_at.type`, `V2.Billing.ContractCreateParams.pricing_overrides[].starts_at.type`, and `V2.Billing.ContractUpdateParams.pricing_line_actions[].add.pricing.price_details.pricing_overrides[].starts_at.type` from `enum('contract_start'|'timestamp')` to `literal('timestamp')`
  * Change `V2.Billing.ContractCreateParams.pricing_overrides[].priority` and `V2.Billing.ContractUpdateParams.pricing_override_actions[].add.priority` to be optional
  * ⚠️ Change type of `V2.Billing.ContractUpdateParams.pricing_line_actions[].add.ends_at.type`, `V2.Billing.ContractUpdateParams.pricing_line_actions[].update.ends_at.type`, `V2.Billing.ContractUpdateParams.pricing_line_actions[].update.pricing.price_details.pricing_override_actions[].add.ends_at.type`, `V2.Billing.ContractUpdateParams.pricing_line_actions[].update.pricing.price_details.pricing_override_actions[].update.ends_at.type`, `V2.Billing.ContractUpdateParams.pricing_override_actions[].add.ends_at.type`, and `V2.Billing.ContractUpdateParams.pricing_override_actions[].update.ends_at.type` from `enum('billing_period_end'|'timestamp')` to `literal('timestamp')`
  * ⚠️ Change type of `V2.Billing.ContractUpdateParams.pricing_line_actions[].add.starts_at.type`, `V2.Billing.ContractUpdateParams.pricing_line_actions[].update.pricing.price_details.pricing_override_actions[].add.starts_at.type`, `V2.Billing.ContractUpdateParams.pricing_line_actions[].update.pricing.price_details.pricing_override_actions[].update.starts_at.type`, `V2.Billing.ContractUpdateParams.pricing_line_actions[].update.starts_at.type`, `V2.Billing.ContractUpdateParams.pricing_override_actions[].add.starts_at.type`, and `V2.Billing.ContractUpdateParams.pricing_override_actions[].update.starts_at.type` from `enum('billing_period_start'|'timestamp')` to `literal('timestamp')`
  * Add support for event notifications `V2BillingContractActivatedEvent`, `V2BillingContractCanceledEvent`, `V2BillingContractCreatedEvent`, `V2BillingContractEndedEvent`, and `V2BillingContractUpdatedEvent` with related object `V2.Billing.Contract`

## <a id="22-4-0-alpha-2"></a>22.4.0-alpha.2 - 2026-07-01
This release changes the pinned API version to `2026-07-01.preview`.

* ⚠️ [#2774](https://github.com/stripe/stripe-node/pull/2774) Update generated code for private-preview <!-- .hark/changes/2026-07-02_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resources `Crypto.CustomerConsumerWallet`, `Crypto.CustomerPaymentToken`, `Crypto.Customer`, `Crypto.OnrampSession`, and `Crypto.OnrampTransactionLimits`
  * Add support for `list` and `retrieve` methods on resource `Crypto.Customer`
  * Add support for `checkout`, `create`, `list`, `quote`, and `retrieve` methods on resource `Crypto.OnrampSession`
  * Add support for `retrieve` method on resource `Crypto.OnrampTransactionLimits`
  * Add support for `redaction` on `Card`, `Charge`, `Checkout.Session`, `Customer`, `Issuing.Authorization`, `Issuing.Card`, `Issuing.Cardholder`, `Issuing.Dispute`, `Issuing.Transaction`, `PaymentIntent`, `PaymentMethod`, `SetupIntent`, `Source`, and `Token`
  * ⚠️  Add support for new value `tax_fund` on enum `BalanceTransaction.type`
  * Change `Billing.CreditGrant.priority` to be required
  * Add support for `disclaimer_variant` on `Capital.FinancingOffer` and `Capital.FinancingSummary.details`
  * Add support for `buyer_id` on `Charge.payment_method_details.bizum`, `ConfirmationToken.payment_method_preview.bizum`, `ConfirmationToken.payment_method_preview.blik`, `PaymentAttemptRecord.payment_method_details.bizum`, `PaymentMethod.bizum`, `PaymentMethod.blik`, `PaymentRecord.payment_method_details.bizum`, `SharedPayment.GrantedToken.payment_method_details.bizum`, and `SharedPayment.GrantedToken.payment_method_details.blik`
  * Add support for `electronic_commerce_indicator` and `transaction_link_id` on `Charge.payment_method_details.card`
  * Add support for `amount_received` and `amount_requested` on `Charge.payment_method_details.crypto`, `PaymentAttemptRecord.payment_method_details.crypto`, and `PaymentRecord.payment_method_details.crypto`
  * ⚠️  Add support for new value `sui` on enums `Charge.payment_method_details.crypto.network`, `PaymentAttemptRecord.payment_method_details.crypto.network`, and `PaymentRecord.payment_method_details.crypto.network`
  * ⚠️  Add support for new value `usdsui` on enums `Charge.payment_method_details.crypto.token_currency`, `PaymentAttemptRecord.payment_method_details.crypto.token_currency`, and `PaymentRecord.payment_method_details.crypto.token_currency`
  * Add support for `fingerprint` on `Charge.payment_method_details.gift_card`, `Charge.payment_method_details.pix`, `ConfirmationToken.payment_method_preview.pix`, `PaymentAttemptRecord.payment_method_details.gift_card`, `PaymentMethod.pix`, `PaymentRecord.payment_method_details.gift_card`, `SetupAttempt.payment_method_details.pix`, and `SharedPayment.GrantedToken.payment_method_details.pix`
  * Add support for `address_collection_precision` on `Checkout.SessionCreateParams.automatic_tax`
  * Add support for `sunbit` on `Checkout.Session.payment_method_options`, `Checkout.SessionCreateParams.payment_method_options`, `PaymentIntent.payment_method_options`, `PaymentIntentConfirmParams.payment_method_options`, `PaymentIntentCreateParams.payment_method_options`, and `PaymentIntentUpdateParams.payment_method_options`
  * Add support for `billing_cycle_anchor_config` on `Checkout.SessionCreateParams.subscription_data`
  * Add support for `subscription` on `Checkout.Session.items[]`
  * Add support for `wechat_pay` on `Checkout.Session.payment_method_options`
  * Add support for `mastercard_compliance` on `Dispute.evidence.enhanced_evidence`, `Dispute.evidence_details.enhanced_eligibility`, and `DisputeUpdateParams.evidence.enhanced_evidence`
  * ⚠️  Add support for new value `mastercard_compliance` on enum `Dispute.enhanced_eligibility_types`
  * Add support for `active` on `FinancialConnections.Account.status_details` and `FinancialConnections.Authorization.status_details`
  * Change type of `FinancialConnections.SessionCreateParams.limits.accounts` from `longInteger` to `emptyable(longInteger)`
  * ⚠️  Remove support for `deactivation` on `GiftCardOperation`
  * ⚠️  Remove support for value `deactivation` from enum `GiftCardOperation.type`
  * ⚠️  Add support for new value `validated` on enum `Identity.VerificationSession.redaction.status`
  * Add support for new value `satispay` on enums `InvoiceCreateParams.payment_settings.payment_method_types`, `InvoiceUpdateParams.payment_settings.payment_method_types`, `SubscriptionCreateParams.payment_settings.payment_method_types`, and `SubscriptionUpdateParams.payment_settings.payment_method_types`
  * Add support for `pause` on `InvoiceCreatePreviewParams.subscription_details`
  * ⚠️  Add support for new value `satispay` on enums `Invoice.payment_settings.payment_method_types`, `QuotePreviewInvoice.payment_settings.payment_method_types`, and `Subscription.payment_settings.payment_method_types`
  * Add support for `merchant_amount_exchange_rate` on `Issuing.Authorization` and `Issuing.Transaction`
  * Add support for `device_id` on `Issuing.Authorization.token_details.network_data.device` and `Issuing.Token.network_data.device`
  * Add support for `program` on `Issuing.Card`
  * Add support for `payment_method_details` on `PaymentAttemptRecordReportFailedParams` and `PaymentRecordReportPaymentAttemptFailedParams`
  * Add support for `reason` on `PaymentAttemptRecordReportRefundParams` and `PaymentRecordReportRefundParams`
  * ⚠️  Remove support for `stored_credential_usage` on `PaymentAttemptRecord.payment_method_details.card` and `PaymentRecord.payment_method_details.card`
  * ⚠️  Change `PaymentAttemptRecord.payment_method_details.card.description` and `PaymentRecord.payment_method_details.card.description` to be optional
  * ⚠️  Change `PaymentAttemptRecord.payment_method_details.card.iin` and `PaymentRecord.payment_method_details.card.iin` to be optional
  * ⚠️  Change `PaymentAttemptRecord.payment_method_details.card.issuer` and `PaymentRecord.payment_method_details.card.issuer` to be optional
  * Add support for `amount_reconciliation` on `PaymentIntent.payment_method_options.crypto`, `PaymentIntentConfirmParams.payment_method_options.crypto`, `PaymentIntentCreateParams.payment_method_options.crypto`, and `PaymentIntentUpdateParams.payment_method_options.crypto`
  * Add support for `setup_future_usage` on `PaymentIntent.payment_method_options.satispay`, `PaymentIntentConfirmParams.payment_method_options.satispay`, `PaymentIntentCreateParams.payment_method_options.satispay`, and `PaymentIntentUpdateParams.payment_method_options.satispay`
  * Add support for `release_details` on `Reserve.Hold`
  * Add support for `satispay` on `SetupAttempt.payment_method_details`
  * Add support for `custom_fields`, `description`, and `footer` on `Subscription.invoice_settings`, `SubscriptionCreateParams.invoice_settings`, and `SubscriptionUpdateParams.invoice_settings`
  * Add support for `payment_method_options` and `payment_method` on `TopupCreateParams`
  * ⚠️  Remove support for value `invoice_payment.detached` from enums `WebhookEndpointCreateParams.enabled_events` and `WebhookEndpointUpdateParams.enabled_events`
  * Add support for new value `2026-06-24.dahlia` on enum `WebhookEndpointCreateParams.api_version`
  * Add support for `connect_permissions` and `permissions` on `V2.Iam.ApiKeyCreateParams`, `V2.Iam.ApiKeyUpdateParams`, and `V2.Iam.ApiKey`
  * Add support for `credit` on `V2.MoneyManagement.FinancialAccount`
  * ⚠️  Add support for new value `credit` on enum `V2.MoneyManagement.FinancialAccount.type`
  * Add support for new value `currency_required` on enum `V2.MoneyManagement.PayoutIntent.next_action.handle_failure.failure_reason`
  * Add support for new values `issuing_authorization`, `issuing_transaction`, and `platform_funded_credit_transaction` on enums `V2.MoneyManagement.Transaction.category` and `V2.MoneyManagement.TransactionEntry.transaction_details.category`
  * Add support for `account`, `issuing_authorization`, `issuing_dispute`, and `issuing_transaction` on `V2.MoneyManagement.Transaction.flow` and `V2.MoneyManagement.TransactionEntry.transaction_details.flow`
  * Add support for new values `issuing_authorization`, `issuing_dispute`, and `issuing_transaction` on enums `V2.MoneyManagement.Transaction.flow.type` and `V2.MoneyManagement.TransactionEntry.transaction_details.flow.type`
  * Add support for new value `credit` on enum `V2.MoneyManagement.FinancialAccountListParams.types`
  * Change type of `V2.MoneyManagement.FinancialAccountCreateParams.type` from `literal('storage')` to `enum('credit'|'storage')`
  * Add support for `expires_at` on `V2.Iam.ApiKeyCreateParams`
  * Add support for error codes `anomalous_money_movement_request`, `failed_tax_calculation`, `financial_account_balance_does_not_support_currency`, `financial_account_capability_not_enabled`, and `financial_account_capability_restricted` on `Invoice.last_finalization_error`, `PaymentIntent.last_payment_error`, `QuotePreviewInvoice.last_finalization_error`, `SetupAttempt.setup_error`, `SetupIntent.last_setup_error`, `StripeError`, and `Terminal.Reader.action.api_error`

## <a id="22-4-0-alpha-1"></a>22.4.0-alpha.1 - 2026-06-24
This release changes the pinned API version to `2026-06-24.preview`.

* ⚠️ [#2757](https://github.com/stripe/stripe-node/pull/2757) Update generated code for private-preview <!-- .hark/changes/2026-06-24_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resources `V2.Billing.ContractPricingLineQuantityChange`, `V2.Core.Health.AlertHistoryEntry`, `V2.Core.Health.Alert`, `V2.MoneyManagement.FinancialAddressDebitSimulation`, and `V2.MoneyManagement.PayoutIntent`
  * ⚠️ Remove support for resource `V2.Billing.ContractLicensePricingQuantityChange`
  * Add support for `report_offer_acceptance` method on resource `Issuing.CreditUnderwritingRecord`
  * Add support for `provisional_credit` test helper method on resource `Issuing.Dispute`
  * Add support for `report_early_fraud_warning` method on resource `PaymentAttemptRecord`
  * Add support for `search` method on resource `PaymentRecord`
  * Add support for `debit` method on resource `V2.MoneyManagement.FinancialAddressDebitSimulation`
  * Add support for `cancel`, `create`, `list`, `retrieve`, and `update` methods on resource `V2.MoneyManagement.PayoutIntent`
  * Add support for `list` and `retrieve` methods on resource `V2.Core.Health.Alert`
  * Add support for `del` method on resource `V2.Billing.Contract`
  * ⚠️ Remove support for `performance_location_details` on `Tax.TransactionLineItem`
  * Add support for `financial_accounts_transactions`, `financial_accounts`, and `recipients_list` on `AccountSession.components` and `AccountSessionCreateParams.components`
  * Add support for `location` and `reader` on `Charge.payment_method_details.gift_card`, `GiftCardOperation`, `PaymentAttemptRecord.payment_method_details.gift_card`, and `PaymentRecord.payment_method_details.gift_card`
  * Add support for `subscription` on `Checkout.SessionCreateParams.items[]`
  * Add support for `items` on `Checkout.Session`
  * Add support for `brand` on `Checkout.Session.current_attempt.payment_method_details.card`
  * Add support for `network_data` on `Issuing.AuthorizationCaptureParams.testHelpers` and `Issuing.TransactionCreateForceCaptureParams.testHelpers`
  * Add support for `enriched_merchant_data` on `Issuing.Authorization`
  * Add support for `available_balance` and `current_balance` on `Issuing.Authorization.balance_response`
  * ⚠️ Remove support for `amount` on `Issuing.Authorization.balance_response`
  * Add support for `decision_deadline_updated_at` on `Issuing.CreditUnderwritingRecord`
  * Add support for `acquirer_reference_number` on `Issuing.Transaction.network_data`
  * Change `PaymentAttemptRecordReportRefundParams.outcome` to be optional
  * Add support for `tip` on `PaymentIntentCaptureParams.amount_details`, `PaymentIntentConfirmParams.amount_details`, `PaymentIntentCreateParams.amount_details`, `PaymentIntentDecrementAuthorizationParams.amount_details`, `PaymentIntentIncrementAuthorizationParams.amount_details`, and `PaymentIntentUpdateParams.amount_details`
  * Add support for `billing_cycle_anchor` on `V2.Billing.ContractCreateParams` and `V2.Billing.Contract`
  * ⚠️ Remove support for `contract_line_details`, `contract_value_details`, and `license_quantities` on `V2.Billing.Contract`
  * Add support for `bill_settings_details` on `V2.Billing.Contract.billing_settings` and `V2.Billing.ContractCreateParams.billing_settings`
  * Add support for `billing_profile_details` and `collection_settings_details` on `V2.Billing.Contract.billing_settings`
  * ⚠️ Remove support for `contract_billing_details` on `V2.Billing.Contract.billing_settings` and `V2.Billing.ContractCreateParams.billing_settings`
  * ⚠️ Change type of `V2.Billing.Contract.one_time_fees` from `array(an object)` to `an object`
  * ⚠️ Change type of `V2.Billing.Contract.pricing_lines` from `array(an object)` to `an object`
  * ⚠️ Change type of `V2.Billing.Contract.pricing_overrides` from `array(an object)` to `an object`
  * ⚠️ Change `V2.Billing.Contract.pricing_lines` to be optional
  * ⚠️ Change `V2.Billing.Contract.pricing_overrides` to be optional
  * ⚠️ Add support for new value `money_manager` on enums `V2.Core.Account.applied_configurations`, `V2.Core.AccountCloseParams.applied_configurations`, and `V2.Core.AccountListParams.applied_configurations`
  * ⚠️ Remove support for value `storer` from enums `V2.Core.Account.applied_configurations`, `V2.Core.AccountCloseParams.applied_configurations`, and `V2.Core.AccountListParams.applied_configurations`
  * Add support for `ach`, `becs`, `eft`, `fedwire`, `fps`, `npp`, `rtp`, `sepa_credit`, `sepa_instant`, and `swift` on `V2.Core.Account.configuration.recipient.capabilities.bank_accounts`, `V2.Core.AccountCreateParams.configuration.recipient.capabilities.bank_accounts`, and `V2.Core.AccountUpdateParams.configuration.recipient.capabilities.bank_accounts`
  * Add support for `consumer_money_manager` on `V2.Core.Account.identity.attestations.terms_of_service`, `V2.Core.AccountCreateParams.identity.attestations.terms_of_service`, and `V2.Core.AccountUpdateParams.identity.attestations.terms_of_service`
  * Add support for `crypto_money_manager` on `V2.Core.Account.identity.attestations.terms_of_service`, `V2.Core.AccountCreateParams.identity.attestations.terms_of_service`, and `V2.Core.AccountTokenCreateParams.identity.attestations.terms_of_service`
  * ⚠️ Remove support for `consumer_storer` on `V2.Core.Account.identity.attestations.terms_of_service`, `V2.Core.AccountCreateParams.identity.attestations.terms_of_service`, and `V2.Core.AccountUpdateParams.identity.attestations.terms_of_service`
  * ⚠️ Remove support for `crypto_storer` on `V2.Core.Account.identity.attestations.terms_of_service`, `V2.Core.AccountCreateParams.identity.attestations.terms_of_service`, and `V2.Core.AccountTokenCreateParams.identity.attestations.terms_of_service`
  * Add support for `attachment` on `V2.MoneyManagement.OutboundPayment.delivery_options.paper_check` and `V2.MoneyManagement.OutboundPaymentCreateParams.delivery_options.paper_check`
  * Add support for `payout_method_options` on `V2.MoneyManagement.OutboundPayment.to`, `V2.MoneyManagement.OutboundPaymentCreateParams.to`, `V2.MoneyManagement.OutboundTransfer.to`, and `V2.MoneyManagement.OutboundTransferCreateParams.to`
  * Add support for `returned` on `V2.MoneyManagement.ReceivedDebit.status_details`
  * Add support for `returned_at` on `V2.MoneyManagement.ReceivedDebit.status_transitions`
  * Add support for `payout_intent` on `V2.MoneyManagement.OutboundPaymentCreateParams`
  * Add support for `include` on `V2.Billing.ContractListParams`
  * ⚠️ Remove support for `contract_lines` on `V2.Billing.ContractCreateParams`
  * ⚠️ Remove support for `license_quantity_actions` on `V2.Billing.ContractCreateParams` and `V2.Billing.ContractUpdateParams`
  * ⚠️ Add support for `billing_profile_details` and `collection_settings_details` on `V2.Billing.ContractCreateParams.billing_settings`
  * ⚠️ Add support for new value `billing_settings` on enums `V2.Billing.ContractActivateParams.include`, `V2.Billing.ContractCancelParams.include`, `V2.Billing.ContractCreateParams.include`, `V2.Billing.ContractRetrieveParams.include`, and `V2.Billing.ContractUpdateParams.include`
  * ⚠️ Remove support for values `contract_line_details` and `license_quantities` from enums `V2.Billing.ContractActivateParams.include`, `V2.Billing.ContractCancelParams.include`, `V2.Billing.ContractCreateParams.include`, `V2.Billing.ContractRetrieveParams.include`, and `V2.Billing.ContractUpdateParams.include`
  * ⚠️ Add support for `amount`, `bill_at`, and `product` on `V2.Billing.ContractCreateParams.one_time_fees[]`
  * Add support for `lookup_key` on `V2.Billing.ContractCreateParams.one_time_fees[]`
  * ⚠️ Remove support for `bill_schedule`, `billable_item_type`, and `product_details` on `V2.Billing.ContractCreateParams.one_time_fees[]`
  * Add support for `pricing_overrides` and `quantity_changes` on `V2.Billing.ContractCreateParams.pricing_lines[].pricing.price_details` and `V2.Billing.ContractUpdateParams.pricing_line_actions[].add.pricing.price_details`
  * ⚠️ Remove support for `quantity` on `V2.Billing.ContractCreateParams.pricing_lines[].pricing.price_details` and `V2.Billing.ContractUpdateParams.pricing_line_actions[].add.pricing.price_details`
  * ⚠️ Remove support for `overwrite_price` on `V2.Billing.ContractCreateParams.pricing_overrides[]`
  * Add support for `pricing_line_ids` and `pricing_line_lookup_keys` on `V2.Billing.ContractCreateParams.pricing_overrides[].multiplier.criteria[]` and `V2.Billing.ContractUpdateParams.pricing_override_actions[].add.multiplier.criteria[]`
  * ⚠️ Remove support for `billable_item_ids`, `billable_item_lookup_keys`, `billable_item_types`, `metadata_conditions`, and `rate_card_ids` on `V2.Billing.ContractCreateParams.pricing_overrides[].multiplier.criteria[]` and `V2.Billing.ContractUpdateParams.pricing_override_actions[].add.multiplier.criteria[]`
  * ⚠️ Change type of `V2.Billing.ContractCreateParams.pricing_overrides[].type` and `V2.Billing.ContractUpdateParams.pricing_override_actions[].add.type` from `enum('multiplier'|'overwrite_price')` to `literal('multiplier')`
  * Change `V2.Billing.ContractCreateParams.pricing_overrides` to be optional
  * Change `V2.Billing.ContractCreateParams.pricing_overrides[].multiplier.criteria` to be optional
  * Add support for `pricing` on `V2.Billing.ContractUpdateParams.pricing_line_actions[].update`
  * ⚠️ Remove support for `price` on `V2.Billing.ContractUpdateParams.pricing_override_actions[].add.overwrite_price`
  * Add support for `cancel_pricing_lines` and `proration_behavior` on `V2.Billing.ContractCancelParams`
  * Add support for new values `bank_accounts.ach`, `bank_accounts.becs`, `bank_accounts.eft`, `bank_accounts.fedwire`, `bank_accounts.fps`, `bank_accounts.npp`, `bank_accounts.rtp`, `bank_accounts.sepa_credit`, `bank_accounts.sepa_instant`, and `bank_accounts.swift` on enum `EventsV2CoreAccountIncludingConfigurationRecipientCapabilityStatusUpdatedEvent.updated_capability`
  * Add support for event notifications `V2MoneyManagementDebitDisputeFailedEvent`, `V2MoneyManagementDebitDisputeSubmittedEvent`, and `V2MoneyManagementDebitDisputeSucceededEvent` with related object `V2.MoneyManagement.DebitDispute`
  * Add support for error codes `us_bank_account_microdeposits_cannot_be_confirmed` and `us_bank_account_microdeposits_cannot_be_sent` on `ControlledByAlternateResourceError`
  * Add support for error code `payout_intent_not_cancelable` on `NotCancelableError`

## <a id="22-3-0-alpha-4"></a>22.3.0-alpha.4 - 2026-06-17
* ⚠️ [#2751](https://github.com/stripe/stripe-node/pull/2751) Update generated code for private-preview <!-- .hark/changes/2026-06-17_stripe-openapi_update-generated-code.change.md -->
  * Add support for `retrieve` method on resource `Radar.CustomerEvaluation`
  * Add support for `disable_stripe_user_authentication` on `AccountSession.components.bills.features`
  * Add support for `tamara` on `Charge.payment_method_details`, `ConfirmationToken.payment_method_preview`, `ConfirmationTokenCreateParams.testHelpers.payment_method_data`, `PaymentAttemptRecord.payment_method_details`, `PaymentIntentConfirmParams.payment_method_data`, `PaymentIntentCreateParams.payment_method_data`, `PaymentIntentUpdateParams.payment_method_data`, `PaymentMethodCreateParams`, `PaymentMethod`, `PaymentRecord.payment_method_details`, `SetupIntentConfirmParams.payment_method_data`, `SetupIntentCreateParams.payment_method_data`, `SetupIntentUpdateParams.payment_method_data`, and `SharedPayment.GrantedToken.payment_method_details`
  * Add support for `status` on `Charge.payment_method_details.card.account_funding`
  * ⚠️ Remove support for `processed_transaction_type` on `Charge.payment_method_details.card.account_funding`
  * Add support for `items` on `Checkout.SessionCreateParams`
  * ⚠️ Remove support for `brand` on `Checkout.Session.current_attempt.payment_method_details.card`
  * Add support for new value `tamara` on enums `ConfirmationTokenCreateParams.testHelpers.payment_method_data.type`, `PaymentIntentConfirmParams.payment_method_data.type`, `PaymentIntentCreateParams.payment_method_data.type`, `PaymentIntentUpdateParams.payment_method_data.type`, `SetupIntentConfirmParams.payment_method_data.type`, `SetupIntentCreateParams.payment_method_data.type`, and `SetupIntentUpdateParams.payment_method_data.type`
  * ⚠️ Remove support for `first6` on `ConfirmationToken.payment_method_preview.gift_card`, `PaymentMethod.gift_card`, and `SharedPayment.GrantedToken.payment_method_details.gift_card`
  * ⚠️ Add support for new value `tamara` on enums `ConfirmationToken.payment_method_preview.type`, `PaymentMethod.type`, and `SharedPayment.GrantedToken.payment_method_details.type`
  * Add support for new value `tamara` on enums `CustomerListPaymentMethodsParams.type`, `PaymentMethodCreateParams.type`, and `PaymentMethodListParams.type`
  * Add support for `fingerprint` on `GiftCard`
  * Add support for `blik` on `Mandate.payment_method_details`
  * Add support for `buyer_id` on `Order.payment.settings.payment_method_options.wechat_pay`, `OrderCreateParams.payment.settings.payment_method_options.wechat_pay`, `OrderUpdateParams.payment.settings.payment_method_options.wechat_pay`, `PaymentIntent.payment_method_options.wechat_pay`, `PaymentIntentConfirmParams.payment_method_options.wechat_pay`, `PaymentIntentCreateParams.payment_method_options.wechat_pay`, and `PaymentIntentUpdateParams.payment_method_options.wechat_pay`
  * Add support for new value `mini_program` on enums `OrderCreateParams.payment.settings.payment_method_options.wechat_pay.client`, `OrderUpdateParams.payment.settings.payment_method_options.wechat_pay.client`, `PaymentIntentConfirmParams.payment_method_options.wechat_pay.client`, `PaymentIntentCreateParams.payment_method_options.wechat_pay.client`, and `PaymentIntentUpdateParams.payment_method_options.wechat_pay.client`
  * ⚠️ Add support for new value `mini_program` on enums `Order.payment.settings.payment_method_options.wechat_pay.client` and `PaymentIntent.payment_method_options.wechat_pay.client`
  * Add support for `payment_method_details` on `PaymentAttemptRecordReportGuaranteedParams` and `PaymentRecordReportPaymentAttemptGuaranteedParams`
  * Add support for `failed` and `refund_group` on `PaymentAttemptRecordReportRefundParams` and `PaymentRecordReportRefundParams`
  * Change type of `PaymentAttemptRecordReportRefundParams.outcome` and `PaymentRecordReportRefundParams.outcome` from `literal('refunded')` to `enum('failed'|'refunded')`
  * Add support for new value `tamara` on enums `PaymentIntentConfirmParams.allowed_payment_method_types`, `PaymentIntentCreateParams.allowed_payment_method_types`, and `PaymentIntentUpdateParams.allowed_payment_method_types`
  * Add support for new value `tamara` on enums `PaymentIntentConfirmParams.excluded_payment_method_types`, `PaymentIntentCreateParams.excluded_payment_method_types`, `PaymentIntentUpdateParams.excluded_payment_method_types`, `SetupIntentCreateParams.excluded_payment_method_types`, and `SetupIntentUpdateParams.excluded_payment_method_types`
  * Add support for `beneficiary_details` on `PaymentIntent.payment_details.money_services`, `PaymentIntentConfirmParams.payment_details.money_services`, `PaymentIntentCreateParams.payment_details.money_services`, and `PaymentIntentUpdateParams.payment_details.money_services`
  * ⚠️ Remove support for `beneficiary_account` and `beneficiary_details` on `PaymentIntent.payment_details.money_services.account_funding`, `PaymentIntentConfirmParams.payment_details.money_services.account_funding`, `PaymentIntentCreateParams.payment_details.money_services.account_funding`, and `PaymentIntentUpdateParams.payment_details.money_services.account_funding`
  * ⚠️ Remove support for `sender_account` on `PaymentIntentConfirmParams.payment_details.money_services.account_funding`, `PaymentIntentCreateParams.payment_details.money_services.account_funding`, and `PaymentIntentUpdateParams.payment_details.money_services.account_funding`
  * Add support for `given_name` and `surname` on `PaymentIntent.payment_details.money_services.account_funding.sender_details`, `PaymentIntentConfirmParams.payment_details.money_services.account_funding.sender_details`, `PaymentIntentCreateParams.payment_details.money_services.account_funding.sender_details`, and `PaymentIntentUpdateParams.payment_details.money_services.account_funding.sender_details`
  * ⚠️ Remove support for `name` on `PaymentIntent.payment_details.money_services.account_funding.sender_details`, `PaymentIntentConfirmParams.payment_details.money_services.account_funding.sender_details`, `PaymentIntentCreateParams.payment_details.money_services.account_funding.sender_details`, and `PaymentIntentUpdateParams.payment_details.money_services.account_funding.sender_details`
  * Change type of `PaymentIntentConfirmParams.payment_method_options.card.capture_method`, `PaymentIntentCreateParams.payment_method_options.card.capture_method`, and `PaymentIntentUpdateParams.payment_method_options.card.capture_method` from `literal('manual')` to `enum('automatic_delayed'|'manual')`
  * ⚠️ Remove support for `wallet` on `PaymentIntentConfirmParams.payment_method_options.card.payment_details.money_services.account_funding`, `PaymentIntentConfirmParams.payment_method_options.card_present.payment_details.money_services.account_funding`, `PaymentIntentCreateParams.payment_method_options.card.payment_details.money_services.account_funding`, `PaymentIntentCreateParams.payment_method_options.card_present.payment_details.money_services.account_funding`, `PaymentIntentUpdateParams.payment_method_options.card.payment_details.money_services.account_funding`, and `PaymentIntentUpdateParams.payment_method_options.card_present.payment_details.money_services.account_funding`
  * Add support for new value `automatic_delayed` on enums `PaymentIntentConfirmParams.payment_method_options.card_present.capture_method`, `PaymentIntentCreateParams.payment_method_options.card_present.capture_method`, and `PaymentIntentUpdateParams.payment_method_options.card_present.capture_method`
  * Add support for `transaction_verification_options` on `PaymentIntent.payment_method_options.crypto`, `PaymentIntentConfirmParams.payment_method_options.crypto`, `PaymentIntentCreateParams.payment_method_options.crypto`, and `PaymentIntentUpdateParams.payment_method_options.crypto`
  * Add support for new values `ethereum` and `polygon` on enums `PaymentIntentConfirmParams.payment_method_options.crypto.deposit_options.networks`, `PaymentIntentCreateParams.payment_method_options.crypto.deposit_options.networks`, and `PaymentIntentUpdateParams.payment_method_options.crypto.deposit_options.networks`
  * Add support for new values `ethereum` and `polygon` on enum `PaymentIntentSimulateCryptoDepositParams.testHelpers.network`
  * Change type of `PaymentIntentSimulateCryptoDepositParams.testHelpers.token_currency` from `literal('usdc')` to `enum('usdc'|'usdg'|'usdp')`
  * Add support for `forced_capture` on `PaymentIntent.advanced_feature_details`
  * ⚠️ Add support for new value `tamara` on enums `PaymentIntent.excluded_payment_method_types` and `SetupIntent.excluded_payment_method_types`
  * Add support for `wechat_pay_handle_app_redirect` on `PaymentIntent.next_action` and `SetupIntent.next_action`
  * Add support for `ethereum` and `polygon` on `PaymentIntent.next_action.crypto_display_details.deposit_addresses`
  * ⚠️ Change type of `PaymentIntent.next_action.crypto_display_details.deposit_addresses.base.supported_tokens[].token_currency`, `PaymentIntent.next_action.crypto_display_details.deposit_addresses.solana.supported_tokens[].token_currency`, and `PaymentIntent.next_action.crypto_display_details.deposit_addresses.tempo.supported_tokens[].token_currency` from `literal('usdc')` to `enum('usdc'|'usdg'|'usdp')`
  * Add support for `beneficiary_account` on `PaymentIntent.payment_details.money_services`
  * ⚠️ Change type of `PaymentIntent.payment_method_options.card.capture_method` from `literal('manual')` to `enum('automatic_delayed'|'manual')`
  * ⚠️ Add support for new value `automatic_delayed` on enum `PaymentIntent.payment_method_options.card_present.capture_method`
  * ⚠️ Add support for new values `ethereum` and `polygon` on enum `PaymentIntent.payment_method_options.crypto.deposit_options.networks`
  * Change type of `PaymentLocationUpdateParams.business_registration.siret` from `string` to `emptyable(string)`
  * Add support for `card` on `PaymentRecordReportPaymentAttemptParams.payment_method_details` and `PaymentRecordReportPaymentParams.payment_method_details`
  * Change type of `PaymentRecordReportPaymentAttemptParams.payment_method_details.type` and `PaymentRecordReportPaymentParams.payment_method_details.type` from `literal('custom')` to `enum('card'|'custom')`
  * Add support for `managed_payments` on `Product`
  * Add support for `payment_attempt_record` on `RefundCreateParams` and `RefundListParams`
  * Add support for `payment_record` on `RefundListParams`
  * Add support for `protections` on `V2.Core.Account.configuration.card_creator.capabilities.commercial.celtic.charge_card`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.celtic.spend_card`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.cross_river_bank.charge_card`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.cross_river_bank.prepaid_card`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.cross_river_bank.spend_card`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.fifth_third.charge_card`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.lead.prepaid_card`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.stripe.charge_card`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.stripe.prepaid_card`, `V2.Core.Account.configuration.card_creator.capabilities.consumer.celtic.revolving_credit_card`, `V2.Core.Account.configuration.card_creator.capabilities.consumer.cross_river_bank.prepaid_card`, `V2.Core.Account.configuration.card_creator.capabilities.consumer.lead.debit_card`, `V2.Core.Account.configuration.card_creator.capabilities.consumer.lead.prepaid_card`, `V2.Core.Account.configuration.customer.capabilities.automatic_indirect_tax`, `V2.Core.Account.configuration.merchant.capabilities.ach_debit_payments`, `V2.Core.Account.configuration.merchant.capabilities.acss_debit_payments`, `V2.Core.Account.configuration.merchant.capabilities.affirm_payments`, `V2.Core.Account.configuration.merchant.capabilities.afterpay_clearpay_payments`, `V2.Core.Account.configuration.merchant.capabilities.alma_payments`, `V2.Core.Account.configuration.merchant.capabilities.amazon_pay_payments`, `V2.Core.Account.configuration.merchant.capabilities.au_becs_debit_payments`, `V2.Core.Account.configuration.merchant.capabilities.bacs_debit_payments`, `V2.Core.Account.configuration.merchant.capabilities.bancontact_payments`, `V2.Core.Account.configuration.merchant.capabilities.blik_payments`, `V2.Core.Account.configuration.merchant.capabilities.boleto_payments`, `V2.Core.Account.configuration.merchant.capabilities.card_payments`, `V2.Core.Account.configuration.merchant.capabilities.cartes_bancaires_payments`, `V2.Core.Account.configuration.merchant.capabilities.cashapp_payments`, `V2.Core.Account.configuration.merchant.capabilities.eps_payments`, `V2.Core.Account.configuration.merchant.capabilities.fpx_payments`, `V2.Core.Account.configuration.merchant.capabilities.gb_bank_transfer_payments`, `V2.Core.Account.configuration.merchant.capabilities.grabpay_payments`, `V2.Core.Account.configuration.merchant.capabilities.ideal_payments`, `V2.Core.Account.configuration.merchant.capabilities.jcb_payments`, `V2.Core.Account.configuration.merchant.capabilities.jp_bank_transfer_payments`, `V2.Core.Account.configuration.merchant.capabilities.kakao_pay_payments`, `V2.Core.Account.configuration.merchant.capabilities.klarna_payments`, `V2.Core.Account.configuration.merchant.capabilities.konbini_payments`, `V2.Core.Account.configuration.merchant.capabilities.kr_card_payments`, `V2.Core.Account.configuration.merchant.capabilities.link_payments`, `V2.Core.Account.configuration.merchant.capabilities.mobilepay_payments`, `V2.Core.Account.configuration.merchant.capabilities.multibanco_payments`, `V2.Core.Account.configuration.merchant.capabilities.mx_bank_transfer_payments`, `V2.Core.Account.configuration.merchant.capabilities.naver_pay_payments`, `V2.Core.Account.configuration.merchant.capabilities.oxxo_payments`, `V2.Core.Account.configuration.merchant.capabilities.p24_payments`, `V2.Core.Account.configuration.merchant.capabilities.pay_by_bank_payments`, `V2.Core.Account.configuration.merchant.capabilities.payco_payments`, `V2.Core.Account.configuration.merchant.capabilities.paynow_payments`, `V2.Core.Account.configuration.merchant.capabilities.promptpay_payments`, `V2.Core.Account.configuration.merchant.capabilities.revolut_pay_payments`, `V2.Core.Account.configuration.merchant.capabilities.samsung_pay_payments`, `V2.Core.Account.configuration.merchant.capabilities.sepa_bank_transfer_payments`, `V2.Core.Account.configuration.merchant.capabilities.sepa_debit_payments`, `V2.Core.Account.configuration.merchant.capabilities.stripe_balance.payouts`, `V2.Core.Account.configuration.merchant.capabilities.swish_payments`, `V2.Core.Account.configuration.merchant.capabilities.twint_payments`, `V2.Core.Account.configuration.merchant.capabilities.us_bank_transfer_payments`, `V2.Core.Account.configuration.merchant.capabilities.zip_payments`, `V2.Core.Account.configuration.recipient.capabilities.bank_accounts.instant`, `V2.Core.Account.configuration.recipient.capabilities.bank_accounts.local`, `V2.Core.Account.configuration.recipient.capabilities.bank_accounts.wire`, `V2.Core.Account.configuration.recipient.capabilities.cards`, `V2.Core.Account.configuration.recipient.capabilities.crypto_wallets`, `V2.Core.Account.configuration.recipient.capabilities.paper_checks`, `V2.Core.Account.configuration.recipient.capabilities.stripe_balance.payouts`, `V2.Core.Account.configuration.recipient.capabilities.stripe_balance.stripe_transfers`, `V2.Core.Account.configuration.storer.capabilities.consumer.holds_currencies.usd`, `V2.Core.Account.configuration.storer.capabilities.financial_addresses.bank_accounts`, `V2.Core.Account.configuration.storer.capabilities.financial_addresses.crypto_wallets`, `V2.Core.Account.configuration.storer.capabilities.holds_currencies.eur`, `V2.Core.Account.configuration.storer.capabilities.holds_currencies.gbp`, `V2.Core.Account.configuration.storer.capabilities.holds_currencies.usd`, `V2.Core.Account.configuration.storer.capabilities.holds_currencies.usdc`, `V2.Core.Account.configuration.storer.capabilities.inbound_transfers.bank_accounts`, `V2.Core.Account.configuration.storer.capabilities.outbound_payments.bank_accounts`, `V2.Core.Account.configuration.storer.capabilities.outbound_payments.cards`, `V2.Core.Account.configuration.storer.capabilities.outbound_payments.crypto_wallets`, `V2.Core.Account.configuration.storer.capabilities.outbound_payments.financial_accounts`, `V2.Core.Account.configuration.storer.capabilities.outbound_payments.paper_checks`, `V2.Core.Account.configuration.storer.capabilities.outbound_transfers.bank_accounts`, `V2.Core.Account.configuration.storer.capabilities.outbound_transfers.crypto_wallets`, `V2.Core.Account.configuration.storer.capabilities.outbound_transfers.financial_accounts`, `V2.Core.AccountCreateParams.configuration.card_creator.capabilities.commercial.celtic.charge_card`, `V2.Core.AccountCreateParams.configuration.card_creator.capabilities.commercial.celtic.spend_card`, `V2.Core.AccountCreateParams.configuration.card_creator.capabilities.commercial.cross_river_bank.charge_card`, `V2.Core.AccountCreateParams.configuration.card_creator.capabilities.commercial.cross_river_bank.prepaid_card`, `V2.Core.AccountCreateParams.configuration.card_creator.capabilities.commercial.cross_river_bank.spend_card`, `V2.Core.AccountCreateParams.configuration.card_creator.capabilities.commercial.fifth_third.charge_card`, `V2.Core.AccountCreateParams.configuration.card_creator.capabilities.commercial.lead.prepaid_card`, `V2.Core.AccountCreateParams.configuration.card_creator.capabilities.commercial.stripe.charge_card`, `V2.Core.AccountCreateParams.configuration.card_creator.capabilities.commercial.stripe.prepaid_card`, `V2.Core.AccountCreateParams.configuration.card_creator.capabilities.consumer.celtic.revolving_credit_card`, `V2.Core.AccountCreateParams.configuration.card_creator.capabilities.consumer.cross_river_bank.prepaid_card`, `V2.Core.AccountCreateParams.configuration.card_creator.capabilities.consumer.lead.debit_card`, `V2.Core.AccountCreateParams.configuration.card_creator.capabilities.consumer.lead.prepaid_card`, `V2.Core.AccountCreateParams.configuration.customer.capabilities.automatic_indirect_tax`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.ach_debit_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.acss_debit_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.affirm_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.afterpay_clearpay_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.alma_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.amazon_pay_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.au_becs_debit_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.bacs_debit_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.bancontact_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.blik_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.boleto_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.card_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.cartes_bancaires_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.cashapp_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.eps_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.fpx_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.gb_bank_transfer_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.grabpay_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.ideal_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.jcb_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.jp_bank_transfer_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.kakao_pay_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.klarna_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.konbini_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.kr_card_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.link_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.mobilepay_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.multibanco_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.mx_bank_transfer_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.naver_pay_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.oxxo_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.p24_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.pay_by_bank_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.payco_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.paynow_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.promptpay_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.revolut_pay_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.samsung_pay_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.sepa_bank_transfer_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.sepa_debit_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.swish_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.twint_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.us_bank_transfer_payments`, `V2.Core.AccountCreateParams.configuration.merchant.capabilities.zip_payments`, `V2.Core.AccountCreateParams.configuration.recipient.capabilities.bank_accounts.instant`, `V2.Core.AccountCreateParams.configuration.recipient.capabilities.bank_accounts.local`, `V2.Core.AccountCreateParams.configuration.recipient.capabilities.bank_accounts.wire`, `V2.Core.AccountCreateParams.configuration.recipient.capabilities.cards`, `V2.Core.AccountCreateParams.configuration.recipient.capabilities.crypto_wallets`, `V2.Core.AccountCreateParams.configuration.recipient.capabilities.paper_checks`, `V2.Core.AccountCreateParams.configuration.recipient.capabilities.stripe_balance.stripe_transfers`, `V2.Core.AccountCreateParams.configuration.storer.capabilities.consumer.holds_currencies.usd`, `V2.Core.AccountCreateParams.configuration.storer.capabilities.financial_addresses.bank_accounts`, `V2.Core.AccountCreateParams.configuration.storer.capabilities.financial_addresses.crypto_wallets`, `V2.Core.AccountCreateParams.configuration.storer.capabilities.holds_currencies.eur`, `V2.Core.AccountCreateParams.configuration.storer.capabilities.holds_currencies.gbp`, `V2.Core.AccountCreateParams.configuration.storer.capabilities.holds_currencies.usd`, `V2.Core.AccountCreateParams.configuration.storer.capabilities.holds_currencies.usdc`, `V2.Core.AccountCreateParams.configuration.storer.capabilities.inbound_transfers.bank_accounts`, `V2.Core.AccountCreateParams.configuration.storer.capabilities.outbound_payments.bank_accounts`, `V2.Core.AccountCreateParams.configuration.storer.capabilities.outbound_payments.cards`, `V2.Core.AccountCreateParams.configuration.storer.capabilities.outbound_payments.crypto_wallets`, `V2.Core.AccountCreateParams.configuration.storer.capabilities.outbound_payments.financial_accounts`, `V2.Core.AccountCreateParams.configuration.storer.capabilities.outbound_payments.paper_checks`, `V2.Core.AccountCreateParams.configuration.storer.capabilities.outbound_transfers.bank_accounts`, `V2.Core.AccountCreateParams.configuration.storer.capabilities.outbound_transfers.crypto_wallets`, `V2.Core.AccountCreateParams.configuration.storer.capabilities.outbound_transfers.financial_accounts`, `V2.Core.AccountUpdateParams.configuration.card_creator.capabilities.commercial.celtic.charge_card`, `V2.Core.AccountUpdateParams.configuration.card_creator.capabilities.commercial.celtic.spend_card`, `V2.Core.AccountUpdateParams.configuration.card_creator.capabilities.commercial.cross_river_bank.charge_card`, `V2.Core.AccountUpdateParams.configuration.card_creator.capabilities.commercial.cross_river_bank.prepaid_card`, `V2.Core.AccountUpdateParams.configuration.card_creator.capabilities.commercial.cross_river_bank.spend_card`, `V2.Core.AccountUpdateParams.configuration.card_creator.capabilities.commercial.fifth_third.charge_card`, `V2.Core.AccountUpdateParams.configuration.card_creator.capabilities.commercial.lead.prepaid_card`, `V2.Core.AccountUpdateParams.configuration.card_creator.capabilities.commercial.stripe.charge_card`, `V2.Core.AccountUpdateParams.configuration.card_creator.capabilities.commercial.stripe.prepaid_card`, `V2.Core.AccountUpdateParams.configuration.card_creator.capabilities.consumer.celtic.revolving_credit_card`, `V2.Core.AccountUpdateParams.configuration.card_creator.capabilities.consumer.cross_river_bank.prepaid_card`, `V2.Core.AccountUpdateParams.configuration.card_creator.capabilities.consumer.lead.debit_card`, `V2.Core.AccountUpdateParams.configuration.card_creator.capabilities.consumer.lead.prepaid_card`, `V2.Core.AccountUpdateParams.configuration.customer.capabilities.automatic_indirect_tax`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.ach_debit_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.acss_debit_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.affirm_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.afterpay_clearpay_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.alma_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.amazon_pay_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.au_becs_debit_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.bacs_debit_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.bancontact_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.blik_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.boleto_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.card_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.cartes_bancaires_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.cashapp_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.eps_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.fpx_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.gb_bank_transfer_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.grabpay_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.ideal_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.jcb_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.jp_bank_transfer_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.kakao_pay_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.klarna_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.konbini_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.kr_card_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.link_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.mobilepay_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.multibanco_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.mx_bank_transfer_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.naver_pay_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.oxxo_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.p24_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.pay_by_bank_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.payco_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.paynow_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.promptpay_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.revolut_pay_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.samsung_pay_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.sepa_bank_transfer_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.sepa_debit_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.swish_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.twint_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.us_bank_transfer_payments`, `V2.Core.AccountUpdateParams.configuration.merchant.capabilities.zip_payments`, `V2.Core.AccountUpdateParams.configuration.recipient.capabilities.bank_accounts.instant`, `V2.Core.AccountUpdateParams.configuration.recipient.capabilities.bank_accounts.local`, `V2.Core.AccountUpdateParams.configuration.recipient.capabilities.bank_accounts.wire`, `V2.Core.AccountUpdateParams.configuration.recipient.capabilities.cards`, `V2.Core.AccountUpdateParams.configuration.recipient.capabilities.crypto_wallets`, `V2.Core.AccountUpdateParams.configuration.recipient.capabilities.paper_checks`, `V2.Core.AccountUpdateParams.configuration.recipient.capabilities.stripe_balance.stripe_transfers`, `V2.Core.AccountUpdateParams.configuration.storer.capabilities.consumer.holds_currencies.usd`, `V2.Core.AccountUpdateParams.configuration.storer.capabilities.financial_addresses.bank_accounts`, `V2.Core.AccountUpdateParams.configuration.storer.capabilities.financial_addresses.crypto_wallets`, `V2.Core.AccountUpdateParams.configuration.storer.capabilities.holds_currencies.eur`, `V2.Core.AccountUpdateParams.configuration.storer.capabilities.holds_currencies.gbp`, `V2.Core.AccountUpdateParams.configuration.storer.capabilities.holds_currencies.usd`, `V2.Core.AccountUpdateParams.configuration.storer.capabilities.holds_currencies.usdc`, `V2.Core.AccountUpdateParams.configuration.storer.capabilities.inbound_transfers.bank_accounts`, `V2.Core.AccountUpdateParams.configuration.storer.capabilities.outbound_payments.bank_accounts`, `V2.Core.AccountUpdateParams.configuration.storer.capabilities.outbound_payments.cards`, `V2.Core.AccountUpdateParams.configuration.storer.capabilities.outbound_payments.crypto_wallets`, `V2.Core.AccountUpdateParams.configuration.storer.capabilities.outbound_payments.financial_accounts`, `V2.Core.AccountUpdateParams.configuration.storer.capabilities.outbound_payments.paper_checks`, `V2.Core.AccountUpdateParams.configuration.storer.capabilities.outbound_transfers.bank_accounts`, `V2.Core.AccountUpdateParams.configuration.storer.capabilities.outbound_transfers.crypto_wallets`, and `V2.Core.AccountUpdateParams.configuration.storer.capabilities.outbound_transfers.financial_accounts`

## <a id="22-3-0-alpha-3"></a>22.3.0-alpha.3 - 2026-06-10
This release changes the pinned API version to `2026-06-10.preview`.

* ⚠️ [#2744](https://github.com/stripe/stripe-node/pull/2744) Update generated code for private-preview <!-- .hark/changes/2026-06-10_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resources `GiftCardOperation`, `GiftCard`, and `TaxFund`
  * Add support for `retrieve` method on resource `GiftCardOperation`
  * Add support for `activate`, `cashout`, `check_balance`, `create`, `reload`, `retrieve`, and `void_operation` methods on resource `GiftCard`
  * Add support for `list` and `retrieve` methods on resource `TaxFund`
  * Add support for `update_crypto_refund_address` method on resource `PaymentIntent`
  * Add support for `performance_location_details` on `Tax.CalculationCreateParams.line_items[]`, `Tax.CalculationLineItem`, and `Tax.TransactionLineItem`
  * ⚠️ Remove support for `money_services` on `ChargeCaptureParams.payment_details`, `ChargeUpdateParams.payment_details`, and `PaymentIntentCaptureParams.payment_details`
  * Add support for `fr_meal_voucher` on `Charge.payment_method_details.card.benefits`
  * Add support for `multicapture` on `Charge.payment_method_details.card_present`, `ConfirmationToken.payment_method_preview.card.generated_from.payment_method_details.card_present`, `PaymentAttemptRecord.payment_method_details.card_present`, `PaymentMethod.card.generated_from.payment_method_details.card_present`, and `PaymentRecord.payment_method_details.card_present`
  * Add support for `pix` on `Checkout.Session.current_attempt.payment_method_details`
  * ⚠️ Add support for new value `jaywan` on enum `Checkout.Session.current_attempt.payment_method_details.card.brand`
  * Add support for `provisional_credit` on `Issuing.DisputeUpdateParams` and `Issuing.Dispute`
  * Add support for `reason` on `PaymentAttemptRecordReportCanceledParams` and `PaymentRecordReportPaymentAttemptCanceledParams`
  * Add support for `fiserv_valuelink`, `givex`, and `svs` on `PaymentAttemptRecord.processor_details` and `PaymentRecord.processor_details`
  * ⚠️ Change type of `PaymentAttemptRecord.processor_details.type` and `PaymentRecord.processor_details.type` from `literal('custom')` to `enum('custom'|'fiserv_valuelink'|'givex'|'svs')`
  * Add support for `capture_by` and `capture_delay` on `PaymentIntent.payment_method_options.card_present`, `PaymentIntent.payment_method_options.card`, `PaymentIntentConfirmParams.payment_method_options.card_present`, `PaymentIntentConfirmParams.payment_method_options.card`, `PaymentIntentCreateParams.payment_method_options.card_present`, `PaymentIntentCreateParams.payment_method_options.card`, `PaymentIntentUpdateParams.payment_method_options.card_present`, and `PaymentIntentUpdateParams.payment_method_options.card`
  * ⚠️ Remove support for `liquid_asset` on `PaymentIntentConfirmParams.payment_method_options.card.payment_details.money_services.account_funding`, `PaymentIntentConfirmParams.payment_method_options.card_present.payment_details.money_services.account_funding`, `PaymentIntentCreateParams.payment_method_options.card.payment_details.money_services.account_funding`, `PaymentIntentCreateParams.payment_method_options.card_present.payment_details.money_services.account_funding`, `PaymentIntentUpdateParams.payment_method_options.card.payment_details.money_services.account_funding`, and `PaymentIntentUpdateParams.payment_method_options.card_present.payment_details.money_services.account_funding`
  * Add support for `request_multicapture` on `PaymentIntent.payment_method_options.card_present`, `PaymentIntentConfirmParams.payment_method_options.card_present`, `PaymentIntentCreateParams.payment_method_options.card_present`, and `PaymentIntentUpdateParams.payment_method_options.card_present`
  * Add support for new value `transaction_verification` on enums `PaymentIntentConfirmParams.payment_method_options.crypto.mode`, `PaymentIntentCreateParams.payment_method_options.crypto.mode`, and `PaymentIntentUpdateParams.payment_method_options.crypto.mode`
  * Add support for `ignore_application_fee`, `ignore_transfer_data`, and `request_partial_authorization` on `PaymentIntentConfirmParams.payment_method_options.gift_card`, `PaymentIntentCreateParams.payment_method_options.gift_card`, and `PaymentIntentUpdateParams.payment_method_options.gift_card`
  * Change `PaymentIntentConfirmParams.payment_details.benefit.fr_meal_voucher.siret`, `PaymentIntentCreateParams.payment_details.benefit.fr_meal_voucher.siret`, `PaymentIntentUpdateParams.payment_details.benefit.fr_meal_voucher.siret`, `SetupIntentConfirmParams.setup_details.benefit.fr_meal_voucher.siret`, `SetupIntentCreateParams.setup_details.benefit.fr_meal_voucher.siret`, and `SetupIntentUpdateParams.setup_details.benefit.fr_meal_voucher.siret` to be optional
  * Add support for `latest_payment_attempt_record` and `payment_record` on `PaymentIntent`
  * ⚠️ Remove support for `reauthorization` and `reauthorize_before` on `PaymentIntent.advanced_feature_details`
  * Add support for `refund_address` on `PaymentIntent.next_action.crypto_display_details.deposit_addresses.base`, `PaymentIntent.next_action.crypto_display_details.deposit_addresses.solana`, and `PaymentIntent.next_action.crypto_display_details.deposit_addresses.tempo`
  * Add support for `location` on `PaymentIntent.payment_details` and `SetupIntent.setup_details`
  * ⚠️ Add support for new value `transaction_verification` on enum `PaymentIntent.payment_method_options.crypto.mode`
  * Add support for `data` on `Radar.AccountEvaluationCreateParams.login_initiated.client_device_metadata_details`, `Radar.AccountEvaluationCreateParams.registration_initiated.client_device_metadata_details`, and `Radar.CustomerEvaluationCreateParams.evaluation_context[].client_details`
  * Change `Radar.AccountEvaluationCreateParams.login_initiated.client_device_metadata_details.radar_session`, `Radar.AccountEvaluationCreateParams.registration_initiated.client_device_metadata_details.radar_session`, and `Radar.CustomerEvaluationCreateParams.evaluation_context[].client_details.radar_session` to be optional
  * ⚠️ Add support for new value `promotion` on enum `V2.Commerce.ProductCatalogImport.feed_type`
  * ⚠️ Change type of `V2.Core.FeeBatch.adjustments.tax_adjustment` from `amount` to `an object`
  * ⚠️ Change type of `V2.Core.FeeBatch.amount`, `V2.Core.FeeBatch.collection_records[].amount`, `V2.Core.FeeBatch.collection_records[].tax.amount`, `V2.Core.FeeBatch.tax.amount`, `V2.Core.FeeEntry.amount`, and `V2.Core.FeeEntry.tax.amount` from `amount` to `an object`
  * ⚠️ Add support for new value `tax_fund` on enums `V2.MoneyManagement.Transaction.category` and `V2.MoneyManagement.TransactionEntry.transaction_details.category`
  * Add support for `tax_fund` on `V2.MoneyManagement.Transaction.flow` and `V2.MoneyManagement.TransactionEntry.transaction_details.flow`
  * ⚠️ Add support for new value `tax_fund` on enums `V2.MoneyManagement.Transaction.flow.type` and `V2.MoneyManagement.TransactionEntry.transaction_details.flow.type`
  * Add support for new value `promotion` on enum `V2.Commerce.ProductCatalogImportCreateParams.feed_type`
  * Add support for error code `default_us_bank_account_cannot_be_archived` on `CannotProceedError`

## <a id="22-3-0-alpha-2"></a>22.3.0-alpha.2 - 2026-06-03
This release changes the pinned API version to `2026-06-03.preview`.

* ⚠️ [#2741](https://github.com/stripe/stripe-node/pull/2741) Update generated code for private-preview <!-- .hark/changes/2026-06-03_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resources `DelegatedCheckout.OrderEvent`, `DelegatedCheckout.Order`, `V2.Billing.ContractLicensePricingQuantityChange`, `V2.Billing.Contract`, and `V2.Signals.AccountSignal`
  * Add support for `retrieve` method on resource `DelegatedCheckout.Order`
  * Add support for `list_orders` method on resource `DelegatedCheckout.RequestedSession`
  * Add support for `list` and `retrieve` methods on resource `V2.Signals.AccountSignal`
  * Add support for `activate`, `cancel`, `create`, `list`, `retrieve`, and `update` methods on resource `V2.Billing.Contract`
  * Add support for `birth_address` on `AccountCreateParams.individual`, `AccountCreatePersonParams`, `AccountUpdateParams.individual`, `AccountUpdatePersonParams`, `Person`, `TokenCreateParams.account.individual`, and `TokenCreateParams.person`
  * Change type of `ChargeCaptureParams.payment_details.money_services.transaction_type`, `ChargeUpdateParams.payment_details.money_services.transaction_type`, `PaymentIntentCaptureParams.payment_details.money_services.transaction_type`, `PaymentIntentConfirmParams.payment_details.money_services.transaction_type`, `PaymentIntentCreateParams.payment_details.money_services.transaction_type`, and `PaymentIntentUpdateParams.payment_details.money_services.transaction_type` from `literal('account_funding')` to `enum('account_funding'|'debt_repayment')`
  * ⚠️ Add support for new value `proserv` on enums `Checkout.Session.automatic_surcharge.provider` and `PaymentLink.automatic_surcharge.provider`
  * Add support for `provisioning_decision` and `token_type` on `Issuing.Authorization.token_details` and `Issuing.Token`
  * Add support for `token_decision_recommendation` on `Issuing.Authorization.token_details.network_data.visa` and `Issuing.Token.network_data.visa`
  * Add support for `language` on `Issuing.Token.network_data.device`
  * Add support for `digital_asset_category` on `PaymentIntentConfirmParams.payment_method_options.card.payment_details.money_services.account_funding`, `PaymentIntentConfirmParams.payment_method_options.card_present.payment_details.money_services.account_funding`, `PaymentIntentCreateParams.payment_method_options.card.payment_details.money_services.account_funding`, `PaymentIntentCreateParams.payment_method_options.card_present.payment_details.money_services.account_funding`, `PaymentIntentUpdateParams.payment_method_options.card.payment_details.money_services.account_funding`, and `PaymentIntentUpdateParams.payment_method_options.card_present.payment_details.money_services.account_funding`
  * Add support for `static_address` on `PaymentIntent.payment_method_options.crypto.deposit_options`, `PaymentIntentConfirmParams.payment_method_options.crypto.deposit_options`, `PaymentIntentCreateParams.payment_method_options.crypto.deposit_options`, and `PaymentIntentUpdateParams.payment_method_options.crypto.deposit_options`
  * Add support for `payment_reference` on `PaymentIntentCreateParams.payments_orchestration`
  * ⚠️ Remove support for `payment_details` on `PaymentIntentCreateParams.payments_orchestration`
  * ⚠️ Change type of `PaymentIntent.payment_details.money_services.transaction_type` from `literal('account_funding')` to `enum('account_funding'|'debt_repayment')`
  * Add support for `ending_before`, `limit`, and `starting_after` on `PaymentLocationListParams`
  * ⚠️ Change `Radar.IssuingAuthorizationEvaluationCreateParams.card_details.last4` to be required
  * Add support for `schema` on `V2.Data.Reporting.QueryRun.result.file` and `V2.Reporting.ReportRun.result.file`
  * ⚠️ Add support for new value `payout_method_amount_limit_exceeded` on enum `V2.MoneyManagement.OutboundPayment.status_details.failed.reason`
  * Add support for `include` on `V2.Data.Reporting.QueryRunRetrieveParams` and `V2.Reporting.ReportRunRetrieveParams`
  * Add support for `requirements_collector` on `V2.Core.AccountCreateParams.defaults.responsibilities` and `V2.Core.AccountUpdateParams.defaults.responsibilities`
  * Add support for event notification `V2SignalsAccountSignalMerchantDelinquencyReadyEvent` with related object `V2.Signals.AccountSignal`

## <a id="22-3-0-alpha-1"></a>22.3.0-alpha.1 - 2026-05-27
This release changes the pinned API version to `2026-05-27.preview`.

* ⚠️ [#2724](https://github.com/stripe/stripe-node/pull/2724) Update generated code for private-preview <!-- .hark/changes/2026-05-27_stripe-openapi_update-generated-code.change.md -->
  * Change type of `Billing.AlertCreateParams.spend_threshold.group_by` from `literal('pricing_plan_subscription')` to `enum('billing_cadence'|'pricing_plan_subscription')`
  * ⚠️ Change type of `Billing.Alert.spend_threshold.group_by` from `literal('pricing_plan_subscription')` to `enum('billing_cadence'|'pricing_plan_subscription')`
  * Change `DelegatedCheckout.RequestedSession.affiliate_attributions` to be required
  * ⚠️ Add support for new value `institution_requirement` on enum `FinancialConnections.Account.status_details.inactive.cause`
  * Add support for `wechat_pay` on `Invoice.payment_settings.payment_method_options`, `InvoiceCreateParams.payment_settings.payment_method_options`, `InvoiceUpdateParams.payment_settings.payment_method_options`, `QuotePreviewInvoice.payment_settings.payment_method_options`, `Subscription.payment_settings.payment_method_options`, `SubscriptionCreateParams.payment_settings.payment_method_options`, and `SubscriptionUpdateParams.payment_settings.payment_method_options`
  * Add support for `gift_card` on `PaymentIntent.payment_method_options`, `PaymentIntentConfirmParams.payment_method_options`, `PaymentIntentCreateParams.payment_method_options`, and `PaymentIntentUpdateParams.payment_method_options`
  * Add support for `payment_details` on `PaymentIntentCreateParams.payments_orchestration`
  * Add support for `enabled` on `PaymentIntent.payment_details.benefit.fr_meal_voucher` and `SetupIntent.setup_details.benefit.fr_meal_voucher`
  * ⚠️ Remove support for `login_failed`, `registration_failed`, `registration_success`, and `type` on `Radar.CustomerEvaluationUpdateParams`
  * ⚠️ Remove support for `latest_version` on `V2.Billing.LicenseFee`, `V2.Billing.PricingPlan`, and `V2.Billing.RateCard`
  * ⚠️ Remove support for `service_interval_count` and `service_interval` on `V2.Billing.LicenseFee` and `V2.Billing.RateCard`
  * Add support for `debit_agreement` on `V2.MoneyManagement.ReceivedCredit.stripe_balance_payment`
  * Add support for new value `chaps` on enum `V2.FinancialAddressCreditSimulationCreditParams.network`
  * Add support for `canonical_path` on `EventsV2CoreHealthTrafficVolumeDropFiringEvent.impact` and `EventsV2CoreHealthTrafficVolumeDropResolvedEvent.impact`
  * Add support for snapshot event `PaymentIntentExpiredEvent` with resource `PaymentIntent`
  * Add support for event notifications `V2CoreHealthElementsErrorFiringEvent`, `V2CoreHealthElementsErrorResolvedEvent`, `V2CoreHealthInvoiceCountDroppedFiringEvent`, and `V2CoreHealthInvoiceCountDroppedResolvedEvent`

## <a id="22-2-0-alpha-6"></a>22.2.0-alpha.6 - 2026-05-20
* ⚠️ [#2719](https://github.com/stripe/stripe-node/pull/2719) Update generated code for private-preview <!-- .hark/changes/2026-05-21_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resource `PaymentLocationCapability`
  * Add support for `list`, `retrieve`, and `update` methods on resource `PaymentLocationCapability`
  * Add support for `close` and `simulate_network_lifecycle_dispute_response` test helper methods on resource `Issuing.Dispute`
  * Change type of `DelegatedCheckout.RequestedSessionUpdateParams.discounts.codes` from `array(string)` to `emptyable(array(string))`
  * ⚠️ Remove support for `credited_items` on `InvoiceItem.proration_details`
  * Add support for `balance_response` on `Issuing.Authorization`
  * Add support for `payment_evaluations` on `PaymentAttemptRecordReportCanceledParams`, `PaymentAttemptRecordReportFailedParams`, `PaymentRecordReportPaymentAttemptCanceledParams`, `PaymentRecordReportPaymentAttemptFailedParams`, `PaymentRecordReportPaymentAttemptParams.failed`, and `PaymentRecordReportPaymentParams.failed`
  * Add support for `enabled` on `PaymentIntentConfirmParams.payment_details.benefit.fr_meal_voucher`, `PaymentIntentCreateParams.payment_details.benefit.fr_meal_voucher`, `PaymentIntentUpdateParams.payment_details.benefit.fr_meal_voucher`, `SetupIntentConfirmParams.setup_details.benefit.fr_meal_voucher`, `SetupIntentCreateParams.setup_details.benefit.fr_meal_voucher`, and `SetupIntentUpdateParams.setup_details.benefit.fr_meal_voucher`
  * Add support for `advanced_feature_details` and `allowed_payment_method_types` on `PaymentIntent`
  * Change type of `PaymentLocationUpdateParams.address.city` from `string` to `emptyable(string)`
  * Change type of `PaymentLocationUpdateParams.address.line1` from `string` to `emptyable(string)`
  * Change type of `PaymentLocationUpdateParams.address.line2` from `string` to `emptyable(string)`
  * Change type of `PaymentLocationUpdateParams.address.postal_code` from `string` to `emptyable(string)`
  * Change type of `PaymentLocationUpdateParams.address.state` from `string` to `emptyable(string)`
  * Change `SubscriptionPauseParams.type` to be optional
  * ⚠️ Remove support for `payment_behavior` on `SubscriptionResumeParams`
  * ⚠️ Remove support for `status_details` on `Subscription`

## <a id="22-2-0-alpha-5"></a>22.2.0-alpha.5 - 2026-05-13
* ⚠️ [#2708](https://github.com/stripe/stripe-node/pull/2708) Update generated code for private-preview <!-- .hark/changes/2026-05-13_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resources `V2.Core.FeeBatch`, `V2.Core.FeeEntry`, `V2.MoneyManagement.DebitDispute`, and `V2.MoneyManagement.FinancialAccountStatement`
  * Add support for `simulate_network_lifecycle_pre_arbitration_response` and `simulate_network_lifecycle_pre_arbitration_submission` test helper methods on resource `Issuing.Dispute`
  * Add support for `list` method on resource `PaymentLocation`
  * Add support for `list` and `retrieve` methods on resources `V2.Core.FeeBatch`, `V2.Core.FeeEntry`, and `V2.MoneyManagement.FinancialAccountStatement`
  * Add support for `create`, `list`, and `retrieve` methods on resource `V2.MoneyManagement.DebitDispute`
  * Add support for `discounts` on `DelegatedCheckout.RequestedSessionCreateParams`, `DelegatedCheckout.RequestedSessionUpdateParams`, and `DelegatedCheckout.RequestedSession`
  * Add support for `amount_sale` on `DelegatedCheckout.RequestedSession.line_item_details[]` and `DelegatedCheckout.RequestedSession.total_details`
  * Add support for `amount_discount` and `breakdown` on `DelegatedCheckout.RequestedSession.total_details`
  * ⚠️ Remove support for `check_deposit_address` on `Invoice.payment_settings.payment_method_options.check_scan`, `InvoiceCreateParams.payment_settings.payment_method_options.check_scan`, `InvoiceUpdateParams.payment_settings.payment_method_options.check_scan`, `QuotePreviewInvoice.payment_settings.payment_method_options.check_scan`, `Subscription.payment_settings.payment_method_options.check_scan`, `SubscriptionCreateParams.payment_settings.payment_method_options.check_scan`, and `SubscriptionUpdateParams.payment_settings.payment_method_options.check_scan`
  * Add support for `payment_evaluations` on `PaymentAttemptRecordReportGuaranteedParams`, `PaymentRecordReportPaymentAttemptGuaranteedParams`, `PaymentRecordReportPaymentAttemptParams.guaranteed`, and `PaymentRecordReportPaymentParams.guaranteed`
  * Add support for `location` on `PaymentIntentConfirmParams.payment_details`, `PaymentIntentCreateParams.payment_details`, `PaymentIntentUpdateParams.payment_details`, `SetupIntentConfirmParams.setup_details`, `SetupIntentCreateParams.setup_details`, and `SetupIntentUpdateParams.setup_details`
  * Add support for `onboarding_data_update_acknowledged` on `PaymentLocationUpdateParams`
  * Change `PaymentLocationCreateParams.address.country` and `PaymentLocationUpdateParams.address.country` to be optional
  * Add support for `customer` on `Radar.CustomerEvaluationUpdateParams`
  * Add support for `status` on `Radar.CustomerEvaluationUpdateParams` and `Radar.CustomerEvaluation`
  * Change `Radar.CustomerEvaluationUpdateParams.type` to be optional
  * Add support for `payment_behavior` on `SubscriptionResumeParams`
  * Add support for `dispute_details` on `V2.MoneyManagement.ReceivedDebit`
  * ⚠️ Add support for new value `debit_dispute` on enums `V2.MoneyManagement.Transaction.category` and `V2.MoneyManagement.TransactionEntry.transaction_details.category`
  * Add support for `debit_dispute` on `V2.MoneyManagement.Transaction.flow` and `V2.MoneyManagement.TransactionEntry.transaction_details.flow`
  * ⚠️ Add support for new value `debit_dispute` on enums `V2.MoneyManagement.Transaction.flow.type` and `V2.MoneyManagement.TransactionEntry.transaction_details.flow.type`
  * Add support for `payment_attempt_record` on `EventsV2PaymentsOffSessionPaymentAttemptFailedEvent` and `EventsV2PaymentsOffSessionPaymentFailedEvent`
  * Add support for event notifications `V2MoneyManagementFinancialAccountStatementCreatedEvent` and `V2MoneyManagementFinancialAccountStatementRestatedEvent` with related object `V2.MoneyManagement.FinancialAccountStatement`

## <a id="22-2-0-alpha-4"></a>22.2.0-alpha.4 - 2026-05-06
* [#2702](https://github.com/stripe/stripe-node/pull/2702) Add EventNotificationHandler (private preview) <!-- .hark/changes/2026-05-05_xavdid_add-eventnotific-private.change.md -->
* ⚠️ [#2699](https://github.com/stripe/stripe-node/pull/2699) Update generated code for private-preview <!-- .hark/changes/2026-05-06_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resource `PaymentLocation`
  * Add support for `create`, `del`, `retrieve`, and `update` methods on resource `PaymentLocation`
  * Add support for `protections` on `AccountCreateParams.capabilities.card_payments`, `AccountUpdateParams.capabilities.card_payments`, and `Capability`
  * Add support for `gift_card` on `ConfirmationToken.payment_method_preview`, `ConfirmationTokenCreateParams.testHelpers.payment_method_data`, `PaymentIntentConfirmParams.payment_method_data`, `PaymentIntentCreateParams.payment_method_data`, `PaymentIntentUpdateParams.payment_method_data`, `PaymentMethodCreateParams`, `PaymentMethod`, `SetupIntentConfirmParams.payment_method_data`, `SetupIntentCreateParams.payment_method_data`, `SetupIntentUpdateParams.payment_method_data`, and `SharedPayment.GrantedToken.payment_method_details`
  * Add support for new value `gift_card` on enums `ConfirmationTokenCreateParams.testHelpers.payment_method_data.type`, `PaymentIntentConfirmParams.payment_method_data.type`, `PaymentIntentCreateParams.payment_method_data.type`, `PaymentIntentUpdateParams.payment_method_data.type`, `SetupIntentConfirmParams.payment_method_data.type`, `SetupIntentCreateParams.payment_method_data.type`, and `SetupIntentUpdateParams.payment_method_data.type`
  * ⚠️ Add support for new value `gift_card` on enums `ConfirmationToken.payment_method_preview.type`, `PaymentMethod.type`, and `SharedPayment.GrantedToken.payment_method_details.type`
  * Add support for new value `gift_card` on enums `CustomerListPaymentMethodsParams.type`, `PaymentMethodCreateParams.type`, and `PaymentMethodListParams.type`
  * Add support for `metadata` on `DelegatedCheckout.RequestedSessionConfirmParams`
  * Add support for `credited_items` on `InvoiceItem.proration_details`
  * Add support for `network_lifecycle` on `Issuing.Dispute`
  * Add support for new value `gift_card` on enums `PaymentIntentConfirmParams.excluded_payment_method_types`, `PaymentIntentCreateParams.excluded_payment_method_types`, `PaymentIntentUpdateParams.excluded_payment_method_types`, `SetupIntentCreateParams.excluded_payment_method_types`, and `SetupIntentUpdateParams.excluded_payment_method_types`
  * ⚠️ Add support for new value `gift_card` on enums `PaymentIntent.excluded_payment_method_types` and `SetupIntent.excluded_payment_method_types`
  * Add support for `status_details` on `Subscription`

## <a id="22-2-0-alpha-3"></a>22.2.0-alpha.3 - 2026-04-28
* ⚠️ [#2696](https://github.com/stripe/stripe-node/pull/2696) Update generated code for private-preview <!-- .hark/changes/2026-04-29_stripe-openapi_update-generated-code.change.md -->
  * Add support for `debit_card` on `V2.Core.Account.configuration.card_creator.capabilities.consumer.lead`, `V2.Core.Account.identity.attestations.terms_of_service.card_creator.consumer.lead`, `V2.Core.AccountCreateParams.configuration.card_creator.capabilities.consumer.lead`, `V2.Core.AccountCreateParams.identity.attestations.terms_of_service.card_creator.consumer.lead`, `V2.Core.AccountUpdateParams.configuration.card_creator.capabilities.consumer.lead`, and `V2.Core.AccountUpdateParams.identity.attestations.terms_of_service.card_creator.consumer.lead`
  * ⚠️ Add support for new value `consumer.lead.debit_card` on enums `V2.Core.Account.future_requirements.entries[].impact.restricts_capabilities[].capability` and `V2.Core.Account.requirements.entries[].impact.restricts_capabilities[].capability`
  * ⚠️ Add support for new value `consumer.lead.debit_card` on enum `EventsV2CoreAccountIncludingConfigurationCardCreatorCapabilityStatusUpdatedEvent.updated_capability`

## <a id="22-2-0-alpha-2"></a>22.2.0-alpha.2 - 2026-04-28
* ⚠️ [#2695](https://github.com/stripe/stripe-node/pull/2695) Update generated code for private-preview <!-- .hark/changes/2026-04-28_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resource `V2.Data.Analytics.MetricQueryResult`
  * Add support for `create`, `retrieve`, and `revoke` methods on resource `SharedPayment.IssuedToken`
  * Add support for `create` method on resource `V2.Data.Analytics.MetricQueryResult`
  * Add support for `app_distribution` and `sunbit_payments` on `Account.capabilities`, `AccountCreateParams.capabilities`, and `AccountUpdateParams.capabilities`
  * Add support for `balance_report` and `payout_reconciliation_report` on `AccountSession.components` and `AccountSessionCreateParams.components`
  * ⚠️ Add support for new values `fee_credit_funding`, `inbound_transfer_reversal`, and `inbound_transfer` on enum `BalanceTransaction.type`
  * Add support for `sunbit` on `Charge.payment_method_details`, `ConfirmationToken.payment_method_preview`, `ConfirmationTokenCreateParams.testHelpers.payment_method_data`, `PaymentAttemptRecord.payment_method_details`, `PaymentIntentConfirmParams.payment_method_data`, `PaymentIntentCreateParams.payment_method_data`, `PaymentIntentUpdateParams.payment_method_data`, `PaymentMethodConfigurationCreateParams`, `PaymentMethodConfigurationUpdateParams`, `PaymentMethodConfiguration`, `PaymentMethodCreateParams`, `PaymentMethod`, `PaymentRecord.payment_method_details`, `SetupIntentConfirmParams.payment_method_data`, `SetupIntentCreateParams.payment_method_data`, and `SetupIntentUpdateParams.payment_method_data`
  * ⚠️ Add support for new values `phantom_cash` and `usdt` on enums `Charge.payment_method_details.crypto.token_currency`, `PaymentAttemptRecord.payment_method_details.crypto.token_currency`, and `PaymentRecord.payment_method_details.crypto.token_currency`
  * Add support for `last4` on `Charge.payment_method_details.gift_card`, `PaymentAttemptRecord.payment_method_details.gift_card`, and `PaymentRecord.payment_method_details.gift_card`
  * Add support for `location` and `reader` on `Charge.payment_method_details.klarna`, `PaymentAttemptRecord.payment_method_details.klarna`, and `PaymentRecord.payment_method_details.klarna`
  * Add support for new value `sunbit` on enum `Checkout.SessionCreateParams.excluded_payment_method_types`
  * Add support for `blik` on `Checkout.SessionCreateParams.payment_method_options`, `Invoice.payment_settings.payment_method_options`, `InvoiceCreateParams.payment_settings.payment_method_options`, `InvoiceUpdateParams.payment_settings.payment_method_options`, `QuotePreviewInvoice.payment_settings.payment_method_options`, `Subscription.payment_settings.payment_method_options`, `SubscriptionCreateParams.payment_settings.payment_method_options`, and `SubscriptionUpdateParams.payment_settings.payment_method_options`
  * Add support for new value `sunbit` on enum `Checkout.SessionCreateParams.payment_method_types`
  * ⚠️ Add support for new values `fo_vat`, `gi_tin`, `it_cf`, and `py_ruc` on enums `Checkout.Session.collected_information.tax_ids[].type`, `Checkout.Session.customer_details.tax_ids[].type`, `Invoice.customer_tax_ids[].type`, `Order.tax_details.tax_ids[].type`, `QuotePreviewInvoice.customer_tax_ids[].type`, `Tax.Calculation.customer_details.tax_ids[].type`, `Tax.Transaction.customer_details.tax_ids[].type`, and `TaxId.type`
  * Change `Checkout.Session.managed_payments`, `PaymentIntent.managed_payments`, `PaymentLink.managed_payments`, and `Subscription.managed_payments` to be required
  * Add support for `shared_payment_granted_token` on `ConfirmationTokenCreateParams.testHelpers.payment_method_data`, `PaymentIntentConfirmParams.payment_method_data`, `PaymentIntentCreateParams.payment_method_data`, `PaymentIntentUpdateParams.payment_method_data`, `PaymentMethod`, `SetupIntentConfirmParams.payment_method_data`, `SetupIntentCreateParams.payment_method_data`, and `SetupIntentUpdateParams.payment_method_data`
  * Add support for new value `sunbit` on enums `ConfirmationTokenCreateParams.testHelpers.payment_method_data.type`, `PaymentIntentConfirmParams.payment_method_data.type`, `PaymentIntentCreateParams.payment_method_data.type`, `PaymentIntentUpdateParams.payment_method_data.type`, `SetupIntentConfirmParams.payment_method_data.type`, `SetupIntentCreateParams.payment_method_data.type`, and `SetupIntentUpdateParams.payment_method_data.type`
  * ⚠️ Add support for new value `sunbit` on enums `ConfirmationToken.payment_method_preview.type` and `PaymentMethod.type`
  * ⚠️ Change type of `CreditNote.total_taxes[].tax_rate_details.tax_rate`, `CreditNoteLineItem.taxes[].tax_rate_details.tax_rate`, `Invoice.total_taxes[].tax_rate_details.tax_rate`, `InvoiceLineItem.taxes[].tax_rate_details.tax_rate`, and `QuotePreviewInvoice.total_taxes[].tax_rate_details.tax_rate` from `string` to `expandable(TaxRate)`
  * Add support for new values `fo_vat`, `gi_tin`, `it_cf`, and `py_ruc` on enums `CustomerCreateParams.tax_id_data[].type`, `CustomerCreateTaxIdParams.type`, `InvoiceCreatePreviewParams.customer_details.tax_ids[].type`, `OrderCreateParams.tax_details.tax_ids[].type`, `OrderUpdateParams.tax_details.tax_ids[].type`, `Tax.CalculationCreateParams.customer_details.tax_ids[].type`, and `TaxIdCreateParams.type`
  * Add support for new value `sunbit` on enums `CustomerListPaymentMethodsParams.type`, `PaymentMethodCreateParams.type`, and `PaymentMethodListParams.type`
  * Add support for `buyer_consents` on `DelegatedCheckout.RequestedSessionConfirmParams`
  * Add support for `consents` on `DelegatedCheckout.RequestedSession.buyer_consents.marketing`
  * Add support for new value `blik` on enums `InvoiceCreateParams.payment_settings.payment_method_types`, `InvoiceUpdateParams.payment_settings.payment_method_types`, `SubscriptionCreateParams.payment_settings.payment_method_types`, and `SubscriptionUpdateParams.payment_settings.payment_method_types`
  * ⚠️ Add support for new value `blik` on enums `Invoice.payment_settings.payment_method_types`, `QuotePreviewInvoice.payment_settings.payment_method_types`, and `Subscription.payment_settings.payment_method_types`
  * Change `Invoice.payment_settings.payment_method_options.pix`, `QuotePreviewInvoice.payment_settings.payment_method_options.pix`, and `Subscription.payment_settings.payment_method_options.pix` to be required
  * Change `Invoice.payment_settings.payment_method_options.upi`, `QuotePreviewInvoice.payment_settings.payment_method_options.upi`, and `Subscription.payment_settings.payment_method_options.upi` to be required
  * Add support for `payment_facilitator_id` and `sub_merchant_id` on `Issuing.AuthorizationCreateParams.testHelpers.merchant_data`, `Issuing.TransactionCreateForceCaptureParams.testHelpers.merchant_data`, and `Issuing.TransactionCreateUnlinkedRefundParams.testHelpers.merchant_data`
  * Add support for `card_presence` on `Issuing.Authorization`
  * Add support for `allowed_card_presences` and `blocked_card_presences` on `Issuing.Card.spending_controls`, `Issuing.CardCreateParams.spending_controls`, `Issuing.CardUpdateParams.spending_controls`, `Issuing.Cardholder.spending_controls`, `Issuing.CardholderCreateParams.spending_controls`, and `Issuing.CardholderUpdateParams.spending_controls`
  * ⚠️ Add support for new value `fulfillment_error` on enum `Issuing.Card.cancellation_reason`
  * ⚠️ Add support for new value `fulfillment_error` on enum `Issuing.Card.replacement_reason`
  * ⚠️ Change type of `PaymentAttemptRecord.payment_method_details.gift_card.balance` and `PaymentRecord.payment_method_details.gift_card.balance` from `PaymentFlowsPrivatePaymentMethodsGiftCardDeprecatedDetailsResourceBalanceAmount` to `PaymentsPrimitivesPaymentRecordsResourcePaymentMethodGiftCardDetailsResourceBalance | null`
  * ⚠️ Change type of `PaymentAttemptRecord.payment_method_details.gift_card.brand` and `PaymentRecord.payment_method_details.gift_card.brand` from `enum('fiserv_valuelink'|'givex'|'svs')` to `enum('fiserv_valuelink'|'givex'|'svs') | null`
  * ⚠️ Change type of `PaymentAttemptRecord.payment_method_details.gift_card.first6` and `PaymentRecord.payment_method_details.gift_card.first6` from `string` to `string | null`
  * ⚠️ Change type of `PaymentAttemptRecord.payment_method_details.gift_card.transaction_id` and `PaymentRecord.payment_method_details.gift_card.transaction_id` from `string` to `string | null`
  * Add support for new value `sunbit` on enums `PaymentIntentConfirmParams.excluded_payment_method_types`, `PaymentIntentCreateParams.excluded_payment_method_types`, `PaymentIntentUpdateParams.excluded_payment_method_types`, `SetupIntentCreateParams.excluded_payment_method_types`, and `SetupIntentUpdateParams.excluded_payment_method_types`
  * Add support for `amount_to_confirm` on `PaymentIntentConfirmParams`
  * ⚠️ Add support for new value `sunbit` on enums `PaymentIntent.excluded_payment_method_types` and `SetupIntent.excluded_payment_method_types`
  * Add support for `klarna_display_qr_code` on `PaymentIntent.next_action`
  * Add support for new value `sunbit` on enums `PaymentLinkCreateParams.payment_method_types` and `PaymentLinkUpdateParams.payment_method_types`
  * ⚠️ Add support for new value `sunbit` on enum `PaymentLink.payment_method_types`
  * Add support for `validation_errors` on `Privacy.RedactionJob`
  * Add support for `tax_details` on `Product`
  * ⚠️ Change type of `Radar.PaymentEvaluation.client_device_metadata_details.radar_session` from `string` to `string | null`
  * ⚠️ Add support for new values `low`, `not_assessed`, and `unknown` on enum `Radar.PaymentEvaluation.signals.fraudulent_payment.risk_level`
  * Add support for new value `account` on enum `Radar.ValueListCreateParams.item_type`
  * ⚠️ Add support for new value `account` on enum `Radar.ValueList.item_type`
  * Add support for `moto` on `SetupAttempt.payment_method_details.card`
  * Change `SetupIntent.next_action.pix_display_qr_code.data` to be required
  * Change `SetupIntent.next_action.pix_display_qr_code.expires_at` to be required
  * Change `SetupIntent.next_action.pix_display_qr_code.hosted_instructions_url` to be required
  * Change `SetupIntent.next_action.pix_display_qr_code.image_url_png` to be required
  * Change `SetupIntent.next_action.pix_display_qr_code.image_url_svg` to be required
  * Add support for `admissions_tax`, `attendance_tax`, `entertainment_tax`, `gross_receipts_tax`, `hospitality_tax`, `luxury_tax`, `resort_tax`, and `tourism_tax` on `Tax.RegistrationCreateParams.country_options.us`
  * Add support for `purpose` on `Treasury.OutboundPaymentCreateParams` and `Treasury.OutboundPayment`
  * Add support for new value `2026-04-22.dahlia` on enum `WebhookEndpointCreateParams.api_version`
  * Add support for `crypto_wallet` on `V2.MoneyManagement.FinancialAddress.credentials`
  * Add support for `mx_bank_account` on `V2.MoneyManagement.FinancialAddress.credentials` and `V2.MoneyManagement.ReceivedCredit.bank_transfer`
  * ⚠️ Add support for new values `crypto_wallet` and `mx_bank_account` on enum `V2.MoneyManagement.FinancialAddress.credentials.type`
  * Add support for `crypto_wallet_transfer` on `V2.MoneyManagement.ReceivedCredit`
  * Add support for `eu_bank_account` on `V2.MoneyManagement.ReceivedCredit.bank_transfer`
  * ⚠️ Add support for new values `crypto_wallet`, `eu_bank_account`, and `mx_bank_account` on enum `V2.MoneyManagement.ReceivedCredit.bank_transfer.origin_type`
  * ⚠️ Add support for new value `crypto_wallet_transfer` on enum `V2.MoneyManagement.ReceivedCredit.type`
  * Change `V2.Payments.OffSessionPaymentCaptureParams.metadata` and `V2.Payments.OffSessionPaymentCreateParams.metadata` to be optional
  * Add support for `crypto_properties` and `settlement_currency` on `V2.MoneyManagement.FinancialAddressCreateParams`
  * Add support for new values `crypto_wallet` and `mx_bank_account` on enum `V2.MoneyManagement.FinancialAddressCreateParams.type`
  * Add support for event notifications `V2CoreApprovalRequestCreatedEvent` and `V2CoreApprovalRequestExpiredEvent` with related object `V2.Core.ApprovalRequest`
  * Add support for event notification `V2ExtendExtensionRunFailedEvent`
  * Add support for error codes `action_blocked` and `approval_required` on `Invoice.last_finalization_error`, `PaymentIntent.last_payment_error`, `QuotePreviewInvoice.last_finalization_error`, `SetupAttempt.setup_error`, `SetupIntent.last_setup_error`, and `StripeError`

## <a id="22-2-0-alpha-1"></a>22.2.0-alpha.1 - 2026-04-24
This release changes the pinned API version to `2026-04-22.preview`.

* ⚠️ [#2689](https://github.com/stripe/stripe-node/pull/2689) Update generated code for private-preview <!-- .hark/changes/2026-04-24_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resources `V2.Commerce.ProductCatalogImport`, `V2.Core.ApprovalRequest`, `V2.Extend.WorkflowRun`, `V2.Extend.Workflow`, `V2.Iam.ActivityLog`, `V2.Network.BusinessProfile`, and `V2.OrchestratedCommerce.Agreement`
  * ⚠️ Remove support for resources `V2.Core.WorkflowRun` and `V2.Core.Workflow`
  * Add support for `confirm`, `create`, `list`, `retrieve`, and `terminate` methods on resource `V2.OrchestratedCommerce.Agreement`
  * Add support for `me` and `retrieve` methods on resource `V2.Network.BusinessProfile`
  * Add support for `list` method on resource `V2.Iam.ActivityLog`
  * Add support for `list` and `retrieve` methods on resource `V2.Extend.WorkflowRun`
  * Add support for `invoke`, `list`, and `retrieve` methods on resource `V2.Extend.Workflow`
  * Add support for `cancel`, `execute`, `list`, `retrieve`, and `submit` methods on resource `V2.Core.ApprovalRequest`
  * Add support for `create` and `retrieve` methods on resource `V2.Commerce.ProductCatalogImport`
  * ⚠️ Remove support for `list` and `retrieve` methods on resource `V2.Core.WorkflowRun`
  * ⚠️ Remove support for `invoke`, `list`, and `retrieve` methods on resource `V2.Core.Workflow`
  * Add support for `renew_onboarding_link` method on resource `V2.Core.ClaimableSandbox`
  * ⚠️ Remove support for `customer` on `SharedPayment.IssuedToken`
  * Change type of `SharedPayment.IssuedToken.payment_method` from `string | null` to `string`
  * Add support for `bill_management` and `send_money` on `AccountSession.components.bills.features`
  * Add support for `gift_card` on `Charge.payment_method_details`, `PaymentAttemptRecord.payment_method_details`, and `PaymentRecord.payment_method_details`
  * Add support for `custom_payment_method_types` on `Checkout.SessionCreateParams` and `Checkout.Session`
  * Add support for `payment_record` on `Checkout.Session`
  * ⚠️ Remove support for `shared_payment_granted_token` on `ConfirmationTokenCreateParams.testHelpers.payment_method_data`, `PaymentIntentConfirmParams.payment_method_data`, `PaymentIntentCreateParams.payment_method_data`, `PaymentIntentUpdateParams.payment_method_data`, `PaymentIntent`, `PaymentMethod`, `SetupIntentConfirmParams.payment_method_data`, `SetupIntentCreateParams.payment_method_data`, and `SetupIntentUpdateParams.payment_method_data`
  * Add support for `payment_method` on `ConfirmationToken.payment_method_preview.sepa_debit.generated_from`, `PaymentMethod.sepa_debit.generated_from`, and `SharedPayment.GrantedToken.payment_method_details.sepa_debit.generated_from`
  * ⚠️ Change type of `DelegatedCheckout.RequestedSession.fulfillment_details.fulfillment_options[].type`, `DelegatedCheckout.RequestedSession.fulfillment_details.selected_fulfillment_option.type`, `DelegatedCheckout.RequestedSession.fulfillment_details.selected_fulfillment_option_overrides[].type`, `DelegatedCheckout.RequestedSessionUpdateParams.fulfillment_details.selected_fulfillment_option.type`, and `DelegatedCheckout.RequestedSessionUpdateParams.fulfillment_details.selected_fulfillment_option_overrides[].type` from `string` to `enum('digital'|'shipping')`
  * Add support for `return_url` on `DelegatedCheckout.RequestedSessionConfirmParams`
  * Add support for `buyer_consents` on `DelegatedCheckout.RequestedSession`
  * Add support for `crypto_transactions` on `Issuing.Authorization`, `Issuing.Dispute`, and `Issuing.Transaction`
  * Add support for `payment_facilitator_id` and `sub_merchant_id` on `Issuing.Authorization.merchant_data` and `Issuing.Transaction.merchant_data`
  * Add support for `identifiers` on `OrderCreateParams.line_items[].product_data`, `OrderUpdateParams.line_items[].product_data`, `ProductCreateParams`, `ProductUpdateParams`, and `Product`
  * Add support for `agent_details` on `PaymentIntent`
  * Add support for `external_reference` on `PriceCreateParams` and `PriceUpdateParams`
  * Add support for `login_succeeded` and `registration_succeeded` on `Radar.AccountEvaluation.events[]` and `Radar.AccountEvaluationUpdateParams`
  * Add support for `print_content` on `Terminal.Reader.action`
  * ⚠️ Add support for new value `print_content` on enum `Terminal.Reader.action.type`
  * ⚠️ Add support for new values `cn_bank_account` and `jp_bank_account` on enum `V2.Core.Account.configuration.recipient.default_outbound_destination.type`
  * ⚠️ Add support for new values `bm_crn`, `bo_tin`, `bt_tpn`, `co_nit`, `ec_ruc`, `eg_tin`, `gh_tin`, `gy_tin`, `hn_rtn`, `jm_trn`, `jo_crn`, `ke_pin`, `ky_crn`, `lk_tin`, `mo_tin`, `mv_tin`, `ng_tin`, `pa_ruc`, `ph_tin`, `py_ruc`, `sl_tin`, `sv_nit`, `uy_ruc`, `vg_cn`, and `za_tin` on enum `V2.Core.Account.identity.business_details.id_numbers[].type`
  * ⚠️ Add support for new values `bm_pp`, `bo_ci`, `bt_cid`, `eg_tin`, `gh_pin`, `gy_tin`, `hn_rtn`, `jm_trn`, `jo_pin`, `ky_pp`, `lk_nic`, `mo_bir`, `mt_nic`, `mv_tin`, `pa_ruc`, `ph_tin`, `py_ruc`, `si_pin`, `sv_nit`, and `vg_pp` on enums `V2.Core.Account.identity.individual.id_numbers[].type` and `V2.Core.AccountPerson.id_numbers[].type`
  * Add support for `app_channel` on `V2.Core.ClaimableSandboxCreateParams` and `V2.Core.ClaimableSandbox`
  * Add support for `onboarding_link_details` and `owner_details` on `V2.Core.ClaimableSandbox`
  * ⚠️ Remove support for `claim_url` on `V2.Core.ClaimableSandbox`
  * ⚠️ Remove support for `owner_account` on `V2.Core.ClaimableSandbox.sandbox_details`
  * ⚠️ Add support for new value `live` on enum `V2.Core.ClaimableSandbox.status`
  * Add support for `snapshot_event` on `V2.Core.Event`
  * ⚠️ Add support for new values `futsu` and `toza` on enums `V2.Core.Vault.GbBankAccount.bank_account_type` and `V2.MoneyManagement.PayoutMethod.bank_account.bank_account_type`
  * ⚠️ Change `V2.MoneyManagement.CurrencyConversion.financial_account` to be optional
  * Add support for `multiprocessor_settlement` on `V2.MoneyManagement.FinancialAccount`
  * ⚠️ Add support for new value `multiprocessor_settlement` on enum `V2.MoneyManagement.FinancialAccount.type`
  * Add support for `ca_bank_account` on `V2.MoneyManagement.FinancialAddress.credentials` and `V2.MoneyManagement.ReceivedCredit.bank_transfer`
  * ⚠️ Add support for new value `ca_bank_account` on enum `V2.MoneyManagement.FinancialAddress.credentials.type`
  * ⚠️ Add support for new value `tempo` on enum `V2.MoneyManagement.PayoutMethod.crypto_wallet.network`
  * ⚠️ Add support for new value `ca_bank_account` on enum `V2.MoneyManagement.ReceivedCredit.bank_transfer.origin_type`
  * ⚠️ Remove support for value `return` from enums `V2.MoneyManagement.Transaction.category` and `V2.MoneyManagement.TransactionEntry.transaction_details.category`
  * Add support for `amount_details` and `payment_details` on `V2.Payments.OffSessionPaymentCaptureParams`, `V2.Payments.OffSessionPaymentCreateParams`, and `V2.Payments.OffSessionPayment`
  * Add support for `description` on `V2.Payments.OffSessionPaymentCreateParams` and `V2.Payments.OffSessionPayment`
  * Add support for new value `acss` on enum `V2.FinancialAddressCreditSimulationCreditParams.network`
  * Add support for `mcc` on `V2.Payments.OffSessionPaymentCreateParams.payment_method_options.card`
  * Change `V2.Payments.OffSessionPaymentCreateParams.payment_method_options.card.network_transaction_id` to be optional
  * Add support for new values `futsu` and `toza` on enums `V2.Core.Vault.GbBankAccountCreateParams.bank_account_type`, `V2.MoneyManagement.OutboundSetupIntentCreateParams.payout_method_data.bank_account.bank_account_type`, and `V2.MoneyManagement.OutboundSetupIntentUpdateParams.payout_method_data.bank_account.bank_account_type`
  * Add support for new value `tempo` on enum `V2.MoneyManagement.OutboundSetupIntentCreateParams.payout_method_data.crypto_wallet.network`
  * Add support for new value `credentials.ca_bank_account.account_number` on enums `V2.MoneyManagement.FinancialAddressListParams.include` and `V2.MoneyManagement.FinancialAddressRetrieveParams.include`
  * Add support for new value `ca_bank_account` on enum `V2.MoneyManagement.FinancialAddressCreateParams.type`
  * Add support for new value `multiprocessor_settlement` on enum `V2.MoneyManagement.FinancialAccountListParams.types`
  * Add support for `storage` on `V2.MoneyManagement.FinancialAccountUpdateParams`
  * Add support for `fx_quote` on `V2.MoneyManagement.CurrencyConversionCreateParams`
  * Change `V2.MoneyManagement.CurrencyConversionCreateParams.financial_account` to be optional
  * ⚠️ Add support for `onboarding_link_details` on `V2.Core.ClaimableSandboxCreateParams`
  * Change type of `V2.Core.BatchJobCreateParams.endpoint.http_method` from `literal('post')` to `enum('delete'|'post')`
  * Add support for new values `bm_crn`, `bo_tin`, `bt_tpn`, `co_nit`, `ec_ruc`, `eg_tin`, `gh_tin`, `gy_tin`, `hn_rtn`, `jm_trn`, `jo_crn`, `ke_pin`, `ky_crn`, `lk_tin`, `mo_tin`, `mv_tin`, `ng_tin`, `pa_ruc`, `ph_tin`, `py_ruc`, `sl_tin`, `sv_nit`, `uy_ruc`, `vg_cn`, and `za_tin` on enums `V2.Core.AccountCreateParams.identity.business_details.id_numbers[].type`, `V2.Core.AccountTokenCreateParams.identity.business_details.id_numbers[].type`, and `V2.Core.AccountUpdateParams.identity.business_details.id_numbers[].type`
  * Add support for new values `bm_pp`, `bo_ci`, `bt_cid`, `eg_tin`, `gh_pin`, `gy_tin`, `hn_rtn`, `jm_trn`, `jo_pin`, `ky_pp`, `lk_nic`, `mo_bir`, `mt_nic`, `mv_tin`, `pa_ruc`, `ph_tin`, `py_ruc`, `si_pin`, `sv_nit`, and `vg_pp` on enums `V2.Core.AccountCreateParams.identity.individual.id_numbers[].type`, `V2.Core.AccountPersonCreateParams.id_numbers[].type`, `V2.Core.AccountPersonTokenCreateParams.id_numbers[].type`, `V2.Core.AccountPersonUpdateParams.id_numbers[].type`, `V2.Core.AccountTokenCreateParams.identity.individual.id_numbers[].type`, and `V2.Core.AccountUpdateParams.identity.individual.id_numbers[].type`
  * ⚠️ Add support for new value `meter_event_value_too_many_digits` on enums `EventsV1BillingMeterErrorReportTriggeredEvent.reason.error_types[].code` and `EventsV1BillingMeterNoMeterFoundEvent.reason.error_types[].code`
  * Add support for `treasury_transaction` on `EventsV2MoneyManagementTransactionCreatedEvent`
  * Add support for event notifications `V1AccountApplicationAuthorizedEvent`, `V1AccountApplicationDeauthorizedEvent`, `V1AccountExternalAccountCreatedEvent`, `V1AccountExternalAccountDeletedEvent`, `V1AccountExternalAccountUpdatedEvent`, `V1BillingPortalSessionCreatedEvent`, `V1EntitlementsActiveEntitlementSummaryUpdatedEvent`, `V2CoreHealthMeterEventSummariesDelayedFiringEvent`, and `V2CoreHealthMeterEventSummariesDelayedResolvedEvent`
  * Add support for event notification `V1AccountUpdatedEvent` with related object `Account`
  * Add support for event notifications `V1ApplicationFeeCreatedEvent` and `V1ApplicationFeeRefundedEvent` with related object `ApplicationFee`
  * Add support for event notification `V1ApplicationFeeRefundUpdatedEvent` with related object `FeeRefund`
  * Add support for event notification `V1BalanceAvailableEvent` with related object `Balance`
  * Add support for event notification `V1BillingAlertTriggeredEvent` with related object `Billing.Alert`
  * Add support for event notifications `V1BillingPortalConfigurationCreatedEvent` and `V1BillingPortalConfigurationUpdatedEvent` with related object `BillingPortal.Configuration`
  * Add support for event notification `V1CapabilityUpdatedEvent` with related object `Capability`
  * Add support for event notification `V1CashBalanceFundsAvailableEvent` with related object `CashBalance`
  * Add support for event notifications `V1ChargeCapturedEvent`, `V1ChargeExpiredEvent`, `V1ChargeFailedEvent`, `V1ChargePendingEvent`, `V1ChargeRefundedEvent`, `V1ChargeSucceededEvent`, and `V1ChargeUpdatedEvent` with related object `Charge`
  * Add support for event notifications `V1ChargeDisputeClosedEvent`, `V1ChargeDisputeCreatedEvent`, `V1ChargeDisputeFundsReinstatedEvent`, `V1ChargeDisputeFundsWithdrawnEvent`, and `V1ChargeDisputeUpdatedEvent` with related object `Dispute`
  * Add support for event notifications `V1ChargeRefundUpdatedEvent`, `V1RefundCreatedEvent`, `V1RefundFailedEvent`, and `V1RefundUpdatedEvent` with related object `Refund`
  * Add support for event notifications `V1CheckoutSessionAsyncPaymentFailedEvent`, `V1CheckoutSessionAsyncPaymentSucceededEvent`, `V1CheckoutSessionCompletedEvent`, and `V1CheckoutSessionExpiredEvent` with related object `Checkout.Session`
  * Add support for event notifications `V1ClimateOrderCanceledEvent`, `V1ClimateOrderCreatedEvent`, `V1ClimateOrderDelayedEvent`, `V1ClimateOrderDeliveredEvent`, and `V1ClimateOrderProductSubstitutedEvent` with related object `Climate.Order`
  * Add support for event notifications `V1ClimateProductCreatedEvent` and `V1ClimateProductPricingUpdatedEvent` with related object `Climate.Product`
  * Add support for event notifications `V1CouponCreatedEvent`, `V1CouponDeletedEvent`, and `V1CouponUpdatedEvent` with related object `Coupon`
  * Add support for event notifications `V1CreditNoteCreatedEvent`, `V1CreditNoteUpdatedEvent`, and `V1CreditNoteVoidedEvent` with related object `CreditNote`
  * Add support for event notifications `V1CustomerCreatedEvent`, `V1CustomerDeletedEvent`, and `V1CustomerUpdatedEvent` with related object `Customer`
  * Add support for event notifications `V1CustomerSubscriptionCreatedEvent`, `V1CustomerSubscriptionDeletedEvent`, `V1CustomerSubscriptionPausedEvent`, `V1CustomerSubscriptionPendingUpdateAppliedEvent`, `V1CustomerSubscriptionPendingUpdateExpiredEvent`, `V1CustomerSubscriptionResumedEvent`, `V1CustomerSubscriptionTrialWillEndEvent`, and `V1CustomerSubscriptionUpdatedEvent` with related object `Subscription`
  * Add support for event notifications `V1CustomerTaxIdCreatedEvent`, `V1CustomerTaxIdDeletedEvent`, and `V1CustomerTaxIdUpdatedEvent` with related object `TaxId`
  * Add support for event notification `V1CustomerCashBalanceTransactionCreatedEvent` with related object `CustomerCashBalanceTransaction`
  * Add support for event notification `V1FileCreatedEvent` with related object `File`
  * Add support for event notifications `V1FinancialConnectionsAccountCreatedEvent`, `V1FinancialConnectionsAccountDeactivatedEvent`, `V1FinancialConnectionsAccountDisconnectedEvent`, `V1FinancialConnectionsAccountReactivatedEvent`, `V1FinancialConnectionsAccountRefreshedBalanceEvent`, `V1FinancialConnectionsAccountRefreshedOwnershipEvent`, and `V1FinancialConnectionsAccountRefreshedTransactionsEvent` with related object `FinancialConnections.Account`
  * Add support for event notifications `V1IdentityVerificationSessionCanceledEvent`, `V1IdentityVerificationSessionCreatedEvent`, `V1IdentityVerificationSessionProcessingEvent`, `V1IdentityVerificationSessionRedactedEvent`, `V1IdentityVerificationSessionRequiresInputEvent`, and `V1IdentityVerificationSessionVerifiedEvent` with related object `Identity.VerificationSession`
  * Add support for event notifications `V1InvoiceCreatedEvent`, `V1InvoiceDeletedEvent`, `V1InvoiceFinalizationFailedEvent`, `V1InvoiceFinalizedEvent`, `V1InvoiceMarkedUncollectibleEvent`, `V1InvoiceOverdueEvent`, `V1InvoiceOverpaidEvent`, `V1InvoicePaidEvent`, `V1InvoicePaymentActionRequiredEvent`, `V1InvoicePaymentFailedEvent`, `V1InvoicePaymentSucceededEvent`, `V1InvoiceSentEvent`, `V1InvoiceUpcomingEvent`, `V1InvoiceUpdatedEvent`, `V1InvoiceVoidedEvent`, and `V1InvoiceWillBeDueEvent` with related object `Invoice`
  * Add support for event notification `V1InvoicePaymentPaidEvent` with related object `InvoicePayment`
  * Add support for event notifications `V1InvoiceitemCreatedEvent` and `V1InvoiceitemDeletedEvent` with related object `InvoiceItem`
  * Add support for event notifications `V1IssuingAuthorizationCreatedEvent`, `V1IssuingAuthorizationRequestEvent`, and `V1IssuingAuthorizationUpdatedEvent` with related object `Issuing.Authorization`
  * Add support for event notifications `V1IssuingCardCreatedEvent` and `V1IssuingCardUpdatedEvent` with related object `Issuing.Card`
  * Add support for event notifications `V1IssuingCardholderCreatedEvent` and `V1IssuingCardholderUpdatedEvent` with related object `Issuing.Cardholder`
  * Add support for event notifications `V1IssuingDisputeClosedEvent`, `V1IssuingDisputeCreatedEvent`, `V1IssuingDisputeFundsReinstatedEvent`, `V1IssuingDisputeFundsRescindedEvent`, `V1IssuingDisputeSubmittedEvent`, and `V1IssuingDisputeUpdatedEvent` with related object `Issuing.Dispute`
  * Add support for event notifications `V1IssuingPersonalizationDesignActivatedEvent`, `V1IssuingPersonalizationDesignDeactivatedEvent`, `V1IssuingPersonalizationDesignRejectedEvent`, and `V1IssuingPersonalizationDesignUpdatedEvent` with related object `Issuing.PersonalizationDesign`
  * Add support for event notifications `V1IssuingTokenCreatedEvent` and `V1IssuingTokenUpdatedEvent` with related object `Issuing.Token`
  * Add support for event notifications `V1IssuingTransactionCreatedEvent`, `V1IssuingTransactionPurchaseDetailsReceiptUpdatedEvent`, and `V1IssuingTransactionUpdatedEvent` with related object `Issuing.Transaction`
  * Add support for event notification `V1MandateUpdatedEvent` with related object `Mandate`
  * Add support for event notifications `V1PaymentIntentAmountCapturableUpdatedEvent`, `V1PaymentIntentCanceledEvent`, `V1PaymentIntentCreatedEvent`, `V1PaymentIntentPartiallyFundedEvent`, `V1PaymentIntentPaymentFailedEvent`, `V1PaymentIntentProcessingEvent`, `V1PaymentIntentRequiresActionEvent`, and `V1PaymentIntentSucceededEvent` with related object `PaymentIntent`
  * Add support for event notifications `V1PaymentLinkCreatedEvent` and `V1PaymentLinkUpdatedEvent` with related object `PaymentLink`
  * Add support for event notifications `V1PaymentMethodAttachedEvent`, `V1PaymentMethodAutomaticallyUpdatedEvent`, `V1PaymentMethodDetachedEvent`, and `V1PaymentMethodUpdatedEvent` with related object `PaymentMethod`
  * Add support for event notifications `V1PayoutCanceledEvent`, `V1PayoutCreatedEvent`, `V1PayoutFailedEvent`, `V1PayoutPaidEvent`, `V1PayoutReconciliationCompletedEvent`, and `V1PayoutUpdatedEvent` with related object `Payout`
  * Add support for event notifications `V1PersonCreatedEvent`, `V1PersonDeletedEvent`, and `V1PersonUpdatedEvent` with related object `Person`
  * Add support for event notifications `V1PlanCreatedEvent`, `V1PlanDeletedEvent`, and `V1PlanUpdatedEvent` with related object `Plan`
  * Add support for event notifications `V1PriceCreatedEvent`, `V1PriceDeletedEvent`, and `V1PriceUpdatedEvent` with related object `Price`
  * Add support for event notifications `V1ProductCreatedEvent`, `V1ProductDeletedEvent`, and `V1ProductUpdatedEvent` with related object `Product`
  * Add support for event notifications `V1PromotionCodeCreatedEvent` and `V1PromotionCodeUpdatedEvent` with related object `PromotionCode`
  * Add support for event notifications `V1QuoteAcceptedEvent`, `V1QuoteCanceledEvent`, `V1QuoteCreatedEvent`, and `V1QuoteFinalizedEvent` with related object `Quote`
  * Add support for event notifications `V1RadarEarlyFraudWarningCreatedEvent` and `V1RadarEarlyFraudWarningUpdatedEvent` with related object `Radar.EarlyFraudWarning`
  * Add support for event notifications `V1ReviewClosedEvent` and `V1ReviewOpenedEvent` with related object `Review`
  * Add support for event notifications `V1SetupIntentCanceledEvent`, `V1SetupIntentCreatedEvent`, `V1SetupIntentRequiresActionEvent`, `V1SetupIntentSetupFailedEvent`, and `V1SetupIntentSucceededEvent` with related object `SetupIntent`
  * Add support for event notification `V1SigmaScheduledQueryRunCreatedEvent` with related object `Sigma.ScheduledQueryRun`
  * Add support for event notifications `V1SourceCanceledEvent`, `V1SourceChargeableEvent`, `V1SourceFailedEvent`, and `V1SourceRefundAttributesRequiredEvent` with related object `Source`
  * Add support for event notifications `V1SubscriptionScheduleAbortedEvent`, `V1SubscriptionScheduleCanceledEvent`, `V1SubscriptionScheduleCompletedEvent`, `V1SubscriptionScheduleCreatedEvent`, `V1SubscriptionScheduleExpiringEvent`, `V1SubscriptionScheduleReleasedEvent`, and `V1SubscriptionScheduleUpdatedEvent` with related object `SubscriptionSchedule`
  * Add support for event notification `V1TaxSettingsUpdatedEvent` with related object `Tax.Settings`
  * Add support for event notifications `V1TaxRateCreatedEvent` and `V1TaxRateUpdatedEvent` with related object `TaxRate`
  * Add support for event notifications `V1TerminalReaderActionFailedEvent`, `V1TerminalReaderActionSucceededEvent`, and `V1TerminalReaderActionUpdatedEvent` with related object `Terminal.Reader`
  * Add support for event notifications `V1TestHelpersTestClockAdvancingEvent`, `V1TestHelpersTestClockCreatedEvent`, `V1TestHelpersTestClockDeletedEvent`, `V1TestHelpersTestClockInternalFailureEvent`, and `V1TestHelpersTestClockReadyEvent` with related object `TestHelpers.TestClock`
  * Add support for event notifications `V1TopupCanceledEvent`, `V1TopupCreatedEvent`, `V1TopupFailedEvent`, `V1TopupReversedEvent`, and `V1TopupSucceededEvent` with related object `Topup`
  * Add support for event notifications `V1TransferCreatedEvent`, `V1TransferReversedEvent`, and `V1TransferUpdatedEvent` with related object `Transfer`
  * Add support for event notifications `V2CommerceProductCatalogImportsFailedEvent`, `V2CommerceProductCatalogImportsProcessingEvent`, `V2CommerceProductCatalogImportsSucceededEvent`, and `V2CommerceProductCatalogImportsSucceededWithErrorsEvent` with related object `V2.Commerce.ProductCatalogImport`
  * Add support for event notifications `V2CoreApprovalRequestApprovedEvent`, `V2CoreApprovalRequestCanceledEvent`, `V2CoreApprovalRequestFailedEvent`, `V2CoreApprovalRequestRejectedEvent`, and `V2CoreApprovalRequestSucceededEvent` with related object `V2.Core.ApprovalRequest`
  * Add support for event notification `V2CoreClaimableSandboxUpdatedEvent` with related object `V2.Core.ClaimableSandbox`
  * Add support for event notifications `V2ExtendWorkflowRunFailedEvent`, `V2ExtendWorkflowRunStartedEvent`, and `V2ExtendWorkflowRunSucceededEvent` with related object `V2.Extend.WorkflowRun`
  * Add support for event notifications `V2OrchestratedCommerceAgreementConfirmedEvent`, `V2OrchestratedCommerceAgreementCreatedEvent`, `V2OrchestratedCommerceAgreementPartiallyConfirmedEvent`, and `V2OrchestratedCommerceAgreementTerminatedEvent` with related object `V2.OrchestratedCommerce.Agreement`
  * ⚠️ Remove support for event notification `V2CoreClaimableSandboxSandboxDetailsOwnerAccountUpdatedEvent` with related object `V2.Core.ClaimableSandbox`
  * Add support for error type `FxQuoteExpiredError`
  * Add support for error codes `invalid_workflow_input_parameters` and `workflow_not_invokable` on `CannotProceedError`

## <a id="22-1-0-alpha-3"></a>22.1.0-alpha.3 - 2026-04-15
* [#2686](https://github.com/stripe/stripe-node/pull/2686) Update generated code for private-preview <!-- .hark/changes/2026-04-15_stripe-openapi_update-generated-code.change.md -->
  * Add support for `latest_version` on `V2.Billing.LicenseFee`, `V2.Billing.PricingPlan`, and `V2.Billing.RateCard`
  * Add support for `service_interval_count` and `service_interval` on `V2.Billing.LicenseFee` and `V2.Billing.RateCard`
* ⚠️ [#2682](https://github.com/stripe/stripe-node/pull/2682) Update generated code for private-preview <!-- .hark/changes/2026-04-15_stripe-openapi_update-generated-code2.change.md -->
  * Add support for new resources `V2.Core.WorkflowRun` and `V2.Core.Workflow`
  * Add support for `report_authorized` method on resource `PaymentAttemptRecord`
  * Add support for `list` and `retrieve` methods on resource `V2.Core.WorkflowRun`
  * Add support for `invoke`, `list`, and `retrieve` methods on resource `V2.Core.Workflow`
  * Add support for `next_action` and `status` on `SharedPayment.IssuedToken`
  * ⚠️ Remove support for `network_id` on `SharedPayment.IssuedToken.seller_details`
  * Add support for `bills` on `AccountSession.components`
  * Add support for `settlement_currencies` on `BalanceSettingUpdateParams.payments` and `BalanceSettings.payments`
  * Add support for `default_settlement_currency` on `BalanceSettings.payments`
  * Add support for `account_funding` on `Charge.payment_method_details.card`
  * Add support for `automatic_surcharge` on `Checkout.SessionCreateParams`, `Checkout.Session`, `PaymentLinkCreateParams`, and `PaymentLink`
  * Add support for `bizum` on `Checkout.Session.payment_method_options` and `Checkout.SessionCreateParams.payment_method_options`
  * Add support for `surcharge_cost` on `Checkout.Session`
  * Add support for `amount_surcharge` on `Checkout.Session.total_details`
  * Add support for `shared_payment_granted_token` on `ConfirmationTokenCreateParams.testHelpers.payment_method_data`, `PaymentIntentConfirmParams.payment_method_data`, `PaymentIntentCreateParams.payment_method_data`, `PaymentIntentUpdateParams.payment_method_data`, `SetupIntentConfirmParams.payment_method_data`, `SetupIntentCreateParams.payment_method_data`, and `SetupIntentUpdateParams.payment_method_data`
  * Add support for new value `email` on enums `Identity.VerificationReportListParams.type`, `Identity.VerificationSessionCreateParams.type`, and `Identity.VerificationSessionUpdateParams.type`
  * Add support for `details` on `Identity.VerificationReport.email`
  * ⚠️ Add support for new value `email` on enums `Identity.VerificationReport.type` and `Identity.VerificationSession.type`
  * Add support for `confirm` on `Identity.VerificationSessionCreateParams` and `Identity.VerificationSessionUpdateParams`
  * Add support for `subscription` on `InvoiceItem.parent.schedule_details`
  * ⚠️ Remove support for `shared_payment_granted_token` on `PaymentIntentConfirmParams` and `PaymentIntentCreateParams`
  * Add support for `money_services` on `PaymentIntent.payment_details`
  * ⚠️ Remove support for `external_reference` on `Plan`
  * Change `SharedPayment.GrantedToken.payment_method_details.billing_details` to be required

## <a id="22-1-0-alpha-2"></a>22.1.0-alpha.2 - 2026-04-08
This release changes the pinned API version to `2026-04-08.preview`.

* ⚠️ [#2657](https://github.com/stripe/stripe-node/pull/2657) Update generated code for private-preview <!-- .hark/changes/2026-04-08_stripe-openapi_update-generated-code.change.md -->
  * Add support for `payment_record` on `ApplicationFee.fee_source`
  * Add support for `beneficiary_account`, `beneficiary_details`, `sender_account`, and `sender_details` on `ChargeCaptureParams.payment_details.money_services.account_funding`, `ChargeUpdateParams.payment_details.money_services.account_funding`, `PaymentIntentCaptureParams.payment_details.money_services.account_funding`, `PaymentIntentConfirmParams.payment_details.money_services.account_funding`, `PaymentIntentCreateParams.payment_details.money_services.account_funding`, and `PaymentIntentUpdateParams.payment_details.money_services.account_funding`
  * Change type of `ChargeCaptureParams.payment_details.money_services.transaction_type`, `ChargeUpdateParams.payment_details.money_services.transaction_type`, `PaymentIntentCaptureParams.payment_details.money_services.transaction_type`, `PaymentIntentConfirmParams.payment_details.money_services.transaction_type`, `PaymentIntentCreateParams.payment_details.money_services.transaction_type`, and `PaymentIntentUpdateParams.payment_details.money_services.transaction_type` from `literal('account_funding')` to `emptyable(literal('account_funding'))`
  * Add support for `bizum` on `Invoice.payment_settings.payment_method_options`, `InvoiceCreateParams.payment_settings.payment_method_options`, `InvoiceUpdateParams.payment_settings.payment_method_options`, `QuotePreviewInvoice.payment_settings.payment_method_options`, `Subscription.payment_settings.payment_method_options`, `SubscriptionCreateParams.payment_settings.payment_method_options`, and `SubscriptionUpdateParams.payment_settings.payment_method_options`
  * ⚠️ Add support for new value `bizum` on enums `Invoice.payment_settings.payment_method_types`, `InvoiceCreateParams.payment_settings.payment_method_types`, `InvoiceUpdateParams.payment_settings.payment_method_types`, `QuotePreviewInvoice.payment_settings.payment_method_types`, `Subscription.payment_settings.payment_method_types`, `SubscriptionCreateParams.payment_settings.payment_method_types`, and `SubscriptionUpdateParams.payment_settings.payment_method_types`
  * Add support for `quantity_precision` on `PaymentIntentAmountDetailsLineItem`, `PaymentIntentCaptureParams.amount_details.line_items[]`, `PaymentIntentConfirmParams.amount_details.line_items[]`, `PaymentIntentCreateParams.amount_details.line_items[]`, `PaymentIntentDecrementAuthorizationParams.amount_details.line_items[]`, `PaymentIntentIncrementAuthorizationParams.amount_details.line_items[]`, and `PaymentIntentUpdateParams.amount_details.line_items[]`
  * Add support for `liquid_asset` and `wallet` on `PaymentIntentConfirmParams.payment_method_options.card.payment_details.money_services.account_funding`, `PaymentIntentConfirmParams.payment_method_options.card_present.payment_details.money_services.account_funding`, `PaymentIntentCreateParams.payment_method_options.card.payment_details.money_services.account_funding`, `PaymentIntentCreateParams.payment_method_options.card_present.payment_details.money_services.account_funding`, `PaymentIntentUpdateParams.payment_method_options.card.payment_details.money_services.account_funding`, and `PaymentIntentUpdateParams.payment_method_options.card_present.payment_details.money_services.account_funding`
  * Add support for `shared_payment_granted_token` on `PaymentMethod`
  * ⚠️ Change type of `Radar.CustomerEvaluation.event_type` from `string` to `enum('login'|'registration')`
  * ⚠️ Change type of `Radar.CustomerEvaluation.signals.account_sharing.risk_level` and `Radar.CustomerEvaluation.signals.multi_accounting.risk_level` from `string` to `enum`
  * Add support for `data` on `Radar.PaymentEvaluation.client_device_metadata_details` and `Radar.PaymentEvaluationCreateParams.client_device_metadata_details`
  * Add support for `sunbit` on `SharedPayment.GrantedToken.payment_method_details`
  * ⚠️ Add support for new value `sunbit` on enum `SharedPayment.GrantedToken.payment_method_details.type`
  * ⚠️ Remove support for values `bm_crn`, `bo_tin`, `bt_tpn`, `co_nit`, `ec_ruc`, `eg_tin`, `gh_tin`, `gy_tin`, `hn_rtn`, `jm_trn`, `jo_crn`, `ke_pin`, `ky_crn`, `lk_tin`, `mo_tin`, `mv_tin`, `ng_tin`, `pa_ruc`, `ph_tin`, `py_ruc`, `sl_tin`, `sv_nit`, `uy_ruc`, `vg_cn`, and `za_tin` from enums `V2.Core.Account.identity.business_details.id_numbers[].type`, `V2.Core.AccountCreateParams.identity.business_details.id_numbers[].type`, `V2.Core.AccountTokenCreateParams.identity.business_details.id_numbers[].type`, and `V2.Core.AccountUpdateParams.identity.business_details.id_numbers[].type`
  * ⚠️ Remove support for values `bm_pp`, `bo_ci`, `bt_cid`, `eg_tin`, `gh_pin`, `gy_tin`, `hn_rtn`, `jm_trn`, `jo_pin`, `ky_pp`, `lk_nic`, `mo_bir`, `mt_nic`, `mv_tin`, `pa_ruc`, `ph_tin`, `py_ruc`, `si_pin`, `sv_nit`, and `vg_pp` from enums `V2.Core.Account.identity.individual.id_numbers[].type`, `V2.Core.AccountCreateParams.identity.individual.id_numbers[].type`, `V2.Core.AccountPerson.id_numbers[].type`, `V2.Core.AccountPersonCreateParams.id_numbers[].type`, `V2.Core.AccountPersonTokenCreateParams.id_numbers[].type`, `V2.Core.AccountPersonUpdateParams.id_numbers[].type`, `V2.Core.AccountTokenCreateParams.identity.individual.id_numbers[].type`, and `V2.Core.AccountUpdateParams.identity.individual.id_numbers[].type`
  * Add support for error type `CannotProceedError`

## <a id="22-1-0-alpha-1"></a>22.1.0-alpha.1 - 2026-04-02
This release changes the pinned API version to `2026-04-01.preview`.

This release contains additional breaking changes. See the [GA changelog](https://github.com/stripe/stripe-node/blob/master/CHANGELOG.md#2200---2026-04-02) for more information.

* ⚠️ [#2629](https://github.com/stripe/stripe-node/pull/2629) Update generated code for private-preview <!-- .hark/changes/2026-04-03_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resources `SharedPayment.IssuedToken` and `V2.Data.Reporting.QueryRun`
  * Add support for `create` and `retrieve` methods on resource `V2.Data.Reporting.QueryRun`
  * Add support for `pause` and `resume` methods on resource `V2.Payments.OffSessionPayment`
  * Add support for `tenant_keys`, `tenant_operator`, and `tenant_values` on `Billing.MeterListMeterEventSummariesParams`
  * Add support for `fleet_data` on `ChargeCaptureParams.payment_details`, `ChargeUpdateParams.payment_details`, `PaymentIntent.payment_details`, `PaymentIntentAmountDetailsLineItem.payment_method_options.card`, `PaymentIntentCaptureParams.amount_details.line_items[].payment_method_options.card`, `PaymentIntentCaptureParams.payment_details`, `PaymentIntentConfirmParams.amount_details.line_items[].payment_method_options.card`, `PaymentIntentConfirmParams.payment_details`, `PaymentIntentCreateParams.amount_details.line_items[].payment_method_options.card`, `PaymentIntentCreateParams.payment_details`, `PaymentIntentDecrementAuthorizationParams.amount_details.line_items[].payment_method_options.card`, `PaymentIntentIncrementAuthorizationParams.amount_details.line_items[].payment_method_options.card`, `PaymentIntentUpdateParams.amount_details.line_items[].payment_method_options.card`, and `PaymentIntentUpdateParams.payment_details`
  * Add support for `money_services` on `ChargeCaptureParams.payment_details`, `ChargeUpdateParams.payment_details`, `PaymentIntentCaptureParams.payment_details`, `PaymentIntentConfirmParams.payment_details`, `PaymentIntentCreateParams.payment_details`, and `PaymentIntentUpdateParams.payment_details`
  * Add support for `payment_method_options` on `DelegatedCheckout.RequestedSessionCreateParams`, `DelegatedCheckout.RequestedSessionUpdateParams`, and `DelegatedCheckout.RequestedSession`
  * ⚠️ Remove support for `payment_method_data` on `DelegatedCheckout.RequestedSessionConfirmParams`, `DelegatedCheckout.RequestedSessionCreateParams`, and `DelegatedCheckout.RequestedSessionUpdateParams`
  * Add support for `card_brands` and `payment_method_types` on `DelegatedCheckout.RequestedSession.seller_details`
  * ⚠️ Change type of `DelegatedCheckout.RequestedSession.shared_payment_issued_token` from `string` to `expandable(SharedPayment.IssuedToken)`
  * ⚠️ Add support for new value `requires_action` on enum `DelegatedCheckout.RequestedSession.status`
  * Add support for `check_scan` on `Invoice.payment_settings.payment_method_options`, `InvoiceCreateParams.payment_settings.payment_method_options`, `InvoiceUpdateParams.payment_settings.payment_method_options`, `QuotePreviewInvoice.payment_settings.payment_method_options`, `Subscription.payment_settings.payment_method_options`, `SubscriptionCreateParams.payment_settings.payment_method_options`, and `SubscriptionUpdateParams.payment_settings.payment_method_options`
  * ⚠️ Add support for new value `check_scan` on enums `Invoice.payment_settings.payment_method_types`, `InvoiceCreateParams.payment_settings.payment_method_types`, `InvoiceUpdateParams.payment_settings.payment_method_types`, `QuotePreviewInvoice.payment_settings.payment_method_types`, `Subscription.payment_settings.payment_method_types`, `SubscriptionCreateParams.payment_settings.payment_method_types`, and `SubscriptionUpdateParams.payment_settings.payment_method_types`
  * Add support for `processor_details` on `PaymentAttemptRecordReportFailedParams`, `PaymentAttemptRecordReportGuaranteedParams`, `PaymentRecordReportPaymentAttemptFailedParams`, `PaymentRecordReportPaymentAttemptGuaranteedParams`, `PaymentRecordReportPaymentAttemptParams.failed`, `PaymentRecordReportPaymentAttemptParams.guaranteed`, `PaymentRecordReportPaymentParams.failed`, and `PaymentRecordReportPaymentParams.guaranteed`
  * Add support for `payment_details` on `PaymentIntentConfirmParams.payment_method_options.card_present`, `PaymentIntentConfirmParams.payment_method_options.card`, `PaymentIntentCreateParams.payment_method_options.card_present`, `PaymentIntentCreateParams.payment_method_options.card`, `PaymentIntentUpdateParams.payment_method_options.card_present`, and `PaymentIntentUpdateParams.payment_method_options.card`
  * ⚠️ Remove support for `bill_from` on `QuotePreviewSubscriptionSchedule.billing_schedules[]`, `Subscription.billing_schedules[]`, and `SubscriptionSchedule.billing_schedules[]`
  * Add support for `agent_details`, `payment_method_details`, and `risk_details` on `SharedPayment.GrantedToken`
  * Add support for `paper_checks` on `V2.Account.configuration.recipient_data.features`, `V2.AccountCreateParams.configuration.recipient_data.features`, `V2.AccountUpdateParams.configuration.recipient_data.features`, `V2.Core.Account.configuration.recipient.capabilities`, `V2.Core.Account.configuration.storer.capabilities.outbound_payments`, `V2.Core.AccountCreateParams.configuration.recipient.capabilities`, `V2.Core.AccountCreateParams.configuration.storer.capabilities.outbound_payments`, `V2.Core.AccountUpdateParams.configuration.recipient.capabilities`, and `V2.Core.AccountUpdateParams.configuration.storer.capabilities.outbound_payments`
  * ⚠️ Add support for new value `paper_checks` on enum `V2.Account.configuration.supportable_features.recipient_data`
  * ⚠️ Add support for new value `paper_checks` on enum `V2.Account.requirements[].impact.required_for_features`
  * ⚠️ Change type of `V2.Billing.Cadence.settings_data.collection.payment_method_options.konbini`, `V2.Billing.CollectionSetting.payment_method_options.konbini`, `V2.Billing.CollectionSettingCreateParams.payment_method_options.konbini`, `V2.Billing.CollectionSettingUpdateParams.payment_method_options.konbini`, and `V2.Billing.CollectionSettingVersion.payment_method_options.konbini` from `map(string: dynamic)` to `an object`
  * ⚠️ Change type of `V2.Billing.Cadence.settings_data.collection.payment_method_options.sepa_debit`, `V2.Billing.CollectionSetting.payment_method_options.sepa_debit`, `V2.Billing.CollectionSettingCreateParams.payment_method_options.sepa_debit`, `V2.Billing.CollectionSettingUpdateParams.payment_method_options.sepa_debit`, and `V2.Billing.CollectionSettingVersion.payment_method_options.sepa_debit` from `map(string: dynamic)` to `an object`
  * Add support for `id` on `V2.Billing.CadenceSpendModifier.max_billing_period_spend.amount.custom_pricing_unit`, `V2.Billing.IntentAction.apply.spend_modifier_rule.max_billing_period_spend.amount.custom_pricing_unit`, and `V2.Billing.IntentCreateParams.actions[].apply.spend_modifier_rule.max_billing_period_spend.amount.custom_pricing_unit`
  * ⚠️ Add support for new values `outbound_payments.paper_checks` and `paper_checks` on enums `V2.Core.Account.future_requirements.entries[].impact.restricts_capabilities[].capability` and `V2.Core.Account.requirements.entries[].impact.restricts_capabilities[].capability`
  * ⚠️ Add support for new values `bm_crn`, `bo_tin`, `bt_tpn`, `co_nit`, `ec_ruc`, `eg_tin`, `gh_tin`, `gy_tin`, `hn_rtn`, `jm_trn`, `jo_crn`, `ke_pin`, `ky_crn`, `lk_tin`, `mo_tin`, `mv_tin`, `ng_tin`, `pa_ruc`, `ph_tin`, `py_ruc`, `sl_tin`, `sv_nit`, `uy_ruc`, `vg_cn`, and `za_tin` on enums `V2.Core.Account.identity.business_details.id_numbers[].type`, `V2.Core.AccountCreateParams.identity.business_details.id_numbers[].type`, `V2.Core.AccountTokenCreateParams.identity.business_details.id_numbers[].type`, and `V2.Core.AccountUpdateParams.identity.business_details.id_numbers[].type`
  * ⚠️ Add support for new values `bm_pp`, `bo_ci`, `bt_cid`, `eg_tin`, `gh_pin`, `gy_tin`, `hn_rtn`, `jm_trn`, `jo_pin`, `ky_pp`, `lk_nic`, `mo_bir`, `mt_nic`, `mv_tin`, `pa_ruc`, `ph_tin`, `py_ruc`, `si_pin`, `sv_nit`, and `vg_pp` on enums `V2.Core.Account.identity.individual.id_numbers[].type`, `V2.Core.AccountCreateParams.identity.individual.id_numbers[].type`, `V2.Core.AccountPerson.id_numbers[].type`, `V2.Core.AccountPersonCreateParams.id_numbers[].type`, `V2.Core.AccountPersonTokenCreateParams.id_numbers[].type`, `V2.Core.AccountPersonUpdateParams.id_numbers[].type`, `V2.Core.AccountTokenCreateParams.identity.individual.id_numbers[].type`, and `V2.Core.AccountUpdateParams.identity.individual.id_numbers[].type`
  * ⚠️ Change type of `V2.Core.Event.reason.request.client.stripe_action` from `map(string: dynamic)` to `an object`
  * ⚠️ Change type of `V2.MoneyManagement.InboundTransfer.transfer_history[].bank_debit_processing` from `map(string: dynamic)` to `an object`
  * ⚠️ Change type of `V2.MoneyManagement.InboundTransfer.transfer_history[].bank_debit_queued` from `map(string: dynamic)` to `an object`
  * ⚠️ Change type of `V2.MoneyManagement.InboundTransfer.transfer_history[].bank_debit_succeeded` from `map(string: dynamic)` to `an object`
  * ⚠️ Add support for new values `paper_check_attachment_too_large`, `paper_check_expired`, and `paper_check_undeliverable` on enum `V2.MoneyManagement.OutboundPayment.status_details.failed.reason`
  * ⚠️ Remove support for `town` on `V2.MoneyManagement.OutboundPayment.tracking_details.paper_check.mailing_address`
  * Change `V2.MoneyManagement.OutboundPayment.delivery_options.paper_check.memo` to be required
  * ⚠️ Add support for new value `payout_method_amount_limit_exceeded` on enum `V2.MoneyManagement.OutboundTransfer.status_details.failed.reason`
  * Add support for `application_fee_amount_requested` on `V2.Payments.OffSessionPayment`
  * ⚠️ Remove support for `compartment_id` on `V2.Payments.OffSessionPayment`
  * ⚠️ Add support for new value `exceeded_retry_window` on enum `V2.Payments.OffSessionPayment.failure_reason`
  * Add support for `retry_until` on `V2.Payments.OffSessionPayment.retry_details`
  * ⚠️ Add support for new value `paused` on enum `V2.Payments.OffSessionPayment.status`
  * ⚠️ Change `V2.Reporting.ReportRun.result.file` to be optional
  * Add support for `application_fee_amount` on `V2.Payments.OffSessionPaymentCaptureParams` and `V2.Payments.OffSessionPaymentCreateParams`
  * ⚠️ Add support for new value `paper_checks` on enum `EventsV2CoreAccountIncludingConfigurationRecipientCapabilityStatusUpdatedEvent.updated_capability`
  * ⚠️ Add support for new value `outbound_payments.paper_checks` on enum `EventsV2CoreAccountIncludingConfigurationStorerCapabilityStatusUpdatedEvent.updated_capability`
  * Add support for `alert_id` on `EventsV2CoreHealthApiErrorResolvedEvent`, `EventsV2CoreHealthApiLatencyResolvedEvent`, `EventsV2CoreHealthAuthorizationRateDropResolvedEvent`, `EventsV2CoreHealthIssuingAuthorizationRequestErrorsFiringEvent`, `EventsV2CoreHealthIssuingAuthorizationRequestErrorsResolvedEvent`, `EventsV2CoreHealthIssuingAuthorizationRequestTimeoutResolvedEvent`, `EventsV2CoreHealthPaymentMethodErrorResolvedEvent`, `EventsV2CoreHealthSepaDebitDelayedFiringEvent`, `EventsV2CoreHealthSepaDebitDelayedResolvedEvent`, `EventsV2CoreHealthTrafficVolumeDropResolvedEvent`, and `EventsV2CoreHealthWebhookLatencyResolvedEvent`
  * Add support for `api_key` on `EventsV2IamApiKeyCreatedEvent`, `EventsV2IamApiKeyDefaultSecretRevealedEvent`, `EventsV2IamApiKeyExpiredEvent`, `EventsV2IamApiKeyPermissionsUpdatedEvent`, `EventsV2IamApiKeyRotatedEvent`, and `EventsV2IamApiKeyUpdatedEvent`
  * Add support for `stripe_access_grant` on `EventsV2IamStripeAccessGrantApprovedEvent`, `EventsV2IamStripeAccessGrantCanceledEvent`, `EventsV2IamStripeAccessGrantDeniedEvent`, `EventsV2IamStripeAccessGrantRemovedEvent`, `EventsV2IamStripeAccessGrantRequestedEvent`, and `EventsV2IamStripeAccessGrantUpdatedEvent`
  * Add support for event notifications `V2DataReportingQueryRunCreatedEvent`, `V2DataReportingQueryRunFailedEvent`, `V2DataReportingQueryRunSucceededEvent`, and `V2DataReportingQueryRunUpdatedEvent` with related object `V2.Data.Reporting.QueryRun`
  * Add support for event notifications `V2PaymentsOffSessionPaymentPausedEvent` and `V2PaymentsOffSessionPaymentResumedEvent` with related object `V2.Payments.OffSessionPayment`

## <a id="21-1-0-alpha-2"></a>21.1.0-alpha.2 - 2026-03-26
* [#2628](https://github.com/stripe/stripe-node/pull/2628) Fix export for Stripe.Decimal in CJS and ESM. Resolves [#2625](https://github.com/stripe/stripe-node/issues/2625) <!-- .hark/changes/2026-03-26_prathmesh_fix-export-stripe.change.md -->

## <a id="21-1-0-alpha-1"></a>21.1.0-alpha.1 - 2026-03-25
This release changes the pinned API version to `2026-03-25.preview`.

This release contains additional breaking changes. See the [GA changelog](https://github.com/stripe/stripe-node/blob/master/CHANGELOG.md#2100---2026-03-25) for more information.

* ⚠️ [#2623](https://github.com/stripe/stripe-node/pull/2623) Update generated code for private-preview <!-- .hark/changes/2026-03-25_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resource `RiskSignals`
  * Add support for `upi_payments` on `Account.capabilities`, `AccountCreateParams.capabilities`, and `AccountUpdateParams.capabilities`
  * Add support for `risk_signals` on `Account`
  * Add support for `financial_account_rewards` and `nesting_demo` on `AccountSession.components`
  * Add support for `fraud_intent` on `AccountSignals`
  * ⚠️ Add support for new value `related_accounts` on enum `AccountSignals.delinquency.indicators[].indicator`
  * Add support for `risk_reserved` on `Balance`
  * ⚠️ Remove support for `billable_items` on `Billing.Alert.spend_threshold.filters`
  * Add support for `upi` on `Charge.payment_method_details`, `Checkout.Session.payment_method_options`, `Checkout.SessionCreateParams.payment_method_options`, `ConfirmationToken.payment_method_preview`, `ConfirmationTokenCreateParams.testHelpers.payment_method_data`, `Mandate.payment_method_details`, `PaymentAttemptRecord.payment_method_details`, `PaymentIntent.payment_method_options`, `PaymentIntentConfirmParams.payment_method_data`, `PaymentIntentConfirmParams.payment_method_options`, `PaymentIntentCreateParams.payment_method_data`, `PaymentIntentCreateParams.payment_method_options`, `PaymentIntentUpdateParams.payment_method_data`, `PaymentIntentUpdateParams.payment_method_options`, `PaymentMethodConfigurationCreateParams`, `PaymentMethodConfigurationUpdateParams`, `PaymentMethodConfiguration`, `PaymentMethodCreateParams`, `PaymentMethod`, `PaymentRecord.payment_method_details`, `SetupAttempt.payment_method_details`, `SetupIntent.payment_method_options`, `SetupIntentConfirmParams.payment_method_data`, `SetupIntentConfirmParams.payment_method_options`, `SetupIntentCreateParams.payment_method_data`, `SetupIntentCreateParams.payment_method_options`, `SetupIntentUpdateParams.payment_method_data`, and `SetupIntentUpdateParams.payment_method_options`
  * ⚠️ Add support for new value `tempo` on enums `Charge.payment_method_details.crypto.network`, `PaymentAttemptRecord.payment_method_details.crypto.network`, and `PaymentRecord.payment_method_details.crypto.network`
  * ⚠️ Remove support for `source_type` on `Charge.payment_method_details.stripe_balance`, `ConfirmationToken.payment_method_preview.stripe_balance`, `ConfirmationTokenCreateParams.testHelpers.payment_method_data.stripe_balance`, `PaymentAttemptRecord.payment_method_details.stripe_balance`, `PaymentIntentConfirmParams.payment_method_data.stripe_balance`, `PaymentIntentCreateParams.payment_method_data.stripe_balance`, `PaymentIntentUpdateParams.payment_method_data.stripe_balance`, `PaymentMethod.stripe_balance`, `PaymentMethodCreateParams.stripe_balance`, `PaymentRecord.payment_method_details.stripe_balance`, `SetupIntentConfirmParams.payment_method_data.stripe_balance`, `SetupIntentCreateParams.payment_method_data.stripe_balance`, and `SetupIntentUpdateParams.payment_method_data.stripe_balance`
  * Add support for `integration_identifier` on `Checkout.SessionCreateParams` and `Checkout.Session`
  * ⚠️ Add support for new value `application` on enums `Checkout.Session.automatic_tax.liability.type`, `Checkout.Session.invoice_creation.invoice_data.issuer.type`, `Checkout.SessionCreateParams.automatic_tax.liability.type`, `Checkout.SessionCreateParams.invoice_creation.invoice_data.issuer.type`, `Checkout.SessionCreateParams.subscription_data.invoice_settings.issuer.type`, `Checkout.SessionUpdateParams.automatic_tax.liability.type`, `Checkout.SessionUpdateParams.invoice_creation.invoice_data.issuer.type`, `Checkout.SessionUpdateParams.subscription_data.invoice_settings.issuer.type`, `Invoice.automatic_tax.liability.type`, `Invoice.issuer.type`, `InvoiceCreateParams.automatic_tax.liability.type`, `InvoiceCreateParams.issuer.type`, `InvoiceCreatePreviewParams.automatic_tax.liability.type`, `InvoiceCreatePreviewParams.issuer.type`, `InvoiceCreatePreviewParams.schedule_details.phases[].automatic_tax.liability.type`, `InvoiceCreatePreviewParams.schedule_details.phases[].invoice_settings.issuer.type`, `InvoiceUpdateParams.automatic_tax.liability.type`, `InvoiceUpdateParams.issuer.type`, `PaymentLink.automatic_tax.liability.type`, `PaymentLink.invoice_creation.invoice_data.issuer.type`, `PaymentLink.subscription_data.invoice_settings.issuer.type`, `PaymentLinkCreateParams.automatic_tax.liability.type`, `PaymentLinkCreateParams.invoice_creation.invoice_data.issuer.type`, `PaymentLinkCreateParams.subscription_data.invoice_settings.issuer.type`, `PaymentLinkUpdateParams.automatic_tax.liability.type`, `PaymentLinkUpdateParams.invoice_creation.invoice_data.issuer.type`, `PaymentLinkUpdateParams.subscription_data.invoice_settings.issuer.type`, `Quote.automatic_tax.liability.type`, `Quote.invoice_settings.issuer.type`, `QuoteCreateParams.automatic_tax.liability.type`, `QuoteCreateParams.invoice_settings.issuer.type`, `QuotePreviewInvoice.automatic_tax.liability.type`, `QuotePreviewInvoice.issuer.type`, `QuotePreviewSubscriptionSchedule.default_settings.automatic_tax.liability.type`, `QuotePreviewSubscriptionSchedule.default_settings.invoice_settings.issuer.type`, `QuotePreviewSubscriptionSchedule.phases[].automatic_tax.liability.type`, `QuotePreviewSubscriptionSchedule.phases[].invoice_settings.issuer.type`, `QuoteUpdateParams.automatic_tax.liability.type`, `QuoteUpdateParams.invoice_settings.issuer.type`, `Subscription.automatic_tax.liability.type`, `Subscription.invoice_settings.issuer.type`, `SubscriptionCreateParams.automatic_tax.liability.type`, `SubscriptionCreateParams.invoice_settings.issuer.type`, `SubscriptionSchedule.default_settings.automatic_tax.liability.type`, `SubscriptionSchedule.default_settings.invoice_settings.issuer.type`, `SubscriptionSchedule.phases[].automatic_tax.liability.type`, `SubscriptionSchedule.phases[].invoice_settings.issuer.type`, `SubscriptionScheduleCreateParams.default_settings.automatic_tax.liability.type`, `SubscriptionScheduleCreateParams.default_settings.invoice_settings.issuer.type`, `SubscriptionScheduleCreateParams.phases[].automatic_tax.liability.type`, `SubscriptionScheduleCreateParams.phases[].invoice_settings.issuer.type`, `SubscriptionScheduleUpdateParams.default_settings.automatic_tax.liability.type`, `SubscriptionScheduleUpdateParams.default_settings.invoice_settings.issuer.type`, `SubscriptionScheduleUpdateParams.phases[].automatic_tax.liability.type`, `SubscriptionScheduleUpdateParams.phases[].invoice_settings.issuer.type`, `SubscriptionUpdateParams.automatic_tax.liability.type`, and `SubscriptionUpdateParams.invoice_settings.issuer.type`
  * Add support for new value `upi` on enum `Checkout.SessionCreateParams.excluded_payment_method_types`
  * Change type of `Checkout.SessionCreateParams.line_items[].price_data.product_data.tax_details.tax_code`, `Checkout.SessionUpdateParams.line_items[].price_data.product_data.tax_details.tax_code`, `InvoiceAddLinesParams.lines[].price_data.product_data.tax_details.tax_code`, `InvoiceLineItemUpdateParams.price_data.product_data.tax_details.tax_code`, `InvoiceUpdateLinesParams.lines[].price_data.product_data.tax_details.tax_code`, `PaymentLinkCreateParams.line_items[].price_data.product_data.tax_details.tax_code`, `PlanCreateParams.product[0].tax_details.tax_code`, `PriceCreateParams.product_data.tax_details.tax_code`, `ProductCreateParams.tax_details.tax_code`, and `ProductUpdateParams.tax_details.tax_code` from `string` to `emptyable(string)`
  * Add support for `crypto` on `Checkout.SessionCreateParams.payment_method_options`
  * Add support for new value `upi` on enum `Checkout.SessionCreateParams.payment_method_types`
  * Add support for `pending_invoice_item_interval` on `Checkout.SessionCreateParams.subscription_data` and `Checkout.SessionUpdateParams.subscription_data`
  * ⚠️ Add support for new values `elements`, `embedded_page`, `form`, and `hosted_page` on enums `Checkout.Session.ui_mode` and `Checkout.SessionCreateParams.ui_mode`
  * ⚠️ Remove support for values `custom`, `embedded`, and `hosted` from enums `Checkout.Session.ui_mode` and `Checkout.SessionCreateParams.ui_mode`
  * Change `Checkout.SessionCreateParams.line_items[].price_data.product_data.tax_details.tax_code`, `Checkout.SessionUpdateParams.line_items[].price_data.product_data.tax_details.tax_code`, `InvoiceAddLinesParams.lines[].price_data.product_data.tax_details.tax_code`, `InvoiceLineItemUpdateParams.price_data.product_data.tax_details.tax_code`, `InvoiceUpdateLinesParams.lines[].price_data.product_data.tax_details.tax_code`, `PaymentLinkCreateParams.line_items[].price_data.product_data.tax_details.tax_code`, `PlanCreateParams.product[0].tax_details.tax_code`, `PriceCreateParams.product_data.tax_details.tax_code`, `ProductCreateParams.tax_details.tax_code`, and `ProductUpdateParams.tax_details.tax_code` to be optional
  * Add support for `au_becs_debit`, `bacs_debit`, `boleto`, `link`, `sepa_debit`, and `us_bank_account` on `Checkout.Session.current_attempt.payment_method_details`
  * ⚠️ Add support for new value `marine_carbon_removal` on enum `Climate.Supplier.removal_pathway`
  * Add support for new value `upi` on enums `ConfirmationTokenCreateParams.testHelpers.payment_method_data.type`, `PaymentIntentConfirmParams.payment_method_data.type`, `PaymentIntentCreateParams.payment_method_data.type`, `PaymentIntentUpdateParams.payment_method_data.type`, `SetupIntentConfirmParams.payment_method_data.type`, `SetupIntentCreateParams.payment_method_data.type`, and `SetupIntentUpdateParams.payment_method_data.type`
  * ⚠️ Add support for new value `upi` on enums `ConfirmationToken.payment_method_preview.type` and `PaymentMethod.type`
  * Add support for `metadata` on `CreditNoteCreateParams.lines[]`, `CreditNoteLineItem`, `CreditNotePreviewLinesParams.lines[]`, and `CreditNotePreviewParams.lines[]`
  * Add support for new value `upi` on enums `CustomerListPaymentMethodsParams.type`, `PaymentMethodCreateParams.type`, and `PaymentMethodListParams.type`
  * Add support for `selected_fulfillment_option_overrides` on `DelegatedCheckout.RequestedSession.fulfillment_details`
  * Add support for `line_item_keys` on `DelegatedCheckout.RequestedSession.fulfillment_details.fulfillment_options[].digital.digital_options[]` and `DelegatedCheckout.RequestedSession.fulfillment_details.fulfillment_options[].shipping.shipping_options[]`
  * Add support for `quantity_decimal` on `InvoiceAddLinesParams.lines[]`, `InvoiceCreatePreviewParams.invoice_items[]`, `InvoiceItemCreateParams`, `InvoiceItemUpdateParams`, `InvoiceItem`, `InvoiceLineItemUpdateParams`, `InvoiceLineItem`, and `InvoiceUpdateLinesParams.lines[]`
  * Add support for `expires_after_seconds` on `Invoice.payment_settings.payment_method_options.pix`, `InvoiceCreateParams.payment_settings.payment_method_options.pix`, `InvoiceUpdateParams.payment_settings.payment_method_options.pix`, `QuotePreviewInvoice.payment_settings.payment_method_options.pix`, `Subscription.payment_settings.payment_method_options.pix`, `SubscriptionCreateParams.payment_settings.payment_method_options.pix`, and `SubscriptionUpdateParams.payment_settings.payment_method_options.pix`
  * ⚠️ Add support for `level` on `Issuing.AuthorizationCreateParams.testHelpers.risk_assessment.card_testing_risk` and `Issuing.AuthorizationCreateParams.testHelpers.risk_assessment.merchant_dispute_risk`
  * ⚠️ Remove support for `risk_level` on `Issuing.AuthorizationCreateParams.testHelpers.risk_assessment.card_testing_risk` and `Issuing.AuthorizationCreateParams.testHelpers.risk_assessment.merchant_dispute_risk`
  * ⚠️ Add support for new values `da`, `pl`, and `sv` on enums `Issuing.Cardholder.preferred_locales`, `Issuing.CardholderCreateParams.preferred_locales`, and `Issuing.CardholderUpdateParams.preferred_locales`
  * Add support for `lifecycle_controls` on `Issuing.CardCreateParams` and `Issuing.Card`
  * ⚠️ Change type of `Issuing.Token.network_data.visa.card_reference_id` from `string` to `string | null`
  * ⚠️ Change type of `PaymentAttemptRecord.payment_method_details.card.brand` and `PaymentRecord.payment_method_details.card.brand` from `enum` to `enum | null`
  * ⚠️ Change type of `PaymentAttemptRecord.payment_method_details.card.exp_month` and `PaymentRecord.payment_method_details.card.exp_month` from `longInteger` to `longInteger | null`
  * ⚠️ Change type of `PaymentAttemptRecord.payment_method_details.card.exp_year` and `PaymentRecord.payment_method_details.card.exp_year` from `longInteger` to `longInteger | null`
  * ⚠️ Change type of `PaymentAttemptRecord.payment_method_details.card.funding` and `PaymentRecord.payment_method_details.card.funding` from `enum('credit'|'debit'|'prepaid'|'unknown')` to `enum('credit'|'debit'|'prepaid'|'unknown') | null`
  * ⚠️ Change type of `PaymentAttemptRecord.payment_method_details.card.last4` and `PaymentRecord.payment_method_details.card.last4` from `string` to `string | null`
  * ⚠️ Change type of `PaymentAttemptRecord.payment_method_details.card.moto` and `PaymentRecord.payment_method_details.card.moto` from `boolean` to `boolean | null`
  * Add support for `cryptogram`, `electronic_commerce_indicator`, `exemption_indicator_applied`, and `exemption_indicator` on `PaymentAttemptRecord.payment_method_details.card.three_d_secure` and `PaymentRecord.payment_method_details.card.three_d_secure`
  * Add support for `surcharge` on `PaymentIntent.amount_details`, `PaymentIntentCaptureParams.amount_details`, `PaymentIntentConfirmParams.amount_details`, `PaymentIntentCreateParams.amount_details`, `PaymentIntentIncrementAuthorizationParams.amount_details`, and `PaymentIntentUpdateParams.amount_details`
  * ⚠️ Add support for new value `upi` on enums `PaymentIntent.excluded_payment_method_types`, `PaymentIntentConfirmParams.excluded_payment_method_types`, `PaymentIntentCreateParams.excluded_payment_method_types`, `PaymentIntentUpdateParams.excluded_payment_method_types`, `SetupIntent.excluded_payment_method_types`, `SetupIntentCreateParams.excluded_payment_method_types`, and `SetupIntentUpdateParams.excluded_payment_method_types`
  * Add support for `mandate_options` on `PaymentIntent.payment_method_options.stripe_balance`, `PaymentIntentConfirmParams.payment_method_options.stripe_balance`, `PaymentIntentCreateParams.payment_method_options.stripe_balance`, and `PaymentIntentUpdateParams.payment_method_options.stripe_balance`
  * Add support for `amount_details` and `payment_details` on `PaymentIntentDecrementAuthorizationParams`
  * Add support for `upi_handle_redirect_or_display_qr_code` on `PaymentIntent.next_action` and `SetupIntent.next_action`
  * Add support for `managed_payments` on `PaymentLinkCreateParams` and `PaymentLink`
  * ⚠️ Add support for new value `upi` on enums `PaymentLink.payment_method_types`, `PaymentLinkCreateParams.payment_method_types`, and `PaymentLinkUpdateParams.payment_method_types`
  * Add support for `recommended_action` and `signals` on `Radar.PaymentEvaluation`
  * ⚠️ Remove support for `insights` on `Radar.PaymentEvaluation`
  * ⚠️ Add support for new value `crypto_fingerprint` on enums `Radar.ValueList.item_type` and `Radar.ValueListCreateParams.item_type`
  * Add support for `stripe_balance` on `SetupIntent.payment_method_options`, `SetupIntentConfirmParams.payment_method_options`, `SetupIntentCreateParams.payment_method_options`, and `SetupIntentUpdateParams.payment_method_options`
  * ⚠️ Add support for new value `resolved` on enum `SharedPayment.GrantedToken.deactivated_reason`
  * Add support for `recurring_interval` on `SharedPayment.GrantedToken.usage_limits`
  * ⚠️ Change type of `SharedPayment.GrantedToken.usage_limits.expires_at` from `DateTime` to `DateTime | null`
  * Add support for `presentment_details` on `Subscription`
  * ⚠️ Add support for new value `canceled_by_retention_policy` on enum `Subscription.cancellation_details.reason`
  * Add support for new value `2026-03-25.dahlia` on enum `WebhookEndpointCreateParams.api_version`
  * ⚠️ Remove support for `invoice_resources` on `V2.Billing.Intent`
  * ⚠️ Remove support for `amount_due` and `customer_balance_applied` on `V2.Billing.Intent.amount_details`
  * Add support for `recurring_credit_grant` on `V2.Billing.IntentAction.modify.pricing_plan_subscription_details.overrides.partial_period_behaviors[]`, `V2.Billing.IntentAction.subscribe.pricing_plan_subscription_details.overrides.partial_period_behaviors[]`, `V2.Billing.IntentCreateParams.actions[].modify.pricing_plan_subscription_details.overrides.partial_period_behaviors[]`, and `V2.Billing.IntentCreateParams.actions[].subscribe.pricing_plan_subscription_details.overrides.partial_period_behaviors[]`
  * Add support for `consumer_privacy_disclosures` and `consumer_storer` on `V2.Core.Account.identity.attestations.terms_of_service`, `V2.Core.AccountCreateParams.identity.attestations.terms_of_service`, and `V2.Core.AccountUpdateParams.identity.attestations.terms_of_service`
  * ⚠️ Remove support for `include` on `V2.Billing.IntentCreateParams` and `V2.Billing.IntentReserveParams`
  * Add support for error code `service_period_coupon_with_metered_tiered_item_unsupported` on `Invoice.last_finalization_error`, `PaymentIntent.last_payment_error`, `QuotePreviewInvoice.last_finalization_error`, `SetupAttempt.setup_error`, `SetupIntent.last_setup_error`, and `StripeError`
* ⚠️ [#2607](https://github.com/stripe/stripe-node/pull/2607) Update generated code for private-preview <!-- .hark/changes/2026-03-25_stripe-openapi_update-generated-code2.change.md -->
  * Add support for new resource `V2.Core.AccountEvaluation`
  * ⚠️ Remove support for resources `V2.Billing.LicenseFeeSubscription` and `V2.Billing.PricingPlanSubscriptionComponents`
  * Add support for `create` method on resource `V2.Core.AccountEvaluation`
  * ⚠️ Remove support for `retrieve` method on resources `V2.Billing.LicenseFeeSubscription` and `V2.Billing.PricingPlanSubscriptionComponents`
  * Add support for `modify_rates` method on resource `V2.Billing.RateCard`
  * Add support for `remove_discounts` method on resource `V2.Billing.PricingPlanSubscription`
  * ⚠️ Add support for new value `eg_bank_account` on enum `V2.Account.configuration.recipient_data.default_outbound_destination.type`
  * Add support for `invoice_resources` on `V2.Billing.Intent`
  * Add support for `amount_due` and `customer_balance_applied` on `V2.Billing.Intent.amount_details`
  * Add support for `expires_at` on `V2.Billing.Intent.status_transitions`
  * Add support for `discount` on `V2.Billing.IntentAction.apply` and `V2.Billing.IntentCreateParams.actions[].apply`
  * Add support for `timestamp` on `V2.Billing.IntentAction.apply.effective_at` and `V2.Billing.IntentCreateParams.actions[].apply.effective_at`
  * ⚠️ Add support for new values `current_billing_period_start` and `timestamp` on enums `V2.Billing.IntentAction.apply.effective_at.type` and `V2.Billing.IntentCreateParams.actions[].apply.effective_at.type`
  * ⚠️ Add support for new value `discount` on enums `V2.Billing.IntentAction.apply.type` and `V2.Billing.IntentCreateParams.actions[].apply.type`
  * ⚠️ Change type of `V2.Billing.IntentAction.deactivate.pricing_plan_subscription_details.overrides.partial_period_behaviors[].type`, `V2.Billing.IntentAction.modify.pricing_plan_subscription_details.overrides.partial_period_behaviors[].type`, `V2.Billing.IntentAction.subscribe.pricing_plan_subscription_details.overrides.partial_period_behaviors[].type`, `V2.Billing.IntentCreateParams.actions[].deactivate.pricing_plan_subscription_details.overrides.partial_period_behaviors[].type`, `V2.Billing.IntentCreateParams.actions[].modify.pricing_plan_subscription_details.overrides.partial_period_behaviors[].type`, and `V2.Billing.IntentCreateParams.actions[].subscribe.pricing_plan_subscription_details.overrides.partial_period_behaviors[].type` from `literal('license_fee')` to `enum('license_fee'|'recurring_credit_grant')`
  * Add support for `service_cycle` on `V2.Billing.LicenseFee` and `V2.Billing.RateCard`
  * ⚠️ Remove support for `latest_version` on `V2.Billing.LicenseFee`, `V2.Billing.PricingPlan`, and `V2.Billing.RateCard`
  * ⚠️ Remove support for `service_interval_count` and `service_interval` on `V2.Billing.LicenseFee` and `V2.Billing.RateCard`
  * ⚠️ Change type of `V2.Billing.LicenseFee.transform_quantity.divide_by`, `V2.Billing.LicenseFeeCreateParams.transform_quantity.divide_by`, `V2.Billing.LicenseFeeUpdateParams.transform_quantity.divide_by`, `V2.Billing.LicenseFeeVersion.transform_quantity.divide_by`, `V2.Billing.RateCardRate.transform_quantity.divide_by`, and `V2.Billing.RateCardRateCreateParams.transform_quantity.divide_by` from `longInteger` to `int64_string`
  * Add support for `discount_details` and `pricing_plan_component_details` on `V2.Billing.PricingPlanSubscription`
  * ⚠️ Add support for new value `crypto_wallets` on enums `V2.Core.Account.future_requirements.entries[].impact.restricts_capabilities[].capability` and `V2.Core.Account.requirements.entries[].impact.restricts_capabilities[].capability`
  * ⚠️ Remove support for value `crypto` from enums `V2.Core.Account.future_requirements.entries[].impact.restricts_capabilities[].capability` and `V2.Core.Account.requirements.entries[].impact.restricts_capabilities[].capability`
  * Add support for `balance_by_funds_type` on `V2.MoneyManagement.FinancialAccount.payments`
  * ⚠️ Add support for new value `next_day_payout_fee` on enum `V2.MoneyManagement.OutboundPaymentQuote.estimated_fees[].type`
  * Add support for `treasury_transaction_entry` on `V2.MoneyManagement.TransactionEntry`
  * Add support for `treasury_credit_reversal`, `treasury_debit_reversal`, `treasury_inbound_transfer`, `treasury_issuing_authorization`, `treasury_outbound_payment`, `treasury_outbound_transfer`, `treasury_received_credit`, and `treasury_received_debit` on `V2.MoneyManagement.Transaction.flow` and `V2.MoneyManagement.TransactionEntry.transaction_details.flow`
  * ⚠️ Add support for new values `treasury_credit_reversal`, `treasury_debit_reversal`, `treasury_inbound_transfer`, `treasury_issuing_authorization`, `treasury_other`, `treasury_outbound_payment`, `treasury_outbound_transfer`, `treasury_received_credit`, and `treasury_received_debit` on enums `V2.MoneyManagement.Transaction.flow.type` and `V2.MoneyManagement.TransactionEntry.transaction_details.flow.type`
  * Add support for `treasury_transaction` on `V2.MoneyManagement.Transaction`
  * ⚠️ Add support for new value `no_valid_payment_method` on enum `V2.Payments.OffSessionPayment.failure_reason`
  * Add support for `metadata` on `V2.Payments.SettlementAllocationIntentSplit`
  * ⚠️ Change type of `V2.Reporting.ReportRun.result.file.size` from `longInteger` to `int64_string`
  * Add support for `statement_descriptor` on `V2.MoneyManagement.OutboundPaymentCreateParams` and `V2.MoneyManagement.OutboundTransferCreateParams`
  * Add support for `include` on `V2.Billing.IntentCreateParams`, `V2.Billing.IntentReserveParams`, `V2.Billing.PricingPlanSubscriptionListParams`, `V2.Billing.PricingPlanSubscriptionRetrieveParams`, `V2.MoneyManagement.FinancialAccountListParams`, and `V2.MoneyManagement.FinancialAccountRetrieveParams`
  * Add support for event notifications `V1AccountSignalsIncludingDelinquencyCreatedEvent`, `V2CoreAccountSignalsFraudulentWebsiteReadyEvent`, and `V2SignalsAccountSignalFraudulentMerchantReadyEvent`

## <a id="20-5-0-alpha-4"></a>20.5.0-alpha.4 - 2026-03-18
* ⚠️ [#2599](https://github.com/stripe/stripe-node/pull/2599) Update generated code for private-preview <!-- .hark/changes/2026-03-16_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resources `Orchestration.PaymentAttempt` and `Radar.CustomerEvaluation`
  * Add support for `retrieve` method on resource `Orchestration.PaymentAttempt`
  * Add support for `create` and `update` methods on resource `Radar.CustomerEvaluation`
  * Add support for `approve` method on resource `Checkout.Session`
  * Add support for `report_authenticated`, `report_canceled`, `report_failed`, `report_guaranteed`, `report_informational`, and `report_refund` methods on resource `PaymentAttemptRecord`
  * Add support for `create_us_paper_check_on_application` on `AccountSessionCreateParams.components.check_scanning.features`
  * ⚠️ Change `AccountSignals.delinquency` to be optional
  * Add support for `approval_method` on `Checkout.SessionCreateParams` and `Checkout.Session`
  * Add support for `current_attempt` on `Checkout.Session`
  * Add support for `selected_fulfillment_option_overrides` on `DelegatedCheckout.RequestedSessionUpdateParams.fulfillment_details`
  * Add support for `pricing_plan_subscription_details` on `InvoiceItem.parent` and `InvoiceLineItem.parent`
  * ⚠️ Remove support for `license_fee_subscription_details` on `InvoiceItem.parent` and `InvoiceLineItem.parent`
  * ⚠️ Remove support for `pricing_plan_subscription` and `pricing_plan_version` on `InvoiceItem.parent.rate_card_subscription_details` and `InvoiceLineItem.parent.rate_card_subscription_details`
  * Add support for new value `pricing_plan_subscription_details` on enum `InvoiceItem.parent.type`
  * ⚠️ Remove support for value `license_fee_subscription_details` from enum `InvoiceItem.parent.type`
  * Add support for new value `discounts` on enum `InvoiceItem.frozen_fields`
  * Add support for new value `pricing_plan_subscription_details` on enum `InvoiceLineItem.parent.type`
  * ⚠️ Remove support for value `license_fee_subscription_details` from enum `InvoiceLineItem.parent.type`
  * Add support for `token_details` on `Issuing.Authorization`
  * Add support for `failure_code` on `PaymentRecordReportPaymentAttemptFailedParams`, `PaymentRecordReportPaymentAttemptParams.failed`, and `PaymentRecordReportPaymentParams.failed`
  * Change `PaymentRecordReportPaymentAttemptCanceledParams.canceled_at` to be optional
  * Change `PaymentRecordReportPaymentAttemptFailedParams.failed_at` to be optional
  * Change `PaymentRecordReportPaymentAttemptGuaranteedParams.guaranteed_at` to be optional
  * Change `PaymentRecordReportRefundParams.refunded` to be optional
  * ⚠️ Remove support for value `now` from enums `QuoteCreateParams.subscription_data.billing_schedules[].bill_from.type`, `QuoteCreateParams.subscription_data_overrides[].billing_schedules[].bill_from.type`, `QuoteUpdateParams.subscription_data.billing_schedules[].bill_from.type`, and `QuoteUpdateParams.subscription_data_overrides[].billing_schedules[].bill_from.type`
  * ⚠️ Change `Radar.IssuingAuthorizationEvaluationCreateParams.card_details.bin_country` to be required
  * Add support for `recurring_interval` on `SharedPayment.GrantedTokenCreateParams.testHelpers.usage_limits`
  * Change `SharedPayment.GrantedTokenCreateParams.testHelpers.usage_limits.expires_at` to be optional
  * Add support for `home_rule_tax` on `Tax.Registration.country_options.us` and `Tax.RegistrationCreateParams.country_options.us`
  * Add support for new value `home_rule_tax` on enums `Tax.Registration.country_options.us.type` and `Tax.RegistrationCreateParams.country_options.us.type`
* [#2605](https://github.com/stripe/stripe-node/pull/2605) Update generated code for private-preview <!-- .hark/changes/2026-03-17_stripe-openapi_update-generated-code.change.md -->
  * Add support for `simulate_crypto_deposit` test helper method on resource `PaymentIntent`
  * Add support for `deposit_options` and `mode` on `PaymentIntent.payment_method_options.crypto`, `PaymentIntentConfirmParams.payment_method_options.crypto`, `PaymentIntentCreateParams.payment_method_options.crypto`, and `PaymentIntentUpdateParams.payment_method_options.crypto`
  * Add support for `crypto_display_details` on `PaymentIntent.next_action`

## <a id="20-5-0-alpha-3"></a>20.5.0-alpha.3 - 2026-03-11
* ⚠️ [#2594](https://github.com/stripe/stripe-node/pull/2594) Update generated code for private-preview <!-- .hark/changes/2026-03-11_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resource `Radar.IssuingAuthorizationEvaluation`
  * Add support for `create` method on resource `Radar.IssuingAuthorizationEvaluation`
  * Add support for new value `fee_credits` on enum `BalanceTransaction.balance_type`
  * ⚠️ Rename `affiliate_attributions` to `affiliate_attribution` on `DelegatedCheckout.RequestedSessionConfirmParams` and `DelegatedCheckout.RequestedSessionCreateParams`
  * Add support for `amount_to_counter` on `Dispute`
  * Add support for `frozen_fields` on `InvoiceItem`
  * Add support for new value `next_billing_period_start` on enums `V2.Billing.IntentAction.apply.effective_at.type` and `V2.Billing.IntentCreateParams.actions[].apply.effective_at.type`
  * Add support for `consumer` on `V2.Core.Account.configuration.card_creator.capabilities`, `V2.Core.Account.identity.attestations.terms_of_service.card_creator`, `V2.Core.AccountCreateParams.configuration.card_creator.capabilities`, `V2.Core.AccountCreateParams.identity.attestations.terms_of_service.card_creator`, `V2.Core.AccountUpdateParams.configuration.card_creator.capabilities`, and `V2.Core.AccountUpdateParams.identity.attestations.terms_of_service.card_creator`
  * Add support for `fifth_third` on `V2.Core.Account.configuration.card_creator.capabilities.commercial`, `V2.Core.Account.identity.attestations.terms_of_service.card_creator.commercial`, `V2.Core.AccountCreateParams.configuration.card_creator.capabilities.commercial`, `V2.Core.AccountCreateParams.identity.attestations.terms_of_service.card_creator.commercial`, `V2.Core.AccountUpdateParams.configuration.card_creator.capabilities.commercial`, and `V2.Core.AccountUpdateParams.identity.attestations.terms_of_service.card_creator.commercial`
  * Add support for `prepaid_card` on `V2.Core.Account.configuration.card_creator.capabilities.commercial.cross_river_bank`, `V2.Core.Account.identity.attestations.terms_of_service.card_creator.commercial.cross_river_bank`, `V2.Core.AccountCreateParams.configuration.card_creator.capabilities.commercial.cross_river_bank`, `V2.Core.AccountCreateParams.identity.attestations.terms_of_service.card_creator.commercial.cross_river_bank`, `V2.Core.AccountUpdateParams.configuration.card_creator.capabilities.commercial.cross_river_bank`, and `V2.Core.AccountUpdateParams.identity.attestations.terms_of_service.card_creator.commercial.cross_river_bank`
  * Add support for new values `commercial.cross_river_bank.prepaid_card`, `commercial.fifth_third.charge_card`, `consumer.celtic.revolving_credit_card`, `consumer.cross_river_bank.prepaid_card`, and `consumer.lead.prepaid_card` on enums `V2.Core.Account.future_requirements.entries[].impact.restricts_capabilities[].capability` and `V2.Core.Account.requirements.entries[].impact.restricts_capabilities[].capability`
  * Add support for `payment_method_data` on `V2.Payments.OffSessionPaymentCreateParams`
  * Change `V2.Payments.OffSessionPaymentCreateParams.payment_method` to be optional
  * Add support for new values `commercial.cross_river_bank.prepaid_card`, `commercial.fifth_third.charge_card`, `consumer.celtic.revolving_credit_card`, `consumer.cross_river_bank.prepaid_card`, and `consumer.lead.prepaid_card` on enum `EventsV2CoreAccountIncludingConfigurationCardCreatorCapabilityStatusUpdatedEvent.updated_capability`

## <a id="20-5-0-alpha-2"></a>20.5.0-alpha.2 - 2026-03-04
This release changes the pinned API version to `2026-03-04.preview`.

* ⚠️ [#2586](https://github.com/stripe/stripe-node/pull/2586) Update generated code for private-preview <!-- .hark/changes/2026-03-04_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resources `Billing.AlertRecovered` and `Profile`
  * Add support for `reauthorize` method on resource `PaymentIntent`
  * Add support for `smart_disputes` on `Account.settings`, `AccountCreateParams.settings`, `AccountUpdateParams.settings`, `V2.Core.Account.configuration.merchant`, `V2.Core.AccountCreateParams.configuration.merchant`, and `V2.Core.AccountUpdateParams.configuration.merchant`
  * Add support for `email_customers_on_successful_payment` on `Account.settings.payments`, `AccountCreateParams.settings.payments`, and `AccountUpdateParams.settings.payments`
  * Add support for `settings` on `QuoteLine.actions[].add_discount`, `QuoteLine.actions[].add_item.discounts[]`, `QuoteLine.actions[].set_discounts[]`, `QuoteLine.actions[].set_items[].discounts[]`, `QuotePreviewSubscriptionSchedule.phases[].discounts[]`, `QuotePreviewSubscriptionSchedule.phases[].items[].discounts[]`, `SubscriptionSchedule.phases[].discounts[]`, and `SubscriptionSchedule.phases[].items[].discounts[]`
  * Add support for `balance_update_details` on `Billing.CreditBalanceSummary.balances[]`
  * Add support for `reauthorization` and `reauthorize_before` on `Charge.payment_method_details.card_present`, `Charge.payment_method_details.card`, `ConfirmationToken.payment_method_preview.card.generated_from.payment_method_details.card_present`, `PaymentAttemptRecord.payment_method_details.card_present`, `PaymentMethod.card.generated_from.payment_method_details.card_present`, and `PaymentRecord.payment_method_details.card_present`
  * Add support for `location` and `reader` on `Charge.payment_method_details.card_present`, `Charge.payment_method_details.interac_present`, `ConfirmationToken.payment_method_preview.card.generated_from.payment_method_details.card_present`, `PaymentAttemptRecord.payment_method_details.card_present`, `PaymentAttemptRecord.payment_method_details.interac_present`, `PaymentMethod.card.generated_from.payment_method_details.card_present`, `PaymentRecord.payment_method_details.card_present`, and `PaymentRecord.payment_method_details.interac_present`
  * Add support for `managed_payments` on `Checkout.SessionCreateParams`, `Checkout.Session`, `PaymentIntent`, `SetupIntent`, and `Subscription`
  * Add support for new value `lk_vat` on enums `Checkout.Session.collected_information.tax_ids[].type`, `Checkout.Session.customer_details.tax_ids[].type`, `Invoice.customer_tax_ids[].type`, `Order.tax_details.tax_ids[].type`, `QuotePreviewInvoice.customer_tax_ids[].type`, `Tax.Calculation.customer_details.tax_ids[].type`, `Tax.Transaction.customer_details.tax_ids[].type`, and `TaxId.type`
  * Add support for new value `lk_vat` on enums `CustomerCreateParams.tax_id_data[].type`, `CustomerCreateTaxIdParams.type`, `InvoiceCreatePreviewParams.customer_details.tax_ids[].type`, `OrderCreateParams.tax_details.tax_ids[].type`, `OrderUpdateParams.tax_details.tax_ids[].type`, `Tax.CalculationCreateParams.customer_details.tax_ids[].type`, and `TaxIdCreateParams.type`
  * Add support for `digital` on `DelegatedCheckout.RequestedSession.fulfillment_details.fulfillment_options[]`, `DelegatedCheckout.RequestedSession.fulfillment_details.selected_fulfillment_option`, and `DelegatedCheckout.RequestedSessionUpdateParams.fulfillment_details.selected_fulfillment_option`
  * Change `DelegatedCheckout.RequestedSessionUpdateParams.fulfillment_details.selected_fulfillment_option.shipping` to be optional
  * Add support for `affiliate_attributions` on `DelegatedCheckout.RequestedSessionConfirmParams`, `DelegatedCheckout.RequestedSessionCreateParams`, and `DelegatedCheckout.RequestedSession`
  * Add support for `fulfillment_type` on `DelegatedCheckout.RequestedSession.line_item_details[]`
  * Add support for `marketplace_seller_details`, `network_profile`, `privacy_notice_url`, `return_policy_url`, `store_policy_url`, and `terms_of_service_url` on `DelegatedCheckout.RequestedSession.seller_details`
  * Add support for `amount_to_counter` on `DisputeUpdateParams`
  * Add support for new values `reserve.hold.created`, `reserve.hold.updated`, `reserve.plan.created`, `reserve.plan.disabled`, `reserve.plan.expired`, `reserve.plan.updated`, and `reserve.release.created` on enum `Event.type`
  * Add support for new values `terminal_wifi_certificate` and `terminal_wifi_private_key` on enums `File.purpose` and `FileListParams.purpose`
  * Add support for new values `terminal_wifi_certificate` and `terminal_wifi_private_key` on enum `FileCreateParams.purpose`
  * Add support for new value `pay_by_bank` on enums `Invoice.payment_settings.payment_method_types`, `InvoiceCreateParams.payment_settings.payment_method_types`, `InvoiceUpdateParams.payment_settings.payment_method_types`, `QuotePreviewInvoice.payment_settings.payment_method_types`, `Subscription.payment_settings.payment_method_types`, `SubscriptionCreateParams.payment_settings.payment_method_types`, and `SubscriptionUpdateParams.payment_settings.payment_method_types`
  * Add support for `display_name` and `service_user_number` on `Mandate.payment_method_details.bacs_debit`
  * ⚠️ Change type of `PaymentAttemptRecord.payment_method_details.boleto.tax_id` and `PaymentRecord.payment_method_details.boleto.tax_id` from `string` to `string | null`
  * Change type of `PaymentAttemptRecord.payment_method_details.us_bank_account.expected_debit_date` and `PaymentRecord.payment_method_details.us_bank_account.expected_debit_date` from `string | null` to `string`
  * Add support for `request_reauthorization` on `PaymentIntent.payment_method_options.card_present`, `PaymentIntent.payment_method_options.card`, `PaymentIntentConfirmParams.payment_method_options.card_present`, `PaymentIntentConfirmParams.payment_method_options.card`, `PaymentIntentCreateParams.payment_method_options.card_present`, `PaymentIntentCreateParams.payment_method_options.card`, `PaymentIntentUpdateParams.payment_method_options.card_present`, and `PaymentIntentUpdateParams.payment_method_options.card`
  * Add support for `transaction_purpose` on `PaymentIntent.payment_method_options.us_bank_account`, `PaymentIntentConfirmParams.payment_method_options.us_bank_account`, `PaymentIntentCreateParams.payment_method_options.us_bank_account`, and `PaymentIntentUpdateParams.payment_method_options.us_bank_account`
  * Add support for new value `requires_reauthorization` on enum `PaymentIntent.status`
  * Add support for `optional_items` on `PaymentLinkUpdateParams`
  * Add support for new value `billing_schedules_invalid` on enum `Quote.status_details.stale.last_reason.type`
  * ⚠️ Remove support for `card_issuer_decline` on `Radar.PaymentEvaluation.insights`
  * Add support for `payment_behavior` on `SubscriptionItemDeleteParams`
  * Add support for `billing_cycle_anchor` on `Subscription.trial_settings.end_behavior`
  * Add support for `lk` on `Tax.Registration.country_options` and `Tax.RegistrationCreateParams.country_options`
  * Add support for `cellular` and `stripe_s710` on `Terminal.ConfigurationCreateParams`, `Terminal.ConfigurationUpdateParams`, and `Terminal.Configuration`
  * Add support for new values `simulated_stripe_s710` and `stripe_s710` on enums `Terminal.Reader.device_type` and `Terminal.ReaderListParams.device_type`
  * Add support for new values `reserve.hold.created`, `reserve.hold.updated`, `reserve.plan.created`, `reserve.plan.disabled`, `reserve.plan.expired`, `reserve.plan.updated`, and `reserve.release.created` on enums `WebhookEndpointCreateParams.enabled_events` and `WebhookEndpointUpdateParams.enabled_events`
  * Add support for new value `2026-02-25.clover` on enum `WebhookEndpointCreateParams.api_version`
  * Add support for new values `ar_bank_account`, `bt_bank_account`, `co_bank_account`, `cr_bank_account`, `do_bank_account`, `gt_bank_account`, `md_bank_account`, `mk_bank_account`, `mo_bank_account`, `mz_bank_account`, `pe_bank_account`, `pk_bank_account`, `tw_bank_account`, and `uz_bank_account` on enums `V2.Account.configuration.recipient_data.default_outbound_destination.type` and `V2.Core.Account.configuration.recipient.default_outbound_destination.type`
  * Add support for `recipient_onboarding` and `recipient_update` on `V2.Core.AccountLink.use_case` and `V2.Core.AccountLinkCreateParams.use_case`
  * Add support for new values `recipient_onboarding` and `recipient_update` on enums `V2.Core.AccountLink.use_case.type` and `V2.Core.AccountLinkCreateParams.use_case.type`
  * Add support for `consumer` on `V2.Core.Account.configuration.storer.capabilities`, `V2.Core.AccountCreateParams.configuration.storer.capabilities`, and `V2.Core.AccountUpdateParams.configuration.storer.capabilities`
  * Add support for new value `consumer.holds_currencies.usd` on enums `V2.Core.Account.future_requirements.entries[].impact.restricts_capabilities[].capability` and `V2.Core.Account.requirements.entries[].impact.restricts_capabilities[].capability`
  * Add support for `funds_usage_type` on `V2.MoneyManagement.FinancialAccount.storage` and `V2.MoneyManagement.FinancialAccountCreateParams.storage`
  * Add support for `purpose` on `V2.MoneyManagement.OutboundPaymentCreateParams` and `V2.MoneyManagement.OutboundPayment`
  * Add support for `branch_number` and `swift_code` on `V2.MoneyManagement.PayoutMethod.bank_account`
  * Add support for new values `dispute`, `inbound_payment_failure`, `inbound_payment`, `india_mdr_processing_fee`, `payment_method_passthrough_fee`, `refund`, and `tax_withholding` on enums `V2.MoneyManagement.Transaction.category` and `V2.MoneyManagement.TransactionEntry.transaction_details.category`
  * ⚠️ Remove support for values `charge_failure` and `charge` from enums `V2.MoneyManagement.Transaction.category` and `V2.MoneyManagement.TransactionEntry.transaction_details.category`
  * ⚠️ Change `V2.MoneyManagement.Transaction.flow` and `V2.MoneyManagement.TransactionEntry.transaction_details.flow` to be optional
  * Add support for new value `consumer.holds_currencies.usd` on enum `EventsV2CoreAccountIncludingConfigurationStorerCapabilityStatusUpdatedEvent.updated_capability`
  * Add support for snapshot event `BillingAlertRecoveredEvent` with resource `Billing.AlertRecovered`
  * Add support for snapshot events `ReserveHoldCreatedEvent` and `ReserveHoldUpdatedEvent` with resource `Reserve.Hold`
  * Add support for snapshot events `ReservePlanCreatedEvent`, `ReservePlanDisabledEvent`, `ReservePlanExpiredEvent`, and `ReservePlanUpdatedEvent` with resource `Reserve.Plan`
  * Add support for snapshot event `ReserveReleaseCreatedEvent` with resource `Reserve.Release`
  * Add support for event notification `V2BillingRateCardCustomPricingUnitOverageRateCreatedEvent` with related object `V2.Billing.RateCardCustomPricingUnitOverageRate`
  * Add support for event notifications `V2IamStripeAccessGrantApprovedEvent`, `V2IamStripeAccessGrantCanceledEvent`, `V2IamStripeAccessGrantDeniedEvent`, `V2IamStripeAccessGrantRemovedEvent`, `V2IamStripeAccessGrantRequestedEvent`, and `V2IamStripeAccessGrantUpdatedEvent`
  * Add support for error codes `storer_capability_missing` and `storer_capability_not_active` on `Invoice.last_finalization_error`, `PaymentIntent.last_payment_error`, `QuotePreviewInvoice.last_finalization_error`, `SetupAttempt.setup_error`, `SetupIntent.last_setup_error`, and `StripeError`

## <a id="20-5-0-alpha-1"></a>20.5.0-alpha.1 - 2026-02-25
This release uses the API version `2026-01-28.preview`.

* [#2578](https://github.com/stripe/stripe-node/pull/2578) Update generated code for private-preview <!-- .hark/changes/2026-02-23_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resource `AccountSignals`
  * Add support for `retrieve` method on resource `AccountSignals`
  * Add support for `aggregation_period`, `group_by`, and `triggered_at` on `Billing.AlertTriggered`
  * Add support for `external_account_collection` on `AccountLinkCreateParams.collection_options`
  * Add support for `funding_source` on `ApplicationFee`
  * Change `DelegatedCheckout.RequestedSessionConfirmParams.payment_method_data.billing_details.address.line1`, `DelegatedCheckout.RequestedSessionCreateParams.fulfillment_details.address.line1`, `DelegatedCheckout.RequestedSessionCreateParams.payment_method_data.billing_details.address.line1`, `DelegatedCheckout.RequestedSessionUpdateParams.fulfillment_details.address.line1`, and `DelegatedCheckout.RequestedSessionUpdateParams.payment_method_data.billing_details.address.line1` to be optional
  * Add support for `hosted` and `ui_mode` on `FinancialConnections.SessionCreateParams` and `FinancialConnections.Session`
  * Add support for `url` on `FinancialConnections.Session`
  * Add support for `billing_cycle_anchor` on `SubscriptionCreateParams.trial_settings.end_behavior` and `SubscriptionUpdateParams.trial_settings.end_behavior`

## <a id="20-4-0-alpha-4"></a>20.4.0-alpha.4 - 2026-02-19
* ⚠️ [#2574](https://github.com/stripe/stripe-node/pull/2574) Update generated code for private-preview <!-- .hark/changes/2026-02-18_stripe-openapi_update-generated-code.change.md -->
  * ⚠️ Add support for new value `spend_threshold` on enums `Billing.Alert.alert_type`, `Billing.AlertCreateParams.alert_type`, and `Billing.AlertListParams.alert_type`
  * Add support for `spend_threshold` on `Billing.AlertCreateParams` and `Billing.Alert`
  * Add support for `invoice_item`, `proration_details`, `proration`, and `subscription` on `InvoiceLineItem.parent.schedule_details`
  * Add support for `custom` on `PaymentMethodUpdateParams`
  * Add support for `payment_method_reference` and `usage` on `PaymentMethod.custom`
  * Add support for `outstanding_usage_through` and `unused_time_from` on `SubscriptionPauseParams.bill_for`
  * ⚠️ Remove support for `outstanding_usage` and `unused_time` on `SubscriptionPauseParams.bill_for`
  * ⚠️ Remove support for `payment_behavior` on `SubscriptionResumeParams`

## <a id="20-4-0-alpha-3"></a>20.4.0-alpha.3 - 2026-02-11
* [#2572](https://github.com/stripe/stripe-node/pull/2572) Update generated code for private-preview <!-- .hark/changes/2026-02-11_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resources `V2.Billing.CadenceSpendModifier`, `V2.Billing.OneTimeItem`, and `V2.Billing.RateCardCustomPricingUnitOverageRate`
  * Add support for `create`, `del`, `list`, and `retrieve` methods on resource `V2.Billing.RateCardCustomPricingUnitOverageRate`
  * Add support for `create`, `list`, `retrieve`, and `update` methods on resource `V2.Billing.OneTimeItem`
  * Add support for `retrieve` method on resource `V2.Billing.CadenceSpendModifier`
  * Change `EventsV2CoreHealthFraudRateIncreasedEvent.impact.realized_fraud_amount.value`, `EventsV2CoreHealthIssuingAuthorizationRequestErrorsFiringEvent.impact.approved_amount.value`, `EventsV2CoreHealthIssuingAuthorizationRequestErrorsFiringEvent.impact.declined_amount.value`, `EventsV2CoreHealthIssuingAuthorizationRequestErrorsResolvedEvent.impact.approved_amount.value`, `EventsV2CoreHealthIssuingAuthorizationRequestErrorsResolvedEvent.impact.declined_amount.value`, `EventsV2CoreHealthIssuingAuthorizationRequestTimeoutFiringEvent.impact.approved_amount.value`, `EventsV2CoreHealthIssuingAuthorizationRequestTimeoutFiringEvent.impact.declined_amount.value`, `EventsV2CoreHealthIssuingAuthorizationRequestTimeoutResolvedEvent.impact.approved_amount.value`, `EventsV2CoreHealthIssuingAuthorizationRequestTimeoutResolvedEvent.impact.declined_amount.value`, `V2.Billing.ServiceAction.credit_grant.amount.monetary.value`, `V2.Billing.ServiceAction.credit_grant_per_tenant.amount.monetary.value`, `V2.Billing.ServiceActionCreateParams.credit_grant.amount.monetary.value`, `V2.Billing.ServiceActionCreateParams.credit_grant_per_tenant.amount.monetary.value`, `V2.Core.Account.identity.business_details.annual_revenue.amount.value`, `V2.Core.Account.identity.business_details.monthly_estimated_revenue.amount.value`, `V2.Core.AccountCreateParams.identity.business_details.annual_revenue.amount.value`, `V2.Core.AccountCreateParams.identity.business_details.monthly_estimated_revenue.amount.value`, `V2.Core.AccountTokenCreateParams.identity.business_details.annual_revenue.amount.value`, `V2.Core.AccountTokenCreateParams.identity.business_details.monthly_estimated_revenue.amount.value`, `V2.Core.AccountUpdateParams.identity.business_details.annual_revenue.amount.value`, `V2.Core.AccountUpdateParams.identity.business_details.monthly_estimated_revenue.amount.value`, `V2.FinancialAddressCreditSimulationCreditParams.amount.value`, `V2.FinancialAddressGeneratedMicrodeposits.amounts[].value`, `V2.MoneyManagement.Adjustment.amount.value`, `V2.MoneyManagement.CurrencyConversion.from.amount.value`, `V2.MoneyManagement.CurrencyConversion.to.amount.value`, `V2.MoneyManagement.CurrencyConversionCreateParams.from.amount.value`, `V2.MoneyManagement.CurrencyConversionCreateParams.to.amount.value`, `V2.MoneyManagement.FinancialAccount.balance.available.value.value`, `V2.MoneyManagement.FinancialAccount.balance.inbound_pending.value.value`, `V2.MoneyManagement.FinancialAccount.balance.outbound_pending.value.value`, `V2.MoneyManagement.FinancialAccount.payments.starting_balance.available.value.value`, `V2.MoneyManagement.InboundTransfer.amount.value`, `V2.MoneyManagement.InboundTransfer.from.debited.value`, `V2.MoneyManagement.InboundTransfer.to.credited.value`, `V2.MoneyManagement.InboundTransferCreateParams.amount.value`, `V2.MoneyManagement.OutboundPayment.amount.value`, `V2.MoneyManagement.OutboundPayment.from.debited.value`, `V2.MoneyManagement.OutboundPayment.to.credited.value`, `V2.MoneyManagement.OutboundPaymentCreateParams.amount.value`, `V2.MoneyManagement.OutboundPaymentQuote.amount.value`, `V2.MoneyManagement.OutboundPaymentQuote.estimated_fees[].amount.value`, `V2.MoneyManagement.OutboundPaymentQuote.from.debited.value`, `V2.MoneyManagement.OutboundPaymentQuote.to.credited.value`, `V2.MoneyManagement.OutboundPaymentQuoteCreateParams.amount.value`, `V2.MoneyManagement.OutboundTransfer.amount.value`, `V2.MoneyManagement.OutboundTransfer.from.debited.value`, `V2.MoneyManagement.OutboundTransfer.to.credited.value`, `V2.MoneyManagement.OutboundTransferCreateParams.amount.value`, `V2.MoneyManagement.ReceivedCredit.amount.value`, `V2.MoneyManagement.ReceivedCredit.external_amount.value`, `V2.MoneyManagement.ReceivedDebit.amount.value`, `V2.MoneyManagement.ReceivedDebit.card_spend.authorization.amount.value`, `V2.MoneyManagement.ReceivedDebit.card_spend.card_transactions[].amount.value`, `V2.MoneyManagement.ReceivedDebit.external_amount.value`, `V2.MoneyManagement.Transaction.amount.value`, `V2.MoneyManagement.Transaction.balance_impact.available.value`, `V2.MoneyManagement.Transaction.balance_impact.inbound_pending.value`, `V2.MoneyManagement.Transaction.balance_impact.outbound_pending.value`, `V2.MoneyManagement.TransactionEntry.balance_impact.available.value`, `V2.MoneyManagement.TransactionEntry.balance_impact.inbound_pending.value`, `V2.MoneyManagement.TransactionEntry.balance_impact.outbound_pending.value`, `V2.Payments.OffSessionPayment.amount_capturable.value`, `V2.Payments.OffSessionPayment.amount_requested.value`, `V2.Payments.OffSessionPaymentCreateParams.amount.value`, `V2.Payments.SettlementAllocationIntent.amount.value`, `V2.Payments.SettlementAllocationIntentCreateParams.amount.value`, `V2.Payments.SettlementAllocationIntentSplit.amount.value`, `V2.Payments.SettlementAllocationIntentSplitCreateParams.amount.value`, and `V2.Payments.SettlementAllocationIntentUpdateParams.amount.value` to be required
  * Change `EventsV2CoreHealthFraudRateIncreasedEvent.impact.realized_fraud_amount.currency`, `EventsV2CoreHealthIssuingAuthorizationRequestErrorsFiringEvent.impact.approved_amount.currency`, `EventsV2CoreHealthIssuingAuthorizationRequestErrorsFiringEvent.impact.declined_amount.currency`, `EventsV2CoreHealthIssuingAuthorizationRequestErrorsResolvedEvent.impact.approved_amount.currency`, `EventsV2CoreHealthIssuingAuthorizationRequestErrorsResolvedEvent.impact.declined_amount.currency`, `EventsV2CoreHealthIssuingAuthorizationRequestTimeoutFiringEvent.impact.approved_amount.currency`, `EventsV2CoreHealthIssuingAuthorizationRequestTimeoutFiringEvent.impact.declined_amount.currency`, `EventsV2CoreHealthIssuingAuthorizationRequestTimeoutResolvedEvent.impact.approved_amount.currency`, `EventsV2CoreHealthIssuingAuthorizationRequestTimeoutResolvedEvent.impact.declined_amount.currency`, `V2.Billing.ServiceAction.credit_grant.amount.monetary.currency`, `V2.Billing.ServiceAction.credit_grant_per_tenant.amount.monetary.currency`, `V2.Billing.ServiceActionCreateParams.credit_grant.amount.monetary.currency`, `V2.Billing.ServiceActionCreateParams.credit_grant_per_tenant.amount.monetary.currency`, `V2.Core.Account.identity.business_details.annual_revenue.amount.currency`, `V2.Core.Account.identity.business_details.monthly_estimated_revenue.amount.currency`, `V2.Core.AccountCreateParams.identity.business_details.annual_revenue.amount.currency`, `V2.Core.AccountCreateParams.identity.business_details.monthly_estimated_revenue.amount.currency`, `V2.Core.AccountTokenCreateParams.identity.business_details.annual_revenue.amount.currency`, `V2.Core.AccountTokenCreateParams.identity.business_details.monthly_estimated_revenue.amount.currency`, `V2.Core.AccountUpdateParams.identity.business_details.annual_revenue.amount.currency`, `V2.Core.AccountUpdateParams.identity.business_details.monthly_estimated_revenue.amount.currency`, `V2.FinancialAddressCreditSimulationCreditParams.amount.currency`, `V2.FinancialAddressGeneratedMicrodeposits.amounts[].currency`, `V2.MoneyManagement.Adjustment.amount.currency`, `V2.MoneyManagement.CurrencyConversion.from.amount.currency`, `V2.MoneyManagement.CurrencyConversion.to.amount.currency`, `V2.MoneyManagement.CurrencyConversionCreateParams.from.amount.currency`, `V2.MoneyManagement.CurrencyConversionCreateParams.to.amount.currency`, `V2.MoneyManagement.FinancialAccount.balance.available.value.currency`, `V2.MoneyManagement.FinancialAccount.balance.inbound_pending.value.currency`, `V2.MoneyManagement.FinancialAccount.balance.outbound_pending.value.currency`, `V2.MoneyManagement.FinancialAccount.payments.starting_balance.available.value.currency`, `V2.MoneyManagement.InboundTransfer.amount.currency`, `V2.MoneyManagement.InboundTransfer.from.debited.currency`, `V2.MoneyManagement.InboundTransfer.to.credited.currency`, `V2.MoneyManagement.InboundTransferCreateParams.amount.currency`, `V2.MoneyManagement.OutboundPayment.amount.currency`, `V2.MoneyManagement.OutboundPayment.from.debited.currency`, `V2.MoneyManagement.OutboundPayment.to.credited.currency`, `V2.MoneyManagement.OutboundPaymentCreateParams.amount.currency`, `V2.MoneyManagement.OutboundPaymentQuote.amount.currency`, `V2.MoneyManagement.OutboundPaymentQuote.estimated_fees[].amount.currency`, `V2.MoneyManagement.OutboundPaymentQuote.from.debited.currency`, `V2.MoneyManagement.OutboundPaymentQuote.to.credited.currency`, `V2.MoneyManagement.OutboundPaymentQuoteCreateParams.amount.currency`, `V2.MoneyManagement.OutboundTransfer.amount.currency`, `V2.MoneyManagement.OutboundTransfer.from.debited.currency`, `V2.MoneyManagement.OutboundTransfer.to.credited.currency`, `V2.MoneyManagement.OutboundTransferCreateParams.amount.currency`, `V2.MoneyManagement.ReceivedCredit.amount.currency`, `V2.MoneyManagement.ReceivedCredit.external_amount.currency`, `V2.MoneyManagement.ReceivedDebit.amount.currency`, `V2.MoneyManagement.ReceivedDebit.card_spend.authorization.amount.currency`, `V2.MoneyManagement.ReceivedDebit.card_spend.card_transactions[].amount.currency`, `V2.MoneyManagement.ReceivedDebit.external_amount.currency`, `V2.MoneyManagement.Transaction.amount.currency`, `V2.MoneyManagement.Transaction.balance_impact.available.currency`, `V2.MoneyManagement.Transaction.balance_impact.inbound_pending.currency`, `V2.MoneyManagement.Transaction.balance_impact.outbound_pending.currency`, `V2.MoneyManagement.TransactionEntry.balance_impact.available.currency`, `V2.MoneyManagement.TransactionEntry.balance_impact.inbound_pending.currency`, `V2.MoneyManagement.TransactionEntry.balance_impact.outbound_pending.currency`, `V2.Payments.OffSessionPayment.amount_capturable.currency`, `V2.Payments.OffSessionPayment.amount_requested.currency`, `V2.Payments.OffSessionPaymentCreateParams.amount.currency`, `V2.Payments.SettlementAllocationIntent.amount.currency`, `V2.Payments.SettlementAllocationIntentCreateParams.amount.currency`, `V2.Payments.SettlementAllocationIntentSplit.amount.currency`, `V2.Payments.SettlementAllocationIntentSplitCreateParams.amount.currency`, and `V2.Payments.SettlementAllocationIntentUpdateParams.amount.currency` to be required
  * Add support for `settlement_type` on `ApplicationFee`
  * Add support for `rate_card_custom_pricing_unit_overage_rate_details` on `InvoiceItem.pricing` and `InvoiceLineItem.pricing`
  * Add support for new value `rate_card_custom_pricing_unit_overage_rate_details` on enums `InvoiceItem.pricing.type` and `InvoiceLineItem.pricing.type`
  * Add support for `default_settings` on `InvoiceCreatePreviewParams.schedule_details`
  * Change type of `QuoteUpdateParams.subscription_data_overrides[].billing_schedules` from `emptyable(array(billing_schedules_update_specs))` to `array(billing_schedules_update_specs)`
  * Add support for `payment_behavior` on `SubscriptionResumeParams`
  * Add support for `effective_at` and `spend_modifier_rule` on `V2.Billing.IntentAction.apply`, `V2.Billing.IntentAction.remove`, `V2.Billing.IntentCreateParams.actions[].apply`, and `V2.Billing.IntentCreateParams.actions[].remove`
  * Change type of `V2.Billing.IntentAction.apply.type`, `V2.Billing.IntentAction.remove.type`, `V2.Billing.IntentCreateParams.actions[].apply.type`, and `V2.Billing.IntentCreateParams.actions[].remove.type` from `literal('invoice_discount_rule')` to `enum('invoice_discount_rule'|'spend_modifier_rule')`

## <a id="20-4-0-alpha-2"></a>20.4.0-alpha.2 - 2026-02-04
* [#2567](https://github.com/stripe/stripe-node/pull/2567) Update generated code for private-preview <!-- .hark/changes/2026-02-04_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resource `V2.Core.ConnectionSession`
  * Add support for `create` and `retrieve` methods on resource `V2.Core.ConnectionSession`
  * Add support for `list` method on resources `V2.Payments.SettlementAllocationIntentSplit` and `V2.Payments.SettlementAllocationIntent`
  * Add support for `agentic_commerce_settings` on `AccountSessionCreateParams.components`
  * Add support for `terminal_hardware_orders` and `terminal_hardware_shop` on `AccountSession.components` and `AccountSessionCreateParams.components`
  * Add support for `network_cost_passthrough_report` on `AccountSession.components`
  * Add support for new values `ae_bank_account`, `ag_bank_account`, `bh_bank_account`, `gm_bank_account`, `hk_bank_account`, `kh_bank_account`, `lc_bank_account`, `mc_bank_account`, `mg_bank_account`, `my_bank_account`, `qa_bank_account`, `rw_bank_account`, `th_bank_account`, `tt_bank_account`, and `vn_bank_account` on enums `V2.Account.configuration.recipient_data.default_outbound_destination.type` and `V2.Core.Account.configuration.recipient.default_outbound_destination.type`
  * Add support for `cadence_data` on `V2.Billing.IntentCreateParams` and `V2.Billing.Intent`
  * Add support for `cancellation_details` on `V2.Billing.IntentAction.deactivate`, `V2.Billing.IntentCreateParams.actions[].deactivate`, and `V2.Billing.PricingPlanSubscription`
  * Add support for `contact_phone` on `V2.Core.AccountCreateParams`, `V2.Core.AccountTokenCreateParams`, `V2.Core.AccountUpdateParams`, and `V2.Core.Account`
  * Add support for `registration_date` on `V2.Core.Account.identity.business_details`, `V2.Core.AccountCreateParams.identity.business_details`, `V2.Core.AccountTokenCreateParams.identity.business_details`, and `V2.Core.AccountUpdateParams.identity.business_details`
  * Add support for new value `gb_vat` on enums `V2.Core.Account.identity.business_details.id_numbers[].type`, `V2.Core.AccountCreateParams.identity.business_details.id_numbers[].type`, `V2.Core.AccountTokenCreateParams.identity.business_details.id_numbers[].type`, and `V2.Core.AccountUpdateParams.identity.business_details.id_numbers[].type`
  * Add support for `reference` on `V2.MoneyManagement.Adjustment`
  * Add support for `accrued_fees` on `V2.MoneyManagement.FinancialAccount`
  * Add support for `starting_balance` on `V2.MoneyManagement.FinancialAccount.payments`
  * Add support for new value `accrued_fees` on enum `V2.MoneyManagement.FinancialAccount.type`
  * Add support for `account_holder_address` and `account_holder_name` on `V2.MoneyManagement.FinancialAddress.credentials.us_bank_account`
  * Add support for `fingerprint` on `V2.MoneyManagement.PayoutMethod.card`
  * Add support for `card_spend` on `V2.MoneyManagement.ReceivedCredit` and `V2.MoneyManagement.ReceivedDebit`
  * Add support for new value `card_spend` on enum `V2.MoneyManagement.ReceivedCredit.type`
  * Add support for new value `card_spend` on enum `V2.MoneyManagement.ReceivedDebit.type`
  * Add support for new values `advance`, `anticipation_repayment`, `balance_transfer`, `charge_failure`, `charge`, `climate_order_purchase`, `climate_order_refund`, `connect_collection_transfer`, `connect_reserved_funds`, `contribution`, `dispute_reversal`, `financing_paydown_reversal`, `financing_paydown`, `inbound_transfer_reversal`, `issuing_dispute_fraud_liability_debit`, `issuing_dispute_provisional_credit_reversal`, `issuing_dispute_provisional_credit`, `issuing_dispute`, `minimum_balance_hold`, `network_cost`, `obligation`, `outbound_payment_reversal`, `outbound_transfer_reversal`, `partial_capture_reversal`, `payment_network_reserved_funds`, `platform_earning_refund`, `platform_earning`, `platform_fee`, `received_credit_reversal`, `received_debit_reversal`, `refund_failure`, `risk_reserved_funds`, `stripe_balance_payment_debit_reversal`, `stripe_balance_payment_debit`, `stripe_fee_tax`, `transfer_reversal`, and `unreconciled_customer_funds` on enums `V2.MoneyManagement.Transaction.category` and `V2.MoneyManagement.TransactionEntry.transaction_details.category`
  * Add support for `application_fee_refund`, `application_fee`, `charge`, `dispute`, `payout`, `refund`, `reserve_hold`, `reserve_release`, `topup`, `transfer_reversal`, and `transfer` on `V2.MoneyManagement.Transaction.flow` and `V2.MoneyManagement.TransactionEntry.transaction_details.flow`
  * Add support for new values `application_fee_refund`, `application_fee`, `charge`, `dispute`, `payout`, `refund`, `reserve_hold`, `reserve_release`, `topup`, `transfer_reversal`, and `transfer` on enums `V2.MoneyManagement.Transaction.flow.type` and `V2.MoneyManagement.TransactionEntry.transaction_details.flow.type`
  * Change `V2.Payments.SettlementAllocationIntentSplit.flow` to be optional
  * Add support for new value `accrued_fees` on enum `V2.MoneyManagement.FinancialAccountListParams.types`
  * Change `V2.Billing.RateCardRateCreateParams.metered_item` to be required
  * Add support for error codes `blocked_payout_method` and `unsupported_payout_method` on `BlockedByStripeError`
  * Add support for error code `invalid_payout_method_data` on `InvalidPayoutMethodError`
  * Add support for error code `limit_payout_method` on `QuotaExceededError`

## <a id="20-4-0-alpha-1"></a>20.4.0-alpha.1 - 2026-01-28
This release changes the pinned API version to `2026-01-28.preview`.

* [#2565](https://github.com/stripe/stripe-node/pull/2565) Update generated code for private-preview <!-- .hark/changes/2026-01-28_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resources `FrMealVouchersOnboarding`, `Reserve.Hold`, `Reserve.Plan`, and `Reserve.Release`
  * Add support for `create`, `list`, `retrieve`, and `update` methods on resource `FrMealVouchersOnboarding`
  * Add support for `list` and `retrieve` methods on resources `Reserve.Hold` and `Reserve.Release`
  * Add support for `retrieve` method on resource `Reserve.Plan`
  * Add support for `pause` method on resource `Subscription`
  * Add support for `service_period_details` on `Discount`
  * Add support for `agentic_commerce_settings` on `AccountSession.components`
  * Add support for new value `risk_reserved` on enum `BalanceTransaction.balance_type`
  * Add support for new value `service_period` on enums `Checkout.SessionCreateParams.discounts[].coupon_data.duration`, `Checkout.SessionUpdateParams.discounts[].coupon_data.duration`, `Coupon.duration`, and `CouponCreateParams.duration`
  * Add support for `service_period` on `CouponCreateParams` and `Coupon`
  * Change type of `InvoiceItem.pricing.price_details.price` and `InvoiceLineItem.pricing.price_details.price` from `string` to `expandable(Price)`
  * Add support for `settings` on `InvoiceCreatePreviewParams.discounts[]`, `InvoiceCreatePreviewParams.schedule_details.amendments[].discount_actions[].add`, `InvoiceCreatePreviewParams.schedule_details.amendments[].discount_actions[].set`, `InvoiceCreatePreviewParams.schedule_details.amendments[].item_actions[].add.discounts[]`, `InvoiceCreatePreviewParams.schedule_details.amendments[].item_actions[].set.discounts[]`, `InvoiceCreatePreviewParams.schedule_details.phases[].discounts[]`, `InvoiceCreatePreviewParams.schedule_details.phases[].items[].discounts[]`, `InvoiceCreatePreviewParams.subscription_details.items[].discounts[]`, `QuoteCreateParams.lines[].actions[].add_discount`, `QuoteCreateParams.lines[].actions[].add_item.discounts[]`, `QuoteCreateParams.lines[].actions[].set_discounts[]`, `QuoteCreateParams.lines[].actions[].set_items[].discounts[]`, `QuoteUpdateParams.lines[].actions[].add_discount`, `QuoteUpdateParams.lines[].actions[].add_item.discounts[]`, `QuoteUpdateParams.lines[].actions[].set_discounts[]`, `QuoteUpdateParams.lines[].actions[].set_items[].discounts[]`, `SubscriptionCreateParams.discounts[]`, `SubscriptionCreateParams.items[].discounts[]`, `SubscriptionItemCreateParams.discounts[]`, `SubscriptionItemUpdateParams.discounts[]`, `SubscriptionScheduleAmendParams.amendments[].discount_actions[].add`, `SubscriptionScheduleAmendParams.amendments[].discount_actions[].set`, `SubscriptionScheduleAmendParams.amendments[].item_actions[].add.discounts[]`, `SubscriptionScheduleAmendParams.amendments[].item_actions[].set.discounts[]`, `SubscriptionScheduleCreateParams.phases[].discounts[]`, `SubscriptionScheduleCreateParams.phases[].items[].discounts[]`, `SubscriptionScheduleUpdateParams.phases[].discounts[]`, `SubscriptionScheduleUpdateParams.phases[].items[].discounts[]`, `SubscriptionUpdateParams.discounts[]`, and `SubscriptionUpdateParams.items[].discounts[]`
  * Add support for `subtotal` on `InvoiceLineItem`
  * Add support for `billing_cadence` on `SubscriptionListParams`

## <a id="20-3-0-alpha-1"></a>20.3.0-alpha.1 - 2026-01-21
* [#2559](https://github.com/stripe/stripe-node/pull/2559) Update generated code for private-preview <!-- .hark/changes/2026-01-21_stripe-openapi_update-generated-code.change.md -->
  * Remove support for `pause` method on resource `Subscription`
  * Change type of `Quote.subscription_data.phase_effective_at` and `Quote.subscription_data_overrides[].phase_effective_at` from `enum('billing_period_start'|'phase_start')` to `enum('billing_period_start'|'phase_start') | null`

## <a id="20-2-0-alpha-6"></a>20.2.0-alpha.6 - 2026-01-14
* [#2544](https://github.com/stripe/stripe-node/pull/2544) Update generated code for private-preview <!-- .hark/changes/2026-01-14_stripe-openapi_update-generated-code.change.md -->
  * Add support for `risk_details` on `DelegatedCheckout.RequestedSession`
  * Remove support for `description`, `images`, and `name` on `DelegatedCheckout.RequestedSession.line_item_details[]`
  * Add support for `name` on `ProductCatalog.TrialOfferCreateParams` and `ProductCatalog.TrialOffer`
  * Add support for `login_failed` and `registration_failed` on `Radar.AccountEvaluation.events[]` and `Radar.AccountEvaluationUpdateParams`
  * Change type of `Radar.AccountEvaluationUpdateParams.type` from `literal('registration_succeeded')` to `enum('login_failed'|'login_succeeded'|'registration_failed'|'registration_succeeded')`

## <a id="20-2-0-alpha-5"></a>20.2.0-alpha.5 - 2026-01-14

## <a id="20-2-0-alpha-4"></a>20.2.0-alpha.4 - 2026-01-14

## <a id="20-2-0-alpha-3"></a>20.2.0-alpha.3 - 2026-01-14

## <a id="20-2-0-alpha-2"></a>20.2.0-alpha.2 - 2026-01-07
* [#2524](https://github.com/stripe/stripe-node/pull/2524) Update generated code for private-preview <!-- .hark/changes/2026-01-05_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resource `Tax.Location`
  * Add support for `create`, `list`, and `retrieve` methods on resource `Tax.Location`
  * Add support for `pause` method on resource `Subscription`
  * Add support for `performance_location` on `Checkout.SessionCreateParams.line_items[].price_data.product_data.tax_details`, `Checkout.SessionUpdateParams.line_items[].price_data.product_data.tax_details`, `InvoiceAddLinesParams.lines[].price_data.product_data.tax_details`, `InvoiceLineItemUpdateParams.price_data.product_data.tax_details`, `InvoiceUpdateLinesParams.lines[].price_data.product_data.tax_details`, `PaymentLinkCreateParams.line_items[].price_data.product_data.tax_details`, `ProductCreateParams.tax_details`, `ProductUpdateParams.tax_details`, `Tax.CalculationCreateParams.line_items[]`, and `Tax.CalculationLineItem`
  * Add support for new value `performance` on enums `Tax.Calculation.shipping_cost.tax_breakdown[].sourcing`, `Tax.CalculationLineItem.tax_breakdown[].sourcing`, and `Tax.Transaction.shipping_cost.tax_breakdown[].sourcing`
  * Add support for new values `admissions_tax`, `attendance_tax`, `entertainment_tax`, `gross_receipts_tax`, `hospitality_tax`, `luxury_tax`, `resort_tax`, and `tourism_tax` on enums `Tax.Calculation.shipping_cost.tax_breakdown[].tax_rate_details.tax_type`, `Tax.Calculation.tax_breakdown[].tax_rate_details.tax_type`, `Tax.CalculationLineItem.tax_breakdown[].tax_rate_details.tax_type`, and `Tax.Transaction.shipping_cost.tax_breakdown[].tax_rate_details.tax_type`
  * Change type of `DelegatedCheckout.RequestedSessionUpdateParams.metadata` from `map(string: string)` to `emptyable(map(string: string))`
  * Change type of `DelegatedCheckout.RequestedSessionUpdateParams.payment_method_data` from `payment_method_data` to `emptyable(payment_method_data)`
  * Change type of `DelegatedCheckout.RequestedSessionUpdateParams.shared_metadata` from `map(string: string)` to `emptyable(map(string: string))`
  * Add support for `subscription` on `Invoice.parent.schedule_details` and `QuotePreviewInvoice.parent.schedule_details`
  * Change type of `PaymentIntentConfirmParams.payment_details.benefit.fr_meal_voucher`, `PaymentIntentCreateParams.payment_details.benefit.fr_meal_voucher`, `PaymentIntentUpdateParams.payment_details.benefit.fr_meal_voucher`, `SetupIntentConfirmParams.setup_details.benefit.fr_meal_voucher`, `SetupIntentCreateParams.setup_details.benefit.fr_meal_voucher`, and `SetupIntentUpdateParams.setup_details.benefit.fr_meal_voucher` from `payment_details_benefit_fr_meal_voucher` to `emptyable(payment_details_benefit_fr_meal_voucher)`
  * Add support for `tax_details` on `PlanCreateParams.product[0]` and `PriceCreateParams.product_data`
  * Add support for `external_reference` on `Plan` and `Price`
  * Add support for new value `phase_start` on enums `Quote.subscription_data.phase_effective_at`, `Quote.subscription_data_overrides[].phase_effective_at`, `QuoteCreateParams.subscription_data.phase_effective_at`, `QuoteCreateParams.subscription_data_overrides[].phase_effective_at`, `QuoteUpdateParams.subscription_data.phase_effective_at`, and `QuoteUpdateParams.subscription_data_overrides[].phase_effective_at`
  * Remove support for value `line_start` from enums `Quote.subscription_data.phase_effective_at`, `Quote.subscription_data_overrides[].phase_effective_at`, `QuoteCreateParams.subscription_data.phase_effective_at`, `QuoteCreateParams.subscription_data_overrides[].phase_effective_at`, `QuoteUpdateParams.subscription_data.phase_effective_at`, and `QuoteUpdateParams.subscription_data_overrides[].phase_effective_at`
  * Add support for new values `admissions_tax`, `attendance_tax`, `entertainment_tax`, `gross_receipts_tax`, `hospitality_tax`, `luxury_tax`, `resort_tax`, and `tourism_tax` on enums `Tax.Registration.country_options.us.type` and `Tax.RegistrationCreateParams.country_options.us.type`
  * Add support for `admissions_tax`, `attendance_tax`, `entertainment_tax`, `gross_receipts_tax`, `hospitality_tax`, `luxury_tax`, `resort_tax`, and `tourism_tax` on `Tax.Registration.country_options.us`
  * Add support for `requirements` on `TaxCode`
* [#2537](https://github.com/stripe/stripe-node/pull/2537) Update generated code for private-preview <!-- .hark/changes/2026-01-06_stripe-openapi_update-generated-code.change.md -->
  * Add support for `tracking_details` on `V2.MoneyManagement.OutboundPayment`
  * Add support for `paper_check` on `V2.MoneyManagement.OutboundPayment.delivery_options` and `V2.MoneyManagement.OutboundPaymentCreateParams.delivery_options`
  * Add support for event notification `V2CoreAccountIncludingFutureRequirementsUpdatedEvent` with related object `V2.Core.Account`
  * Add support for error code `account_rate_limit_exceeded` on `RateLimitError`

## <a id="20-2-0-alpha-1"></a>20.2.0-alpha.1 - 2025-12-14
This release changes the pinned API version to `2025-12-15.preview`.

* [#2520](https://github.com/stripe/stripe-node/pull/2520) Update generated code for private-preview <!-- .hark/changes/2025-12-14_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resources `SharedPayment.GrantedToken`, `V2.Iam.ApiKey`, `V2.Payments.SettlementAllocationIntentSplit`, `V2.Payments.SettlementAllocationIntent`, and `V2.Tax.ManualRule`
  * Add support for `retrieve` method on resource `SharedPayment.GrantedToken`
  * Add support for `create` and `update` test helper methods on resource `SharedPayment.GrantedToken`
  * Add support for `create`, `deactivate`, `list`, `retrieve`, and `update` methods on resource `V2.Tax.ManualRule`
  * Add support for `cancel`, `create`, `retrieve`, `submit`, and `update` methods on resource `V2.Payments.SettlementAllocationIntent`
  * Add support for `cancel`, `create`, and `retrieve` methods on resource `V2.Payments.SettlementAllocationIntentSplit`
  * Add support for `create`, `expire`, `list`, `retrieve`, `rotate`, and `update` methods on resource `V2.Iam.ApiKey`
  * Add support for `check_scanning` on `AccountSessionCreateParams.components`
  * Add support for `tax_details` on `Checkout.SessionCreateParams.line_items[].price_data.product_data`, `Checkout.SessionUpdateParams.line_items[].price_data.product_data`, `InvoiceAddLinesParams.lines[].price_data.product_data`, `InvoiceLineItemUpdateParams.price_data.product_data`, `InvoiceUpdateLinesParams.lines[].price_data.product_data`, `PaymentLinkCreateParams.line_items[].price_data.product_data`, `ProductCreateParams`, and `ProductUpdateParams`
  * Add support for `payment_method_data` on `DelegatedCheckout.RequestedSessionConfirmParams`
  * Add support for `product_details` on `DelegatedCheckout.RequestedSession.line_item_details[]`
  * Add support for `wallets` on `Issuing.CardListParams`
  * Add support for `primary_account_identifier` on `Issuing.Card.wallets.apple_pay` and `Issuing.Card.wallets.google_pay`
  * Add support for `shared_payment_granted_token` on `PaymentIntentConfirmParams`, `PaymentIntentCreateParams`, and `PaymentIntent`
  * Change `ProductCatalog.TrialOffer.duration.relative` to be optional
  * Add support for new values `al_bank_account`, `am_bank_account`, `bn_bank_account`, `bw_bank_account`, `dz_bank_account`, `gy_bank_account`, `jm_bank_account`, `jo_bank_account`, `kw_bank_account`, `lk_bank_account`, `ma_bank_account`, `om_bank_account`, and `tz_bank_account` on enum `V2.Account.configuration.recipient_data.default_outbound_destination.type`
  * Add support for `instant` on `V2.Account.configuration.recipient_data.features.bank_accounts`, `V2.AccountCreateParams.configuration.recipient_data.features.bank_accounts`, `V2.AccountUpdateParams.configuration.recipient_data.features.bank_accounts`, `V2.Core.Account.configuration.recipient.capabilities.bank_accounts`, `V2.Core.AccountCreateParams.configuration.recipient.capabilities.bank_accounts`, and `V2.Core.AccountUpdateParams.configuration.recipient.capabilities.bank_accounts`
  * Add support for new value `bank_accounts.instant` on enum `V2.Account.requirements[].impact.required_for_features`
  * Add support for `collect_at` on `V2.Billing.IntentAction.deactivate`, `V2.Billing.IntentAction.modify`, `V2.Billing.IntentAction.subscribe`, `V2.Billing.IntentCreateParams.actions[].deactivate`, `V2.Billing.IntentCreateParams.actions[].modify`, and `V2.Billing.IntentCreateParams.actions[].subscribe`
  * Remove support for `billing_details` on `V2.Billing.IntentAction.deactivate`, `V2.Billing.IntentAction.modify`, `V2.Billing.IntentAction.subscribe`, `V2.Billing.IntentCreateParams.actions[].deactivate`, `V2.Billing.IntentCreateParams.actions[].modify`, and `V2.Billing.IntentCreateParams.actions[].subscribe`
  * Add support for `overrides` on `V2.Billing.IntentAction.deactivate.pricing_plan_subscription_details`, `V2.Billing.IntentAction.modify.pricing_plan_subscription_details`, `V2.Billing.IntentAction.subscribe.pricing_plan_subscription_details`, `V2.Billing.IntentCreateParams.actions[].deactivate.pricing_plan_subscription_details`, `V2.Billing.IntentCreateParams.actions[].modify.pricing_plan_subscription_details`, and `V2.Billing.IntentCreateParams.actions[].subscribe.pricing_plan_subscription_details`
  * Remove support for `requested` on `V2.Core.Account.configuration.card_creator.capabilities.commercial.celtic.charge_card`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.celtic.spend_card`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.cross_river_bank.charge_card`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.cross_river_bank.spend_card`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.lead.prepaid_card`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.stripe.charge_card`, `V2.Core.Account.configuration.card_creator.capabilities.commercial.stripe.prepaid_card`, `V2.Core.Account.configuration.recipient.capabilities.crypto_wallets`, `V2.Core.Account.configuration.storer.capabilities.financial_addresses.crypto_wallets`, `V2.Core.Account.configuration.storer.capabilities.holds_currencies.usdc`, `V2.Core.Account.configuration.storer.capabilities.outbound_payments.crypto_wallets`, and `V2.Core.Account.configuration.storer.capabilities.outbound_transfers.crypto_wallets`
  * Add support for new value `bank_accounts.instant` on enums `V2.Core.Account.future_requirements.entries[].impact.restricts_capabilities[].capability` and `V2.Core.Account.requirements.entries[].impact.restricts_capabilities[].capability`
  * Add support for `alternative_reference` on `V2.Core.Vault.GbBankAccount`, `V2.Core.Vault.UsBankAccount`, and `V2.MoneyManagement.PayoutMethod`
  * Add support for `managed_by` and `payments` on `V2.MoneyManagement.FinancialAccount`
  * Add support for new value `payments` on enum `V2.MoneyManagement.FinancialAccount.type`
  * Add support for `speed` on `V2.MoneyManagement.OutboundPayment.delivery_options`, `V2.MoneyManagement.OutboundPaymentCreateParams.delivery_options`, `V2.MoneyManagement.OutboundPaymentQuote.delivery_options`, and `V2.MoneyManagement.OutboundPaymentQuoteCreateParams.delivery_options`
  * Add support for new value `real_time_payout_fee` on enum `V2.MoneyManagement.OutboundPaymentQuote.estimated_fees[].type`
  * Add support for `types` on `V2.MoneyManagement.FinancialAccountListParams`
  * Change type of `V2.Core.AccountListParams.applied_configurations` from `string` to `enum`
  * Add support for new value `bank_accounts.instant` on enum `EventsV2CoreAccountIncludingConfigurationRecipientCapabilityStatusUpdatedEvent.updated_capability`
  * Add support for `top_impacted_accounts` on `EventsV2CoreHealthApiErrorFiringEvent.impact`, `EventsV2CoreHealthApiErrorResolvedEvent.impact`, `EventsV2CoreHealthApiLatencyFiringEvent.impact`, `EventsV2CoreHealthApiLatencyResolvedEvent.impact`, `EventsV2CoreHealthPaymentMethodErrorFiringEvent.impact`, and `EventsV2CoreHealthPaymentMethodErrorResolvedEvent.impact`
  * Add support for event notifications `V2CoreHealthSepaDebitDelayedFiringEvent`, `V2CoreHealthSepaDebitDelayedResolvedEvent`, and `V2PaymentsSettlementAllocationIntentNotFoundEvent`
  * Add support for event notifications `V2PaymentsSettlementAllocationIntentCanceledEvent`, `V2PaymentsSettlementAllocationIntentCreatedEvent`, `V2PaymentsSettlementAllocationIntentErroredEvent`, `V2PaymentsSettlementAllocationIntentFundsNotReceivedEvent`, `V2PaymentsSettlementAllocationIntentMatchedEvent`, `V2PaymentsSettlementAllocationIntentSettledEvent`, and `V2PaymentsSettlementAllocationIntentSubmittedEvent` with related object `V2.Payments.SettlementAllocationIntent`
  * Add support for event notifications `V2PaymentsSettlementAllocationIntentSplitCanceledEvent`, `V2PaymentsSettlementAllocationIntentSplitCreatedEvent`, and `V2PaymentsSettlementAllocationIntentSplitSettledEvent` with related object `V2.Payments.SettlementAllocationIntentSplit`
  * Remove support for error code `account_rate_limit_exceeded` on `RateLimitError`

## <a id="20-1-0-alpha-4"></a>20.1.0-alpha.4 - 2025-12-04
* [#2519](https://github.com/stripe/stripe-node/pull/2519) Update generated code for private-preview <!-- .hark/changes/2025-12-04_stripe-openapi_update-generated-code.change.md -->
  * Add support for event notifications `V2IamApiKeyCreatedEvent`, `V2IamApiKeyDefaultSecretRevealedEvent`, `V2IamApiKeyExpiredEvent`, `V2IamApiKeyPermissionsUpdatedEvent`, `V2IamApiKeyRotatedEvent`, and `V2IamApiKeyUpdatedEvent`
* [#2517](https://github.com/stripe/stripe-node/pull/2517) Update generated code for private-preview <!-- .hark/changes/2025-12-04_stripe-openapi_update-generated-code2.change.md -->
  * Add support for `check_scanning` on `AccountSession.components`
  * Add support for `client` on `V2.Core.Event.reason.request`
  * Add support for `stripe_balance_payment` on `V2.MoneyManagement.ReceivedCredit` and `V2.MoneyManagement.ReceivedDebit`
  * Add support for new value `stripe_balance_payment` on enum `V2.MoneyManagement.ReceivedCredit.type`
  * Add support for `balance_transfer` on `V2.MoneyManagement.ReceivedDebit`
  * Add support for new values `balance_transfer` and `stripe_balance_payment` on enum `V2.MoneyManagement.ReceivedDebit.type`
  * Add support for `include` on `V2.Core.EventListParams` and `V2.Core.EventRetrieveParams`

## <a id="20-1-0-alpha-3"></a>20.1.0-alpha.3 - 2025-11-24
* [#2512](https://github.com/stripe/stripe-node/pull/2512) Update generated code for private-preview <!-- .hark/changes/2025-11-24_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resource `ProductCatalog.TrialOffer`
  * Add support for `create` method on resource `ProductCatalog.TrialOffer`
  * Remove support for `amount_subtotal_after_discount` on `DelegatedCheckout.RequestedSession.line_item_details[]` and `DelegatedCheckout.RequestedSession.total_details`
  * Remove support for `amount_total`, `unit_amount_after_discount`, and `unit_discount` on `DelegatedCheckout.RequestedSession.line_item_details[]`
  * Add support for `amount_cart_discount` and `amount_items_discount` on `DelegatedCheckout.RequestedSession.total_details`
  * Remove support for `amount_discount` on `DelegatedCheckout.RequestedSession.total_details`
  * Add support for `payments_orchestration` on `PaymentIntentCreateParams` and `PaymentIntent`

## <a id="20-1-0-alpha-2"></a>20.1.0-alpha.2 - 2025-11-20
This release changes the pinned API version to `2025-11-17.preview`.

* [#2510](https://github.com/stripe/stripe-node/pull/2510) Update generated code for private-preview <!-- .hark/changes/2025-11-20_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resources `V2.Core.AccountPersonToken`, `V2.Core.AccountToken`, and `V2.MoneyManagement.CurrencyConversion`
  * Add support for `create`, `list`, and `retrieve` methods on resource `V2.MoneyManagement.CurrencyConversion`
  * Add support for `create` and `retrieve` methods on resources `V2.Core.AccountPersonToken` and `V2.Core.AccountToken`
  * Add support for `effective_at` on `InvoiceCreatePreviewParams.schedule_details.amendments[]`, `InvoiceCreatePreviewParams.schedule_details.phases[]`, `QuoteCreateParams.lines[]`, `QuoteLine`, `QuotePreviewSubscriptionSchedule.phases[]`, `QuoteUpdateParams.lines[]`, `SubscriptionSchedule.phases[]`, `SubscriptionScheduleAmendParams.amendments[]`, `SubscriptionScheduleCreateParams.phases[]`, and `SubscriptionScheduleUpdateParams.phases[]`
  * Add support for `trial_offer` on `InvoiceCreatePreviewParams.schedule_details.amendments[].item_actions[].add`, `InvoiceCreatePreviewParams.schedule_details.amendments[].item_actions[].set`, `InvoiceCreatePreviewParams.schedule_details.phases[].items[]`, `QuoteCreateParams.lines[].actions[].add_item`, `QuoteCreateParams.lines[].actions[].set_items[]`, `QuoteLine.actions[].add_item`, `QuoteLine.actions[].set_items[]`, `QuotePreviewSubscriptionSchedule.phases[].items[]`, `QuoteUpdateParams.lines[].actions[].add_item`, `QuoteUpdateParams.lines[].actions[].set_items[]`, `SubscriptionSchedule.phases[].items[]`, `SubscriptionScheduleAmendParams.amendments[].item_actions[].add`, `SubscriptionScheduleAmendParams.amendments[].item_actions[].set`, `SubscriptionScheduleCreateParams.phases[].items[]`, and `SubscriptionScheduleUpdateParams.phases[].items[]`
  * Change type of `DelegatedCheckout.RequestedSession.amount_subtotal` from `longInteger` to `longInteger | null`
  * Change type of `DelegatedCheckout.RequestedSession.amount_total` from `longInteger` to `longInteger | null`
  * Add support for `amount_discount`, `amount_subtotal`, `amount_total`, `unit_amount_after_discount`, and `unit_discount` on `DelegatedCheckout.RequestedSession.line_item_details[]`
  * Add support for `amount_subtotal_after_discount` on `DelegatedCheckout.RequestedSession.line_item_details[]` and `DelegatedCheckout.RequestedSession.total_details`
  * Change type of `InvoiceCreatePreviewParams.schedule_details.billing_schedules` from `array(billing_schedules_update_params)` to `emptyable(array(billing_schedules_update_params))`
  * Remove support for values `amendment_end`, `line_ends_at`, `schedule_end`, and `upcoming_invoice` from enums `InvoiceCreatePreviewParams.subscription_details.billing_schedules[].bill_until.type`, `Subscription.billing_schedules[].bill_until.type`, `SubscriptionCreateParams.billing_schedules[].bill_until.type`, `SubscriptionScheduleCreateParams.billing_schedules[].bill_until.type`, `SubscriptionScheduleUpdateParams.billing_schedules[].bill_until.type`, and `SubscriptionUpdateParams.billing_schedules[].bill_until.type`
  * Add support for `current_trial` on `InvoiceCreatePreviewParams.subscription_details.items[]`, `SubscriptionCreateParams.items[]`, `SubscriptionItemCreateParams`, `SubscriptionItemUpdateParams`, `SubscriptionItem`, and `SubscriptionUpdateParams.items[]`
  * Change type of `QuoteCreateParams.subscription_data.billing_schedules` and `QuoteCreateParams.subscription_data_overrides[].billing_schedules` from `emptyable(array(billing_schedules_create_specs))` to `array(billing_schedules_create_specs)`
  * Add support for new value `line_start` on enums `QuoteCreateParams.subscription_data.phase_effective_at`, `QuoteCreateParams.subscription_data_overrides[].phase_effective_at`, `QuoteUpdateParams.subscription_data.phase_effective_at`, and `QuoteUpdateParams.subscription_data_overrides[].phase_effective_at`
  * Remove support for value `phase_start` from enums `QuoteCreateParams.subscription_data.phase_effective_at`, `QuoteCreateParams.subscription_data_overrides[].phase_effective_at`, `QuoteUpdateParams.subscription_data.phase_effective_at`, and `QuoteUpdateParams.subscription_data_overrides[].phase_effective_at`
  * Change type of `Quote.subscription_data.billing_schedules` and `Quote.subscription_data_overrides[].billing_schedules` from `array(SubscriptionsResourceBillingSchedules) | null` to `array(QuotesResourceSubscriptionDataBillingSchedules)`
  * Change type of `Quote.subscription_data.phase_effective_at` and `Quote.subscription_data_overrides[].phase_effective_at` from `enum('billing_period_start'|'phase_start') | null` to `enum('billing_period_start'|'line_start')`
  * Change type of `QuotePreviewSubscriptionSchedule.default_settings.phase_effective_at` and `SubscriptionSchedule.default_settings.phase_effective_at` from `enum('billing_period_start'|'phase_start') | null` to `enum('billing_period_start'|'phase_start')`
  * Change type of `QuotePreviewSubscriptionSchedule.billing_schedules` and `SubscriptionSchedule.billing_schedules` from `array(SubscriptionsResourceBillingSchedules) | null` to `array(SubscriptionsResourceBillingSchedules)`
  * Remove support for `amendment_start`, `line_starts_at`, and `relative` on `Subscription.billing_schedules[].bill_from`
  * Change type of `Subscription.billing_schedules[].bill_from.computed_timestamp` from `DateTime | null` to `DateTime`
  * Change type of `Subscription.billing_schedules[].bill_from.type` from `enum` to `literal('timestamp')`
  * Remove support for `amendment_end` and `line_ends_at` on `Subscription.billing_schedules[].bill_until`
  * Change type of `V2.Billing.ServiceAction.credit_grant.amount.monetary`, `V2.Billing.ServiceAction.credit_grant_per_tenant.amount.monetary`, `V2.Billing.ServiceActionCreateParams.credit_grant.amount.monetary`, and `V2.Billing.ServiceActionCreateParams.credit_grant_per_tenant.amount.monetary` from `amount` to `an object`
  * Add support for `future_requirements` on `V2.Core.Account`
  * Add support for `konbini_payments` and `script_statement_descriptor` on `V2.Core.Account.configuration.merchant`, `V2.Core.AccountCreateParams.configuration.merchant`, and `V2.Core.AccountUpdateParams.configuration.merchant`
  * Add support for `eur` on `V2.Core.Account.configuration.storer.capabilities.holds_currencies`, `V2.Core.AccountCreateParams.configuration.storer.capabilities.holds_currencies`, and `V2.Core.AccountUpdateParams.configuration.storer.capabilities.holds_currencies`
  * Add support for `requirements_collector` on `V2.Core.Account.defaults.responsibilities`
  * Add support for new value `ar_cuit` on enums `V2.Core.Account.identity.business_details.id_numbers[].type`, `V2.Core.AccountCreateParams.identity.business_details.id_numbers[].type`, and `V2.Core.AccountUpdateParams.identity.business_details.id_numbers[].type`
  * Add support for new value `ar_dni` on enums `V2.Core.Account.identity.individual.id_numbers[].type`, `V2.Core.AccountCreateParams.identity.individual.id_numbers[].type`, `V2.Core.AccountPerson.id_numbers[].type`, `V2.Core.AccountPersonCreateParams.id_numbers[].type`, `V2.Core.AccountPersonUpdateParams.id_numbers[].type`, and `V2.Core.AccountUpdateParams.identity.individual.id_numbers[].type`
  * Remove support for `collector` on `V2.Core.Account.requirements`
  * Add support for new value `holds_currencies.eur` on enum `V2.Core.Account.requirements.entries[].impact.restricts_capabilities[].capability`
  * Add support for new values `payment_method` and `person` on enum `V2.Core.Account.requirements.entries[].reference.type`
  * Remove support for value `resource` from enum `V2.Core.Account.requirements.entries[].reference.type`
  * Remove support for value `future_requirements` from enum `V2.Core.Account.requirements.entries[].requested_reasons[].code`
  * Remove support for `v1_event_id` on `V2.Core.Event`
  * Remove support for `amount_details` and `capture_method` on `V2.Payments.OffSessionPaymentCreateParams` and `V2.Payments.OffSessionPayment`
  * Change type of `V2.Payments.OffSessionPayment.amount_capturable` from `amount` to `an object`
  * Change type of `V2.Payments.OffSessionPayment.amount_requested` from `amount` to `an object`
  * Change type of `V2.Payments.OffSessionPaymentCreateParams.amount` from `amount` to `an object`
  * Add support for new value `best_available` on enum `V2.Payments.OffSessionPaymentCreateParams.retry_details.retry_strategy`
  * Remove support for values `heuristic`, `scheduled`, and `smart` from enum `V2.Payments.OffSessionPaymentCreateParams.retry_details.retry_strategy`
  * Change `V2.Payments.OffSessionPaymentCreateParams.retry_details.retry_strategy` to be optional
  * Remove support for `destination` on `V2.Payments.OffSessionPaymentCaptureParams.transfer_data`
  * Change `V2.Payments.OffSessionPaymentCaptureParams.amount_to_capture` to be optional
  * Add support for `created` on `V2.Core.EventListParams`
  * Remove support for `gt`, `gte`, `lt`, and `lte` on `V2.Core.EventListParams`
  * Add support for `account_token` on `V2.Core.AccountCreateParams` and `V2.Core.AccountUpdateParams`
  * Add support for new value `future_requirements` on enums `V2.Core.AccountCreateParams.include`, `V2.Core.AccountRetrieveParams.include`, and `V2.Core.AccountUpdateParams.include`
  * Add support for `person_token` on `V2.Core.AccountPersonCreateParams` and `V2.Core.AccountPersonUpdateParams`
  * Add support for `impacted_requests_percentage` on `EventsV2CoreHealthApiErrorFiringEvent.impact`, `EventsV2CoreHealthApiErrorResolvedEvent.impact`, `EventsV2CoreHealthApiLatencyFiringEvent.impact`, `EventsV2CoreHealthApiLatencyResolvedEvent.impact`, `EventsV2CoreHealthPaymentMethodErrorFiringEvent.impact`, and `EventsV2CoreHealthPaymentMethodErrorResolvedEvent.impact`
  * Add support for `context` and `related_object` on `EventsV2CoreHealthEventGenerationFailureResolvedEvent.impact`
  * Remove support for `account`, `livemode`, `missing_delivery_attempts`, and `related_object_id` on `EventsV2CoreHealthEventGenerationFailureResolvedEvent.impact`
  * Change type of `EventsV2CoreHealthFraudRateIncreasedEvent.impact.realized_fraud_amount` from `amount` to `an object`
  * Change type of `EventsV2CoreHealthIssuingAuthorizationRequestErrorsFiringEvent.impact.approved_amount`, `EventsV2CoreHealthIssuingAuthorizationRequestErrorsResolvedEvent.impact.approved_amount`, `EventsV2CoreHealthIssuingAuthorizationRequestTimeoutFiringEvent.impact.approved_amount`, and `EventsV2CoreHealthIssuingAuthorizationRequestTimeoutResolvedEvent.impact.approved_amount` from `amount` to `an object`
  * Change type of `EventsV2CoreHealthIssuingAuthorizationRequestErrorsFiringEvent.impact.declined_amount`, `EventsV2CoreHealthIssuingAuthorizationRequestErrorsResolvedEvent.impact.declined_amount`, `EventsV2CoreHealthIssuingAuthorizationRequestTimeoutFiringEvent.impact.declined_amount`, and `EventsV2CoreHealthIssuingAuthorizationRequestTimeoutResolvedEvent.impact.declined_amount` from `amount` to `an object`
  * Add support for thin events `V2PaymentsOffSessionPaymentAttemptFailedEvent` and `V2PaymentsOffSessionPaymentAttemptStartedEvent` with related object `V2.Payments.OffSessionPayment`
  * Remove support for thin event `V1AccountUpdatedEvent` with related object `Account`
  * Remove support for thin events `V1ApplicationFeeCreatedEvent` and `V1ApplicationFeeRefundedEvent` with related object `ApplicationFee`
  * Remove support for thin events `V1BillingPortalConfigurationCreatedEvent` and `V1BillingPortalConfigurationUpdatedEvent` with related object `BillingPortal.Configuration`
  * Remove support for thin event `V1CapabilityUpdatedEvent` with related object `Capability`
  * Remove support for thin events `V1ChargeCapturedEvent`, `V1ChargeExpiredEvent`, `V1ChargeFailedEvent`, `V1ChargePendingEvent`, `V1ChargeRefundedEvent`, `V1ChargeSucceededEvent`, and `V1ChargeUpdatedEvent` with related object `Charge`
  * Remove support for thin events `V1ChargeDisputeClosedEvent`, `V1ChargeDisputeCreatedEvent`, `V1ChargeDisputeFundsReinstatedEvent`, `V1ChargeDisputeFundsWithdrawnEvent`, and `V1ChargeDisputeUpdatedEvent` with related object `Dispute`
  * Remove support for thin events `V1ChargeRefundUpdatedEvent`, `V1RefundCreatedEvent`, `V1RefundFailedEvent`, and `V1RefundUpdatedEvent` with related object `Refund`
  * Remove support for thin events `V1CheckoutSessionAsyncPaymentFailedEvent`, `V1CheckoutSessionAsyncPaymentSucceededEvent`, `V1CheckoutSessionCompletedEvent`, and `V1CheckoutSessionExpiredEvent` with related object `Checkout.Session`
  * Remove support for thin events `V1ClimateOrderCanceledEvent`, `V1ClimateOrderCreatedEvent`, `V1ClimateOrderDelayedEvent`, `V1ClimateOrderDeliveredEvent`, and `V1ClimateOrderProductSubstitutedEvent` with related object `Climate.Order`
  * Remove support for thin events `V1ClimateProductCreatedEvent` and `V1ClimateProductPricingUpdatedEvent` with related object `Climate.Product`
  * Remove support for thin events `V1CouponCreatedEvent`, `V1CouponDeletedEvent`, and `V1CouponUpdatedEvent` with related object `Coupon`
  * Remove support for thin events `V1CreditNoteCreatedEvent`, `V1CreditNoteUpdatedEvent`, and `V1CreditNoteVoidedEvent` with related object `CreditNote`
  * Remove support for thin events `V1CustomerCreatedEvent`, `V1CustomerDeletedEvent`, and `V1CustomerUpdatedEvent` with related object `Customer`
  * Remove support for thin events `V1CustomerSubscriptionCreatedEvent`, `V1CustomerSubscriptionDeletedEvent`, `V1CustomerSubscriptionPausedEvent`, `V1CustomerSubscriptionPendingUpdateAppliedEvent`, `V1CustomerSubscriptionPendingUpdateExpiredEvent`, `V1CustomerSubscriptionResumedEvent`, `V1CustomerSubscriptionTrialWillEndEvent`, and `V1CustomerSubscriptionUpdatedEvent` with related object `Subscription`
  * Remove support for thin events `V1CustomerTaxIdCreatedEvent`, `V1CustomerTaxIdDeletedEvent`, and `V1CustomerTaxIdUpdatedEvent` with related object `TaxId`
  * Remove support for thin event `V1FileCreatedEvent` with related object `File`
  * Remove support for thin events `V1FinancialConnectionsAccountCreatedEvent`, `V1FinancialConnectionsAccountDeactivatedEvent`, `V1FinancialConnectionsAccountDisconnectedEvent`, `V1FinancialConnectionsAccountReactivatedEvent`, `V1FinancialConnectionsAccountRefreshedBalanceEvent`, `V1FinancialConnectionsAccountRefreshedOwnershipEvent`, and `V1FinancialConnectionsAccountRefreshedTransactionsEvent` with related object `FinancialConnections.Account`
  * Remove support for thin events `V1IdentityVerificationSessionCanceledEvent`, `V1IdentityVerificationSessionCreatedEvent`, `V1IdentityVerificationSessionProcessingEvent`, `V1IdentityVerificationSessionRedactedEvent`, `V1IdentityVerificationSessionRequiresInputEvent`, and `V1IdentityVerificationSessionVerifiedEvent` with related object `Identity.VerificationSession`
  * Remove support for thin events `V1InvoiceCreatedEvent`, `V1InvoiceDeletedEvent`, `V1InvoiceFinalizationFailedEvent`, `V1InvoiceFinalizedEvent`, `V1InvoiceMarkedUncollectibleEvent`, `V1InvoiceOverdueEvent`, `V1InvoiceOverpaidEvent`, `V1InvoicePaidEvent`, `V1InvoicePaymentActionRequiredEvent`, `V1InvoicePaymentFailedEvent`, `V1InvoicePaymentSucceededEvent`, `V1InvoiceSentEvent`, `V1InvoiceUpcomingEvent`, `V1InvoiceUpdatedEvent`, `V1InvoiceVoidedEvent`, and `V1InvoiceWillBeDueEvent` with related object `Invoice`
  * Remove support for thin event `V1InvoicePaymentPaidEvent` with related object `InvoicePayment`
  * Remove support for thin events `V1InvoiceitemCreatedEvent` and `V1InvoiceitemDeletedEvent` with related object `InvoiceItem`
  * Remove support for thin events `V1IssuingAuthorizationCreatedEvent`, `V1IssuingAuthorizationRequestEvent`, and `V1IssuingAuthorizationUpdatedEvent` with related object `Issuing.Authorization`
  * Remove support for thin events `V1IssuingCardCreatedEvent` and `V1IssuingCardUpdatedEvent` with related object `Issuing.Card`
  * Remove support for thin events `V1IssuingCardholderCreatedEvent` and `V1IssuingCardholderUpdatedEvent` with related object `Issuing.Cardholder`
  * Remove support for thin events `V1IssuingDisputeClosedEvent`, `V1IssuingDisputeCreatedEvent`, `V1IssuingDisputeFundsReinstatedEvent`, `V1IssuingDisputeFundsRescindedEvent`, `V1IssuingDisputeSubmittedEvent`, and `V1IssuingDisputeUpdatedEvent` with related object `Issuing.Dispute`
  * Remove support for thin events `V1IssuingPersonalizationDesignActivatedEvent`, `V1IssuingPersonalizationDesignDeactivatedEvent`, `V1IssuingPersonalizationDesignRejectedEvent`, and `V1IssuingPersonalizationDesignUpdatedEvent` with related object `Issuing.PersonalizationDesign`
  * Remove support for thin events `V1IssuingTokenCreatedEvent` and `V1IssuingTokenUpdatedEvent` with related object `Issuing.Token`
  * Remove support for thin events `V1IssuingTransactionCreatedEvent`, `V1IssuingTransactionPurchaseDetailsReceiptUpdatedEvent`, and `V1IssuingTransactionUpdatedEvent` with related object `Issuing.Transaction`
  * Remove support for thin event `V1MandateUpdatedEvent` with related object `Mandate`
  * Remove support for thin events `V1PaymentIntentAmountCapturableUpdatedEvent`, `V1PaymentIntentCanceledEvent`, `V1PaymentIntentCreatedEvent`, `V1PaymentIntentPartiallyFundedEvent`, `V1PaymentIntentPaymentFailedEvent`, `V1PaymentIntentProcessingEvent`, `V1PaymentIntentRequiresActionEvent`, and `V1PaymentIntentSucceededEvent` with related object `PaymentIntent`
  * Remove support for thin events `V1PaymentLinkCreatedEvent` and `V1PaymentLinkUpdatedEvent` with related object `PaymentLink`
  * Remove support for thin events `V1PaymentMethodAttachedEvent`, `V1PaymentMethodAutomaticallyUpdatedEvent`, `V1PaymentMethodDetachedEvent`, and `V1PaymentMethodUpdatedEvent` with related object `PaymentMethod`
  * Remove support for thin events `V1PayoutCanceledEvent`, `V1PayoutCreatedEvent`, `V1PayoutFailedEvent`, `V1PayoutPaidEvent`, `V1PayoutReconciliationCompletedEvent`, and `V1PayoutUpdatedEvent` with related object `Payout`
  * Remove support for thin events `V1PersonCreatedEvent`, `V1PersonDeletedEvent`, and `V1PersonUpdatedEvent` with related object `Person`
  * Remove support for thin events `V1PlanCreatedEvent`, `V1PlanDeletedEvent`, and `V1PlanUpdatedEvent` with related object `Plan`
  * Remove support for thin events `V1PriceCreatedEvent`, `V1PriceDeletedEvent`, and `V1PriceUpdatedEvent` with related object `Price`
  * Remove support for thin events `V1ProductCreatedEvent`, `V1ProductDeletedEvent`, and `V1ProductUpdatedEvent` with related object `Product`
  * Remove support for thin events `V1PromotionCodeCreatedEvent` and `V1PromotionCodeUpdatedEvent` with related object `PromotionCode`
  * Remove support for thin events `V1QuoteAcceptedEvent`, `V1QuoteCanceledEvent`, `V1QuoteCreatedEvent`, and `V1QuoteFinalizedEvent` with related object `Quote`
  * Remove support for thin events `V1RadarEarlyFraudWarningCreatedEvent` and `V1RadarEarlyFraudWarningUpdatedEvent` with related object `Radar.EarlyFraudWarning`
  * Remove support for thin events `V1ReviewClosedEvent` and `V1ReviewOpenedEvent` with related object `Review`
  * Remove support for thin events `V1SetupIntentCanceledEvent`, `V1SetupIntentCreatedEvent`, `V1SetupIntentRequiresActionEvent`, `V1SetupIntentSetupFailedEvent`, and `V1SetupIntentSucceededEvent` with related object `SetupIntent`
  * Remove support for thin event `V1SigmaScheduledQueryRunCreatedEvent` with related object `Sigma.ScheduledQueryRun`
  * Remove support for thin events `V1SourceCanceledEvent`, `V1SourceChargeableEvent`, `V1SourceFailedEvent`, and `V1SourceRefundAttributesRequiredEvent` with related object `Source`
  * Remove support for thin events `V1SubscriptionScheduleAbortedEvent`, `V1SubscriptionScheduleCanceledEvent`, `V1SubscriptionScheduleCompletedEvent`, `V1SubscriptionScheduleCreatedEvent`, `V1SubscriptionScheduleExpiringEvent`, `V1SubscriptionScheduleReleasedEvent`, and `V1SubscriptionScheduleUpdatedEvent` with related object `SubscriptionSchedule`
  * Remove support for thin events `V1TaxRateCreatedEvent` and `V1TaxRateUpdatedEvent` with related object `TaxRate`
  * Remove support for thin events `V1TerminalReaderActionFailedEvent`, `V1TerminalReaderActionSucceededEvent`, and `V1TerminalReaderActionUpdatedEvent` with related object `Terminal.Reader`
  * Remove support for thin events `V1TestHelpersTestClockAdvancingEvent`, `V1TestHelpersTestClockCreatedEvent`, `V1TestHelpersTestClockDeletedEvent`, `V1TestHelpersTestClockInternalFailureEvent`, and `V1TestHelpersTestClockReadyEvent` with related object `TestHelpers.TestClock`
  * Remove support for thin events `V1TopupCanceledEvent`, `V1TopupCreatedEvent`, `V1TopupFailedEvent`, `V1TopupReversedEvent`, and `V1TopupSucceededEvent` with related object `Topup`
  * Remove support for thin events `V1TransferCreatedEvent`, `V1TransferReversedEvent`, and `V1TransferUpdatedEvent` with related object `Transfer`

## <a id="20-1-0-alpha-1"></a>20.1.0-alpha.1 - 2025-11-18
This release changes the pinned API version to `2025-11-17.preview`.

* [#2504](https://github.com/stripe/stripe-node/pull/2504) Update generated code for private-preview <!-- .hark/changes/2025-11-17_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resources `BalanceTransfer` and `Radar.AccountEvaluation`
  * Add support for `create` method on resource `BalanceTransfer`
  * Add support for `create`, `retrieve`, and `update` methods on resource `Radar.AccountEvaluation`
  * Add support for `specified_commercial_transactions_act_url` on `Account.business_profile`, `AccountCreateParams.business_profile`, and `AccountUpdateParams.business_profile`
  * Add support for `paypay_payments` on `Account.settings`, `AccountCreateParams.settings`, and `AccountUpdateParams.settings`
  * Change `Tax.Association.tax_transaction_attempts` to be required
  * Change type of `Billing.Analytics.MeterUsageRetrieveParams.meters[].dimension_filters` from `string` to `array(string)`
  * Change type of `Billing.Analytics.MeterUsageRetrieveParams.meters[].tenant_filters` from `string` to `array(string)`
  * Add support for `payment_method_configuration` on `BillingPortal.Configuration.features.payment_method_update`
  * Add support for `car_rental_data`, `flight_data`, and `lodging_data` on `ChargeCaptureParams.payment_details`, `ChargeUpdateParams.payment_details`, `PaymentIntentCaptureParams.payment_details`, `PaymentIntentConfirmParams.payment_details`, `PaymentIntentCreateParams.payment_details`, and `PaymentIntentUpdateParams.payment_details`
  * Add support for `transaction_id` on `Charge.payment_method_details.ideal`, `PaymentAttemptRecord.payment_method_details.ideal`, and `PaymentRecord.payment_method_details.ideal`
  * Add support for new value `finom` on enums `Charge.payment_method_details.ideal.bank`, `ConfirmationToken.payment_method_preview.ideal.bank`, `ConfirmationTokenCreateParams.testHelpers.payment_method_data.ideal.bank`, `PaymentAttemptRecord.payment_method_details.ideal.bank`, `PaymentIntentConfirmParams.payment_method_data.ideal.bank`, `PaymentIntentCreateParams.payment_method_data.ideal.bank`, `PaymentIntentUpdateParams.payment_method_data.ideal.bank`, `PaymentMethod.ideal.bank`, `PaymentMethodCreateParams.ideal.bank`, `PaymentRecord.payment_method_details.ideal.bank`, `SetupAttempt.payment_method_details.ideal.bank`, `SetupIntentConfirmParams.payment_method_data.ideal.bank`, `SetupIntentCreateParams.payment_method_data.ideal.bank`, and `SetupIntentUpdateParams.payment_method_data.ideal.bank`
  * Add support for new value `FNOMNL22` on enums `Charge.payment_method_details.ideal.bic`, `ConfirmationToken.payment_method_preview.ideal.bic`, `PaymentAttemptRecord.payment_method_details.ideal.bic`, `PaymentMethod.ideal.bic`, `PaymentRecord.payment_method_details.ideal.bic`, and `SetupAttempt.payment_method_details.ideal.bic`
  * Add support for new value `tokenized_account_number_deactivated` on enums `ConfirmationToken.payment_method_preview.us_bank_account.status_details.blocked.reason` and `PaymentMethod.us_bank_account.status_details.blocked.reason`
  * Add support for `created` on `CustomerListCustomerBalanceTransactionsParams` and `InvoicePaymentListParams`
  * Add support for new values `capital.financing_offer.accepted_other_offer`, `financial_connections.account.account_numbers_updated`, and `financial_connections.account.upcoming_account_number_expiry` on enum `Event.type`
  * Add support for `account_numbers` on `FinancialConnections.Account`
  * Change type of `FinancialConnections.Session.client_secret` from `string` to `string | null`
  * Add support for `fraud_risk` on `Issuing.AuthorizationCreateParams.testHelpers.risk_assessment`
  * Add support for `latest_fraud_warning` on `Issuing.Card`
  * Add support for `supplementary_purchase_data` on `OrderCreateParams.payment.settings.payment_method_options.klarna`, `OrderUpdateParams.payment.settings.payment_method_options.klarna`, `PaymentIntentConfirmParams.payment_method_options.klarna`, `PaymentIntentCreateParams.payment_method_options.klarna`, and `PaymentIntentUpdateParams.payment_method_options.klarna`
  * Add support for `capture_method` on `PaymentIntent.payment_method_options.card_present`, `PaymentIntentConfirmParams.payment_method_options.card_present`, `PaymentIntentCreateParams.payment_method_options.card_present`, and `PaymentIntentUpdateParams.payment_method_options.card_present`
  * Add support for `allow_redisplay` and `customer_account` on `PaymentMethodListParams`
  * Add support for `mb_way` and `twint` on `Refund.destination_details`
  * Change type of `SubscriptionScheduleUpdateParams.billing_schedules` from `array(billing_schedules_update_params)` to `emptyable(array(billing_schedules_update_params))`
  * Add support for new values `capital.financing_offer.accepted_other_offer`, `financial_connections.account.account_numbers_updated`, and `financial_connections.account.upcoming_account_number_expiry` on enums `WebhookEndpointCreateParams.enabled_events` and `WebhookEndpointUpdateParams.enabled_events`
  * Add support for new value `2025-11-17.clover` on enum `WebhookEndpointCreateParams.api_version`
  * Add support for snapshot events `FinancialConnectionsAccountAccountNumbersUpdatedEvent` and `FinancialConnectionsAccountUpcomingAccountNumberExpiryEvent` with resource `FinancialConnections.Account`
* [#2505](https://github.com/stripe/stripe-node/pull/2505) Update generated code for private-preview <!-- .hark/changes/2025-11-18_stripe-openapi_update-generated-code.change.md -->
  * Add support for `billing_schedules_actions` on `InvoiceCreatePreviewParams.schedule_details.amendments[]` and `SubscriptionScheduleAmendParams.amendments[]`

## <a id="19-4-0-alpha-2"></a>19.4.0-alpha.2 - 2025-11-13
This release changes the pinned API version to `2025-10-29.preview`.

* [#2494](https://github.com/stripe/stripe-node/pull/2494) Update generated code for private-preview <!-- .hark/changes/2025-11-12_stripe-openapi_update-generated-code.change.md -->
  * Remove support for resource `V2.Tax.AutomaticRule`
  * Remove support for `create`, `deactivate`, `find`, `retrieve`, and `update` methods on resource `V2.Tax.AutomaticRule`
  * Add support for `self_reported_income` and `self_reported_monthly_housing_payment` on `AccountCreateParams.individual`, `AccountCreatePersonParams`, `AccountUpdateParams.individual`, `AccountUpdatePersonParams`, `Person`, `TokenCreateParams.account.individual`, and `TokenCreateParams.person`
  * Add support for new values `amendment_end`, `line_ends_at`, `schedule_end`, and `upcoming_invoice` on enums `InvoiceCreatePreviewParams.subscription_details.billing_schedules[].bill_until.type`, `Subscription.billing_schedules[].bill_until.type`, `SubscriptionCreateParams.billing_schedules[].bill_until.type`, and `SubscriptionUpdateParams.billing_schedules[].bill_until.type`
  * Add support for `billing_schedules` and `phase_effective_at` on `Quote.subscription_data_overrides[]`, `Quote.subscription_data`, `QuoteCreateParams.subscription_data_overrides[]`, `QuoteCreateParams.subscription_data`, `QuoteUpdateParams.subscription_data_overrides[]`, and `QuoteUpdateParams.subscription_data`
  * Add support for `bill_from` on `Subscription.billing_schedules[]`
  * Add support for `amendment_end` and `line_ends_at` on `Subscription.billing_schedules[].bill_until`
* [#2501](https://github.com/stripe/stripe-node/pull/2501) Update generated code for private-preview <!-- .hark/changes/2025-11-13_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resource `Issuing.Program`
  * Add support for `create`, `list`, `retrieve`, and `update` methods on resource `Issuing.Program`
  * Add support for `schedule` on `Discount`
  * Add support for `applicable_fees` on `DelegatedCheckout.RequestedSession.total_details`
  * Add support for `schedule_details` on `Invoice.parent`, `InvoiceItem.parent`, `InvoiceLineItem.parent`, and `QuotePreviewInvoice.parent`
  * Add support for new value `schedule_details` on enum `InvoiceItem.parent.type`
  * Add support for `billing_schedules` on `InvoiceCreatePreviewParams.schedule_details`, `QuotePreviewSubscriptionSchedule`, `SubscriptionScheduleCreateParams`, `SubscriptionScheduleUpdateParams`, and `SubscriptionSchedule`
  * Add support for new value `schedule_details` on enums `Invoice.parent.type` and `QuotePreviewInvoice.parent.type`
  * Add support for new value `schedule_details` on enum `InvoiceLineItem.parent.type`
  * Add support for `latest_invoice` on `QuotePreviewSubscriptionSchedule` and `SubscriptionSchedule`
  * Add support for `phase_effective_at` on `QuotePreviewSubscriptionSchedule.default_settings`, `SubscriptionSchedule.default_settings`, `SubscriptionScheduleCreateParams.default_settings`, and `SubscriptionScheduleUpdateParams.default_settings`

## <a id="19-4-0-alpha-1"></a>19.4.0-alpha.1 - 2025-11-06
* [#2489](https://github.com/stripe/stripe-node/pull/2489) Update generated code for private-preview <!-- .hark/changes/2025-11-06_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resources `TransitBalance`, `V2.Reporting.ReportRun`, `V2.Reporting.Report`
  * Add support for `create` and `retrieve` methods on resource `V2.Reporting.ReportRun`
  * Add support for `retrieve` method on resource `V2.Reporting.Report`
  * Add support for `create` and `refill` test helper methods on resource `Capital.FinancingOffer`
  * Add support for `allocated_funds` on `Charge`, `PaymentIntentConfirmParams`, `PaymentIntentCreateParams`, and `PaymentIntentUpdateParams`
  * Add support for thin events `V2ReportingReportRunCreatedEvent`, `V2ReportingReportRunFailedEvent`, `V2ReportingReportRunSucceededEvent`, and `V2ReportingReportRunUpdatedEvent` with related object `V2.Reporting.ReportRun`

## <a id="19-3-0-alpha-2"></a>19.3.0-alpha.2 - 2025-10-30
* [#2484](https://github.com/stripe/stripe-node/pull/2484) Update generated code for private-preview <!-- .hark/changes/2025-10-30_stripe-openapi_update-generated-code.change.md -->
  * Change `DelegatedCheckout.RequestedSessionUpdateParams.line_item_details[].quantity` to be required
  * Add support for `payment_method_preview` on `DelegatedCheckout.RequestedSession`
  * Add support for `order_id` on `DelegatedCheckout.RequestedSession.order_details`
  * Add support for `lead` on `V2.Core.Account.configuration.card_creator.capabilities.commercial`, `V2.Core.Account.identity.attestations.terms_of_service.card_creator.commercial`, `V2.Core.AccountCreateParams.configuration.card_creator.capabilities.commercial`, `V2.Core.AccountCreateParams.identity.attestations.terms_of_service.card_creator.commercial`, `V2.Core.AccountUpdateParams.configuration.card_creator.capabilities.commercial`, and `V2.Core.AccountUpdateParams.identity.attestations.terms_of_service.card_creator.commercial`
  * Add support for `global_account_holder` on `V2.Core.Account.identity.attestations.terms_of_service.card_creator.commercial`, `V2.Core.AccountCreateParams.identity.attestations.terms_of_service.card_creator.commercial`, and `V2.Core.AccountUpdateParams.identity.attestations.terms_of_service.card_creator.commercial`
  * Add support for new value `commercial.lead.prepaid_card` on enum `V2.Core.Account.requirements.entries[].impact.restricts_capabilities[].capability`
  * Add support for new value `commercial.lead.prepaid_card` on enum `EventsV2CoreAccountIncludingConfigurationCardCreatorCapabilityStatusUpdatedEvent.updated_capability`

## <a id="19-3-0-alpha-1"></a>19.3.0-alpha.1 - 2025-10-29
* [#2476](https://github.com/stripe/stripe-node/pull/2476) Update generated code for private-preview <!-- .hark/changes/2025-10-29_stripe-openapi_update-generated-code.change.md -->
  * Add support for `report_refund` method on resource `PaymentRecord`
  * Add support for `representative_declaration` on `Account.company`, `AccountCreateParams.company`, `AccountUpdateParams.company`, and `TokenCreateParams.account.company`
  * Add support for new value `verification_data_not_found` on enums `Account.future_requirements.errors[].code`, `Account.requirements.errors[].code`, `BankAccount.future_requirements.errors[].code`, `BankAccount.requirements.errors[].code`, `Capability.future_requirements.errors[].code`, `Capability.requirements.errors[].code`, `Person.future_requirements.errors[].code`, and `Person.requirements.errors[].code`
  * Add support for `tenants` on `Billing.Analytics.MeterUsageRow`
  * Add support for `transfer` on `ApplicationFee.fee_source`
  * Add support for new value `transfer` on enum `ApplicationFee.fee_source.type`
  * Add support for `transit_balances_total` on `Balance`
  * Add support for new value `transit` on enum `BalanceTransaction.balance_type`
  * Add support for `tenant_group_by_keys` on `Billing.Analytics.MeterUsageRetrieveParams.meters[]`
  * Change `Billing.CreditGrantCreateParams.category` to be optional
  * Add support for `payment_method_configuration` on `BillingPortal.ConfigurationCreateParams.features.payment_method_update` and `BillingPortal.ConfigurationUpdateParams.features.payment_method_update`
  * Add support for new value `solana` on enums `Charge.payment_method_details.crypto.network`, `PaymentAttemptRecord.payment_method_details.crypto.network`, and `PaymentRecord.payment_method_details.crypto.network`
  * Add support for `payment_portal_url` on `Charge.payment_method_details.rechnung`, `PaymentAttemptRecord.payment_method_details.rechnung`, and `PaymentRecord.payment_method_details.rechnung`
  * Add support for `twint` on `Checkout.Session.payment_method_options` and `Checkout.SessionCreateParams.payment_method_options`
  * Add support for new value `custom` on enums `ConfirmationToken.payment_method_preview.type` and `PaymentMethod.type`
  * Change `CreditNote.refunds[].payment_record_refund` to be required
  * Change `CreditNote.refunds[].type` to be required
  * Add support for `customer_sheet`, `mobile_payment_element`, and `tax_id_element` on `CustomerSession.components` and `CustomerSessionCreateParams.components`
  * Add support for new value `custom` on enums `CustomerListPaymentMethodsParams.type`, `PaymentMethodCreateParams.type`, and `PaymentMethodListParams.type`
  * Add support for `provider` on `Customer.tax`
  * Remove support for `risk_details` on `DelegatedCheckout.RequestedSessionCreateParams`
  * Add support for `risk_details` on `DelegatedCheckout.RequestedSessionConfirmParams`
  * Add support for new value `platform_terms_of_service` on enums `File.purpose` and `FileListParams.purpose`
  * Add support for new value `platform_terms_of_service` on enum `FileCreateParams.purpose`
  * Add support for `starting_after` on `PaymentAttemptRecordListParams`
  * Add support for `reference` on `PaymentIntentAmountDetailsLineItem.payment_method_options.klarna`, `PaymentIntentCaptureParams.amount_details.line_items[].payment_method_options.klarna`, `PaymentIntentConfirmParams.amount_details.line_items[].payment_method_options.klarna`, `PaymentIntentCreateParams.amount_details.line_items[].payment_method_options.klarna`, `PaymentIntentIncrementAuthorizationParams.amount_details.line_items[].payment_method_options.klarna`, and `PaymentIntentUpdateParams.amount_details.line_items[].payment_method_options.klarna`
  * Add support for `allocated_funds` on `PaymentIntent`
  * Change `PaymentIntent.payment_details.customer_reference` to be required
  * Change `PaymentIntent.payment_details.order_reference` to be required
  * Add support for `subscription_reference` on `PaymentIntentAmountDetailsLineItem.payment_method_options.klarna`
  * Add support for `name_collection` on `PaymentLinkCreateParams`, `PaymentLinkUpdateParams`, and `PaymentLink`
  * Add support for `crypto` on `PaymentMethodConfigurationCreateParams`, `PaymentMethodConfigurationUpdateParams`, `PaymentMethodConfiguration`, and `Refund.destination_details`
  * Add support for `mb_way` on `PaymentMethodConfigurationCreateParams`, `PaymentMethodConfigurationUpdateParams`, and `PaymentMethodConfiguration`
  * Add support for `custom` on `PaymentMethodCreateParams` and `PaymentMethod`
  * Add support for `excluded_payment_method_types` on `SetupIntentCreateParams`, `SetupIntentUpdateParams`, and `SetupIntent`
  * Change `SetupIntent.flow_directions` to be optional
  * Add support for `tw` on `Tax.Registration.country_options` and `Tax.RegistrationCreateParams.country_options`
  * Add support for `gip` on `Terminal.Configuration.tipping`, `Terminal.ConfigurationCreateParams.tipping`, and `Terminal.ConfigurationUpdateParams.tipping`
  * Add support for `last_seen_at` on `Terminal.Reader`
  * Add support for `application_fee_amount` on `TransferCreateParams` and `Transfer`
  * Add support for `application_fee` on `Transfer`
  * Add support for new value `2025-10-29.clover` on enum `WebhookEndpointCreateParams.api_version`
  * Add support for `high_risk_activities_description`, `high_risk_activities`, `money_services_description`, `operates_in_prohibited_countries`, `participates_in_regulated_activity`, `purpose_of_funds_description`, `purpose_of_funds`, `regulated_activity`, `source_of_funds_description`, and `source_of_funds` on `V2.Core.Account.configuration.storer`, `V2.Core.AccountCreateParams.configuration.storer`, and `V2.Core.AccountUpdateParams.configuration.storer`
  * Add support for `crypto_wallets` on `V2.Core.Account.configuration.storer.capabilities.financial_addresses`, `V2.Core.Account.configuration.storer.capabilities.outbound_payments`, `V2.Core.Account.configuration.storer.capabilities.outbound_transfers`, `V2.Core.AccountCreateParams.configuration.storer.capabilities.financial_addresses`, `V2.Core.AccountCreateParams.configuration.storer.capabilities.outbound_payments`, `V2.Core.AccountCreateParams.configuration.storer.capabilities.outbound_transfers`, `V2.Core.AccountUpdateParams.configuration.storer.capabilities.financial_addresses`, `V2.Core.AccountUpdateParams.configuration.storer.capabilities.outbound_payments`, and `V2.Core.AccountUpdateParams.configuration.storer.capabilities.outbound_transfers`
  * Add support for `usdc` on `V2.Core.Account.configuration.storer.capabilities.holds_currencies`, `V2.Core.AccountCreateParams.configuration.storer.capabilities.holds_currencies`, and `V2.Core.AccountUpdateParams.configuration.storer.capabilities.holds_currencies`
  * Add support for `crypto_storer` on `V2.Core.Account.identity.attestations.terms_of_service` and `V2.Core.AccountCreateParams.identity.attestations.terms_of_service`
  * Add support for `compliance_screening_description` on `V2.Core.Account.identity.business_details`, `V2.Core.AccountCreateParams.identity.business_details`, and `V2.Core.AccountUpdateParams.identity.business_details`
  * Add support for `external_amount` on `V2.MoneyManagement.ReceivedCredit` and `V2.MoneyManagement.ReceivedDebit`
  * Add support for error code `payment_intent_rate_limit_exceeded` on `Invoice.last_finalization_error`, `PaymentIntent.last_payment_error`, `QuotePreviewInvoice.last_finalization_error`, `SetupAttempt.setup_error`, `SetupIntent.last_setup_error`, and `StripeError`

## <a id="19-2-0-alpha-4"></a>19.2.0-alpha.4 - 2025-10-23
* [#2471](https://github.com/stripe/stripe-node/pull/2471) Update generated code for private-preview <!-- .hark/changes/2025-10-23_ramya_update-generated-code.change.md -->
  * Add support for new resource `V2.Billing.PricingPlanSubscriptionComponents`
  * Add support for `retrieve` method on resource `V2.Billing.PricingPlanSubscriptionComponents`
  * Add support for `dimension_payload_keys` on `Billing.MeterCreateParams` and `Billing.Meter`
  * Add support for `dimension_filters` and `dimension_group_by_keys` on `Billing.MeterListMeterEventSummariesParams`
  * Add support for `dimensions` on `Billing.MeterEventSummary`
  * Add support for `fulfillment_details` and `payment_method_data` on `DelegatedCheckout.RequestedSessionCreateParams` and `DelegatedCheckout.RequestedSessionUpdateParams`
  * Add support for `line_item_details`, `metadata`, `payment_method`, and `shared_metadata` on `DelegatedCheckout.RequestedSessionCreateParams`, `DelegatedCheckout.RequestedSessionUpdateParams`, and `DelegatedCheckout.RequestedSession`
  * Add support for `currency`, `customer`, and `risk_details` on `DelegatedCheckout.RequestedSessionCreateParams`
  * Add support for `seller_details` and `setup_future_usage` on `DelegatedCheckout.RequestedSessionCreateParams` and `DelegatedCheckout.RequestedSession`
  * Add support for `amount_subtotal`, `amount_total`, `created_at`, `expires_at`, `order_details`, `shared_payment_issued_token`, `status`, `total_details`, and `updated_at` on `DelegatedCheckout.RequestedSession`
  * Add support for `address`, `email`, `fulfillment_options`, `name`, `phone`, and `selected_fulfillment_option` on `DelegatedCheckout.RequestedSession.fulfillment_details`
  * Add support for new values `billie`, `crypto`, `kr_card`, `kriya`, `mb_way`, `mondu`, `ng_bank_transfer`, `ng_bank`, `ng_card`, `ng_market`, `ng_ussd`, `ng_wallet`, `payco`, `paypay`, `rechnung`, `samsung_pay`, `satispay`, `scalapay`, `sequra`, `sunbit`, `us_bank_account`, and `vipps` on enums `EventsV2CoreHealthAuthorizationRateDropFiringEvent.impact.payment_method_type`, `EventsV2CoreHealthAuthorizationRateDropResolvedEvent.impact.payment_method_type`, `EventsV2CoreHealthPaymentMethodErrorFiringEvent.impact.payment_method_type`, and `EventsV2CoreHealthPaymentMethodErrorResolvedEvent.impact.payment_method_type`

## <a id="19-2-0-alpha-3"></a>19.2.0-alpha.3 - 2025-10-17
* [#2463](https://github.com/stripe/stripe-node/pull/2463) Update generated code for private-preview <!-- .hark/changes/2025-10-17_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resources `DelegatedCheckout.RequestedSession` and `Identity.BlocklistEntry`
  * Add support for `confirm`, `create`, `expire`, `retrieve`, and `update` methods on resource `DelegatedCheckout.RequestedSession`
  * Add support for `create`, `disable`, `list`, and `retrieve` methods on resource `Identity.BlocklistEntry`
  * Add support for `blocked_by_entry` on `Identity.VerificationReport.document`, `Identity.VerificationReport.selfie`, and `Identity.VerificationReportListParams`

## <a id="19-2-0-alpha-2"></a>19.2.0-alpha.2 - 2025-10-09
* [#2449](https://github.com/stripe/stripe-node/pull/2449) Update changelog for private preview <!-- .hark/changes/2025-10-05_ramya_update-changelog-private.change.md -->
* [#2457](https://github.com/stripe/stripe-node/pull/2457) Update generated code for private-preview <!-- .hark/changes/2025-10-09_stripe-openapi_update-generated-code.change.md -->
  * Add support for new resource `PaymentMethodBalance`
  * Add support for `check_balance` method on resource `PaymentMethod`
  * Add support for `benefits` on `Card`, `Charge.payment_method_details.card`, `ConfirmationToken.payment_method_preview.card`, and `PaymentMethod.card`
  * Add support for `benefit` on `PaymentIntent.payment_details`, `PaymentIntentConfirmParams.payment_details`, `PaymentIntentCreateParams.payment_details`, and `PaymentIntentUpdateParams.payment_details`
  * Add support for `setup_details` on `SetupIntentConfirmParams`, `SetupIntentCreateParams`, `SetupIntentUpdateParams`, and `SetupIntent`
  * Add support for new value `card_creator` on enums `V2.Core.Account.applied_configurations` and `V2.Core.AccountCloseParams.applied_configurations`
  * Add support for `card_creator` on `V2.Core.Account.configuration`, `V2.Core.Account.identity.attestations.terms_of_service`, `V2.Core.AccountCreateParams.configuration`, `V2.Core.AccountCreateParams.identity.attestations.terms_of_service`, `V2.Core.AccountUpdateParams.configuration`, and `V2.Core.AccountUpdateParams.identity.attestations.terms_of_service`
  * Add support for new values `commercial.celtic.charge_card`, `commercial.celtic.spend_card`, `commercial.cross_river_bank.charge_card`, `commercial.cross_river_bank.spend_card`, `commercial.stripe.charge_card`, and `commercial.stripe.prepaid_card` on enum `V2.Core.Account.requirements.entries[].impact.restricts_capabilities[].capability`
  * Add support for new value `card_creator` on enum `V2.Core.Account.requirements.entries[].impact.restricts_capabilities[].configuration`
  * Add support for new value `configuration.card_creator` on enums `V2.Core.AccountCreateParams.include`, `V2.Core.AccountRetrieveParams.include`, and `V2.Core.AccountUpdateParams.include`
  * Add support for thin events `V2CoreAccountIncludingConfigurationCardCreatorCapabilityStatusUpdatedEvent` and `V2CoreAccountIncludingConfigurationCardCreatorUpdatedEvent` with related object `V2.Core.Account`
  * Remove support for thin events `V1CustomerDiscountCreatedEvent`, `V1CustomerDiscountDeletedEvent`, and `V1CustomerDiscountUpdatedEvent` with related object `Discount`

## <a id="19-2-0-alpha-1"></a>19.2.0-alpha.1 - 2025-10-03
* Contains bug fixes and improvements from [v19.1.0](https://github.com/stripe/stripe-node/blob/master/CHANGELOG.md#1910---2025-10-03). <!-- .hark/changes/2025-10-03_unknown_contains-bug-fixes.change.md -->

## <a id="19-1-0-alpha-1"></a>19.1.0-alpha.1 - 2025-10-01
This release changes the pinned API version to `2025-09-30.preview`.

It is built on top of SDK version 19.0.0 and 19.1.0-beta.1 which contain breaking changes. Please review the changelog for these versions if upgrading from older SDK versions.

* ⚠️ [#2417](https://github.com/stripe/stripe-node/pull/2417) parseThinEvent__experimental is no longer needed <!-- .hark/changes/2025-09-25_ramya_parsethineve-longer-needed.change.md -->
  * ⚠️ Remove the `StripeClient.parseThinEvent__experimental` and `PushedThinEvent` classes. They've been replaced with `StripeClient.parseEventNotification` and the *`EventNotification` classes respectively.
* [#2419](https://github.com/stripe/stripe-node/pull/2419) Update generated code for private-preview <!-- .hark/changes/2025-09-25_stripe-openapi_update-generated-code.change.md -->
  * Add support for `paypay_payments` on `Account.capabilities`, `AccountCreateParams.capabilities`, and `AccountUpdateParams.capabilities`
  * Remove support for values `saturday` and `sunday` from enums `Account.settings.payouts.schedule.weekly_payout_days`, `AccountCreateParams.settings.payouts.schedule.weekly_payout_days`, `AccountUpdateParams.settings.payouts.schedule.weekly_payout_days`
  * Add support for `credit_grants` on `Billing.AlertCreateParams.credit_balance_threshold.filters[]`
  * Add support for `paypay` on `Charge.payment_method_details`, `ConfirmationToken.payment_method_preview`, `ConfirmationTokenCreateParams.testHelpers.payment_method_data`, `PaymentIntent.payment_method_options`, `PaymentIntentConfirmParams.payment_method_data`, `PaymentIntentConfirmParams.payment_method_options`, `PaymentIntentCreateParams.payment_method_data`, `PaymentIntentCreateParams.payment_method_options`, `PaymentIntentUpdateParams.payment_method_data`, `PaymentIntentUpdateParams.payment_method_options`, `PaymentMethodConfigurationCreateParams`, `PaymentMethodConfigurationUpdateParams`, `PaymentMethodConfiguration`, `PaymentMethodCreateParams`, `PaymentMethod`, `SetupIntentConfirmParams.payment_method_data`, `SetupIntentCreateParams.payment_method_data`, and `SetupIntentUpdateParams.payment_method_data`
  * Add support for `location` and `reader` on `Charge.payment_method_details.paynow`
  * Add support for new value `paypay` on enum `Checkout.SessionCreateParams.payment_method_types`
  * Add support for new value `paypay` on enums `ConfirmationTokenCreateParams.testHelpers.payment_method_data.type`, `PaymentIntentConfirmParams.payment_method_data.type`, `PaymentIntentCreateParams.payment_method_data.type`, `PaymentIntentUpdateParams.payment_method_data.type`, `SetupIntentConfirmParams.payment_method_data.type`, `SetupIntentCreateParams.payment_method_data.type`, and `SetupIntentUpdateParams.payment_method_data.type`
  * Add support for new value `paypay` on enums `ConfirmationToken.payment_method_preview.type` and `PaymentMethod.type`
  * Add support for new value `paypay` on enums `CustomerListPaymentMethodsParams.type`, `PaymentMethodCreateParams.type`, and `PaymentMethodListParams.type`
  * Add support for new value `paypay` on enums `PaymentIntent.excluded_payment_method_types` and `PaymentIntentCreateParams.excluded_payment_method_types`
  * Add support for new value `paypay` on enums `PaymentLink.payment_method_types`, `PaymentLinkCreateParams.payment_method_types`, and `PaymentLinkUpdateParams.payment_method_types`
  * Add support for `billing_cadence` on `InvoiceListParams`
  * Add support for `payment_record_refund` and `type` on `CreditNote.refunds[]`, `CreditNoteCreateParams.refunds[]`, `CreditNotePreviewLinesParams.refunds[]`, and `CreditNotePreviewParams.refunds[]`
* [#2409](https://github.com/stripe/stripe-node/pull/2409) Update generated code for private-preview <!-- .hark/changes/2025-09-25_stripe-openapi_update-generated-code2.change.md -->
  * Add support for new resource `V2.MoneyManagement.RecipientVerification`
  * Add support for `acknowledge`, `create`, `recipient_verifications`, and `retrieve` methods on resource `V2.MoneyManagement.RecipientVerification`
  * Add support for `update` method on resources `V2.Billing.PricingPlanSubscription` and `V2.Billing.ServiceAction`
  * Add support for `crypto_wallets` on `V2.Account.configuration.recipient_data.features`, `V2.AccountCreateParams.configuration.recipient_data.features`, `V2.AccountUpdateParams.configuration.recipient_data.features`, `V2.Core.Account.configuration.recipient.capabilities`, `V2.Core.AccountCreateParams.configuration.recipient.capabilities`, and `V2.Core.AccountUpdateParams.configuration.recipient.capabilities`
  * Add support for new value `crypto` on enum `V2.Core.Account.requirements.entries[].impact.restricts_capabilities[].capability`
  * Add support for new value `crypto_wallet` on enum `V2.Account.configuration.recipient_data.default_outbound_destination.type`
  * Add support for new value `crypto_wallets` on enum `V2.Account.configuration.supportable_features.recipient_data`
  * Add support for new value `crypto_wallets` on enum `V2.Account.requirements[].impact.required_for_features`
  * Add support for `lookup_key` on `V2.Billing.CadenceCreateParams`, `V2.Billing.CadenceUpdateParams`, and `V2.Billing.Cadence`
  * Add support for `settings_data` on `V2.Billing.Cadence`
  * Change type of `V2.Billing.Cadence.payer.billing_profile` from `string | null` to `string`
  * Add support for `v1_event_id` on `V2.Core.Event`
  * Add support for `recipient_verification` on `V2.MoneyManagement.OutboundPaymentCreateParams`, `V2.MoneyManagement.OutboundPayment`, `V2.MoneyManagement.OutboundTransferCreateParams`, and `V2.MoneyManagement.OutboundTransfer`
  * Add support for `crypto_wallet` on `V2.MoneyManagement.OutboundSetupIntentCreateParams.payout_method_data` and `V2.MoneyManagement.PayoutMethod`
  * Add support for `custom_pricing_unit_details` on `V2.Billing.RateCardRate.custom_pricing_unit_amount`, `V2.Billing.ServiceAction.credit_grant.amount.custom_pricing_unit`, and `V2.Billing.ServiceAction.credit_grant_per_tenant.amount.custom_pricing_unit`
  * Add support for `origin_type` on `V2.MoneyManagement.ReceivedDebit.bank_transfer`
  * Add support for new value `sepa_credit_transfer` on enum `V2.FinancialAddressCreditSimulationCreditParams.network`
  * Add support for new value `credentials.sepa_bank_account.iban` on enums `V2.MoneyManagement.FinancialAddressListParams.include` and `V2.MoneyManagement.FinancialAddressRetrieveParams.include`
  * Add support for `sepa_bank_account` on `V2.MoneyManagement.FinancialAddressCreateParams`
  * Remove support for `price` on `V2.Billing.RateCardRateCreateParams`
  * Add support for `lookup_keys` on `V2.Billing.CadenceListParams`
  * Change type of `V2.Billing.CadenceCancelParams.include`, `V2.Billing.CadenceCreateParams.include`, `V2.Billing.CadenceListParams.include`, `V2.Billing.CadenceRetrieveParams.include`, and `V2.Billing.CadenceUpdateParams.include` from `literal('invoice_discount_rules')` to `enum('invoice_discount_rules'|'settings_data')`
  * Remove support for `customer` and `type` on `V2.Billing.CadenceCreateParams.payer`
  * Change `V2.Billing.CadenceCreateParams.payer.billing_profile` to be required
  * Add support for new value `crypto_wallets` on enum `EventsAccountConfigurationRecipientDataFeatureStatusUpdatedEvent.feature_name`
  * Add support for new value `crypto_wallets_v2` on enum `EventsV2CoreAccountIncludingConfigurationRecipientCapabilityStatusUpdatedEvent.updated_capability`
  * Remove support for `alert_id` on `EventsV2CoreHealthApiErrorResolvedEvent`, `EventsV2CoreHealthApiLatencyResolvedEvent`, `EventsV2CoreHealthAuthorizationRateDropResolvedEvent`, `EventsV2CoreHealthIssuingAuthorizationRequestTimeoutResolvedEvent`, `EventsV2CoreHealthPaymentMethodErrorResolvedEvent`, `EventsV2CoreHealthTrafficVolumeDropResolvedEvent`, and `EventsV2CoreHealthWebhookLatencyResolvedEvent`
  * Add support for thin event `V1AccountUpdatedEvent` with related object `V2.Account`
  * Add support for thin events `V1ApplicationFeeCreatedEvent`, `V1ApplicationFeeRefundedEvent`, `V1BillingPortalConfigurationCreatedEvent`, `V1BillingPortalConfigurationUpdatedEvent`, `V1CapabilityUpdatedEvent`, `V1ChargeCapturedEvent`, `V1ChargeDisputeClosedEvent`, `V1ChargeDisputeCreatedEvent`, `V1ChargeDisputeFundsReinstatedEvent`, `V1ChargeDisputeFundsWithdrawnEvent`, `V1ChargeDisputeUpdatedEvent`, `V1ChargeExpiredEvent`, `V1ChargeFailedEvent`, `V1ChargePendingEvent`, `V1ChargeRefundUpdatedEvent`, `V1ChargeRefundedEvent`, `V1ChargeSucceededEvent`, `V1ChargeUpdatedEvent`, `V1CheckoutSessionAsyncPaymentFailedEvent`, `V1CheckoutSessionAsyncPaymentSucceededEvent`, `V1CheckoutSessionCompletedEvent`, `V1CheckoutSessionExpiredEvent`, `V1ClimateOrderCanceledEvent`, `V1ClimateOrderCreatedEvent`, `V1ClimateOrderDelayedEvent`, `V1ClimateOrderDeliveredEvent`, `V1ClimateOrderProductSubstitutedEvent`, `V1ClimateProductCreatedEvent`, `V1ClimateProductPricingUpdatedEvent`, `V1CouponCreatedEvent`, `V1CouponDeletedEvent`, `V1CouponUpdatedEvent`, `V1CreditNoteCreatedEvent`, `V1CreditNoteUpdatedEvent`, `V1CreditNoteVoidedEvent`, `V1CustomerCreatedEvent`, `V1CustomerDeletedEvent`, `V1CustomerDiscountCreatedEvent`, `V1CustomerDiscountDeletedEvent`, `V1CustomerDiscountUpdatedEvent`, `V1CustomerSubscriptionCreatedEvent`, `V1CustomerSubscriptionDeletedEvent`, `V1CustomerSubscriptionPausedEvent`, `V1CustomerSubscriptionPendingUpdateAppliedEvent`, `V1CustomerSubscriptionPendingUpdateExpiredEvent`, `V1CustomerSubscriptionResumedEvent`, `V1CustomerSubscriptionTrialWillEndEvent`, `V1CustomerSubscriptionUpdatedEvent`, `V1CustomerTaxIdCreatedEvent`, `V1CustomerTaxIdDeletedEvent`, `V1CustomerTaxIdUpdatedEvent`, `V1CustomerUpdatedEvent`, `V1FileCreatedEvent`, `V1FinancialConnectionsAccountCreatedEvent`, `V1FinancialConnectionsAccountDeactivatedEvent`, `V1FinancialConnectionsAccountDisconnectedEvent`, `V1FinancialConnectionsAccountReactivatedEvent`, `V1FinancialConnectionsAccountRefreshedBalanceEvent`, `V1FinancialConnectionsAccountRefreshedOwnershipEvent`, `V1FinancialConnectionsAccountRefreshedTransactionsEvent`, `V1IdentityVerificationSessionCanceledEvent`, `V1IdentityVerificationSessionCreatedEvent`, `V1IdentityVerificationSessionProcessingEvent`, `V1IdentityVerificationSessionRedactedEvent`, `V1IdentityVerificationSessionRequiresInputEvent`, `V1IdentityVerificationSessionVerifiedEvent`, `V1InvoiceCreatedEvent`, `V1InvoiceDeletedEvent`, `V1InvoiceFinalizationFailedEvent`, `V1InvoiceFinalizedEvent`, `V1InvoiceMarkedUncollectibleEvent`, `V1InvoiceOverdueEvent`, `V1InvoiceOverpaidEvent`, `V1InvoicePaidEvent`, `V1InvoicePaymentActionRequiredEvent`, `V1InvoicePaymentFailedEvent`, `V1InvoicePaymentPaidEvent`, `V1InvoicePaymentSucceededEvent`, `V1InvoiceSentEvent`, `V1InvoiceUpcomingEvent`, `V1InvoiceUpdatedEvent`, `V1InvoiceVoidedEvent`, `V1InvoiceWillBeDueEvent`, `V1InvoiceitemCreatedEvent`, `V1InvoiceitemDeletedEvent`, `V1IssuingAuthorizationCreatedEvent`, `V1IssuingAuthorizationRequestEvent`, `V1IssuingAuthorizationUpdatedEvent`, `V1IssuingCardCreatedEvent`, `V1IssuingCardUpdatedEvent`, `V1IssuingCardholderCreatedEvent`, `V1IssuingCardholderUpdatedEvent`, `V1IssuingDisputeClosedEvent`, `V1IssuingDisputeCreatedEvent`, `V1IssuingDisputeFundsReinstatedEvent`, `V1IssuingDisputeFundsRescindedEvent`, `V1IssuingDisputeSubmittedEvent`, `V1IssuingDisputeUpdatedEvent`, `V1IssuingPersonalizationDesignActivatedEvent`, `V1IssuingPersonalizationDesignDeactivatedEvent`, `V1IssuingPersonalizationDesignRejectedEvent`, `V1IssuingPersonalizationDesignUpdatedEvent`, `V1IssuingTokenCreatedEvent`, `V1IssuingTokenUpdatedEvent`, `V1IssuingTransactionCreatedEvent`, `V1IssuingTransactionPurchaseDetailsReceiptUpdatedEvent`, `V1IssuingTransactionUpdatedEvent`, `V1MandateUpdatedEvent`, `V1PaymentIntentAmountCapturableUpdatedEvent`, `V1PaymentIntentCanceledEvent`, `V1PaymentIntentCreatedEvent`, `V1PaymentIntentPartiallyFundedEvent`, `V1PaymentIntentPaymentFailedEvent`, `V1PaymentIntentProcessingEvent`, `V1PaymentIntentRequiresActionEvent`, `V1PaymentIntentSucceededEvent`, `V1PaymentLinkCreatedEvent`, `V1PaymentLinkUpdatedEvent`, `V1PaymentMethodAttachedEvent`, `V1PaymentMethodAutomaticallyUpdatedEvent`, `V1PaymentMethodDetachedEvent`, `V1PaymentMethodUpdatedEvent`, `V1PayoutCanceledEvent`, `V1PayoutCreatedEvent`, `V1PayoutFailedEvent`, `V1PayoutPaidEvent`, `V1PayoutReconciliationCompletedEvent`, `V1PayoutUpdatedEvent`, `V1PersonCreatedEvent`, `V1PersonDeletedEvent`, `V1PersonUpdatedEvent`, `V1PlanCreatedEvent`, `V1PlanDeletedEvent`, `V1PlanUpdatedEvent`, `V1PriceCreatedEvent`, `V1PriceDeletedEvent`, `V1PriceUpdatedEvent`, `V1ProductCreatedEvent`, `V1ProductDeletedEvent`, `V1ProductUpdatedEvent`, `V1PromotionCodeCreatedEvent`, `V1PromotionCodeUpdatedEvent`, `V1QuoteAcceptedEvent`, `V1QuoteCanceledEvent`, `V1QuoteCreatedEvent`, `V1QuoteFinalizedEvent`, `V1RadarEarlyFraudWarningCreatedEvent`, `V1RadarEarlyFraudWarningUpdatedEvent`, `V1RefundCreatedEvent`, `V1RefundFailedEvent`, `V1RefundUpdatedEvent`, `V1ReviewClosedEvent`, `V1ReviewOpenedEvent`, `V1SetupIntentCanceledEvent`, `V1SetupIntentCreatedEvent`, `V1SetupIntentRequiresActionEvent`, `V1SetupIntentSetupFailedEvent`, `V1SetupIntentSucceededEvent`, `V1SigmaScheduledQueryRunCreatedEvent`, `V1SourceCanceledEvent`, `V1SourceChargeableEvent`, `V1SourceFailedEvent`, `V1SourceRefundAttributesRequiredEvent`, `V1SubscriptionScheduleAbortedEvent`, `V1SubscriptionScheduleCanceledEvent`, `V1SubscriptionScheduleCompletedEvent`, `V1SubscriptionScheduleCreatedEvent`, `V1SubscriptionScheduleExpiringEvent`, `V1SubscriptionScheduleReleasedEvent`, `V1SubscriptionScheduleUpdatedEvent`, `V1TaxRateCreatedEvent`, `V1TaxRateUpdatedEvent`, `V1TerminalReaderActionFailedEvent`, `V1TerminalReaderActionSucceededEvent`, `V1TerminalReaderActionUpdatedEvent`, `V1TestHelpersTestClockAdvancingEvent`, `V1TestHelpersTestClockCreatedEvent`, `V1TestHelpersTestClockDeletedEvent`, `V1TestHelpersTestClockInternalFailureEvent`, `V1TestHelpersTestClockReadyEvent`, `V1TopupCanceledEvent`, `V1TopupCreatedEvent`, `V1TopupFailedEvent`, `V1TopupReversedEvent`, `V1TopupSucceededEvent`, `V1TransferCreatedEvent`, `V1TransferReversedEvent`, `V1TransferUpdatedEvent`, `V2CoreHealthIssuingAuthorizationRequestErrorsFiringEvent`, and `V2CoreHealthIssuingAuthorizationRequestErrorsResolvedEvent`
  * Add support for thin event `V2CoreClaimableSandboxCreatedEvent` with related object `V2.Core.ClaimableSandbox`
  * Add support for thin events `V2MoneyManagementRecipientVerificationCreatedEvent` and `V2MoneyManagementRecipientVerificationUpdatedEvent` with related object `V2.MoneyManagement.RecipientVerification`
  * Add support for error code `account_rate_limit_exceeded` on `RateLimitError`
  * Remove support for resources `V2.Reporting.ReportRun`, `V2.Reporting.Report`
  * Remove support for thin events `V2ReportingReportRunCreatedEvent`, `V2ReportingReportRunFailedEvent`, `V2ReportingReportRunSucceededEvent`, and `V2ReportingReportRunUpdatedEvent` with related object `V2.Reporting.ReportRun`

## <a id="18-6-0-alpha-2"></a>18.6.0-alpha.2 - 2025-09-17
* [#2404](https://github.com/stripe/stripe-node/pull/2404) Update generated code for private-preview <!-- .hark/changes/2025-09-17_xavdid_update-generated-code.change.md -->
  * Add support for `retrieve` method on resource `V2.Core.ClaimableSandbox`
  * Add support for `month_of_year` on `V2.Billing.Cadence.billing_cycle.month` and `V2.Billing.CadenceCreateParams.billing_cycle.month`
  * Add support for `claimed_at`, `expires_at`, `sandbox_details`, and `status` on `V2.Core.ClaimableSandbox`
  * Remove support for `api_keys` on `V2.Core.ClaimableSandbox`
  * Change type of `V2.Core.ClaimableSandbox.claim_url` from `string` to `string | null`
  * Add support for new value `current_billing_period_end` on enums `V2.Billing.IntentAction.deactivate.effective_at.type` and `V2.Billing.IntentCreateParams.actions[].deactivate.effective_at.type`
  * Add support for `will_activate_at` and `will_cancel_at` on `V2.Billing.PricingPlanSubscription.servicing_status_transitions` and `V2.Billing.RateCardSubscription.servicing_status_transitions`
  * Add support for `category` and `priority` on `V2.Billing.ServiceAction.credit_grant_per_tenant`, `V2.Billing.ServiceAction.credit_grant`, `V2.Billing.ServiceActionCreateParams.credit_grant_per_tenant`, and `V2.Billing.ServiceActionCreateParams.credit_grant`
  * Change `V2.Billing.LicenseFeeUpdateParams.display_name` to be optional
  * Add support for `invoices` on `EventsV2BillingCadenceBilledEvent`
  * Add support for thin events `V2CoreClaimableSandboxClaimedEvent`, `V2CoreClaimableSandboxExpiredEvent`, `V2CoreClaimableSandboxExpiringEvent`, and `V2CoreClaimableSandboxSandboxDetailsOwnerAccountUpdatedEvent` with related object `V2.Core.ClaimableSandbox`
  * Remove support for thin event `V2BillingCadenceErroredEvent` with related object `V2.Billing.Cadence`

## <a id="18-6-0-alpha-1"></a>18.6.0-alpha.1 - 2025-08-27
It is built on top of SDK version 18.6.0-beta.1 which contains breaking changes. Please review the changelog for it if upgrading from older SDK versions.

* [#2390](https://github.com/stripe/stripe-node/pull/2390) Update generated code for private-preview <!-- .hark/changes/2025-08-27_stripe-openapi_update-generated-code.change.md -->
  * Add support for `attach_cadence` method on resource `Subscription`
  * Add support for `currency` and `external_customer_id` on `Billing.AlertTriggered`
  * Add support for `custom_pricing_unit` on `Billing.AlertTriggered`, `Billing.CreditBalanceSummary.balances[].available_balance`, `Billing.CreditBalanceSummary.balances[].ledger_balance`, `Billing.CreditBalanceTransaction.credit.amount`, `Billing.CreditBalanceTransaction.debit.amount`, `Billing.CreditGrant.amount`, and `Billing.CreditGrantCreateParams.amount`
  * Add support for `customer` on `Billing.AlertListParams`
  * Change type of `Billing.Alert.alert_type`, `Billing.AlertCreateParams.alert_type`, and `Billing.AlertListParams.alert_type` from `literal('usage_threshold')` to `enum('credit_balance_threshold'|'usage_threshold')`
  * Add support for `credit_balance_threshold` on `Billing.AlertCreateParams` and `Billing.Alert`
  * Add support for `billable_items` on `Billing.CreditBalanceSummaryRetrieveParams.filter.applicability_scope`, `Billing.CreditGrant.applicability_config.scope`, and `Billing.CreditGrantCreateParams.applicability_config.scope`
  * Change type of `Billing.CreditBalanceSummary.balances[].available_balance.type`, `Billing.CreditBalanceSummary.balances[].ledger_balance.type`, `Billing.CreditBalanceTransaction.credit.amount.type`, `Billing.CreditBalanceTransaction.debit.amount.type`, `Billing.CreditGrant.amount.type`, and `Billing.CreditGrantCreateParams.amount.type` from `literal('monetary')` to `enum('custom_pricing_unit'|'monetary')`
  * Add support for `license_fee_subscription_details` and `rate_card_subscription_details` on `InvoiceItem.parent` and `InvoiceLineItem.parent`
  * Change type of `InvoiceItem.parent.type` from `literal('subscription_details')` to `enum('license_fee_subscription_details'|'rate_card_subscription_details'|'subscription_details')`
  * Add support for `license_fee_details` and `rate_card_rate_details` on `InvoiceItem.pricing` and `InvoiceLineItem.pricing`
  * Change type of `InvoiceItem.pricing.type` and `InvoiceLineItem.pricing.type` from `literal('price_details')` to `enum('license_fee_details'|'price_details'|'rate_card_rate_details')`
  * Add support for `billing_cadence` on `InvoiceCreatePreviewParams`, `SubscriptionCreateParams`, and `Subscription`
  * Add support for `billing_cadence_details` on `Invoice.parent` and `QuotePreviewInvoice.parent`
  * Add support for new value `billing_cadence_details` on enums `Invoice.parent.type` and `QuotePreviewInvoice.parent.type`
  * Add support for new values `license_fee_subscription_details` and `rate_card_subscription_details` on enum `InvoiceLineItem.parent.type`
  * Add support for new resources `V2.Billing.BillSettingVersion`, `V2.Billing.BillSetting`, `V2.Billing.Cadence`, `V2.Billing.CollectionSettingVersion`, `V2.Billing.CollectionSetting`, `V2.Billing.CustomPricingUnit`, `V2.Billing.IntentAction`, `V2.Billing.Intent`, `V2.Billing.LicenseFeeSubscription`, `V2.Billing.LicenseFeeVersion`, `V2.Billing.LicenseFee`, `V2.Billing.LicensedItem`, `V2.Billing.MeteredItem`, `V2.Billing.PricingPlanComponent`, `V2.Billing.PricingPlanSubscription`, `V2.Billing.PricingPlanVersion`, `V2.Billing.PricingPlan`, `V2.Billing.Profile`, `V2.Billing.RateCardRate`, `V2.Billing.RateCardSubscription`, `V2.Billing.RateCardVersion`, `V2.Billing.RateCard`, `V2.Billing.ServiceAction`, `V2.Core.ClaimableSandbox`, `V2.Reporting.ReportRun`, `V2.Reporting.Report`, and `V2.Tax.AutomaticRule`
  * Add support for `create`, `deactivate`, `find`, `retrieve`, and `update` methods on resource `V2.Tax.AutomaticRule`
  * Add support for `create` and `retrieve` methods on resources `V2.Billing.ServiceAction` and `V2.Reporting.ReportRun`
  * Add support for `retrieve` method on resources `V2.Billing.LicenseFeeSubscription` and `V2.Reporting.Report`
  * Add support for `create` method on resources `V2.Core.ClaimableSandbox`
  * Add support for `cancel`, `create`, `list`, `retrieve`, and `update` methods on resources `V2.Billing.Cadence` and `V2.Billing.RateCardSubscription`
  * Add support for `create`, `list`, `retrieve`, and `update` methods on resources `V2.Billing.BillSetting`, `V2.Billing.CollectionSetting`, `V2.Billing.CustomPricingUnit`, `V2.Billing.LicenseFee`, `V2.Billing.LicensedItem`, `V2.Billing.MeteredItem`, `V2.Billing.PricingPlan`, `V2.Billing.Profile`, and `V2.Billing.RateCard`
  * Add support for `list` and `retrieve` methods on resources `V2.Billing.BillSettingVersion`, `V2.Billing.CollectionSettingVersion`, `V2.Billing.IntentAction`, `V2.Billing.LicenseFeeVersion`, `V2.Billing.PricingPlanSubscription`, `V2.Billing.PricingPlanVersion`, and `V2.Billing.RateCardVersion`
  * Add support for `create`, `del`, `list`, and `retrieve` methods on resource `V2.Billing.RateCardRate`
  * Add support for `create`, `del`, `list`, `retrieve`, and `update` methods on resource `V2.Billing.PricingPlanComponent`
  * Add support for `cancel`, `commit`, `create`, `list`, `release_reservation`, `reserve`, and `retrieve` methods on resource `V2.Billing.Intent`
  * Add support for `changes` on `V2.Event`
  * Add support for thin events `V2BillingCadenceBilledEvent`, `V2BillingCadenceCanceledEvent`, `V2BillingCadenceCreatedEvent`, and `V2BillingCadenceErroredEvent` with related object `V2.Billing.Cadence`
  * Add support for thin events `V2BillingLicenseFeeCreatedEvent` and `V2BillingLicenseFeeUpdatedEvent` with related object `V2.Billing.LicenseFee`
  * Add support for thin event `V2BillingLicenseFeeVersionCreatedEvent` with related object `V2.Billing.LicenseFeeVersion`
  * Add support for thin events `V2BillingLicensedItemCreatedEvent` and `V2BillingLicensedItemUpdatedEvent` with related object `V2.Billing.LicensedItem`
  * Add support for thin events `V2BillingMeteredItemCreatedEvent` and `V2BillingMeteredItemUpdatedEvent` with related object `V2.Billing.MeteredItem`
  * Add support for thin events `V2BillingPricingPlanCreatedEvent` and `V2BillingPricingPlanUpdatedEvent` with related object `V2.Billing.PricingPlan`
  * Add support for thin events `V2BillingPricingPlanComponentCreatedEvent` and `V2BillingPricingPlanComponentUpdatedEvent` with related object `V2.Billing.PricingPlanComponent`
  * Add support for thin events `V2BillingPricingPlanSubscriptionCollectionAwaitingCustomerActionEvent`, `V2BillingPricingPlanSubscriptionCollectionCurrentEvent`, `V2BillingPricingPlanSubscriptionCollectionPastDueEvent`, `V2BillingPricingPlanSubscriptionCollectionPausedEvent`, `V2BillingPricingPlanSubscriptionCollectionUnpaidEvent`, `V2BillingPricingPlanSubscriptionServicingActivatedEvent`, `V2BillingPricingPlanSubscriptionServicingCanceledEvent`, and `V2BillingPricingPlanSubscriptionServicingPausedEvent` with related object `V2.Billing.PricingPlanSubscription`
  * Add support for thin event `V2BillingPricingPlanVersionCreatedEvent` with related object `V2.Billing.PricingPlanVersion`
  * Add support for thin events `V2BillingRateCardCreatedEvent` and `V2BillingRateCardUpdatedEvent` with related object `V2.Billing.RateCard`
  * Add support for thin event `V2BillingRateCardRateCreatedEvent` with related object `V2.Billing.RateCardRate`
  * Add support for thin events `V2BillingRateCardSubscriptionActivatedEvent`, `V2BillingRateCardSubscriptionCanceledEvent`, `V2BillingRateCardSubscriptionCollectionAwaitingCustomerActionEvent`, `V2BillingRateCardSubscriptionCollectionCurrentEvent`, `V2BillingRateCardSubscriptionCollectionPastDueEvent`, `V2BillingRateCardSubscriptionCollectionPausedEvent`, `V2BillingRateCardSubscriptionCollectionUnpaidEvent`, `V2BillingRateCardSubscriptionServicingActivatedEvent`, `V2BillingRateCardSubscriptionServicingCanceledEvent`, and `V2BillingRateCardSubscriptionServicingPausedEvent` with related object `V2.Billing.RateCardSubscription`
  * Add support for thin event `V2BillingRateCardVersionCreatedEvent` with related object `V2.Billing.RateCardVersion`
  * Add support for thin events `V2CoreHealthApiErrorFiringEvent`, `V2CoreHealthApiErrorResolvedEvent`, `V2CoreHealthApiLatencyFiringEvent`, `V2CoreHealthApiLatencyResolvedEvent`, `V2CoreHealthAuthorizationRateDropFiringEvent`, `V2CoreHealthAuthorizationRateDropResolvedEvent`, `V2CoreHealthEventGenerationFailureResolvedEvent`, `V2CoreHealthFraudRateIncreasedEvent`, `V2CoreHealthIssuingAuthorizationRequestTimeoutFiringEvent`, `V2CoreHealthIssuingAuthorizationRequestTimeoutResolvedEvent`, `V2CoreHealthPaymentMethodErrorFiringEvent`, `V2CoreHealthPaymentMethodErrorResolvedEvent`, `V2CoreHealthTrafficVolumeDropFiringEvent`, `V2CoreHealthTrafficVolumeDropResolvedEvent`, `V2CoreHealthWebhookLatencyFiringEvent`, and `V2CoreHealthWebhookLatencyResolvedEvent`
  * Add support for thin events `V2ReportingReportRunCreatedEvent`, `V2ReportingReportRunFailedEvent`, `V2ReportingReportRunSucceededEvent`, and `V2ReportingReportRunUpdatedEvent` with related object `V2.Reporting.ReportRun`
  * Add support for error type `RateLimitError`
