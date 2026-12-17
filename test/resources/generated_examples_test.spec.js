// File generated from our OpenAPI spec

'use strict';

const testUtils = require('../testUtils.js');
const stripe = testUtils.getStripeMockClient();
const realStripe = require('../../src/stripe.cjs.node.js')('sk_test_123');
const {Decimal} = require('../../src/shared.js');
const nock = require('nock');
const expect = require('chai').expect;

describe('Generated tests', function() {
  it('test_account_links_post', async function() {
    const accountLink = await stripe.v1.accountLinks.create({
      account: 'acct_xxxxxxxxxxxxx',
      refresh_url: 'https://example.com/reauth',
      return_url: 'https://example.com/return',
      type: 'account_onboarding',
    });
    expect(accountLink).not.to.be.null;
  });

  it('test_accounts_capabilities_get', async function() {
    const capabilities = await stripe.v1.accounts.listCapabilities(
      'acct_xxxxxxxxxxxxx'
    );
    expect(capabilities).not.to.be.null;
  });

  it('test_accounts_capabilities_get_2', async function() {
    const capability = await stripe.v1.accounts.retrieveCapability(
      'acct_xxxxxxxxxxxxx',
      'card_payments'
    );
    expect(capability).not.to.be.null;
  });

  it('test_accounts_capabilities_post', async function() {
    const capability = await stripe.v1.accounts.updateCapability(
      'acct_xxxxxxxxxxxxx',
      'card_payments',
      {
        requested: true,
      }
    );
    expect(capability).not.to.be.null;
  });

  it('test_accounts_delete', async function() {
    const deleted = await stripe.v1.accounts.del('acct_xxxxxxxxxxxxx');
    expect(deleted).not.to.be.null;
  });

  it('test_accounts_external_accounts_delete', async function() {
    const deleted = await stripe.v1.accounts.deleteExternalAccount(
      'acct_xxxxxxxxxxxxx',
      'ba_xxxxxxxxxxxxx'
    );
    expect(deleted).not.to.be.null;
  });

  it('test_accounts_external_accounts_delete_2', async function() {
    const deleted = await stripe.v1.accounts.deleteExternalAccount(
      'acct_xxxxxxxxxxxxx',
      'card_xxxxxxxxxxxxx'
    );
    expect(deleted).not.to.be.null;
  });

  it('test_accounts_external_accounts_get', async function() {
    const externalAccounts = await stripe.v1.accounts.listExternalAccounts(
      'acct_xxxxxxxxxxxxx',
      {
        limit: 3,
      }
    );
    expect(externalAccounts).not.to.be.null;
  });

  it('test_accounts_external_accounts_get_2', async function() {
    const externalAccounts = await stripe.v1.accounts.listExternalAccounts(
      'acct_xxxxxxxxxxxxx',
      {
        object: 'bank_account',
        limit: 3,
      }
    );
    expect(externalAccounts).not.to.be.null;
  });

  it('test_accounts_external_accounts_get_3', async function() {
    const externalAccounts = await stripe.v1.accounts.listExternalAccounts(
      'acct_xxxxxxxxxxxxx',
      {
        object: 'card',
        limit: 3,
      }
    );
    expect(externalAccounts).not.to.be.null;
  });

  it('test_accounts_external_accounts_get_4', async function() {
    const externalAccount = await stripe.v1.accounts.retrieveExternalAccount(
      'acct_xxxxxxxxxxxxx',
      'ba_xxxxxxxxxxxxx'
    );
    expect(externalAccount).not.to.be.null;
  });

  it('test_accounts_external_accounts_get_5', async function() {
    const externalAccount = await stripe.v1.accounts.retrieveExternalAccount(
      'acct_xxxxxxxxxxxxx',
      'card_xxxxxxxxxxxxx'
    );
    expect(externalAccount).not.to.be.null;
  });

  it('test_accounts_external_accounts_post', async function() {
    const externalAccount = await stripe.v1.accounts.createExternalAccount(
      'acct_xxxxxxxxxxxxx',
      {
        external_account: 'btok_xxxxxxxxxxxxx',
      }
    );
    expect(externalAccount).not.to.be.null;
  });

  it('test_accounts_external_accounts_post_2', async function() {
    const externalAccount = await stripe.v1.accounts.createExternalAccount(
      'acct_xxxxxxxxxxxxx',
      {
        external_account: 'tok_xxxx_debit',
      }
    );
    expect(externalAccount).not.to.be.null;
  });

  it('test_accounts_external_accounts_post_3', async function() {
    const externalAccount = await stripe.v1.accounts.updateExternalAccount(
      'acct_xxxxxxxxxxxxx',
      'ba_xxxxxxxxxxxxx',
      {
        metadata: {
          order_id: '6735',
        },
      }
    );
    expect(externalAccount).not.to.be.null;
  });

  it('test_accounts_external_accounts_post_4', async function() {
    const externalAccount = await stripe.v1.accounts.updateExternalAccount(
      'acct_xxxxxxxxxxxxx',
      'card_xxxxxxxxxxxxx',
      {
        metadata: {
          order_id: '6735',
        },
      }
    );
    expect(externalAccount).not.to.be.null;
  });

  it('test_accounts_get', async function() {
    const accounts = await stripe.v1.accounts.list({
      limit: 3,
    });
    expect(accounts).not.to.be.null;
  });

  it('test_accounts_get_2', async function() {
    const account = await stripe.v1.accounts.retrieve('acct_xxxxxxxxxxxxx');
    expect(account).not.to.be.null;
  });

  it('test_accounts_get_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v1/accounts/acc_123',
        response:
          '{"object":"account","business_profile":{"annual_revenue":{"amount":1413853096,"currency":"usd","fiscal_year_end":"fiscal_year_end"},"estimated_worker_count":884794319,"mcc":"mcc","minority_owned_business_designation":["prefer_not_to_answer"],"monthly_estimated_revenue":{"amount":1413853096,"currency":"usd"},"name":"name","product_description":"product_description","specified_commercial_transactions_act_url":"specified_commercial_transactions_act_url","support_address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"support_email":"support_email","support_phone":"support_phone","support_url":"support_url","url":"url"},"business_type":"government_entity","capabilities":{"acss_debit_payments":"inactive","affirm_payments":"pending","afterpay_clearpay_payments":"inactive","alma_payments":"pending","amazon_pay_payments":"inactive","app_distribution":"inactive","au_becs_debit_payments":"active","automatic_indirect_tax":"pending","bacs_debit_payments":"active","bancontact_payments":"inactive","bank_transfer_payments":"pending","billie_payments":"active","bizum_payments":"active","blik_payments":"inactive","blik_recurring_payments":"inactive","boleto_payments":"inactive","card_issuing":"active","card_payments":"active","cartes_bancaires_payments":"active","cashapp_payments":"active","crypto_payments":"inactive","eps_payments":"inactive","fpx_payments":"active","gb_bank_transfer_payments":"pending","giropay_payments":"active","gopay_payments":"active","grabpay_payments":"pending","id_bank_transfer_payments":"pending","id_bank_transfer_payments_bca":"active","ideal_payments":"inactive","india_international_payments":"inactive","jcb_payments":"inactive","jp_bank_transfer_payments":"pending","kakao_pay_payments":"active","klarna_payments":"active","konbini_payments":"active","kr_card_payments":"inactive","legacy_payments":"active","link_payments":"inactive","mb_way_payments":"active","mobilepay_payments":"pending","multibanco_payments":"inactive","mx_bank_transfer_payments":"pending","naver_pay_payments":"active","nz_bank_account_becs_debit_payments":"active","oxxo_payments":"pending","p24_payments":"inactive","pay_by_bank_payments":"active","payco_payments":"inactive","paynow_payments":"active","paypal_payments":"inactive","paypay_payments":"inactive","payto_payments":"pending","pix_payments":"inactive","promptpay_payments":"active","qris_payments":"pending","rechnung_payments":"inactive","revolut_pay_payments":"inactive","samsung_pay_payments":"pending","satispay_payments":"pending","scalapay_payments":"inactive","sepa_bank_transfer_payments":"pending","sepa_debit_payments":"inactive","sequra_payments":"inactive","shopeepay_payments":"active","sofort_payments":"active","stripe_balance_payments":"active","sunbit_payments":"pending","swish_payments":"inactive","tax_reporting_us_1099_k":"inactive","tax_reporting_us_1099_misc":"pending","transfers":"inactive","treasury":"pending","treasury_evolve":"inactive","treasury_fifth_third":"inactive","treasury_goldman_sachs":"active","twint_payments":"inactive","upi_payments":"pending","us_bank_account_ach_payments":"pending","us_bank_transfer_payments":"pending","vipps_payments":"pending","wero_payments":"pending","zip_payments":"pending"},"charges_enabled":true,"company":{"address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"address_kana":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state","town":"town"},"address_kanji":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state","town":"town"},"administrative_address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"directors_provided":true,"directorship_declaration":{"date":3076014,"ip":"ip","user_agent":"user_agent"},"executives_provided":true,"export_license_id":"export_license_id","export_purpose_code":"export_purpose_code","name":"name","name_kana":"name_kana","name_kanji":"name_kanji","owners_provided":true,"ownership_declaration":{"date":3076014,"ip":"ip","user_agent":"user_agent"},"ownership_exemption_reason":"qualified_entity_exceeds_ownership_threshold","phone":"phone","physical_address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"principal_place_of_business":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"registration_date":{"day":99228,"month":104080000,"year":3704893},"representative_declaration":{"date":3076014,"ip":"ip","user_agent":"user_agent"},"structure":"single_member_llc","tax_id_provided":true,"tax_id_registrar":"tax_id_registrar","vat_id_provided":true,"verification":{"document":{"back":{"object":"file","created":1028554472,"expires_at":833811170,"filename":"filename","id":"obj_123","links":{"object":"list","has_more":false,"data":[{"object":"file_link","created":1028554472,"expired":true,"expires_at":833811170,"file":{"object":"file","created":1028554472,"expires_at":833811170,"filename":"filename","id":"obj_123","links":{"object":"list","has_more":false,"data":[null]},"purpose":"customer_signature","size":3530753,"title":"title","type":"type","url":"url"},"id":"obj_123","livemode":true,"metadata":{"key":"metadata"},"url":"url"}]},"purpose":"customer_signature","size":3530753,"title":"title","type":"type","url":"url"},"details":"details","details_code":"details_code","front":{"object":"file","created":1028554472,"expires_at":833811170,"filename":"filename","id":"obj_123","links":{"object":"list","has_more":false,"data":[{"object":"file_link","created":1028554472,"expired":true,"expires_at":833811170,"file":{"object":"file","created":1028554472,"expires_at":833811170,"filename":"filename","id":"obj_123","links":{"object":"list","has_more":false,"data":[null]},"purpose":"customer_signature","size":3530753,"title":"title","type":"type","url":"url"},"id":"obj_123","livemode":true,"metadata":{"key":"metadata"},"url":"url"}]},"purpose":"customer_signature","size":3530753,"title":"title","type":"type","url":"url"}}}},"controller":{"application":{"loss_liable":true,"onboarding_owner":true,"pricing_controls":true},"dashboard":{"type":"express"},"fees":{"payer":"account"},"is_controller":true,"losses":{"payments":"stripe"},"requirement_collection":"application","stripe_dashboard":{"type":"express"},"type":"account"},"country":"country","created":1028554472,"default_currency":"usd","details_submitted":true,"email":"email","external_accounts":{"object":"list","has_more":false,"data":[{"object":"bank_account","account":{"object":"account","business_profile":{"annual_revenue":{"amount":1413853096,"currency":"usd","fiscal_year_end":"fiscal_year_end"},"estimated_worker_count":884794319,"mcc":"mcc","minority_owned_business_designation":["prefer_not_to_answer"],"monthly_estimated_revenue":{"amount":1413853096,"currency":"usd"},"name":"name","product_description":"product_description","specified_commercial_transactions_act_url":"specified_commercial_transactions_act_url","support_address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"support_email":"support_email","support_phone":"support_phone","support_url":"support_url","url":"url"},"business_type":"government_entity","capabilities":{"acss_debit_payments":"inactive","affirm_payments":"pending","afterpay_clearpay_payments":"inactive","alma_payments":"pending","amazon_pay_payments":"inactive","app_distribution":"inactive","au_becs_debit_payments":"active","automatic_indirect_tax":"pending","bacs_debit_payments":"active","bancontact_payments":"inactive","bank_transfer_payments":"pending","billie_payments":"active","bizum_payments":"active","blik_payments":"inactive","blik_recurring_payments":"inactive","boleto_payments":"inactive","card_issuing":"active","card_payments":"active","cartes_bancaires_payments":"active","cashapp_payments":"active","crypto_payments":"inactive","eps_payments":"inactive","fpx_payments":"active","gb_bank_transfer_payments":"pending","giropay_payments":"active","gopay_payments":"active","grabpay_payments":"pending","id_bank_transfer_payments":"pending","id_bank_transfer_payments_bca":"active","ideal_payments":"inactive","india_international_payments":"inactive","jcb_payments":"inactive","jp_bank_transfer_payments":"pending","kakao_pay_payments":"active","klarna_payments":"active","konbini_payments":"active","kr_card_payments":"inactive","legacy_payments":"active","link_payments":"inactive","mb_way_payments":"active","mobilepay_payments":"pending","multibanco_payments":"inactive","mx_bank_transfer_payments":"pending","naver_pay_payments":"active","nz_bank_account_becs_debit_payments":"active","oxxo_payments":"pending","p24_payments":"inactive","pay_by_bank_payments":"active","payco_payments":"inactive","paynow_payments":"active","paypal_payments":"inactive","paypay_payments":"inactive","payto_payments":"pending","pix_payments":"inactive","promptpay_payments":"active","qris_payments":"pending","rechnung_payments":"inactive","revolut_pay_payments":"inactive","samsung_pay_payments":"pending","satispay_payments":"pending","scalapay_payments":"inactive","sepa_bank_transfer_payments":"pending","sepa_debit_payments":"inactive","sequra_payments":"inactive","shopeepay_payments":"active","sofort_payments":"active","stripe_balance_payments":"active","sunbit_payments":"pending","swish_payments":"inactive","tax_reporting_us_1099_k":"inactive","tax_reporting_us_1099_misc":"pending","transfers":"inactive","treasury":"pending","treasury_evolve":"inactive","treasury_fifth_third":"inactive","treasury_goldman_sachs":"active","twint_payments":"inactive","upi_payments":"pending","us_bank_account_ach_payments":"pending","us_bank_transfer_payments":"pending","vipps_payments":"pending","wero_payments":"pending","zip_payments":"pending"},"charges_enabled":true,"company":{"address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"address_kana":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state","town":"town"},"address_kanji":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state","town":"town"},"administrative_address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"directors_provided":true,"directorship_declaration":{"date":3076014,"ip":"ip","user_agent":"user_agent"},"executives_provided":true,"export_license_id":"export_license_id","export_purpose_code":"export_purpose_code","name":"name","name_kana":"name_kana","name_kanji":"name_kanji","owners_provided":true,"ownership_declaration":{"date":3076014,"ip":"ip","user_agent":"user_agent"},"ownership_exemption_reason":"qualified_entity_exceeds_ownership_threshold","phone":"phone","physical_address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"principal_place_of_business":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"registration_date":{"day":99228,"month":104080000,"year":3704893},"representative_declaration":{"date":3076014,"ip":"ip","user_agent":"user_agent"},"structure":"single_member_llc","tax_id_provided":true,"tax_id_registrar":"tax_id_registrar","vat_id_provided":true,"verification":{"document":{"back":null,"details":"details","details_code":"details_code","front":null}}},"controller":{"application":{"loss_liable":true,"onboarding_owner":true,"pricing_controls":true},"dashboard":{"type":"express"},"fees":{"payer":"account"},"is_controller":true,"losses":{"payments":"stripe"},"requirement_collection":"application","stripe_dashboard":{"type":"express"},"type":"account"},"country":"country","created":1028554472,"default_currency":"usd","details_submitted":true,"email":"email","external_accounts":{"object":"list","has_more":false,"data":[null]},"future_requirements":{"alternatives":[{"alternative_fields_due":["alternative_fields_due"],"original_fields_due":["original_fields_due"]}],"current_deadline":270965154,"currently_due":["currently_due"],"disabled_reason":"rejected.listed","errors":[{"code":"verification_legal_entity_structure_mismatch","details":{"partner_rejection_code":"partner_rejection_code"},"reason":"reason","requirement":"requirement"}],"eventually_due":["eventually_due"],"past_due":["past_due"],"pending_verification":["pending_verification"]},"groups":{"payments_pricing":"payments_pricing"},"id":"obj_123","individual":null,"metadata":{"key":"metadata"},"payouts_enabled":true,"requirements":{"alternatives":[{"alternative_fields_due":["alternative_fields_due"],"original_fields_due":["original_fields_due"]}],"current_deadline":270965154,"currently_due":["currently_due"],"disabled_reason":"rejected.listed","errors":[{"code":"verification_legal_entity_structure_mismatch","details":{"partner_rejection_code":"partner_rejection_code"},"reason":"reason","requirement":"requirement"}],"eventually_due":["eventually_due"],"past_due":["past_due"],"pending_verification":["pending_verification"]},"risk_controls":{"charges":{"pause_requested":true},"payouts":{"pause_requested":true},"rejected_reason":"fraud_other"},"risk_signals":null,"settings":{"bacs_debit_payments":{"display_name":"display_name","service_user_number":"service_user_number"},"bank_bca_onboarding":{"account_holder_name":"account_holder_name","business_account_number":"business_account_number"},"branding":{"icon":null,"logo":null,"primary_color":"primary_color","secondary_color":"secondary_color"},"capital":{"allowed_payout_destinations":["allowed_payout_destinations"],"excluded_payout_destinations":["excluded_payout_destinations"]},"card_issuing":{"tos_acceptance":{"date":3076014,"ip":"ip","user_agent":"user_agent"}},"card_payments":{"decline_on":{"avs_failure":true,"cvc_failure":true},"statement_descriptor_prefix":"statement_descriptor_prefix","statement_descriptor_prefix_kana":"statement_descriptor_prefix_kana","statement_descriptor_prefix_kanji":"statement_descriptor_prefix_kanji"},"dashboard":{"display_name":"display_name","timezone":"timezone"},"invoices":{"default_account_tax_ids":[null],"hosted_payment_method_save":"offer"},"payments":{"email_customers_on_successful_payment":true,"statement_descriptor":"statement_descriptor","statement_descriptor_kana":"statement_descriptor_kana","statement_descriptor_kanji":"statement_descriptor_kanji","statement_descriptor_prefix_kana":"statement_descriptor_prefix_kana","statement_descriptor_prefix_kanji":"statement_descriptor_prefix_kanji"},"payouts":{"debit_negative_balances":true,"schedule":{"delay_days":1647351405,"interval":"interval","monthly_anchor":1920305369,"monthly_payout_days":[656202210],"weekly_anchor":"weekly_anchor","weekly_payout_days":["friday"]},"statement_descriptor":"statement_descriptor"},"paypay_payments":{"additional_files":["additional_files"],"goods_type":"other","site":{"accessible":{},"in_development":{"password_provided":true,"username":"username"},"restricted":{"payment_flow_file":"payment_flow_file"},"type":"accessible"}},"sepa_debit_payments":{"creditor_id":"creditor_id"},"smart_disputes":{"auto_respond":{"preference":"on","value":"on"}},"tax_forms":{"consented_to_paperless_delivery":true},"treasury":{"tos_acceptance":{"date":3076014,"ip":"ip","user_agent":"user_agent"}},"wechat_pay_mobile_web_payments":{"domains":["domains"]}},"tos_acceptance":{"date":3076014,"ip":"ip","service_agreement":"service_agreement","user_agent":"user_agent"},"type":"none"},"account_holder_name":"account_holder_name","account_holder_type":"account_holder_type","account_type":"account_type","available_payout_methods":["standard"],"bank_name":"bank_name","country":"country","currency":"usd","customer":{"object":"customer","address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"balance":339185956,"business_name":"business_name","cash_balance":null,"created":1028554472,"currency":"usd","customer_account":"customer_account","default_source":null,"delinquent":true,"description":"description","discount":null,"email":"email","id":"obj_123","individual_name":"individual_name","invoice_credit_balance":{"key":1267696360},"invoice_prefix":"invoice_prefix","invoice_settings":{"custom_fields":[{"name":"name","value":"value"}],"default_payment_method":null,"footer":"footer","rendering_options":{"amount_tax_display":"amount_tax_display","template":"template"}},"livemode":true,"marketing_attributions":[{"ad_conversion":{"consent_collected":true,"source_url":"source_url","user_agent":"user_agent"},"click_id":"click_id","occurred_at":784184717,"utm_adgroup":"utm_adgroup","utm_content":"utm_content","utm_id":"utm_id","utm_medium":"utm_medium","utm_source":"utm_source","utm_term":"utm_term"}],"metadata":{"key":"metadata"},"name":"name","next_invoice_sequence":1356358751,"phone":"phone","preferred_locales":["preferred_locales"],"redaction":{"status":"processing"},"shipping":{"address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"carrier":"carrier","name":"name","phone":"phone","tracking_number":"tracking_number"},"sources":{"object":"list","has_more":false,"data":[null]},"subscriptions":{"object":"list","has_more":false,"data":[null]},"tax":{"automatic_tax":"unrecognized_location","ip_address":"ip_address","location":{"country":"country","source":"ip_address","state":"state"},"provider":"stripe"},"tax_exempt":"reverse","tax_ids":{"object":"list","has_more":false,"data":[null]},"test_clock":null},"default_for_currency":true,"fingerprint":"fingerprint","future_requirements":{"currently_due":["currently_due"],"errors":[{"code":"verification_legal_entity_structure_mismatch","details":{"partner_rejection_code":"partner_rejection_code"},"reason":"reason","requirement":"requirement"}],"past_due":["past_due"],"pending_verification":["pending_verification"]},"id":"obj_123","last4":"last4","metadata":{"key":"metadata"},"requirements":{"currently_due":["currently_due"],"errors":[{"code":"verification_legal_entity_structure_mismatch","details":{"partner_rejection_code":"partner_rejection_code"},"reason":"reason","requirement":"requirement"}],"past_due":["past_due"],"pending_verification":["pending_verification"]},"routing_number":"routing_number","status":"status"}]},"future_requirements":{"alternatives":[{"alternative_fields_due":["alternative_fields_due"],"original_fields_due":["original_fields_due"]}],"current_deadline":270965154,"currently_due":["currently_due"],"disabled_reason":"rejected.listed","errors":[{"code":"verification_legal_entity_structure_mismatch","details":{"partner_rejection_code":"partner_rejection_code"},"reason":"reason","requirement":"requirement"}],"eventually_due":["eventually_due"],"past_due":["past_due"],"pending_verification":["pending_verification"]},"groups":{"payments_pricing":"payments_pricing"},"id":"obj_123","individual":{"object":"person","account":"account","additional_tos_acceptances":{"account":{"date":3076014,"ip":"ip","user_agent":"user_agent"}},"address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"address_kana":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state","town":"town"},"address_kanji":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state","town":"town"},"birth_address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"created":1028554472,"dob":{"day":99228,"month":104080000,"year":3704893},"email":"email","first_name":"first_name","first_name_kana":"first_name_kana","first_name_kanji":"first_name_kanji","full_name_aliases":["full_name_aliases"],"future_requirements":{"alternatives":[{"alternative_fields_due":["alternative_fields_due"],"original_fields_due":["original_fields_due"]}],"currently_due":["currently_due"],"errors":[{"code":"verification_legal_entity_structure_mismatch","details":{"partner_rejection_code":"partner_rejection_code"},"reason":"reason","requirement":"requirement"}],"eventually_due":["eventually_due"],"past_due":["past_due"],"pending_verification":["pending_verification"]},"gender":"gender","id":"obj_123","id_number_provided":true,"id_number_secondary_provided":true,"last_name":"last_name","last_name_kana":"last_name_kana","last_name_kanji":"last_name_kanji","maiden_name":"maiden_name","metadata":{"key":"metadata"},"nationality":"nationality","phone":"phone","political_exposure":"none","registered_address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"relationship":{"authorizer":true,"director":true,"executive":true,"legal_guardian":true,"owner":true,"percent_ownership":760989685,"representative":true,"title":"title"},"requirements":{"alternatives":[{"alternative_fields_due":["alternative_fields_due"],"original_fields_due":["original_fields_due"]}],"currently_due":["currently_due"],"errors":[{"code":"verification_legal_entity_structure_mismatch","details":{"partner_rejection_code":"partner_rejection_code"},"reason":"reason","requirement":"requirement"}],"eventually_due":["eventually_due"],"past_due":["past_due"],"pending_verification":["pending_verification"]},"self_reported_income":{"amount":1413853096,"currency":"usd"},"self_reported_monthly_housing_payment":{"amount":1413853096,"currency":"usd"},"ssn_last_4_provided":true,"us_cfpb_data":{"ethnicity_details":{"ethnicity":["not_hispanic_or_latino"],"ethnicity_other":"ethnicity_other"},"race_details":{"race":["haitian"],"race_other":"race_other"},"self_identified_gender":"self_identified_gender"},"verification":{"additional_document":{"back":{"object":"file","created":1028554472,"expires_at":833811170,"filename":"filename","id":"obj_123","links":{"object":"list","has_more":false,"data":[{"object":"file_link","created":1028554472,"expired":true,"expires_at":833811170,"file":null,"id":"obj_123","livemode":true,"metadata":{"key":"metadata"},"url":"url"}]},"purpose":"customer_signature","size":3530753,"title":"title","type":"type","url":"url"},"details":"details","details_code":"details_code","front":{"object":"file","created":1028554472,"expires_at":833811170,"filename":"filename","id":"obj_123","links":{"object":"list","has_more":false,"data":[{"object":"file_link","created":1028554472,"expired":true,"expires_at":833811170,"file":null,"id":"obj_123","livemode":true,"metadata":{"key":"metadata"},"url":"url"}]},"purpose":"customer_signature","size":3530753,"title":"title","type":"type","url":"url"}},"details":"details","details_code":"details_code","document":{"back":{"object":"file","created":1028554472,"expires_at":833811170,"filename":"filename","id":"obj_123","links":{"object":"list","has_more":false,"data":[{"object":"file_link","created":1028554472,"expired":true,"expires_at":833811170,"file":null,"id":"obj_123","livemode":true,"metadata":{"key":"metadata"},"url":"url"}]},"purpose":"customer_signature","size":3530753,"title":"title","type":"type","url":"url"},"details":"details","details_code":"details_code","front":{"object":"file","created":1028554472,"expires_at":833811170,"filename":"filename","id":"obj_123","links":{"object":"list","has_more":false,"data":[{"object":"file_link","created":1028554472,"expired":true,"expires_at":833811170,"file":null,"id":"obj_123","livemode":true,"metadata":{"key":"metadata"},"url":"url"}]},"purpose":"customer_signature","size":3530753,"title":"title","type":"type","url":"url"}},"status":"status"}},"metadata":{"key":"metadata"},"payouts_enabled":true,"requirements":{"alternatives":[{"alternative_fields_due":["alternative_fields_due"],"original_fields_due":["original_fields_due"]}],"current_deadline":270965154,"currently_due":["currently_due"],"disabled_reason":"rejected.listed","errors":[{"code":"verification_legal_entity_structure_mismatch","details":{"partner_rejection_code":"partner_rejection_code"},"reason":"reason","requirement":"requirement"}],"eventually_due":["eventually_due"],"past_due":["past_due"],"pending_verification":["pending_verification"]},"risk_controls":{"charges":{"pause_requested":true},"payouts":{"pause_requested":true},"rejected_reason":"fraud_other"},"risk_signals":{"object":"risk_signals","session_metadata":true},"settings":{"bacs_debit_payments":{"display_name":"display_name","service_user_number":"service_user_number"},"bank_bca_onboarding":{"account_holder_name":"account_holder_name","business_account_number":"business_account_number"},"branding":{"icon":{"object":"file","created":1028554472,"expires_at":833811170,"filename":"filename","id":"obj_123","links":{"object":"list","has_more":false,"data":[{"object":"file_link","created":1028554472,"expired":true,"expires_at":833811170,"file":{"object":"file","created":1028554472,"expires_at":833811170,"filename":"filename","id":"obj_123","links":{"object":"list","has_more":false,"data":[null]},"purpose":"customer_signature","size":3530753,"title":"title","type":"type","url":"url"},"id":"obj_123","livemode":true,"metadata":{"key":"metadata"},"url":"url"}]},"purpose":"customer_signature","size":3530753,"title":"title","type":"type","url":"url"},"logo":{"object":"file","created":1028554472,"expires_at":833811170,"filename":"filename","id":"obj_123","links":{"object":"list","has_more":false,"data":[{"object":"file_link","created":1028554472,"expired":true,"expires_at":833811170,"file":{"object":"file","created":1028554472,"expires_at":833811170,"filename":"filename","id":"obj_123","links":{"object":"list","has_more":false,"data":[null]},"purpose":"customer_signature","size":3530753,"title":"title","type":"type","url":"url"},"id":"obj_123","livemode":true,"metadata":{"key":"metadata"},"url":"url"}]},"purpose":"customer_signature","size":3530753,"title":"title","type":"type","url":"url"},"primary_color":"primary_color","secondary_color":"secondary_color"},"capital":{"allowed_payout_destinations":["allowed_payout_destinations"],"excluded_payout_destinations":["excluded_payout_destinations"]},"card_issuing":{"tos_acceptance":{"date":3076014,"ip":"ip","user_agent":"user_agent"}},"card_payments":{"decline_on":{"avs_failure":true,"cvc_failure":true},"statement_descriptor_prefix":"statement_descriptor_prefix","statement_descriptor_prefix_kana":"statement_descriptor_prefix_kana","statement_descriptor_prefix_kanji":"statement_descriptor_prefix_kanji"},"dashboard":{"display_name":"display_name","timezone":"timezone"},"invoices":{"default_account_tax_ids":[{"object":"tax_id","country":"country","created":1028554472,"customer":{"object":"customer","address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"balance":339185956,"business_name":"business_name","cash_balance":{"object":"cash_balance","available":{"key":733902135},"customer":"customer","customer_account":"customer_account","livemode":true,"settings":{"reconciliation_mode":"manual","using_merchant_default":true}},"created":1028554472,"currency":"usd","customer_account":"customer_account","default_source":null,"delinquent":true,"description":"description","discount":{"object":"discount","checkout_session":"checkout_session","customer":null,"customer_account":"customer_account","end":100571,"id":"obj_123","invoice":"invoice","invoice_item":"invoice_item","promotion_code":null,"schedule":"schedule","service_period_details":{"service_period_anchored_at":492609910,"start_date":1573629589},"source":{"coupon":null,"type":"coupon"},"start":109757538,"subscription":"subscription","subscription_item":"subscription_item"},"email":"email","id":"obj_123","individual_name":"individual_name","invoice_credit_balance":{"key":1267696360},"invoice_prefix":"invoice_prefix","invoice_settings":{"custom_fields":[{"name":"name","value":"value"}],"default_payment_method":{"object":"payment_method","acss_debit":{"account_number":"account_number","bank_name":"bank_name","fingerprint":"fingerprint","institution_number":"institution_number","last4":"last4","transit_number":"transit_number"},"aeon_pay":{},"affirm":{},"afterpay_clearpay":{},"alipay":{},"allow_redisplay":"unspecified","alma":{},"amazon_pay":{},"au_becs_debit":{"bsb_number":"bsb_number","fingerprint":"fingerprint","last4":"last4"},"au_pay":{},"bacs_debit":{"fingerprint":"fingerprint","last4":"last4","sort_code":"sort_code"},"bancontact":{},"billie":{},"billing_details":{"address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"email":"email","name":"name","phone":"phone","tax_id":"tax_id"},"bizum":{"buyer_id":"buyer_id"},"blik":{"buyer_id":"buyer_id"},"boleto":{"tax_id":"tax_id"},"card":{"benefits":{"issuer":"issuer","programs":["programs"]},"brand":"brand","checks":{"address_line1_check":"address_line1_check","address_postal_code_check":"address_postal_code_check","cvc_check":"cvc_check"},"country":"country","description":"description","display_brand":"display_brand","exp_month":40417826,"exp_year":1940618977,"fingerprint":"fingerprint","funding":"funding","generated_from":{"charge":"charge","payment_method_details":{"card_present":{"amount_authorized":1406151710,"benefits":{"fr_meal_voucher":{"siret":"siret"},"issuer":"issuer"},"brand":"brand","brand_product":"brand_product","capture_before":2079401320,"cardholder_name":"cardholder_name","country":"country","description":"description","emv_auth_data":"emv_auth_data","exp_month":40417826,"exp_year":1940618977,"fingerprint":"fingerprint","fleet":{"transaction_data":[{"prompt":"odometer","receipt_behavior":"print","value":"value"}]},"funding":"funding","generated_card":"generated_card","iin":"iin","incremental_authorization_supported":true,"issuer":"issuer","last4":"last4","location":"location","multicapture":{"status":"available"},"network":"network","network_transaction_id":"network_transaction_id","offline":{"stored_at":1692436047,"type":"deferred"},"overcapture_supported":true,"preferred_locales":["preferred_locales"],"read_method":"magnetic_stripe_track2","reader":"reader","reauthorization":{"status":"available"},"reauthorize_before":333613880,"receipt":{"account_type":"checking","application_cryptogram":"application_cryptogram","application_preferred_name":"application_preferred_name","authorization_code":"authorization_code","authorization_response_code":"authorization_response_code","cardholder_message":{"destinations":["point_of_sale"],"value":"value"},"cardholder_verification_method":"cardholder_verification_method","dedicated_file_name":"dedicated_file_name","terminal_verification_results":"terminal_verification_results","transaction_status_information":"transaction_status_information"},"retrieval_reference_number":"retrieval_reference_number","wallet":{"type":"samsung_pay"}},"type":"type"},"setup_attempt":null},"iin":"iin","issuer":"issuer","last4":"last4","network_token":{"exp_month":40417826,"exp_year":1940618977,"fingerprint":"fingerprint","last4":"last4","source":"user_provided","status":"active"},"networks":{"available":["available"],"preferred":"preferred"},"regulated_status":"regulated","three_d_secure_usage":{"supported":true},"wallet":{"amex_express_checkout":{},"apple_pay":{},"dynamic_last4":"dynamic_last4","google_pay":{},"link":{},"masterpass":{"billing_address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"email":"email","name":"name","shipping_address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"}},"samsung_pay":{},"type":"link","visa_checkout":{"billing_address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"email":"email","name":"name","shipping_address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"}}}},"card_present":{"benefits":{"issuer":"issuer","programs":["programs"]},"brand":"brand","brand_product":"brand_product","cardholder_name":"cardholder_name","country":"country","description":"description","exp_month":40417826,"exp_year":1940618977,"fingerprint":"fingerprint","funding":"funding","iin":"iin","issuer":"issuer","last4":"last4","networks":{"available":["available"],"preferred":"preferred"},"offline":{"stored_at":1692436047,"type":"deferred"},"preferred_locales":["preferred_locales"],"read_method":"magnetic_stripe_track2","wallet":{"type":"samsung_pay"}},"carecredit":{},"cashapp":{"buyer_id":"buyer_id","cashtag":"cashtag"},"created":1028554472,"crypto":{},"custom":{"display_name":"display_name","logo":{"content_type":"content_type","url":"url"},"payment_method_reference":"payment_method_reference","type":"type","usage":"off_session"},"customer":null,"customer_account":"customer_account","customer_balance":{},"dbarai":{},"eps":{"bank":"btv_vier_lander_bank"},"fpx":{"account_holder_type":"individual","bank":"alliance_bank"},"getflex":{},"gift_card":{"brand":"svs","exp_month":40417826,"exp_year":1940618977,"fingerprint":"fingerprint","last4":"last4"},"giropay":{},"gopay":{},"grabpay":{},"id":"obj_123","id_bank_transfer":{"bank":"mandiri","bank_code":"bank_code","bank_name":"bank_name","display_name":"display_name"},"ideal":{"bank":"nn","bic":"HANDNL2A"},"interac_present":{"brand":"brand","cardholder_name":"cardholder_name","country":"country","description":"description","exp_month":40417826,"exp_year":1940618977,"fingerprint":"fingerprint","funding":"funding","iin":"iin","issuer":"issuer","last4":"last4","networks":{"available":["available"],"preferred":"preferred"},"preferred_locales":["preferred_locales"],"read_method":"magnetic_stripe_track2"},"kakao_pay":{},"klarna":{"dob":{"day":99228,"month":104080000,"year":3704893}},"konbini":{},"kr_card":{"brand":"lotte","last4":"last4"},"latest_active_mandate":null,"link":{"email":"email","persistent_token":"persistent_token"},"livemode":true,"mb_way":{},"merpay":{},"metadata":{"key":"metadata"},"mobilepay":{},"multibanco":{},"naver_pay":{"buyer_id":"buyer_id","funding":"points"},"nz_bank_account":{"account_holder_name":"account_holder_name","bank_code":"bank_code","bank_name":"bank_name","branch_code":"branch_code","last4":"last4","suffix":"suffix"},"oxxo":{},"p24":{"bank":"noble_pay"},"pay_by_bank":{},"payco":{},"paynow":{},"paypal":{"country":"country","fingerprint":"fingerprint","payer_email":"payer_email","payer_id":"payer_id","verified_email":"verified_email"},"paypay":{},"payto":{"bsb_number":"bsb_number","last4":"last4","pay_id":"pay_id"},"pix":{"fingerprint":"fingerprint"},"promptpay":{},"qris":{},"radar_options":{"session":"session"},"rakuten_pay":{},"rechnung":{"dob":{"day":99228,"month":104080000,"year":3704893}},"redaction":{"status":"processing"},"revolut_pay":{},"samsung_pay":{},"satispay":{},"scalapay":{},"sepa_debit":{"bank_code":"bank_code","branch_code":"branch_code","country":"country","fingerprint":"fingerprint","generated_from":{"charge":null,"payment_method":null,"setup_attempt":null},"last4":"last4"},"sequra":{},"sezzle":{},"shared_payment_granted_token":"shared_payment_granted_token","shopeepay":{},"sofort":{"country":"country"},"stripe_balance":{"account":"account"},"sunbit":{},"swish":{},"tamara":{},"toss_pay":{"buyer_id":"buyer_id"},"twint":{},"type":"mb_way","upi":{"vpa":"vpa"},"us_bank_account":{"account_holder_type":"individual","account_number":"account_number","account_type":"checking","bank_name":"bank_name","financial_connections_account":"financial_connections_account","fingerprint":"fingerprint","last4":"last4","networks":{"preferred":"preferred","supported":["ach"]},"routing_number":"routing_number","status_details":{"blocked":{"network_code":"R29","reason":"bank_account_frozen"}}},"vipps":{},"wechat_pay":{},"zip":{}},"footer":"footer","rendering_options":{"amount_tax_display":"amount_tax_display","template":"template"}},"livemode":true,"marketing_attributions":[{"ad_conversion":{"consent_collected":true,"source_url":"source_url","user_agent":"user_agent"},"click_id":"click_id","occurred_at":784184717,"utm_adgroup":"utm_adgroup","utm_content":"utm_content","utm_id":"utm_id","utm_medium":"utm_medium","utm_source":"utm_source","utm_term":"utm_term"}],"metadata":{"key":"metadata"},"name":"name","next_invoice_sequence":1356358751,"phone":"phone","preferred_locales":["preferred_locales"],"redaction":{"status":"processing"},"shipping":{"address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"carrier":"carrier","name":"name","phone":"phone","tracking_number":"tracking_number"},"sources":{"object":"list","has_more":false,"data":[null]},"subscriptions":{"object":"list","has_more":false,"data":[{"object":"subscription","application":null,"application_fee_percent":282303517,"automatic_tax":{"disabled_reason":"requires_location_inputs","enabled":true,"enablement_details":{"integration_configuration_disabled_reason":{"conflicting_field":"conflicting_field"},"source":"managed_payments"},"liability":{"account":null,"type":"account"}},"billing_cycle_anchor":672980850,"billing_cycle_anchor_config":{"day_of_month":1361669285,"hour":3208676,"minute":1074026988,"month":104080000,"second":906279820},"billing_group":"billing_group","billing_mode":{"flexible":{"proration_discounts":"itemized"},"type":"classic","updated_at":295464393},"billing_schedules":[{"applies_to":[{"price":null,"type":"price"}],"bill_until":{"computed_timestamp":2082605468,"duration":{"interval":"month","interval_count":797691627},"timestamp":55126294,"type":"duration"},"key":"key"}],"billing_thresholds":{"amount_gte":1424546639,"reset_billing_cycle_anchor":true},"cancel_at":476575768,"cancel_at_period_end":true,"canceled_at":1566574183,"cancellation_details":{"comment":"comment","feedback":"other","feedback_option":null,"reason":"canceled_by_retention_policy"},"collection_details":{"requires_attention":{"failed_invoice_finalization":{"failed_at":535947403,"invoice":null},"reason":"failed_invoice_finalization"}},"collection_method":"charge_automatically","created":1028554472,"currency":"usd","customer":null,"customer_account":"customer_account","days_until_due":555548757,"default_payment_method":null,"default_source":null,"default_tax_rates":[null],"description":"description","discounts":[null],"ended_at":1730606040,"id":"obj_123","invoice_settings":{"account_tax_ids":[null],"custom_fields":[{"name":"name","value":"value"}],"description":"description","footer":"footer","issuer":{"account":null,"type":"account"}},"items":{"object":"list","has_more":false,"data":[null]},"last_price_migration_error":{"errored_at":1641242315,"failed_transitions":[{"source_price":"source_price","target_price":"target_price"}],"type":"price_uniqueness_violation"},"latest_invoice":null,"livemode":true,"managed_payments":{"enabled":true},"metadata":{"key":"metadata"},"next_pending_invoice_item_invoice":1422145209,"on_behalf_of":null,"pause_collection":{"behavior":"mark_uncollectible","resumes_at":556162772},"payment_settings":{"mandate":"mandate","payment_method_options":{"acss_debit":{"mandate_options":{"transaction_type":"personal"},"verification_method":"microdeposits"},"bacs_debit":{"debit_behavior":"debit_behavior","verification_method":"payer_name_verification"},"bancontact":{"preferred_language":"fr"},"billie":{"company_details":{"registered_address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"registered_name":"registered_name","registration_number":"registration_number","registration_type":"no_pno","vat":"vat"}},"bizum":{"mandate_options":{"amount":1413853096,"amount_type":"fixed"}},"blik":{"mandate_options":{"expires_at":833811170}},"card":{"debit_behavior":"debit_behavior","mandate_options":{"amount":1413853096,"amount_type":"maximum","description":"description"},"network":"diners","request_three_d_secure":"any"},"check_scan":{},"customer_balance":{"bank_transfer":{"eu_bank_transfer":{"country":"ES"},"type":"type"},"funding_type":"bank_transfer"},"id_bank_transfer":{},"konbini":{},"payto":{"mandate_options":{"amount":1413853096,"amount_type":"maximum","purpose":"pension"}},"pix":{"debit_behavior":"debit_behavior","expires_after_seconds":1859901103,"mandate_options":{"amount":1413853096,"amount_includes_iof":"never","end_date":"end_date","payment_schedule":"yearly"}},"sepa_debit":{"debit_behavior":"debit_behavior"},"upi":{"debit_behavior":"debit_behavior","mandate_options":{"amount":1413853096,"amount_type":"maximum","description":"description","end_date":1725067410}},"us_bank_account":{"financial_connections":{"filters":{"account_subcategories":["checking"],"institution":"institution"},"permissions":["balances"],"prefetch":["inferred_balances"]},"verification_method":"microdeposits"},"wechat_pay":{"app_id":"app_id","client":"ios"}},"payment_method_types":["vipps"],"save_default_payment_method":"off"},"pending_invoice_item_interval":{"interval":"month","interval_count":797691627},"pending_setup_intent":null,"pending_update":{"billing_cycle_anchor":672980850,"cancel_at_period_end":true,"discount":null,"discounts":[null],"expires_at":833811170,"metadata":{"key":"metadata"},"prebilling_iterations":1175045469,"presentment_details":{"presentment_currency":"usd"},"subscription_items":[null],"trial_end":816100302,"trial_from_plan":true},"prebilling":{"invoice":null,"period_end":384656733,"period_start":301041764,"update_behavior":"prebill"},"presentment_details":{"presentment_currency":"usd"},"schedule":null,"start_date":1573629589,"status":"trialing","status_details":{"paused":{"subscription":{"type":"final_payment_failure"},"transitioned_at":1968518242,"type":"subscription"}},"test_clock":null,"transfer_data":{"amount_percent":268993374,"destination":null},"trial_end":816100302,"trial_settings":{"end_behavior":{"billing_cycle_anchor":"now","missing_payment_method":"cancel"}},"trial_start":1719733753}]},"tax":{"automatic_tax":"unrecognized_location","ip_address":"ip_address","location":{"country":"country","source":"ip_address","state":"state"},"provider":"stripe"},"tax_exempt":"reverse","tax_ids":{"object":"list","has_more":false,"data":[{"object":"tax_id","country":"country","created":1028554472,"customer":null,"customer_account":"customer_account","id":"obj_123","livemode":true,"owner":{"account":null,"application":null,"customer":null,"customer_account":"customer_account","type":"customer"},"type":"ci_vat","value":"value","verification":{"status":"unverified","verified_address":"verified_address","verified_name":"verified_name"}}]},"test_clock":{"object":"test_helpers.test_clock","created":1028554472,"deletes_after":73213179,"frozen_time":2033541876,"id":"obj_123","livemode":true,"name":"name","status":"advancing","status_details":{"advancing":{"target_frozen_time":833971362}}}},"customer_account":"customer_account","id":"obj_123","livemode":true,"owner":{"account":{"object":"account","business_profile":{"annual_revenue":{"amount":1413853096,"currency":"usd","fiscal_year_end":"fiscal_year_end"},"estimated_worker_count":884794319,"mcc":"mcc","minority_owned_business_designation":["prefer_not_to_answer"],"monthly_estimated_revenue":{"amount":1413853096,"currency":"usd"},"name":"name","product_description":"product_description","specified_commercial_transactions_act_url":"specified_commercial_transactions_act_url","support_address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"support_email":"support_email","support_phone":"support_phone","support_url":"support_url","url":"url"},"business_type":"government_entity","capabilities":{"acss_debit_payments":"inactive","affirm_payments":"pending","afterpay_clearpay_payments":"inactive","alma_payments":"pending","amazon_pay_payments":"inactive","app_distribution":"inactive","au_becs_debit_payments":"active","automatic_indirect_tax":"pending","bacs_debit_payments":"active","bancontact_payments":"inactive","bank_transfer_payments":"pending","billie_payments":"active","bizum_payments":"active","blik_payments":"inactive","blik_recurring_payments":"inactive","boleto_payments":"inactive","card_issuing":"active","card_payments":"active","cartes_bancaires_payments":"active","cashapp_payments":"active","crypto_payments":"inactive","eps_payments":"inactive","fpx_payments":"active","gb_bank_transfer_payments":"pending","giropay_payments":"active","gopay_payments":"active","grabpay_payments":"pending","id_bank_transfer_payments":"pending","id_bank_transfer_payments_bca":"active","ideal_payments":"inactive","india_international_payments":"inactive","jcb_payments":"inactive","jp_bank_transfer_payments":"pending","kakao_pay_payments":"active","klarna_payments":"active","konbini_payments":"active","kr_card_payments":"inactive","legacy_payments":"active","link_payments":"inactive","mb_way_payments":"active","mobilepay_payments":"pending","multibanco_payments":"inactive","mx_bank_transfer_payments":"pending","naver_pay_payments":"active","nz_bank_account_becs_debit_payments":"active","oxxo_payments":"pending","p24_payments":"inactive","pay_by_bank_payments":"active","payco_payments":"inactive","paynow_payments":"active","paypal_payments":"inactive","paypay_payments":"inactive","payto_payments":"pending","pix_payments":"inactive","promptpay_payments":"active","qris_payments":"pending","rechnung_payments":"inactive","revolut_pay_payments":"inactive","samsung_pay_payments":"pending","satispay_payments":"pending","scalapay_payments":"inactive","sepa_bank_transfer_payments":"pending","sepa_debit_payments":"inactive","sequra_payments":"inactive","shopeepay_payments":"active","sofort_payments":"active","stripe_balance_payments":"active","sunbit_payments":"pending","swish_payments":"inactive","tax_reporting_us_1099_k":"inactive","tax_reporting_us_1099_misc":"pending","transfers":"inactive","treasury":"pending","treasury_evolve":"inactive","treasury_fifth_third":"inactive","treasury_goldman_sachs":"active","twint_payments":"inactive","upi_payments":"pending","us_bank_account_ach_payments":"pending","us_bank_transfer_payments":"pending","vipps_payments":"pending","wero_payments":"pending","zip_payments":"pending"},"charges_enabled":true,"company":{"address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"address_kana":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state","town":"town"},"address_kanji":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state","town":"town"},"administrative_address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"directors_provided":true,"directorship_declaration":{"date":3076014,"ip":"ip","user_agent":"user_agent"},"executives_provided":true,"export_license_id":"export_license_id","export_purpose_code":"export_purpose_code","name":"name","name_kana":"name_kana","name_kanji":"name_kanji","owners_provided":true,"ownership_declaration":{"date":3076014,"ip":"ip","user_agent":"user_agent"},"ownership_exemption_reason":"qualified_entity_exceeds_ownership_threshold","phone":"phone","physical_address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"principal_place_of_business":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"registration_date":{"day":99228,"month":104080000,"year":3704893},"representative_declaration":{"date":3076014,"ip":"ip","user_agent":"user_agent"},"structure":"single_member_llc","tax_id_provided":true,"tax_id_registrar":"tax_id_registrar","vat_id_provided":true,"verification":{"document":{"back":{"object":"file","created":1028554472,"expires_at":833811170,"filename":"filename","id":"obj_123","links":{"object":"list","has_more":false,"data":[null]},"purpose":"customer_signature","size":3530753,"title":"title","type":"type","url":"url"},"details":"details","details_code":"details_code","front":{"object":"file","created":1028554472,"expires_at":833811170,"filename":"filename","id":"obj_123","links":{"object":"list","has_more":false,"data":[null]},"purpose":"customer_signature","size":3530753,"title":"title","type":"type","url":"url"}}}},"controller":{"application":{"loss_liable":true,"onboarding_owner":true,"pricing_controls":true},"dashboard":{"type":"express"},"fees":{"payer":"account"},"is_controller":true,"losses":{"payments":"stripe"},"requirement_collection":"application","stripe_dashboard":{"type":"express"},"type":"account"},"country":"country","created":1028554472,"default_currency":"usd","details_submitted":true,"email":"email","external_accounts":{"object":"list","has_more":false,"data":[null]},"future_requirements":{"alternatives":[{"alternative_fields_due":["alternative_fields_due"],"original_fields_due":["original_fields_due"]}],"current_deadline":270965154,"currently_due":["currently_due"],"disabled_reason":"rejected.listed","errors":[{"code":"verification_legal_entity_structure_mismatch","details":{"partner_rejection_code":"partner_rejection_code"},"reason":"reason","requirement":"requirement"}],"eventually_due":["eventually_due"],"past_due":["past_due"],"pending_verification":["pending_verification"]},"groups":{"payments_pricing":"payments_pricing"},"id":"obj_123","individual":{"object":"person","account":"account","additional_tos_acceptances":{"account":{"date":3076014,"ip":"ip","user_agent":"user_agent"}},"address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"address_kana":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state","town":"town"},"address_kanji":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state","town":"town"},"birth_address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"created":1028554472,"dob":{"day":99228,"month":104080000,"year":3704893},"email":"email","first_name":"first_name","first_name_kana":"first_name_kana","first_name_kanji":"first_name_kanji","full_name_aliases":["full_name_aliases"],"future_requirements":{"alternatives":[{"alternative_fields_due":["alternative_fields_due"],"original_fields_due":["original_fields_due"]}],"currently_due":["currently_due"],"errors":[{"code":"verification_legal_entity_structure_mismatch","details":{"partner_rejection_code":"partner_rejection_code"},"reason":"reason","requirement":"requirement"}],"eventually_due":["eventually_due"],"past_due":["past_due"],"pending_verification":["pending_verification"]},"gender":"gender","id":"obj_123","id_number_provided":true,"id_number_secondary_provided":true,"last_name":"last_name","last_name_kana":"last_name_kana","last_name_kanji":"last_name_kanji","maiden_name":"maiden_name","metadata":{"key":"metadata"},"nationality":"nationality","phone":"phone","political_exposure":"none","registered_address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"relationship":{"authorizer":true,"director":true,"executive":true,"legal_guardian":true,"owner":true,"percent_ownership":760989685,"representative":true,"title":"title"},"requirements":{"alternatives":[{"alternative_fields_due":["alternative_fields_due"],"original_fields_due":["original_fields_due"]}],"currently_due":["currently_due"],"errors":[{"code":"verification_legal_entity_structure_mismatch","details":{"partner_rejection_code":"partner_rejection_code"},"reason":"reason","requirement":"requirement"}],"eventually_due":["eventually_due"],"past_due":["past_due"],"pending_verification":["pending_verification"]},"self_reported_income":{"amount":1413853096,"currency":"usd"},"self_reported_monthly_housing_payment":{"amount":1413853096,"currency":"usd"},"ssn_last_4_provided":true,"us_cfpb_data":{"ethnicity_details":{"ethnicity":["not_hispanic_or_latino"],"ethnicity_other":"ethnicity_other"},"race_details":{"race":["haitian"],"race_other":"race_other"},"self_identified_gender":"self_identified_gender"},"verification":{"additional_document":{"back":null,"details":"details","details_code":"details_code","front":null},"details":"details","details_code":"details_code","document":{"back":null,"details":"details","details_code":"details_code","front":null},"status":"status"}},"metadata":{"key":"metadata"},"payouts_enabled":true,"requirements":{"alternatives":[{"alternative_fields_due":["alternative_fields_due"],"original_fields_due":["original_fields_due"]}],"current_deadline":270965154,"currently_due":["currently_due"],"disabled_reason":"rejected.listed","errors":[{"code":"verification_legal_entity_structure_mismatch","details":{"partner_rejection_code":"partner_rejection_code"},"reason":"reason","requirement":"requirement"}],"eventually_due":["eventually_due"],"past_due":["past_due"],"pending_verification":["pending_verification"]},"risk_controls":{"charges":{"pause_requested":true},"payouts":{"pause_requested":true},"rejected_reason":"fraud_other"},"risk_signals":{"object":"risk_signals","session_metadata":true},"settings":{"bacs_debit_payments":{"display_name":"display_name","service_user_number":"service_user_number"},"bank_bca_onboarding":{"account_holder_name":"account_holder_name","business_account_number":"business_account_number"},"branding":{"icon":{"object":"file","created":1028554472,"expires_at":833811170,"filename":"filename","id":"obj_123","links":{"object":"list","has_more":false,"data":[null]},"purpose":"customer_signature","size":3530753,"title":"title","type":"type","url":"url"},"logo":{"object":"file","created":1028554472,"expires_at":833811170,"filename":"filename","id":"obj_123","links":{"object":"list","has_more":false,"data":[null]},"purpose":"customer_signature","size":3530753,"title":"title","type":"type","url":"url"},"primary_color":"primary_color","secondary_color":"secondary_color"},"capital":{"allowed_payout_destinations":["allowed_payout_destinations"],"excluded_payout_destinations":["excluded_payout_destinations"]},"card_issuing":{"tos_acceptance":{"date":3076014,"ip":"ip","user_agent":"user_agent"}},"card_payments":{"decline_on":{"avs_failure":true,"cvc_failure":true},"statement_descriptor_prefix":"statement_descriptor_prefix","statement_descriptor_prefix_kana":"statement_descriptor_prefix_kana","statement_descriptor_prefix_kanji":"statement_descriptor_prefix_kanji"},"dashboard":{"display_name":"display_name","timezone":"timezone"},"invoices":{"default_account_tax_ids":[{"object":"tax_id","country":"country","created":1028554472,"customer":null,"customer_account":"customer_account","id":"obj_123","livemode":true,"owner":{"account":null,"application":null,"customer":null,"customer_account":"customer_account","type":"customer"},"type":"ci_vat","value":"value","verification":{"status":"unverified","verified_address":"verified_address","verified_name":"verified_name"}}],"hosted_payment_method_save":"offer"},"payments":{"email_customers_on_successful_payment":true,"statement_descriptor":"statement_descriptor","statement_descriptor_kana":"statement_descriptor_kana","statement_descriptor_kanji":"statement_descriptor_kanji","statement_descriptor_prefix_kana":"statement_descriptor_prefix_kana","statement_descriptor_prefix_kanji":"statement_descriptor_prefix_kanji"},"payouts":{"debit_negative_balances":true,"schedule":{"delay_days":1647351405,"interval":"interval","monthly_anchor":1920305369,"monthly_payout_days":[656202210],"weekly_anchor":"weekly_anchor","weekly_payout_days":["friday"]},"statement_descriptor":"statement_descriptor"},"paypay_payments":{"additional_files":["additional_files"],"goods_type":"other","site":{"accessible":{},"in_development":{"password_provided":true,"username":"username"},"restricted":{"payment_flow_file":"payment_flow_file"},"type":"accessible"}},"sepa_debit_payments":{"creditor_id":"creditor_id"},"smart_disputes":{"auto_respond":{"preference":"on","value":"on"}},"tax_forms":{"consented_to_paperless_delivery":true},"treasury":{"tos_acceptance":{"date":3076014,"ip":"ip","user_agent":"user_agent"}},"wechat_pay_mobile_web_payments":{"domains":["domains"]}},"tos_acceptance":{"date":3076014,"ip":"ip","service_agreement":"service_agreement","user_agent":"user_agent"},"type":"none"},"application":{"object":"application","id":"obj_123","name":"name"},"customer":{"object":"customer","address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"balance":339185956,"business_name":"business_name","cash_balance":{"object":"cash_balance","available":{"key":733902135},"customer":"customer","customer_account":"customer_account","livemode":true,"settings":{"reconciliation_mode":"manual","using_merchant_default":true}},"created":1028554472,"currency":"usd","customer_account":"customer_account","default_source":null,"delinquent":true,"description":"description","discount":{"object":"discount","checkout_session":"checkout_session","customer":null,"customer_account":"customer_account","end":100571,"id":"obj_123","invoice":"invoice","invoice_item":"invoice_item","promotion_code":null,"schedule":"schedule","service_period_details":{"service_period_anchored_at":492609910,"start_date":1573629589},"source":{"coupon":null,"type":"coupon"},"start":109757538,"subscription":"subscription","subscription_item":"subscription_item"},"email":"email","id":"obj_123","individual_name":"individual_name","invoice_credit_balance":{"key":1267696360},"invoice_prefix":"invoice_prefix","invoice_settings":{"custom_fields":[{"name":"name","value":"value"}],"default_payment_method":{"object":"payment_method","acss_debit":{"account_number":"account_number","bank_name":"bank_name","fingerprint":"fingerprint","institution_number":"institution_number","last4":"last4","transit_number":"transit_number"},"aeon_pay":{},"affirm":{},"afterpay_clearpay":{},"alipay":{},"allow_redisplay":"unspecified","alma":{},"amazon_pay":{},"au_becs_debit":{"bsb_number":"bsb_number","fingerprint":"fingerprint","last4":"last4"},"au_pay":{},"bacs_debit":{"fingerprint":"fingerprint","last4":"last4","sort_code":"sort_code"},"bancontact":{},"billie":{},"billing_details":{"address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"email":"email","name":"name","phone":"phone","tax_id":"tax_id"},"bizum":{"buyer_id":"buyer_id"},"blik":{"buyer_id":"buyer_id"},"boleto":{"tax_id":"tax_id"},"card":{"benefits":{"issuer":"issuer","programs":["programs"]},"brand":"brand","checks":{"address_line1_check":"address_line1_check","address_postal_code_check":"address_postal_code_check","cvc_check":"cvc_check"},"country":"country","description":"description","display_brand":"display_brand","exp_month":40417826,"exp_year":1940618977,"fingerprint":"fingerprint","funding":"funding","generated_from":{"charge":"charge","payment_method_details":{"card_present":{"amount_authorized":1406151710,"benefits":{"fr_meal_voucher":{"siret":"siret"},"issuer":"issuer"},"brand":"brand","brand_product":"brand_product","capture_before":2079401320,"cardholder_name":"cardholder_name","country":"country","description":"description","emv_auth_data":"emv_auth_data","exp_month":40417826,"exp_year":1940618977,"fingerprint":"fingerprint","fleet":{"transaction_data":[{"prompt":"odometer","receipt_behavior":"print","value":"value"}]},"funding":"funding","generated_card":"generated_card","iin":"iin","incremental_authorization_supported":true,"issuer":"issuer","last4":"last4","location":"location","multicapture":{"status":"available"},"network":"network","network_transaction_id":"network_transaction_id","offline":{"stored_at":1692436047,"type":"deferred"},"overcapture_supported":true,"preferred_locales":["preferred_locales"],"read_method":"magnetic_stripe_track2","reader":"reader","reauthorization":{"status":"available"},"reauthorize_before":333613880,"receipt":{"account_type":"checking","application_cryptogram":"application_cryptogram","application_preferred_name":"application_preferred_name","authorization_code":"authorization_code","authorization_response_code":"authorization_response_code","cardholder_message":{"destinations":["point_of_sale"],"value":"value"},"cardholder_verification_method":"cardholder_verification_method","dedicated_file_name":"dedicated_file_name","terminal_verification_results":"terminal_verification_results","transaction_status_information":"transaction_status_information"},"retrieval_reference_number":"retrieval_reference_number","wallet":{"type":"samsung_pay"}},"type":"type"},"setup_attempt":null},"iin":"iin","issuer":"issuer","last4":"last4","network_token":{"exp_month":40417826,"exp_year":1940618977,"fingerprint":"fingerprint","last4":"last4","source":"user_provided","status":"active"},"networks":{"available":["available"],"preferred":"preferred"},"regulated_status":"regulated","three_d_secure_usage":{"supported":true},"wallet":{"amex_express_checkout":{},"apple_pay":{},"dynamic_last4":"dynamic_last4","google_pay":{},"link":{},"masterpass":{"billing_address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"email":"email","name":"name","shipping_address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"}},"samsung_pay":{},"type":"link","visa_checkout":{"billing_address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"email":"email","name":"name","shipping_address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"}}}},"card_present":{"benefits":{"issuer":"issuer","programs":["programs"]},"brand":"brand","brand_product":"brand_product","cardholder_name":"cardholder_name","country":"country","description":"description","exp_month":40417826,"exp_year":1940618977,"fingerprint":"fingerprint","funding":"funding","iin":"iin","issuer":"issuer","last4":"last4","networks":{"available":["available"],"preferred":"preferred"},"offline":{"stored_at":1692436047,"type":"deferred"},"preferred_locales":["preferred_locales"],"read_method":"magnetic_stripe_track2","wallet":{"type":"samsung_pay"}},"carecredit":{},"cashapp":{"buyer_id":"buyer_id","cashtag":"cashtag"},"created":1028554472,"crypto":{},"custom":{"display_name":"display_name","logo":{"content_type":"content_type","url":"url"},"payment_method_reference":"payment_method_reference","type":"type","usage":"off_session"},"customer":null,"customer_account":"customer_account","customer_balance":{},"dbarai":{},"eps":{"bank":"btv_vier_lander_bank"},"fpx":{"account_holder_type":"individual","bank":"alliance_bank"},"getflex":{},"gift_card":{"brand":"svs","exp_month":40417826,"exp_year":1940618977,"fingerprint":"fingerprint","last4":"last4"},"giropay":{},"gopay":{},"grabpay":{},"id":"obj_123","id_bank_transfer":{"bank":"mandiri","bank_code":"bank_code","bank_name":"bank_name","display_name":"display_name"},"ideal":{"bank":"nn","bic":"HANDNL2A"},"interac_present":{"brand":"brand","cardholder_name":"cardholder_name","country":"country","description":"description","exp_month":40417826,"exp_year":1940618977,"fingerprint":"fingerprint","funding":"funding","iin":"iin","issuer":"issuer","last4":"last4","networks":{"available":["available"],"preferred":"preferred"},"preferred_locales":["preferred_locales"],"read_method":"magnetic_stripe_track2"},"kakao_pay":{},"klarna":{"dob":{"day":99228,"month":104080000,"year":3704893}},"konbini":{},"kr_card":{"brand":"lotte","last4":"last4"},"latest_active_mandate":null,"link":{"email":"email","persistent_token":"persistent_token"},"livemode":true,"mb_way":{},"merpay":{},"metadata":{"key":"metadata"},"mobilepay":{},"multibanco":{},"naver_pay":{"buyer_id":"buyer_id","funding":"points"},"nz_bank_account":{"account_holder_name":"account_holder_name","bank_code":"bank_code","bank_name":"bank_name","branch_code":"branch_code","last4":"last4","suffix":"suffix"},"oxxo":{},"p24":{"bank":"noble_pay"},"pay_by_bank":{},"payco":{},"paynow":{},"paypal":{"country":"country","fingerprint":"fingerprint","payer_email":"payer_email","payer_id":"payer_id","verified_email":"verified_email"},"paypay":{},"payto":{"bsb_number":"bsb_number","last4":"last4","pay_id":"pay_id"},"pix":{"fingerprint":"fingerprint"},"promptpay":{},"qris":{},"radar_options":{"session":"session"},"rakuten_pay":{},"rechnung":{"dob":{"day":99228,"month":104080000,"year":3704893}},"redaction":{"status":"processing"},"revolut_pay":{},"samsung_pay":{},"satispay":{},"scalapay":{},"sepa_debit":{"bank_code":"bank_code","branch_code":"branch_code","country":"country","fingerprint":"fingerprint","generated_from":{"charge":null,"payment_method":null,"setup_attempt":null},"last4":"last4"},"sequra":{},"sezzle":{},"shared_payment_granted_token":"shared_payment_granted_token","shopeepay":{},"sofort":{"country":"country"},"stripe_balance":{"account":"account"},"sunbit":{},"swish":{},"tamara":{},"toss_pay":{"buyer_id":"buyer_id"},"twint":{},"type":"mb_way","upi":{"vpa":"vpa"},"us_bank_account":{"account_holder_type":"individual","account_number":"account_number","account_type":"checking","bank_name":"bank_name","financial_connections_account":"financial_connections_account","fingerprint":"fingerprint","last4":"last4","networks":{"preferred":"preferred","supported":["ach"]},"routing_number":"routing_number","status_details":{"blocked":{"network_code":"R29","reason":"bank_account_frozen"}}},"vipps":{},"wechat_pay":{},"zip":{}},"footer":"footer","rendering_options":{"amount_tax_display":"amount_tax_display","template":"template"}},"livemode":true,"marketing_attributions":[{"ad_conversion":{"consent_collected":true,"source_url":"source_url","user_agent":"user_agent"},"click_id":"click_id","occurred_at":784184717,"utm_adgroup":"utm_adgroup","utm_content":"utm_content","utm_id":"utm_id","utm_medium":"utm_medium","utm_source":"utm_source","utm_term":"utm_term"}],"metadata":{"key":"metadata"},"name":"name","next_invoice_sequence":1356358751,"phone":"phone","preferred_locales":["preferred_locales"],"redaction":{"status":"processing"},"shipping":{"address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"carrier":"carrier","name":"name","phone":"phone","tracking_number":"tracking_number"},"sources":{"object":"list","has_more":false,"data":[null]},"subscriptions":{"object":"list","has_more":false,"data":[{"object":"subscription","application":null,"application_fee_percent":282303517,"automatic_tax":{"disabled_reason":"requires_location_inputs","enabled":true,"enablement_details":{"integration_configuration_disabled_reason":{"conflicting_field":"conflicting_field"},"source":"managed_payments"},"liability":{"account":null,"type":"account"}},"billing_cycle_anchor":672980850,"billing_cycle_anchor_config":{"day_of_month":1361669285,"hour":3208676,"minute":1074026988,"month":104080000,"second":906279820},"billing_group":"billing_group","billing_mode":{"flexible":{"proration_discounts":"itemized"},"type":"classic","updated_at":295464393},"billing_schedules":[{"applies_to":[{"price":null,"type":"price"}],"bill_until":{"computed_timestamp":2082605468,"duration":{"interval":"month","interval_count":797691627},"timestamp":55126294,"type":"duration"},"key":"key"}],"billing_thresholds":{"amount_gte":1424546639,"reset_billing_cycle_anchor":true},"cancel_at":476575768,"cancel_at_period_end":true,"canceled_at":1566574183,"cancellation_details":{"comment":"comment","feedback":"other","feedback_option":null,"reason":"canceled_by_retention_policy"},"collection_details":{"requires_attention":{"failed_invoice_finalization":{"failed_at":535947403,"invoice":null},"reason":"failed_invoice_finalization"}},"collection_method":"charge_automatically","created":1028554472,"currency":"usd","customer":null,"customer_account":"customer_account","days_until_due":555548757,"default_payment_method":null,"default_source":null,"default_tax_rates":[null],"description":"description","discounts":[null],"ended_at":1730606040,"id":"obj_123","invoice_settings":{"account_tax_ids":[null],"custom_fields":[{"name":"name","value":"value"}],"description":"description","footer":"footer","issuer":{"account":null,"type":"account"}},"items":{"object":"list","has_more":false,"data":[null]},"last_price_migration_error":{"errored_at":1641242315,"failed_transitions":[{"source_price":"source_price","target_price":"target_price"}],"type":"price_uniqueness_violation"},"latest_invoice":null,"livemode":true,"managed_payments":{"enabled":true},"metadata":{"key":"metadata"},"next_pending_invoice_item_invoice":1422145209,"on_behalf_of":null,"pause_collection":{"behavior":"mark_uncollectible","resumes_at":556162772},"payment_settings":{"mandate":"mandate","payment_method_options":{"acss_debit":{"mandate_options":{"transaction_type":"personal"},"verification_method":"microdeposits"},"bacs_debit":{"debit_behavior":"debit_behavior","verification_method":"payer_name_verification"},"bancontact":{"preferred_language":"fr"},"billie":{"company_details":{"registered_address":{"city":"city","country":"country","line1":"line1","line2":"line2","postal_code":"postal_code","state":"state"},"registered_name":"registered_name","registration_number":"registration_number","registration_type":"no_pno","vat":"vat"}},"bizum":{"mandate_options":{"amount":1413853096,"amount_type":"fixed"}},"blik":{"mandate_options":{"expires_at":833811170}},"card":{"debit_behavior":"debit_behavior","mandate_options":{"amount":1413853096,"amount_type":"maximum","description":"description"},"network":"diners","request_three_d_secure":"any"},"check_scan":{},"customer_balance":{"bank_transfer":{"eu_bank_transfer":{"country":"ES"},"type":"type"},"funding_type":"bank_transfer"},"id_bank_transfer":{},"konbini":{},"payto":{"mandate_options":{"amount":1413853096,"amount_type":"maximum","purpose":"pension"}},"pix":{"debit_behavior":"debit_behavior","expires_after_seconds":1859901103,"mandate_options":{"amount":1413853096,"amount_includes_iof":"never","end_date":"end_date","payment_schedule":"yearly"}},"sepa_debit":{"debit_behavior":"debit_behavior"},"upi":{"debit_behavior":"debit_behavior","mandate_options":{"amount":1413853096,"amount_type":"maximum","description":"description","end_date":1725067410}},"us_bank_account":{"financial_connections":{"filters":{"account_subcategories":["checking"],"institution":"institution"},"permissions":["balances"],"prefetch":["inferred_balances"]},"verification_method":"microdeposits"},"wechat_pay":{"app_id":"app_id","client":"ios"}},"payment_method_types":["vipps"],"save_default_payment_method":"off"},"pending_invoice_item_interval":{"interval":"month","interval_count":797691627},"pending_setup_intent":null,"pending_update":{"billing_cycle_anchor":672980850,"cancel_at_period_end":true,"discount":null,"discounts":[null],"expires_at":833811170,"metadata":{"key":"metadata"},"prebilling_iterations":1175045469,"presentment_details":{"presentment_currency":"usd"},"subscription_items":[null],"trial_end":816100302,"trial_from_plan":true},"prebilling":{"invoice":null,"period_end":384656733,"period_start":301041764,"update_behavior":"prebill"},"presentment_details":{"presentment_currency":"usd"},"schedule":null,"start_date":1573629589,"status":"trialing","status_details":{"paused":{"subscription":{"type":"final_payment_failure"},"transitioned_at":1968518242,"type":"subscription"}},"test_clock":null,"transfer_data":{"amount_percent":268993374,"destination":null},"trial_end":816100302,"trial_settings":{"end_behavior":{"billing_cycle_anchor":"now","missing_payment_method":"cancel"}},"trial_start":1719733753}]},"tax":{"automatic_tax":"unrecognized_location","ip_address":"ip_address","location":{"country":"country","source":"ip_address","state":"state"},"provider":"stripe"},"tax_exempt":"reverse","tax_ids":{"object":"list","has_more":false,"data":[{"object":"tax_id","country":"country","created":1028554472,"customer":null,"customer_account":"customer_account","id":"obj_123","livemode":true,"owner":{"account":null,"application":null,"customer":null,"customer_account":"customer_account","type":"customer"},"type":"ci_vat","value":"value","verification":{"status":"unverified","verified_address":"verified_address","verified_name":"verified_name"}}]},"test_clock":{"object":"test_helpers.test_clock","created":1028554472,"deletes_after":73213179,"frozen_time":2033541876,"id":"obj_123","livemode":true,"name":"name","status":"advancing","status_details":{"advancing":{"target_frozen_time":833971362}}}},"customer_account":"customer_account","type":"customer"},"type":"ci_vat","value":"value","verification":{"status":"unverified","verified_address":"verified_address","verified_name":"verified_name"}}],"hosted_payment_method_save":"offer"},"payments":{"email_customers_on_successful_payment":true,"statement_descriptor":"statement_descriptor","statement_descriptor_kana":"statement_descriptor_kana","statement_descriptor_kanji":"statement_descriptor_kanji","statement_descriptor_prefix_kana":"statement_descriptor_prefix_kana","statement_descriptor_prefix_kanji":"statement_descriptor_prefix_kanji"},"payouts":{"debit_negative_balances":true,"schedule":{"delay_days":1647351405,"interval":"interval","monthly_anchor":1920305369,"monthly_payout_days":[656202210],"weekly_anchor":"weekly_anchor","weekly_payout_days":["friday"]},"statement_descriptor":"statement_descriptor"},"paypay_payments":{"additional_files":["additional_files"],"goods_type":"other","site":{"accessible":{},"in_development":{"password_provided":true,"username":"username"},"restricted":{"payment_flow_file":"payment_flow_file"},"type":"accessible"}},"sepa_debit_payments":{"creditor_id":"creditor_id"},"smart_disputes":{"auto_respond":{"preference":"on","value":"on"}},"tax_forms":{"consented_to_paperless_delivery":true},"treasury":{"tos_acceptance":{"date":3076014,"ip":"ip","user_agent":"user_agent"}},"wechat_pay_mobile_web_payments":{"domains":["domains"]}},"tos_acceptance":{"date":3076014,"ip":"ip","service_agreement":"service_agreement","user_agent":"user_agent"},"type":"none"}',
      },
    ]);
    const account = await stripe.v1.accounts.retrieve('acc_123');
    expect(account).not.to.be.null;
  });

  it('test_accounts_login_links_post', async function() {
    const loginLink = await stripe.v1.accounts.createLoginLink(
      'acct_xxxxxxxxxxxxx'
    );
    expect(loginLink).not.to.be.null;
  });

  it('test_accounts_persons_delete', async function() {
    const deleted = await stripe.v1.accounts.deletePerson(
      'acct_xxxxxxxxxxxxx',
      'person_xxxxxxxxxxxxx'
    );
    expect(deleted).not.to.be.null;
  });

  it('test_accounts_persons_get', async function() {
    const persons = await stripe.v1.accounts.listPersons('acct_xxxxxxxxxxxxx', {
      limit: 3,
    });
    expect(persons).not.to.be.null;
  });

  it('test_accounts_persons_get_2', async function() {
    const person = await stripe.v1.accounts.retrievePerson(
      'acct_xxxxxxxxxxxxx',
      'person_xxxxxxxxxxxxx'
    );
    expect(person).not.to.be.null;
  });

  it('test_accounts_persons_post', async function() {
    const person = await stripe.v1.accounts.createPerson('acct_xxxxxxxxxxxxx', {
      first_name: 'Jane',
      last_name: 'Diaz',
    });
    expect(person).not.to.be.null;
  });

  it('test_accounts_persons_post_2', async function() {
    const person = await stripe.v1.accounts.updatePerson(
      'acct_xxxxxxxxxxxxx',
      'person_xxxxxxxxxxxxx',
      {
        metadata: {
          order_id: '6735',
        },
      }
    );
    expect(person).not.to.be.null;
  });

  it('test_accounts_post', async function() {
    const account = await stripe.v1.accounts.create({
      type: 'custom',
      country: 'US',
      email: 'jenny.rosen@example.com',
      capabilities: {
        card_payments: {
          requested: true,
        },
        transfers: {
          requested: true,
        },
      },
    });
    expect(account).not.to.be.null;
  });

  it('test_accounts_post_2', async function() {
    const account = await stripe.v1.accounts.update('acct_xxxxxxxxxxxxx', {
      metadata: {
        order_id: '6735',
      },
    });
    expect(account).not.to.be.null;
  });

  it('test_accounts_reject_post', async function() {
    const account = await stripe.v1.accounts.reject('acct_xxxxxxxxxxxxx', {
      reason: 'fraud_other',
    });
    expect(account).not.to.be.null;
  });

  it('test_application_fees_get', async function() {
    const applicationFees = await stripe.v1.applicationFees.list({
      limit: 3,
    });
    expect(applicationFees).not.to.be.null;
  });

  it('test_application_fees_get_2', async function() {
    const applicationFee = await stripe.v1.applicationFees.retrieve(
      'fee_xxxxxxxxxxxxx'
    );
    expect(applicationFee).not.to.be.null;
  });

  it('test_application_fees_refunds_get', async function() {
    const feeRefunds = await stripe.v1.applicationFees.listRefunds(
      'fee_xxxxxxxxxxxxx',
      {
        limit: 3,
      }
    );
    expect(feeRefunds).not.to.be.null;
  });

  it('test_application_fees_refunds_get_2', async function() {
    const feeRefund = await stripe.v1.applicationFees.retrieveRefund(
      'fee_xxxxxxxxxxxxx',
      'fr_xxxxxxxxxxxxx'
    );
    expect(feeRefund).not.to.be.null;
  });

  it('test_application_fees_refunds_post', async function() {
    const feeRefund = await stripe.v1.applicationFees.createRefund(
      'fee_xxxxxxxxxxxxx'
    );
    expect(feeRefund).not.to.be.null;
  });

  it('test_application_fees_refunds_post_2', async function() {
    const feeRefund = await stripe.v1.applicationFees.updateRefund(
      'fee_xxxxxxxxxxxxx',
      'fr_xxxxxxxxxxxxx',
      {
        metadata: {
          order_id: '6735',
        },
      }
    );
    expect(feeRefund).not.to.be.null;
  });

  it('test_apps_secrets_delete_post', async function() {
    const secret = await stripe.v1.apps.secrets.deleteWhere({
      name: 'my-api-key',
      scope: {
        type: 'account',
      },
    });
    expect(secret).not.to.be.null;
  });

  it('test_apps_secrets_find_get', async function() {
    const secret = await stripe.v1.apps.secrets.find({
      name: 'sec_123',
      scope: {
        type: 'account',
      },
    });
    expect(secret).not.to.be.null;
  });

  it('test_apps_secrets_get', async function() {
    const secrets = await stripe.v1.apps.secrets.list({
      scope: {
        type: 'account',
      },
      limit: 2,
    });
    expect(secrets).not.to.be.null;
  });

  it('test_apps_secrets_get_2', async function() {
    const secrets = await stripe.v1.apps.secrets.list({
      scope: {
        type: 'account',
      },
      limit: 2,
    });
    expect(secrets).not.to.be.null;
  });

  it('test_apps_secrets_post', async function() {
    const secret = await stripe.v1.apps.secrets.create({
      name: 'sec_123',
      payload: 'very secret string',
      scope: {
        type: 'account',
      },
    });
    expect(secret).not.to.be.null;
  });

  it('test_apps_secrets_post_2', async function() {
    const secret = await stripe.v1.apps.secrets.create({
      name: 'my-api-key',
      payload: 'secret_key_xxxxxx',
      scope: {
        type: 'account',
      },
    });
    expect(secret).not.to.be.null;
  });

  it('test_balance_transactions_get', async function() {
    const balanceTransactions = await stripe.v1.balanceTransactions.list({
      limit: 3,
    });
    expect(balanceTransactions).not.to.be.null;
  });

  it('test_balance_transactions_get_2', async function() {
    const balanceTransaction = await stripe.v1.balanceTransactions.retrieve(
      'txn_xxxxxxxxxxxxx'
    );
    expect(balanceTransaction).not.to.be.null;
  });

  it('test_billing_portal_configurations_get', async function() {
    const configurations = await stripe.v1.billingPortal.configurations.list({
      limit: 3,
    });
    expect(configurations).not.to.be.null;
  });

  it('test_billing_portal_configurations_get_2', async function() {
    const configuration = await stripe.v1.billingPortal.configurations.retrieve(
      'bpc_xxxxxxxxxxxxx'
    );
    expect(configuration).not.to.be.null;
  });

  it('test_billing_portal_configurations_post', async function() {
    const configuration = await stripe.v1.billingPortal.configurations.create({
      features: {
        customer_update: {
          allowed_updates: ['email', 'tax_id'],
          enabled: true,
        },
        invoice_history: {
          enabled: true,
        },
      },
      business_profile: {
        privacy_policy_url: 'https://example.com/privacy',
        terms_of_service_url: 'https://example.com/terms',
      },
    });
    expect(configuration).not.to.be.null;
  });

  it('test_billing_portal_configurations_post_2', async function() {
    const configuration = await stripe.v1.billingPortal.configurations.update(
      'bpc_xxxxxxxxxxxxx',
      {
        business_profile: {
          privacy_policy_url: 'https://example.com/privacy',
          terms_of_service_url: 'https://example.com/terms',
        },
      }
    );
    expect(configuration).not.to.be.null;
  });

  it('test_billing_portal_sessions_post', async function() {
    const session = await stripe.v1.billingPortal.sessions.create({
      customer: 'cus_xxxxxxxxxxxxx',
      return_url: 'https://example.com/account',
    });
    expect(session).not.to.be.null;
  });

  it('test_charges_capture_post', async function() {
    const charge = await stripe.v1.charges.capture('ch_xxxxxxxxxxxxx');
    expect(charge).not.to.be.null;
  });

  it('test_charges_get', async function() {
    const charges = await stripe.v1.charges.list({
      limit: 3,
    });
    expect(charges).not.to.be.null;
  });

  it('test_charges_get_2', async function() {
    const charge = await stripe.v1.charges.retrieve('ch_xxxxxxxxxxxxx');
    expect(charge).not.to.be.null;
  });

  it('test_charges_post', async function() {
    const charge = await stripe.v1.charges.create({
      amount: 2000,
      currency: 'usd',
      source: 'tok_xxxx',
      description:
        'My First Test Charge (created for API docs at https://www.stripe.com/docs/api)',
    });
    expect(charge).not.to.be.null;
  });

  it('test_charges_post_2', async function() {
    const charge = await stripe.v1.charges.update('ch_xxxxxxxxxxxxx', {
      metadata: {
        order_id: '6735',
      },
    });
    expect(charge).not.to.be.null;
  });

  it('test_charges_search_get', async function() {
    const charges = await stripe.v1.charges.search({
      query: "amount>999 AND metadata['order_id']:'6735'",
    });
    expect(charges).not.to.be.null;
  });

  it('test_checkout_sessions_expire_post', async function() {
    const session = await stripe.v1.checkout.sessions.expire('sess_xyz');
    expect(session).not.to.be.null;
  });

  it('test_checkout_sessions_expire_post_2', async function() {
    const session = await stripe.v1.checkout.sessions.expire(
      'cs_test_xxxxxxxxxxxxx'
    );
    expect(session).not.to.be.null;
  });

  it('test_checkout_sessions_get', async function() {
    const sessions = await stripe.v1.checkout.sessions.list({
      limit: 3,
    });
    expect(sessions).not.to.be.null;
  });

  it('test_checkout_sessions_get_2', async function() {
    const session = await stripe.v1.checkout.sessions.retrieve(
      'cs_test_xxxxxxxxxxxxx'
    );
    expect(session).not.to.be.null;
  });

  it('test_checkout_sessions_line_items_get', async function() {
    const lineItems = await stripe.v1.checkout.sessions.listLineItems(
      'sess_xyz'
    );
    expect(lineItems).not.to.be.null;
  });

  it('test_checkout_sessions_post', async function() {
    const session = await stripe.v1.checkout.sessions.create({
      success_url: 'https://example.com/success',
      cancel_url: 'https://example.com/cancel',
      mode: 'payment',
      shipping_options: [
        {
          shipping_rate: 'shr_standard',
        },
        {
          shipping_rate_data: {
            display_name: 'Standard',
            delivery_estimate: {
              minimum: {
                unit: 'day',
                value: 5,
              },
              maximum: {
                unit: 'day',
                value: 7,
              },
            },
          },
        },
      ],
    });
    expect(session).not.to.be.null;
  });

  it('test_checkout_sessions_post_2', async function() {
    const session = await stripe.v1.checkout.sessions.create({
      success_url: 'https://example.com/success',
      line_items: [
        {
          price: 'price_xxxxxxxxxxxxx',
          quantity: 2,
        },
      ],
      mode: 'payment',
    });
    expect(session).not.to.be.null;
  });

  it('test_core_events_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/events/ll_123',
        response:
          '{"object":"v2.core.event","changes":{"int_key":123,"string_key":"value","boolean_key":true,"object_key":{"object_int_key":123,"object_string_key":"value","object_boolean_key":true},"array_key":[1,2,3]},"context":"context","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"reason":{"request":{"client":{"api_key":{"id":"obj_123"},"dashboard_user":{"email":"email","ip_address":"ip_address","machine_identifier":"machine_identifier"},"stripe_action":{},"type":"api_key"},"id":"obj_123","idempotency_key":"idempotency_key"},"type":"request"},"snapshot_event":"snapshot_event","type":"type"}',
      },
    ]);
    const event = await stripe.v2.core.events.retrieve('ll_123');
    expect(event).not.to.be.null;
  });

  it('test_country_specs_get', async function() {
    const countrySpecs = await stripe.v1.countrySpecs.list({
      limit: 3,
    });
    expect(countrySpecs).not.to.be.null;
  });

  it('test_country_specs_get_2', async function() {
    const countrySpec = await stripe.v1.countrySpecs.retrieve('US');
    expect(countrySpec).not.to.be.null;
  });

  it('test_coupons_delete', async function() {
    const deleted = await stripe.v1.coupons.del('Z4OV52SU');
    expect(deleted).not.to.be.null;
  });

  it('test_coupons_get', async function() {
    const coupons = await stripe.v1.coupons.list({
      limit: 3,
    });
    expect(coupons).not.to.be.null;
  });

  it('test_coupons_get_2', async function() {
    const coupon = await stripe.v1.coupons.retrieve('Z4OV52SU');
    expect(coupon).not.to.be.null;
  });

  it('test_coupons_post', async function() {
    const coupon = await stripe.v1.coupons.create({
      percent_off: 25.5,
      duration: 'once',
    });
    expect(coupon).not.to.be.null;
  });

  it('test_coupons_post_2', async function() {
    const coupon = await stripe.v1.coupons.update('Z4OV52SU', {
      metadata: {
        order_id: '6735',
      },
    });
    expect(coupon).not.to.be.null;
  });

  it('test_credit_notes_get', async function() {
    const creditNotes = await stripe.v1.creditNotes.list({
      limit: 3,
    });
    expect(creditNotes).not.to.be.null;
  });

  it('test_credit_notes_lines_get', async function() {
    const creditNoteLineItems = await stripe.v1.creditNotes.listLineItems(
      'cn_xxxxxxxxxxxxx',
      {
        limit: 3,
      }
    );
    expect(creditNoteLineItems).not.to.be.null;
  });

  it('test_credit_notes_post', async function() {
    const creditNote = await stripe.v1.creditNotes.create({
      invoice: 'in_xxxxxxxxxxxxx',
      lines: [
        {
          type: 'invoice_line_item',
          invoice_line_item: 'il_xxxxxxxxxxxxx',
          quantity: 1,
        },
      ],
    });
    expect(creditNote).not.to.be.null;
  });

  it('test_credit_notes_preview_get', async function() {
    const creditNote = await stripe.v1.creditNotes.preview({
      invoice: 'in_xxxxxxxxxxxxx',
      lines: [
        {
          type: 'invoice_line_item',
          invoice_line_item: 'il_xxxxxxxxxxxxx',
          quantity: 1,
        },
      ],
    });
    expect(creditNote).not.to.be.null;
  });

  it('test_credit_notes_preview_lines_get', async function() {
    const creditNoteLineItems = await stripe.v1.creditNotes.listPreviewLineItems(
      {
        limit: 3,
        invoice: 'in_xxxxxxxxxxxxx',
      }
    );
    expect(creditNoteLineItems).not.to.be.null;
  });

  it('test_credit_notes_void_post', async function() {
    const creditNote = await stripe.v1.creditNotes.voidCreditNote(
      'cn_xxxxxxxxxxxxx'
    );
    expect(creditNote).not.to.be.null;
  });

  it('test_customer_sessions_post', async function() {
    const customerSession = await stripe.v1.customerSessions.create({
      customer: 'cus_123',
      components: {
        buy_button: {
          enabled: true,
        },
      },
    });
    expect(customerSession).not.to.be.null;
  });

  it('test_customers_balance_transactions_get', async function() {
    const customerBalanceTransactions = await stripe.v1.customers.listBalanceTransactions(
      'cus_xxxxxxxxxxxxx',
      {
        limit: 3,
      }
    );
    expect(customerBalanceTransactions).not.to.be.null;
  });

  it('test_customers_balance_transactions_get_2', async function() {
    const customerBalanceTransaction = await stripe.v1.customers.retrieveBalanceTransaction(
      'cus_xxxxxxxxxxxxx',
      'cbtxn_xxxxxxxxxxxxx'
    );
    expect(customerBalanceTransaction).not.to.be.null;
  });

  it('test_customers_balance_transactions_post', async function() {
    const customerBalanceTransaction = await stripe.v1.customers.createBalanceTransaction(
      'cus_xxxxxxxxxxxxx',
      {
        amount: -500,
        currency: 'usd',
      }
    );
    expect(customerBalanceTransaction).not.to.be.null;
  });

  it('test_customers_balance_transactions_post_2', async function() {
    const customerBalanceTransaction = await stripe.v1.customers.updateBalanceTransaction(
      'cus_xxxxxxxxxxxxx',
      'cbtxn_xxxxxxxxxxxxx',
      {
        metadata: {
          order_id: '6735',
        },
      }
    );
    expect(customerBalanceTransaction).not.to.be.null;
  });

  it('test_customers_cash_balance_get', async function() {
    const cashBalance = await stripe.v1.customers.retrieveCashBalance(
      'cus_123'
    );
    expect(cashBalance).not.to.be.null;
  });

  it('test_customers_cash_balance_post', async function() {
    const cashBalance = await stripe.v1.customers.updateCashBalance('cus_123', {
      settings: {
        reconciliation_mode: 'manual',
      },
    });
    expect(cashBalance).not.to.be.null;
  });

  it('test_customers_cash_balance_transactions_get', async function() {
    const customerCashBalanceTransactions = await stripe.v1.customers.listCashBalanceTransactions(
      'cus_123',
      {
        limit: 3,
      }
    );
    expect(customerCashBalanceTransactions).not.to.be.null;
  });

  it('test_customers_delete', async function() {
    const deleted = await stripe.v1.customers.del('cus_xxxxxxxxxxxxx');
    expect(deleted).not.to.be.null;
  });

  it('test_customers_funding_instructions_post', async function() {
    const fundingInstructions = await stripe.v1.customers.createFundingInstructions(
      'cus_123',
      {
        bank_transfer: {
          requested_address_types: ['zengin'],
          type: 'jp_bank_transfer',
        },
        currency: 'usd',
        funding_type: 'bank_transfer',
      }
    );
    expect(fundingInstructions).not.to.be.null;
  });

  it('test_customers_get', async function() {
    const customers = await stripe.v1.customers.list({
      limit: 3,
    });
    expect(customers).not.to.be.null;
  });

  it('test_customers_get_2', async function() {
    const customers = await stripe.v1.customers.list({
      limit: 3,
    });
    expect(customers).not.to.be.null;
  });

  it('test_customers_get_3', async function() {
    const customer = await stripe.v1.customers.retrieve('cus_xxxxxxxxxxxxx');
    expect(customer).not.to.be.null;
  });

  it('test_customers_payment_methods_get', async function() {
    const paymentMethods = await stripe.v1.customers.listPaymentMethods(
      'cus_xyz',
      {
        type: 'card',
      }
    );
    expect(paymentMethods).not.to.be.null;
  });

  it('test_customers_payment_methods_get_2', async function() {
    const paymentMethods = await stripe.v1.customers.listPaymentMethods(
      'cus_xxxxxxxxxxxxx',
      {
        type: 'card',
      }
    );
    expect(paymentMethods).not.to.be.null;
  });

  it('test_customers_post', async function() {
    const customer = await stripe.v1.customers.create({
      description:
        'My First Test Customer (created for API docs at https://www.stripe.com/docs/api)',
    });
    expect(customer).not.to.be.null;
  });

  it('test_customers_post_2', async function() {
    const customer = await stripe.v1.customers.update('cus_xxxxxxxxxxxxx', {
      metadata: {
        order_id: '6735',
      },
    });
    expect(customer).not.to.be.null;
  });

  it('test_customers_search_get', async function() {
    const customers = await stripe.v1.customers.search({
      query: "name:'fakename' AND metadata['foo']:'bar'",
    });
    expect(customers).not.to.be.null;
  });

  it('test_customers_search_get_2', async function() {
    const customers = await stripe.v1.customers.search({
      query: "name:'fakename' AND metadata['foo']:'bar'",
    });
    expect(customers).not.to.be.null;
  });

  it('test_customers_sources_delete', async function() {
    const customerSource = await stripe.v1.customers.deleteSource(
      'cus_xxxxxxxxxxxxx',
      'ba_xxxxxxxxxxxxx'
    );
    expect(customerSource).not.to.be.null;
  });

  it('test_customers_sources_delete_2', async function() {
    const customerSource = await stripe.v1.customers.deleteSource(
      'cus_xxxxxxxxxxxxx',
      'card_xxxxxxxxxxxxx'
    );
    expect(customerSource).not.to.be.null;
  });

  it('test_customers_sources_get', async function() {
    const customerSources = await stripe.v1.customers.listSources(
      'cus_xxxxxxxxxxxxx',
      {
        object: 'bank_account',
        limit: 3,
      }
    );
    expect(customerSources).not.to.be.null;
  });

  it('test_customers_sources_get_2', async function() {
    const customerSources = await stripe.v1.customers.listSources(
      'cus_xxxxxxxxxxxxx',
      {
        object: 'card',
        limit: 3,
      }
    );
    expect(customerSources).not.to.be.null;
  });

  it('test_customers_sources_get_3', async function() {
    const customerSource = await stripe.v1.customers.retrieveSource(
      'cus_xxxxxxxxxxxxx',
      'ba_xxxxxxxxxxxxx'
    );
    expect(customerSource).not.to.be.null;
  });

  it('test_customers_sources_get_4', async function() {
    const customerSource = await stripe.v1.customers.retrieveSource(
      'cus_xxxxxxxxxxxxx',
      'card_xxxxxxxxxxxxx'
    );
    expect(customerSource).not.to.be.null;
  });

  it('test_customers_sources_post', async function() {
    const customerSource = await stripe.v1.customers.updateSource(
      'cus_123',
      'card_123',
      {
        name: 'Kamil',
      }
    );
    expect(customerSource).not.to.be.null;
  });

  it('test_customers_sources_post_2', async function() {
    const customerSource = await stripe.v1.customers.createSource(
      'cus_xxxxxxxxxxxxx',
      {
        source: 'btok_xxxxxxxxxxxxx',
      }
    );
    expect(customerSource).not.to.be.null;
  });

  it('test_customers_sources_post_3', async function() {
    const customerSource = await stripe.v1.customers.createSource(
      'cus_xxxxxxxxxxxxx',
      {
        source: 'tok_xxxx',
      }
    );
    expect(customerSource).not.to.be.null;
  });

  it('test_customers_sources_post_4', async function() {
    const customerSource = await stripe.v1.customers.updateSource(
      'cus_xxxxxxxxxxxxx',
      'ba_xxxxxxxxxxxxx',
      {
        metadata: {
          order_id: '6735',
        },
      }
    );
    expect(customerSource).not.to.be.null;
  });

  it('test_customers_sources_post_5', async function() {
    const customerSource = await stripe.v1.customers.updateSource(
      'cus_xxxxxxxxxxxxx',
      'card_xxxxxxxxxxxxx',
      {
        name: 'Jenny Rosen',
      }
    );
    expect(customerSource).not.to.be.null;
  });

  it('test_customers_sources_verify_post', async function() {
    const bankAccount = await stripe.v1.customers.verifySource(
      'cus_xxxxxxxxxxxxx',
      'ba_xxxxxxxxxxxxx',
      {
        amounts: [32, 45],
      }
    );
    expect(bankAccount).not.to.be.null;
  });

  it('test_customers_tax_ids_delete', async function() {
    const deleted = await stripe.v1.customers.deleteTaxId(
      'cus_xxxxxxxxxxxxx',
      'txi_xxxxxxxxxxxxx'
    );
    expect(deleted).not.to.be.null;
  });

  it('test_customers_tax_ids_get', async function() {
    const taxIds = await stripe.v1.customers.listTaxIds('cus_xxxxxxxxxxxxx', {
      limit: 3,
    });
    expect(taxIds).not.to.be.null;
  });

  it('test_customers_tax_ids_get_2', async function() {
    const taxId = await stripe.v1.customers.retrieveTaxId(
      'cus_xxxxxxxxxxxxx',
      'txi_xxxxxxxxxxxxx'
    );
    expect(taxId).not.to.be.null;
  });

  it('test_customers_tax_ids_post', async function() {
    const taxId = await stripe.v1.customers.createTaxId('cus_xxxxxxxxxxxxx', {
      type: 'eu_vat',
      value: 'DE123456789',
    });
    expect(taxId).not.to.be.null;
  });

  it('test_disputes_close_post', async function() {
    const dispute = await stripe.v1.disputes.close('dp_xxxxxxxxxxxxx');
    expect(dispute).not.to.be.null;
  });

  it('test_disputes_get', async function() {
    const disputes = await stripe.v1.disputes.list({
      limit: 3,
    });
    expect(disputes).not.to.be.null;
  });

  it('test_disputes_get_2', async function() {
    const dispute = await stripe.v1.disputes.retrieve('dp_xxxxxxxxxxxxx');
    expect(dispute).not.to.be.null;
  });

  it('test_disputes_post', async function() {
    const dispute = await stripe.v1.disputes.update('dp_xxxxxxxxxxxxx', {
      metadata: {
        order_id: '6735',
      },
    });
    expect(dispute).not.to.be.null;
  });

  it('test_events_get', async function() {
    const events = await stripe.v1.events.list({
      limit: 3,
    });
    expect(events).not.to.be.null;
  });

  it('test_events_get_2', async function() {
    const event = await stripe.v1.events.retrieve('evt_xxxxxxxxxxxxx');
    expect(event).not.to.be.null;
  });

  it('test_file_links_get', async function() {
    const fileLinks = await stripe.v1.fileLinks.list({
      limit: 3,
    });
    expect(fileLinks).not.to.be.null;
  });

  it('test_file_links_get_2', async function() {
    const fileLink = await stripe.v1.fileLinks.retrieve('link_xxxxxxxxxxxxx');
    expect(fileLink).not.to.be.null;
  });

  it('test_file_links_post', async function() {
    const fileLink = await stripe.v1.fileLinks.create({
      file: 'file_xxxxxxxxxxxxx',
    });
    expect(fileLink).not.to.be.null;
  });

  it('test_file_links_post_2', async function() {
    const fileLink = await stripe.v1.fileLinks.update('link_xxxxxxxxxxxxx', {
      metadata: {
        order_id: '6735',
      },
    });
    expect(fileLink).not.to.be.null;
  });

  it('test_files_get', async function() {
    const files = await stripe.v1.files.list({
      limit: 3,
    });
    expect(files).not.to.be.null;
  });

  it('test_files_get_2', async function() {
    const file = await stripe.v1.files.retrieve('file_xxxxxxxxxxxxx');
    expect(file).not.to.be.null;
  });

  it('test_files_post', async function() {
    const file = await stripe.v1.files.create({
      purpose: 'account_requirement',
      file: {
        data: Buffer.from('file contents'),
        name: 'file.txt',
        type: 'application/octet-stream',
      },
    });
    expect(file).not.to.be.null;
  });

  it('test_financial_connections_accounts_disconnect_post', async function() {
    const account = await stripe.v1.financialConnections.accounts.disconnect(
      'fca_xyz'
    );
    expect(account).not.to.be.null;
  });

  it('test_financial_connections_accounts_disconnect_post_2', async function() {
    const account = await stripe.v1.financialConnections.accounts.disconnect(
      'fca_xxxxxxxxxxxxx'
    );
    expect(account).not.to.be.null;
  });

  it('test_financial_connections_accounts_get', async function() {
    const accounts = await stripe.v1.financialConnections.accounts.list();
    expect(accounts).not.to.be.null;
  });

  it('test_financial_connections_accounts_get_2', async function() {
    const account = await stripe.v1.financialConnections.accounts.retrieve(
      'fca_xyz'
    );
    expect(account).not.to.be.null;
  });

  it('test_financial_connections_accounts_get_3', async function() {
    const accounts = await stripe.v1.financialConnections.accounts.list({
      account_holder: {
        customer: 'cus_xxxxxxxxxxxxx',
      },
    });
    expect(accounts).not.to.be.null;
  });

  it('test_financial_connections_accounts_get_4', async function() {
    const account = await stripe.v1.financialConnections.accounts.retrieve(
      'fca_xxxxxxxxxxxxx'
    );
    expect(account).not.to.be.null;
  });

  it('test_financial_connections_accounts_owners_get', async function() {
    const accountOwners = await stripe.v1.financialConnections.accounts.listOwners(
      'fca_xyz',
      {
        ownership: 'fcaowns_xyz',
      }
    );
    expect(accountOwners).not.to.be.null;
  });

  it('test_financial_connections_accounts_owners_get_2', async function() {
    const accountOwners = await stripe.v1.financialConnections.accounts.listOwners(
      'fca_xxxxxxxxxxxxx',
      {
        limit: 3,
        ownership: 'fcaowns_xxxxxxxxxxxxx',
      }
    );
    expect(accountOwners).not.to.be.null;
  });

  it('test_financial_connections_accounts_refresh_post', async function() {
    const account = await stripe.v1.financialConnections.accounts.refresh(
      'fca_xyz',
      {
        features: ['balance'],
      }
    );
    expect(account).not.to.be.null;
  });

  it('test_financial_connections_accounts_subscribe_post', async function() {
    const account = await stripe.v1.financialConnections.accounts.subscribe(
      'fa_123',
      {
        features: ['transactions'],
      }
    );
    expect(account).not.to.be.null;
  });

  it('test_financial_connections_accounts_unsubscribe_post', async function() {
    const account = await stripe.v1.financialConnections.accounts.unsubscribe(
      'fa_123',
      {
        features: ['transactions'],
      }
    );
    expect(account).not.to.be.null;
  });

  it('test_financial_connections_sessions_get', async function() {
    const session = await stripe.v1.financialConnections.sessions.retrieve(
      'fcsess_xyz'
    );
    expect(session).not.to.be.null;
  });

  it('test_financial_connections_sessions_get_2', async function() {
    const session = await stripe.v1.financialConnections.sessions.retrieve(
      'fcsess_xxxxxxxxxxxxx'
    );
    expect(session).not.to.be.null;
  });

  it('test_financial_connections_sessions_post', async function() {
    const session = await stripe.v1.financialConnections.sessions.create({
      account_holder: {
        type: 'customer',
        customer: 'cus_123',
      },
      permissions: ['balances'],
    });
    expect(session).not.to.be.null;
  });

  it('test_financial_connections_sessions_post_2', async function() {
    const session = await stripe.v1.financialConnections.sessions.create({
      account_holder: {
        type: 'customer',
        customer: 'cus_xxxxxxxxxxxxx',
      },
      permissions: ['payment_method', 'balances'],
      filters: {
        country: 'US',
      },
    });
    expect(session).not.to.be.null;
  });

  it('test_financial_connections_transactions_get', async function() {
    const transaction = await stripe.v1.financialConnections.transactions.retrieve(
      'tr_123'
    );
    expect(transaction).not.to.be.null;
  });

  it('test_financial_connections_transactions_get_2', async function() {
    const transactions = await stripe.v1.financialConnections.transactions.list(
      {
        account: 'fca_xyz',
      }
    );
    expect(transactions).not.to.be.null;
  });

  it('test_identity_verification_reports_get', async function() {
    const verificationReports = await stripe.v1.identity.verificationReports.list(
      {
        limit: 3,
      }
    );
    expect(verificationReports).not.to.be.null;
  });

  it('test_identity_verification_reports_get_2', async function() {
    const verificationReport = await stripe.v1.identity.verificationReports.retrieve(
      'vr_xxxxxxxxxxxxx'
    );
    expect(verificationReport).not.to.be.null;
  });

  it('test_identity_verification_sessions_cancel_post', async function() {
    const verificationSession = await stripe.v1.identity.verificationSessions.cancel(
      'vs_xxxxxxxxxxxxx'
    );
    expect(verificationSession).not.to.be.null;
  });

  it('test_identity_verification_sessions_get', async function() {
    const verificationSessions = await stripe.v1.identity.verificationSessions.list(
      {
        limit: 3,
      }
    );
    expect(verificationSessions).not.to.be.null;
  });

  it('test_identity_verification_sessions_get_2', async function() {
    const verificationSession = await stripe.v1.identity.verificationSessions.retrieve(
      'vs_xxxxxxxxxxxxx'
    );
    expect(verificationSession).not.to.be.null;
  });

  it('test_identity_verification_sessions_post', async function() {
    const verificationSession = await stripe.v1.identity.verificationSessions.create(
      {
        type: 'document',
      }
    );
    expect(verificationSession).not.to.be.null;
  });

  it('test_identity_verification_sessions_post_2', async function() {
    const verificationSession = await stripe.v1.identity.verificationSessions.update(
      'vs_xxxxxxxxxxxxx',
      {
        type: 'id_number',
      }
    );
    expect(verificationSession).not.to.be.null;
  });

  it('test_identity_verification_sessions_redact_post', async function() {
    const verificationSession = await stripe.v1.identity.verificationSessions.redact(
      'vs_xxxxxxxxxxxxx'
    );
    expect(verificationSession).not.to.be.null;
  });

  it('test_invoiceitems_delete', async function() {
    const deleted = await stripe.v1.invoiceItems.del('ii_xxxxxxxxxxxxx');
    expect(deleted).not.to.be.null;
  });

  it('test_invoiceitems_get', async function() {
    const invoiceItems = await stripe.v1.invoiceItems.list({
      limit: 3,
    });
    expect(invoiceItems).not.to.be.null;
  });

  it('test_invoiceitems_get_2', async function() {
    const invoiceItem = await stripe.v1.invoiceItems.retrieve(
      'ii_xxxxxxxxxxxxx'
    );
    expect(invoiceItem).not.to.be.null;
  });

  it('test_invoiceitems_post', async function() {
    const invoiceItem = await stripe.v1.invoiceItems.create({
      customer: 'cus_xxxxxxxxxxxxx',
    });
    expect(invoiceItem).not.to.be.null;
  });

  it('test_invoiceitems_post_2', async function() {
    const invoiceItem = await stripe.v1.invoiceItems.update(
      'ii_xxxxxxxxxxxxx',
      {
        metadata: {
          order_id: '6735',
        },
      }
    );
    expect(invoiceItem).not.to.be.null;
  });

  it('test_invoices_delete', async function() {
    const deleted = await stripe.v1.invoices.del('in_xxxxxxxxxxxxx');
    expect(deleted).not.to.be.null;
  });

  it('test_invoices_finalize_post', async function() {
    const invoice = await stripe.v1.invoices.finalizeInvoice(
      'in_xxxxxxxxxxxxx'
    );
    expect(invoice).not.to.be.null;
  });

  it('test_invoices_get', async function() {
    const invoices = await stripe.v1.invoices.list({
      limit: 3,
    });
    expect(invoices).not.to.be.null;
  });

  it('test_invoices_get_2', async function() {
    const invoice = await stripe.v1.invoices.retrieve('in_xxxxxxxxxxxxx');
    expect(invoice).not.to.be.null;
  });

  it('test_invoices_get_3', async function() {
    const invoice = await stripe.v1.invoices.retrieve('in_xxxxxxxxxxxxx', {
      expand: ['customer'],
    });
    expect(invoice).not.to.be.null;
  });

  it('test_invoices_mark_uncollectible_post', async function() {
    const invoice = await stripe.v1.invoices.markUncollectible(
      'in_xxxxxxxxxxxxx'
    );
    expect(invoice).not.to.be.null;
  });

  it('test_invoices_pay_post', async function() {
    const invoice = await stripe.v1.invoices.pay('in_xxxxxxxxxxxxx');
    expect(invoice).not.to.be.null;
  });

  it('test_invoices_post', async function() {
    const invoice = await stripe.v1.invoices.create({
      customer: 'cus_xxxxxxxxxxxxx',
    });
    expect(invoice).not.to.be.null;
  });

  it('test_invoices_post_2', async function() {
    const invoice = await stripe.v1.invoices.update('in_xxxxxxxxxxxxx', {
      metadata: {
        order_id: '6735',
      },
    });
    expect(invoice).not.to.be.null;
  });

  it('test_invoices_search_get', async function() {
    const invoices = await stripe.v1.invoices.search({
      query: "total>999 AND metadata['order_id']:'6735'",
    });
    expect(invoices).not.to.be.null;
  });

  it('test_invoices_send_post', async function() {
    const invoice = await stripe.v1.invoices.sendInvoice('in_xxxxxxxxxxxxx');
    expect(invoice).not.to.be.null;
  });

  it('test_invoices_void_post', async function() {
    const invoice = await stripe.v1.invoices.voidInvoice('in_xxxxxxxxxxxxx');
    expect(invoice).not.to.be.null;
  });

  it('test_issuing_authorizations_approve_post', async function() {
    const authorization = await stripe.v1.issuing.authorizations.approve(
      'iauth_xxxxxxxxxxxxx'
    );
    expect(authorization).not.to.be.null;
  });

  it('test_issuing_authorizations_decline_post', async function() {
    const authorization = await stripe.v1.issuing.authorizations.decline(
      'iauth_xxxxxxxxxxxxx'
    );
    expect(authorization).not.to.be.null;
  });

  it('test_issuing_authorizations_get', async function() {
    const authorizations = await stripe.v1.issuing.authorizations.list({
      limit: 3,
    });
    expect(authorizations).not.to.be.null;
  });

  it('test_issuing_authorizations_get_2', async function() {
    const authorization = await stripe.v1.issuing.authorizations.retrieve(
      'iauth_xxxxxxxxxxxxx'
    );
    expect(authorization).not.to.be.null;
  });

  it('test_issuing_authorizations_post', async function() {
    const authorization = await stripe.v1.issuing.authorizations.update(
      'iauth_xxxxxxxxxxxxx',
      {
        metadata: {
          order_id: '6735',
        },
      }
    );
    expect(authorization).not.to.be.null;
  });

  it('test_issuing_cardholders_get', async function() {
    const cardholders = await stripe.v1.issuing.cardholders.list({
      limit: 3,
    });
    expect(cardholders).not.to.be.null;
  });

  it('test_issuing_cardholders_get_2', async function() {
    const cardholder = await stripe.v1.issuing.cardholders.retrieve(
      'ich_xxxxxxxxxxxxx'
    );
    expect(cardholder).not.to.be.null;
  });

  it('test_issuing_cardholders_post', async function() {
    const cardholder = await stripe.v1.issuing.cardholders.create({
      type: 'individual',
      name: 'Jenny Rosen',
      email: 'jenny.rosen@example.com',
      phone_number: '+18888675309',
      billing: {
        address: {
          line1: '1234 Main Street',
          city: 'San Francisco',
          state: 'CA',
          country: 'US',
          postal_code: '94111',
        },
      },
    });
    expect(cardholder).not.to.be.null;
  });

  it('test_issuing_cardholders_post_2', async function() {
    const cardholder = await stripe.v1.issuing.cardholders.update(
      'ich_xxxxxxxxxxxxx',
      {
        metadata: {
          order_id: '6735',
        },
      }
    );
    expect(cardholder).not.to.be.null;
  });

  it('test_issuing_cards_get', async function() {
    const cards = await stripe.v1.issuing.cards.list({
      limit: 3,
    });
    expect(cards).not.to.be.null;
  });

  it('test_issuing_cards_get_2', async function() {
    const card = await stripe.v1.issuing.cards.retrieve('ic_xxxxxxxxxxxxx');
    expect(card).not.to.be.null;
  });

  it('test_issuing_cards_post', async function() {
    const card = await stripe.v1.issuing.cards.create({
      cardholder: 'ich_xxxxxxxxxxxxx',
      currency: 'usd',
      type: 'virtual',
    });
    expect(card).not.to.be.null;
  });

  it('test_issuing_cards_post_2', async function() {
    const card = await stripe.v1.issuing.cards.update('ic_xxxxxxxxxxxxx', {
      metadata: {
        order_id: '6735',
      },
    });
    expect(card).not.to.be.null;
  });

  it('test_issuing_disputes_get', async function() {
    const disputes = await stripe.v1.issuing.disputes.list({
      limit: 3,
    });
    expect(disputes).not.to.be.null;
  });

  it('test_issuing_disputes_get_2', async function() {
    const dispute = await stripe.v1.issuing.disputes.retrieve(
      'idp_xxxxxxxxxxxxx'
    );
    expect(dispute).not.to.be.null;
  });

  it('test_issuing_disputes_post', async function() {
    const dispute = await stripe.v1.issuing.disputes.create({
      transaction: 'ipi_xxxxxxxxxxxxx',
      evidence: {
        reason: 'fraudulent',
        fraudulent: {
          explanation: 'Purchase was unrecognized.',
        },
      },
    });
    expect(dispute).not.to.be.null;
  });

  it('test_issuing_disputes_submit_post', async function() {
    const dispute = await stripe.v1.issuing.disputes.submit(
      'idp_xxxxxxxxxxxxx'
    );
    expect(dispute).not.to.be.null;
  });

  it('test_issuing_personalization_designs_get', async function() {
    const personalizationDesigns = await stripe.v1.issuing.personalizationDesigns.list();
    expect(personalizationDesigns).not.to.be.null;
  });

  it('test_issuing_personalization_designs_get_2', async function() {
    const personalizationDesign = await stripe.v1.issuing.personalizationDesigns.retrieve(
      'pd_xyz'
    );
    expect(personalizationDesign).not.to.be.null;
  });

  it('test_issuing_personalization_designs_post', async function() {
    const personalizationDesign = await stripe.v1.issuing.personalizationDesigns.create(
      {
        physical_bundle: 'pb_xyz',
      }
    );
    expect(personalizationDesign).not.to.be.null;
  });

  it('test_issuing_personalization_designs_post_2', async function() {
    const personalizationDesign = await stripe.v1.issuing.personalizationDesigns.update(
      'pd_xyz'
    );
    expect(personalizationDesign).not.to.be.null;
  });

  it('test_issuing_physical_bundles_get', async function() {
    const physicalBundles = await stripe.v1.issuing.physicalBundles.list();
    expect(physicalBundles).not.to.be.null;
  });

  it('test_issuing_physical_bundles_get_2', async function() {
    const physicalBundle = await stripe.v1.issuing.physicalBundles.retrieve(
      'pb_xyz'
    );
    expect(physicalBundle).not.to.be.null;
  });

  it('test_issuing_transactions_get', async function() {
    const transactions = await stripe.v1.issuing.transactions.list({
      limit: 3,
    });
    expect(transactions).not.to.be.null;
  });

  it('test_issuing_transactions_get_2', async function() {
    const transaction = await stripe.v1.issuing.transactions.retrieve(
      'ipi_xxxxxxxxxxxxx'
    );
    expect(transaction).not.to.be.null;
  });

  it('test_issuing_transactions_post', async function() {
    const transaction = await stripe.v1.issuing.transactions.update(
      'ipi_xxxxxxxxxxxxx',
      {
        metadata: {
          order_id: '6735',
        },
      }
    );
    expect(transaction).not.to.be.null;
  });

  it('test_mandates_get', async function() {
    const mandate = await stripe.v1.mandates.retrieve('mandate_xxxxxxxxxxxxx');
    expect(mandate).not.to.be.null;
  });

  it('test_payment_intents_apply_customer_balance_post', async function() {
    const paymentIntent = await stripe.v1.paymentIntents.applyCustomerBalance(
      'pi_xxxxxxxxxxxxx'
    );
    expect(paymentIntent).not.to.be.null;
  });

  it('test_payment_intents_cancel_post', async function() {
    const paymentIntent = await stripe.v1.paymentIntents.cancel(
      'pi_xxxxxxxxxxxxx'
    );
    expect(paymentIntent).not.to.be.null;
  });

  it('test_payment_intents_capture_post', async function() {
    const paymentIntent = await stripe.v1.paymentIntents.capture(
      'pi_xxxxxxxxxxxxx'
    );
    expect(paymentIntent).not.to.be.null;
  });

  it('test_payment_intents_confirm_post', async function() {
    const paymentIntent = await stripe.v1.paymentIntents.confirm(
      'pi_xxxxxxxxxxxxx',
      {
        payment_method: 'pm_card_visa',
      }
    );
    expect(paymentIntent).not.to.be.null;
  });

  it('test_payment_intents_get', async function() {
    const paymentIntents = await stripe.v1.paymentIntents.list({
      limit: 3,
    });
    expect(paymentIntents).not.to.be.null;
  });

  it('test_payment_intents_get_2', async function() {
    const paymentIntent = await stripe.v1.paymentIntents.retrieve(
      'pi_xxxxxxxxxxxxx'
    );
    expect(paymentIntent).not.to.be.null;
  });

  it('test_payment_intents_increment_authorization_post', async function() {
    const paymentIntent = await stripe.v1.paymentIntents.incrementAuthorization(
      'pi_xxxxxxxxxxxxx',
      {
        amount: 2099,
      }
    );
    expect(paymentIntent).not.to.be.null;
  });

  it('test_payment_intents_post', async function() {
    const paymentIntent = await stripe.v1.paymentIntents.create({
      amount: 1099,
      currency: 'eur',
      automatic_payment_methods: {
        enabled: true,
      },
    });
    expect(paymentIntent).not.to.be.null;
  });

  it('test_payment_intents_post_2', async function() {
    const paymentIntent = await stripe.v1.paymentIntents.create({
      amount: 2000,
      currency: 'usd',
      automatic_payment_methods: {
        enabled: true,
      },
    });
    expect(paymentIntent).not.to.be.null;
  });

  it('test_payment_intents_post_3', async function() {
    const paymentIntent = await stripe.v1.paymentIntents.update(
      'pi_xxxxxxxxxxxxx',
      {
        metadata: {
          order_id: '6735',
        },
      }
    );
    expect(paymentIntent).not.to.be.null;
  });

  it('test_payment_intents_post_4', async function() {
    const paymentIntent = await stripe.v1.paymentIntents.create({
      amount: 200,
      currency: 'usd',
      payment_method_data: {
        type: 'p24',
        p24: {
          bank: 'blik',
        },
      },
    });
    expect(paymentIntent).not.to.be.null;
  });

  it('test_payment_intents_search_get', async function() {
    const paymentIntents = await stripe.v1.paymentIntents.search({
      query: "status:'succeeded' AND metadata['order_id']:'6735'",
    });
    expect(paymentIntents).not.to.be.null;
  });

  it('test_payment_intents_verify_microdeposits_post', async function() {
    const paymentIntent = await stripe.v1.paymentIntents.verifyMicrodeposits(
      'pi_xxxxxxxxxxxxx'
    );
    expect(paymentIntent).not.to.be.null;
  });

  it('test_payment_intents_verify_microdeposits_post_2', async function() {
    const paymentIntent = await stripe.v1.paymentIntents.verifyMicrodeposits(
      'pi_xxxxxxxxxxxxx',
      {
        amounts: [32, 45],
      }
    );
    expect(paymentIntent).not.to.be.null;
  });

  it('test_payment_links_get', async function() {
    const paymentLink = await stripe.v1.paymentLinks.retrieve('pl_xyz');
    expect(paymentLink).not.to.be.null;
  });

  it('test_payment_links_get_2', async function() {
    const paymentLinks = await stripe.v1.paymentLinks.list({
      limit: 3,
    });
    expect(paymentLinks).not.to.be.null;
  });

  it('test_payment_links_get_3', async function() {
    const paymentLink = await stripe.v1.paymentLinks.retrieve(
      'plink_xxxxxxxxxxxxx'
    );
    expect(paymentLink).not.to.be.null;
  });

  it('test_payment_links_line_items_get', async function() {
    const lineItems = await stripe.v1.paymentLinks.listLineItems('pl_xyz');
    expect(lineItems).not.to.be.null;
  });

  it('test_payment_links_post', async function() {
    const paymentLink = await stripe.v1.paymentLinks.create({
      line_items: [
        {
          price: 'price_xxxxxxxxxxxxx',
          quantity: 1,
        },
      ],
    });
    expect(paymentLink).not.to.be.null;
  });

  it('test_payment_links_post_2', async function() {
    const paymentLink = await stripe.v1.paymentLinks.create({
      line_items: [
        {
          price: 'price_xxxxxxxxxxxxx',
          quantity: 1,
        },
      ],
    });
    expect(paymentLink).not.to.be.null;
  });

  it('test_payment_links_post_3', async function() {
    const paymentLink = await stripe.v1.paymentLinks.update(
      'plink_xxxxxxxxxxxxx',
      {
        active: false,
      }
    );
    expect(paymentLink).not.to.be.null;
  });

  it('test_payment_method_configurations_get', async function() {
    const paymentMethodConfigurations = await stripe.v1.paymentMethodConfigurations.list(
      {
        application: 'foo',
      }
    );
    expect(paymentMethodConfigurations).not.to.be.null;
  });

  it('test_payment_method_configurations_get_2', async function() {
    const paymentMethodConfiguration = await stripe.v1.paymentMethodConfigurations.retrieve(
      'foo'
    );
    expect(paymentMethodConfiguration).not.to.be.null;
  });

  it('test_payment_method_configurations_post', async function() {
    const paymentMethodConfiguration = await stripe.v1.paymentMethodConfigurations.create(
      {
        acss_debit: {
          display_preference: {
            preference: 'none',
          },
        },
        affirm: {
          display_preference: {
            preference: 'none',
          },
        },
      }
    );
    expect(paymentMethodConfiguration).not.to.be.null;
  });

  it('test_payment_method_configurations_post_2', async function() {
    const paymentMethodConfiguration = await stripe.v1.paymentMethodConfigurations.update(
      'foo',
      {
        acss_debit: {
          display_preference: {
            preference: 'on',
          },
        },
      }
    );
    expect(paymentMethodConfiguration).not.to.be.null;
  });

  it('test_payment_methods_attach_post', async function() {
    const paymentMethod = await stripe.v1.paymentMethods.attach(
      'pm_xxxxxxxxxxxxx',
      {
        customer: 'cus_xxxxxxxxxxxxx',
      }
    );
    expect(paymentMethod).not.to.be.null;
  });

  it('test_payment_methods_detach_post', async function() {
    const paymentMethod = await stripe.v1.paymentMethods.detach(
      'pm_xxxxxxxxxxxxx'
    );
    expect(paymentMethod).not.to.be.null;
  });

  it('test_payment_methods_get', async function() {
    const paymentMethods = await stripe.v1.paymentMethods.list({
      customer: 'cus_xxxxxxxxxxxxx',
      type: 'card',
    });
    expect(paymentMethods).not.to.be.null;
  });

  it('test_payment_methods_get_2', async function() {
    const paymentMethod = await stripe.v1.paymentMethods.retrieve(
      'pm_xxxxxxxxxxxxx'
    );
    expect(paymentMethod).not.to.be.null;
  });

  it('test_payment_methods_post', async function() {
    const paymentMethod = await stripe.v1.paymentMethods.create({
      type: 'card',
      card: {
        number: '4242424242424242',
        exp_month: 8,
        exp_year: 2024,
        cvc: '314',
      },
    });
    expect(paymentMethod).not.to.be.null;
  });

  it('test_payment_methods_post_2', async function() {
    const paymentMethod = await stripe.v1.paymentMethods.update(
      'pm_xxxxxxxxxxxxx',
      {
        metadata: {
          order_id: '6735',
        },
      }
    );
    expect(paymentMethod).not.to.be.null;
  });

  it('test_payouts_cancel_post', async function() {
    const payout = await stripe.v1.payouts.cancel('po_xxxxxxxxxxxxx');
    expect(payout).not.to.be.null;
  });

  it('test_payouts_get', async function() {
    const payouts = await stripe.v1.payouts.list({
      limit: 3,
    });
    expect(payouts).not.to.be.null;
  });

  it('test_payouts_get_2', async function() {
    const payout = await stripe.v1.payouts.retrieve('po_xxxxxxxxxxxxx');
    expect(payout).not.to.be.null;
  });

  it('test_payouts_post', async function() {
    const payout = await stripe.v1.payouts.create({
      amount: 1100,
      currency: 'usd',
    });
    expect(payout).not.to.be.null;
  });

  it('test_payouts_post_2', async function() {
    const payout = await stripe.v1.payouts.update('po_xxxxxxxxxxxxx', {
      metadata: {
        order_id: '6735',
      },
    });
    expect(payout).not.to.be.null;
  });

  it('test_payouts_reverse_post', async function() {
    const payout = await stripe.v1.payouts.reverse('po_xxxxxxxxxxxxx');
    expect(payout).not.to.be.null;
  });

  it('test_plans_delete', async function() {
    const deleted = await stripe.v1.plans.del('price_xxxxxxxxxxxxx');
    expect(deleted).not.to.be.null;
  });

  it('test_plans_get', async function() {
    const plans = await stripe.v1.plans.list({
      limit: 3,
    });
    expect(plans).not.to.be.null;
  });

  it('test_plans_get_2', async function() {
    const plan = await stripe.v1.plans.retrieve('price_xxxxxxxxxxxxx');
    expect(plan).not.to.be.null;
  });

  it('test_plans_post', async function() {
    const plan = await stripe.v1.plans.create({
      amount: 2000,
      currency: 'usd',
      interval: 'month',
      product: 'prod_xxxxxxxxxxxxx',
    });
    expect(plan).not.to.be.null;
  });

  it('test_plans_post_2', async function() {
    const plan = await stripe.v1.plans.create({
      amount: 2000,
      currency: 'usd',
      interval: 'month',
      product: {
        name: 'My product',
      },
    });
    expect(plan).not.to.be.null;
  });

  it('test_plans_post_3', async function() {
    const plan = await stripe.v1.plans.update('price_xxxxxxxxxxxxx', {
      metadata: {
        order_id: '6735',
      },
    });
    expect(plan).not.to.be.null;
  });

  it('test_prices_get', async function() {
    const prices = await stripe.v1.prices.list({
      limit: 3,
    });
    expect(prices).not.to.be.null;
  });

  it('test_prices_get_2', async function() {
    const price = await stripe.v1.prices.retrieve('price_xxxxxxxxxxxxx');
    expect(price).not.to.be.null;
  });

  it('test_prices_post', async function() {
    const price = await stripe.v1.prices.create({
      unit_amount: 2000,
      currency: 'usd',
      currency_options: {
        uah: {
          unit_amount: 5000,
        },
        eur: {
          unit_amount: 1800,
        },
      },
      recurring: {
        interval: 'month',
      },
      product: 'prod_xxxxxxxxxxxxx',
    });
    expect(price).not.to.be.null;
  });

  it('test_prices_post_2', async function() {
    const price = await stripe.v1.prices.create({
      unit_amount: 2000,
      currency: 'usd',
      recurring: {
        interval: 'month',
      },
      product: 'prod_xxxxxxxxxxxxx',
    });
    expect(price).not.to.be.null;
  });

  it('test_prices_post_3', async function() {
    const price = await stripe.v1.prices.update('price_xxxxxxxxxxxxx', {
      metadata: {
        order_id: '6735',
      },
    });
    expect(price).not.to.be.null;
  });

  it('test_prices_search_get', async function() {
    const prices = await stripe.v1.prices.search({
      query: "active:'true' AND metadata['order_id']:'6735'",
    });
    expect(prices).not.to.be.null;
  });

  it('test_products_delete', async function() {
    const deleted = await stripe.v1.products.del('prod_xxxxxxxxxxxxx');
    expect(deleted).not.to.be.null;
  });

  it('test_products_get', async function() {
    const products = await stripe.v1.products.list({
      limit: 3,
    });
    expect(products).not.to.be.null;
  });

  it('test_products_get_2', async function() {
    const product = await stripe.v1.products.retrieve('prod_xxxxxxxxxxxxx');
    expect(product).not.to.be.null;
  });

  it('test_products_post', async function() {
    const product = await stripe.v1.products.create({
      name: 'Gold Special',
    });
    expect(product).not.to.be.null;
  });

  it('test_products_post_2', async function() {
    const product = await stripe.v1.products.update('prod_xxxxxxxxxxxxx', {
      metadata: {
        order_id: '6735',
      },
    });
    expect(product).not.to.be.null;
  });

  it('test_products_search_get', async function() {
    const products = await stripe.v1.products.search({
      query: "active:'true' AND metadata['order_id']:'6735'",
    });
    expect(products).not.to.be.null;
  });

  it('test_promotion_codes_get', async function() {
    const promotionCodes = await stripe.v1.promotionCodes.list({
      limit: 3,
    });
    expect(promotionCodes).not.to.be.null;
  });

  it('test_promotion_codes_get_2', async function() {
    const promotionCode = await stripe.v1.promotionCodes.retrieve(
      'promo_xxxxxxxxxxxxx'
    );
    expect(promotionCode).not.to.be.null;
  });

  it('test_promotion_codes_post', async function() {
    const promotionCode = await stripe.v1.promotionCodes.create({
      promotion: {
        type: 'coupon',
        coupon: 'Z4OV52SU',
      },
    });
    expect(promotionCode).not.to.be.null;
  });

  it('test_promotion_codes_post_2', async function() {
    const promotionCode = await stripe.v1.promotionCodes.update(
      'promo_xxxxxxxxxxxxx',
      {
        metadata: {
          order_id: '6735',
        },
      }
    );
    expect(promotionCode).not.to.be.null;
  });

  it('test_quotes_accept_post', async function() {
    const quote = await stripe.v1.quotes.accept('qt_xxxxxxxxxxxxx');
    expect(quote).not.to.be.null;
  });

  it('test_quotes_cancel_post', async function() {
    const quote = await stripe.v1.quotes.cancel('qt_xxxxxxxxxxxxx');
    expect(quote).not.to.be.null;
  });

  it('test_quotes_finalize_post', async function() {
    const quote = await stripe.v1.quotes.finalizeQuote('qt_xxxxxxxxxxxxx');
    expect(quote).not.to.be.null;
  });

  it('test_quotes_get', async function() {
    const quotes = await stripe.v1.quotes.list({
      limit: 3,
    });
    expect(quotes).not.to.be.null;
  });

  it('test_quotes_get_2', async function() {
    const quote = await stripe.v1.quotes.retrieve('qt_xxxxxxxxxxxxx');
    expect(quote).not.to.be.null;
  });

  it('test_quotes_line_items_get', async function() {
    const lineItems = await stripe.v1.quotes.listLineItems('qt_xxxxxxxxxxxxx');
    expect(lineItems).not.to.be.null;
  });

  it('test_quotes_pdf_get', async function() {
    const file = await stripe.v1.quotes.pdf('qt_xxxxxxxxxxxxx');
    expect(file).not.to.be.null;
  });

  it('test_quotes_post', async function() {
    const quote = await stripe.v1.quotes.create({
      customer: 'cus_xxxxxxxxxxxxx',
      line_items: [
        {
          price: 'price_xxxxxxxxxxxxx',
          quantity: 2,
        },
      ],
    });
    expect(quote).not.to.be.null;
  });

  it('test_quotes_post_2', async function() {
    const quote = await stripe.v1.quotes.update('qt_xxxxxxxxxxxxx', {
      metadata: {
        order_id: '6735',
      },
    });
    expect(quote).not.to.be.null;
  });

  it('test_radar_early_fraud_warnings_get', async function() {
    const earlyFraudWarnings = await stripe.v1.radar.earlyFraudWarnings.list({
      limit: 3,
    });
    expect(earlyFraudWarnings).not.to.be.null;
  });

  it('test_radar_early_fraud_warnings_get_2', async function() {
    const earlyFraudWarning = await stripe.v1.radar.earlyFraudWarnings.retrieve(
      'issfr_xxxxxxxxxxxxx'
    );
    expect(earlyFraudWarning).not.to.be.null;
  });

  it('test_radar_value_list_items_delete', async function() {
    const deleted = await stripe.v1.radar.valueListItems.del(
      'rsli_xxxxxxxxxxxxx'
    );
    expect(deleted).not.to.be.null;
  });

  it('test_radar_value_list_items_get', async function() {
    const valueListItems = await stripe.v1.radar.valueListItems.list({
      limit: 3,
      value_list: 'rsl_xxxxxxxxxxxxx',
    });
    expect(valueListItems).not.to.be.null;
  });

  it('test_radar_value_list_items_get_2', async function() {
    const valueListItem = await stripe.v1.radar.valueListItems.retrieve(
      'rsli_xxxxxxxxxxxxx'
    );
    expect(valueListItem).not.to.be.null;
  });

  it('test_radar_value_list_items_post', async function() {
    const valueListItem = await stripe.v1.radar.valueListItems.create({
      value_list: 'rsl_xxxxxxxxxxxxx',
      value: '1.2.3.4',
    });
    expect(valueListItem).not.to.be.null;
  });

  it('test_radar_value_lists_delete', async function() {
    const deleted = await stripe.v1.radar.valueLists.del('rsl_xxxxxxxxxxxxx');
    expect(deleted).not.to.be.null;
  });

  it('test_radar_value_lists_get', async function() {
    const valueLists = await stripe.v1.radar.valueLists.list({
      limit: 3,
    });
    expect(valueLists).not.to.be.null;
  });

  it('test_radar_value_lists_get_2', async function() {
    const valueList = await stripe.v1.radar.valueLists.retrieve(
      'rsl_xxxxxxxxxxxxx'
    );
    expect(valueList).not.to.be.null;
  });

  it('test_radar_value_lists_post', async function() {
    const valueList = await stripe.v1.radar.valueLists.create({
      alias: 'custom_ip_xxxxxxxxxxxxx',
      name: 'Custom IP Blocklist',
      item_type: 'ip_address',
    });
    expect(valueList).not.to.be.null;
  });

  it('test_radar_value_lists_post_2', async function() {
    const valueList = await stripe.v1.radar.valueLists.update(
      'rsl_xxxxxxxxxxxxx',
      {
        name: 'Updated IP Block List',
      }
    );
    expect(valueList).not.to.be.null;
  });

  it('test_refunds_cancel_post', async function() {
    const refund = await stripe.v1.refunds.cancel('re_xxxxxxxxxxxxx');
    expect(refund).not.to.be.null;
  });

  it('test_refunds_get', async function() {
    const refunds = await stripe.v1.refunds.list({
      limit: 3,
    });
    expect(refunds).not.to.be.null;
  });

  it('test_refunds_get_2', async function() {
    const refund = await stripe.v1.refunds.retrieve('re_xxxxxxxxxxxxx');
    expect(refund).not.to.be.null;
  });

  it('test_refunds_post', async function() {
    const refund = await stripe.v1.refunds.create({
      charge: 'ch_xxxxxxxxxxxxx',
    });
    expect(refund).not.to.be.null;
  });

  it('test_refunds_post_2', async function() {
    const refund = await stripe.v1.refunds.update('re_xxxxxxxxxxxxx', {
      metadata: {
        order_id: '6735',
      },
    });
    expect(refund).not.to.be.null;
  });

  it('test_reporting_report_runs_get', async function() {
    const reportRuns = await stripe.v1.reporting.reportRuns.list({
      limit: 3,
    });
    expect(reportRuns).not.to.be.null;
  });

  it('test_reporting_report_runs_get_2', async function() {
    const reportRun = await stripe.v1.reporting.reportRuns.retrieve(
      'frr_xxxxxxxxxxxxx'
    );
    expect(reportRun).not.to.be.null;
  });

  it('test_reporting_report_runs_post', async function() {
    const reportRun = await stripe.v1.reporting.reportRuns.create({
      report_type: 'balance.summary.1',
      parameters: {
        interval_start: 1522540800,
        interval_end: 1525132800,
      },
    });
    expect(reportRun).not.to.be.null;
  });

  it('test_reporting_report_types_get', async function() {
    const reportTypes = await stripe.v1.reporting.reportTypes.list();
    expect(reportTypes).not.to.be.null;
  });

  it('test_reporting_report_types_get_2', async function() {
    const reportType = await stripe.v1.reporting.reportTypes.retrieve(
      'balance.summary.1'
    );
    expect(reportType).not.to.be.null;
  });

  it('test_reviews_approve_post', async function() {
    const review = await stripe.v1.reviews.approve('prv_xxxxxxxxxxxxx');
    expect(review).not.to.be.null;
  });

  it('test_reviews_get', async function() {
    const reviews = await stripe.v1.reviews.list({
      limit: 3,
    });
    expect(reviews).not.to.be.null;
  });

  it('test_reviews_get_2', async function() {
    const review = await stripe.v1.reviews.retrieve('prv_xxxxxxxxxxxxx');
    expect(review).not.to.be.null;
  });

  it('test_setup_attempts_get', async function() {
    const setupAttempts = await stripe.v1.setupAttempts.list({
      limit: 3,
      setup_intent: 'si_xyz',
    });
    expect(setupAttempts).not.to.be.null;
  });

  it('test_setup_intents_cancel_post', async function() {
    const setupIntent = await stripe.v1.setupIntents.cancel(
      'seti_xxxxxxxxxxxxx'
    );
    expect(setupIntent).not.to.be.null;
  });

  it('test_setup_intents_confirm_post', async function() {
    const setupIntent = await stripe.v1.setupIntents.confirm(
      'seti_xxxxxxxxxxxxx',
      {
        payment_method: 'pm_card_visa',
      }
    );
    expect(setupIntent).not.to.be.null;
  });

  it('test_setup_intents_get', async function() {
    const setupIntents = await stripe.v1.setupIntents.list({
      limit: 3,
    });
    expect(setupIntents).not.to.be.null;
  });

  it('test_setup_intents_get_2', async function() {
    const setupIntent = await stripe.v1.setupIntents.retrieve(
      'seti_xxxxxxxxxxxxx'
    );
    expect(setupIntent).not.to.be.null;
  });

  it('test_setup_intents_post', async function() {
    const setupIntent = await stripe.v1.setupIntents.create({
      allowed_payment_method_types: ['card'],
    });
    expect(setupIntent).not.to.be.null;
  });

  it('test_setup_intents_post_2', async function() {
    const setupIntent = await stripe.v1.setupIntents.update(
      'seti_xxxxxxxxxxxxx',
      {
        metadata: {
          user_id: '3435453',
        },
      }
    );
    expect(setupIntent).not.to.be.null;
  });

  it('test_setup_intents_verify_microdeposits_post', async function() {
    const setupIntent = await stripe.v1.setupIntents.verifyMicrodeposits(
      'seti_xxxxxxxxxxxxx'
    );
    expect(setupIntent).not.to.be.null;
  });

  it('test_setup_intents_verify_microdeposits_post_2', async function() {
    const setupIntent = await stripe.v1.setupIntents.verifyMicrodeposits(
      'seti_xxxxxxxxxxxxx',
      {
        amounts: [32, 45],
      }
    );
    expect(setupIntent).not.to.be.null;
  });

  it('test_shipping_rates_get', async function() {
    const shippingRates = await stripe.v1.shippingRates.list();
    expect(shippingRates).not.to.be.null;
  });

  it('test_shipping_rates_get_2', async function() {
    const shippingRates = await stripe.v1.shippingRates.list({
      limit: 3,
    });
    expect(shippingRates).not.to.be.null;
  });

  it('test_shipping_rates_get_3', async function() {
    const shippingRate = await stripe.v1.shippingRates.retrieve(
      'shr_xxxxxxxxxxxxx'
    );
    expect(shippingRate).not.to.be.null;
  });

  it('test_shipping_rates_post', async function() {
    const shippingRate = await stripe.v1.shippingRates.create({
      display_name: 'Sample Shipper',
      fixed_amount: {
        currency: 'usd',
        amount: 400,
      },
      type: 'fixed_amount',
    });
    expect(shippingRate).not.to.be.null;
  });

  it('test_shipping_rates_post_2', async function() {
    const shippingRate = await stripe.v1.shippingRates.create({
      display_name: 'Ground shipping',
      type: 'fixed_amount',
      fixed_amount: {
        amount: 500,
        currency: 'usd',
      },
    });
    expect(shippingRate).not.to.be.null;
  });

  it('test_shipping_rates_post_3', async function() {
    const shippingRate = await stripe.v1.shippingRates.update(
      'shr_xxxxxxxxxxxxx',
      {
        metadata: {
          order_id: '6735',
        },
      }
    );
    expect(shippingRate).not.to.be.null;
  });

  it('test_sigma_scheduled_query_runs_get', async function() {
    const scheduledQueryRuns = await stripe.v1.sigma.scheduledQueryRuns.list({
      limit: 3,
    });
    expect(scheduledQueryRuns).not.to.be.null;
  });

  it('test_sigma_scheduled_query_runs_get_2', async function() {
    const scheduledQueryRun = await stripe.v1.sigma.scheduledQueryRuns.retrieve(
      'sqr_xxxxxxxxxxxxx'
    );
    expect(scheduledQueryRun).not.to.be.null;
  });

  it('test_sources_get', async function() {
    const source = await stripe.v1.sources.retrieve('src_xxxxxxxxxxxxx');
    expect(source).not.to.be.null;
  });

  it('test_sources_get_2', async function() {
    const source = await stripe.v1.sources.retrieve('src_xxxxxxxxxxxxx');
    expect(source).not.to.be.null;
  });

  it('test_sources_post', async function() {
    const source = await stripe.v1.sources.update('src_xxxxxxxxxxxxx', {
      metadata: {
        order_id: '6735',
      },
    });
    expect(source).not.to.be.null;
  });

  it('test_subscription_items_delete', async function() {
    const deleted = await stripe.v1.subscriptionItems.del('si_xxxxxxxxxxxxx');
    expect(deleted).not.to.be.null;
  });

  it('test_subscription_items_get', async function() {
    const subscriptionItems = await stripe.v1.subscriptionItems.list({
      subscription: 'sub_xxxxxxxxxxxxx',
    });
    expect(subscriptionItems).not.to.be.null;
  });

  it('test_subscription_items_get_2', async function() {
    const subscriptionItem = await stripe.v1.subscriptionItems.retrieve(
      'si_xxxxxxxxxxxxx'
    );
    expect(subscriptionItem).not.to.be.null;
  });

  it('test_subscription_items_post', async function() {
    const subscriptionItem = await stripe.v1.subscriptionItems.create({
      subscription: 'sub_xxxxxxxxxxxxx',
      price: 'price_xxxxxxxxxxxxx',
      quantity: 2,
    });
    expect(subscriptionItem).not.to.be.null;
  });

  it('test_subscription_items_post_2', async function() {
    const subscriptionItem = await stripe.v1.subscriptionItems.update(
      'si_xxxxxxxxxxxxx',
      {
        metadata: {
          order_id: '6735',
        },
      }
    );
    expect(subscriptionItem).not.to.be.null;
  });

  it('test_subscription_schedules_cancel_post', async function() {
    const subscriptionSchedule = await stripe.v1.subscriptionSchedules.cancel(
      'sub_sched_xxxxxxxxxxxxx'
    );
    expect(subscriptionSchedule).not.to.be.null;
  });

  it('test_subscription_schedules_get', async function() {
    const subscriptionSchedules = await stripe.v1.subscriptionSchedules.list({
      limit: 3,
    });
    expect(subscriptionSchedules).not.to.be.null;
  });

  it('test_subscription_schedules_get_2', async function() {
    const subscriptionSchedule = await stripe.v1.subscriptionSchedules.retrieve(
      'sub_sched_xxxxxxxxxxxxx'
    );
    expect(subscriptionSchedule).not.to.be.null;
  });

  it('test_subscription_schedules_post', async function() {
    const subscriptionSchedule = await stripe.v1.subscriptionSchedules.create({
      customer: 'cus_xxxxxxxxxxxxx',
      start_date: 1676070661,
      end_behavior: 'release',
      phases: [
        {
          items: [
            {
              price: 'price_xxxxxxxxxxxxx',
              quantity: 1,
            },
          ],
        },
      ],
    });
    expect(subscriptionSchedule).not.to.be.null;
  });

  it('test_subscription_schedules_post_2', async function() {
    const subscriptionSchedule = await stripe.v1.subscriptionSchedules.update(
      'sub_sched_xxxxxxxxxxxxx',
      {
        end_behavior: 'release',
      }
    );
    expect(subscriptionSchedule).not.to.be.null;
  });

  it('test_subscription_schedules_release_post', async function() {
    const subscriptionSchedule = await stripe.v1.subscriptionSchedules.release(
      'sub_sched_xxxxxxxxxxxxx'
    );
    expect(subscriptionSchedule).not.to.be.null;
  });

  it('test_subscriptions_delete', async function() {
    const subscription = await stripe.v1.subscriptions.cancel(
      'sub_xxxxxxxxxxxxx'
    );
    expect(subscription).not.to.be.null;
  });

  it('test_subscriptions_discount_delete', async function() {
    const deleted = await stripe.v1.subscriptions.deleteDiscount('sub_xyz');
    expect(deleted).not.to.be.null;
  });

  it('test_subscriptions_get', async function() {
    const subscriptions = await stripe.v1.subscriptions.list({
      limit: 3,
    });
    expect(subscriptions).not.to.be.null;
  });

  it('test_subscriptions_get_2', async function() {
    const subscription = await stripe.v1.subscriptions.retrieve(
      'sub_xxxxxxxxxxxxx'
    );
    expect(subscription).not.to.be.null;
  });

  it('test_subscriptions_post', async function() {
    const subscription = await stripe.v1.subscriptions.create({
      customer: 'cus_xxxxxxxxxxxxx',
      items: [
        {
          price: 'price_xxxxxxxxxxxxx',
        },
      ],
    });
    expect(subscription).not.to.be.null;
  });

  it('test_subscriptions_post_2', async function() {
    const subscription = await stripe.v1.subscriptions.update(
      'sub_xxxxxxxxxxxxx',
      {
        metadata: {
          order_id: '6735',
        },
      }
    );
    expect(subscription).not.to.be.null;
  });

  it('test_subscriptions_search_get', async function() {
    const subscriptions = await stripe.v1.subscriptions.search({
      query: "status:'active' AND metadata['order_id']:'6735'",
    });
    expect(subscriptions).not.to.be.null;
  });

  it('test_tax_calculations_line_items_get', async function() {
    const calculationLineItems = await stripe.v1.tax.calculations.listLineItems(
      'xxx'
    );
    expect(calculationLineItems).not.to.be.null;
  });

  it('test_tax_calculations_post', async function() {
    const calculation = await stripe.v1.tax.calculations.create({
      currency: 'usd',
      line_items: [
        {
          amount: 1000,
          reference: 'L1',
        },
      ],
      customer_details: {
        address: {
          line1: '354 Oyster Point Blvd',
          city: 'South San Francisco',
          state: 'CA',
          postal_code: '94080',
          country: 'US',
        },
        address_source: 'shipping',
      },
    });
    expect(calculation).not.to.be.null;
  });

  it('test_tax_codes_get', async function() {
    const taxCodes = await stripe.v1.taxCodes.list({
      limit: 3,
    });
    expect(taxCodes).not.to.be.null;
  });

  it('test_tax_codes_get_2', async function() {
    const taxCode = await stripe.v1.taxCodes.retrieve('txcd_xxxxxxxxxxxxx');
    expect(taxCode).not.to.be.null;
  });

  it('test_tax_ids_delete', async function() {
    const deleted = await stripe.v1.taxIds.del('taxid_123');
    expect(deleted).not.to.be.null;
  });

  it('test_tax_ids_get', async function() {
    const taxIds = await stripe.v1.taxIds.list();
    expect(taxIds).not.to.be.null;
  });

  it('test_tax_ids_get_2', async function() {
    const taxId = await stripe.v1.taxIds.retrieve('taxid_123');
    expect(taxId).not.to.be.null;
  });

  it('test_tax_ids_post', async function() {
    const taxId = await stripe.v1.taxIds.create({
      type: 'eu_vat',
      value: '123',
    });
    expect(taxId).not.to.be.null;
  });

  it('test_tax_rates_get', async function() {
    const taxRates = await stripe.v1.taxRates.list({
      limit: 3,
    });
    expect(taxRates).not.to.be.null;
  });

  it('test_tax_rates_get_2', async function() {
    const taxRate = await stripe.v1.taxRates.retrieve('txr_xxxxxxxxxxxxx');
    expect(taxRate).not.to.be.null;
  });

  it('test_tax_rates_post', async function() {
    const taxRate = await stripe.v1.taxRates.create({
      display_name: 'VAT',
      description: 'VAT Germany',
      jurisdiction: 'DE',
      percentage: 16,
      inclusive: false,
    });
    expect(taxRate).not.to.be.null;
  });

  it('test_tax_rates_post_2', async function() {
    const taxRate = await stripe.v1.taxRates.update('txr_xxxxxxxxxxxxx', {
      active: false,
    });
    expect(taxRate).not.to.be.null;
  });

  it('test_tax_registrations_get', async function() {
    const registrations = await stripe.v1.tax.registrations.list({
      status: 'all',
    });
    expect(registrations).not.to.be.null;
  });

  it('test_tax_registrations_post', async function() {
    const registration = await stripe.v1.tax.registrations.create({
      country: 'IE',
      country_options: {
        ie: {
          type: 'oss_union',
        },
      },
      active_from: 'now',
    });
    expect(registration).not.to.be.null;
  });

  it('test_tax_registrations_post_2', async function() {
    const registration = await stripe.v1.tax.registrations.update(
      'taxreg_xxxxxxxxxxxxx',
      {
        expires_at: 'now',
      }
    );
    expect(registration).not.to.be.null;
  });

  it('test_tax_settings_get', async function() {
    const settings = await stripe.v1.tax.settings.retrieve();
    expect(settings).not.to.be.null;
  });

  it('test_tax_settings_post', async function() {
    const settings = await stripe.v1.tax.settings.update({
      defaults: {
        tax_code: 'txcd_10000000',
      },
    });
    expect(settings).not.to.be.null;
  });

  it('test_tax_transactions_create_from_calculation_post', async function() {
    const transaction = await stripe.v1.tax.transactions.createFromCalculation({
      calculation: 'xxx',
      reference: 'yyy',
    });
    expect(transaction).not.to.be.null;
  });

  it('test_terminal_configurations_delete', async function() {
    const deleted = await stripe.v1.terminal.configurations.del('uc_123');
    expect(deleted).not.to.be.null;
  });

  it('test_terminal_configurations_delete_2', async function() {
    const deleted = await stripe.v1.terminal.configurations.del(
      'tmc_xxxxxxxxxxxxx'
    );
    expect(deleted).not.to.be.null;
  });

  it('test_terminal_configurations_get', async function() {
    const configurations = await stripe.v1.terminal.configurations.list();
    expect(configurations).not.to.be.null;
  });

  it('test_terminal_configurations_get_2', async function() {
    const configuration = await stripe.v1.terminal.configurations.retrieve(
      'uc_123'
    );
    expect(configuration).not.to.be.null;
  });

  it('test_terminal_configurations_get_3', async function() {
    const configurations = await stripe.v1.terminal.configurations.list({
      limit: 3,
    });
    expect(configurations).not.to.be.null;
  });

  it('test_terminal_configurations_get_4', async function() {
    const configuration = await stripe.v1.terminal.configurations.retrieve(
      'tmc_xxxxxxxxxxxxx'
    );
    expect(configuration).not.to.be.null;
  });

  it('test_terminal_configurations_post', async function() {
    const configuration = await stripe.v1.terminal.configurations.create();
    expect(configuration).not.to.be.null;
  });

  it('test_terminal_configurations_post_2', async function() {
    const configuration = await stripe.v1.terminal.configurations.update(
      'uc_123',
      {
        tipping: {
          usd: {
            fixed_amounts: [10],
          },
        },
      }
    );
    expect(configuration).not.to.be.null;
  });

  it('test_terminal_configurations_post_3', async function() {
    const configuration = await stripe.v1.terminal.configurations.create({
      bbpos_wisepos_e: {
        splashscreen: 'file_xxxxxxxxxxxxx',
      },
    });
    expect(configuration).not.to.be.null;
  });

  it('test_terminal_configurations_post_4', async function() {
    const configuration = await stripe.v1.terminal.configurations.update(
      'tmc_xxxxxxxxxxxxx',
      {
        bbpos_wisepos_e: {
          splashscreen: 'file_xxxxxxxxxxxxx',
        },
      }
    );
    expect(configuration).not.to.be.null;
  });

  it('test_terminal_connection_tokens_post', async function() {
    const connectionToken = await stripe.v1.terminal.connectionTokens.create();
    expect(connectionToken).not.to.be.null;
  });

  it('test_terminal_locations_delete', async function() {
    const deleted = await stripe.v1.terminal.locations.del('tml_xxxxxxxxxxxxx');
    expect(deleted).not.to.be.null;
  });

  it('test_terminal_locations_get', async function() {
    const locations = await stripe.v1.terminal.locations.list({
      limit: 3,
    });
    expect(locations).not.to.be.null;
  });

  it('test_terminal_locations_get_2', async function() {
    const location = await stripe.v1.terminal.locations.retrieve(
      'tml_xxxxxxxxxxxxx'
    );
    expect(location).not.to.be.null;
  });

  it('test_terminal_locations_post', async function() {
    const location = await stripe.v1.terminal.locations.create({
      display_name: 'My First Store',
      address: {
        line1: '1234 Main Street',
        city: 'San Francisco',
        postal_code: '94111',
        state: 'CA',
        country: 'US',
      },
    });
    expect(location).not.to.be.null;
  });

  it('test_terminal_locations_post_2', async function() {
    const location = await stripe.v1.terminal.locations.update(
      'tml_xxxxxxxxxxxxx',
      {
        display_name: 'My First Store',
      }
    );
    expect(location).not.to.be.null;
  });

  it('test_terminal_readers_cancel_action_post', async function() {
    const reader = await stripe.v1.terminal.readers.cancelAction(
      'tmr_xxxxxxxxxxxxx'
    );
    expect(reader).not.to.be.null;
  });

  it('test_terminal_readers_delete', async function() {
    const deleted = await stripe.v1.terminal.readers.del('tmr_xxxxxxxxxxxxx');
    expect(deleted).not.to.be.null;
  });

  it('test_terminal_readers_get', async function() {
    const readers = await stripe.v1.terminal.readers.list({
      limit: 3,
    });
    expect(readers).not.to.be.null;
  });

  it('test_terminal_readers_get_2', async function() {
    const reader = await stripe.v1.terminal.readers.retrieve(
      'tmr_xxxxxxxxxxxxx'
    );
    expect(reader).not.to.be.null;
  });

  it('test_terminal_readers_post', async function() {
    const reader = await stripe.v1.terminal.readers.create({
      registration_code: 'puppies-plug-could',
      label: 'Blue Rabbit',
      location: 'tml_1234',
    });
    expect(reader).not.to.be.null;
  });

  it('test_terminal_readers_post_2', async function() {
    const reader = await stripe.v1.terminal.readers.update(
      'tmr_xxxxxxxxxxxxx',
      {
        label: 'Blue Rabbit',
      }
    );
    expect(reader).not.to.be.null;
  });

  it('test_terminal_readers_process_payment_intent_post', async function() {
    const reader = await stripe.v1.terminal.readers.processPaymentIntent(
      'tmr_xxxxxxxxxxxxx',
      {
        payment_intent: 'pi_xxxxxxxxxxxxx',
      }
    );
    expect(reader).not.to.be.null;
  });

  it('test_terminal_readers_process_setup_intent_post', async function() {
    const reader = await stripe.v1.terminal.readers.processSetupIntent(
      'tmr_xxxxxxxxxxxxx',
      {
        setup_intent: 'seti_xxxxxxxxxxxxx',
        allow_redisplay: 'always',
      }
    );
    expect(reader).not.to.be.null;
  });

  it('test_test_helpers_customers_fund_cash_balance_post', async function() {
    const customerCashBalanceTransaction = await stripe.v1.testHelpers.customers.fundCashBalance(
      'cus_123',
      {
        amount: 30,
        currency: 'eur',
      }
    );
    expect(customerCashBalanceTransaction).not.to.be.null;
  });

  it('test_test_helpers_issuing_authorizations_capture_post', async function() {
    const authorization = await stripe.v1.testHelpers.issuing.authorizations.capture(
      'example_authorization',
      {
        capture_amount: 100,
        close_authorization: true,
        purchase_details: {
          flight: {
            departure_at: 1633651200,
            passenger_name: 'John Doe',
            refundable: true,
            segments: [
              {
                arrival_airport_code: 'SFO',
                carrier: 'Delta',
                departure_airport_code: 'LAX',
                flight_number: 'DL100',
                service_class: 'Economy',
                stopover_allowed: true,
              },
            ],
            travel_agency: 'Orbitz',
          },
          fuel: {
            type: 'diesel',
            unit: 'liter',
            unit_cost_decimal: Decimal.from('3.5'),
            quantity_decimal: Decimal.from('10'),
          },
          lodging: {
            check_in_at: 1633651200,
            nights: 2,
          },
          receipt: [
            {
              description: 'Room charge',
              quantity: Decimal.from('1'),
              total: 200,
              unit_cost: 200,
            },
          ],
          reference: 'foo',
        },
      }
    );
    expect(authorization).not.to.be.null;
  });

  it('test_test_helpers_issuing_authorizations_expire_post', async function() {
    const authorization = await stripe.v1.testHelpers.issuing.authorizations.expire(
      'example_authorization'
    );
    expect(authorization).not.to.be.null;
  });

  it('test_test_helpers_issuing_authorizations_increment_post', async function() {
    const authorization = await stripe.v1.testHelpers.issuing.authorizations.increment(
      'example_authorization',
      {
        increment_amount: 50,
        is_amount_controllable: true,
      }
    );
    expect(authorization).not.to.be.null;
  });

  it('test_test_helpers_issuing_authorizations_post', async function() {
    const authorization = await stripe.v1.testHelpers.issuing.authorizations.create(
      {
        amount: 100,
        amount_details: {
          atm_fee: 10,
          cashback_amount: 5,
        },
        authorization_method: 'chip',
        card: 'foo',
        currency: 'usd',
        is_amount_controllable: true,
        merchant_data: {
          category: 'ac_refrigeration_repair',
          city: 'foo',
          country: 'bar',
          name: 'foo',
          network_id: 'bar',
          postal_code: 'foo',
          state: 'bar',
          terminal_id: 'foo',
        },
        network_data: {
          acquiring_institution_id: 'foo',
        },
        verification_data: {
          address_line1_check: 'mismatch',
          address_postal_code_check: 'match',
          cvc_check: 'match',
          expiry_check: 'mismatch',
        },
        wallet: 'apple_pay',
      }
    );
    expect(authorization).not.to.be.null;
  });

  it('test_test_helpers_issuing_authorizations_reverse_post', async function() {
    const authorization = await stripe.v1.testHelpers.issuing.authorizations.reverse(
      'example_authorization',
      {
        reverse_amount: 20,
      }
    );
    expect(authorization).not.to.be.null;
  });

  it('test_test_helpers_issuing_cards_shipping_deliver_post', async function() {
    const card = await stripe.v1.testHelpers.issuing.cards.deliverCard(
      'card_123'
    );
    expect(card).not.to.be.null;
  });

  it('test_test_helpers_issuing_cards_shipping_fail_post', async function() {
    const card = await stripe.v1.testHelpers.issuing.cards.failCard('card_123');
    expect(card).not.to.be.null;
  });

  it('test_test_helpers_issuing_cards_shipping_return_post', async function() {
    const card = await stripe.v1.testHelpers.issuing.cards.returnCard(
      'card_123'
    );
    expect(card).not.to.be.null;
  });

  it('test_test_helpers_issuing_cards_shipping_ship_post', async function() {
    const card = await stripe.v1.testHelpers.issuing.cards.shipCard('card_123');
    expect(card).not.to.be.null;
  });

  it('test_test_helpers_issuing_personalization_designs_activate_post', async function() {
    const personalizationDesign = await stripe.v1.testHelpers.issuing.personalizationDesigns.activate(
      'pd_xyz'
    );
    expect(personalizationDesign).not.to.be.null;
  });

  it('test_test_helpers_issuing_personalization_designs_deactivate_post', async function() {
    const personalizationDesign = await stripe.v1.testHelpers.issuing.personalizationDesigns.deactivate(
      'pd_xyz'
    );
    expect(personalizationDesign).not.to.be.null;
  });

  it('test_test_helpers_issuing_personalization_designs_reject_post', async function() {
    const personalizationDesign = await stripe.v1.testHelpers.issuing.personalizationDesigns.reject(
      'pd_xyz',
      {
        rejection_reasons: {
          card_logo: ['geographic_location'],
        },
      }
    );
    expect(personalizationDesign).not.to.be.null;
  });

  it('test_test_helpers_issuing_transactions_create_force_capture_post', async function() {
    const transaction = await stripe.v1.testHelpers.issuing.transactions.createForceCapture(
      {
        amount: 100,
        card: 'foo',
        currency: 'usd',
        merchant_data: {
          category: 'ac_refrigeration_repair',
          city: 'foo',
          country: 'US',
          name: 'foo',
          network_id: 'bar',
          postal_code: '10001',
          state: 'NY',
          terminal_id: 'foo',
        },
        purchase_details: {
          flight: {
            departure_at: 1633651200,
            passenger_name: 'John Doe',
            refundable: true,
            segments: [
              {
                arrival_airport_code: 'SFO',
                carrier: 'Delta',
                departure_airport_code: 'LAX',
                flight_number: 'DL100',
                service_class: 'Economy',
                stopover_allowed: true,
              },
            ],
            travel_agency: 'Orbitz',
          },
          fuel: {
            type: 'diesel',
            unit: 'liter',
            unit_cost_decimal: Decimal.from('3.5'),
            quantity_decimal: Decimal.from('10'),
          },
          lodging: {
            check_in_at: 1533651200,
            nights: 2,
          },
          receipt: [
            {
              description: 'Room charge',
              quantity: Decimal.from('1'),
              total: 200,
              unit_cost: 200,
            },
          ],
          reference: 'foo',
        },
      }
    );
    expect(transaction).not.to.be.null;
  });

  it('test_test_helpers_issuing_transactions_create_unlinked_refund_post', async function() {
    const transaction = await stripe.v1.testHelpers.issuing.transactions.createUnlinkedRefund(
      {
        amount: 100,
        card: 'foo',
        currency: 'usd',
        merchant_data: {
          category: 'ac_refrigeration_repair',
          city: 'foo',
          country: 'bar',
          name: 'foo',
          network_id: 'bar',
          postal_code: 'foo',
          state: 'bar',
          terminal_id: 'foo',
        },
        purchase_details: {
          flight: {
            departure_at: 1533651200,
            passenger_name: 'John Doe',
            refundable: true,
            segments: [
              {
                arrival_airport_code: 'SFO',
                carrier: 'Delta',
                departure_airport_code: 'LAX',
                flight_number: 'DL100',
                service_class: 'Economy',
                stopover_allowed: true,
              },
            ],
            travel_agency: 'Orbitz',
          },
          fuel: {
            type: 'diesel',
            unit: 'liter',
            unit_cost_decimal: Decimal.from('3.5'),
            quantity_decimal: Decimal.from('10'),
          },
          lodging: {
            check_in_at: 1533651200,
            nights: 2,
          },
          receipt: [
            {
              description: 'Room charge',
              quantity: Decimal.from('1'),
              total: 200,
              unit_cost: 200,
            },
          ],
          reference: 'foo',
        },
      }
    );
    expect(transaction).not.to.be.null;
  });

  it('test_test_helpers_issuing_transactions_refund_post', async function() {
    const transaction = await stripe.v1.testHelpers.issuing.transactions.refund(
      'example_transaction',
      {
        refund_amount: 50,
      }
    );
    expect(transaction).not.to.be.null;
  });

  it('test_test_helpers_refunds_expire_post', async function() {
    const refund = await stripe.v1.testHelpers.refunds.expire('re_123');
    expect(refund).not.to.be.null;
  });

  it('test_test_helpers_test_clocks_advance_post', async function() {
    const testClock = await stripe.v1.testHelpers.testClocks.advance(
      'clock_xyz',
      {
        frozen_time: 142,
      }
    );
    expect(testClock).not.to.be.null;
  });

  it('test_test_helpers_test_clocks_advance_post_2', async function() {
    const testClock = await stripe.v1.testHelpers.testClocks.advance(
      'clock_xxxxxxxxxxxxx',
      {
        frozen_time: 1675552261,
      }
    );
    expect(testClock).not.to.be.null;
  });

  it('test_test_helpers_test_clocks_delete', async function() {
    const deleted = await stripe.v1.testHelpers.testClocks.del('clock_xyz');
    expect(deleted).not.to.be.null;
  });

  it('test_test_helpers_test_clocks_delete_2', async function() {
    const deleted = await stripe.v1.testHelpers.testClocks.del(
      'clock_xxxxxxxxxxxxx'
    );
    expect(deleted).not.to.be.null;
  });

  it('test_test_helpers_test_clocks_get', async function() {
    const testClocks = await stripe.v1.testHelpers.testClocks.list();
    expect(testClocks).not.to.be.null;
  });

  it('test_test_helpers_test_clocks_get_2', async function() {
    const testClock = await stripe.v1.testHelpers.testClocks.retrieve(
      'clock_xyz'
    );
    expect(testClock).not.to.be.null;
  });

  it('test_test_helpers_test_clocks_get_3', async function() {
    const testClocks = await stripe.v1.testHelpers.testClocks.list({
      limit: 3,
    });
    expect(testClocks).not.to.be.null;
  });

  it('test_test_helpers_test_clocks_get_4', async function() {
    const testClock = await stripe.v1.testHelpers.testClocks.retrieve(
      'clock_xxxxxxxxxxxxx'
    );
    expect(testClock).not.to.be.null;
  });

  it('test_test_helpers_test_clocks_post', async function() {
    const testClock = await stripe.v1.testHelpers.testClocks.create({
      frozen_time: 123,
      name: 'cogsworth',
    });
    expect(testClock).not.to.be.null;
  });

  it('test_test_helpers_test_clocks_post_2', async function() {
    const testClock = await stripe.v1.testHelpers.testClocks.create({
      frozen_time: 1577836800,
    });
    expect(testClock).not.to.be.null;
  });

  it('test_test_helpers_treasury_inbound_transfers_fail_post', async function() {
    const inboundTransfer = await stripe.v1.testHelpers.treasury.inboundTransfers.fail(
      'ibt_123',
      {
        failure_details: {
          code: 'account_closed',
        },
      }
    );
    expect(inboundTransfer).not.to.be.null;
  });

  it('test_test_helpers_treasury_inbound_transfers_return_post', async function() {
    const inboundTransfer = await stripe.v1.testHelpers.treasury.inboundTransfers.returnInboundTransfer(
      'ibt_123'
    );
    expect(inboundTransfer).not.to.be.null;
  });

  it('test_test_helpers_treasury_inbound_transfers_succeed_post', async function() {
    const inboundTransfer = await stripe.v1.testHelpers.treasury.inboundTransfers.succeed(
      'ibt_123'
    );
    expect(inboundTransfer).not.to.be.null;
  });

  it('test_test_helpers_treasury_outbound_transfers_fail_post', async function() {
    const outboundTransfer = await stripe.v1.testHelpers.treasury.outboundTransfers.fail(
      'obt_123'
    );
    expect(outboundTransfer).not.to.be.null;
  });

  it('test_test_helpers_treasury_outbound_transfers_post_post', async function() {
    const outboundTransfer = await stripe.v1.testHelpers.treasury.outboundTransfers.post(
      'obt_123'
    );
    expect(outboundTransfer).not.to.be.null;
  });

  it('test_test_helpers_treasury_outbound_transfers_return_post', async function() {
    const outboundTransfer = await stripe.v1.testHelpers.treasury.outboundTransfers.returnOutboundTransfer(
      'obt_123',
      {
        returned_details: {
          code: 'account_closed',
        },
      }
    );
    expect(outboundTransfer).not.to.be.null;
  });

  it('test_test_helpers_treasury_received_credits_post', async function() {
    const receivedCredit = await stripe.v1.testHelpers.treasury.receivedCredits.create(
      {
        financial_account: 'fa_123',
        network: 'ach',
        amount: 1234,
        currency: 'usd',
      }
    );
    expect(receivedCredit).not.to.be.null;
  });

  it('test_test_helpers_treasury_received_debits_post', async function() {
    const receivedDebit = await stripe.v1.testHelpers.treasury.receivedDebits.create(
      {
        financial_account: 'fa_123',
        network: 'ach',
        amount: 1234,
        currency: 'usd',
      }
    );
    expect(receivedDebit).not.to.be.null;
  });

  it('test_tokens_get', async function() {
    const token = await stripe.v1.tokens.retrieve('tok_xxxx');
    expect(token).not.to.be.null;
  });

  it('test_tokens_post', async function() {
    const token = await stripe.v1.tokens.create({
      card: {
        number: '4242424242424242',
        exp_month: '5',
        exp_year: '2023',
        cvc: '314',
      },
    });
    expect(token).not.to.be.null;
  });

  it('test_tokens_post_2', async function() {
    const token = await stripe.v1.tokens.create({
      bank_account: {
        country: 'US',
        currency: 'usd',
        account_holder_name: 'Jenny Rosen',
        account_holder_type: 'individual',
        routing_number: '110000000',
        account_number: '000123456789',
      },
    });
    expect(token).not.to.be.null;
  });

  it('test_tokens_post_3', async function() {
    const token = await stripe.v1.tokens.create({
      pii: {
        id_number: '000000000',
      },
    });
    expect(token).not.to.be.null;
  });

  it('test_tokens_post_4', async function() {
    const token = await stripe.v1.tokens.create({
      account: {
        individual: {
          first_name: 'Jane',
          last_name: 'Doe',
        },
        tos_shown_and_accepted: true,
      },
    });
    expect(token).not.to.be.null;
  });

  it('test_tokens_post_5', async function() {
    const token = await stripe.v1.tokens.create({
      person: {
        first_name: 'Jane',
        last_name: 'Doe',
        relationship: {
          owner: true,
        },
      },
    });
    expect(token).not.to.be.null;
  });

  it('test_tokens_post_6', async function() {
    const token = await stripe.v1.tokens.create({
      cvc_update: {
        cvc: '123',
      },
    });
    expect(token).not.to.be.null;
  });

  it('test_topups_cancel_post', async function() {
    const topup = await stripe.v1.topups.cancel('tu_xxxxxxxxxxxxx');
    expect(topup).not.to.be.null;
  });

  it('test_topups_get', async function() {
    const topups = await stripe.v1.topups.list({
      limit: 3,
    });
    expect(topups).not.to.be.null;
  });

  it('test_topups_get_2', async function() {
    const topup = await stripe.v1.topups.retrieve('tu_xxxxxxxxxxxxx');
    expect(topup).not.to.be.null;
  });

  it('test_topups_post', async function() {
    const topup = await stripe.v1.topups.create({
      amount: 2000,
      currency: 'usd',
      description: 'Top-up for Jenny Rosen',
      statement_descriptor: 'Top-up',
    });
    expect(topup).not.to.be.null;
  });

  it('test_topups_post_2', async function() {
    const topup = await stripe.v1.topups.update('tu_xxxxxxxxxxxxx', {
      metadata: {
        order_id: '6735',
      },
    });
    expect(topup).not.to.be.null;
  });

  it('test_transfers_get', async function() {
    const transfers = await stripe.v1.transfers.list({
      limit: 3,
    });
    expect(transfers).not.to.be.null;
  });

  it('test_transfers_get_2', async function() {
    const transfer = await stripe.v1.transfers.retrieve('tr_xxxxxxxxxxxxx');
    expect(transfer).not.to.be.null;
  });

  it('test_transfers_post', async function() {
    const transfer = await stripe.v1.transfers.create({
      amount: 400,
      currency: 'usd',
      destination: 'acct_xxxxxxxxxxxxx',
      transfer_group: 'ORDER_95',
    });
    expect(transfer).not.to.be.null;
  });

  it('test_transfers_post_2', async function() {
    const transfer = await stripe.v1.transfers.update('tr_xxxxxxxxxxxxx', {
      metadata: {
        order_id: '6735',
      },
    });
    expect(transfer).not.to.be.null;
  });

  it('test_transfers_reversals_get', async function() {
    const transferReversals = await stripe.v1.transfers.listReversals(
      'tr_xxxxxxxxxxxxx',
      {
        limit: 3,
      }
    );
    expect(transferReversals).not.to.be.null;
  });

  it('test_transfers_reversals_get_2', async function() {
    const transferReversal = await stripe.v1.transfers.retrieveReversal(
      'tr_xxxxxxxxxxxxx',
      'trr_xxxxxxxxxxxxx'
    );
    expect(transferReversal).not.to.be.null;
  });

  it('test_transfers_reversals_post', async function() {
    const transferReversal = await stripe.v1.transfers.createReversal(
      'tr_xxxxxxxxxxxxx',
      {
        amount: 100,
      }
    );
    expect(transferReversal).not.to.be.null;
  });

  it('test_transfers_reversals_post_2', async function() {
    const transferReversal = await stripe.v1.transfers.updateReversal(
      'tr_xxxxxxxxxxxxx',
      'trr_xxxxxxxxxxxxx',
      {
        metadata: {
          order_id: '6735',
        },
      }
    );
    expect(transferReversal).not.to.be.null;
  });

  it('test_treasury_credit_reversals_get', async function() {
    const creditReversals = await stripe.v1.treasury.creditReversals.list({
      financial_account: 'fa_xxxxxxxxxxxxx',
      limit: 3,
    });
    expect(creditReversals).not.to.be.null;
  });

  it('test_treasury_credit_reversals_get_2', async function() {
    const creditReversal = await stripe.v1.treasury.creditReversals.retrieve(
      'credrev_xxxxxxxxxxxxx'
    );
    expect(creditReversal).not.to.be.null;
  });

  it('test_treasury_credit_reversals_post', async function() {
    const creditReversal = await stripe.v1.treasury.creditReversals.create({
      received_credit: 'rc_xxxxxxxxxxxxx',
    });
    expect(creditReversal).not.to.be.null;
  });

  it('test_treasury_debit_reversals_get', async function() {
    const debitReversals = await stripe.v1.treasury.debitReversals.list({
      financial_account: 'fa_xxxxxxxxxxxxx',
      limit: 3,
    });
    expect(debitReversals).not.to.be.null;
  });

  it('test_treasury_debit_reversals_get_2', async function() {
    const debitReversal = await stripe.v1.treasury.debitReversals.retrieve(
      'debrev_xxxxxxxxxxxxx'
    );
    expect(debitReversal).not.to.be.null;
  });

  it('test_treasury_debit_reversals_post', async function() {
    const debitReversal = await stripe.v1.treasury.debitReversals.create({
      received_debit: 'rd_xxxxxxxxxxxxx',
    });
    expect(debitReversal).not.to.be.null;
  });

  it('test_treasury_financial_accounts_features_get', async function() {
    const financialAccountFeatures = await stripe.v1.treasury.financialAccounts.retrieveFeatures(
      'fa_xxxxxxxxxxxxx'
    );
    expect(financialAccountFeatures).not.to.be.null;
  });

  it('test_treasury_financial_accounts_get', async function() {
    const financialAccounts = await stripe.v1.treasury.financialAccounts.list({
      limit: 3,
    });
    expect(financialAccounts).not.to.be.null;
  });

  it('test_treasury_financial_accounts_get_2', async function() {
    const financialAccount = await stripe.v1.treasury.financialAccounts.retrieve(
      'fa_xxxxxxxxxxxxx'
    );
    expect(financialAccount).not.to.be.null;
  });

  it('test_treasury_financial_accounts_post', async function() {
    const financialAccount = await stripe.v1.treasury.financialAccounts.create({
      supported_currencies: ['usd'],
      features: {},
    });
    expect(financialAccount).not.to.be.null;
  });

  it('test_treasury_financial_accounts_post_2', async function() {
    const financialAccount = await stripe.v1.treasury.financialAccounts.update(
      'fa_xxxxxxxxxxxxx',
      {
        metadata: {
          order_id: '6735',
        },
      }
    );
    expect(financialAccount).not.to.be.null;
  });

  it('test_treasury_inbound_transfers_cancel_post', async function() {
    const inboundTransfer = await stripe.v1.treasury.inboundTransfers.cancel(
      'ibt_xxxxxxxxxxxxx'
    );
    expect(inboundTransfer).not.to.be.null;
  });

  it('test_treasury_inbound_transfers_get', async function() {
    const inboundTransfers = await stripe.v1.treasury.inboundTransfers.list({
      financial_account: 'fa_xxxxxxxxxxxxx',
      limit: 3,
    });
    expect(inboundTransfers).not.to.be.null;
  });

  it('test_treasury_inbound_transfers_get_2', async function() {
    const inboundTransfer = await stripe.v1.treasury.inboundTransfers.retrieve(
      'ibt_xxxxxxxxxxxxx'
    );
    expect(inboundTransfer).not.to.be.null;
  });

  it('test_treasury_inbound_transfers_post', async function() {
    const inboundTransfer = await stripe.v1.treasury.inboundTransfers.create({
      financial_account: 'fa_xxxxxxxxxxxxx',
      amount: 10000,
      currency: 'usd',
      origin_payment_method: 'pm_xxxxxxxxxxxxx',
      description: 'InboundTransfer from my bank account',
    });
    expect(inboundTransfer).not.to.be.null;
  });

  it('test_treasury_outbound_payments_cancel_post', async function() {
    const outboundPayment = await stripe.v1.treasury.outboundPayments.cancel(
      'bot_xxxxxxxxxxxxx'
    );
    expect(outboundPayment).not.to.be.null;
  });

  it('test_treasury_outbound_payments_get', async function() {
    const outboundPayments = await stripe.v1.treasury.outboundPayments.list({
      financial_account: 'fa_xxxxxxxxxxxxx',
      limit: 3,
    });
    expect(outboundPayments).not.to.be.null;
  });

  it('test_treasury_outbound_payments_get_2', async function() {
    const outboundPayment = await stripe.v1.treasury.outboundPayments.retrieve(
      'bot_xxxxxxxxxxxxx'
    );
    expect(outboundPayment).not.to.be.null;
  });

  it('test_treasury_outbound_payments_post', async function() {
    const outboundPayment = await stripe.v1.treasury.outboundPayments.create({
      financial_account: 'fa_xxxxxxxxxxxxx',
      amount: 10000,
      currency: 'usd',
      customer: 'cus_xxxxxxxxxxxxx',
      destination_payment_method: 'pm_xxxxxxxxxxxxx',
      description: 'OutboundPayment to a 3rd party',
    });
    expect(outboundPayment).not.to.be.null;
  });

  it('test_treasury_outbound_transfers_cancel_post', async function() {
    const outboundTransfer = await stripe.v1.treasury.outboundTransfers.cancel(
      'obt_xxxxxxxxxxxxx'
    );
    expect(outboundTransfer).not.to.be.null;
  });

  it('test_treasury_outbound_transfers_get', async function() {
    const outboundTransfers = await stripe.v1.treasury.outboundTransfers.list({
      financial_account: 'fa_xxxxxxxxxxxxx',
      limit: 3,
    });
    expect(outboundTransfers).not.to.be.null;
  });

  it('test_treasury_outbound_transfers_get_2', async function() {
    const outboundTransfer = await stripe.v1.treasury.outboundTransfers.retrieve(
      'obt_xxxxxxxxxxxxx'
    );
    expect(outboundTransfer).not.to.be.null;
  });

  it('test_treasury_outbound_transfers_post', async function() {
    const outboundTransfer = await stripe.v1.treasury.outboundTransfers.create({
      financial_account: 'fa_xxxxxxxxxxxxx',
      destination_payment_method: 'pm_xxxxxxxxxxxxx',
      amount: 500,
      currency: 'usd',
      description: 'OutboundTransfer to my external bank account',
    });
    expect(outboundTransfer).not.to.be.null;
  });

  it('test_treasury_received_credits_get', async function() {
    const receivedCredits = await stripe.v1.treasury.receivedCredits.list({
      financial_account: 'fa_xxxxxxxxxxxxx',
      limit: 3,
    });
    expect(receivedCredits).not.to.be.null;
  });

  it('test_treasury_received_credits_get_2', async function() {
    const receivedCredit = await stripe.v1.treasury.receivedCredits.retrieve(
      'rc_xxxxxxxxxxxxx'
    );
    expect(receivedCredit).not.to.be.null;
  });

  it('test_treasury_received_debits_get', async function() {
    const receivedDebits = await stripe.v1.treasury.receivedDebits.list({
      financial_account: 'fa_xxxxxxxxxxxxx',
      limit: 3,
    });
    expect(receivedDebits).not.to.be.null;
  });

  it('test_treasury_received_debits_get_2', async function() {
    const receivedDebit = await stripe.v1.treasury.receivedDebits.retrieve(
      'rd_xxxxxxxxxxxxx'
    );
    expect(receivedDebit).not.to.be.null;
  });

  it('test_treasury_transaction_entries_get', async function() {
    const transactionEntries = await stripe.v1.treasury.transactionEntries.list(
      {
        financial_account: 'fa_xxxxxxxxxxxxx',
        limit: 3,
      }
    );
    expect(transactionEntries).not.to.be.null;
  });

  it('test_treasury_transaction_entries_get_2', async function() {
    const transactionEntry = await stripe.v1.treasury.transactionEntries.retrieve(
      'trxne_xxxxxxxxxxxxx'
    );
    expect(transactionEntry).not.to.be.null;
  });

  it('test_treasury_transactions_get', async function() {
    const transactions = await stripe.v1.treasury.transactions.list({
      financial_account: 'fa_xxxxxxxxxxxxx',
      limit: 3,
    });
    expect(transactions).not.to.be.null;
  });

  it('test_treasury_transactions_get_2', async function() {
    const transaction = await stripe.v1.treasury.transactions.retrieve(
      'trxn_xxxxxxxxxxxxx'
    );
    expect(transaction).not.to.be.null;
  });

  it('test_webhook_endpoints_delete', async function() {
    const deleted = await stripe.v1.webhookEndpoints.del('we_xxxxxxxxxxxxx');
    expect(deleted).not.to.be.null;
  });

  it('test_webhook_endpoints_get', async function() {
    const webhookEndpoints = await stripe.v1.webhookEndpoints.list({
      limit: 3,
    });
    expect(webhookEndpoints).not.to.be.null;
  });

  it('test_webhook_endpoints_get_2', async function() {
    const webhookEndpoint = await stripe.v1.webhookEndpoints.retrieve(
      'we_xxxxxxxxxxxxx'
    );
    expect(webhookEndpoint).not.to.be.null;
  });

  it('test_webhook_endpoints_post', async function() {
    const webhookEndpoint = await stripe.v1.webhookEndpoints.create({
      url: 'https://example.com/my/webhook/endpoint',
      enabled_events: ['charge.failed', 'charge.succeeded'],
    });
    expect(webhookEndpoint).not.to.be.null;
  });

  it('test_webhook_endpoints_post_2', async function() {
    const webhookEndpoint = await stripe.v1.webhookEndpoints.update(
      'we_xxxxxxxxxxxxx',
      {
        url: 'https://example.com/new_endpoint',
      }
    );
    expect(webhookEndpoint).not.to.be.null;
  });

  it('test_v2_billing_bill_setting_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/bill_settings',
        response:
          '{"data":[{"object":"v2.billing.bill_setting","created":"1970-01-12T21:42:34.472Z","id":"obj_123","latest_version":"latest_version","live_version":"live_version","livemode":true}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const billSettings = await stripe.v2.billing.billSettings.list();
    expect(billSettings).not.to.be.null;
  });

  it('test_v2_billing_bill_setting_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/bill_settings',
        response:
          '{"object":"v2.billing.bill_setting","created":"1970-01-12T21:42:34.472Z","id":"obj_123","latest_version":"latest_version","live_version":"live_version","livemode":true}',
      },
    ]);
    const billSetting = await stripe.v2.billing.billSettings.create();
    expect(billSetting).not.to.be.null;
  });

  it('test_v2_billing_bill_setting_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/bill_settings/id_123',
        response:
          '{"object":"v2.billing.bill_setting","created":"1970-01-12T21:42:34.472Z","id":"obj_123","latest_version":"latest_version","live_version":"live_version","livemode":true}',
      },
    ]);
    const billSetting = await stripe.v2.billing.billSettings.retrieve('id_123');
    expect(billSetting).not.to.be.null;
  });

  it('test_v2_billing_bill_setting_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/bill_settings/id_123',
        response:
          '{"object":"v2.billing.bill_setting","created":"1970-01-12T21:42:34.472Z","id":"obj_123","latest_version":"latest_version","live_version":"live_version","livemode":true}',
      },
    ]);
    const billSetting = await stripe.v2.billing.billSettings.update('id_123');
    expect(billSetting).not.to.be.null;
  });

  it('test_v2_billing_bill_settings_version_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/bill_settings/bill_setting_id_123/versions',
        response:
          '{"data":[{"object":"v2.billing.bill_setting_version","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const billSettingVersions = await stripe.v2.billing.billSettings.versions.list(
      'bill_setting_id_123'
    );
    expect(billSettingVersions).not.to.be.null;
  });

  it('test_v2_billing_bill_settings_version_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/bill_settings/bill_setting_id_123/versions/id_123',
        response:
          '{"object":"v2.billing.bill_setting_version","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true}',
      },
    ]);
    const billSettingVersion = await stripe.v2.billing.billSettings.versions.retrieve(
      'bill_setting_id_123',
      'id_123'
    );
    expect(billSettingVersion).not.to.be.null;
  });

  it('test_v2_billing_collection_setting_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/collection_settings',
        response:
          '{"data":[{"object":"v2.billing.collection_setting","created":"1970-01-12T21:42:34.472Z","id":"obj_123","latest_version":"latest_version","live_version":"live_version","livemode":true}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const collectionSettings = await stripe.v2.billing.collectionSettings.list();
    expect(collectionSettings).not.to.be.null;
  });

  it('test_v2_billing_collection_setting_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/collection_settings',
        response:
          '{"object":"v2.billing.collection_setting","created":"1970-01-12T21:42:34.472Z","id":"obj_123","latest_version":"latest_version","live_version":"live_version","livemode":true}',
      },
    ]);
    const collectionSetting = await stripe.v2.billing.collectionSettings.create();
    expect(collectionSetting).not.to.be.null;
  });

  it('test_v2_billing_collection_setting_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/collection_settings/id_123',
        response:
          '{"object":"v2.billing.collection_setting","created":"1970-01-12T21:42:34.472Z","id":"obj_123","latest_version":"latest_version","live_version":"live_version","livemode":true}',
      },
    ]);
    const collectionSetting = await stripe.v2.billing.collectionSettings.retrieve(
      'id_123'
    );
    expect(collectionSetting).not.to.be.null;
  });

  it('test_v2_billing_collection_setting_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/collection_settings/id_123',
        response:
          '{"object":"v2.billing.collection_setting","created":"1970-01-12T21:42:34.472Z","id":"obj_123","latest_version":"latest_version","live_version":"live_version","livemode":true}',
      },
    ]);
    const collectionSetting = await stripe.v2.billing.collectionSettings.update(
      'id_123'
    );
    expect(collectionSetting).not.to.be.null;
  });

  it('test_v2_billing_collection_settings_version_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path:
          '/v2/billing/collection_settings/collection_setting_id_123/versions',
        response:
          '{"data":[{"object":"v2.billing.collection_setting_version","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const collectionSettingVersions = await stripe.v2.billing.collectionSettings.versions.list(
      'collection_setting_id_123'
    );
    expect(collectionSettingVersions).not.to.be.null;
  });

  it('test_v2_billing_collection_settings_version_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path:
          '/v2/billing/collection_settings/collection_setting_id_123/versions/id_123',
        response:
          '{"object":"v2.billing.collection_setting_version","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true}',
      },
    ]);
    const collectionSettingVersion = await stripe.v2.billing.collectionSettings.versions.retrieve(
      'collection_setting_id_123',
      'id_123'
    );
    expect(collectionSettingVersion).not.to.be.null;
  });

  it('test_v2_billing_contract_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/contracts',
        response:
          '{"data":[{"object":"v2.billing.contract","collection_status":"unpaid","collection_status_transitions":{},"contract_number":"contract_number","created":"1970-01-12T21:42:34.472Z","currency":"usd","customer":"customer","id":"obj_123","livemode":true,"status":"draft"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const contracts = await stripe.v2.billing.contracts.list();
    expect(contracts).not.to.be.null;
  });

  it('test_v2_billing_contract_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/contracts',
        response:
          '{"object":"v2.billing.contract","collection_status":"unpaid","collection_status_transitions":{},"contract_number":"contract_number","created":"1970-01-12T21:42:34.472Z","currency":"usd","customer":"customer","id":"obj_123","livemode":true,"status":"draft"}',
      },
    ]);
    const contract = await stripe.v2.billing.contracts.create({
      contract_number: 'contract_number',
      currency: 'usd',
      customer: 'customer',
    });
    expect(contract).not.to.be.null;
  });

  it('test_v2_billing_contract_delete', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'DELETE',
        path: '/v2/billing/contracts/id_123',
        response: '{"id":"abc_123","object":"some.object.tag"}',
      },
    ]);
    const deleted = await stripe.v2.billing.contracts.del('id_123');
    expect(deleted).not.to.be.null;
  });

  it('test_v2_billing_contract_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/contracts/id_123',
        response:
          '{"object":"v2.billing.contract","collection_status":"unpaid","collection_status_transitions":{},"contract_number":"contract_number","created":"1970-01-12T21:42:34.472Z","currency":"usd","customer":"customer","id":"obj_123","livemode":true,"status":"draft"}',
      },
    ]);
    const contract = await stripe.v2.billing.contracts.retrieve('id_123');
    expect(contract).not.to.be.null;
  });

  it('test_v2_billing_contract_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/contracts/id_123',
        response:
          '{"object":"v2.billing.contract","collection_status":"unpaid","collection_status_transitions":{},"contract_number":"contract_number","created":"1970-01-12T21:42:34.472Z","currency":"usd","customer":"customer","id":"obj_123","livemode":true,"status":"draft"}',
      },
    ]);
    const contract = await stripe.v2.billing.contracts.update('id_123');
    expect(contract).not.to.be.null;
  });

  it('test_v2_billing_contract_post_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/contracts/id_123/activate',
        response:
          '{"object":"v2.billing.contract","collection_status":"unpaid","collection_status_transitions":{},"contract_number":"contract_number","created":"1970-01-12T21:42:34.472Z","currency":"usd","customer":"customer","id":"obj_123","livemode":true,"status":"draft"}',
      },
    ]);
    const contract = await stripe.v2.billing.contracts.activate('id_123');
    expect(contract).not.to.be.null;
  });

  it('test_v2_billing_contract_post_4', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/contracts/id_123/cancel',
        response:
          '{"object":"v2.billing.contract","collection_status":"unpaid","collection_status_transitions":{},"contract_number":"contract_number","created":"1970-01-12T21:42:34.472Z","currency":"usd","customer":"customer","id":"obj_123","livemode":true,"status":"draft"}',
      },
    ]);
    const contract = await stripe.v2.billing.contracts.cancel('id_123');
    expect(contract).not.to.be.null;
  });

  it('test_v2_billing_contracts_term_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/contracts/contract_id_123/terms',
        response:
          '{"data":[{"object":"v2.billing.contract_term","id":"obj_123","livemode":true,"type":"pricing_override"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const contractTerms = await stripe.v2.billing.contracts.terms.listContractTerms(
      'contract_id_123'
    );
    expect(contractTerms).not.to.be.null;
  });

  it('test_v2_billing_contracts_term_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/contracts/contract_id_123/terms/id_123',
        response:
          '{"object":"v2.billing.contract_term","id":"obj_123","livemode":true,"type":"pricing_override"}',
      },
    ]);
    const contractTerm = await stripe.v2.billing.contracts.terms.retrieveContractTerm(
      'contract_id_123',
      'id_123'
    );
    expect(contractTerm).not.to.be.null;
  });

  it('test_v2_billing_contracts_terms_quantity_change_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path:
          '/v2/billing/contracts/contract_id_123/terms/term_123/quantity_changes',
        response:
          '{"data":[{"object":"v2.billing.contract_term_quantity_change","contract":"contract","created":"1970-01-12T21:42:34.472Z","effective_at":"1970-01-03T20:38:28.043Z","id":"obj_123","livemode":true,"quantity":"856669432.6666666","term":"term"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const contractTermQuantityChanges = await stripe.v2.billing.contracts.terms.quantityChanges.listContractTermQuantityChanges(
      'contract_id_123',
      'term_123'
    );
    expect(contractTermQuantityChanges).not.to.be.null;
  });

  it('test_v2_billing_custom_pricing_unit_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/custom_pricing_units',
        response:
          '{"data":[{"object":"v2.billing.custom_pricing_unit","active":true,"created":"1970-01-12T21:42:34.472Z","display_name":"display_name","id":"obj_123","livemode":true}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const customPricingUnits = await stripe.v2.billing.customPricingUnits.list();
    expect(customPricingUnits).not.to.be.null;
  });

  it('test_v2_billing_custom_pricing_unit_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/custom_pricing_units',
        response:
          '{"object":"v2.billing.custom_pricing_unit","active":true,"created":"1970-01-12T21:42:34.472Z","display_name":"display_name","id":"obj_123","livemode":true}',
      },
    ]);
    const customPricingUnit = await stripe.v2.billing.customPricingUnits.create(
      {
        display_name: 'display_name',
      }
    );
    expect(customPricingUnit).not.to.be.null;
  });

  it('test_v2_billing_custom_pricing_unit_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/custom_pricing_units/id_123',
        response:
          '{"object":"v2.billing.custom_pricing_unit","active":true,"created":"1970-01-12T21:42:34.472Z","display_name":"display_name","id":"obj_123","livemode":true}',
      },
    ]);
    const customPricingUnit = await stripe.v2.billing.customPricingUnits.retrieve(
      'id_123'
    );
    expect(customPricingUnit).not.to.be.null;
  });

  it('test_v2_billing_custom_pricing_unit_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/custom_pricing_units/id_123',
        response:
          '{"object":"v2.billing.custom_pricing_unit","active":true,"created":"1970-01-12T21:42:34.472Z","display_name":"display_name","id":"obj_123","livemode":true}',
      },
    ]);
    const customPricingUnit = await stripe.v2.billing.customPricingUnits.update(
      'id_123'
    );
    expect(customPricingUnit).not.to.be.null;
  });

  it('test_v2_billing_group_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/groups',
        response:
          '{"data":[{"object":"v2.billing.group","created":"1970-01-12T21:42:34.472Z","customer":"customer","grouping_behavior":{"type":"by_cadence"},"id":"obj_123","livemode":true,"status":"active","status_transitions":{}}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const groups = await stripe.v2.billing.groups.list();
    expect(groups).not.to.be.null;
  });

  it('test_v2_billing_group_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/groups',
        response:
          '{"object":"v2.billing.group","created":"1970-01-12T21:42:34.472Z","customer":"customer","grouping_behavior":{"type":"by_cadence"},"id":"obj_123","livemode":true,"status":"active","status_transitions":{}}',
      },
    ]);
    const group = await stripe.v2.billing.groups.create({
      customer: 'customer',
    });
    expect(group).not.to.be.null;
  });

  it('test_v2_billing_group_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/groups/id_123',
        response:
          '{"object":"v2.billing.group","created":"1970-01-12T21:42:34.472Z","customer":"customer","grouping_behavior":{"type":"by_cadence"},"id":"obj_123","livemode":true,"status":"active","status_transitions":{}}',
      },
    ]);
    const group = await stripe.v2.billing.groups.retrieve('id_123');
    expect(group).not.to.be.null;
  });

  it('test_v2_billing_group_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/groups/id_123',
        response:
          '{"object":"v2.billing.group","created":"1970-01-12T21:42:34.472Z","customer":"customer","grouping_behavior":{"type":"by_cadence"},"id":"obj_123","livemode":true,"status":"active","status_transitions":{}}',
      },
    ]);
    const group = await stripe.v2.billing.groups.update('id_123');
    expect(group).not.to.be.null;
  });

  it('test_v2_billing_group_post_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/groups/id_123/cancel',
        response:
          '{"object":"v2.billing.group","created":"1970-01-12T21:42:34.472Z","customer":"customer","grouping_behavior":{"type":"by_cadence"},"id":"obj_123","livemode":true,"status":"active","status_transitions":{}}',
      },
    ]);
    const group = await stripe.v2.billing.groups.cancel('id_123');
    expect(group).not.to.be.null;
  });

  it('test_v2_billing_groups_invoice_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/groups/id_123/invoices',
        response:
          '{"object":"v2.billing.group_invoice","created":"1970-01-12T21:42:34.472Z","id":"obj_123","invoice_id":"invoice_id","livemode":true}',
      },
    ]);
    const groupInvoice = await stripe.v2.billing.groups.invoices.create(
      'id_123'
    );
    expect(groupInvoice).not.to.be.null;
  });

  it('test_v2_billing_groups_spend_modifier_rule_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/groups/group_id_123/spend_modifier_rules',
        response:
          '{"data":[{"object":"v2.billing.group_spend_modifier","billing_group":"billing_group","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"type":"max_billing_period_spend"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const groupSpendModifiers = await stripe.v2.billing.groups.spendModifierRules.list(
      'group_id_123'
    );
    expect(groupSpendModifiers).not.to.be.null;
  });

  it('test_v2_billing_groups_spend_modifier_rule_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/groups/group_id_123/spend_modifier_rules/id_123',
        response:
          '{"object":"v2.billing.group_spend_modifier","billing_group":"billing_group","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"type":"max_billing_period_spend"}',
      },
    ]);
    const groupSpendModifier = await stripe.v2.billing.groups.spendModifierRules.retrieve(
      'group_id_123',
      'id_123'
    );
    expect(groupSpendModifier).not.to.be.null;
  });

  it('test_v2_billing_intent_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/intents',
        response:
          '{"data":[{"object":"v2.billing.intent","amount_details":{"amount_due":"amount_due","currency":"usd","customer_balance_applied":"customer_balance_applied","discount":"discount","shipping":"shipping","subtotal":"subtotal","tax":"tax","total":"total"},"created":"1970-01-12T21:42:34.472Z","currency":"usd","id":"obj_123","livemode":true,"status":"draft","status_transitions":{"expires_at":"1970-01-10T15:36:51.170Z"}}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const intents = await stripe.v2.billing.intents.list();
    expect(intents).not.to.be.null;
  });

  it('test_v2_billing_intent_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/intents',
        response:
          '{"object":"v2.billing.intent","amount_details":{"amount_due":"amount_due","currency":"usd","customer_balance_applied":"customer_balance_applied","discount":"discount","shipping":"shipping","subtotal":"subtotal","tax":"tax","total":"total"},"created":"1970-01-12T21:42:34.472Z","currency":"usd","id":"obj_123","livemode":true,"status":"draft","status_transitions":{"expires_at":"1970-01-10T15:36:51.170Z"}}',
      },
    ]);
    const intent = await stripe.v2.billing.intents.create({
      actions: [
        {
          apply: {
            discount: {
              coupon: 'coupon',
              promotion_code: 'promotion_code',
              type: 'coupon',
            },
            effective_at: {
              timestamp: '1970-01-01T15:18:46.294Z',
              type: 'current_billing_period_end',
            },
            invoice_discount_rule: {
              applies_to: 'cadence',
              percent_off: {
                maximum_applications: {
                  type: 'indefinite',
                },
                percent_off: Decimal.from('991934883.3333334'),
              },
              type: 'percent_off',
            },
            spend_modifier_rule: {
              applies_to: 'cadence',
              max_billing_period_spend: {
                amount: {
                  custom_pricing_unit: {
                    id: 'obj_123',
                    value: 'value',
                  },
                  type: 'custom_pricing_unit',
                },
                custom_pricing_unit_overage_rate: {
                  id: 'obj_123',
                },
              },
              type: 'max_billing_period_spend',
            },
            type: 'discount',
          },
          deactivate: {
            cancellation_details: {
              comment: 'comment',
              feedback: 'other',
            },
            collect_at: 'next_billing_date',
            effective_at: {
              timestamp: '1970-01-01T15:18:46.294Z',
              type: 'on_reserve',
            },
            pricing_plan_subscription_details: {
              overrides: {
                partial_period_behaviors: [
                  {
                    license_fee: {
                      credit_proration_behavior: 'prorated',
                    },
                    type: 'license_fee',
                  },
                ],
              },
              pricing_plan_subscription: 'pricing_plan_subscription',
            },
            type: 'pricing_plan_subscription_details',
          },
          modify: {
            collect_at: 'next_billing_date',
            effective_at: {
              timestamp: '1970-01-01T15:18:46.294Z',
              type: 'current_billing_period_start',
            },
            pricing_plan_subscription_details: {
              component_configurations: [
                {
                  lookup_key: 'lookup_key',
                  pricing_plan_component: 'pricing_plan_component',
                  quantity: 1285004149,
                },
              ],
              new_pricing_plan: 'new_pricing_plan',
              new_pricing_plan_version: 'new_pricing_plan_version',
              overrides: {
                partial_period_behaviors: [
                  {
                    license_fee: {
                      credit_proration_behavior: 'prorated',
                      debit_proration_behavior: 'none',
                    },
                    recurring_credit_grant: {
                      create_behavior: 'none',
                    },
                    type: 'license_fee',
                  },
                ],
              },
              pricing_plan_subscription: 'pricing_plan_subscription',
            },
            type: 'pricing_plan_subscription_details',
          },
          remove: {
            effective_at: {
              type: 'current_billing_period_end',
            },
            invoice_discount_rule: 'invoice_discount_rule',
            spend_modifier_rule: 'spend_modifier_rule',
            type: 'invoice_discount_rule',
          },
          subscribe: {
            collect_at: 'next_billing_date',
            effective_at: {
              timestamp: '1970-01-01T15:18:46.294Z',
              type: 'current_billing_period_start',
            },
            pricing_plan_subscription_details: {
              component_configurations: [
                {
                  lookup_key: 'lookup_key',
                  pricing_plan_component: 'pricing_plan_component',
                  quantity: 1285004149,
                },
              ],
              metadata: {
                key: 'metadata',
              },
              overrides: {
                partial_period_behaviors: [
                  {
                    license_fee: {
                      debit_proration_behavior: 'none',
                    },
                    recurring_credit_grant: {
                      create_behavior: 'none',
                    },
                    type: 'license_fee',
                  },
                ],
              },
              pricing_plan: 'pricing_plan',
              pricing_plan_version: 'pricing_plan_version',
            },
            subscription_details: {
              description: 'description',
              items: [
                {
                  metadata: {
                    key: 'metadata',
                  },
                  price: 'price',
                  quantity: 1285004149,
                },
              ],
              metadata: {
                key: 'metadata',
              },
            },
            type: 'pricing_plan_subscription_details',
          },
          type: 'apply',
        },
      ],
      currency: 'usd',
    });
    expect(intent).not.to.be.null;
  });

  it('test_v2_billing_intent_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/intents/id_123',
        response:
          '{"object":"v2.billing.intent","amount_details":{"amount_due":"amount_due","currency":"usd","customer_balance_applied":"customer_balance_applied","discount":"discount","shipping":"shipping","subtotal":"subtotal","tax":"tax","total":"total"},"created":"1970-01-12T21:42:34.472Z","currency":"usd","id":"obj_123","livemode":true,"status":"draft","status_transitions":{"expires_at":"1970-01-10T15:36:51.170Z"}}',
      },
    ]);
    const intent = await stripe.v2.billing.intents.retrieve('id_123');
    expect(intent).not.to.be.null;
  });

  it('test_v2_billing_intent_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/intents/id_123/cancel',
        response:
          '{"object":"v2.billing.intent","amount_details":{"amount_due":"amount_due","currency":"usd","customer_balance_applied":"customer_balance_applied","discount":"discount","shipping":"shipping","subtotal":"subtotal","tax":"tax","total":"total"},"created":"1970-01-12T21:42:34.472Z","currency":"usd","id":"obj_123","livemode":true,"status":"draft","status_transitions":{"expires_at":"1970-01-10T15:36:51.170Z"}}',
      },
    ]);
    const intent = await stripe.v2.billing.intents.cancel('id_123');
    expect(intent).not.to.be.null;
  });

  it('test_v2_billing_intent_post_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/intents/id_123/commit',
        response:
          '{"object":"v2.billing.intent","amount_details":{"amount_due":"amount_due","currency":"usd","customer_balance_applied":"customer_balance_applied","discount":"discount","shipping":"shipping","subtotal":"subtotal","tax":"tax","total":"total"},"created":"1970-01-12T21:42:34.472Z","currency":"usd","id":"obj_123","livemode":true,"status":"draft","status_transitions":{"expires_at":"1970-01-10T15:36:51.170Z"}}',
      },
    ]);
    const intent = await stripe.v2.billing.intents.commit('id_123');
    expect(intent).not.to.be.null;
  });

  it('test_v2_billing_intent_post_4', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/intents/id_123/release_reservation',
        response:
          '{"object":"v2.billing.intent","amount_details":{"amount_due":"amount_due","currency":"usd","customer_balance_applied":"customer_balance_applied","discount":"discount","shipping":"shipping","subtotal":"subtotal","tax":"tax","total":"total"},"created":"1970-01-12T21:42:34.472Z","currency":"usd","id":"obj_123","livemode":true,"status":"draft","status_transitions":{"expires_at":"1970-01-10T15:36:51.170Z"}}',
      },
    ]);
    const intent = await stripe.v2.billing.intents.releaseReservation('id_123');
    expect(intent).not.to.be.null;
  });

  it('test_v2_billing_intent_post_5', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/intents/id_123/reserve',
        response:
          '{"object":"v2.billing.intent","amount_details":{"amount_due":"amount_due","currency":"usd","customer_balance_applied":"customer_balance_applied","discount":"discount","shipping":"shipping","subtotal":"subtotal","tax":"tax","total":"total"},"created":"1970-01-12T21:42:34.472Z","currency":"usd","id":"obj_123","livemode":true,"status":"draft","status_transitions":{"expires_at":"1970-01-10T15:36:51.170Z"}}',
      },
    ]);
    const intent = await stripe.v2.billing.intents.reserve('id_123');
    expect(intent).not.to.be.null;
  });

  it('test_v2_billing_intents_action_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/intents/intent_id_123/actions',
        response:
          '{"data":[{"object":"v2.billing.intent_action","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"type":"apply"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const intentActions = await stripe.v2.billing.intents.actions.list(
      'intent_id_123'
    );
    expect(intentActions).not.to.be.null;
  });

  it('test_v2_billing_intents_action_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/intents/intent_id_123/actions/id_123',
        response:
          '{"object":"v2.billing.intent_action","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"type":"apply"}',
      },
    ]);
    const intentAction = await stripe.v2.billing.intents.actions.retrieve(
      'intent_id_123',
      'id_123'
    );
    expect(intentAction).not.to.be.null;
  });

  it('test_v2_billing_license_fee_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/license_fees?lookup_keys[0]=lookup_keys',
        response:
          '{"data":[{"object":"v2.billing.license_fee","active":true,"created":"1970-01-12T21:42:34.472Z","currency":"usd","display_name":"display_name","id":"obj_123","licensed_item":{"object":"v2.billing.licensed_item","created":"1970-01-12T21:42:34.472Z","display_name":"display_name","id":"obj_123","livemode":true},"live_version":"live_version","livemode":true,"service_cycle":{"interval":"month","interval_count":797691627},"tax_behavior":"exclusive","tiers":[{}]}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const licenseFees = await stripe.v2.billing.licenseFees.list({
      lookup_keys: ['lookup_keys'],
    });
    expect(licenseFees).not.to.be.null;
  });

  it('test_v2_billing_license_fee_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/license_fees',
        response:
          '{"object":"v2.billing.license_fee","active":true,"created":"1970-01-12T21:42:34.472Z","currency":"usd","display_name":"display_name","id":"obj_123","licensed_item":{"object":"v2.billing.licensed_item","created":"1970-01-12T21:42:34.472Z","display_name":"display_name","id":"obj_123","livemode":true},"live_version":"live_version","livemode":true,"service_cycle":{"interval":"month","interval_count":797691627},"tax_behavior":"exclusive","tiers":[{}]}',
      },
    ]);
    const licenseFee = await stripe.v2.billing.licenseFees.create({
      currency: 'usd',
      display_name: 'display_name',
      licensed_item: 'licensed_item',
      service_interval: 'month',
      service_interval_count: 1375336415,
      tax_behavior: 'exclusive',
    });
    expect(licenseFee).not.to.be.null;
  });

  it('test_v2_billing_license_fee_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/license_fees/id_123',
        response:
          '{"object":"v2.billing.license_fee","active":true,"created":"1970-01-12T21:42:34.472Z","currency":"usd","display_name":"display_name","id":"obj_123","licensed_item":{"object":"v2.billing.licensed_item","created":"1970-01-12T21:42:34.472Z","display_name":"display_name","id":"obj_123","livemode":true},"live_version":"live_version","livemode":true,"service_cycle":{"interval":"month","interval_count":797691627},"tax_behavior":"exclusive","tiers":[{}]}',
      },
    ]);
    const licenseFee = await stripe.v2.billing.licenseFees.retrieve('id_123');
    expect(licenseFee).not.to.be.null;
  });

  it('test_v2_billing_license_fee_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/license_fees/id_123',
        response:
          '{"object":"v2.billing.license_fee","active":true,"created":"1970-01-12T21:42:34.472Z","currency":"usd","display_name":"display_name","id":"obj_123","licensed_item":{"object":"v2.billing.licensed_item","created":"1970-01-12T21:42:34.472Z","display_name":"display_name","id":"obj_123","livemode":true},"live_version":"live_version","livemode":true,"service_cycle":{"interval":"month","interval_count":797691627},"tax_behavior":"exclusive","tiers":[{}]}',
      },
    ]);
    const licenseFee = await stripe.v2.billing.licenseFees.update('id_123');
    expect(licenseFee).not.to.be.null;
  });

  it('test_v2_billing_license_fees_version_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/license_fees/license_fee_id_123/versions',
        response:
          '{"data":[{"object":"v2.billing.license_fee_version","created":"1970-01-12T21:42:34.472Z","id":"obj_123","license_fee_id":"license_fee_id","livemode":true,"tiers":[{}]}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const licenseFeeVersions = await stripe.v2.billing.licenseFees.versions.list(
      'license_fee_id_123'
    );
    expect(licenseFeeVersions).not.to.be.null;
  });

  it('test_v2_billing_license_fees_version_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/license_fees/license_fee_id_123/versions/id_123',
        response:
          '{"object":"v2.billing.license_fee_version","created":"1970-01-12T21:42:34.472Z","id":"obj_123","license_fee_id":"license_fee_id","livemode":true,"tiers":[{}]}',
      },
    ]);
    const licenseFeeVersion = await stripe.v2.billing.licenseFees.versions.retrieve(
      'license_fee_id_123',
      'id_123'
    );
    expect(licenseFeeVersion).not.to.be.null;
  });

  it('test_v2_billing_licensed_item_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/licensed_items',
        response:
          '{"data":[{"object":"v2.billing.licensed_item","created":"1970-01-12T21:42:34.472Z","display_name":"display_name","id":"obj_123","livemode":true}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const licensedItems = await stripe.v2.billing.licensedItems.list();
    expect(licensedItems).not.to.be.null;
  });

  it('test_v2_billing_licensed_item_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/licensed_items',
        response:
          '{"object":"v2.billing.licensed_item","created":"1970-01-12T21:42:34.472Z","display_name":"display_name","id":"obj_123","livemode":true}',
      },
    ]);
    const licensedItem = await stripe.v2.billing.licensedItems.create({
      display_name: 'display_name',
    });
    expect(licensedItem).not.to.be.null;
  });

  it('test_v2_billing_licensed_item_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/licensed_items/id_123',
        response:
          '{"object":"v2.billing.licensed_item","created":"1970-01-12T21:42:34.472Z","display_name":"display_name","id":"obj_123","livemode":true}',
      },
    ]);
    const licensedItem = await stripe.v2.billing.licensedItems.retrieve(
      'id_123'
    );
    expect(licensedItem).not.to.be.null;
  });

  it('test_v2_billing_licensed_item_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/licensed_items/id_123',
        response:
          '{"object":"v2.billing.licensed_item","created":"1970-01-12T21:42:34.472Z","display_name":"display_name","id":"obj_123","livemode":true}',
      },
    ]);
    const licensedItem = await stripe.v2.billing.licensedItems.update('id_123');
    expect(licensedItem).not.to.be.null;
  });

  it('test_v2_billing_meter_event_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/meter_events',
        response:
          '{"object":"v2.billing.meter_event","created":"1970-01-12T21:42:34.472Z","event_name":"event_name","identifier":"identifier","livemode":true,"payload":{"key":"payload"},"timestamp":"1970-01-01T15:18:46.294Z"}',
      },
    ]);
    const meterEvent = await stripe.v2.billing.meterEvents.create({
      event_name: 'event_name',
      payload: {
        key: 'payload',
      },
    });
    expect(meterEvent).not.to.be.null;
  });

  it('test_v2_billing_meter_event_adjustment_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/meter_event_adjustments',
        response:
          '{"object":"v2.billing.meter_event_adjustment","cancel":{"identifier":"identifier"},"created":"1970-01-12T21:42:34.472Z","event_name":"event_name","id":"obj_123","livemode":true,"status":"complete","type":"cancel"}',
      },
    ]);
    const meterEventAdjustment = await stripe.v2.billing.meterEventAdjustments.create(
      {
        cancel: {
          identifier: 'identifier',
        },
        event_name: 'event_name',
        type: 'cancel',
      }
    );
    expect(meterEventAdjustment).not.to.be.null;
  });

  it('test_v2_billing_meter_event_session_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/meter_event_session',
        response:
          '{"object":"v2.billing.meter_event_session","authentication_token":"authentication_token","created":"1970-01-12T21:42:34.472Z","expires_at":"1970-01-10T15:36:51.170Z","id":"obj_123","livemode":true}',
      },
    ]);
    const meterEventSession = await stripe.v2.billing.meterEventSession.create();
    expect(meterEventSession).not.to.be.null;
  });

  it('test_v2_billing_meter_event_stream_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/meter_event_stream',
        response: '{}',
      },
    ]);
    const emptyObject = await stripe.v2.billing.meterEventStream.create({
      events: [
        {
          event_name: 'event_name',
          identifier: 'identifier',
          payload: {
            key: 'payload',
          },
          timestamp: '1970-01-01T15:18:46.294Z',
        },
      ],
    });
    expect(emptyObject).to.eql({});
  });

  it('test_v2_billing_metered_item_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/metered_items',
        response:
          '{"data":[{"object":"v2.billing.metered_item","created":"1970-01-12T21:42:34.472Z","display_name":"display_name","id":"obj_123","invoice_presentation_dimensions":["invoice_presentation_dimensions"],"livemode":true,"meter":"meter","meter_segment_conditions":[{"dimension":"dimension","value":"value"}]}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const meteredItems = await stripe.v2.billing.meteredItems.list();
    expect(meteredItems).not.to.be.null;
  });

  it('test_v2_billing_metered_item_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/metered_items',
        response:
          '{"object":"v2.billing.metered_item","created":"1970-01-12T21:42:34.472Z","display_name":"display_name","id":"obj_123","invoice_presentation_dimensions":["invoice_presentation_dimensions"],"livemode":true,"meter":"meter","meter_segment_conditions":[{"dimension":"dimension","value":"value"}]}',
      },
    ]);
    const meteredItem = await stripe.v2.billing.meteredItems.create({
      display_name: 'display_name',
      meter: 'meter',
    });
    expect(meteredItem).not.to.be.null;
  });

  it('test_v2_billing_metered_item_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/metered_items/id_123',
        response:
          '{"object":"v2.billing.metered_item","created":"1970-01-12T21:42:34.472Z","display_name":"display_name","id":"obj_123","invoice_presentation_dimensions":["invoice_presentation_dimensions"],"livemode":true,"meter":"meter","meter_segment_conditions":[{"dimension":"dimension","value":"value"}]}',
      },
    ]);
    const meteredItem = await stripe.v2.billing.meteredItems.retrieve('id_123');
    expect(meteredItem).not.to.be.null;
  });

  it('test_v2_billing_metered_item_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/metered_items/id_123',
        response:
          '{"object":"v2.billing.metered_item","created":"1970-01-12T21:42:34.472Z","display_name":"display_name","id":"obj_123","invoice_presentation_dimensions":["invoice_presentation_dimensions"],"livemode":true,"meter":"meter","meter_segment_conditions":[{"dimension":"dimension","value":"value"}]}',
      },
    ]);
    const meteredItem = await stripe.v2.billing.meteredItems.update('id_123');
    expect(meteredItem).not.to.be.null;
  });

  it('test_v2_billing_one_time_item_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/one_time_items',
        response:
          '{"data":[{"object":"v2.billing.one_time_item","created":"1970-01-12T21:42:34.472Z","display_name":"display_name","id":"obj_123","livemode":true}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const oneTimeItems = await stripe.v2.billing.oneTimeItems.list();
    expect(oneTimeItems).not.to.be.null;
  });

  it('test_v2_billing_one_time_item_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/one_time_items',
        response:
          '{"object":"v2.billing.one_time_item","created":"1970-01-12T21:42:34.472Z","display_name":"display_name","id":"obj_123","livemode":true}',
      },
    ]);
    const oneTimeItem = await stripe.v2.billing.oneTimeItems.create({
      display_name: 'display_name',
    });
    expect(oneTimeItem).not.to.be.null;
  });

  it('test_v2_billing_one_time_item_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/one_time_items/id_123',
        response:
          '{"object":"v2.billing.one_time_item","created":"1970-01-12T21:42:34.472Z","display_name":"display_name","id":"obj_123","livemode":true}',
      },
    ]);
    const oneTimeItem = await stripe.v2.billing.oneTimeItems.retrieve('id_123');
    expect(oneTimeItem).not.to.be.null;
  });

  it('test_v2_billing_one_time_item_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/one_time_items/id_123',
        response:
          '{"object":"v2.billing.one_time_item","created":"1970-01-12T21:42:34.472Z","display_name":"display_name","id":"obj_123","livemode":true}',
      },
    ]);
    const oneTimeItem = await stripe.v2.billing.oneTimeItems.update('id_123');
    expect(oneTimeItem).not.to.be.null;
  });

  it('test_v2_billing_pricing_plan_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/pricing_plans',
        response:
          '{"data":[{"object":"v2.billing.pricing_plan","active":true,"created":"1970-01-12T21:42:34.472Z","currency":"usd","display_name":"display_name","id":"obj_123","livemode":true,"tax_behavior":"exclusive"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const pricingPlans = await stripe.v2.billing.pricingPlans.list();
    expect(pricingPlans).not.to.be.null;
  });

  it('test_v2_billing_pricing_plan_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/pricing_plans',
        response:
          '{"object":"v2.billing.pricing_plan","active":true,"created":"1970-01-12T21:42:34.472Z","currency":"usd","display_name":"display_name","id":"obj_123","livemode":true,"tax_behavior":"exclusive"}',
      },
    ]);
    const pricingPlan = await stripe.v2.billing.pricingPlans.create({
      currency: 'usd',
      display_name: 'display_name',
      tax_behavior: 'exclusive',
    });
    expect(pricingPlan).not.to.be.null;
  });

  it('test_v2_billing_pricing_plan_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/pricing_plans/id_123',
        response:
          '{"object":"v2.billing.pricing_plan","active":true,"created":"1970-01-12T21:42:34.472Z","currency":"usd","display_name":"display_name","id":"obj_123","livemode":true,"tax_behavior":"exclusive"}',
      },
    ]);
    const pricingPlan = await stripe.v2.billing.pricingPlans.retrieve('id_123');
    expect(pricingPlan).not.to.be.null;
  });

  it('test_v2_billing_pricing_plan_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/pricing_plans/id_123',
        response:
          '{"object":"v2.billing.pricing_plan","active":true,"created":"1970-01-12T21:42:34.472Z","currency":"usd","display_name":"display_name","id":"obj_123","livemode":true,"tax_behavior":"exclusive"}',
      },
    ]);
    const pricingPlan = await stripe.v2.billing.pricingPlans.update('id_123');
    expect(pricingPlan).not.to.be.null;
  });

  it('test_v2_billing_pricing_plans_component_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/pricing_plans/pricing_plan_id_123/components',
        response:
          '{"data":[{"object":"v2.billing.pricing_plan_component","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"pricing_plan":"pricing_plan","pricing_plan_version":"pricing_plan_version","type":"license_fee"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const pricingPlanComponents = await stripe.v2.billing.pricingPlans.components.list(
      'pricing_plan_id_123'
    );
    expect(pricingPlanComponents).not.to.be.null;
  });

  it('test_v2_billing_pricing_plans_component_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/pricing_plans/pricing_plan_id_123/components',
        response:
          '{"object":"v2.billing.pricing_plan_component","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"pricing_plan":"pricing_plan","pricing_plan_version":"pricing_plan_version","type":"license_fee"}',
      },
    ]);
    const pricingPlanComponent = await stripe.v2.billing.pricingPlans.components.create(
      'pricing_plan_id_123',
      {
        type: 'license_fee',
      }
    );
    expect(pricingPlanComponent).not.to.be.null;
  });

  it('test_v2_billing_pricing_plans_component_delete', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'DELETE',
        path: '/v2/billing/pricing_plans/pricing_plan_id_123/components/id_123',
        response: '{"id":"abc_123","object":"some.object.tag"}',
      },
    ]);
    const deleted = await stripe.v2.billing.pricingPlans.components.del(
      'pricing_plan_id_123',
      'id_123'
    );
    expect(deleted).not.to.be.null;
  });

  it('test_v2_billing_pricing_plans_component_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/pricing_plans/pricing_plan_id_123/components/id_123',
        response:
          '{"object":"v2.billing.pricing_plan_component","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"pricing_plan":"pricing_plan","pricing_plan_version":"pricing_plan_version","type":"license_fee"}',
      },
    ]);
    const pricingPlanComponent = await stripe.v2.billing.pricingPlans.components.retrieve(
      'pricing_plan_id_123',
      'id_123'
    );
    expect(pricingPlanComponent).not.to.be.null;
  });

  it('test_v2_billing_pricing_plans_component_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/pricing_plans/pricing_plan_id_123/components/id_123',
        response:
          '{"object":"v2.billing.pricing_plan_component","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"pricing_plan":"pricing_plan","pricing_plan_version":"pricing_plan_version","type":"license_fee"}',
      },
    ]);
    const pricingPlanComponent = await stripe.v2.billing.pricingPlans.components.update(
      'pricing_plan_id_123',
      'id_123'
    );
    expect(pricingPlanComponent).not.to.be.null;
  });

  it('test_v2_billing_pricing_plans_version_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/pricing_plans/pricing_plan_id_123/versions',
        response:
          '{"data":[{"object":"v2.billing.pricing_plan_version","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"pricing_plan":"pricing_plan","start_date":"1970-01-19T05:07:09.589Z"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const pricingPlanVersions = await stripe.v2.billing.pricingPlans.versions.list(
      'pricing_plan_id_123'
    );
    expect(pricingPlanVersions).not.to.be.null;
  });

  it('test_v2_billing_pricing_plans_version_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/pricing_plans/pricing_plan_id_123/versions/id_123',
        response:
          '{"object":"v2.billing.pricing_plan_version","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"pricing_plan":"pricing_plan","start_date":"1970-01-19T05:07:09.589Z"}',
      },
    ]);
    const pricingPlanVersion = await stripe.v2.billing.pricingPlans.versions.retrieve(
      'pricing_plan_id_123',
      'id_123'
    );
    expect(pricingPlanVersion).not.to.be.null;
  });

  it('test_v2_billing_pricing_plan_subscription_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/pricing_plan_subscriptions',
        response:
          '{"data":[{"object":"v2.billing.pricing_plan_subscription","billing_group":"billing_group","collection_status":"past_due","collection_status_transitions":{},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"pricing_plan":"pricing_plan","pricing_plan_version":"pricing_plan_version","servicing_status":"pending","servicing_status_transitions":{}}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const pricingPlanSubscriptions = await stripe.v2.billing.pricingPlanSubscriptions.list();
    expect(pricingPlanSubscriptions).not.to.be.null;
  });

  it('test_v2_billing_pricing_plan_subscription_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/pricing_plan_subscriptions/id_123',
        response:
          '{"object":"v2.billing.pricing_plan_subscription","billing_group":"billing_group","collection_status":"past_due","collection_status_transitions":{},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"pricing_plan":"pricing_plan","pricing_plan_version":"pricing_plan_version","servicing_status":"pending","servicing_status_transitions":{}}',
      },
    ]);
    const pricingPlanSubscription = await stripe.v2.billing.pricingPlanSubscriptions.retrieve(
      'id_123'
    );
    expect(pricingPlanSubscription).not.to.be.null;
  });

  it('test_v2_billing_pricing_plan_subscription_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/pricing_plan_subscriptions/id_123',
        response:
          '{"object":"v2.billing.pricing_plan_subscription","billing_group":"billing_group","collection_status":"past_due","collection_status_transitions":{},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"pricing_plan":"pricing_plan","pricing_plan_version":"pricing_plan_version","servicing_status":"pending","servicing_status_transitions":{}}',
      },
    ]);
    const pricingPlanSubscription = await stripe.v2.billing.pricingPlanSubscriptions.update(
      'id_123'
    );
    expect(pricingPlanSubscription).not.to.be.null;
  });

  it('test_v2_billing_pricing_plan_subscription_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/pricing_plan_subscriptions/id_123/remove_discounts',
        response:
          '{"object":"v2.billing.pricing_plan_subscription","billing_group":"billing_group","collection_status":"past_due","collection_status_transitions":{},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"pricing_plan":"pricing_plan","pricing_plan_version":"pricing_plan_version","servicing_status":"pending","servicing_status_transitions":{}}',
      },
    ]);
    const pricingPlanSubscription = await stripe.v2.billing.pricingPlanSubscriptions.removeDiscounts(
      'id_123'
    );
    expect(pricingPlanSubscription).not.to.be.null;
  });

  it('test_v2_billing_profile_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/profiles?lookup_keys[0]=lookup_keys',
        response:
          '{"data":[{"object":"v2.billing.profile","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"active"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const profiles = await stripe.v2.billing.profiles.list({
      lookup_keys: ['lookup_keys'],
    });
    expect(profiles).not.to.be.null;
  });

  it('test_v2_billing_profile_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/profiles',
        response:
          '{"object":"v2.billing.profile","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"active"}',
      },
    ]);
    const profile = await stripe.v2.billing.profiles.create({
      customer: 'customer',
    });
    expect(profile).not.to.be.null;
  });

  it('test_v2_billing_profile_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/profiles/id_123',
        response:
          '{"object":"v2.billing.profile","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"active"}',
      },
    ]);
    const profile = await stripe.v2.billing.profiles.retrieve('id_123');
    expect(profile).not.to.be.null;
  });

  it('test_v2_billing_profile_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/profiles/id_123',
        response:
          '{"object":"v2.billing.profile","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"active"}',
      },
    ]);
    const profile = await stripe.v2.billing.profiles.update('id_123');
    expect(profile).not.to.be.null;
  });

  it('test_v2_billing_rate_card_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/rate_cards',
        response:
          '{"data":[{"object":"v2.billing.rate_card","active":true,"created":"1970-01-12T21:42:34.472Z","currency":"usd","display_name":"display_name","id":"obj_123","live_version":"live_version","livemode":true,"service_cycle":{"interval":"month","interval_count":797691627},"tax_behavior":"exclusive"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const rateCards = await stripe.v2.billing.rateCards.list();
    expect(rateCards).not.to.be.null;
  });

  it('test_v2_billing_rate_card_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/rate_cards',
        response:
          '{"object":"v2.billing.rate_card","active":true,"created":"1970-01-12T21:42:34.472Z","currency":"usd","display_name":"display_name","id":"obj_123","live_version":"live_version","livemode":true,"service_cycle":{"interval":"month","interval_count":797691627},"tax_behavior":"exclusive"}',
      },
    ]);
    const rateCard = await stripe.v2.billing.rateCards.create({
      currency: 'usd',
      display_name: 'display_name',
      service_interval: 'month',
      service_interval_count: 1375336415,
      tax_behavior: 'exclusive',
    });
    expect(rateCard).not.to.be.null;
  });

  it('test_v2_billing_rate_card_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/rate_cards/id_123',
        response:
          '{"object":"v2.billing.rate_card","active":true,"created":"1970-01-12T21:42:34.472Z","currency":"usd","display_name":"display_name","id":"obj_123","live_version":"live_version","livemode":true,"service_cycle":{"interval":"month","interval_count":797691627},"tax_behavior":"exclusive"}',
      },
    ]);
    const rateCard = await stripe.v2.billing.rateCards.retrieve('id_123');
    expect(rateCard).not.to.be.null;
  });

  it('test_v2_billing_rate_card_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/rate_cards/id_123',
        response:
          '{"object":"v2.billing.rate_card","active":true,"created":"1970-01-12T21:42:34.472Z","currency":"usd","display_name":"display_name","id":"obj_123","live_version":"live_version","livemode":true,"service_cycle":{"interval":"month","interval_count":797691627},"tax_behavior":"exclusive"}',
      },
    ]);
    const rateCard = await stripe.v2.billing.rateCards.update('id_123');
    expect(rateCard).not.to.be.null;
  });

  it('test_v2_billing_rate_card_post_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/rate_cards/id_123/modify_rates',
        response:
          '{"object":"v2.billing.rate_card_version","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"rate_card_id":"rate_card_id"}',
      },
    ]);
    const rateCardVersion = await stripe.v2.billing.rateCards.modifyRates(
      'id_123',
      {
        rates_to_create: [
          {
            metadata: {
              key: 'metadata',
            },
            metered_item: 'metered_item',
            metered_item_data: {
              display_name: 'display_name',
              lookup_key: 'lookup_key',
              meter: 'meter',
              meter_segment_conditions: [
                {
                  dimension: 'dimension',
                  value: 'value',
                },
              ],
              unit_label: 'unit_label',
            },
            tiering_mode: 'graduated',
            tiers: [
              {
                flat_amount: 'flat_amount',
                unit_amount: 'unit_amount',
                up_to_decimal: Decimal.from('1387931359.3333333'),
                up_to_inf: 'inf',
              },
            ],
            transform_quantity: {
              divide_by: 1592560163,
              round: 'down',
            },
            unit_amount: 'unit_amount',
          },
        ],
        rates_to_delete: [
          {
            id: 'obj_123',
          },
        ],
      }
    );
    expect(rateCardVersion).not.to.be.null;
  });

  it('test_v2_billing_rate_cards_custom_pricing_unit_overage_rate_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path:
          '/v2/billing/rate_cards/rate_card_id_123/custom_pricing_unit_overage_rates',
        response:
          '{"data":[{"object":"v2.billing.rate_card_custom_pricing_unit_overage_rate","created":"1970-01-12T21:42:34.472Z","custom_pricing_unit":"custom_pricing_unit","id":"obj_123","livemode":true,"one_time_item":{"object":"v2.billing.one_time_item","created":"1970-01-12T21:42:34.472Z","display_name":"display_name","id":"obj_123","livemode":true},"rate_card":"rate_card","rate_card_version":"rate_card_version","unit_amount":"unit_amount"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const rateCardCustomPricingUnitOverageRates = await stripe.v2.billing.rateCards.customPricingUnitOverageRates.list(
      'rate_card_id_123'
    );
    expect(rateCardCustomPricingUnitOverageRates).not.to.be.null;
  });

  it('test_v2_billing_rate_cards_custom_pricing_unit_overage_rate_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path:
          '/v2/billing/rate_cards/rate_card_id_123/custom_pricing_unit_overage_rates',
        response:
          '{"object":"v2.billing.rate_card_custom_pricing_unit_overage_rate","created":"1970-01-12T21:42:34.472Z","custom_pricing_unit":"custom_pricing_unit","id":"obj_123","livemode":true,"one_time_item":{"object":"v2.billing.one_time_item","created":"1970-01-12T21:42:34.472Z","display_name":"display_name","id":"obj_123","livemode":true},"rate_card":"rate_card","rate_card_version":"rate_card_version","unit_amount":"unit_amount"}',
      },
    ]);
    const rateCardCustomPricingUnitOverageRate = await stripe.v2.billing.rateCards.customPricingUnitOverageRates.create(
      'rate_card_id_123',
      {
        custom_pricing_unit: 'custom_pricing_unit',
        one_time_item: 'one_time_item',
        unit_amount: 'unit_amount',
      }
    );
    expect(rateCardCustomPricingUnitOverageRate).not.to.be.null;
  });

  it('test_v2_billing_rate_cards_custom_pricing_unit_overage_rate_delete', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'DELETE',
        path:
          '/v2/billing/rate_cards/rate_card_id_123/custom_pricing_unit_overage_rates/id_123',
        response: '{"id":"abc_123","object":"some.object.tag"}',
      },
    ]);
    const deleted = await stripe.v2.billing.rateCards.customPricingUnitOverageRates.del(
      'rate_card_id_123',
      'id_123'
    );
    expect(deleted).not.to.be.null;
  });

  it('test_v2_billing_rate_cards_custom_pricing_unit_overage_rate_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path:
          '/v2/billing/rate_cards/rate_card_id_123/custom_pricing_unit_overage_rates/id_123',
        response:
          '{"object":"v2.billing.rate_card_custom_pricing_unit_overage_rate","created":"1970-01-12T21:42:34.472Z","custom_pricing_unit":"custom_pricing_unit","id":"obj_123","livemode":true,"one_time_item":{"object":"v2.billing.one_time_item","created":"1970-01-12T21:42:34.472Z","display_name":"display_name","id":"obj_123","livemode":true},"rate_card":"rate_card","rate_card_version":"rate_card_version","unit_amount":"unit_amount"}',
      },
    ]);
    const rateCardCustomPricingUnitOverageRate = await stripe.v2.billing.rateCards.customPricingUnitOverageRates.retrieve(
      'rate_card_id_123',
      'id_123'
    );
    expect(rateCardCustomPricingUnitOverageRate).not.to.be.null;
  });

  it('test_v2_billing_rate_cards_rate_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/rate_cards/rate_card_id_123/rates',
        response:
          '{"data":[{"object":"v2.billing.rate_card_rate","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"metered_item":{"object":"v2.billing.metered_item","created":"1970-01-12T21:42:34.472Z","display_name":"display_name","id":"obj_123","invoice_presentation_dimensions":["invoice_presentation_dimensions"],"livemode":true,"meter":"meter","meter_segment_conditions":[{"dimension":"dimension","value":"value"}]},"rate_card":"rate_card","rate_card_version":"rate_card_version","tiers":[{}]}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const rateCardRates = await stripe.v2.billing.rateCards.rates.list(
      'rate_card_id_123'
    );
    expect(rateCardRates).not.to.be.null;
  });

  it('test_v2_billing_rate_cards_rate_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/rate_cards/rate_card_id_123/rates',
        response:
          '{"object":"v2.billing.rate_card_rate","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"metered_item":{"object":"v2.billing.metered_item","created":"1970-01-12T21:42:34.472Z","display_name":"display_name","id":"obj_123","invoice_presentation_dimensions":["invoice_presentation_dimensions"],"livemode":true,"meter":"meter","meter_segment_conditions":[{"dimension":"dimension","value":"value"}]},"rate_card":"rate_card","rate_card_version":"rate_card_version","tiers":[{}]}',
      },
    ]);
    const rateCardRate = await stripe.v2.billing.rateCards.rates.create(
      'rate_card_id_123',
      {
        metered_item: 'metered_item',
      }
    );
    expect(rateCardRate).not.to.be.null;
  });

  it('test_v2_billing_rate_cards_rate_delete', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'DELETE',
        path: '/v2/billing/rate_cards/rate_card_id_123/rates/id_123',
        response: '{"id":"abc_123","object":"some.object.tag"}',
      },
    ]);
    const deleted = await stripe.v2.billing.rateCards.rates.del(
      'rate_card_id_123',
      'id_123'
    );
    expect(deleted).not.to.be.null;
  });

  it('test_v2_billing_rate_cards_rate_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/rate_cards/rate_card_id_123/rates/id_123',
        response:
          '{"object":"v2.billing.rate_card_rate","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"metered_item":{"object":"v2.billing.metered_item","created":"1970-01-12T21:42:34.472Z","display_name":"display_name","id":"obj_123","invoice_presentation_dimensions":["invoice_presentation_dimensions"],"livemode":true,"meter":"meter","meter_segment_conditions":[{"dimension":"dimension","value":"value"}]},"rate_card":"rate_card","rate_card_version":"rate_card_version","tiers":[{}]}',
      },
    ]);
    const rateCardRate = await stripe.v2.billing.rateCards.rates.retrieve(
      'rate_card_id_123',
      'id_123'
    );
    expect(rateCardRate).not.to.be.null;
  });

  it('test_v2_billing_rate_cards_version_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/rate_cards/rate_card_id_123/versions',
        response:
          '{"data":[{"object":"v2.billing.rate_card_version","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"rate_card_id":"rate_card_id"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const rateCardVersions = await stripe.v2.billing.rateCards.versions.list(
      'rate_card_id_123'
    );
    expect(rateCardVersions).not.to.be.null;
  });

  it('test_v2_billing_rate_cards_version_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/rate_cards/rate_card_id_123/versions/id_123',
        response:
          '{"object":"v2.billing.rate_card_version","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"rate_card_id":"rate_card_id"}',
      },
    ]);
    const rateCardVersion = await stripe.v2.billing.rateCards.versions.retrieve(
      'rate_card_id_123',
      'id_123'
    );
    expect(rateCardVersion).not.to.be.null;
  });

  it('test_v2_billing_rate_card_subscription_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/rate_card_subscriptions',
        response:
          '{"data":[{"object":"v2.billing.rate_card_subscription","billing_group":"billing_group","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"rate_card":"rate_card","rate_card_version":"rate_card_version"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const rateCardSubscriptions = await stripe.v2.billing.rateCardSubscriptions.list();
    expect(rateCardSubscriptions).not.to.be.null;
  });

  it('test_v2_billing_rate_card_subscription_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/rate_card_subscriptions',
        response:
          '{"object":"v2.billing.rate_card_subscription","billing_group":"billing_group","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"rate_card":"rate_card","rate_card_version":"rate_card_version"}',
      },
    ]);
    const rateCardSubscription = await stripe.v2.billing.rateCardSubscriptions.create(
      {
        billing_group: 'billing_group',
        rate_card: 'rate_card',
      }
    );
    expect(rateCardSubscription).not.to.be.null;
  });

  it('test_v2_billing_rate_card_subscription_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/rate_card_subscriptions/id_123',
        response:
          '{"object":"v2.billing.rate_card_subscription","billing_group":"billing_group","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"rate_card":"rate_card","rate_card_version":"rate_card_version"}',
      },
    ]);
    const rateCardSubscription = await stripe.v2.billing.rateCardSubscriptions.retrieve(
      'id_123'
    );
    expect(rateCardSubscription).not.to.be.null;
  });

  it('test_v2_billing_rate_card_subscription_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/rate_card_subscriptions/id_123',
        response:
          '{"object":"v2.billing.rate_card_subscription","billing_group":"billing_group","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"rate_card":"rate_card","rate_card_version":"rate_card_version"}',
      },
    ]);
    const rateCardSubscription = await stripe.v2.billing.rateCardSubscriptions.update(
      'id_123'
    );
    expect(rateCardSubscription).not.to.be.null;
  });

  it('test_v2_billing_rate_card_subscription_post_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/rate_card_subscriptions/id_123/cancel',
        response:
          '{"object":"v2.billing.rate_card_subscription","billing_group":"billing_group","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"rate_card":"rate_card","rate_card_version":"rate_card_version"}',
      },
    ]);
    const rateCardSubscription = await stripe.v2.billing.rateCardSubscriptions.cancel(
      'id_123'
    );
    expect(rateCardSubscription).not.to.be.null;
  });

  it('test_v2_billing_service_action_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/service_actions',
        response:
          '{"object":"v2.billing.service_action","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"service_interval":"month","service_interval_count":1375336415,"type":"credit_grant"}',
      },
    ]);
    const serviceAction = await stripe.v2.billing.serviceActions.create({
      service_interval: 'month',
      service_interval_count: 1375336415,
      type: 'credit_grant',
    });
    expect(serviceAction).not.to.be.null;
  });

  it('test_v2_billing_service_action_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/billing/service_actions/id_123',
        response:
          '{"object":"v2.billing.service_action","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"service_interval":"month","service_interval_count":1375336415,"type":"credit_grant"}',
      },
    ]);
    const serviceAction = await stripe.v2.billing.serviceActions.retrieve(
      'id_123'
    );
    expect(serviceAction).not.to.be.null;
  });

  it('test_v2_billing_service_action_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/billing/service_actions/id_123',
        response:
          '{"object":"v2.billing.service_action","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"service_interval":"month","service_interval_count":1375336415,"type":"credit_grant"}',
      },
    ]);
    const serviceAction = await stripe.v2.billing.serviceActions.update(
      'id_123'
    );
    expect(serviceAction).not.to.be.null;
  });

  it('test_v2_commerce_product_catalog_import_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/commerce/product_catalog/imports',
        response:
          '{"data":[{"object":"v2.commerce.product_catalog_import","created":"1970-01-12T21:42:34.472Z","feed_type":"pricing","id":"obj_123","livemode":true,"metadata":{"key":"metadata"},"mode":"upsert","status":"awaiting_upload"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const productCatalogImports = await stripe.v2.commerce.productCatalog.imports.list();
    expect(productCatalogImports).not.to.be.null;
  });

  it('test_v2_commerce_product_catalog_import_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/commerce/product_catalog/imports',
        response:
          '{"object":"v2.commerce.product_catalog_import","created":"1970-01-12T21:42:34.472Z","feed_type":"pricing","id":"obj_123","livemode":true,"metadata":{"key":"metadata"},"mode":"upsert","status":"awaiting_upload"}',
      },
    ]);
    const productCatalogImport = await stripe.v2.commerce.productCatalog.imports.create(
      {
        feed_type: 'pricing',
        metadata: {
          key: 'metadata',
        },
        mode: 'upsert',
      }
    );
    expect(productCatalogImport).not.to.be.null;
  });

  it('test_v2_commerce_product_catalog_import_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/commerce/product_catalog/imports/id_123',
        response:
          '{"object":"v2.commerce.product_catalog_import","created":"1970-01-12T21:42:34.472Z","feed_type":"pricing","id":"obj_123","livemode":true,"metadata":{"key":"metadata"},"mode":"upsert","status":"awaiting_upload"}',
      },
    ]);
    const productCatalogImport = await stripe.v2.commerce.productCatalog.imports.retrieve(
      'id_123'
    );
    expect(productCatalogImport).not.to.be.null;
  });

  it('test_v2_core_account_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/accounts',
        response:
          '{"data":[{"object":"v2.core.account","applied_configurations":["money_manager"],"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const accounts = await stripe.v2.core.accounts.list();
    expect(accounts).not.to.be.null;
  });

  it('test_v2_core_account_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/accounts',
        response:
          '{"object":"v2.core.account","applied_configurations":["money_manager"],"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true}',
      },
    ]);
    const account = await stripe.v2.core.accounts.create();
    expect(account).not.to.be.null;
  });

  it('test_v2_core_account_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/accounts/id_123',
        response:
          '{"object":"v2.core.account","applied_configurations":["money_manager"],"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true}',
      },
    ]);
    const account = await stripe.v2.core.accounts.retrieve('id_123');
    expect(account).not.to.be.null;
  });

  it('test_v2_core_account_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/accounts/id_123',
        response:
          '{"object":"v2.core.account","applied_configurations":["money_manager"],"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true}',
      },
    ]);
    const account = await stripe.v2.core.accounts.update('id_123');
    expect(account).not.to.be.null;
  });

  it('test_v2_core_account_post_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/accounts/id_123/close',
        response:
          '{"object":"v2.core.account","applied_configurations":["money_manager"],"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true}',
      },
    ]);
    const account = await stripe.v2.core.accounts.close('id_123');
    expect(account).not.to.be.null;
  });

  it('test_v2_core_account_post_4', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/accounts/id_123/reject',
        response:
          '{"object":"v2.core.account","applied_configurations":["money_manager"],"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true}',
      },
    ]);
    const account = await stripe.v2.core.accounts.reject('id_123', {
      reason: 'fraud_no_intent_to_fulfill',
    });
    expect(account).not.to.be.null;
  });

  it('test_v2_core_account_post_5', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/accounts/id_123/unreject',
        response:
          '{"object":"v2.core.account","applied_configurations":["money_manager"],"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true}',
      },
    ]);
    const account = await stripe.v2.core.accounts.unreject('id_123');
    expect(account).not.to.be.null;
  });

  it('test_v2_core_account_post_6', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/accounts/id_123/update_tax_information_requirements',
        response:
          '{"object":"v2.core.account_tax_information_requirements_update_result","livemode":true,"success":true}',
      },
    ]);
    const accountTaxInformationRequirementsUpdateResult = await stripe.v2.core.accounts.updateTaxInformationRequirements(
      'id_123'
    );
    expect(accountTaxInformationRequirementsUpdateResult).not.to.be.null;
  });

  it('test_v2_core_accounts_merge_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/accounts/account_id_123/merges',
        response:
          '{"object":"v2.core.account_merge","account":"account","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"populate_null_target_fields_from_source":true,"source":{"customer":"customer","type":"customer"},"status":"reverted"}',
      },
    ]);
    const accountMerge = await stripe.v2.core.accounts.merges.create(
      'account_id_123',
      {
        source: {
          customer: 'customer',
          type: 'customer',
        },
      }
    );
    expect(accountMerge).not.to.be.null;
  });

  it('test_v2_core_accounts_merge_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/accounts/account_id_123/merges/id_123',
        response:
          '{"object":"v2.core.account_merge","account":"account","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"populate_null_target_fields_from_source":true,"source":{"customer":"customer","type":"customer"},"status":"reverted"}',
      },
    ]);
    const accountMerge = await stripe.v2.core.accounts.merges.retrieve(
      'account_id_123',
      'id_123'
    );
    expect(accountMerge).not.to.be.null;
  });

  it('test_v2_core_accounts_person_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/accounts/account_id_123/persons',
        response:
          '{"data":[{"object":"v2.core.account_person","account":"account","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"updated":"1970-01-03T17:07:10.277Z"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const accountPersons = await stripe.v2.core.accounts.persons.list(
      'account_id_123'
    );
    expect(accountPersons).not.to.be.null;
  });

  it('test_v2_core_accounts_person_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/accounts/account_id_123/persons',
        response:
          '{"object":"v2.core.account_person","account":"account","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"updated":"1970-01-03T17:07:10.277Z"}',
      },
    ]);
    const accountPerson = await stripe.v2.core.accounts.persons.create(
      'account_id_123'
    );
    expect(accountPerson).not.to.be.null;
  });

  it('test_v2_core_accounts_person_delete', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'DELETE',
        path: '/v2/core/accounts/account_id_123/persons/id_123',
        response: '{"id":"abc_123","object":"some.object.tag"}',
      },
    ]);
    const deleted = await stripe.v2.core.accounts.persons.del(
      'account_id_123',
      'id_123'
    );
    expect(deleted).not.to.be.null;
  });

  it('test_v2_core_accounts_person_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/accounts/account_id_123/persons/id_123',
        response:
          '{"object":"v2.core.account_person","account":"account","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"updated":"1970-01-03T17:07:10.277Z"}',
      },
    ]);
    const accountPerson = await stripe.v2.core.accounts.persons.retrieve(
      'account_id_123',
      'id_123'
    );
    expect(accountPerson).not.to.be.null;
  });

  it('test_v2_core_accounts_person_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/accounts/account_id_123/persons/id_123',
        response:
          '{"object":"v2.core.account_person","account":"account","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"updated":"1970-01-03T17:07:10.277Z"}',
      },
    ]);
    const accountPerson = await stripe.v2.core.accounts.persons.update(
      'account_id_123',
      'id_123'
    );
    expect(accountPerson).not.to.be.null;
  });

  it('test_v2_core_accounts_person_token_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/accounts/account_id_123/person_tokens',
        response:
          '{"object":"v2.core.account_person_token","created":"1970-01-12T21:42:34.472Z","expires_at":"1970-01-10T15:36:51.170Z","id":"obj_123","livemode":true,"used":true}',
      },
    ]);
    const accountPersonToken = await stripe.v2.core.accounts.personTokens.create(
      'account_id_123'
    );
    expect(accountPersonToken).not.to.be.null;
  });

  it('test_v2_core_accounts_person_token_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/accounts/account_id_123/person_tokens/id_123',
        response:
          '{"object":"v2.core.account_person_token","created":"1970-01-12T21:42:34.472Z","expires_at":"1970-01-10T15:36:51.170Z","id":"obj_123","livemode":true,"used":true}',
      },
    ]);
    const accountPersonToken = await stripe.v2.core.accounts.personTokens.retrieve(
      'account_id_123',
      'id_123'
    );
    expect(accountPersonToken).not.to.be.null;
  });

  it('test_v2_core_account_evaluation_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/account_evaluations',
        response:
          '{"object":"v2.core.account_evaluation","created":"1970-01-12T21:42:34.472Z","evaluations_triggered":["user_multi_accounting"],"id":"obj_123","livemode":true}',
      },
    ]);
    const accountEvaluation = await stripe.v2.core.accountEvaluations.create({
      signals: ['user_affinity'],
    });
    expect(accountEvaluation).not.to.be.null;
  });

  it('test_v2_core_account_link_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/account_links',
        response:
          '{"object":"v2.core.account_link","account":"account","created":"1970-01-12T21:42:34.472Z","expires_at":"1970-01-10T15:36:51.170Z","livemode":true,"url":"url","use_case":{"type":"account_dashboard"}}',
      },
    ]);
    const accountLink = await stripe.v2.core.accountLinks.create({
      account: 'account',
      use_case: {
        account_dashboard: {
          refresh_url: 'refresh_url',
        },
        account_onboarding: {
          collection_options: {
            fields: 'eventually_due',
            future_requirements: 'include',
          },
          refresh_url: 'refresh_url',
          return_url: 'return_url',
        },
        account_update: {
          collection_options: {
            fields: 'eventually_due',
            future_requirements: 'include',
          },
          refresh_url: 'refresh_url',
          return_url: 'return_url',
        },
        recipient_onboarding: {
          collection_options: {
            fields: 'eventually_due',
            future_requirements: 'include',
          },
          refresh_url: 'refresh_url',
          return_url: 'return_url',
        },
        recipient_update: {
          collection_options: {
            fields: 'eventually_due',
            future_requirements: 'include',
          },
          refresh_url: 'refresh_url',
          return_url: 'return_url',
        },
        type: 'account_dashboard',
      },
    });
    expect(accountLink).not.to.be.null;
  });

  it('test_v2_core_account_session_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/account_sessions',
        response:
          '{"object":"v2.core.account_session","account":"account","client_secret":"client_secret","components":{"account_management":{"enabled":true,"scopes":{"disable_stripe_user_authentication":"enabled","manage_payout_methods":"enabled"}},"account_onboarding":{"enabled":true,"scopes":{"disable_stripe_user_authentication":"enabled","manage_payout_methods":"enabled"}},"agentic_commerce_settings":{"enabled":true,"scopes":{}},"app_install":{"enabled":true,"scopes":{"allowed_stripe_app_ids":["allowed_stripe_app_ids"]}},"app_viewport":{"enabled":true,"scopes":{"allowed_stripe_app_ids":["allowed_stripe_app_ids"]}},"balance_report":{"enabled":true,"scopes":{}},"balances":{"enabled":true,"scopes":{"create_payout_schedule":"enabled","create_standard_payouts":"disabled","disable_stripe_user_authentication":"enabled","manage_payout_methods":"enabled"}},"bills":{"enabled":true,"scopes":{"create_outbound_payments":"enabled","disable_stripe_user_authentication":"enabled","manage_bills":"disabled"}},"business_profile_management":{"enabled":true,"scopes":{}},"capital_financing":{"enabled":true,"scopes":{}},"capital_financing_application":{"enabled":true,"scopes":{}},"capital_financing_promotion":{"enabled":true,"scopes":{}},"check_scanning":{"enabled":true,"scopes":{"create_us_paper_check_on_application":"disabled"}},"disputes_list":{"enabled":true,"scopes":{"capture_payments":"disabled","manage_destination_on_behalf_of_charges":"enabled","manage_payment_disputes":"disabled","manage_refund_payments":"disabled","manage_smart_disputes":"enabled"}},"documents":{"enabled":true,"scopes":{}},"export_tax_transactions":{"enabled":true,"scopes":{}},"financial_account_rewards":{"enabled":true,"scopes":{}},"financial_accounts":{"enabled":true,"scopes":{"create_outbound_payments":"enabled","create_payout_schedule":"enabled","disable_stripe_user_authentication":"enabled","manage_bills":"disabled","manage_issuing_cards":"disabled","manage_payout_methods":"enabled"}},"financial_accounts_transactions":{"enabled":true,"scopes":{"capture_payments":"disabled","manage_destination_on_behalf_of_charges":"enabled","manage_issuing_cards":"disabled","manage_issuing_disputes":"disabled","manage_payment_disputes":"disabled","manage_refund_payments":"disabled"}},"instant_payouts_promotion":{"enabled":true,"scopes":{"disable_stripe_user_authentication":"enabled","manage_payout_methods":"enabled"}},"invoice_history":{"enabled":true,"scopes":{}},"issuing_card":{"enabled":true,"scopes":{"manage_issuing_cardholders":"disabled","manage_issuing_cards":"disabled","manage_issuing_disputes":"disabled","manage_issuing_spending_controls":"disabled"}},"issuing_cards_list":{"enabled":true,"scopes":{"disable_stripe_user_authentication":"enabled","manage_issuing_cardholders":"disabled","manage_issuing_cards":"disabled","manage_issuing_disputes":"disabled","manage_issuing_spending_controls":"disabled"}},"network_cost_passthrough_report":{"enabled":true,"scopes":{}},"notification_banner":{"enabled":true,"scopes":{"disable_stripe_user_authentication":"enabled","manage_payout_methods":"enabled"}},"payment_details":{"enabled":true,"scopes":{"capture_payments":"disabled","manage_destination_on_behalf_of_charges":"enabled","manage_payment_disputes":"disabled","manage_refund_payments":"disabled","manage_smart_disputes":"enabled"}},"payment_disputes":{"enabled":true,"scopes":{"manage_destination_on_behalf_of_charges":"enabled","manage_payment_disputes":"disabled","manage_refund_payments":"disabled","manage_smart_disputes":"enabled"}},"payment_method_settings":{"enabled":true,"scopes":{"disable_stripe_user_authentication":"enabled"}},"payments":{"enabled":true,"scopes":{"capture_payments":"disabled","manage_destination_on_behalf_of_charges":"enabled","manage_payment_disputes":"disabled","manage_refund_payments":"disabled","manage_smart_disputes":"enabled"}},"payout_details":{"enabled":true,"scopes":{}},"payout_reconciliation_report":{"enabled":true,"scopes":{}},"payouts":{"enabled":true,"scopes":{"create_payout_schedule":"enabled","create_standard_payouts":"disabled","disable_stripe_user_authentication":"enabled","manage_payout_methods":"enabled"}},"payouts_list":{"enabled":true,"scopes":{}},"product_tax_code_selector":{"enabled":true,"scopes":{}},"reporting_chart":{"enabled":true,"scopes":{}},"tax_registrations":{"enabled":true,"scopes":{}},"tax_settings":{"enabled":true,"scopes":{}},"tax_threshold_monitoring":{"enabled":true,"scopes":{}},"terminal_hardware_orders":{"enabled":true,"scopes":{}},"terminal_hardware_shop":{"enabled":true,"scopes":{}}},"created":"1970-01-12T21:42:34.472Z","expires_at":"1970-01-10T15:36:51.170Z","id":"obj_123","livemode":true}',
      },
    ]);
    const accountSession = await stripe.v2.core.accountSessions.create({
      account: 'account',
      components: {
        account_management: {
          enabled: true,
        },
        account_onboarding: {
          enabled: true,
        },
        agentic_commerce_settings: {
          enabled: true,
        },
        app_install: {
          enabled: true,
        },
        app_viewport: {
          enabled: true,
        },
        balance_report: {
          enabled: true,
        },
        balances: {
          enabled: true,
        },
        bills: {
          enabled: true,
        },
        business_profile_management: {
          enabled: true,
        },
        capital_financing: {
          enabled: true,
        },
        capital_financing_application: {
          enabled: true,
        },
        capital_financing_promotion: {
          enabled: true,
        },
        check_scanning: {
          enabled: true,
        },
        disputes_list: {
          enabled: true,
        },
        documents: {
          enabled: true,
        },
        export_tax_transactions: {
          enabled: true,
        },
        financial_account_rewards: {
          enabled: true,
        },
        financial_accounts: {
          enabled: true,
        },
        financial_accounts_transactions: {
          enabled: true,
        },
        instant_payouts_promotion: {
          enabled: true,
        },
        invoice_history: {
          enabled: true,
        },
        issuing_card: {
          enabled: true,
        },
        issuing_cards_list: {
          enabled: true,
        },
        network_cost_passthrough_report: {
          enabled: true,
        },
        notification_banner: {
          enabled: true,
        },
        payment_details: {
          enabled: true,
        },
        payment_disputes: {
          enabled: true,
        },
        payment_method_settings: {
          enabled: true,
        },
        payments: {
          enabled: true,
        },
        payout_details: {
          enabled: true,
        },
        payout_reconciliation_report: {
          enabled: true,
        },
        payouts: {
          enabled: true,
        },
        payouts_list: {
          enabled: true,
        },
        product_tax_code_selector: {
          enabled: true,
        },
        reporting_chart: {
          enabled: true,
        },
        tax_registrations: {
          enabled: true,
        },
        tax_settings: {
          enabled: true,
        },
        tax_threshold_monitoring: {
          enabled: true,
        },
        terminal_hardware_orders: {
          enabled: true,
        },
        terminal_hardware_shop: {
          enabled: true,
        },
      },
    });
    expect(accountSession).not.to.be.null;
  });

  it('test_v2_core_account_token_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/account_tokens',
        response:
          '{"object":"v2.core.account_token","created":"1970-01-12T21:42:34.472Z","expires_at":"1970-01-10T15:36:51.170Z","id":"obj_123","livemode":true,"used":true}',
      },
    ]);
    const accountToken = await stripe.v2.core.accountTokens.create();
    expect(accountToken).not.to.be.null;
  });

  it('test_v2_core_account_token_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/account_tokens/id_123',
        response:
          '{"object":"v2.core.account_token","created":"1970-01-12T21:42:34.472Z","expires_at":"1970-01-10T15:36:51.170Z","id":"obj_123","livemode":true,"used":true}',
      },
    ]);
    const accountToken = await stripe.v2.core.accountTokens.retrieve('id_123');
    expect(accountToken).not.to.be.null;
  });

  it('test_v2_core_approval_request_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/approval_requests',
        response:
          '{"data":[{"object":"v2.core.approval_request","action":"refund.create","created":"1970-01-12T21:42:34.472Z","expires_at":"1970-01-10T15:36:51.170Z","id":"obj_123","livemode":true,"requested_by":{"type":"api_key"},"status":"failed"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const approvalRequests = await stripe.v2.core.approvalRequests.list();
    expect(approvalRequests).not.to.be.null;
  });

  it('test_v2_core_approval_request_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/approval_requests/id_123',
        response:
          '{"object":"v2.core.approval_request","action":"refund.create","created":"1970-01-12T21:42:34.472Z","expires_at":"1970-01-10T15:36:51.170Z","id":"obj_123","livemode":true,"requested_by":{"type":"api_key"},"status":"failed"}',
      },
    ]);
    const approvalRequest = await stripe.v2.core.approvalRequests.retrieve(
      'id_123'
    );
    expect(approvalRequest).not.to.be.null;
  });

  it('test_v2_core_approval_request_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/approval_requests/id_123',
        response:
          '{"object":"v2.core.approval_request","action":"refund.create","created":"1970-01-12T21:42:34.472Z","expires_at":"1970-01-10T15:36:51.170Z","id":"obj_123","livemode":true,"requested_by":{"type":"api_key"},"status":"failed"}',
      },
    ]);
    const approvalRequest = await stripe.v2.core.approvalRequests.update(
      'id_123'
    );
    expect(approvalRequest).not.to.be.null;
  });

  it('test_v2_core_approval_request_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/approval_requests/id_123/cancel',
        response:
          '{"object":"v2.core.approval_request","action":"refund.create","created":"1970-01-12T21:42:34.472Z","expires_at":"1970-01-10T15:36:51.170Z","id":"obj_123","livemode":true,"requested_by":{"type":"api_key"},"status":"failed"}',
      },
    ]);
    const approvalRequest = await stripe.v2.core.approvalRequests.cancel(
      'id_123'
    );
    expect(approvalRequest).not.to.be.null;
  });

  it('test_v2_core_batch_job_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/batch_jobs',
        response:
          '{"object":"v2.core.batch_job","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"metadata":{"key":"metadata"},"skip_validation":true,"status":"batch_failed"}',
      },
    ]);
    const batchJob = await stripe.v2.core.batchJobs.create({
      endpoint: {
        http_method: 'delete',
        path: '/v1/products',
      },
      skip_validation: true,
    });
    expect(batchJob).not.to.be.null;
  });

  it('test_v2_core_batch_job_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/batch_jobs/id_123',
        response:
          '{"object":"v2.core.batch_job","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"metadata":{"key":"metadata"},"skip_validation":true,"status":"batch_failed"}',
      },
    ]);
    const batchJob = await stripe.v2.core.batchJobs.retrieve('id_123');
    expect(batchJob).not.to.be.null;
  });

  it('test_v2_core_batch_job_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/batch_jobs/id_123/cancel',
        response:
          '{"object":"v2.core.batch_job","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"metadata":{"key":"metadata"},"skip_validation":true,"status":"batch_failed"}',
      },
    ]);
    const batchJob = await stripe.v2.core.batchJobs.cancel('id_123');
    expect(batchJob).not.to.be.null;
  });

  it('test_v2_core_claimable_sandbox_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/claimable_sandboxes',
        response:
          '{"object":"v2.core.claimable_sandbox","channel":"testing","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"prefill":{"country":"country","email":"email","name":"name"},"sandbox_details":{"account":"account"},"status":"live"}',
      },
    ]);
    const claimableSandbox = await stripe.v2.core.claimableSandboxes.create({
      enable_mcp_access: true,
      onboarding_link_details: {
        refresh_url: 'refresh_url',
        return_url: 'return_url',
      },
      prefill: {
        country: 'country',
        email: 'email',
        name: 'name',
      },
    });
    expect(claimableSandbox).not.to.be.null;
  });

  it('test_v2_core_claimable_sandbox_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/claimable_sandboxes/id_123',
        response:
          '{"object":"v2.core.claimable_sandbox","channel":"testing","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"prefill":{"country":"country","email":"email","name":"name"},"sandbox_details":{"account":"account"},"status":"live"}',
      },
    ]);
    const claimableSandbox = await stripe.v2.core.claimableSandboxes.retrieve(
      'id_123'
    );
    expect(claimableSandbox).not.to.be.null;
  });

  it('test_v2_core_claimable_sandbox_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/claimable_sandboxes/id_123/renew_onboarding_link',
        response:
          '{"object":"v2.core.claimable_sandbox","channel":"testing","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"prefill":{"country":"country","email":"email","name":"name"},"sandbox_details":{"account":"account"},"status":"live"}',
      },
    ]);
    const claimableSandbox = await stripe.v2.core.claimableSandboxes.renewOnboardingLink(
      'id_123'
    );
    expect(claimableSandbox).not.to.be.null;
  });

  it('test_v2_core_connection_session_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/connection_sessions',
        response:
          '{"object":"v2.core.connection_session","account":"account","client_secret":"client_secret","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true}',
      },
    ]);
    const connectionSession = await stripe.v2.core.connectionSessions.create({
      account: 'account',
    });
    expect(connectionSession).not.to.be.null;
  });

  it('test_v2_core_connection_session_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/connection_sessions/id_123',
        response:
          '{"object":"v2.core.connection_session","account":"account","client_secret":"client_secret","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true}',
      },
    ]);
    const connectionSession = await stripe.v2.core.connectionSessions.retrieve(
      'id_123'
    );
    expect(connectionSession).not.to.be.null;
  });

  it('test_v2_core_event_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/events',
        response:
          '{"data":[{"object":"v2.core.event","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"type":"type"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const events = await stripe.v2.core.events.list();
    expect(events).not.to.be.null;
  });

  it('test_v2_core_event_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/events/id_123',
        response:
          '{"object":"v2.core.event","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"type":"type"}',
      },
    ]);
    const event = await stripe.v2.core.events.retrieve('id_123');
    expect(event).not.to.be.null;
  });

  it('test_v2_core_event_destination_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/event_destinations',
        response:
          '{"data":[{"object":"v2.core.event_destination","created":"1970-01-12T21:42:34.472Z","description":"description","enabled_events":["enabled_events"],"event_filters":{"key":{"language":"typescript","typescript":{"source":"source"}}},"event_payload":"thin","id":"obj_123","livemode":true,"name":"name","status":"disabled","type":"amazon_eventbridge","updated":"1970-01-03T17:07:10.277Z"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const eventDestinations = await stripe.v2.core.eventDestinations.list();
    expect(eventDestinations).not.to.be.null;
  });

  it('test_v2_core_event_destination_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/event_destinations',
        response:
          '{"object":"v2.core.event_destination","created":"1970-01-12T21:42:34.472Z","description":"description","enabled_events":["enabled_events"],"event_filters":{"key":{"language":"typescript","typescript":{"source":"source"}}},"event_payload":"thin","id":"obj_123","livemode":true,"name":"name","status":"disabled","type":"amazon_eventbridge","updated":"1970-01-03T17:07:10.277Z"}',
      },
    ]);
    const eventDestination = await stripe.v2.core.eventDestinations.create({
      enabled_events: ['enabled_events'],
      event_payload: 'thin',
      name: 'name',
      type: 'amazon_eventbridge',
    });
    expect(eventDestination).not.to.be.null;
  });

  it('test_v2_core_event_destination_delete', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'DELETE',
        path: '/v2/core/event_destinations/id_123',
        response: '{"id":"abc_123","object":"some.object.tag"}',
      },
    ]);
    const deleted = await stripe.v2.core.eventDestinations.del('id_123');
    expect(deleted).not.to.be.null;
  });

  it('test_v2_core_event_destination_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/event_destinations/id_123',
        response:
          '{"object":"v2.core.event_destination","created":"1970-01-12T21:42:34.472Z","description":"description","enabled_events":["enabled_events"],"event_filters":{"key":{"language":"typescript","typescript":{"source":"source"}}},"event_payload":"thin","id":"obj_123","livemode":true,"name":"name","status":"disabled","type":"amazon_eventbridge","updated":"1970-01-03T17:07:10.277Z"}',
      },
    ]);
    const eventDestination = await stripe.v2.core.eventDestinations.retrieve(
      'id_123'
    );
    expect(eventDestination).not.to.be.null;
  });

  it('test_v2_core_event_destination_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/event_destinations/id_123',
        response:
          '{"object":"v2.core.event_destination","created":"1970-01-12T21:42:34.472Z","description":"description","enabled_events":["enabled_events"],"event_filters":{"key":{"language":"typescript","typescript":{"source":"source"}}},"event_payload":"thin","id":"obj_123","livemode":true,"name":"name","status":"disabled","type":"amazon_eventbridge","updated":"1970-01-03T17:07:10.277Z"}',
      },
    ]);
    const eventDestination = await stripe.v2.core.eventDestinations.update(
      'id_123'
    );
    expect(eventDestination).not.to.be.null;
  });

  it('test_v2_core_event_destination_post_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/event_destinations/id_123/disable',
        response:
          '{"object":"v2.core.event_destination","created":"1970-01-12T21:42:34.472Z","description":"description","enabled_events":["enabled_events"],"event_filters":{"key":{"language":"typescript","typescript":{"source":"source"}}},"event_payload":"thin","id":"obj_123","livemode":true,"name":"name","status":"disabled","type":"amazon_eventbridge","updated":"1970-01-03T17:07:10.277Z"}',
      },
    ]);
    const eventDestination = await stripe.v2.core.eventDestinations.disable(
      'id_123'
    );
    expect(eventDestination).not.to.be.null;
  });

  it('test_v2_core_event_destination_post_4', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/event_destinations/id_123/enable',
        response:
          '{"object":"v2.core.event_destination","created":"1970-01-12T21:42:34.472Z","description":"description","enabled_events":["enabled_events"],"event_filters":{"key":{"language":"typescript","typescript":{"source":"source"}}},"event_payload":"thin","id":"obj_123","livemode":true,"name":"name","status":"disabled","type":"amazon_eventbridge","updated":"1970-01-03T17:07:10.277Z"}',
      },
    ]);
    const eventDestination = await stripe.v2.core.eventDestinations.enable(
      'id_123'
    );
    expect(eventDestination).not.to.be.null;
  });

  it('test_v2_core_event_destination_post_5', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/event_destinations/id_123/ping',
        response:
          '{"object":"v2.core.event","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"type":"type"}',
      },
    ]);
    const event = await stripe.v2.core.eventDestinations.ping('id_123');
    expect(event).not.to.be.null;
  });

  it('test_v2_core_fee_batch_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/fee_batches',
        response:
          '{"data":[{"object":"v2.core.fee_batch","amount":{"currency":"usd","value":"value"},"collected_by":{"type":"shared_payment_token_issuer"},"collection_records":[{"amount":{"currency":"usd","value":"value"},"type":"balance_transaction"}],"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"billed","status_transitions":{}}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const feeBatches = await stripe.v2.core.feeBatches.list();
    expect(feeBatches).not.to.be.null;
  });

  it('test_v2_core_fee_batch_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/fee_batches/id_123',
        response:
          '{"object":"v2.core.fee_batch","amount":{"currency":"usd","value":"value"},"collected_by":{"type":"shared_payment_token_issuer"},"collection_records":[{"amount":{"currency":"usd","value":"value"},"type":"balance_transaction"}],"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"billed","status_transitions":{}}',
      },
    ]);
    const feeBatch = await stripe.v2.core.feeBatches.retrieve('id_123');
    expect(feeBatch).not.to.be.null;
  });

  it('test_v2_core_fee_entry_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/fee_entries',
        response:
          '{"data":[{"object":"v2.core.fee_entry","amount":{"currency":"usd","value":"value"},"charged_by":{"type":"shared_payment_token_issuer"},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","incurred_by":{"id":"obj_123","type":"type"},"livemode":true,"reason":"reprice","status":"assessed","type":"referral_fee"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const feeEntries = await stripe.v2.core.feeEntries.list();
    expect(feeEntries).not.to.be.null;
  });

  it('test_v2_core_fee_entry_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/fee_entries/id_123',
        response:
          '{"object":"v2.core.fee_entry","amount":{"currency":"usd","value":"value"},"charged_by":{"type":"shared_payment_token_issuer"},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","incurred_by":{"id":"obj_123","type":"type"},"livemode":true,"reason":"reprice","status":"assessed","type":"referral_fee"}',
      },
    ]);
    const feeEntry = await stripe.v2.core.feeEntries.retrieve('id_123');
    expect(feeEntry).not.to.be.null;
  });

  it('test_v2_core_health_alert_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/health/alerts',
        response:
          '{"data":[{"object":"v2.core.health.alert","created":"1970-01-12T21:42:34.472Z","documentation_links":[{"label":"label","url":"url"}],"grouping_key":"grouping_key","grouping_type":"incident","id":"obj_123","livemode":true,"severity":"non_critical","started_at":"1970-01-19T03:34:50.959Z","status":"open","summary":"summary","type":"meter_event_summaries_delayed"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const alerts = await stripe.v2.core.health.alerts.list();
    expect(alerts).not.to.be.null;
  });

  it('test_v2_core_health_alert_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/health/alerts/id_123',
        response:
          '{"object":"v2.core.health.alert","created":"1970-01-12T21:42:34.472Z","documentation_links":[{"label":"label","url":"url"}],"grouping_key":"grouping_key","grouping_type":"incident","id":"obj_123","livemode":true,"severity":"non_critical","started_at":"1970-01-19T03:34:50.959Z","status":"open","summary":"summary","type":"meter_event_summaries_delayed"}',
      },
    ]);
    const alert = await stripe.v2.core.health.alerts.retrieve('id_123');
    expect(alert).not.to.be.null;
  });

  it('test_v2_core_health_alerts_history_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/health/alerts/id_123/history',
        response:
          '{"data":[{"object":"v2.core.health.alert_history_entry","at":"1970-01-01T00:00:03.123Z","id":"obj_123","livemode":true,"transition":"impact_updated","type":"meter_event_summaries_delayed"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const alertHistoryEntries = await stripe.v2.core.health.alerts.history.list(
      'id_123'
    );
    expect(alertHistoryEntries).not.to.be.null;
  });

  it('test_v2_core_vault_gb_bank_account_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/vault/gb_bank_accounts',
        response:
          '{"data":[{"object":"v2.core.vault.gb_bank_account","archived":true,"bank_account_type":"savings","bank_name":"bank_name","confirmation_of_payee":{"result":{"created":"1970-01-12T21:42:34.472Z","match_result":"unavailable","matched":{},"message":"message","provided":{"business_type":"personal","name":"name"}},"status":"awaiting_acknowledgement"},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","last4":"last4","livemode":true,"restricted":true,"supported_currencies":["supported_currencies"]}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const gbBankAccounts = await stripe.v2.core.vault.gbBankAccounts.list();
    expect(gbBankAccounts).not.to.be.null;
  });

  it('test_v2_core_vault_gb_bank_account_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/vault/gb_bank_accounts',
        response:
          '{"object":"v2.core.vault.gb_bank_account","archived":true,"bank_account_type":"savings","bank_name":"bank_name","confirmation_of_payee":{"result":{"created":"1970-01-12T21:42:34.472Z","match_result":"unavailable","matched":{},"message":"message","provided":{"business_type":"personal","name":"name"}},"status":"awaiting_acknowledgement"},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","last4":"last4","livemode":true,"restricted":true,"supported_currencies":["supported_currencies"]}',
      },
    ]);
    const gbBankAccount = await stripe.v2.core.vault.gbBankAccounts.create({
      currency: 'usd',
    });
    expect(gbBankAccount).not.to.be.null;
  });

  it('test_v2_core_vault_gb_bank_account_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/vault/gb_bank_accounts/id_123',
        response:
          '{"object":"v2.core.vault.gb_bank_account","archived":true,"bank_account_type":"savings","bank_name":"bank_name","confirmation_of_payee":{"result":{"created":"1970-01-12T21:42:34.472Z","match_result":"unavailable","matched":{},"message":"message","provided":{"business_type":"personal","name":"name"}},"status":"awaiting_acknowledgement"},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","last4":"last4","livemode":true,"restricted":true,"supported_currencies":["supported_currencies"]}',
      },
    ]);
    const gbBankAccount = await stripe.v2.core.vault.gbBankAccounts.retrieve(
      'id_123'
    );
    expect(gbBankAccount).not.to.be.null;
  });

  it('test_v2_core_vault_gb_bank_account_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/vault/gb_bank_accounts/id_123/archive',
        response:
          '{"object":"v2.core.vault.gb_bank_account","archived":true,"bank_account_type":"savings","bank_name":"bank_name","confirmation_of_payee":{"result":{"created":"1970-01-12T21:42:34.472Z","match_result":"unavailable","matched":{},"message":"message","provided":{"business_type":"personal","name":"name"}},"status":"awaiting_acknowledgement"},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","last4":"last4","livemode":true,"restricted":true,"supported_currencies":["supported_currencies"]}',
      },
    ]);
    const gbBankAccount = await stripe.v2.core.vault.gbBankAccounts.archive(
      'id_123'
    );
    expect(gbBankAccount).not.to.be.null;
  });

  it('test_v2_core_vault_gb_bank_account_post_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/vault/gb_bank_accounts/id_123/unarchive',
        response:
          '{"object":"v2.core.vault.gb_bank_account","archived":true,"bank_account_type":"savings","bank_name":"bank_name","confirmation_of_payee":{"result":{"created":"1970-01-12T21:42:34.472Z","match_result":"unavailable","matched":{},"message":"message","provided":{"business_type":"personal","name":"name"}},"status":"awaiting_acknowledgement"},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","last4":"last4","livemode":true,"restricted":true,"supported_currencies":["supported_currencies"]}',
      },
    ]);
    const gbBankAccount = await stripe.v2.core.vault.gbBankAccounts.unarchive(
      'id_123'
    );
    expect(gbBankAccount).not.to.be.null;
  });

  it('test_v2_core_vault_network_token_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/vault/network_tokens',
        response:
          '{"object":"v2.core.vault.network_token","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"origin":"card_on_file","status":"active"}',
      },
    ]);
    const networkToken = await stripe.v2.core.vault.networkTokens.create({
      type: 'card',
    });
    expect(networkToken).not.to.be.null;
  });

  it('test_v2_core_vault_network_token_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/vault/network_tokens/create_from_credential',
        response:
          '{"object":"v2.core.vault.network_token","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"origin":"card_on_file","status":"active"}',
      },
    ]);
    const networkToken = await stripe.v2.core.vault.networkTokens.createFromCredential(
      {
        type: 'card',
      }
    );
    expect(networkToken).not.to.be.null;
  });

  it('test_v2_core_vault_network_token_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/vault/network_tokens/id_123',
        response:
          '{"object":"v2.core.vault.network_token","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"origin":"card_on_file","status":"active"}',
      },
    ]);
    const networkToken = await stripe.v2.core.vault.networkTokens.retrieve(
      'id_123'
    );
    expect(networkToken).not.to.be.null;
  });

  it('test_v2_core_vault_network_token_post_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/vault/network_tokens/id_123/generate_cryptogram',
        response:
          '{"object":"v2.core.vault.network_token","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"origin":"card_on_file","status":"active"}',
      },
    ]);
    const networkToken = await stripe.v2.core.vault.networkTokens.generateCryptogram(
      'id_123'
    );
    expect(networkToken).not.to.be.null;
  });

  it('test_v2_core_vault_outbound_route_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/vault/outbound_routes',
        response:
          '{"data":[{"object":"v2.core.vault.outbound_route","content_type":"FORM_URLENCODED","created":"1970-01-12T21:42:34.472Z","host":"host","id":"obj_123","livemode":true,"name":"name","operation":{"type":"POST"},"proxy_url":"proxy_url"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const outboundRoutes = await stripe.v2.core.vault.outboundRoutes.list();
    expect(outboundRoutes).not.to.be.null;
  });

  it('test_v2_core_vault_outbound_route_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/vault/outbound_routes',
        response:
          '{"object":"v2.core.vault.outbound_route","content_type":"FORM_URLENCODED","created":"1970-01-12T21:42:34.472Z","host":"host","id":"obj_123","livemode":true,"name":"name","operation":{"type":"POST"},"proxy_url":"proxy_url"}',
      },
    ]);
    const outboundRoute = await stripe.v2.core.vault.outboundRoutes.create({
      content_type: 'FORM_URLENCODED',
      host: 'host',
      name: 'name',
      operation: {
        type: 'POST',
      },
    });
    expect(outboundRoute).not.to.be.null;
  });

  it('test_v2_core_vault_outbound_route_delete', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'DELETE',
        path: '/v2/core/vault/outbound_routes/id_123',
        response: '{"id":"abc_123","object":"some.object.tag"}',
      },
    ]);
    const deleted = await stripe.v2.core.vault.outboundRoutes.del('id_123');
    expect(deleted).not.to.be.null;
  });

  it('test_v2_core_vault_outbound_route_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/vault/outbound_routes/id_123',
        response:
          '{"object":"v2.core.vault.outbound_route","content_type":"FORM_URLENCODED","created":"1970-01-12T21:42:34.472Z","host":"host","id":"obj_123","livemode":true,"name":"name","operation":{"type":"POST"},"proxy_url":"proxy_url"}',
      },
    ]);
    const outboundRoute = await stripe.v2.core.vault.outboundRoutes.retrieve(
      'id_123'
    );
    expect(outboundRoute).not.to.be.null;
  });

  it('test_v2_core_vault_outbound_route_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/vault/outbound_routes/id_123',
        response:
          '{"object":"v2.core.vault.outbound_route","content_type":"FORM_URLENCODED","created":"1970-01-12T21:42:34.472Z","host":"host","id":"obj_123","livemode":true,"name":"name","operation":{"type":"POST"},"proxy_url":"proxy_url"}',
      },
    ]);
    const outboundRoute = await stripe.v2.core.vault.outboundRoutes.update(
      'id_123'
    );
    expect(outboundRoute).not.to.be.null;
  });

  it('test_v2_core_vault_us_bank_account_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/vault/us_bank_accounts',
        response:
          '{"data":[{"object":"v2.core.vault.us_bank_account","archived":true,"bank_account_type":"savings","bank_name":"bank_name","created":"1970-01-12T21:42:34.472Z","id":"obj_123","last4":"last4","livemode":true,"restricted":true,"supported_currencies":["supported_currencies"],"verification":{"status":"verification_failed"}}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const usBankAccounts = await stripe.v2.core.vault.usBankAccounts.list();
    expect(usBankAccounts).not.to.be.null;
  });

  it('test_v2_core_vault_us_bank_account_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/vault/us_bank_accounts',
        response:
          '{"object":"v2.core.vault.us_bank_account","archived":true,"bank_account_type":"savings","bank_name":"bank_name","created":"1970-01-12T21:42:34.472Z","id":"obj_123","last4":"last4","livemode":true,"restricted":true,"supported_currencies":["supported_currencies"],"verification":{"status":"verification_failed"}}',
      },
    ]);
    const usBankAccount = await stripe.v2.core.vault.usBankAccounts.create({
      account_number: 'account_number',
      currency: 'usd',
    });
    expect(usBankAccount).not.to.be.null;
  });

  it('test_v2_core_vault_us_bank_account_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/core/vault/us_bank_accounts/id_123',
        response:
          '{"object":"v2.core.vault.us_bank_account","archived":true,"bank_account_type":"savings","bank_name":"bank_name","created":"1970-01-12T21:42:34.472Z","id":"obj_123","last4":"last4","livemode":true,"restricted":true,"supported_currencies":["supported_currencies"],"verification":{"status":"verification_failed"}}',
      },
    ]);
    const usBankAccount = await stripe.v2.core.vault.usBankAccounts.retrieve(
      'id_123'
    );
    expect(usBankAccount).not.to.be.null;
  });

  it('test_v2_core_vault_us_bank_account_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/vault/us_bank_accounts/id_123',
        response:
          '{"object":"v2.core.vault.us_bank_account","archived":true,"bank_account_type":"savings","bank_name":"bank_name","created":"1970-01-12T21:42:34.472Z","id":"obj_123","last4":"last4","livemode":true,"restricted":true,"supported_currencies":["supported_currencies"],"verification":{"status":"verification_failed"}}',
      },
    ]);
    const usBankAccount = await stripe.v2.core.vault.usBankAccounts.update(
      'id_123'
    );
    expect(usBankAccount).not.to.be.null;
  });

  it('test_v2_core_vault_us_bank_account_post_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/vault/us_bank_accounts/id_123/archive',
        response:
          '{"object":"v2.core.vault.us_bank_account","archived":true,"bank_account_type":"savings","bank_name":"bank_name","created":"1970-01-12T21:42:34.472Z","id":"obj_123","last4":"last4","livemode":true,"restricted":true,"supported_currencies":["supported_currencies"],"verification":{"status":"verification_failed"}}',
      },
    ]);
    const usBankAccount = await stripe.v2.core.vault.usBankAccounts.archive(
      'id_123'
    );
    expect(usBankAccount).not.to.be.null;
  });

  it('test_v2_core_vault_us_bank_account_post_4', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/vault/us_bank_accounts/id_123/confirm_microdeposits',
        response:
          '{"object":"v2.core.vault.us_bank_account","archived":true,"bank_account_type":"savings","bank_name":"bank_name","created":"1970-01-12T21:42:34.472Z","id":"obj_123","last4":"last4","livemode":true,"restricted":true,"supported_currencies":["supported_currencies"],"verification":{"status":"verification_failed"}}',
      },
    ]);
    const usBankAccount = await stripe.v2.core.vault.usBankAccounts.confirmMicrodeposits(
      'id_123'
    );
    expect(usBankAccount).not.to.be.null;
  });

  it('test_v2_core_vault_us_bank_account_post_5', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/vault/us_bank_accounts/id_123/send_microdeposits',
        response:
          '{"object":"v2.core.vault.us_bank_account","archived":true,"bank_account_type":"savings","bank_name":"bank_name","created":"1970-01-12T21:42:34.472Z","id":"obj_123","last4":"last4","livemode":true,"restricted":true,"supported_currencies":["supported_currencies"],"verification":{"status":"verification_failed"}}',
      },
    ]);
    const usBankAccount = await stripe.v2.core.vault.usBankAccounts.sendMicrodeposits(
      'id_123'
    );
    expect(usBankAccount).not.to.be.null;
  });

  it('test_v2_core_vault_us_bank_account_post_6', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/core/vault/us_bank_accounts/id_123/unarchive',
        response:
          '{"object":"v2.core.vault.us_bank_account","archived":true,"bank_account_type":"savings","bank_name":"bank_name","created":"1970-01-12T21:42:34.472Z","id":"obj_123","last4":"last4","livemode":true,"restricted":true,"supported_currencies":["supported_currencies"],"verification":{"status":"verification_failed"}}',
      },
    ]);
    const usBankAccount = await stripe.v2.core.vault.usBankAccounts.unarchive(
      'id_123'
    );
    expect(usBankAccount).not.to.be.null;
  });

  it('test_v2_data_analytics_metric_query_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/data/analytics/metric_query',
        response:
          '{"object":"v2.data.analytics.metric_query_result","created":"1970-01-12T21:42:34.472Z","data":[{"dimensions":{"key":"dimensions"},"id":"obj_123","results":[{"metric":"metric","name":"name","value":"111972721"}],"timestamp":"1970-01-01T15:18:46.294Z"}],"id":"obj_123","livemode":true,"refreshed_at":"1970-01-01T11:25:45.896Z"}',
      },
    ]);
    const metricQueryResult = await stripe.v2.data.analytics.metricQueries.create(
      {
        ends_at: '1970-01-19T14:12:09.638Z',
        granularity: 'week',
        metrics: [
          {
            id: 'obj_123',
            name: 'name',
          },
        ],
        starts_at: '1970-01-25T15:13:01.215Z',
      }
    );
    expect(metricQueryResult).not.to.be.null;
  });

  it('test_v2_data_operation_search_post_required', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/data/operations/search',
        response:
          '{"object":"v2.data.search_result_list","context":{"business_concepts":[{"definition":"definition","term":"term"}],"domain":"domain","guidance":"guidance"},"data":[{"description":"description","execution_spec":{"execution_url":"execution_url","http_method":"GET","id":"obj_123"},"extended_description":"extended_description","id":"obj_123","name":"name","object_type":"object_type","reference_url":"reference_url","refreshed_at":"1970-01-01T11:25:45.896Z","relevance_score":"1104594632","catalog":"schemas","schemas":{"columns":[{"description":"description","foreign_keys_from":[{"column":"column","schema":"schema","schema_name":"schema_name"}],"foreign_keys_to":[{"column":"column","schema":"schema","schema_name":"schema_name"}],"is_primary_key":true,"name":"name","type":"bigint"}],"dataset":"analytical","relevant_reports":[{"description":"description","id":"obj_123","name":"name","reference_url":"reference_url"}]}}],"livemode":true,"next_page_url":"next_page_url","previous_page_url":"previous_page_url"}',
      },
    ]);
    const searchResultList = await stripe.v2.data.operations.search({
      query: 'query',
    });
    expect(searchResultList).not.to.be.null;
  });

  it('test_v2_data_operation_search_post_all', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/data/operations/search',
        response:
          '{"object":"v2.data.search_result_list","context":{"business_concepts":[{"definition":"definition","term":"term"}],"domain":"domain","guidance":"guidance"},"data":[{"description":"description","execution_spec":{"execution_url":"execution_url","http_method":"GET","id":"obj_123"},"extended_description":"extended_description","id":"obj_123","name":"name","object_type":"object_type","reference_url":"reference_url","refreshed_at":"1970-01-01T11:25:45.896Z","relevance_score":"1104594632","catalog":"schemas","schemas":{"columns":[{"description":"description","foreign_keys_from":[{"column":"column","schema":"schema","schema_name":"schema_name"}],"foreign_keys_to":[{"column":"column","schema":"schema","schema_name":"schema_name"}],"is_primary_key":true,"name":"name","type":"bigint"}],"dataset":"analytical","relevant_reports":[{"description":"description","id":"obj_123","name":"name","reference_url":"reference_url"}]}}],"livemode":true,"next_page_url":"next_page_url","previous_page_url":"previous_page_url"}',
      },
    ]);
    const searchResultList = await stripe.v2.data.operations.search({
      catalogs: ['schemas'],
      limit: 102976443,
      page: 'page',
      query: 'query',
    });
    expect(searchResultList).not.to.be.null;
  });

  it('test_v2_data_query_run_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/data/query_runs',
        response:
          '{"object":"v2.data.query_run","created":"1970-01-12T21:42:34.472Z","dataset":"analytical","format":"csv","id":"obj_123","livemode":true,"query":{},"status":"running"}',
      },
    ]);
    const queryRun = await stripe.v2.data.queryRuns.create({
      dataset: 'analytical',
      format: 'csv',
      query: {
        sql: 'sql',
      },
    });
    expect(queryRun).not.to.be.null;
  });

  it('test_v2_data_query_run_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/data/query_runs/id_123',
        response:
          '{"object":"v2.data.query_run","created":"1970-01-12T21:42:34.472Z","dataset":"analytical","format":"csv","id":"obj_123","livemode":true,"query":{},"status":"running"}',
      },
    ]);
    const queryRun = await stripe.v2.data.queryRuns.retrieve('id_123');
    expect(queryRun).not.to.be.null;
  });

  it('test_v2_data_report_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/data/reports',
        response:
          '{"data":[{"object":"v2.data.report","description":"description","id":"obj_123","livemode":true,"name":"name"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const reports = await stripe.v2.data.reports.list();
    expect(reports).not.to.be.null;
  });

  it('test_v2_data_report_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/data/reports/id_123',
        response:
          '{"object":"v2.data.report","description":"description","id":"obj_123","livemode":true,"name":"name"}',
      },
    ]);
    const report = await stripe.v2.data.reports.retrieve('id_123');
    expect(report).not.to.be.null;
  });

  it('test_v2_data_report_run_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/data/report_runs',
        response:
          '{"object":"v2.data.report_run","created":"1970-01-12T21:42:34.472Z","format":"csv","id":"obj_123","livemode":true,"name":"name","parameters":{"int_key":123,"string_key":"value","boolean_key":true,"object_key":{"object_int_key":123,"object_string_key":"value","object_boolean_key":true},"array_key":[1,2,3]},"report":"report","status":"running"}',
      },
    ]);
    const reportRun = await stripe.v2.data.reportRuns.create({
      format: 'csv',
      parameters: {
        int_key: 123,
        string_key: 'value',
        boolean_key: true,
        object_key: {
          object_int_key: 123,
          object_string_key: 'value',
          object_boolean_key: true,
        },
        array_key: [1, 2, 3],
      },
      report: {
        id: 'obj_123',
        name: 'name',
      },
    });
    expect(reportRun).not.to.be.null;
  });

  it('test_v2_data_report_run_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/data/report_runs/id_123',
        response:
          '{"object":"v2.data.report_run","created":"1970-01-12T21:42:34.472Z","format":"csv","id":"obj_123","livemode":true,"name":"name","parameters":{"int_key":123,"string_key":"value","boolean_key":true,"object_key":{"object_int_key":123,"object_string_key":"value","object_boolean_key":true},"array_key":[1,2,3]},"report":"report","status":"running"}',
      },
    ]);
    const reportRun = await stripe.v2.data.reportRuns.retrieve('id_123');
    expect(reportRun).not.to.be.null;
  });

  it('test_v2_data_reporting_query_run_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/data/reporting/query_runs',
        response:
          '{"object":"v2.data.reporting.query_run","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"sql":"sql","status":"failed","status_details":{"key":{}}}',
      },
    ]);
    const queryRun = await stripe.v2.data.reporting.queryRuns.create({
      sql: 'sql',
    });
    expect(queryRun).not.to.be.null;
  });

  it('test_v2_data_reporting_query_run_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/data/reporting/query_runs/id_123',
        response:
          '{"object":"v2.data.reporting.query_run","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"sql":"sql","status":"failed","status_details":{"key":{}}}',
      },
    ]);
    const queryRun = await stripe.v2.data.reporting.queryRuns.retrieve(
      'id_123'
    );
    expect(queryRun).not.to.be.null;
  });

  it('test_v2_data_schema_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/data/schemas',
        response:
          '{"data":[{"object":"v2.data.schema","columns":[{"description":"description","foreign_keys_from":[{"column":"column","schema":"schema","schema_name":"schema_name"}],"foreign_keys_to":[{"column":"column","schema":"schema","schema_name":"schema_name"}],"is_primary_key":true,"name":"name","type":"bigint"}],"dataset":"analytical","description":"description","id":"obj_123","livemode":true,"name":"name","refreshed_at":"1970-01-01T11:25:45.896Z","relevant_reports":[{"description":"description","id":"obj_123","name":"name"}]}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const schemas = await stripe.v2.data.schemas.list();
    expect(schemas).not.to.be.null;
  });

  it('test_v2_data_schema_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/data/schemas/id_123',
        response:
          '{"object":"v2.data.schema","columns":[{"description":"description","foreign_keys_from":[{"column":"column","schema":"schema","schema_name":"schema_name"}],"foreign_keys_to":[{"column":"column","schema":"schema","schema_name":"schema_name"}],"is_primary_key":true,"name":"name","type":"bigint"}],"dataset":"analytical","description":"description","id":"obj_123","livemode":true,"name":"name","refreshed_at":"1970-01-01T11:25:45.896Z","relevant_reports":[{"description":"description","id":"obj_123","name":"name"}]}',
      },
    ]);
    const schema = await stripe.v2.data.schemas.retrieve('id_123');
    expect(schema).not.to.be.null;
  });

  it('test_v2_extend_extension_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/extend/extensions',
        response:
          '{"data":[{"object":"v2.extend.extension","created":"1970-01-12T21:42:34.472Z","id":"obj_123","in_use":true,"interface_id":"interface_id","livemode":true,"name":"name"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const extensions = await stripe.v2.extend.extensions.list();
    expect(extensions).not.to.be.null;
  });

  it('test_v2_extend_extension_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/extend/extensions/extension_id_123',
        response:
          '{"object":"v2.extend.extension","created":"1970-01-12T21:42:34.472Z","id":"obj_123","in_use":true,"interface_id":"interface_id","livemode":true,"name":"name"}',
      },
    ]);
    const extension = await stripe.v2.extend.extensions.retrieve(
      'extension_id_123'
    );
    expect(extension).not.to.be.null;
  });

  it('test_v2_extend_extensions_version_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/extend/extensions/extension_id_123/versions',
        response:
          '{"data":[{"object":"v2.extend.extension_version","created":"1970-01-12T21:42:34.472Z","extension":"extension","id":"obj_123","in_use":true,"livemode":true,"parent_details":{"id":"obj_123","interface_id":"interface_id","name":"name"},"schemas":{"configuration":{"json_schema":{"int_key":123,"string_key":"value","boolean_key":true,"object_key":{"object_int_key":123,"object_string_key":"value","object_boolean_key":true},"array_key":[1,2,3]},"type":"json_schema"},"input":{"json_schema":{"int_key":123,"string_key":"value","boolean_key":true,"object_key":{"object_int_key":123,"object_string_key":"value","object_boolean_key":true},"array_key":[1,2,3]},"type":"json_schema"},"output":{"json_schema":{"int_key":123,"string_key":"value","boolean_key":true,"object_key":{"object_int_key":123,"object_string_key":"value","object_boolean_key":true},"array_key":[1,2,3]},"type":"json_schema"}},"status":"archived","version":"version"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const extensionVersions = await stripe.v2.extend.extensions.versions.list(
      'extension_id_123'
    );
    expect(extensionVersions).not.to.be.null;
  });

  it('test_v2_extend_extensions_version_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path:
          '/v2/extend/extensions/extension_id_123/versions/extension_version_id_123',
        response:
          '{"object":"v2.extend.extension_version","created":"1970-01-12T21:42:34.472Z","extension":"extension","id":"obj_123","in_use":true,"livemode":true,"parent_details":{"id":"obj_123","interface_id":"interface_id","name":"name"},"schemas":{"configuration":{"json_schema":{"int_key":123,"string_key":"value","boolean_key":true,"object_key":{"object_int_key":123,"object_string_key":"value","object_boolean_key":true},"array_key":[1,2,3]},"type":"json_schema"},"input":{"json_schema":{"int_key":123,"string_key":"value","boolean_key":true,"object_key":{"object_int_key":123,"object_string_key":"value","object_boolean_key":true},"array_key":[1,2,3]},"type":"json_schema"},"output":{"json_schema":{"int_key":123,"string_key":"value","boolean_key":true,"object_key":{"object_int_key":123,"object_string_key":"value","object_boolean_key":true},"array_key":[1,2,3]},"type":"json_schema"}},"status":"archived","version":"version"}',
      },
    ]);
    const extensionVersion = await stripe.v2.extend.extensions.versions.retrieve(
      'extension_id_123',
      'extension_version_id_123'
    );
    expect(extensionVersion).not.to.be.null;
  });

  it('test_v2_extend_extensions_version_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path:
          '/v2/extend/extensions/extension_id_123/versions/extension_version_id_123/invoke',
        response:
          '{"object":"v2.extend.extension_run","account":"account","completed_at":"1970-01-05T17:45:46.073Z","created":"1970-01-12T21:42:34.472Z","extension_version":"extension_version","id":"obj_123","input":{"int_key":123,"string_key":"value","boolean_key":true,"object_key":{"object_int_key":123,"object_string_key":"value","object_boolean_key":true},"array_key":[1,2,3]},"livemode":true,"started_at":"1970-01-19T03:34:50.959Z","status":"failed","status_details":{}}',
      },
    ]);
    const extensionRun = await stripe.v2.extend.extensions.versions.invoke(
      'extension_id_123',
      'extension_version_id_123'
    );
    expect(extensionRun).not.to.be.null;
  });

  it('test_v2_extend_object_definition_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/extend/object_definitions',
        response:
          '{"data":[{"object":"v2.extend.object_definition","api_name_plural":"api_name_plural","api_name_singular":"api_name_singular","created":"1970-01-12T21:42:34.472Z","id":"obj_123","latest_version":"latest_version","livemode":true}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const objectDefinitions = await stripe.v2.extend.objectDefinitions.list();
    expect(objectDefinitions).not.to.be.null;
  });

  it('test_v2_extend_object_definition_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/extend/object_definitions/id_123',
        response:
          '{"object":"v2.extend.object_definition","api_name_plural":"api_name_plural","api_name_singular":"api_name_singular","created":"1970-01-12T21:42:34.472Z","id":"obj_123","latest_version":"latest_version","livemode":true}',
      },
    ]);
    const objectDefinition = await stripe.v2.extend.objectDefinitions.retrieve(
      'id_123'
    );
    expect(objectDefinition).not.to.be.null;
  });

  it('test_v2_extend_object_definitions_version_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/extend/object_definitions/object_definition_id_123/versions',
        response:
          '{"data":[{"object":"v2.extend.object_definition_version","created":"1970-01-12T21:42:34.472Z","display_name_plural":"display_name_plural","display_name_singular":"display_name_singular","id":"obj_123","livemode":true,"object_definition":"object_definition","parent_details":{"api_name_plural":"api_name_plural","api_name_singular":"api_name_singular","id":"obj_123"},"properties":{"key":{"type":"array"}},"version":"version"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const objectDefinitionVersions = await stripe.v2.extend.objectDefinitions.versions.list(
      'object_definition_id_123'
    );
    expect(objectDefinitionVersions).not.to.be.null;
  });

  it('test_v2_extend_object_definitions_version_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path:
          '/v2/extend/object_definitions/object_definition_id_123/versions/id_123',
        response:
          '{"object":"v2.extend.object_definition_version","created":"1970-01-12T21:42:34.472Z","display_name_plural":"display_name_plural","display_name_singular":"display_name_singular","id":"obj_123","livemode":true,"object_definition":"object_definition","parent_details":{"api_name_plural":"api_name_plural","api_name_singular":"api_name_singular","id":"obj_123"},"properties":{"key":{"type":"array"}},"version":"version"}',
      },
    ]);
    const objectDefinitionVersion = await stripe.v2.extend.objectDefinitions.versions.retrieve(
      'object_definition_id_123',
      'id_123'
    );
    expect(objectDefinitionVersion).not.to.be.null;
  });

  it('test_v2_extend_workflow_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/extend/workflows',
        response:
          '{"data":[{"object":"v2.extend.workflow","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"draft","title":"title","triggers":[{"type":"event_trigger"}]}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const workflows = await stripe.v2.extend.workflows.list();
    expect(workflows).not.to.be.null;
  });

  it('test_v2_extend_workflow_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/extend/workflows/id_123',
        response:
          '{"object":"v2.extend.workflow","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"draft","title":"title","triggers":[{"type":"event_trigger"}]}',
      },
    ]);
    const workflow = await stripe.v2.extend.workflows.retrieve('id_123');
    expect(workflow).not.to.be.null;
  });

  it('test_v2_extend_workflow_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/extend/workflows/id_123/invoke',
        response:
          '{"object":"v2.extend.workflow_run","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"failed","status_transitions":{},"trigger":{"type":"event_trigger"},"workflow":"workflow"}',
      },
    ]);
    const workflowRun = await stripe.v2.extend.workflows.invoke('id_123', {
      input_parameters: {
        int_key: 123,
        string_key: 'value',
        boolean_key: true,
        object_key: {
          object_int_key: 123,
          object_string_key: 'value',
          object_boolean_key: true,
        },
        array_key: [1, 2, 3],
      },
    });
    expect(workflowRun).not.to.be.null;
  });

  it('test_v2_extend_workflow_run_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/extend/workflow_runs',
        response:
          '{"data":[{"object":"v2.extend.workflow_run","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"failed","status_transitions":{},"trigger":{"type":"event_trigger"},"workflow":"workflow"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const workflowRuns = await stripe.v2.extend.workflowRuns.list();
    expect(workflowRuns).not.to.be.null;
  });

  it('test_v2_extend_workflow_run_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/extend/workflow_runs/id_123',
        response:
          '{"object":"v2.extend.workflow_run","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"failed","status_transitions":{},"trigger":{"type":"event_trigger"},"workflow":"workflow"}',
      },
    ]);
    const workflowRun = await stripe.v2.extend.workflowRuns.retrieve('id_123');
    expect(workflowRun).not.to.be.null;
  });

  it('test_v2_iam_activity_log_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/iam/activity_logs',
        response:
          '{"data":[{"object":"v2.iam.activity_log","actor":{"type":"api_key"},"context":"context","created":"1970-01-12T21:42:34.472Z","details":{"type":"scim"},"id":"obj_123","livemode":true,"type":"anomaly_detection_settings_updated"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const activityLogs = await stripe.v2.iam.activityLogs.list();
    expect(activityLogs).not.to.be.null;
  });

  it('test_v2_iam_activity_log_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/iam/activity_logs/id_123',
        response:
          '{"object":"v2.iam.activity_log","actor":{"type":"api_key"},"context":"context","created":"1970-01-12T21:42:34.472Z","details":{"type":"scim"},"id":"obj_123","livemode":true,"type":"anomaly_detection_settings_updated"}',
      },
    ]);
    const activityLog = await stripe.v2.iam.activityLogs.retrieve('id_123');
    expect(activityLog).not.to.be.null;
  });

  it('test_v2_iam_api_key_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/iam/api_keys',
        response:
          '{"data":[{"object":"v2.iam.api_key","created":"1970-01-12T21:42:34.472Z","id":"obj_123","ip_allowlist":["ip_allowlist"],"livemode":true,"status":"active","type":"publishable_key"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const apiKeys = await stripe.v2.iam.apiKeys.list();
    expect(apiKeys).not.to.be.null;
  });

  it('test_v2_iam_api_key_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/iam/api_keys',
        response:
          '{"object":"v2.iam.api_key","created":"1970-01-12T21:42:34.472Z","id":"obj_123","ip_allowlist":["ip_allowlist"],"livemode":true,"status":"active","type":"publishable_key"}',
      },
    ]);
    const apiKey = await stripe.v2.iam.apiKeys.create({
      type: 'publishable_key',
    });
    expect(apiKey).not.to.be.null;
  });

  it('test_v2_iam_api_key_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/iam/api_keys/id_123',
        response:
          '{"object":"v2.iam.api_key","created":"1970-01-12T21:42:34.472Z","id":"obj_123","ip_allowlist":["ip_allowlist"],"livemode":true,"status":"active","type":"publishable_key"}',
      },
    ]);
    const apiKey = await stripe.v2.iam.apiKeys.retrieve('id_123');
    expect(apiKey).not.to.be.null;
  });

  it('test_v2_iam_api_key_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/iam/api_keys/id_123',
        response:
          '{"object":"v2.iam.api_key","created":"1970-01-12T21:42:34.472Z","id":"obj_123","ip_allowlist":["ip_allowlist"],"livemode":true,"status":"active","type":"publishable_key"}',
      },
    ]);
    const apiKey = await stripe.v2.iam.apiKeys.update('id_123');
    expect(apiKey).not.to.be.null;
  });

  it('test_v2_iam_api_key_post_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/iam/api_keys/id_123/expire',
        response:
          '{"object":"v2.iam.api_key","created":"1970-01-12T21:42:34.472Z","id":"obj_123","ip_allowlist":["ip_allowlist"],"livemode":true,"status":"active","type":"publishable_key"}',
      },
    ]);
    const apiKey = await stripe.v2.iam.apiKeys.expire('id_123');
    expect(apiKey).not.to.be.null;
  });

  it('test_v2_iam_api_key_post_4', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/iam/api_keys/id_123/rotate',
        response:
          '{"object":"v2.iam.api_key","created":"1970-01-12T21:42:34.472Z","id":"obj_123","ip_allowlist":["ip_allowlist"],"livemode":true,"status":"active","type":"publishable_key"}',
      },
    ]);
    const apiKey = await stripe.v2.iam.apiKeys.rotate('id_123');
    expect(apiKey).not.to.be.null;
  });

  it('test_v2_money_management_adjustment_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/adjustments',
        response:
          '{"data":[{"object":"v2.money_management.adjustment","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","financial_account":"financial_account","id":"obj_123","livemode":true}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const adjustments = await stripe.v2.moneyManagement.adjustments.list();
    expect(adjustments).not.to.be.null;
  });

  it('test_v2_money_management_adjustment_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/adjustments/id_123',
        response:
          '{"object":"v2.money_management.adjustment","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","financial_account":"financial_account","id":"obj_123","livemode":true}',
      },
    ]);
    const adjustment = await stripe.v2.moneyManagement.adjustments.retrieve(
      'id_123'
    );
    expect(adjustment).not.to.be.null;
  });

  it('test_v2_money_management_currency_conversion_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/currency_conversions',
        response:
          '{"data":[{"object":"v2.money_management.currency_conversion","balance_type":"payments","base_rate":"base_rate","created":"1970-01-12T21:42:34.472Z","from":{"amount":{"currency":"USD","value":96}},"id":"obj_123","livemode":true,"to":{"amount":{"currency":"USD","value":96}}}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const currencyConversions = await stripe.v2.moneyManagement.currencyConversions.list();
    expect(currencyConversions).not.to.be.null;
  });

  it('test_v2_money_management_currency_conversion_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/currency_conversions',
        response:
          '{"object":"v2.money_management.currency_conversion","balance_type":"payments","base_rate":"base_rate","created":"1970-01-12T21:42:34.472Z","from":{"amount":{"currency":"USD","value":96}},"id":"obj_123","livemode":true,"to":{"amount":{"currency":"USD","value":96}}}',
      },
    ]);
    const currencyConversion = await stripe.v2.moneyManagement.currencyConversions.create(
      {
        from: {
          amount: {
            value: 96,
            currency: 'USD',
          },
          currency: 'usd',
        },
        to: {
          amount: {
            value: 96,
            currency: 'USD',
          },
          currency: 'usd',
        },
      }
    );
    expect(currencyConversion).not.to.be.null;
  });

  it('test_v2_money_management_currency_conversion_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/currency_conversions/id_123',
        response:
          '{"object":"v2.money_management.currency_conversion","balance_type":"payments","base_rate":"base_rate","created":"1970-01-12T21:42:34.472Z","from":{"amount":{"currency":"USD","value":96}},"id":"obj_123","livemode":true,"to":{"amount":{"currency":"USD","value":96}}}',
      },
    ]);
    const currencyConversion = await stripe.v2.moneyManagement.currencyConversions.retrieve(
      'id_123'
    );
    expect(currencyConversion).not.to.be.null;
  });

  it('test_v2_money_management_debit_dispute_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/debit_disputes',
        response:
          '{"data":[{"object":"v2.money_management.debit_dispute","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","financial_account":"financial_account","id":"obj_123","livemode":true,"received_debit":"received_debit","status":"failed","type":"bank_transfer"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const debitDisputes = await stripe.v2.moneyManagement.debitDisputes.list();
    expect(debitDisputes).not.to.be.null;
  });

  it('test_v2_money_management_debit_dispute_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/debit_disputes',
        response:
          '{"object":"v2.money_management.debit_dispute","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","financial_account":"financial_account","id":"obj_123","livemode":true,"received_debit":"received_debit","status":"failed","type":"bank_transfer"}',
      },
    ]);
    const debitDispute = await stripe.v2.moneyManagement.debitDisputes.create({
      received_debit: 'received_debit',
    });
    expect(debitDispute).not.to.be.null;
  });

  it('test_v2_money_management_debit_dispute_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/debit_disputes/id_123',
        response:
          '{"object":"v2.money_management.debit_dispute","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","financial_account":"financial_account","id":"obj_123","livemode":true,"received_debit":"received_debit","status":"failed","type":"bank_transfer"}',
      },
    ]);
    const debitDispute = await stripe.v2.moneyManagement.debitDisputes.retrieve(
      'id_123'
    );
    expect(debitDispute).not.to.be.null;
  });

  it('test_v2_money_management_dispute_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/disputes',
        response:
          '{"data":[{"object":"v2.money_management.dispute","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","financial_account":"financial_account","id":"obj_123","livemode":true,"reason":"other","status":"lost","target":{"type":"received_debit"}}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const disputes = await stripe.v2.moneyManagement.disputes.list();
    expect(disputes).not.to.be.null;
  });

  it('test_v2_money_management_dispute_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/disputes',
        response:
          '{"object":"v2.money_management.dispute","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","financial_account":"financial_account","id":"obj_123","livemode":true,"reason":"other","status":"lost","target":{"type":"received_debit"}}',
      },
    ]);
    const dispute = await stripe.v2.moneyManagement.disputes.create({
      reason: 'other',
      target: {
        received_debit: 'received_debit',
        type: 'received_debit',
      },
    });
    expect(dispute).not.to.be.null;
  });

  it('test_v2_money_management_dispute_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/disputes/id_123',
        response:
          '{"object":"v2.money_management.dispute","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","financial_account":"financial_account","id":"obj_123","livemode":true,"reason":"other","status":"lost","target":{"type":"received_debit"}}',
      },
    ]);
    const dispute = await stripe.v2.moneyManagement.disputes.retrieve('id_123');
    expect(dispute).not.to.be.null;
  });

  it('test_v2_money_management_dispute_adjustment_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/dispute_adjustments',
        response:
          '{"data":[{"object":"v2.money_management.dispute_adjustment","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","financial_account":"financial_account","id":"obj_123","livemode":true,"related_dispute":{"type":"dispute"}}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const disputeAdjustments = await stripe.v2.moneyManagement.disputeAdjustments.list();
    expect(disputeAdjustments).not.to.be.null;
  });

  it('test_v2_money_management_dispute_adjustment_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/dispute_adjustments/id_123',
        response:
          '{"object":"v2.money_management.dispute_adjustment","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","financial_account":"financial_account","id":"obj_123","livemode":true,"related_dispute":{"type":"dispute"}}',
      },
    ]);
    const disputeAdjustment = await stripe.v2.moneyManagement.disputeAdjustments.retrieve(
      'id_123'
    );
    expect(disputeAdjustment).not.to.be.null;
  });

  it('test_v2_money_management_earned_credit_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/earned_credits',
        response:
          '{"data":[{"object":"v2.money_management.earned_credit","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","description":"description","financial_account":"financial_account","id":"obj_123","livemode":true,"status":"succeeded","status_transitions":{},"type":"interest"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const earnedCredits = await stripe.v2.moneyManagement.earnedCredits.list();
    expect(earnedCredits).not.to.be.null;
  });

  it('test_v2_money_management_earned_credit_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/earned_credits/id_123',
        response:
          '{"object":"v2.money_management.earned_credit","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","description":"description","financial_account":"financial_account","id":"obj_123","livemode":true,"status":"succeeded","status_transitions":{},"type":"interest"}',
      },
    ]);
    const earnedCredit = await stripe.v2.moneyManagement.earnedCredits.retrieve(
      'id_123'
    );
    expect(earnedCredit).not.to.be.null;
  });

  it('test_v2_money_management_financial_account_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/financial_accounts',
        response:
          '{"data":[{"object":"v2.money_management.financial_account","balance":{"available":{"key":{"currency":"USD","value":35}},"inbound_pending":{"key":{"currency":"USD","value":11}},"outbound_pending":{"key":{"currency":"USD","value":60}}},"country":"country","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"closed","type":"other"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const financialAccounts = await stripe.v2.moneyManagement.financialAccounts.list();
    expect(financialAccounts).not.to.be.null;
  });

  it('test_v2_money_management_financial_account_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/financial_accounts',
        response:
          '{"object":"v2.money_management.financial_account","balance":{"available":{"key":{"currency":"USD","value":35}},"inbound_pending":{"key":{"currency":"USD","value":11}},"outbound_pending":{"key":{"currency":"USD","value":60}}},"country":"country","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"closed","type":"other"}',
      },
    ]);
    const financialAccount = await stripe.v2.moneyManagement.financialAccounts.create(
      {
        type: 'credit',
      }
    );
    expect(financialAccount).not.to.be.null;
  });

  it('test_v2_money_management_financial_account_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/financial_accounts/id_123',
        response:
          '{"object":"v2.money_management.financial_account","balance":{"available":{"key":{"currency":"USD","value":35}},"inbound_pending":{"key":{"currency":"USD","value":11}},"outbound_pending":{"key":{"currency":"USD","value":60}}},"country":"country","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"closed","type":"other"}',
      },
    ]);
    const financialAccount = await stripe.v2.moneyManagement.financialAccounts.retrieve(
      'id_123'
    );
    expect(financialAccount).not.to.be.null;
  });

  it('test_v2_money_management_financial_account_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/financial_accounts/id_123',
        response:
          '{"object":"v2.money_management.financial_account","balance":{"available":{"key":{"currency":"USD","value":35}},"inbound_pending":{"key":{"currency":"USD","value":11}},"outbound_pending":{"key":{"currency":"USD","value":60}}},"country":"country","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"closed","type":"other"}',
      },
    ]);
    const financialAccount = await stripe.v2.moneyManagement.financialAccounts.update(
      'id_123'
    );
    expect(financialAccount).not.to.be.null;
  });

  it('test_v2_money_management_financial_account_post_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/financial_accounts/id_123/close',
        response:
          '{"object":"v2.money_management.financial_account","balance":{"available":{"key":{"currency":"USD","value":35}},"inbound_pending":{"key":{"currency":"USD","value":11}},"outbound_pending":{"key":{"currency":"USD","value":60}}},"country":"country","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"closed","type":"other"}',
      },
    ]);
    const financialAccount = await stripe.v2.moneyManagement.financialAccounts.close(
      'id_123'
    );
    expect(financialAccount).not.to.be.null;
  });

  it('test_v2_money_management_financial_accounts_statement_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path:
          '/v2/money_management/financial_accounts/financial_account_id_123/statements',
        response:
          '{"data":[{"object":"v2.money_management.financial_account_statement","created":"1970-01-12T21:42:34.472Z","ending_balance":{"key":{"currency":"USD","value":40}},"financial_account":"financial_account","id":"obj_123","livemode":true,"period":{"end_date":"end_date","start_date":"start_date"},"starting_balance":{"key":{"currency":"USD","value":33}},"status":"active"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const financialAccountStatements = await stripe.v2.moneyManagement.financialAccounts.statements.list(
      'financial_account_id_123'
    );
    expect(financialAccountStatements).not.to.be.null;
  });

  it('test_v2_money_management_financial_accounts_statement_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path:
          '/v2/money_management/financial_accounts/financial_account_id_123/statements/id_123',
        response:
          '{"object":"v2.money_management.financial_account_statement","created":"1970-01-12T21:42:34.472Z","ending_balance":{"key":{"currency":"USD","value":40}},"financial_account":"financial_account","id":"obj_123","livemode":true,"period":{"end_date":"end_date","start_date":"start_date"},"starting_balance":{"key":{"currency":"USD","value":33}},"status":"active"}',
      },
    ]);
    const financialAccountStatement = await stripe.v2.moneyManagement.financialAccounts.statements.retrieve(
      'financial_account_id_123',
      'id_123'
    );
    expect(financialAccountStatement).not.to.be.null;
  });

  it('test_v2_money_management_financial_accounts_wallet_export_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/financial_accounts/id_123/wallet_export',
        response:
          '{"object":"v2.money_management.financial_account_wallet_export","financial_account":"financial_account","livemode":true,"status":"complete"}',
      },
    ]);
    const financialAccountWalletExport = await stripe.v2.moneyManagement.financialAccounts.walletExport.retrieve(
      'id_123'
    );
    expect(financialAccountWalletExport).not.to.be.null;
  });

  it('test_v2_money_management_financial_accounts_wallet_export_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path:
          '/v2/money_management/financial_accounts/id_123/wallet_export/export_credentials',
        response:
          '{"object":"v2.money_management.financial_account_wallet_export_credentials","credentials_available_until":"1970-01-18T02:11:26.629Z","livemode":true,"wallets":[{"address":"address","credentials_encrypted":{"ciphertext":"ciphertext","encapsulated_key":"encapsulated_key","type":"hpke"},"currency_networks":{"key":"tempo"},"network_type":"ethereum"}]}',
      },
    ]);
    const financialAccountWalletExportCredentials = await stripe.v2.moneyManagement.financialAccounts.walletExport.exportCredentials(
      'id_123',
      {
        encryption: {
          recipient_public_key: 'recipient_public_key',
          type: 'hpke',
        },
      }
    );
    expect(financialAccountWalletExportCredentials).not.to.be.null;
  });

  it('test_v2_money_management_financial_address_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/financial_addresses',
        response:
          '{"data":[{"object":"v2.money_management.financial_address","created":"1970-01-12T21:42:34.472Z","financial_account":"financial_account","id":"obj_123","livemode":true,"settlement_currency":"usd","status":"failed","type":"bank_account"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const financialAddresses = await stripe.v2.moneyManagement.financialAddresses.list();
    expect(financialAddresses).not.to.be.null;
  });

  it('test_v2_money_management_financial_address_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/financial_addresses',
        response:
          '{"object":"v2.money_management.financial_address","created":"1970-01-12T21:42:34.472Z","financial_account":"financial_account","id":"obj_123","livemode":true,"settlement_currency":"usd","status":"failed","type":"bank_account"}',
      },
    ]);
    const financialAddress = await stripe.v2.moneyManagement.financialAddresses.create(
      {
        financial_account: 'financial_account',
        type: 'bank_account',
      }
    );
    expect(financialAddress).not.to.be.null;
  });

  it('test_v2_money_management_financial_address_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/financial_addresses/id_123',
        response:
          '{"object":"v2.money_management.financial_address","created":"1970-01-12T21:42:34.472Z","financial_account":"financial_account","id":"obj_123","livemode":true,"settlement_currency":"usd","status":"failed","type":"bank_account"}',
      },
    ]);
    const financialAddress = await stripe.v2.moneyManagement.financialAddresses.retrieve(
      'id_123'
    );
    expect(financialAddress).not.to.be.null;
  });

  it('test_v2_money_management_funding_intent_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/funding_intents',
        response:
          '{"data":[{"object":"v2.money_management.funding_intent","amount":{"currency":"USD","value":96},"cancelable":true,"confirmation_method":"manual","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"canceled","status_transitions":{},"to":{"currency":"usd","financial_account":"financial_account"},"type":"check"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const fundingIntents = await stripe.v2.moneyManagement.fundingIntents.list();
    expect(fundingIntents).not.to.be.null;
  });

  it('test_v2_money_management_funding_intent_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/funding_intents',
        response:
          '{"object":"v2.money_management.funding_intent","amount":{"currency":"USD","value":96},"cancelable":true,"confirmation_method":"manual","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"canceled","status_transitions":{},"to":{"currency":"usd","financial_account":"financial_account"},"type":"check"}',
      },
    ]);
    const fundingIntent = await stripe.v2.moneyManagement.fundingIntents.create(
      {
        amount: {
          value: 96,
          currency: 'USD',
        },
        to: {
          currency: 'usd',
          financial_account: 'financial_account',
        },
        type: 'check',
      }
    );
    expect(fundingIntent).not.to.be.null;
  });

  it('test_v2_money_management_funding_intent_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/funding_intents/id_123',
        response:
          '{"object":"v2.money_management.funding_intent","amount":{"currency":"USD","value":96},"cancelable":true,"confirmation_method":"manual","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"canceled","status_transitions":{},"to":{"currency":"usd","financial_account":"financial_account"},"type":"check"}',
      },
    ]);
    const fundingIntent = await stripe.v2.moneyManagement.fundingIntents.retrieve(
      'id_123'
    );
    expect(fundingIntent).not.to.be.null;
  });

  it('test_v2_money_management_funding_intent_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/funding_intents/id_123',
        response:
          '{"object":"v2.money_management.funding_intent","amount":{"currency":"USD","value":96},"cancelable":true,"confirmation_method":"manual","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"canceled","status_transitions":{},"to":{"currency":"usd","financial_account":"financial_account"},"type":"check"}',
      },
    ]);
    const fundingIntent = await stripe.v2.moneyManagement.fundingIntents.update(
      'id_123'
    );
    expect(fundingIntent).not.to.be.null;
  });

  it('test_v2_money_management_funding_intent_post_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/funding_intents/id_123/cancel',
        response:
          '{"object":"v2.money_management.funding_intent","amount":{"currency":"USD","value":96},"cancelable":true,"confirmation_method":"manual","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"canceled","status_transitions":{},"to":{"currency":"usd","financial_account":"financial_account"},"type":"check"}',
      },
    ]);
    const fundingIntent = await stripe.v2.moneyManagement.fundingIntents.cancel(
      'id_123'
    );
    expect(fundingIntent).not.to.be.null;
  });

  it('test_v2_money_management_funding_intent_post_4', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/funding_intents/id_123/confirm',
        response:
          '{"object":"v2.money_management.funding_intent","amount":{"currency":"USD","value":96},"cancelable":true,"confirmation_method":"manual","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"canceled","status_transitions":{},"to":{"currency":"usd","financial_account":"financial_account"},"type":"check"}',
      },
    ]);
    const fundingIntent = await stripe.v2.moneyManagement.fundingIntents.confirm(
      'id_123'
    );
    expect(fundingIntent).not.to.be.null;
  });

  it('test_v2_money_management_funding_session_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/funding_sessions',
        response:
          '{"object":"v2.money_management.funding_session","account":"account","created":"1970-01-12T21:42:34.472Z","financial_account":"financial_account","financial_address_options":{},"financial_address_types":["bank_account"],"id":"obj_123","livemode":true,"return_url":"return_url","url":"url"}',
      },
    ]);
    const fundingSession = await stripe.v2.moneyManagement.fundingSessions.create(
      {
        account: 'account',
        financial_account: 'financial_account',
        financial_address_options: {
          crypto_wallet: {
            settlement_currency: 'usd',
          },
        },
        financial_address_types: ['bank_account'],
        return_url: 'return_url',
      }
    );
    expect(fundingSession).not.to.be.null;
  });

  it('test_v2_money_management_inbound_funding_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/inbound_fundings',
        response:
          '{"data":[{"object":"v2.money_management.inbound_funding","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","from":{"debited":{"currency":"USD","value":55},"payment_method":{"type":"type"}},"history":[{"created":"1970-01-12T21:42:34.472Z","effective_at":"1970-01-03T20:38:28.043Z","id":"obj_123","type":"check_failed"}],"id":"obj_123","livemode":true,"status":"failed","to":{"credited":{"currency":"USD","value":68},"financial_account":"financial_account"}}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const inboundFundings = await stripe.v2.moneyManagement.inboundFundings.list();
    expect(inboundFundings).not.to.be.null;
  });

  it('test_v2_money_management_inbound_funding_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/inbound_fundings/id_123',
        response:
          '{"object":"v2.money_management.inbound_funding","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","from":{"debited":{"currency":"USD","value":55},"payment_method":{"type":"type"}},"history":[{"created":"1970-01-12T21:42:34.472Z","effective_at":"1970-01-03T20:38:28.043Z","id":"obj_123","type":"check_failed"}],"id":"obj_123","livemode":true,"status":"failed","to":{"credited":{"currency":"USD","value":68},"financial_account":"financial_account"}}',
      },
    ]);
    const inboundFunding = await stripe.v2.moneyManagement.inboundFundings.retrieve(
      'id_123'
    );
    expect(inboundFunding).not.to.be.null;
  });

  it('test_v2_money_management_inbound_transfer_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/inbound_transfers',
        response:
          '{"data":[{"object":"v2.money_management.inbound_transfer","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","description":"description","from":{"debited":{"currency":"USD","value":55},"payment_method":{"type":"type"}},"id":"obj_123","livemode":true,"to":{"credited":{"currency":"USD","value":68},"financial_account":"financial_account"},"transfer_history":[{"created":"1970-01-12T21:42:34.472Z","effective_at":"1970-01-03T20:38:28.043Z","id":"obj_123","type":"bank_debit_failed"}]}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const inboundTransfers = await stripe.v2.moneyManagement.inboundTransfers.list();
    expect(inboundTransfers).not.to.be.null;
  });

  it('test_v2_money_management_inbound_transfer_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/inbound_transfers',
        response:
          '{"object":"v2.money_management.inbound_transfer","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","description":"description","from":{"debited":{"currency":"USD","value":55},"payment_method":{"type":"type"}},"id":"obj_123","livemode":true,"to":{"credited":{"currency":"USD","value":68},"financial_account":"financial_account"},"transfer_history":[{"created":"1970-01-12T21:42:34.472Z","effective_at":"1970-01-03T20:38:28.043Z","id":"obj_123","type":"bank_debit_failed"}]}',
      },
    ]);
    const inboundTransfer = await stripe.v2.moneyManagement.inboundTransfers.create(
      {
        amount: {
          value: 96,
          currency: 'USD',
        },
        from: {
          currency: 'usd',
          payment_method: 'payment_method',
        },
        to: {
          currency: 'usd',
          financial_account: 'financial_account',
        },
      }
    );
    expect(inboundTransfer).not.to.be.null;
  });

  it('test_v2_money_management_inbound_transfer_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/inbound_transfers/id_123',
        response:
          '{"object":"v2.money_management.inbound_transfer","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","description":"description","from":{"debited":{"currency":"USD","value":55},"payment_method":{"type":"type"}},"id":"obj_123","livemode":true,"to":{"credited":{"currency":"USD","value":68},"financial_account":"financial_account"},"transfer_history":[{"created":"1970-01-12T21:42:34.472Z","effective_at":"1970-01-03T20:38:28.043Z","id":"obj_123","type":"bank_debit_failed"}]}',
      },
    ]);
    const inboundTransfer = await stripe.v2.moneyManagement.inboundTransfers.retrieve(
      'id_123'
    );
    expect(inboundTransfer).not.to.be.null;
  });

  it('test_v2_money_management_inbound_transfer_mandate_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/inbound_transfer_mandates',
        response:
          '{"data":[{"object":"v2.money_management.inbound_transfer_mandate","created":"1970-01-12T21:42:34.472Z","credential":"credential","id":"obj_123","livemode":true,"status":"expired","status_details":{},"status_transitions":{},"type":"nz_becs","user_accepted_details":{}}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const inboundTransferMandates = await stripe.v2.moneyManagement.inboundTransferMandates.list();
    expect(inboundTransferMandates).not.to.be.null;
  });

  it('test_v2_money_management_inbound_transfer_mandate_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/inbound_transfer_mandates',
        response:
          '{"object":"v2.money_management.inbound_transfer_mandate","created":"1970-01-12T21:42:34.472Z","credential":"credential","id":"obj_123","livemode":true,"status":"expired","status_details":{},"status_transitions":{},"type":"nz_becs","user_accepted_details":{}}',
      },
    ]);
    const inboundTransferMandate = await stripe.v2.moneyManagement.inboundTransferMandates.create(
      {
        credential: 'credential',
        type: 'nz_becs',
      }
    );
    expect(inboundTransferMandate).not.to.be.null;
  });

  it('test_v2_money_management_inbound_transfer_mandate_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/inbound_transfer_mandates/id_123',
        response:
          '{"object":"v2.money_management.inbound_transfer_mandate","created":"1970-01-12T21:42:34.472Z","credential":"credential","id":"obj_123","livemode":true,"status":"expired","status_details":{},"status_transitions":{},"type":"nz_becs","user_accepted_details":{}}',
      },
    ]);
    const inboundTransferMandate = await stripe.v2.moneyManagement.inboundTransferMandates.retrieve(
      'id_123'
    );
    expect(inboundTransferMandate).not.to.be.null;
  });

  it('test_v2_money_management_inbound_transfer_mandate_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/inbound_transfer_mandates/id_123/cancel',
        response:
          '{"object":"v2.money_management.inbound_transfer_mandate","created":"1970-01-12T21:42:34.472Z","credential":"credential","id":"obj_123","livemode":true,"status":"expired","status_details":{},"status_transitions":{},"type":"nz_becs","user_accepted_details":{}}',
      },
    ]);
    const inboundTransferMandate = await stripe.v2.moneyManagement.inboundTransferMandates.cancel(
      'id_123'
    );
    expect(inboundTransferMandate).not.to.be.null;
  });

  it('test_v2_money_management_outbound_payment_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/outbound_payments',
        response:
          '{"data":[{"object":"v2.money_management.outbound_payment","amount":{"currency":"USD","value":96},"cancelable":true,"created":"1970-01-12T21:42:34.472Z","from":{"debited":{"currency":"USD","value":55},"financial_account":"financial_account"},"id":"obj_123","livemode":true,"recipient_notification":{"setting":"configured"},"statement_descriptor":"statement_descriptor","status":"canceled","to":{"credited":{"currency":"USD","value":68},"recipient":"recipient"},"trace_id":{"status":"pending"}}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const outboundPayments = await stripe.v2.moneyManagement.outboundPayments.list();
    expect(outboundPayments).not.to.be.null;
  });

  it('test_v2_money_management_outbound_payment_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/outbound_payments',
        response:
          '{"object":"v2.money_management.outbound_payment","amount":{"currency":"USD","value":96},"cancelable":true,"created":"1970-01-12T21:42:34.472Z","from":{"debited":{"currency":"USD","value":55},"financial_account":"financial_account"},"id":"obj_123","livemode":true,"recipient_notification":{"setting":"configured"},"statement_descriptor":"statement_descriptor","status":"canceled","to":{"credited":{"currency":"USD","value":68},"recipient":"recipient"},"trace_id":{"status":"pending"}}',
      },
    ]);
    const outboundPayment = await stripe.v2.moneyManagement.outboundPayments.create(
      {
        amount: {
          value: 96,
          currency: 'USD',
        },
        from: {
          currency: 'usd',
          financial_account: 'financial_account',
        },
        to: {
          currency: 'usd',
          payout_method: 'payout_method',
          payout_method_options: {
            bank_account: {
              preferred_network_options: {
                ach: {
                  addenda: 'addenda',
                  submission: 'next_day',
                  transaction_purpose: 'payroll',
                },
              },
              preferred_networks: ['sepa_instant'],
            },
            check_send: {
              attachment_file: 'attachment_file',
              memo: 'memo',
              shipping_speed: 'priority',
              signature: 'signature',
            },
          },
          recipient: 'recipient',
        },
      }
    );
    expect(outboundPayment).not.to.be.null;
  });

  it('test_v2_money_management_outbound_payment_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/outbound_payments/id_123',
        response:
          '{"object":"v2.money_management.outbound_payment","amount":{"currency":"USD","value":96},"cancelable":true,"created":"1970-01-12T21:42:34.472Z","from":{"debited":{"currency":"USD","value":55},"financial_account":"financial_account"},"id":"obj_123","livemode":true,"recipient_notification":{"setting":"configured"},"statement_descriptor":"statement_descriptor","status":"canceled","to":{"credited":{"currency":"USD","value":68},"recipient":"recipient"},"trace_id":{"status":"pending"}}',
      },
    ]);
    const outboundPayment = await stripe.v2.moneyManagement.outboundPayments.retrieve(
      'id_123'
    );
    expect(outboundPayment).not.to.be.null;
  });

  it('test_v2_money_management_outbound_payment_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/outbound_payments/id_123/cancel',
        response:
          '{"object":"v2.money_management.outbound_payment","amount":{"currency":"USD","value":96},"cancelable":true,"created":"1970-01-12T21:42:34.472Z","from":{"debited":{"currency":"USD","value":55},"financial_account":"financial_account"},"id":"obj_123","livemode":true,"recipient_notification":{"setting":"configured"},"statement_descriptor":"statement_descriptor","status":"canceled","to":{"credited":{"currency":"USD","value":68},"recipient":"recipient"},"trace_id":{"status":"pending"}}',
      },
    ]);
    const outboundPayment = await stripe.v2.moneyManagement.outboundPayments.cancel(
      'id_123'
    );
    expect(outboundPayment).not.to.be.null;
  });

  it('test_v2_money_management_outbound_payment_quote_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/outbound_payment_quotes',
        response:
          '{"object":"v2.money_management.outbound_payment_quote","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","estimated_fees":[{"amount":{"currency":"USD","value":96},"type":"instant_payout_fee"}],"from":{"debited":{"currency":"USD","value":55},"financial_account":"financial_account"},"fx_quote":{"lock_duration":"five_minutes","lock_status":"active","rates":{"key":{"exchange_rate":"exchange_rate"}},"to_currency":"usd"},"id":"obj_123","livemode":true,"to":{"credited":{"currency":"USD","value":68},"payout_method":"payout_method","recipient":"recipient"}}',
      },
    ]);
    const outboundPaymentQuote = await stripe.v2.moneyManagement.outboundPaymentQuotes.create(
      {
        amount: {
          value: 96,
          currency: 'USD',
        },
        from: {
          currency: 'usd',
          financial_account: 'financial_account',
        },
        to: {
          currency: 'usd',
          payout_method: 'payout_method',
          payout_method_options: {
            bank_account: {
              preferred_network_options: {
                ach: {
                  addenda: 'addenda',
                  submission: 'next_day',
                  transaction_purpose: 'payroll',
                },
              },
              preferred_networks: ['sepa_instant'],
            },
          },
          recipient: 'recipient',
        },
      }
    );
    expect(outboundPaymentQuote).not.to.be.null;
  });

  it('test_v2_money_management_outbound_payment_quote_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/outbound_payment_quotes/id_123',
        response:
          '{"object":"v2.money_management.outbound_payment_quote","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","estimated_fees":[{"amount":{"currency":"USD","value":96},"type":"instant_payout_fee"}],"from":{"debited":{"currency":"USD","value":55},"financial_account":"financial_account"},"fx_quote":{"lock_duration":"five_minutes","lock_status":"active","rates":{"key":{"exchange_rate":"exchange_rate"}},"to_currency":"usd"},"id":"obj_123","livemode":true,"to":{"credited":{"currency":"USD","value":68},"payout_method":"payout_method","recipient":"recipient"}}',
      },
    ]);
    const outboundPaymentQuote = await stripe.v2.moneyManagement.outboundPaymentQuotes.retrieve(
      'id_123'
    );
    expect(outboundPaymentQuote).not.to.be.null;
  });

  it('test_v2_money_management_outbound_setup_intent_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/outbound_setup_intents',
        response:
          '{"data":[{"object":"v2.money_management.outbound_setup_intent","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"requires_payout_method","usage_intent":"payment"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const outboundSetupIntents = await stripe.v2.moneyManagement.outboundSetupIntents.list();
    expect(outboundSetupIntents).not.to.be.null;
  });

  it('test_v2_money_management_outbound_setup_intent_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/outbound_setup_intents',
        response:
          '{"object":"v2.money_management.outbound_setup_intent","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"requires_payout_method","usage_intent":"payment"}',
      },
    ]);
    const outboundSetupIntent = await stripe.v2.moneyManagement.outboundSetupIntents.create();
    expect(outboundSetupIntent).not.to.be.null;
  });

  it('test_v2_money_management_outbound_setup_intent_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path:
          '/v2/money_management/outbound_setup_intents/create_from_financial_connections',
        response:
          '{"object":"v2.money_management.outbound_setup_intent","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"requires_payout_method","usage_intent":"payment"}',
      },
    ]);
    const outboundSetupIntent = await stripe.v2.moneyManagement.outboundSetupIntents.createFromFinancialConnections();
    expect(outboundSetupIntent).not.to.be.null;
  });

  it('test_v2_money_management_outbound_setup_intent_post_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/outbound_setup_intents/create_from_token',
        response:
          '{"object":"v2.money_management.outbound_setup_intent","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"requires_payout_method","usage_intent":"payment"}',
      },
    ]);
    const outboundSetupIntent = await stripe.v2.moneyManagement.outboundSetupIntents.createFromToken(
      {
        token: 'token',
      }
    );
    expect(outboundSetupIntent).not.to.be.null;
  });

  it('test_v2_money_management_outbound_setup_intent_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/outbound_setup_intents/id_123',
        response:
          '{"object":"v2.money_management.outbound_setup_intent","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"requires_payout_method","usage_intent":"payment"}',
      },
    ]);
    const outboundSetupIntent = await stripe.v2.moneyManagement.outboundSetupIntents.retrieve(
      'id_123'
    );
    expect(outboundSetupIntent).not.to.be.null;
  });

  it('test_v2_money_management_outbound_setup_intent_post_4', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/outbound_setup_intents/id_123',
        response:
          '{"object":"v2.money_management.outbound_setup_intent","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"requires_payout_method","usage_intent":"payment"}',
      },
    ]);
    const outboundSetupIntent = await stripe.v2.moneyManagement.outboundSetupIntents.update(
      'id_123'
    );
    expect(outboundSetupIntent).not.to.be.null;
  });

  it('test_v2_money_management_outbound_setup_intent_post_5', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/outbound_setup_intents/id_123/cancel',
        response:
          '{"object":"v2.money_management.outbound_setup_intent","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"status":"requires_payout_method","usage_intent":"payment"}',
      },
    ]);
    const outboundSetupIntent = await stripe.v2.moneyManagement.outboundSetupIntents.cancel(
      'id_123'
    );
    expect(outboundSetupIntent).not.to.be.null;
  });

  it('test_v2_money_management_outbound_transfer_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/outbound_transfers',
        response:
          '{"data":[{"object":"v2.money_management.outbound_transfer","amount":{"currency":"USD","value":96},"cancelable":true,"created":"1970-01-12T21:42:34.472Z","from":{"debited":{"currency":"USD","value":55},"financial_account":"financial_account"},"id":"obj_123","livemode":true,"statement_descriptor":"statement_descriptor","status":"canceled","to":{"credited":{"currency":"USD","value":68},"payout_method":"payout_method"},"trace_id":{"status":"pending"}}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const outboundTransfers = await stripe.v2.moneyManagement.outboundTransfers.list();
    expect(outboundTransfers).not.to.be.null;
  });

  it('test_v2_money_management_outbound_transfer_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/outbound_transfers',
        response:
          '{"object":"v2.money_management.outbound_transfer","amount":{"currency":"USD","value":96},"cancelable":true,"created":"1970-01-12T21:42:34.472Z","from":{"debited":{"currency":"USD","value":55},"financial_account":"financial_account"},"id":"obj_123","livemode":true,"statement_descriptor":"statement_descriptor","status":"canceled","to":{"credited":{"currency":"USD","value":68},"payout_method":"payout_method"},"trace_id":{"status":"pending"}}',
      },
    ]);
    const outboundTransfer = await stripe.v2.moneyManagement.outboundTransfers.create(
      {
        amount: {
          value: 96,
          currency: 'USD',
        },
        from: {
          currency: 'usd',
          financial_account: 'financial_account',
        },
        to: {
          currency: 'usd',
          payout_method: 'payout_method',
          payout_method_options: {
            bank_account: {
              preferred_network_options: {
                ach: {
                  addenda: 'addenda',
                },
              },
              preferred_networks: ['sepa_instant'],
            },
          },
        },
      }
    );
    expect(outboundTransfer).not.to.be.null;
  });

  it('test_v2_money_management_outbound_transfer_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/outbound_transfers/id_123',
        response:
          '{"object":"v2.money_management.outbound_transfer","amount":{"currency":"USD","value":96},"cancelable":true,"created":"1970-01-12T21:42:34.472Z","from":{"debited":{"currency":"USD","value":55},"financial_account":"financial_account"},"id":"obj_123","livemode":true,"statement_descriptor":"statement_descriptor","status":"canceled","to":{"credited":{"currency":"USD","value":68},"payout_method":"payout_method"},"trace_id":{"status":"pending"}}',
      },
    ]);
    const outboundTransfer = await stripe.v2.moneyManagement.outboundTransfers.retrieve(
      'id_123'
    );
    expect(outboundTransfer).not.to.be.null;
  });

  it('test_v2_money_management_outbound_transfer_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/outbound_transfers/id_123/cancel',
        response:
          '{"object":"v2.money_management.outbound_transfer","amount":{"currency":"USD","value":96},"cancelable":true,"created":"1970-01-12T21:42:34.472Z","from":{"debited":{"currency":"USD","value":55},"financial_account":"financial_account"},"id":"obj_123","livemode":true,"statement_descriptor":"statement_descriptor","status":"canceled","to":{"credited":{"currency":"USD","value":68},"payout_method":"payout_method"},"trace_id":{"status":"pending"}}',
      },
    ]);
    const outboundTransfer = await stripe.v2.moneyManagement.outboundTransfers.cancel(
      'id_123'
    );
    expect(outboundTransfer).not.to.be.null;
  });

  it('test_v2_money_management_payout_intent_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/payout_intents',
        response:
          '{"data":[{"object":"v2.money_management.payout_intent","amount":{"currency":"USD","value":96},"confirmation_method":"manual","created":"1970-01-12T21:42:34.472Z","from":{"currency":"usd","financial_account":"financial_account"},"id":"obj_123","livemode":true,"status":"canceled","to":{}}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const payoutIntents = await stripe.v2.moneyManagement.payoutIntents.list();
    expect(payoutIntents).not.to.be.null;
  });

  it('test_v2_money_management_payout_intent_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/payout_intents',
        response:
          '{"object":"v2.money_management.payout_intent","amount":{"currency":"USD","value":96},"confirmation_method":"manual","created":"1970-01-12T21:42:34.472Z","from":{"currency":"usd","financial_account":"financial_account"},"id":"obj_123","livemode":true,"status":"canceled","to":{}}',
      },
    ]);
    const payoutIntent = await stripe.v2.moneyManagement.payoutIntents.create({
      amount: {
        value: 96,
        currency: 'USD',
      },
      from: {
        currency: 'usd',
        financial_account: 'financial_account',
      },
      to: {
        currency: 'usd',
        payout_method: 'payout_method',
        payout_method_options: {
          bank_account: {
            preferred_network_options: {
              ach: {
                addenda: 'addenda',
                submission: 'next_day',
                transaction_purpose: 'payroll',
              },
            },
            preferred_networks: ['sepa_instant'],
          },
          check_send: {
            attachment_file: 'attachment_file',
            memo: 'memo',
            shipping_speed: 'priority',
            signature: 'signature',
          },
        },
        recipient: 'recipient',
      },
    });
    expect(payoutIntent).not.to.be.null;
  });

  it('test_v2_money_management_payout_intent_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/payout_intents/id_123',
        response:
          '{"object":"v2.money_management.payout_intent","amount":{"currency":"USD","value":96},"confirmation_method":"manual","created":"1970-01-12T21:42:34.472Z","from":{"currency":"usd","financial_account":"financial_account"},"id":"obj_123","livemode":true,"status":"canceled","to":{}}',
      },
    ]);
    const payoutIntent = await stripe.v2.moneyManagement.payoutIntents.retrieve(
      'id_123'
    );
    expect(payoutIntent).not.to.be.null;
  });

  it('test_v2_money_management_payout_intent_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/payout_intents/id_123',
        response:
          '{"object":"v2.money_management.payout_intent","amount":{"currency":"USD","value":96},"confirmation_method":"manual","created":"1970-01-12T21:42:34.472Z","from":{"currency":"usd","financial_account":"financial_account"},"id":"obj_123","livemode":true,"status":"canceled","to":{}}',
      },
    ]);
    const payoutIntent = await stripe.v2.moneyManagement.payoutIntents.update(
      'id_123'
    );
    expect(payoutIntent).not.to.be.null;
  });

  it('test_v2_money_management_payout_intent_post_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/payout_intents/id_123/cancel',
        response:
          '{"object":"v2.money_management.payout_intent","amount":{"currency":"USD","value":96},"confirmation_method":"manual","created":"1970-01-12T21:42:34.472Z","from":{"currency":"usd","financial_account":"financial_account"},"id":"obj_123","livemode":true,"status":"canceled","to":{}}',
      },
    ]);
    const payoutIntent = await stripe.v2.moneyManagement.payoutIntents.cancel(
      'id_123'
    );
    expect(payoutIntent).not.to.be.null;
  });

  it('test_v2_money_management_payout_intent_post_4', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/payout_intents/id_123/confirm',
        response:
          '{"object":"v2.money_management.payout_intent","amount":{"currency":"USD","value":96},"confirmation_method":"manual","created":"1970-01-12T21:42:34.472Z","from":{"currency":"usd","financial_account":"financial_account"},"id":"obj_123","livemode":true,"status":"canceled","to":{}}',
      },
    ]);
    const payoutIntent = await stripe.v2.moneyManagement.payoutIntents.confirm(
      'id_123'
    );
    expect(payoutIntent).not.to.be.null;
  });

  it('test_v2_money_management_payout_intent_post_5', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/payout_intents/id_123/refresh_fx_quote',
        response:
          '{"object":"v2.money_management.payout_intent","amount":{"currency":"USD","value":96},"confirmation_method":"manual","created":"1970-01-12T21:42:34.472Z","from":{"currency":"usd","financial_account":"financial_account"},"id":"obj_123","livemode":true,"status":"canceled","to":{}}',
      },
    ]);
    const payoutIntent = await stripe.v2.moneyManagement.payoutIntents.refreshFxQuote(
      'id_123'
    );
    expect(payoutIntent).not.to.be.null;
  });

  it('test_v2_money_management_payout_intent_post_6', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path:
          '/v2/money_management/payout_intents/id_123/refresh_recipient_verification',
        response:
          '{"object":"v2.money_management.payout_intent","amount":{"currency":"USD","value":96},"confirmation_method":"manual","created":"1970-01-12T21:42:34.472Z","from":{"currency":"usd","financial_account":"financial_account"},"id":"obj_123","livemode":true,"status":"canceled","to":{}}',
      },
    ]);
    const payoutIntent = await stripe.v2.moneyManagement.payoutIntents.refreshRecipientVerification(
      'id_123'
    );
    expect(payoutIntent).not.to.be.null;
  });

  it('test_v2_money_management_payout_method_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/payout_methods',
        response:
          '{"data":[{"object":"v2.money_management.payout_method","archived":true,"available_payout_speeds":["standard"],"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"restricted":true,"type":"check_send","usage_status":{"payments":"invalid","transfers":"invalid"}}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const payoutMethods = await stripe.v2.moneyManagement.payoutMethods.list();
    expect(payoutMethods).not.to.be.null;
  });

  it('test_v2_money_management_payout_method_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/payout_methods/id_123',
        response:
          '{"object":"v2.money_management.payout_method","archived":true,"available_payout_speeds":["standard"],"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"restricted":true,"type":"check_send","usage_status":{"payments":"invalid","transfers":"invalid"}}',
      },
    ]);
    const payoutMethod = await stripe.v2.moneyManagement.payoutMethods.retrieve(
      'id_123'
    );
    expect(payoutMethod).not.to.be.null;
  });

  it('test_v2_money_management_payout_method_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/payout_methods/id_123/archive',
        response:
          '{"object":"v2.money_management.payout_method","archived":true,"available_payout_speeds":["standard"],"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"restricted":true,"type":"check_send","usage_status":{"payments":"invalid","transfers":"invalid"}}',
      },
    ]);
    const payoutMethod = await stripe.v2.moneyManagement.payoutMethods.archive(
      'id_123'
    );
    expect(payoutMethod).not.to.be.null;
  });

  it('test_v2_money_management_payout_method_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/payout_methods/id_123/disable',
        response:
          '{"object":"v2.money_management.payout_method","archived":true,"available_payout_speeds":["standard"],"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"restricted":true,"type":"check_send","usage_status":{"payments":"invalid","transfers":"invalid"}}',
      },
    ]);
    const payoutMethod = await stripe.v2.moneyManagement.payoutMethods.disable(
      'id_123'
    );
    expect(payoutMethod).not.to.be.null;
  });

  it('test_v2_money_management_payout_method_post_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/payout_methods/id_123/unarchive',
        response:
          '{"object":"v2.money_management.payout_method","archived":true,"available_payout_speeds":["standard"],"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"restricted":true,"type":"check_send","usage_status":{"payments":"invalid","transfers":"invalid"}}',
      },
    ]);
    const payoutMethod = await stripe.v2.moneyManagement.payoutMethods.unarchive(
      'id_123'
    );
    expect(payoutMethod).not.to.be.null;
  });

  it('test_v2_money_management_received_credit_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/received_credits',
        response:
          '{"data":[{"object":"v2.money_management.received_credit","amount":{"currency":"USD","value":96},"amount_received":{"currency":"USD","value":60},"created":"1970-01-12T21:42:34.472Z","financial_account":"financial_account","id":"obj_123","livemode":true,"status":"returned","type":"crypto_wallet_transfer"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const receivedCredits = await stripe.v2.moneyManagement.receivedCredits.list();
    expect(receivedCredits).not.to.be.null;
  });

  it('test_v2_money_management_received_credit_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/received_credits/id_123',
        response:
          '{"object":"v2.money_management.received_credit","amount":{"currency":"USD","value":96},"amount_received":{"currency":"USD","value":60},"created":"1970-01-12T21:42:34.472Z","financial_account":"financial_account","id":"obj_123","livemode":true,"status":"returned","type":"crypto_wallet_transfer"}',
      },
    ]);
    const receivedCredit = await stripe.v2.moneyManagement.receivedCredits.retrieve(
      'id_123'
    );
    expect(receivedCredit).not.to.be.null;
  });

  it('test_v2_money_management_received_debit_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/received_debits',
        response:
          '{"data":[{"object":"v2.money_management.received_debit","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","disputed":true,"financial_account":"financial_account","id":"obj_123","livemode":true,"status":"canceled","type":"balance_transfer"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const receivedDebits = await stripe.v2.moneyManagement.receivedDebits.list();
    expect(receivedDebits).not.to.be.null;
  });

  it('test_v2_money_management_received_debit_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/received_debits/id_123',
        response:
          '{"object":"v2.money_management.received_debit","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","disputed":true,"financial_account":"financial_account","id":"obj_123","livemode":true,"status":"canceled","type":"balance_transfer"}',
      },
    ]);
    const receivedDebit = await stripe.v2.moneyManagement.receivedDebits.retrieve(
      'id_123'
    );
    expect(receivedDebit).not.to.be.null;
  });

  it('test_v2_money_management_received_debit_mandate_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/received_debit_mandates',
        response:
          '{"data":[{"object":"v2.money_management.received_debit_mandate","created":"1970-01-12T21:42:34.472Z","currency":"usd","financial_account":"financial_account","id":"obj_123","livemode":true,"status":"expired","type":"bank_transfer"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const receivedDebitMandates = await stripe.v2.moneyManagement.receivedDebitMandates.list();
    expect(receivedDebitMandates).not.to.be.null;
  });

  it('test_v2_money_management_received_debit_mandate_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/received_debit_mandates/id_123',
        response:
          '{"object":"v2.money_management.received_debit_mandate","created":"1970-01-12T21:42:34.472Z","currency":"usd","financial_account":"financial_account","id":"obj_123","livemode":true,"status":"expired","type":"bank_transfer"}',
      },
    ]);
    const receivedDebitMandate = await stripe.v2.moneyManagement.receivedDebitMandates.retrieve(
      'id_123'
    );
    expect(receivedDebitMandate).not.to.be.null;
  });

  it('test_v2_money_management_received_debit_mandate_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/received_debit_mandates/id_123/cancel',
        response:
          '{"object":"v2.money_management.received_debit_mandate","created":"1970-01-12T21:42:34.472Z","currency":"usd","financial_account":"financial_account","id":"obj_123","livemode":true,"status":"expired","type":"bank_transfer"}',
      },
    ]);
    const receivedDebitMandate = await stripe.v2.moneyManagement.receivedDebitMandates.cancel(
      'id_123'
    );
    expect(receivedDebitMandate).not.to.be.null;
  });

  it('test_v2_money_management_recipient_verification_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/recipient_verifications',
        response:
          '{"object":"v2.money_management.recipient_verification","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"match_result":"unavailable","match_result_details":{"message":"message","provided_name":"provided_name"},"payout_method":"payout_method","status":"acknowledged","verification_type":"confirmation_of_payee"}',
      },
    ]);
    const recipientVerification = await stripe.v2.moneyManagement.recipientVerifications.create(
      {
        payout_method: 'payout_method',
      }
    );
    expect(recipientVerification).not.to.be.null;
  });

  it('test_v2_money_management_recipient_verification_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/recipient_verifications/id_123',
        response:
          '{"object":"v2.money_management.recipient_verification","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"match_result":"unavailable","match_result_details":{"message":"message","provided_name":"provided_name"},"payout_method":"payout_method","status":"acknowledged","verification_type":"confirmation_of_payee"}',
      },
    ]);
    const recipientVerification = await stripe.v2.moneyManagement.recipientVerifications.retrieve(
      'id_123'
    );
    expect(recipientVerification).not.to.be.null;
  });

  it('test_v2_money_management_recipient_verification_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/recipient_verifications/id_123/acknowledge',
        response:
          '{"object":"v2.money_management.recipient_verification","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"match_result":"unavailable","match_result_details":{"message":"message","provided_name":"provided_name"},"payout_method":"payout_method","status":"acknowledged","verification_type":"confirmation_of_payee"}',
      },
    ]);
    const recipientVerification = await stripe.v2.moneyManagement.recipientVerifications.acknowledge(
      'id_123'
    );
    expect(recipientVerification).not.to.be.null;
  });

  it('test_v2_money_management_reward_program_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/reward_programs',
        response:
          '{"data":[{"object":"v2.money_management.reward_program","created":"1970-01-12T21:42:34.472Z","fulfilled_by":"application","id":"obj_123","livemode":true,"name":"name","status":"active"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const rewardPrograms = await stripe.v2.moneyManagement.rewardPrograms.list();
    expect(rewardPrograms).not.to.be.null;
  });

  it('test_v2_money_management_reward_program_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/reward_programs',
        response:
          '{"object":"v2.money_management.reward_program","created":"1970-01-12T21:42:34.472Z","fulfilled_by":"application","id":"obj_123","livemode":true,"name":"name","status":"active"}',
      },
    ]);
    const rewardProgram = await stripe.v2.moneyManagement.rewardPrograms.create(
      {
        fulfilled_by: 'application',
        name: 'name',
      }
    );
    expect(rewardProgram).not.to.be.null;
  });

  it('test_v2_money_management_reward_program_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/reward_programs/id_123',
        response:
          '{"object":"v2.money_management.reward_program","created":"1970-01-12T21:42:34.472Z","fulfilled_by":"application","id":"obj_123","livemode":true,"name":"name","status":"active"}',
      },
    ]);
    const rewardProgram = await stripe.v2.moneyManagement.rewardPrograms.retrieve(
      'id_123'
    );
    expect(rewardProgram).not.to.be.null;
  });

  it('test_v2_money_management_reward_program_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/reward_programs/id_123',
        response:
          '{"object":"v2.money_management.reward_program","created":"1970-01-12T21:42:34.472Z","fulfilled_by":"application","id":"obj_123","livemode":true,"name":"name","status":"active"}',
      },
    ]);
    const rewardProgram = await stripe.v2.moneyManagement.rewardPrograms.update(
      'id_123'
    );
    expect(rewardProgram).not.to.be.null;
  });

  it('test_v2_money_management_reward_program_post_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/reward_programs/id_123/activate',
        response:
          '{"object":"v2.money_management.reward_program","created":"1970-01-12T21:42:34.472Z","fulfilled_by":"application","id":"obj_123","livemode":true,"name":"name","status":"active"}',
      },
    ]);
    const rewardProgram = await stripe.v2.moneyManagement.rewardPrograms.activate(
      'id_123'
    );
    expect(rewardProgram).not.to.be.null;
  });

  it('test_v2_money_management_reward_program_post_4', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/reward_programs/id_123/deactivate',
        response:
          '{"object":"v2.money_management.reward_program","created":"1970-01-12T21:42:34.472Z","fulfilled_by":"application","id":"obj_123","livemode":true,"name":"name","status":"active"}',
      },
    ]);
    const rewardProgram = await stripe.v2.moneyManagement.rewardPrograms.deactivate(
      'id_123'
    );
    expect(rewardProgram).not.to.be.null;
  });

  it('test_v2_money_management_reward_programs_rule_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path:
          '/v2/money_management/reward_programs/reward_program_id_123/rules',
        response:
          '{"data":[{"object":"v2.money_management.reward_program_rule","condition":{},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"name":"name","reward":{"cashback":{"rate":"2328725.3333333335"}},"reward_program":"reward_program","status":"active"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const rewardProgramRules = await stripe.v2.moneyManagement.rewardPrograms.rules.list(
      'reward_program_id_123'
    );
    expect(rewardProgramRules).not.to.be.null;
  });

  it('test_v2_money_management_reward_programs_rule_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path:
          '/v2/money_management/reward_programs/reward_program_id_123/rules',
        response:
          '{"object":"v2.money_management.reward_program_rule","condition":{},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"name":"name","reward":{"cashback":{"rate":"2328725.3333333335"}},"reward_program":"reward_program","status":"active"}',
      },
    ]);
    const rewardProgramRule = await stripe.v2.moneyManagement.rewardPrograms.rules.create(
      'reward_program_id_123',
      {
        name: 'name',
        reward: {
          cashback: {
            rate: Decimal.from('2328725.3333333335'),
          },
        },
      }
    );
    expect(rewardProgramRule).not.to.be.null;
  });

  it('test_v2_money_management_reward_programs_rule_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path:
          '/v2/money_management/reward_programs/reward_program_id_123/rules/id_123',
        response:
          '{"object":"v2.money_management.reward_program_rule","condition":{},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"name":"name","reward":{"cashback":{"rate":"2328725.3333333335"}},"reward_program":"reward_program","status":"active"}',
      },
    ]);
    const rewardProgramRule = await stripe.v2.moneyManagement.rewardPrograms.rules.retrieve(
      'reward_program_id_123',
      'id_123'
    );
    expect(rewardProgramRule).not.to.be.null;
  });

  it('test_v2_money_management_reward_programs_rule_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path:
          '/v2/money_management/reward_programs/reward_program_id_123/rules/id_123',
        response:
          '{"object":"v2.money_management.reward_program_rule","condition":{},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"name":"name","reward":{"cashback":{"rate":"2328725.3333333335"}},"reward_program":"reward_program","status":"active"}',
      },
    ]);
    const rewardProgramRule = await stripe.v2.moneyManagement.rewardPrograms.rules.update(
      'reward_program_id_123',
      'id_123'
    );
    expect(rewardProgramRule).not.to.be.null;
  });

  it('test_v2_money_management_reward_programs_rule_post_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path:
          '/v2/money_management/reward_programs/reward_program_id_123/rules/id_123/activate',
        response:
          '{"object":"v2.money_management.reward_program_rule","condition":{},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"name":"name","reward":{"cashback":{"rate":"2328725.3333333335"}},"reward_program":"reward_program","status":"active"}',
      },
    ]);
    const rewardProgramRule = await stripe.v2.moneyManagement.rewardPrograms.rules.activate(
      'reward_program_id_123',
      'id_123'
    );
    expect(rewardProgramRule).not.to.be.null;
  });

  it('test_v2_money_management_reward_programs_rule_post_4', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path:
          '/v2/money_management/reward_programs/reward_program_id_123/rules/id_123/deactivate',
        response:
          '{"object":"v2.money_management.reward_program_rule","condition":{},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"name":"name","reward":{"cashback":{"rate":"2328725.3333333335"}},"reward_program":"reward_program","status":"active"}',
      },
    ]);
    const rewardProgramRule = await stripe.v2.moneyManagement.rewardPrograms.rules.deactivate(
      'reward_program_id_123',
      'id_123'
    );
    expect(rewardProgramRule).not.to.be.null;
  });

  it('test_v2_money_management_reward_program_enrollment_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/reward_program_enrollments',
        response:
          '{"data":[{"object":"v2.money_management.reward_program_enrollment","account":"account","card_spend":{"issuer_program":"issuer_program"},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"reward_program":"reward_program","status":"active"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const rewardProgramEnrollments = await stripe.v2.moneyManagement.rewardProgramEnrollments.list();
    expect(rewardProgramEnrollments).not.to.be.null;
  });

  it('test_v2_money_management_reward_program_enrollment_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/reward_program_enrollments',
        response:
          '{"object":"v2.money_management.reward_program_enrollment","account":"account","card_spend":{"issuer_program":"issuer_program"},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"reward_program":"reward_program","status":"active"}',
      },
    ]);
    const rewardProgramEnrollment = await stripe.v2.moneyManagement.rewardProgramEnrollments.create(
      {
        account: 'account',
        card_spend: {
          issuer_program: 'issuer_program',
        },
        reward_program: 'reward_program',
      }
    );
    expect(rewardProgramEnrollment).not.to.be.null;
  });

  it('test_v2_money_management_reward_program_enrollment_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/reward_program_enrollments/id_123',
        response:
          '{"object":"v2.money_management.reward_program_enrollment","account":"account","card_spend":{"issuer_program":"issuer_program"},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"reward_program":"reward_program","status":"active"}',
      },
    ]);
    const rewardProgramEnrollment = await stripe.v2.moneyManagement.rewardProgramEnrollments.retrieve(
      'id_123'
    );
    expect(rewardProgramEnrollment).not.to.be.null;
  });

  it('test_v2_money_management_reward_program_enrollment_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/reward_program_enrollments/id_123/activate',
        response:
          '{"object":"v2.money_management.reward_program_enrollment","account":"account","card_spend":{"issuer_program":"issuer_program"},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"reward_program":"reward_program","status":"active"}',
      },
    ]);
    const rewardProgramEnrollment = await stripe.v2.moneyManagement.rewardProgramEnrollments.activate(
      'id_123'
    );
    expect(rewardProgramEnrollment).not.to.be.null;
  });

  it('test_v2_money_management_reward_program_enrollment_post_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path:
          '/v2/money_management/reward_program_enrollments/id_123/deactivate',
        response:
          '{"object":"v2.money_management.reward_program_enrollment","account":"account","card_spend":{"issuer_program":"issuer_program"},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"reward_program":"reward_program","status":"active"}',
      },
    ]);
    const rewardProgramEnrollment = await stripe.v2.moneyManagement.rewardProgramEnrollments.deactivate(
      'id_123'
    );
    expect(rewardProgramEnrollment).not.to.be.null;
  });

  it('test_v2_money_management_spending_mandate_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/spending_mandates',
        response:
          '{"data":[{"object":"v2.money_management.spending_mandate","created":"1970-01-12T21:42:34.472Z","currency":"usd","financial_account":"financial_account","id":"obj_123","livemode":true,"status":"expired","type":"bank_transfer"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const spendingMandates = await stripe.v2.moneyManagement.spendingMandates.list();
    expect(spendingMandates).not.to.be.null;
  });

  it('test_v2_money_management_spending_mandate_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/spending_mandates',
        response:
          '{"object":"v2.money_management.spending_mandate","created":"1970-01-12T21:42:34.472Z","currency":"usd","financial_account":"financial_account","id":"obj_123","livemode":true,"status":"expired","type":"bank_transfer"}',
      },
    ]);
    const spendingMandate = await stripe.v2.moneyManagement.spendingMandates.create(
      {
        financial_account: 'financial_account',
        type: 'bank_transfer',
      }
    );
    expect(spendingMandate).not.to.be.null;
  });

  it('test_v2_money_management_spending_mandate_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/spending_mandates/id_123',
        response:
          '{"object":"v2.money_management.spending_mandate","created":"1970-01-12T21:42:34.472Z","currency":"usd","financial_account":"financial_account","id":"obj_123","livemode":true,"status":"expired","type":"bank_transfer"}',
      },
    ]);
    const spendingMandate = await stripe.v2.moneyManagement.spendingMandates.retrieve(
      'id_123'
    );
    expect(spendingMandate).not.to.be.null;
  });

  it('test_v2_money_management_spending_mandate_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/spending_mandates/id_123',
        response:
          '{"object":"v2.money_management.spending_mandate","created":"1970-01-12T21:42:34.472Z","currency":"usd","financial_account":"financial_account","id":"obj_123","livemode":true,"status":"expired","type":"bank_transfer"}',
      },
    ]);
    const spendingMandate = await stripe.v2.moneyManagement.spendingMandates.update(
      'id_123'
    );
    expect(spendingMandate).not.to.be.null;
  });

  it('test_v2_money_management_spending_mandate_post_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/spending_mandates/id_123/cancel',
        response:
          '{"object":"v2.money_management.spending_mandate","created":"1970-01-12T21:42:34.472Z","currency":"usd","financial_account":"financial_account","id":"obj_123","livemode":true,"status":"expired","type":"bank_transfer"}',
      },
    ]);
    const spendingMandate = await stripe.v2.moneyManagement.spendingMandates.cancel(
      'id_123'
    );
    expect(spendingMandate).not.to.be.null;
  });

  it('test_v2_money_management_test_helper_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/test_helpers/earned_credits',
        response:
          '{"object":"v2.money_management.earned_credit_simulation","livemode":true,"status":"accepted"}',
      },
    ]);
    const earnedCreditSimulation = await stripe.v2.moneyManagement.testHelpers.earnedCredits(
      {
        amount: {
          value: 96,
          currency: 'USD',
        },
        financial_account: 'financial_account',
        type: 'interest',
      }
    );
    expect(earnedCreditSimulation).not.to.be.null;
  });

  it('test_v2_money_management_test_helpers_financial_address_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path:
          '/v2/money_management/test_helpers/financial_addresses/id_123/credit',
        response:
          '{"object":"v2.money_management.financial_address_credit_simulation","livemode":true,"status":"status"}',
      },
    ]);
    const financialAddressCreditSimulation = await stripe.v2.moneyManagement.testHelpers.financialAddresses.credit(
      'id_123',
      {
        amount: {
          value: 96,
          currency: 'USD',
        },
        network: 'fedwire',
      }
    );
    expect(financialAddressCreditSimulation).not.to.be.null;
  });

  it('test_v2_money_management_test_helpers_financial_address_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path:
          '/v2/money_management/test_helpers/financial_addresses/id_123/debit',
        response:
          '{"object":"v2.money_management.financial_address_debit_simulation","livemode":true,"status":"status"}',
      },
    ]);
    const financialAddressDebitSimulation = await stripe.v2.moneyManagement.testHelpers.financialAddresses.debit(
      'id_123',
      {
        amount: {
          value: 96,
          currency: 'USD',
        },
        network: 'sepa',
      }
    );
    expect(financialAddressDebitSimulation).not.to.be.null;
  });

  it('test_v2_money_management_test_helpers_financial_address_post_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path:
          '/v2/money_management/test_helpers/financial_addresses/id_123/generate_microdeposits',
        response:
          '{"object":"v2.money_management.financial_address_generated_microdeposits","amounts":[{"currency":"USD","value":1}],"livemode":true,"status":"accepted"}',
      },
    ]);
    const financialAddressGeneratedMicrodeposits = await stripe.v2.moneyManagement.testHelpers.financialAddresses.generateMicrodeposits(
      'id_123'
    );
    expect(financialAddressGeneratedMicrodeposits).not.to.be.null;
  });

  it('test_v2_money_management_transaction_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/transactions',
        response:
          '{"data":[{"object":"v2.money_management.transaction","amount":{"currency":"USD","value":96},"balance_impact":{"available":{"currency":"USD","value":35},"inbound_pending":{"currency":"USD","value":11},"outbound_pending":{"currency":"USD","value":60}},"category":"platform_earning_refund","created":"1970-01-12T21:42:34.472Z","financial_account":"financial_account","id":"obj_123","livemode":true,"regulatory_receipt":{"status":"pending"},"status":"pending","status_transitions":{}}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const transactions = await stripe.v2.moneyManagement.transactions.list();
    expect(transactions).not.to.be.null;
  });

  it('test_v2_money_management_transaction_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/transactions/id_123',
        response:
          '{"object":"v2.money_management.transaction","amount":{"currency":"USD","value":96},"balance_impact":{"available":{"currency":"USD","value":35},"inbound_pending":{"currency":"USD","value":11},"outbound_pending":{"currency":"USD","value":60}},"category":"platform_earning_refund","created":"1970-01-12T21:42:34.472Z","financial_account":"financial_account","id":"obj_123","livemode":true,"regulatory_receipt":{"status":"pending"},"status":"pending","status_transitions":{}}',
      },
    ]);
    const transaction = await stripe.v2.moneyManagement.transactions.retrieve(
      'id_123'
    );
    expect(transaction).not.to.be.null;
  });

  it('test_v2_money_management_transaction_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/money_management/transactions/id_123',
        response:
          '{"object":"v2.money_management.transaction","amount":{"currency":"USD","value":96},"balance_impact":{"available":{"currency":"USD","value":35},"inbound_pending":{"currency":"USD","value":11},"outbound_pending":{"currency":"USD","value":60}},"category":"platform_earning_refund","created":"1970-01-12T21:42:34.472Z","financial_account":"financial_account","id":"obj_123","livemode":true,"regulatory_receipt":{"status":"pending"},"status":"pending","status_transitions":{}}',
      },
    ]);
    const transaction = await stripe.v2.moneyManagement.transactions.update(
      'id_123'
    );
    expect(transaction).not.to.be.null;
  });

  it('test_v2_money_management_transaction_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path:
          '/v2/money_management/transactions/id_123/refresh_regulatory_receipt',
        response:
          '{"object":"v2.money_management.transaction","amount":{"currency":"USD","value":96},"balance_impact":{"available":{"currency":"USD","value":35},"inbound_pending":{"currency":"USD","value":11},"outbound_pending":{"currency":"USD","value":60}},"category":"platform_earning_refund","created":"1970-01-12T21:42:34.472Z","financial_account":"financial_account","id":"obj_123","livemode":true,"regulatory_receipt":{"status":"pending"},"status":"pending","status_transitions":{}}',
      },
    ]);
    const transaction = await stripe.v2.moneyManagement.transactions.refreshRegulatoryReceipt(
      'id_123'
    );
    expect(transaction).not.to.be.null;
  });

  it('test_v2_money_management_transaction_entry_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/transaction_entries',
        response:
          '{"data":[{"object":"v2.money_management.transaction_entry","balance_impact":{"available":{"currency":"USD","value":35},"inbound_pending":{"currency":"USD","value":11},"outbound_pending":{"currency":"USD","value":60}},"created":"1970-01-12T21:42:34.472Z","effective_at":"1970-01-03T20:38:28.043Z","id":"obj_123","livemode":true,"transaction":"transaction","transaction_details":{"category":"platform_earning_refund","financial_account":"financial_account"}}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const transactionEntries = await stripe.v2.moneyManagement.transactionEntries.list();
    expect(transactionEntries).not.to.be.null;
  });

  it('test_v2_money_management_transaction_entry_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/money_management/transaction_entries/id_123',
        response:
          '{"object":"v2.money_management.transaction_entry","balance_impact":{"available":{"currency":"USD","value":35},"inbound_pending":{"currency":"USD","value":11},"outbound_pending":{"currency":"USD","value":60}},"created":"1970-01-12T21:42:34.472Z","effective_at":"1970-01-03T20:38:28.043Z","id":"obj_123","livemode":true,"transaction":"transaction","transaction_details":{"category":"platform_earning_refund","financial_account":"financial_account"}}',
      },
    ]);
    const transactionEntry = await stripe.v2.moneyManagement.transactionEntries.retrieve(
      'id_123'
    );
    expect(transactionEntry).not.to.be.null;
  });

  it('test_v2_network_business_profile_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/network/business_profiles/me',
        response:
          '{"object":"v2.network.business_profile","display_name":"display_name","id":"obj_123","livemode":true,"username":"username"}',
      },
    ]);
    const businessProfile = await stripe.v2.network.businessProfiles.me();
    expect(businessProfile).not.to.be.null;
  });

  it('test_v2_network_business_profile_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/network/business_profiles/id_123',
        response:
          '{"object":"v2.network.business_profile","display_name":"display_name","id":"obj_123","livemode":true,"username":"username"}',
      },
    ]);
    const businessProfile = await stripe.v2.network.businessProfiles.retrieve(
      'id_123'
    );
    expect(businessProfile).not.to.be.null;
  });

  it('test_v2_orchestrated_commerce_agreement_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/orchestrated_commerce/agreements',
        response:
          '{"data":[{"object":"v2.orchestrated_commerce.agreement","created":"1970-01-12T21:42:34.472Z","id":"obj_123","initiated_by":"seller","livemode":true,"orchestrator_details":{"name":"name","network_business_profile":"network_business_profile"},"seller_details":{"network_business_profile":"network_business_profile"},"status":"partially_confirmed","status_transitions":{}}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const agreements = await stripe.v2.orchestratedCommerce.agreements.list();
    expect(agreements).not.to.be.null;
  });

  it('test_v2_orchestrated_commerce_agreement_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/orchestrated_commerce/agreements',
        response:
          '{"object":"v2.orchestrated_commerce.agreement","created":"1970-01-12T21:42:34.472Z","id":"obj_123","initiated_by":"seller","livemode":true,"orchestrator_details":{"name":"name","network_business_profile":"network_business_profile"},"seller_details":{"network_business_profile":"network_business_profile"},"status":"partially_confirmed","status_transitions":{}}',
      },
    ]);
    const agreement = await stripe.v2.orchestratedCommerce.agreements.create({
      orchestrator: 'orchestrator',
    });
    expect(agreement).not.to.be.null;
  });

  it('test_v2_orchestrated_commerce_agreement_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/orchestrated_commerce/agreements/id_123',
        response:
          '{"object":"v2.orchestrated_commerce.agreement","created":"1970-01-12T21:42:34.472Z","id":"obj_123","initiated_by":"seller","livemode":true,"orchestrator_details":{"name":"name","network_business_profile":"network_business_profile"},"seller_details":{"network_business_profile":"network_business_profile"},"status":"partially_confirmed","status_transitions":{}}',
      },
    ]);
    const agreement = await stripe.v2.orchestratedCommerce.agreements.retrieve(
      'id_123'
    );
    expect(agreement).not.to.be.null;
  });

  it('test_v2_orchestrated_commerce_agreement_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/orchestrated_commerce/agreements/id_123/confirm',
        response:
          '{"object":"v2.orchestrated_commerce.agreement","created":"1970-01-12T21:42:34.472Z","id":"obj_123","initiated_by":"seller","livemode":true,"orchestrator_details":{"name":"name","network_business_profile":"network_business_profile"},"seller_details":{"network_business_profile":"network_business_profile"},"status":"partially_confirmed","status_transitions":{}}',
      },
    ]);
    const agreement = await stripe.v2.orchestratedCommerce.agreements.confirm(
      'id_123'
    );
    expect(agreement).not.to.be.null;
  });

  it('test_v2_orchestrated_commerce_agreement_post_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/orchestrated_commerce/agreements/id_123/terminate',
        response:
          '{"object":"v2.orchestrated_commerce.agreement","created":"1970-01-12T21:42:34.472Z","id":"obj_123","initiated_by":"seller","livemode":true,"orchestrator_details":{"name":"name","network_business_profile":"network_business_profile"},"seller_details":{"network_business_profile":"network_business_profile"},"status":"partially_confirmed","status_transitions":{}}',
      },
    ]);
    const agreement = await stripe.v2.orchestratedCommerce.agreements.terminate(
      'id_123'
    );
    expect(agreement).not.to.be.null;
  });

  it('test_v2_payments_off_session_payment_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/payments/off_session_payments',
        response:
          '{"data":[{"object":"v2.payments.off_session_payment","amount_total":{"currency":"USD","value":93},"created":"1970-01-12T21:42:34.472Z","currency":"usd","id":"obj_123","livemode":true,"metadata":{"key":"metadata"},"payment_method":"payment_method","payments_orchestration":{"enabled":true},"retries":{"attempts":542738246,"enabled":true},"status":"paused"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const offSessionPayments = await stripe.v2.payments.offSessionPayments.list();
    expect(offSessionPayments).not.to.be.null;
  });

  it('test_v2_payments_off_session_payment_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/payments/off_session_payments',
        response:
          '{"object":"v2.payments.off_session_payment","amount_total":{"currency":"USD","value":93},"created":"1970-01-12T21:42:34.472Z","currency":"usd","id":"obj_123","livemode":true,"metadata":{"key":"metadata"},"payment_method":"payment_method","payments_orchestration":{"enabled":true},"retries":{"attempts":542738246,"enabled":true},"status":"paused"}',
      },
    ]);
    const offSessionPayment = await stripe.v2.payments.offSessionPayments.create(
      {
        retries: {
          enabled: true,
          retry_policy: 'retry_policy',
        },
      }
    );
    expect(offSessionPayment).not.to.be.null;
  });

  it('test_v2_payments_off_session_payment_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/payments/off_session_payments/id_123',
        response:
          '{"object":"v2.payments.off_session_payment","amount_total":{"currency":"USD","value":93},"created":"1970-01-12T21:42:34.472Z","currency":"usd","id":"obj_123","livemode":true,"metadata":{"key":"metadata"},"payment_method":"payment_method","payments_orchestration":{"enabled":true},"retries":{"attempts":542738246,"enabled":true},"status":"paused"}',
      },
    ]);
    const offSessionPayment = await stripe.v2.payments.offSessionPayments.retrieve(
      'id_123'
    );
    expect(offSessionPayment).not.to.be.null;
  });

  it('test_v2_payments_off_session_payment_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/payments/off_session_payments/id_123',
        response:
          '{"object":"v2.payments.off_session_payment","amount_total":{"currency":"USD","value":93},"created":"1970-01-12T21:42:34.472Z","currency":"usd","id":"obj_123","livemode":true,"metadata":{"key":"metadata"},"payment_method":"payment_method","payments_orchestration":{"enabled":true},"retries":{"attempts":542738246,"enabled":true},"status":"paused"}',
      },
    ]);
    const offSessionPayment = await stripe.v2.payments.offSessionPayments.update(
      'id_123'
    );
    expect(offSessionPayment).not.to.be.null;
  });

  it('test_v2_payments_off_session_payment_post_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/payments/off_session_payments/id_123/cancel',
        response:
          '{"object":"v2.payments.off_session_payment","amount_total":{"currency":"USD","value":93},"created":"1970-01-12T21:42:34.472Z","currency":"usd","id":"obj_123","livemode":true,"metadata":{"key":"metadata"},"payment_method":"payment_method","payments_orchestration":{"enabled":true},"retries":{"attempts":542738246,"enabled":true},"status":"paused"}',
      },
    ]);
    const offSessionPayment = await stripe.v2.payments.offSessionPayments.cancel(
      'id_123'
    );
    expect(offSessionPayment).not.to.be.null;
  });

  it('test_v2_payments_off_session_payment_post_4', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/payments/off_session_payments/id_123/pause',
        response:
          '{"object":"v2.payments.off_session_payment","amount_total":{"currency":"USD","value":93},"created":"1970-01-12T21:42:34.472Z","currency":"usd","id":"obj_123","livemode":true,"metadata":{"key":"metadata"},"payment_method":"payment_method","payments_orchestration":{"enabled":true},"retries":{"attempts":542738246,"enabled":true},"status":"paused"}',
      },
    ]);
    const offSessionPayment = await stripe.v2.payments.offSessionPayments.pause(
      'id_123'
    );
    expect(offSessionPayment).not.to.be.null;
  });

  it('test_v2_payments_off_session_payment_post_5', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/payments/off_session_payments/id_123/resume',
        response:
          '{"object":"v2.payments.off_session_payment","amount_total":{"currency":"USD","value":93},"created":"1970-01-12T21:42:34.472Z","currency":"usd","id":"obj_123","livemode":true,"metadata":{"key":"metadata"},"payment_method":"payment_method","payments_orchestration":{"enabled":true},"retries":{"attempts":542738246,"enabled":true},"status":"paused"}',
      },
    ]);
    const offSessionPayment = await stripe.v2.payments.offSessionPayments.resume(
      'id_123'
    );
    expect(offSessionPayment).not.to.be.null;
  });

  it('test_v2_payments_settlement_allocation_intent_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/payments/settlement_allocation_intents',
        response:
          '{"data":[{"object":"v2.payments.settlement_allocation_intent","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","expected_settlement_date":"1970-01-22T14:14:13.629Z","financial_account":"financial_account","id":"obj_123","linked_credits":["linked_credits"],"livemode":true,"reference":"reference","status":"canceled"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const settlementAllocationIntents = await stripe.v2.payments.settlementAllocationIntents.list();
    expect(settlementAllocationIntents).not.to.be.null;
  });

  it('test_v2_payments_settlement_allocation_intent_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/payments/settlement_allocation_intents',
        response:
          '{"object":"v2.payments.settlement_allocation_intent","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","expected_settlement_date":"1970-01-22T14:14:13.629Z","financial_account":"financial_account","id":"obj_123","linked_credits":["linked_credits"],"livemode":true,"reference":"reference","status":"canceled"}',
      },
    ]);
    const settlementAllocationIntent = await stripe.v2.payments.settlementAllocationIntents.create(
      {
        amount: {
          value: 96,
          currency: 'USD',
        },
        expected_settlement_date: '1970-01-22T14:14:13.629Z',
        financial_account: 'financial_account',
        reference: 'reference',
      }
    );
    expect(settlementAllocationIntent).not.to.be.null;
  });

  it('test_v2_payments_settlement_allocation_intent_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/payments/settlement_allocation_intents/id_123',
        response:
          '{"object":"v2.payments.settlement_allocation_intent","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","expected_settlement_date":"1970-01-22T14:14:13.629Z","financial_account":"financial_account","id":"obj_123","linked_credits":["linked_credits"],"livemode":true,"reference":"reference","status":"canceled"}',
      },
    ]);
    const settlementAllocationIntent = await stripe.v2.payments.settlementAllocationIntents.retrieve(
      'id_123'
    );
    expect(settlementAllocationIntent).not.to.be.null;
  });

  it('test_v2_payments_settlement_allocation_intent_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/payments/settlement_allocation_intents/id_123',
        response:
          '{"object":"v2.payments.settlement_allocation_intent","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","expected_settlement_date":"1970-01-22T14:14:13.629Z","financial_account":"financial_account","id":"obj_123","linked_credits":["linked_credits"],"livemode":true,"reference":"reference","status":"canceled"}',
      },
    ]);
    const settlementAllocationIntent = await stripe.v2.payments.settlementAllocationIntents.update(
      'id_123'
    );
    expect(settlementAllocationIntent).not.to.be.null;
  });

  it('test_v2_payments_settlement_allocation_intent_post_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/payments/settlement_allocation_intents/id_123/cancel',
        response:
          '{"object":"v2.payments.settlement_allocation_intent","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","expected_settlement_date":"1970-01-22T14:14:13.629Z","financial_account":"financial_account","id":"obj_123","linked_credits":["linked_credits"],"livemode":true,"reference":"reference","status":"canceled"}',
      },
    ]);
    const settlementAllocationIntent = await stripe.v2.payments.settlementAllocationIntents.cancel(
      'id_123'
    );
    expect(settlementAllocationIntent).not.to.be.null;
  });

  it('test_v2_payments_settlement_allocation_intent_post_4', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/payments/settlement_allocation_intents/id_123/submit',
        response:
          '{"object":"v2.payments.settlement_allocation_intent","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","expected_settlement_date":"1970-01-22T14:14:13.629Z","financial_account":"financial_account","id":"obj_123","linked_credits":["linked_credits"],"livemode":true,"reference":"reference","status":"canceled"}',
      },
    ]);
    const settlementAllocationIntent = await stripe.v2.payments.settlementAllocationIntents.submit(
      'id_123'
    );
    expect(settlementAllocationIntent).not.to.be.null;
  });

  it('test_v2_payments_settlement_allocation_intents_split_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path:
          '/v2/payments/settlement_allocation_intents/settlement_allocation_intent_id_123/splits',
        response:
          '{"data":[{"object":"v2.payments.settlement_allocation_intent_split","account":"account","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"settlement_allocation_intent":"settlement_allocation_intent","status":"canceled","type":"credit"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const settlementAllocationIntentSplits = await stripe.v2.payments.settlementAllocationIntents.splits.list(
      'settlement_allocation_intent_id_123'
    );
    expect(settlementAllocationIntentSplits).not.to.be.null;
  });

  it('test_v2_payments_settlement_allocation_intents_split_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path:
          '/v2/payments/settlement_allocation_intents/settlement_allocation_intent_id_123/splits',
        response:
          '{"object":"v2.payments.settlement_allocation_intent_split","account":"account","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"settlement_allocation_intent":"settlement_allocation_intent","status":"canceled","type":"credit"}',
      },
    ]);
    const settlementAllocationIntentSplit = await stripe.v2.payments.settlementAllocationIntents.splits.create(
      'settlement_allocation_intent_id_123',
      {
        account: 'account',
        amount: {
          value: 96,
          currency: 'USD',
        },
        type: 'credit',
      }
    );
    expect(settlementAllocationIntentSplit).not.to.be.null;
  });

  it('test_v2_payments_settlement_allocation_intents_split_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path:
          '/v2/payments/settlement_allocation_intents/settlement_allocation_intent_id_123/splits/id_123',
        response:
          '{"object":"v2.payments.settlement_allocation_intent_split","account":"account","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"settlement_allocation_intent":"settlement_allocation_intent","status":"canceled","type":"credit"}',
      },
    ]);
    const settlementAllocationIntentSplit = await stripe.v2.payments.settlementAllocationIntents.splits.retrieve(
      'settlement_allocation_intent_id_123',
      'id_123'
    );
    expect(settlementAllocationIntentSplit).not.to.be.null;
  });

  it('test_v2_payments_settlement_allocation_intents_split_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path:
          '/v2/payments/settlement_allocation_intents/settlement_allocation_intent_id_123/splits/id_123/cancel',
        response:
          '{"object":"v2.payments.settlement_allocation_intent_split","account":"account","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"settlement_allocation_intent":"settlement_allocation_intent","status":"canceled","type":"credit"}',
      },
    ]);
    const settlementAllocationIntentSplit = await stripe.v2.payments.settlementAllocationIntents.splits.cancel(
      'settlement_allocation_intent_id_123',
      'id_123'
    );
    expect(settlementAllocationIntentSplit).not.to.be.null;
  });

  it('test_v2_provisioning_catalog_provider_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/provisioning/catalog/providers',
        response:
          '{"data":[{"object":"v2.provisioning.provider","capabilities":["capabilities"],"categories":["categories"],"configuration_schema":{"int_key":123,"string_key":"value","boolean_key":true,"object_key":{"object_int_key":123,"object_string_key":"value","object_boolean_key":true},"array_key":[1,2,3]},"created":"1970-01-12T21:42:34.472Z","deep_link_purposes":["deep_link_purposes"],"description":"description","development":true,"id":"obj_123","livemode":true,"name":"name"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const providers = await stripe.v2.provisioning.catalog.providers.list();
    expect(providers).not.to.be.null;
  });

  it('test_v2_provisioning_catalog_service_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/provisioning/catalog/services',
        response:
          '{"data":[{"object":"v2.provisioning.provider_service_detail","allowed_updates":[{"direction":"down","service":"service"}],"availability":"not_in_country","categories":["categories"],"configuration_schema":{"int_key":123,"string_key":"value","boolean_key":true,"object_key":{"object_int_key":123,"object_string_key":"value","object_boolean_key":true},"array_key":[1,2,3]},"constraints":[{"type":"count"}],"created":"1970-01-12T21:42:34.472Z","description":"description","development":true,"id":"obj_123","kind":"deployable","livemode":true,"pricing":{"component":{"options":[{"paid":{"type":"free"},"parent_services":["parent_services"],"type":"free"}]},"paid":{"type":"free"},"paid_pricing":[{"configuration":{"int_key":123,"string_key":"value","boolean_key":true,"object_key":{"object_int_key":123,"object_string_key":"value","object_boolean_key":true},"array_key":[1,2,3]},"type":"free"}],"type":"component"},"provider":"provider","provider_name":"provider_name","scope":"account","service_id":"service_id","updateable_to":["updateable_to"]}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const providerServiceDetails = await stripe.v2.provisioning.catalog.services.list();
    expect(providerServiceDetails).not.to.be.null;
  });

  it('test_v2_provisioning_eligibility_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/provisioning/eligibility',
        response:
          '{"object":"v2.provisioning.eligibility","is_eligible":true,"livemode":true,"requirements":["requirements"]}',
      },
    ]);
    const eligibility = await stripe.v2.provisioning.eligibilities.retrieve();
    expect(eligibility).not.to.be.null;
  });

  it('test_v2_provisioning_payment_method_request_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/provisioning/payment_method_requests',
        response:
          '{"object":"v2.provisioning.payment_method_request","checkout_session_url":"checkout_session_url","livemode":true,"status":"checkout_initiated"}',
      },
    ]);
    const paymentMethodRequest = await stripe.v2.provisioning.paymentMethodRequests.create();
    expect(paymentMethodRequest).not.to.be.null;
  });

  it('test_v2_provisioning_payment_profile_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/provisioning/payment_profile',
        response:
          '{"object":"v2.provisioning.payment_profile","card_last4":"card_last4","livemode":true,"providers":[{"provider":"provider"}],"shared_with_providers":["shared_with_providers"]}',
      },
    ]);
    const paymentProfile = await stripe.v2.provisioning.paymentProfiles.retrieve();
    expect(paymentProfile).not.to.be.null;
  });

  it('test_v2_provisioning_payment_profile_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/provisioning/payment_profile/update_limit',
        response:
          '{"object":"v2.provisioning.payment_profile","card_last4":"card_last4","livemode":true,"providers":[{"provider":"provider"}],"shared_with_providers":["shared_with_providers"]}',
      },
    ]);
    const paymentProfile = await stripe.v2.provisioning.paymentProfiles.updateLimit(
      {
        usage_limits: {
          currency: 'usd',
          max_amount: 803901331,
          recurring_interval: 'year',
        },
      }
    );
    expect(paymentProfile).not.to.be.null;
  });

  it('test_v2_provisioning_project_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/provisioning/projects',
        response:
          '{"object":"v2.provisioning.project","catalog":"testing","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"name":"name"}',
      },
    ]);
    const project = await stripe.v2.provisioning.projects.create({
      name: 'name',
    });
    expect(project).not.to.be.null;
  });

  it('test_v2_provisioning_provider_connection_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/provisioning/provider_connections',
        response:
          '{"data":[{"object":"v2.provisioning.provider_connection","id":"obj_123","livemode":true,"provider":"provider","status":"active"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const providerConnections = await stripe.v2.provisioning.providerConnections.list();
    expect(providerConnections).not.to.be.null;
  });

  it('test_v2_provisioning_provider_connection_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/provisioning/provider_connections/id_123/unlink',
        response:
          '{"object":"v2.provisioning.provider_connection","id":"obj_123","livemode":true,"provider":"provider","status":"active"}',
      },
    ]);
    const providerConnection = await stripe.v2.provisioning.providerConnections.unlink(
      'id_123'
    );
    expect(providerConnection).not.to.be.null;
  });

  it('test_v2_provisioning_provider_connection_request_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/provisioning/provider_connection_requests',
        response:
          '{"object":"v2.provisioning.provider_connection_request","id":"obj_123","livemode":true,"provider":"provider","request_status":"error","scopes":["scopes"]}',
      },
    ]);
    const providerConnectionRequest = await stripe.v2.provisioning.providerConnectionRequests.create(
      {
        configuration: {
          int_key: 123,
          string_key: 'value',
          boolean_key: true,
          object_key: {
            object_int_key: 123,
            object_string_key: 'value',
            object_boolean_key: true,
          },
          array_key: [1, 2, 3],
        },
      }
    );
    expect(providerConnectionRequest).not.to.be.null;
  });

  it('test_v2_provisioning_provider_connection_request_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/provisioning/provider_connection_requests/id_123',
        response:
          '{"object":"v2.provisioning.provider_connection_request","id":"obj_123","livemode":true,"provider":"provider","request_status":"error","scopes":["scopes"]}',
      },
    ]);
    const providerConnectionRequest = await stripe.v2.provisioning.providerConnectionRequests.retrieve(
      'id_123'
    );
    expect(providerConnectionRequest).not.to.be.null;
  });

  it('test_v2_provisioning_provider_connection_request_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path:
          '/v2/provisioning/provider_connection_requests/id_123/submit_information',
        response:
          '{"object":"v2.provisioning.provider_connection_request","id":"obj_123","livemode":true,"provider":"provider","request_status":"error","scopes":["scopes"]}',
      },
    ]);
    const providerConnectionRequest = await stripe.v2.provisioning.providerConnectionRequests.submitInformation(
      'id_123',
      {
        information: {
          int_key: 123,
          string_key: 'value',
          boolean_key: true,
          object_key: {
            object_int_key: 123,
            object_string_key: 'value',
            object_boolean_key: true,
          },
          array_key: [1, 2, 3],
        },
      }
    );
    expect(providerConnectionRequest).not.to.be.null;
  });

  it('test_v2_provisioning_resource_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/provisioning/resources',
        response:
          '{"object":"v2.provisioning.resource","created":"1970-01-12T21:42:34.472Z","environment":"prod","id":"obj_123","livemode":true,"provider":"provider","service_ref":"service_ref","status":"complete"}',
      },
    ]);
    const resource = await stripe.v2.provisioning.resources.create({
      configuration: {
        int_key: 123,
        string_key: 'value',
        boolean_key: true,
        object_key: {
          object_int_key: 123,
          object_string_key: 'value',
          object_boolean_key: true,
        },
        array_key: [1, 2, 3],
      },
      provider: 'provider',
      service_ref: 'service_ref',
    });
    expect(resource).not.to.be.null;
  });

  it('test_v2_provisioning_resource_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/provisioning/resources/link',
        response:
          '{"object":"v2.provisioning.resource","created":"1970-01-12T21:42:34.472Z","environment":"prod","id":"obj_123","livemode":true,"provider":"provider","service_ref":"service_ref","status":"complete"}',
      },
    ]);
    const resource = await stripe.v2.provisioning.resources.link({
      provider: 'provider',
      service_ref: 'service_ref',
    });
    expect(resource).not.to.be.null;
  });

  it('test_v2_provisioning_resource_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/provisioning/resources/id_123',
        response:
          '{"object":"v2.provisioning.resource","created":"1970-01-12T21:42:34.472Z","environment":"prod","id":"obj_123","livemode":true,"provider":"provider","service_ref":"service_ref","status":"complete"}',
      },
    ]);
    const resource = await stripe.v2.provisioning.resources.retrieve('id_123');
    expect(resource).not.to.be.null;
  });

  it('test_v2_provisioning_resource_post_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/provisioning/resources/id_123',
        response:
          '{"object":"v2.provisioning.resource","created":"1970-01-12T21:42:34.472Z","environment":"prod","id":"obj_123","livemode":true,"provider":"provider","service_ref":"service_ref","status":"complete"}',
      },
    ]);
    const resource = await stripe.v2.provisioning.resources.update('id_123');
    expect(resource).not.to.be.null;
  });

  it('test_v2_provisioning_resource_post_4', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/provisioning/resources/id_123/remove',
        response:
          '{"object":"v2.provisioning.resource","created":"1970-01-12T21:42:34.472Z","environment":"prod","id":"obj_123","livemode":true,"provider":"provider","service_ref":"service_ref","status":"complete"}',
      },
    ]);
    const resource = await stripe.v2.provisioning.resources.remove('id_123');
    expect(resource).not.to.be.null;
  });

  it('test_v2_provisioning_resource_post_5', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/provisioning/resources/id_123/reveal_access_configuration',
        response:
          '{"object":"v2.provisioning.resource_access_configuration","configuration":{"key":"configuration"},"created":"1970-01-12T21:42:34.472Z","livemode":true,"resource":"resource"}',
      },
    ]);
    const resourceAccessConfiguration = await stripe.v2.provisioning.resources.revealAccessConfiguration(
      'id_123'
    );
    expect(resourceAccessConfiguration).not.to.be.null;
  });

  it('test_v2_provisioning_resource_post_6', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/provisioning/resources/id_123/rotate_credentials',
        response:
          '{"object":"v2.provisioning.resource","created":"1970-01-12T21:42:34.472Z","environment":"prod","id":"obj_123","livemode":true,"provider":"provider","service_ref":"service_ref","status":"complete"}',
      },
    ]);
    const resource = await stripe.v2.provisioning.resources.rotateCredentials(
      'id_123'
    );
    expect(resource).not.to.be.null;
  });

  it('test_v2_provisioning_resource_post_7', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/provisioning/resources/id_123/submit_information',
        response:
          '{"object":"v2.provisioning.resource","created":"1970-01-12T21:42:34.472Z","environment":"prod","id":"obj_123","livemode":true,"provider":"provider","service_ref":"service_ref","status":"complete"}',
      },
    ]);
    const resource = await stripe.v2.provisioning.resources.submitInformation(
      'id_123',
      {
        submitted_information: {
          int_key: 123,
          string_key: 'value',
          boolean_key: true,
          object_key: {
            object_int_key: 123,
            object_string_key: 'value',
            object_boolean_key: true,
          },
          array_key: [1, 2, 3],
        },
      }
    );
    expect(resource).not.to.be.null;
  });

  it('test_v2_provisioning_resource_post_8', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/provisioning/resources/id_123/unlink',
        response:
          '{"object":"v2.provisioning.resource","created":"1970-01-12T21:42:34.472Z","environment":"prod","id":"obj_123","livemode":true,"provider":"provider","service_ref":"service_ref","status":"complete"}',
      },
    ]);
    const resource = await stripe.v2.provisioning.resources.unlink('id_123');
    expect(resource).not.to.be.null;
  });

  it('test_v2_reporting_report_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/reporting/reports/id_123',
        response:
          '{"object":"v2.reporting.report","id":"obj_123","livemode":true,"name":"name","parameters":{"key":{"description":"description","required":true,"type":"string"}}}',
      },
    ]);
    const report = await stripe.v2.reporting.reports.retrieve('id_123');
    expect(report).not.to.be.null;
  });

  it('test_v2_reporting_report_run_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/reporting/report_runs',
        response:
          '{"object":"v2.reporting.report_run","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"report":"report","report_name":"report_name","report_parameters":{"int_key":123,"string_key":"value","boolean_key":true,"object_key":{"object_int_key":123,"object_string_key":"value","object_boolean_key":true},"array_key":[1,2,3]},"status":"failed","status_details":{"key":{}}}',
      },
    ]);
    const reportRun = await stripe.v2.reporting.reportRuns.create({
      report: 'report',
      report_parameters: {
        int_key: 123,
        string_key: 'value',
        boolean_key: true,
        object_key: {
          object_int_key: 123,
          object_string_key: 'value',
          object_boolean_key: true,
        },
        array_key: [1, 2, 3],
      },
    });
    expect(reportRun).not.to.be.null;
  });

  it('test_v2_reporting_report_run_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/reporting/report_runs/id_123',
        response:
          '{"object":"v2.reporting.report_run","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"report":"report","report_name":"report_name","report_parameters":{"int_key":123,"string_key":"value","boolean_key":true,"object_key":{"object_int_key":123,"object_string_key":"value","object_boolean_key":true},"array_key":[1,2,3]},"status":"failed","status_details":{"key":{}}}',
      },
    ]);
    const reportRun = await stripe.v2.reporting.reportRuns.retrieve('id_123');
    expect(reportRun).not.to.be.null;
  });

  it('test_v2_risk_evaluation_outcome_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/risk/evaluation_outcomes?account_details[account]=account',
        response:
          '{"data":[{"object":"v2.risk.evaluation_outcome","account_details":{},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"origin":"rule_outcome","type":"delinquency"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const evaluationOutcomes = await stripe.v2.risk.evaluationOutcomes.list({
      account_details: {
        account: 'account',
      },
    });
    expect(evaluationOutcomes).not.to.be.null;
  });

  it('test_v2_risk_evaluation_outcome_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/risk/evaluation_outcomes/id_123',
        response:
          '{"object":"v2.risk.evaluation_outcome","account_details":{},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"origin":"rule_outcome","type":"delinquency"}',
      },
    ]);
    const evaluationOutcome = await stripe.v2.risk.evaluationOutcomes.retrieve(
      'id_123'
    );
    expect(evaluationOutcome).not.to.be.null;
  });

  it('test_v2_risk_form_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/risk/forms/id_123',
        response:
          '{"object":"v2.risk.form","closed_at":"1970-01-06T13:53:35.258Z","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"opened_at":"1970-01-18T22:56:33.737Z","status":"closed","type":"appeal"}',
      },
    ]);
    const form = await stripe.v2.risk.forms.retrieve('id_123');
    expect(form).not.to.be.null;
  });

  it('test_v2_risk_form_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/risk/forms/id_123',
        response:
          '{"object":"v2.risk.form","closed_at":"1970-01-06T13:53:35.258Z","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"opened_at":"1970-01-18T22:56:33.737Z","status":"closed","type":"appeal"}',
      },
    ]);
    const form = await stripe.v2.risk.forms.update('id_123');
    expect(form).not.to.be.null;
  });

  it('test_v2_signals_account_activity_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/signals/account_activities',
        response:
          '{"object":"v2.signals.account_activity","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"occurred_at":"1970-01-10T01:49:44.717Z","type":"mfa_addition"}',
      },
    ]);
    const accountActivity = await stripe.v2.signals.accountActivities.create({
      type: 'mfa_addition',
    });
    expect(accountActivity).not.to.be.null;
  });

  it('test_v2_signals_account_activity_delete', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'DELETE',
        path: '/v2/signals/account_activities/id_123',
        response: '{"id":"abc_123","object":"some.object.tag"}',
      },
    ]);
    const deleted = await stripe.v2.signals.accountActivities.del('id_123');
    expect(deleted).not.to.be.null;
  });

  it('test_v2_signals_account_activity_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/signals/account_activities/id_123',
        response:
          '{"object":"v2.signals.account_activity","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"occurred_at":"1970-01-10T01:49:44.717Z","type":"mfa_addition"}',
      },
    ]);
    const accountActivity = await stripe.v2.signals.accountActivities.retrieve(
      'id_123'
    );
    expect(accountActivity).not.to.be.null;
  });

  it('test_v2_signals_account_evaluation_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/signals/account_evaluations',
        response:
          '{"object":"v2.signals.account_evaluation","account_details":{},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"pending_signals":["user_affinity"],"requested_signals":["user_account_sharing"]}',
      },
    ]);
    const accountEvaluation = await stripe.v2.signals.accountEvaluations.create(
      {
        account_details: {
          account: 'account',
          customer: 'customer',
          data: {
            contact_email: 'contact_email',
            defaults: {
              profile: {
                business_url: 'business_url',
                doing_business_as: 'doing_business_as',
                product_description: 'product_description',
              },
            },
            identity: {
              business_details: {
                registered_name: 'registered_name',
              },
            },
          },
        },
        requested_signals: ['user_account_sharing'],
      }
    );
    expect(accountEvaluation).not.to.be.null;
  });

  it('test_v2_signals_account_evaluation_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/signals/account_evaluations/id_123',
        response:
          '{"object":"v2.signals.account_evaluation","account_details":{},"created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"pending_signals":["user_affinity"],"requested_signals":["user_account_sharing"]}',
      },
    ]);
    const accountEvaluation = await stripe.v2.signals.accountEvaluations.retrieve(
      'id_123'
    );
    expect(accountEvaluation).not.to.be.null;
  });

  it('test_v2_signals_account_signal_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path:
          '/v2/signals/account_signals?account_details[account]=account&account_details[customer]=customer&type[0]=account_takeover',
        response:
          '{"data":[{"object":"v2.signals.account_signal","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"type":"account_takeover"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const accountSignals = await stripe.v2.signals.accountSignals.list({
      account_details: {
        account: 'account',
        customer: 'customer',
      },
      type: ['account_takeover'],
    });
    expect(accountSignals).not.to.be.null;
  });

  it('test_v2_signals_account_signal_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/signals/account_signals/id_123',
        response:
          '{"object":"v2.signals.account_signal","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"type":"account_takeover"}',
      },
    ]);
    const accountSignal = await stripe.v2.signals.accountSignals.retrieve(
      'id_123'
    );
    expect(accountSignal).not.to.be.null;
  });

  it('test_v2_signals_payment_retry_evaluation_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/signals/payment_retry_evaluations',
        response:
          '{"object":"v2.signals.payment_retry_evaluation","created":"1970-01-12T21:42:34.472Z","id":"obj_123","latest_signal":{"object":"v2.signals.payment_retry_signal","created":"1970-01-12T21:42:34.472Z","evaluation":"evaluation","id":"obj_123","livemode":true,"recommendation":{"action":"wait","reason":"reason"}},"livemode":true,"status":"expired"}',
      },
    ]);
    const paymentRetryEvaluation = await stripe.v2.signals.paymentRetryEvaluations.create();
    expect(paymentRetryEvaluation).not.to.be.null;
  });

  it('test_v2_signals_payment_retry_evaluation_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/signals/payment_retry_evaluations/id_123',
        response:
          '{"object":"v2.signals.payment_retry_evaluation","created":"1970-01-12T21:42:34.472Z","id":"obj_123","latest_signal":{"object":"v2.signals.payment_retry_signal","created":"1970-01-12T21:42:34.472Z","evaluation":"evaluation","id":"obj_123","livemode":true,"recommendation":{"action":"wait","reason":"reason"}},"livemode":true,"status":"expired"}',
      },
    ]);
    const paymentRetryEvaluation = await stripe.v2.signals.paymentRetryEvaluations.retrieve(
      'id_123'
    );
    expect(paymentRetryEvaluation).not.to.be.null;
  });

  it('test_v2_signals_payment_retry_evaluation_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/signals/payment_retry_evaluations/id_123',
        response:
          '{"object":"v2.signals.payment_retry_evaluation","created":"1970-01-12T21:42:34.472Z","id":"obj_123","latest_signal":{"object":"v2.signals.payment_retry_signal","created":"1970-01-12T21:42:34.472Z","evaluation":"evaluation","id":"obj_123","livemode":true,"recommendation":{"action":"wait","reason":"reason"}},"livemode":true,"status":"expired"}',
      },
    ]);
    const paymentRetryEvaluation = await stripe.v2.signals.paymentRetryEvaluations.update(
      'id_123'
    );
    expect(paymentRetryEvaluation).not.to.be.null;
  });

  it('test_v2_signals_payment_retry_evaluation_post_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/signals/payment_retry_evaluations/id_123/cancel',
        response:
          '{"object":"v2.signals.payment_retry_evaluation","created":"1970-01-12T21:42:34.472Z","id":"obj_123","latest_signal":{"object":"v2.signals.payment_retry_signal","created":"1970-01-12T21:42:34.472Z","evaluation":"evaluation","id":"obj_123","livemode":true,"recommendation":{"action":"wait","reason":"reason"}},"livemode":true,"status":"expired"}',
      },
    ]);
    const paymentRetryEvaluation = await stripe.v2.signals.paymentRetryEvaluations.cancel(
      'id_123'
    );
    expect(paymentRetryEvaluation).not.to.be.null;
  });

  it('test_v2_signals_payment_retry_signal_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/signals/payment_retry_signals/id_123',
        response:
          '{"object":"v2.signals.payment_retry_signal","created":"1970-01-12T21:42:34.472Z","evaluation":"evaluation","id":"obj_123","livemode":true,"recommendation":{"action":"wait","reason":"reason"}}',
      },
    ]);
    const paymentRetrySignal = await stripe.v2.signals.paymentRetrySignals.retrieve(
      'id_123'
    );
    expect(paymentRetrySignal).not.to.be.null;
  });

  it('test_v2_tax_integration_configuration_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/tax/integration_configurations',
        response:
          '{"object":"v2.tax.integration_configuration","checkout_sessions":{"automatic_tax_default_value":"enabled_when_possible"},"invoices":{"automatic_tax_default_value":"enabled_when_possible"},"livemode":true,"subscriptions":{"automatic_tax_default_value":"enabled_when_possible"}}',
      },
    ]);
    const integrationConfiguration = await stripe.v2.tax.integrationConfigurations.retrieve();
    expect(integrationConfiguration).not.to.be.null;
  });

  it('test_v2_tax_integration_configuration_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/tax/integration_configurations',
        response:
          '{"object":"v2.tax.integration_configuration","checkout_sessions":{"automatic_tax_default_value":"enabled_when_possible"},"invoices":{"automatic_tax_default_value":"enabled_when_possible"},"livemode":true,"subscriptions":{"automatic_tax_default_value":"enabled_when_possible"}}',
      },
    ]);
    const integrationConfiguration = await stripe.v2.tax.integrationConfigurations.update();
    expect(integrationConfiguration).not.to.be.null;
  });

  it('test_v2_tax_manual_rule_get', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/tax/manual_rules',
        response:
          '{"data":[{"object":"v2.tax.manual_rule","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"products":[{"type":"licensed_item"}],"scheduled_tax_rates":[{"rates":[{"display_name":"display_name","percentage":"614555204"}]}],"status":"active"}],"next_page_url":null,"previous_page_url":null}',
      },
    ]);
    const manualRules = await stripe.v2.tax.manualRules.list();
    expect(manualRules).not.to.be.null;
  });

  it('test_v2_tax_manual_rule_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/tax/manual_rules',
        response:
          '{"object":"v2.tax.manual_rule","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"products":[{"type":"licensed_item"}],"scheduled_tax_rates":[{"rates":[{"display_name":"display_name","percentage":"614555204"}]}],"status":"active"}',
      },
    ]);
    const manualRule = await stripe.v2.tax.manualRules.create({
      scheduled_tax_rates: [
        {
          rates: [
            {
              country: 'country',
              description: 'description',
              display_name: 'display_name',
              jurisdiction: 'jurisdiction',
              percentage: Decimal.from('614555204'),
              state: 'state',
            },
          ],
          starts_at: '1970-01-25T15:13:01.215Z',
        },
      ],
    });
    expect(manualRule).not.to.be.null;
  });

  it('test_v2_tax_manual_rule_get_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'GET',
        path: '/v2/tax/manual_rules/id_123',
        response:
          '{"object":"v2.tax.manual_rule","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"products":[{"type":"licensed_item"}],"scheduled_tax_rates":[{"rates":[{"display_name":"display_name","percentage":"614555204"}]}],"status":"active"}',
      },
    ]);
    const manualRule = await stripe.v2.tax.manualRules.retrieve('id_123');
    expect(manualRule).not.to.be.null;
  });

  it('test_v2_tax_manual_rule_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/tax/manual_rules/id_123',
        response:
          '{"object":"v2.tax.manual_rule","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"products":[{"type":"licensed_item"}],"scheduled_tax_rates":[{"rates":[{"display_name":"display_name","percentage":"614555204"}]}],"status":"active"}',
      },
    ]);
    const manualRule = await stripe.v2.tax.manualRules.update('id_123', {
      scheduled_tax_rates: [
        {
          rates: [
            {
              country: 'country',
              description: 'description',
              display_name: 'display_name',
              jurisdiction: 'jurisdiction',
              percentage: Decimal.from('614555204'),
              state: 'state',
            },
          ],
          starts_at: '1970-01-25T15:13:01.215Z',
        },
      ],
    });
    expect(manualRule).not.to.be.null;
  });

  it('test_v2_tax_manual_rule_post_3', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/tax/manual_rules/id_123/deactivate',
        response:
          '{"object":"v2.tax.manual_rule","created":"1970-01-12T21:42:34.472Z","id":"obj_123","livemode":true,"products":[{"type":"licensed_item"}],"scheduled_tax_rates":[{"rates":[{"display_name":"display_name","percentage":"614555204"}]}],"status":"active"}',
      },
    ]);
    const manualRule = await stripe.v2.tax.manualRules.deactivate('id_123');
    expect(manualRule).not.to.be.null;
  });

  it('test_v2_tax_operation_resolve_address_post_required', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/tax/operations/resolve_address',
        response:
          '{"object":"v2.tax.operations_resolve_address_result","address":{"city":"city","country":"country","line1":"line1","postal_code":"postal_code","state":"state"},"livemode":true,"precision":"none","precision_details":{"issues":[{"code":"required_for_improved_precision","field":"country"}]}}',
      },
    ]);
    const operationsResolveAddressResult = await stripe.v2.tax.operations.resolveAddress(
      {
        address: {
          country: 'country',
        },
      }
    );
    expect(operationsResolveAddressResult).not.to.be.null;
  });

  it('test_v2_tax_operation_resolve_address_post_all', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/tax/operations/resolve_address',
        response:
          '{"object":"v2.tax.operations_resolve_address_result","address":{"city":"city","country":"country","line1":"line1","postal_code":"postal_code","state":"state"},"livemode":true,"precision":"none","precision_details":{"issues":[{"code":"required_for_improved_precision","field":"country"}]}}',
      },
    ]);
    const operationsResolveAddressResult = await stripe.v2.tax.operations.resolveAddress(
      {
        address: {
          city: 'city',
          country: 'country',
          line1: 'line1',
          postal_code: 'postal_code',
          state: 'state',
        },
      }
    );
    expect(operationsResolveAddressResult).not.to.be.null;
  });

  it('test_v2_test_helpers_money_management_inbound_transfer_post', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path: '/v2/test_helpers/money_management/inbound_transfers/id_123/fail',
        response:
          '{"object":"v2.money_management.inbound_transfer","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","description":"description","from":{"debited":{"currency":"USD","value":55},"payment_method":{"type":"type"}},"id":"obj_123","livemode":true,"to":{"credited":{"currency":"USD","value":68},"financial_account":"financial_account"},"transfer_history":[{"created":"1970-01-12T21:42:34.472Z","effective_at":"1970-01-03T20:38:28.043Z","id":"obj_123","type":"bank_debit_failed"}]}',
      },
    ]);
    const inboundTransfer = await stripe.v2.testHelpers.moneyManagements.inboundTransfers.fail(
      'id_123'
    );
    expect(inboundTransfer).not.to.be.null;
  });

  it('test_v2_test_helpers_money_management_inbound_transfer_post_2', async function() {
    const stripe = testUtils.createMockClient([
      {
        method: 'POST',
        path:
          '/v2/test_helpers/money_management/inbound_transfers/id_123/succeed',
        response:
          '{"object":"v2.money_management.inbound_transfer","amount":{"currency":"USD","value":96},"created":"1970-01-12T21:42:34.472Z","description":"description","from":{"debited":{"currency":"USD","value":55},"payment_method":{"type":"type"}},"id":"obj_123","livemode":true,"to":{"credited":{"currency":"USD","value":68},"financial_account":"financial_account"},"transfer_history":[{"created":"1970-01-12T21:42:34.472Z","effective_at":"1970-01-03T20:38:28.043Z","id":"obj_123","type":"bank_debit_failed"}]}',
      },
    ]);
    const inboundTransfer = await stripe.v2.testHelpers.moneyManagements.inboundTransfers.succeed(
      'id_123'
    );
    expect(inboundTransfer).not.to.be.null;
  });

  it('test_already_canceled_error', async function() {
    const {AlreadyCanceledError} = require('../../src/Error.js');

    nock('https://api.stripe.com')
      .post('/v2/money_management/outbound_payments/id_123/cancel')
      .reply(400, {
        error: {
          type: 'already_canceled',
          code: 'outbound_payment_already_canceled',
        },
      });

    try {
      await realStripe.v2.moneyManagement.outboundPayments.cancel('id_123');
      expect.fail('Expected error');
    } catch (err) {
      expect(err).to.be.instanceOf(AlreadyCanceledError);
    }
  });

  it('test_already_exists_error', async function() {
    const {AlreadyExistsError} = require('../../src/Error.js');

    nock('https://api.stripe.com')
      .post('/v2/billing/contracts')
      .reply(400, {
        error: {
          type: 'already_exists',
          code: 'already_exists',
        },
      });

    try {
      await realStripe.v2.billing.contracts.create({
        contract_number: 'contract_number',
        currency: 'usd',
        customer: 'customer',
      });
      expect.fail('Expected error');
    } catch (err) {
      expect(err).to.be.instanceOf(AlreadyExistsError);
    }
  });

  it('test_blocked_by_stripe_error', async function() {
    const {BlockedByStripeError} = require('../../src/Error.js');

    nock('https://api.stripe.com')
      .post('/v2/core/vault/gb_bank_accounts')
      .reply(400, {
        error: {
          type: 'blocked_by_stripe',
          code: 'blocked_gb_bank_account',
        },
      });

    try {
      await realStripe.v2.core.vault.gbBankAccounts.create({
        currency: 'usd',
      });
      expect.fail('Expected error');
    } catch (err) {
      expect(err).to.be.instanceOf(BlockedByStripeError);
    }
  });

  it('test_cannot_proceed_error', async function() {
    const {CannotProceedError} = require('../../src/Error.js');

    nock('https://api.stripe.com')
      .delete('/v2/billing/contracts/id_123')
      .reply(400, {
        error: {
          type: 'cannot_proceed',
          code: 'card_brand_not_supported',
        },
      });

    try {
      await realStripe.v2.billing.contracts.del('id_123');
      expect.fail('Expected error');
    } catch (err) {
      expect(err).to.be.instanceOf(CannotProceedError);
    }
  });

  it('test_capability_not_enabled_error', async function() {
    const {CapabilityNotEnabledError} = require('../../src/Error.js');

    nock('https://api.stripe.com')
      .post('/v2/money_management/funding_intents')
      .reply(400, {
        error: {
          type: 'capability_not_enabled',
          code: 'outbound_flow_from_closed_financial_account_not_supported',
        },
      });

    try {
      await realStripe.v2.moneyManagement.fundingIntents.create({
        amount: {
          value: 96,
          currency: 'USD',
        },
        to: {
          currency: 'usd',
          financial_account: 'financial_account',
        },
        type: 'check',
      });
      expect.fail('Expected error');
    } catch (err) {
      expect(err).to.be.instanceOf(CapabilityNotEnabledError);
    }
  });

  it('test_controlled_by_alternate_resource_error', async function() {
    const {ControlledByAlternateResourceError} = require('../../src/Error.js');

    nock('https://api.stripe.com')
      .post('/v2/core/vault/gb_bank_accounts/id_123/archive')
      .reply(400, {
        error: {
          type: 'controlled_by_alternate_resource',
          code: 'gb_bank_account_cannot_be_archived',
        },
      });

    try {
      await realStripe.v2.core.vault.gbBankAccounts.archive('id_123');
      expect.fail('Expected error');
    } catch (err) {
      expect(err).to.be.instanceOf(ControlledByAlternateResourceError);
    }
  });

  it('test_feature_not_enabled_error', async function() {
    const {FeatureNotEnabledError} = require('../../src/Error.js');

    nock('https://api.stripe.com')
      .post('/v2/money_management/financial_accounts')
      .reply(400, {
        error: {
          type: 'feature_not_enabled',
          code:
            'funding_intent_settlement_timing_not_available_for_account_type',
        },
      });

    try {
      await realStripe.v2.moneyManagement.financialAccounts.create({
        type: 'credit',
      });
      expect.fail('Expected error');
    } catch (err) {
      expect(err).to.be.instanceOf(FeatureNotEnabledError);
    }
  });

  it('test_financial_account_not_open_error', async function() {
    const {FinancialAccountNotOpenError} = require('../../src/Error.js');

    nock('https://api.stripe.com')
      .post('/v2/money_management/financial_addresses')
      .reply(400, {
        error: {
          type: 'financial_account_not_open',
          code: 'financial_account_not_in_open_status',
        },
      });

    try {
      await realStripe.v2.moneyManagement.financialAddresses.create({
        financial_account: 'financial_account',
        type: 'bank_account',
      });
      expect.fail('Expected error');
    } catch (err) {
      expect(err).to.be.instanceOf(FinancialAccountNotOpenError);
    }
  });

  it('test_fx_quote_expired_error', async function() {
    const {FxQuoteExpiredError} = require('../../src/Error.js');

    nock('https://api.stripe.com')
      .post('/v2/money_management/currency_conversions')
      .reply(400, {
        error: {
          type: 'fx_quote_expired',
          code: 'currency_conversion_fx_quote_expired',
        },
      });

    try {
      await realStripe.v2.moneyManagement.currencyConversions.create({
        from: {},
        to: {},
      });
      expect.fail('Expected error');
    } catch (err) {
      expect(err).to.be.instanceOf(FxQuoteExpiredError);
    }
  });

  it('test_fx_quote_needs_refresh_error', async function() {
    const {FxQuoteNeedsRefreshError} = require('../../src/Error.js');

    nock('https://api.stripe.com')
      .post('/v2/money_management/payout_intents/id_123/confirm')
      .reply(400, {
        error: {
          type: 'fx_quote_needs_refresh',
          code: 'payout_intent_fx_quote_expired',
        },
      });

    try {
      await realStripe.v2.moneyManagement.payoutIntents.confirm('id_123');
      expect.fail('Expected error');
    } catch (err) {
      expect(err).to.be.instanceOf(FxQuoteNeedsRefreshError);
    }
  });

  it('test_insufficient_funds_error', async function() {
    const {InsufficientFundsError} = require('../../src/Error.js');

    nock('https://api.stripe.com')
      .post('/v2/money_management/outbound_payments')
      .reply(400, {
        error: {
          type: 'insufficient_funds',
          code: 'insufficient_funds',
        },
      });

    try {
      await realStripe.v2.moneyManagement.outboundPayments.create({
        amount: {
          value: 96,
          currency: 'USD',
        },
        from: {
          currency: 'usd',
          financial_account: 'financial_account',
        },
        to: {
          recipient: 'recipient',
        },
      });
      expect.fail('Expected error');
    } catch (err) {
      expect(err).to.be.instanceOf(InsufficientFundsError);
    }
  });

  it('test_invalid_payment_method_error', async function() {
    const {InvalidPaymentMethodError} = require('../../src/Error.js');

    nock('https://api.stripe.com')
      .post('/v2/core/vault/us_bank_accounts')
      .reply(400, {
        error: {
          type: 'invalid_payment_method',
          code: 'invalid_us_bank_account',
        },
      });

    try {
      await realStripe.v2.core.vault.usBankAccounts.create({
        account_number: 'account_number',
        currency: 'usd',
      });
      expect.fail('Expected error');
    } catch (err) {
      expect(err).to.be.instanceOf(InvalidPaymentMethodError);
    }
  });

  it('test_invalid_payout_method_error', async function() {
    const {InvalidPayoutMethodError} = require('../../src/Error.js');

    nock('https://api.stripe.com')
      .post('/v2/money_management/outbound_setup_intents')
      .reply(400, {
        error: {
          type: 'invalid_payout_method',
          code: 'invalid_payout_method',
        },
      });

    try {
      await realStripe.v2.moneyManagement.outboundSetupIntents.create();
      expect.fail('Expected error');
    } catch (err) {
      expect(err).to.be.instanceOf(InvalidPayoutMethodError);
    }
  });

  it('test_invalid_vaulted_credential_error', async function() {
    const {InvalidVaultedCredentialError} = require('../../src/Error.js');

    nock('https://api.stripe.com')
      .post('/v2/core/vault/gb_bank_accounts')
      .reply(400, {
        error: {
          type: 'invalid_vaulted_credential',
          code: 'invalid_gb_bank_account',
        },
      });

    try {
      await realStripe.v2.core.vault.gbBankAccounts.create({
        currency: 'usd',
      });
      expect.fail('Expected error');
    } catch (err) {
      expect(err).to.be.instanceOf(InvalidVaultedCredentialError);
    }
  });

  it('test_merchant_not_gated_error', async function() {
    const {MerchantNotGatedError} = require('../../src/Error.js');

    nock('https://api.stripe.com')
      .post('/v2/core/vault/network_tokens')
      .reply(400, {
        error: {
          type: 'merchant_not_gated',
          code: 'permission_denied',
        },
      });

    try {
      await realStripe.v2.core.vault.networkTokens.create({
        type: 'card',
      });
      expect.fail('Expected error');
    } catch (err) {
      expect(err).to.be.instanceOf(MerchantNotGatedError);
    }
  });

  it('test_non_zero_balance_error', async function() {
    const {NonZeroBalanceError} = require('../../src/Error.js');

    nock('https://api.stripe.com')
      .post('/v2/money_management/financial_accounts/id_123/close')
      .reply(400, {
        error: {
          type: 'non_zero_balance',
          code: 'closing_financial_account_with_non_zero_balances',
        },
      });

    try {
      await realStripe.v2.moneyManagement.financialAccounts.close('id_123');
      expect.fail('Expected error');
    } catch (err) {
      expect(err).to.be.instanceOf(NonZeroBalanceError);
    }
  });

  it('test_not_cancelable_error', async function() {
    const {NotCancelableError} = require('../../src/Error.js');

    nock('https://api.stripe.com')
      .post('/v2/money_management/outbound_payments/id_123/cancel')
      .reply(400, {
        error: {
          type: 'not_cancelable',
          code: 'outbound_payment_not_cancelable',
        },
      });

    try {
      await realStripe.v2.moneyManagement.outboundPayments.cancel('id_123');
      expect.fail('Expected error');
    } catch (err) {
      expect(err).to.be.instanceOf(NotCancelableError);
    }
  });

  it('test_quota_exceeded_error', async function() {
    const {QuotaExceededError} = require('../../src/Error.js');

    nock('https://api.stripe.com')
      .post('/v2/core/vault/gb_bank_accounts')
      .reply(400, {
        error: {
          type: 'quota_exceeded',
          code: 'limit_gb_bank_account',
        },
      });

    try {
      await realStripe.v2.core.vault.gbBankAccounts.create({
        currency: 'usd',
      });
      expect.fail('Expected error');
    } catch (err) {
      expect(err).to.be.instanceOf(QuotaExceededError);
    }
  });

  it('test_rate_limit_error', async function() {
    const {RateLimitError} = require('../../src/Error.js');

    nock('https://api.stripe.com')
      .delete('/v2/billing/contracts/id_123')
      .reply(400, {
        error: {
          type: 'rate_limit',
          code: 'account_rate_limit_exceeded',
        },
      });

    try {
      await realStripe.v2.billing.contracts.del('id_123');
      expect.fail('Expected error');
    } catch (err) {
      expect(err).to.be.instanceOf(RateLimitError);
    }
  });

  it('test_recipient_not_notifiable_error', async function() {
    const {RecipientNotNotifiableError} = require('../../src/Error.js');

    nock('https://api.stripe.com')
      .post('/v2/money_management/outbound_payments')
      .reply(400, {
        error: {
          type: 'recipient_not_notifiable',
          code: 'recipient_email_does_not_exist',
        },
      });

    try {
      await realStripe.v2.moneyManagement.outboundPayments.create({
        amount: {
          value: 96,
          currency: 'USD',
        },
        from: {
          currency: 'usd',
          financial_account: 'financial_account',
        },
        to: {
          recipient: 'recipient',
        },
      });
      expect.fail('Expected error');
    } catch (err) {
      expect(err).to.be.instanceOf(RecipientNotNotifiableError);
    }
  });

  it('test_service_unavailable_error', async function() {
    const {ServiceUnavailableError} = require('../../src/Error.js');

    nock('https://api.stripe.com')
      .post('/v2/core/vault/network_tokens')
      .reply(400, {
        error: {
          type: 'service_unavailable',
          code: 'financial_account_wallet_export_temporarily_unavailable',
        },
      });

    try {
      await realStripe.v2.core.vault.networkTokens.create({
        type: 'card',
      });
      expect.fail('Expected error');
    } catch (err) {
      expect(err).to.be.instanceOf(ServiceUnavailableError);
    }
  });

  it('test_temporary_session_expired_error', async function() {
    const {TemporarySessionExpiredError} = require('../../src/Error.js');

    nock('https://meter-events.stripe.com')
      .post('/v2/billing/meter_event_stream')
      .reply(400, {
        error: {
          type: 'temporary_session_expired',
          code: 'billing_meter_event_session_expired',
        },
      });

    try {
      await realStripe.v2.billing.meterEventStream.create({
        events: [
          {
            event_name: 'event_name',
            payload: {
              key: 'payload',
            },
          },
        ],
      });
      expect.fail('Expected error');
    } catch (err) {
      expect(err).to.be.instanceOf(TemporarySessionExpiredError);
    }
  });

  it('test_verification_attempt_failed_error', async function() {
    const {VerificationAttemptFailedError} = require('../../src/Error.js');

    nock('https://api.stripe.com')
      .post('/v2/core/vault/us_bank_accounts/id_123/confirm_microdeposits')
      .reply(400, {
        error: {
          type: 'verification_attempt_failed',
          code: 'us_bank_account_confirm_microdeposits_failure',
        },
      });

    try {
      await realStripe.v2.core.vault.usBankAccounts.confirmMicrodeposits(
        'id_123'
      );
      expect.fail('Expected error');
    } catch (err) {
      expect(err).to.be.instanceOf(VerificationAttemptFailedError);
    }
  });

  it('test_verification_expired_error', async function() {
    const {VerificationExpiredError} = require('../../src/Error.js');

    nock('https://api.stripe.com')
      .post('/v2/core/vault/us_bank_accounts/id_123/confirm_microdeposits')
      .reply(400, {
        error: {
          type: 'verification_expired',
          code: 'us_bank_account_microdeposits_timed_out',
        },
      });

    try {
      await realStripe.v2.core.vault.usBankAccounts.confirmMicrodeposits(
        'id_123'
      );
      expect.fail('Expected error');
    } catch (err) {
      expect(err).to.be.instanceOf(VerificationExpiredError);
    }
  });

  it('test_verification_not_initiated_error', async function() {
    const {VerificationNotInitiatedError} = require('../../src/Error.js');

    nock('https://api.stripe.com')
      .post('/v2/core/vault/us_bank_accounts/id_123/confirm_microdeposits')
      .reply(400, {
        error: {
          type: 'verification_not_initiated',
          code: 'us_bank_account_microdeposits_not_sent_before_confirming',
        },
      });

    try {
      await realStripe.v2.core.vault.usBankAccounts.confirmMicrodeposits(
        'id_123'
      );
      expect.fail('Expected error');
    } catch (err) {
      expect(err).to.be.instanceOf(VerificationNotInitiatedError);
    }
  });
});
