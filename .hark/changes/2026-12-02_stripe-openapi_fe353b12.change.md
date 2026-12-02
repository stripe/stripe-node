---
title: Update generated code
pr_url: https://github.com/stripe/stripe-node/pull/2935
semver_level: major
is_stripe_api_change: true
released_in_version: 23.3.0-alpha.2
---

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
