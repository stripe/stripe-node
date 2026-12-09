---
title: Update generated code
pr_url: https://github.com/stripe/stripe-node/pull/2946
semver_level: minor
is_stripe_api_change: true
released_in_version: 23.4.0-alpha.1
---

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
