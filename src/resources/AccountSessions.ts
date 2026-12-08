// File generated from our OpenAPI spec

import {StripeResource} from '../StripeResource.js';
import {Emptyable} from '../shared.js';
import {RequestOptions, Response} from '../lib.js';

export class AccountSessionResource extends StripeResource {
  /**
   * Creates an AccountSession object that includes a single-use token that the platform can use on their front-end to grant client-side API access.
   */
  create(
    params: AccountSessionCreateParams,
    options?: RequestOptions
  ): Promise<Response<AccountSession>> {
    return this._makeRequest(
      'POST',
      '/v1/account_sessions',
      params,
      options
    ) as any;
  }
}
export interface AccountSession {
  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'account_session';

  /**
   * The ID of the account the AccountSession was created for
   */
  account: string;

  /**
   * The client secret of this AccountSession. Used on the client to set up secure access to the given `account`.
   *
   * The client secret can be used to provide access to `account` from your frontend. It should not be stored, logged, or exposed to anyone other than the connected account. Make sure that you have TLS enabled on any page that includes the client secret.
   *
   * Refer to our docs to [setup Connect embedded components](https://docs.stripe.com/connect/get-started-connect-embedded-components) and learn about how `client_secret` should be handled.
   */
  client_secret: string;

  components: AccountSession.Components;

  /**
   * The timestamp at which this AccountSession will expire.
   */
  expires_at: number;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;
}
export namespace AccountSession {
  export interface Components {
    account_management: Components.AccountManagement;

    account_onboarding: Components.AccountOnboarding;

    /**
     * Configuration for the [agentic commerce settings](https://docs.stripe.com/connect/supported-embedded-components/agentic-commerce-settings/) embedded component.
     */
    agentic_commerce_settings?: Components.AgenticCommerceSettings | null;

    balance_report: Components.BalanceReport;

    balances: Components.Balances;

    /**
     * Configuration for the [Bills](https://docs.stripe.com/connect/supported-embedded-components/bills/) embedded component.
     */
    bills?: Components.Bills | null;

    /**
     * Configuration for the [Business profile management](https://docs.stripe.com/connect/supported-embedded-components/business-profile-management/) embedded component.
     */
    business_profile_management?: Components.BusinessProfileManagement | null;

    capital_financing?: Components.CapitalFinancing | null;

    capital_financing_application?: Components.CapitalFinancingApplication | null;

    /**
     * Configuration for the [Capital financing manual payment](https://docs.stripe.com/connect/supported-embedded-components/capital-financing-manual-payment/) embedded component.
     */
    capital_financing_manual_payment?: Components.CapitalFinancingManualPayment | null;

    capital_financing_promotion?: Components.CapitalFinancingPromotion | null;

    /**
     * Configuration for the [check scanning](https://docs.stripe.com/connect/supported-embedded-components/check-scanning/) embedded component.
     */
    check_scanning?: Components.CheckScanning | null;

    disputes_list: Components.DisputesList;

    documents: Components.Documents;

    export_tax_transactions?: Components.ExportTaxTransactions | null;

    financial_account: Components.FinancialAccount;

    /**
     * Configuration for the [financial account rewards](https://docs.stripe.com/connect/supported-embedded-components/financial-account-rewards/) embedded component.
     */
    financial_account_rewards?: Components.FinancialAccountRewards | null;

    financial_account_transactions: Components.FinancialAccountTransactions;

    /**
     * Configuration for the [financial accounts](https://docs.stripe.com/connect/supported-embedded-components/financial-accounts/) embedded component.
     */
    financial_accounts?: Components.FinancialAccounts | null;

    /**
     * Configuration for the [financial accounts transactions](https://docs.stripe.com/connect/supported-embedded-components/financial-accounts-transactions/) embedded component.
     */
    financial_accounts_transactions?: Components.FinancialAccountsTransactions | null;

    instant_payouts_promotion: Components.InstantPayoutsPromotion;

    issuing_card: Components.IssuingCard;

    issuing_cards_list: Components.IssuingCardsList;

    /**
     * Configuration for the [network cost passthrough report](https://docs.stripe.com/connect/supported-embedded-components/network-cost-passthrough-report/) embedded component.
     */
    network_cost_passthrough_report?: Components.NetworkCostPassthroughReport | null;

    notification_banner: Components.NotificationBanner;

    payment_details: Components.PaymentDetails;

    payment_disputes: Components.PaymentDisputes;

    payment_method_settings: Components.PaymentMethodSettings;

    payments: Components.Payments;

    payout_details: Components.PayoutDetails;

    payout_reconciliation_report: Components.PayoutReconciliationReport;

    payouts: Components.Payouts;

    payouts_list: Components.PayoutsList;

    product_tax_code_selector?: Components.ProductTaxCodeSelector | null;

    /**
     * Configuration for the [recipients list](https://docs.stripe.com/connect/supported-embedded-components/recipients-list/) embedded component.
     */
    recipients_list?: Components.RecipientsList | null;

    reporting_chart: Components.ReportingChart;

    tax_registrations: Components.TaxRegistrations;

    tax_settings: Components.TaxSettings;

    tax_threshold_monitoring?: Components.TaxThresholdMonitoring | null;

    terminal_hardware_orders: Components.TerminalHardwareOrders;

    terminal_hardware_shop: Components.TerminalHardwareShop;
  }

  export namespace Components {
    export interface AccountManagement {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: AccountManagement.Features;
    }

    export interface AccountOnboarding {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: AccountOnboarding.Features;
    }

    export interface AgenticCommerceSettings {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: AgenticCommerceSettings.Features;
    }

    export interface BalanceReport {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: BalanceReport.Features;
    }

    export interface Balances {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: Balances.Features;
    }

    export interface Bills {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: Bills.Features;
    }

    export interface BusinessProfileManagement {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: BusinessProfileManagement.Features;
    }

    export interface CapitalFinancing {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: CapitalFinancing.Features;
    }

    export interface CapitalFinancingApplication {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: CapitalFinancingApplication.Features;
    }

    export interface CapitalFinancingManualPayment {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: CapitalFinancingManualPayment.Features;
    }

    export interface CapitalFinancingPromotion {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: CapitalFinancingPromotion.Features;
    }

    export interface CheckScanning {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: CheckScanning.Features;
    }

    export interface DisputesList {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: DisputesList.Features;
    }

    export interface Documents {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: Documents.Features;
    }

    export interface ExportTaxTransactions {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: ExportTaxTransactions.Features;
    }

    export interface FinancialAccount {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: FinancialAccount.Features;
    }

    export interface FinancialAccountRewards {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: FinancialAccountRewards.Features;
    }

    export interface FinancialAccountTransactions {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: FinancialAccountTransactions.Features;
    }

    export interface FinancialAccounts {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: FinancialAccounts.Features;
    }

    export interface FinancialAccountsTransactions {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: FinancialAccountsTransactions.Features;
    }

    export interface InstantPayoutsPromotion {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: InstantPayoutsPromotion.Features;
    }

    export interface IssuingCard {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: IssuingCard.Features;
    }

    export interface IssuingCardsList {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: IssuingCardsList.Features;
    }

    export interface NetworkCostPassthroughReport {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: NetworkCostPassthroughReport.Features;
    }

    export interface NotificationBanner {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: NotificationBanner.Features;
    }

    export interface PaymentDetails {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: PaymentDetails.Features;
    }

    export interface PaymentDisputes {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: PaymentDisputes.Features;
    }

    export interface PaymentMethodSettings {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: PaymentMethodSettings.Features;
    }

    export interface Payments {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: Payments.Features;
    }

    export interface PayoutDetails {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: PayoutDetails.Features;
    }

    export interface PayoutReconciliationReport {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: PayoutReconciliationReport.Features;
    }

    export interface Payouts {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: Payouts.Features;
    }

    export interface PayoutsList {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: PayoutsList.Features;
    }

    export interface ProductTaxCodeSelector {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: ProductTaxCodeSelector.Features;
    }

    export interface RecipientsList {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: RecipientsList.Features;
    }

    export interface ReportingChart {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: ReportingChart.Features;
    }

    export interface TaxRegistrations {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: TaxRegistrations.Features;
    }

    export interface TaxSettings {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: TaxSettings.Features;
    }

    export interface TaxThresholdMonitoring {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: TaxThresholdMonitoring.Features;
    }

    export interface TerminalHardwareOrders {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: TerminalHardwareOrders.Features;
    }

    export interface TerminalHardwareShop {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features: TerminalHardwareShop.Features;
    }

    export namespace AccountManagement {
      export interface Features {
        /**
         * Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.
         */
        disable_stripe_user_authentication: boolean;

        /**
         * Whether external account collection is enabled. This feature can only be `false` for accounts where you're responsible for collecting updated information when requirements are due or change, like Custom accounts. The default value for this feature is `true`.
         */
        external_account_collection: boolean;
      }
    }

    export namespace AccountOnboarding {
      export interface Features {
        /**
         * Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.
         */
        disable_stripe_user_authentication: boolean;

        /**
         * Whether external account collection is enabled. This feature can only be `false` for accounts where you're responsible for collecting updated information when requirements are due or change, like Custom accounts. The default value for this feature is `true`.
         */
        external_account_collection: boolean;
      }
    }

    export namespace AgenticCommerceSettings {
      export interface Features {}
    }

    export namespace BalanceReport {
      export interface Features {}
    }

    export namespace Balances {
      export interface Features {
        /**
         * Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.
         */
        disable_stripe_user_authentication: boolean;

        /**
         * Whether to allow payout schedule to be changed. Defaults to `true` when `controller.losses.payments` is set to `stripe` for the account, otherwise `false`.
         */
        edit_payout_schedule: boolean;

        /**
         * Whether external account collection is enabled. This feature can only be `false` for accounts where you're responsible for collecting updated information when requirements are due or change, like Custom accounts. The default value for this feature is `true`.
         */
        external_account_collection: boolean;

        /**
         * Whether to allow creation of instant payouts. The default value is `enabled` when Stripe is responsible for negative account balances, and `use_dashboard_rules` otherwise.
         */
        instant_payouts: boolean;

        /**
         * Whether to allow creation of standard payouts. Defaults to `true` when `controller.losses.payments` is set to `stripe` for the account, otherwise `false`.
         */
        standard_payouts: boolean;
      }
    }

    export namespace Bills {
      export interface Features {
        /**
         * Whether to enable the bill management feature that grants access to bill creation and payment.
         */
        bill_management: boolean;

        /**
         * Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. This is `false` by default.
         */
        disable_stripe_user_authentication: boolean;

        /**
         * Whether to enable the send money feature that grants access to bill creation and payment.
         */
        send_money: boolean;
      }
    }

    export namespace BusinessProfileManagement {
      export interface Features {}
    }

    export namespace CapitalFinancing {
      export interface Features {}
    }

    export namespace CapitalFinancingApplication {
      export interface Features {}
    }

    export namespace CapitalFinancingManualPayment {
      export interface Features {}
    }

    export namespace CapitalFinancingPromotion {
      export interface Features {}
    }

    export namespace CheckScanning {
      export interface Features {}
    }

    export namespace DisputesList {
      export interface Features {
        /**
         * Whether to allow capturing and cancelling payment intents. This is `true` by default.
         */
        capture_payments: boolean;

        /**
         * Whether connected accounts can manage destination charges that are created on behalf of them. This is `false` by default.
         */
        destination_on_behalf_of_charge_management: boolean;

        /**
         * Whether responding to disputes is enabled, including submitting evidence and accepting disputes. This is `true` by default.
         */
        dispute_management: boolean;

        /**
         * Whether sending refunds is enabled. This is `true` by default.
         */
        refund_management: boolean;

        /**
         * Whether to allow connected accounts to submit disputes using Smart Disputes. Defaults to the value of `dispute_management`.
         */
        smart_disputes_management: boolean;
      }
    }

    export namespace Documents {
      export interface Features {}
    }

    export namespace ExportTaxTransactions {
      export interface Features {}
    }

    export namespace FinancialAccount {
      export interface Features {
        /**
         * Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.
         */
        disable_stripe_user_authentication: boolean;

        /**
         * Whether external account collection is enabled. This feature can only be `false` for accounts where you're responsible for collecting updated information when requirements are due or change, like Custom accounts. The default value for this feature is `true`.
         */
        external_account_collection: boolean;

        /**
         * Whether to allow sending money.
         */
        send_money: boolean;

        /**
         * Whether to allow transferring balance.
         */
        transfer_balance: boolean;
      }
    }

    export namespace FinancialAccountRewards {
      export interface Features {}
    }

    export namespace FinancialAccounts {
      export interface Features {
        /**
         * Whether to allow bill management features.
         */
        bill_management: boolean;

        /**
         * Whether to allow card management features.
         */
        card_management: boolean;

        /**
         * Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. This is `false` by default.
         */
        disable_stripe_user_authentication: boolean;

        /**
         * Whether to allow payout schedule to be changed. Defaults to `true` when `controller.losses.payments` is set to `stripe` for the account, otherwise `false`.
         */
        edit_payout_schedule: boolean;

        /**
         * Whether to enable the send money feature that grants access to the v2 CreateOutboundPayment API.
         */
        send_money: boolean;
      }
    }

    export namespace FinancialAccountsTransactions {
      export interface Features {
        /**
         * Whether to allow capturing and cancelling payment intents. This is `true` by default.
         */
        capture_payments: boolean;

        /**
         * Whether to allow card management features.
         */
        card_management: boolean;

        /**
         * Whether to allow card spend dispute management features.
         */
        card_spend_dispute_management: boolean;

        /**
         * Whether connected accounts can manage destination charges that are created on behalf of them. This is `false` by default.
         */
        destination_on_behalf_of_charge_management: boolean;

        /**
         * Whether responding to disputes is enabled, including submitting evidence and accepting disputes. This is `true` by default.
         */
        dispute_management: boolean;

        /**
         * Whether sending refunds is enabled. This is `true` by default.
         */
        refund_management: boolean;
      }
    }

    export namespace FinancialAccountTransactions {
      export interface Features {
        /**
         * Whether to allow card spend dispute management features.
         */
        card_spend_dispute_management: boolean;
      }
    }

    export namespace InstantPayoutsPromotion {
      export interface Features {
        /**
         * Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.
         */
        disable_stripe_user_authentication: boolean;

        /**
         * Whether external account collection is enabled. This feature can only be `false` for accounts where you're responsible for collecting updated information when requirements are due or change, like Custom accounts. The default value for this feature is `true`.
         */
        external_account_collection: boolean;

        /**
         * Whether to allow creation of instant payouts. The default value is `enabled` when Stripe is responsible for negative account balances, and `use_dashboard_rules` otherwise.
         */
        instant_payouts: boolean;
      }
    }

    export namespace IssuingCard {
      export interface Features {
        /**
         * Whether to allow card management features.
         */
        card_management: boolean;

        /**
         * Whether to allow card spend dispute management features.
         */
        card_spend_dispute_management: boolean;

        /**
         * Whether to allow cardholder management features.
         */
        cardholder_management: boolean;

        /**
         * Whether to allow spend control management features.
         */
        spend_control_management: boolean;
      }
    }

    export namespace IssuingCardsList {
      export interface Features {
        /**
         * Whether to allow card management features.
         */
        card_management: boolean;

        /**
         * Whether to allow card spend dispute management features.
         */
        card_spend_dispute_management: boolean;

        /**
         * Whether to allow cardholder management features.
         */
        cardholder_management: boolean;

        /**
         * Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.
         */
        disable_stripe_user_authentication: boolean;

        /**
         * Whether to allow spend control management features.
         */
        spend_control_management: boolean;
      }
    }

    export namespace NetworkCostPassthroughReport {
      export interface Features {}
    }

    export namespace NotificationBanner {
      export interface Features {
        /**
         * Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.
         */
        disable_stripe_user_authentication: boolean;

        /**
         * Whether external account collection is enabled. This feature can only be `false` for accounts where you're responsible for collecting updated information when requirements are due or change, like Custom accounts. The default value for this feature is `true`.
         */
        external_account_collection: boolean;
      }
    }

    export namespace PaymentDetails {
      export interface Features {
        /**
         * Whether to allow capturing and cancelling payment intents. This is `true` by default.
         */
        capture_payments: boolean;

        /**
         * Whether connected accounts can manage destination charges that are created on behalf of them. This is `false` by default.
         */
        destination_on_behalf_of_charge_management: boolean;

        /**
         * Whether responding to disputes is enabled, including submitting evidence and accepting disputes. This is `true` by default.
         */
        dispute_management: boolean;

        /**
         * Whether sending refunds is enabled. This is `true` by default.
         */
        refund_management: boolean;

        /**
         * Whether to allow connected accounts to submit disputes using Smart Disputes. Defaults to the value of `dispute_management`.
         */
        smart_disputes_management: boolean;
      }
    }

    export namespace PaymentDisputes {
      export interface Features {
        /**
         * Whether connected accounts can manage destination charges that are created on behalf of them. This is `false` by default.
         */
        destination_on_behalf_of_charge_management: boolean;

        /**
         * Whether responding to disputes is enabled, including submitting evidence and accepting disputes. This is `true` by default.
         */
        dispute_management: boolean;

        /**
         * Whether sending refunds is enabled. This is `true` by default.
         */
        refund_management: boolean;

        /**
         * Whether to allow connected accounts to submit disputes using Smart Disputes. Defaults to the value of `dispute_management`.
         */
        smart_disputes_management: boolean;
      }
    }

    export namespace PaymentMethodSettings {
      export interface Features {
        /**
         * Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. This is `false` by default.
         */
        disable_stripe_user_authentication: boolean;
      }
    }

    export namespace Payments {
      export interface Features {
        /**
         * Whether to allow capturing and cancelling payment intents. This is `true` by default.
         */
        capture_payments: boolean;

        /**
         * Whether connected accounts can manage destination charges that are created on behalf of them. This is `false` by default.
         */
        destination_on_behalf_of_charge_management: boolean;

        /**
         * Whether responding to disputes is enabled, including submitting evidence and accepting disputes. This is `true` by default.
         */
        dispute_management: boolean;

        /**
         * Whether sending refunds is enabled. This is `true` by default.
         */
        refund_management: boolean;

        /**
         * Whether to allow connected accounts to submit disputes using Smart Disputes. Defaults to the value of `dispute_management`.
         */
        smart_disputes_management: boolean;
      }
    }

    export namespace PayoutDetails {
      export interface Features {}
    }

    export namespace PayoutReconciliationReport {
      export interface Features {}
    }

    export namespace Payouts {
      export interface Features {
        /**
         * Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.
         */
        disable_stripe_user_authentication: boolean;

        /**
         * Whether to allow payout schedule to be changed. Defaults to `true` when `controller.losses.payments` is set to `stripe` for the account, otherwise `false`.
         */
        edit_payout_schedule: boolean;

        /**
         * Whether external account collection is enabled. This feature can only be `false` for accounts where you're responsible for collecting updated information when requirements are due or change, like Custom accounts. The default value for this feature is `true`.
         */
        external_account_collection: boolean;

        /**
         * Whether to allow creation of instant payouts. The default value is `enabled` when Stripe is responsible for negative account balances, and `use_dashboard_rules` otherwise.
         */
        instant_payouts: boolean;

        /**
         * Whether to allow creation of standard payouts. Defaults to `true` when `controller.losses.payments` is set to `stripe` for the account, otherwise `false`.
         */
        standard_payouts: boolean;
      }
    }

    export namespace PayoutsList {
      export interface Features {}
    }

    export namespace ProductTaxCodeSelector {
      export interface Features {}
    }

    export namespace RecipientsList {
      export interface Features {
        /**
         * Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. This is `false` by default.
         */
        disable_stripe_user_authentication: boolean;

        /**
         * Whether to allow sending money.
         */
        send_money: boolean;
      }
    }

    export namespace ReportingChart {
      export interface Features {}
    }

    export namespace TaxRegistrations {
      export interface Features {}
    }

    export namespace TaxSettings {
      export interface Features {}
    }

    export namespace TaxThresholdMonitoring {
      export interface Features {}
    }

    export namespace TerminalHardwareOrders {
      export interface Features {}
    }

    export namespace TerminalHardwareShop {
      export interface Features {}
    }
  }
}
export interface AccountSessionCreateParams {
  /**
   * The identifier of the account to create an Account Session for.
   */
  account: string;

  /**
   * Each key of the dictionary represents an embedded component, and each embedded component maps to its configuration (e.g. whether it has been enabled or not).
   */
  components: AccountSessionCreateParams.Components;

  /**
   * Specifies which fields in the response should be expanded.
   */
  expand?: Array<string>;
}
export namespace AccountSessionCreateParams {
  export interface Components {
    /**
     * Configuration for the [account management](https://docs.stripe.com/connect/supported-embedded-components/account-management/) embedded component.
     */
    account_management?: Components.AccountManagement;

    /**
     * Configuration for the [account onboarding](https://docs.stripe.com/connect/supported-embedded-components/account-onboarding/) embedded component.
     */
    account_onboarding?: Components.AccountOnboarding;

    /**
     * Configuration for the [agentic commerce settings](https://docs.stripe.com/connect/supported-embedded-components/agentic-commerce-settings/) embedded component.
     */
    agentic_commerce_settings?: Components.AgenticCommerceSettings;

    /**
     * Configuration for the [app install](https://docs.stripe.com/connect/supported-embedded-components/app-install/) embedded component.
     */
    app_install?: Components.AppInstall;

    /**
     * Configuration for the [app viewport](https://docs.stripe.com/connect/supported-embedded-components/app-viewport/) embedded component.
     */
    app_viewport?: Components.AppViewport;

    /**
     * Configuration for the [balance report](https://docs.stripe.com/connect/supported-embedded-components/financial-reports#balance-report) embedded component.
     */
    balance_report?: Components.BalanceReport;

    /**
     * Configuration for the [balances](https://docs.stripe.com/connect/supported-embedded-components/balances/) embedded component.
     */
    balances?: Components.Balances;

    /**
     * Configuration for the [Bills](https://docs.stripe.com/connect/supported-embedded-components/bills/) embedded component.
     */
    bills?: Components.Bills;

    /**
     * Configuration for the [Business profile management](https://docs.stripe.com/connect/supported-embedded-components/business-profile-management/) embedded component.
     */
    business_profile_management?: Components.BusinessProfileManagement;

    /**
     * Configuration for the [Capital financing](https://docs.stripe.com/connect/supported-embedded-components/capital-financing/) embedded component.
     */
    capital_financing?: Components.CapitalFinancing;

    /**
     * Configuration for the [Capital financing application](https://docs.stripe.com/connect/supported-embedded-components/capital-financing-application/) embedded component.
     */
    capital_financing_application?: Components.CapitalFinancingApplication;

    /**
     * Configuration for the [Capital financing manual payment](https://docs.stripe.com/connect/supported-embedded-components/capital-financing-manual-payment/) embedded component.
     */
    capital_financing_manual_payment?: Components.CapitalFinancingManualPayment;

    /**
     * Configuration for the [Capital financing promotion](https://docs.stripe.com/connect/supported-embedded-components/capital-financing-promotion/) embedded component.
     */
    capital_financing_promotion?: Components.CapitalFinancingPromotion;

    /**
     * Configuration for the [Capital overview](https://docs.stripe.com/connect/supported-embedded-components/capital-overview/) embedded component.
     */
    capital_overview?: Components.CapitalOverview;

    /**
     * Configuration for the [check scanning](https://docs.stripe.com/connect/supported-embedded-components/check-scanning/) embedded component.
     */
    check_scanning?: Components.CheckScanning;

    /**
     * Configuration for the [disputes list](https://docs.stripe.com/connect/supported-embedded-components/disputes-list/) embedded component.
     */
    disputes_list?: Components.DisputesList;

    /**
     * Configuration for the [documents](https://docs.stripe.com/connect/supported-embedded-components/documents/) embedded component.
     */
    documents?: Components.Documents;

    /**
     * Configuration for the [export tax transactions](https://docs.stripe.com/connect/supported-embedded-components/export-tax-transactions/) embedded component.
     */
    export_tax_transactions?: Components.ExportTaxTransactions;

    /**
     * Configuration for the [financial account](https://docs.stripe.com/connect/supported-embedded-components/financial-account/) embedded component.
     */
    financial_account?: Components.FinancialAccount;

    /**
     * Configuration for the [financial account rewards](https://docs.stripe.com/connect/supported-embedded-components/financial-account-rewards/) embedded component.
     */
    financial_account_rewards?: Components.FinancialAccountRewards;

    /**
     * Configuration for the [financial account transactions](https://docs.stripe.com/connect/supported-embedded-components/financial-account-transactions/) embedded component.
     */
    financial_account_transactions?: Components.FinancialAccountTransactions;

    /**
     * Configuration for the [financial accounts](https://docs.stripe.com/connect/supported-embedded-components/financial-accounts/) embedded component.
     */
    financial_accounts?: Components.FinancialAccounts;

    /**
     * Configuration for the [financial accounts transactions](https://docs.stripe.com/connect/supported-embedded-components/financial-accounts-transactions/) embedded component.
     */
    financial_accounts_transactions?: Components.FinancialAccountsTransactions;

    /**
     * Configuration for the [instant payouts promotion](https://docs.stripe.com/connect/supported-embedded-components/instant-payouts-promotion/) embedded component.
     */
    instant_payouts_promotion?: Components.InstantPayoutsPromotion;

    /**
     * Configuration for the [issuing card](https://docs.stripe.com/connect/supported-embedded-components/issuing-card/) embedded component.
     */
    issuing_card?: Components.IssuingCard;

    /**
     * Configuration for the [issuing cards list](https://docs.stripe.com/connect/supported-embedded-components/issuing-cards-list/) embedded component.
     */
    issuing_cards_list?: Components.IssuingCardsList;

    /**
     * Configuration for the [network cost passthrough report](https://docs.stripe.com/connect/supported-embedded-components/network-cost-passthrough-report/) embedded component.
     */
    network_cost_passthrough_report?: Components.NetworkCostPassthroughReport;

    /**
     * Configuration for the [notification banner](https://docs.stripe.com/connect/supported-embedded-components/notification-banner/) embedded component.
     */
    notification_banner?: Components.NotificationBanner;

    /**
     * Configuration for the [payment details](https://docs.stripe.com/connect/supported-embedded-components/payment-details/) embedded component.
     */
    payment_details?: Components.PaymentDetails;

    /**
     * Configuration for the [payment disputes](https://docs.stripe.com/connect/supported-embedded-components/payment-disputes/) embedded component.
     */
    payment_disputes?: Components.PaymentDisputes;

    /**
     * Configuration for the [payment method settings](https://docs.stripe.com/connect/supported-embedded-components/payment-method-settings/) embedded component.
     */
    payment_method_settings?: Components.PaymentMethodSettings;

    /**
     * Configuration for the [payments](https://docs.stripe.com/connect/supported-embedded-components/payments/) embedded component.
     */
    payments?: Components.Payments;

    /**
     * Configuration for the [payout details](https://docs.stripe.com/connect/supported-embedded-components/payout-details/) embedded component.
     */
    payout_details?: Components.PayoutDetails;

    /**
     * Configuration for the [payout reconciliation report](https://docs.stripe.com/connect/supported-embedded-components/financial-reports#payout-reconciliation-report) embedded component.
     */
    payout_reconciliation_report?: Components.PayoutReconciliationReport;

    /**
     * Configuration for the [payouts](https://docs.stripe.com/connect/supported-embedded-components/payouts/) embedded component.
     */
    payouts?: Components.Payouts;

    /**
     * Configuration for the [payouts list](https://docs.stripe.com/connect/supported-embedded-components/payouts-list/) embedded component.
     */
    payouts_list?: Components.PayoutsList;

    /**
     * Configuration for the [product tax code selector](https://docs.stripe.com/connect/supported-embedded-components/product-tax-code-selector/) embedded component.
     */
    product_tax_code_selector?: Components.ProductTaxCodeSelector;

    /**
     * Configuration for the [recipients](https://docs.stripe.com/connect/supported-embedded-components/recipients/) embedded component.
     */
    recipients?: Components.Recipients;

    /**
     * Configuration for the [recipients list](https://docs.stripe.com/connect/supported-embedded-components/recipients-list/) embedded component.
     */
    recipients_list?: Components.RecipientsList;

    /**
     * Configuration for the [reporting chart](https://docs.stripe.com/connect/supported-embedded-components/reporting-chart/) embedded component.
     */
    reporting_chart?: Components.ReportingChart;

    /**
     * Configuration for the [tax registrations](https://docs.stripe.com/connect/supported-embedded-components/tax-registrations/) embedded component.
     */
    tax_registrations?: Components.TaxRegistrations;

    /**
     * Configuration for the [tax settings](https://docs.stripe.com/connect/supported-embedded-components/tax-settings/) embedded component.
     */
    tax_settings?: Components.TaxSettings;

    /**
     * Configuration for the [tax threshold monitoring](https://docs.stripe.com/connect/supported-embedded-components/tax-threshold-monitoring/) embedded component.
     */
    tax_threshold_monitoring?: Components.TaxThresholdMonitoring;

    /**
     * Configuration for the [Terminal hardware orders](https://docs.stripe.com/connect/supported-embedded-components/terminal-hardware-orders/) embedded component.
     */
    terminal_hardware_orders?: Components.TerminalHardwareOrders;

    /**
     * Configuration for the [Terminal hardware shop](https://docs.stripe.com/connect/supported-embedded-components/terminal-hardware-shop/) embedded component.
     */
    terminal_hardware_shop?: Components.TerminalHardwareShop;
  }

  export namespace Components {
    export interface AccountManagement {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * The list of features enabled in the embedded component.
       */
      features?: AccountManagement.Features;
    }

    export interface AccountOnboarding {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * The list of features enabled in the embedded component.
       */
      features?: AccountOnboarding.Features;
    }

    export interface AgenticCommerceSettings {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * An empty list, because this embedded component has no features.
       */
      features?: AgenticCommerceSettings.Features;
    }

    export interface AppInstall {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * The list of features enabled in the embedded component.
       */
      features?: AppInstall.Features;
    }

    export interface AppViewport {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * The list of features enabled in the embedded component.
       */
      features?: AppViewport.Features;
    }

    export interface BalanceReport {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * An empty list, because this embedded component has no features.
       */
      features?: BalanceReport.Features;
    }

    export interface Balances {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * The list of features enabled in the embedded component.
       */
      features?: Balances.Features;
    }

    export interface Bills {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * The list of features enabled in the embedded component.
       */
      features?: Bills.Features;
    }

    export interface BusinessProfileManagement {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * An empty list, because this embedded component has no features.
       */
      features?: BusinessProfileManagement.Features;
    }

    export interface CapitalFinancing {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * An empty list, because this embedded component has no features.
       */
      features?: CapitalFinancing.Features;
    }

    export interface CapitalFinancingApplication {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * An empty list, because this embedded component has no features.
       */
      features?: CapitalFinancingApplication.Features;
    }

    export interface CapitalFinancingManualPayment {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * An empty list, because this embedded component has no features.
       */
      features?: CapitalFinancingManualPayment.Features;
    }

    export interface CapitalFinancingPromotion {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * An empty list, because this embedded component has no features.
       */
      features?: CapitalFinancingPromotion.Features;
    }

    export interface CapitalOverview {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * An empty list, because this embedded component has no features.
       */
      features?: CapitalOverview.Features;
    }

    export interface CheckScanning {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * The list of features enabled in the embedded component.
       */
      features?: CheckScanning.Features;
    }

    export interface DisputesList {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * The list of features enabled in the embedded component.
       */
      features?: DisputesList.Features;
    }

    export interface Documents {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * An empty list, because this embedded component has no features.
       */
      features?: Documents.Features;
    }

    export interface ExportTaxTransactions {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * An empty list, because this embedded component has no features.
       */
      features?: ExportTaxTransactions.Features;
    }

    export interface FinancialAccount {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * The list of features enabled in the embedded component.
       */
      features?: FinancialAccount.Features;
    }

    export interface FinancialAccountRewards {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * An empty list, because this embedded component has no features.
       */
      features?: FinancialAccountRewards.Features;
    }

    export interface FinancialAccountTransactions {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * The list of features enabled in the embedded component.
       */
      features?: FinancialAccountTransactions.Features;
    }

    export interface FinancialAccounts {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * The list of features enabled in the embedded component.
       */
      features?: FinancialAccounts.Features;
    }

    export interface FinancialAccountsTransactions {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * The list of features enabled in the embedded component.
       */
      features?: FinancialAccountsTransactions.Features;
    }

    export interface InstantPayoutsPromotion {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * The list of features enabled in the embedded component.
       */
      features?: InstantPayoutsPromotion.Features;
    }

    export interface IssuingCard {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * The list of features enabled in the embedded component.
       */
      features?: IssuingCard.Features;
    }

    export interface IssuingCardsList {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * The list of features enabled in the embedded component.
       */
      features?: IssuingCardsList.Features;
    }

    export interface NetworkCostPassthroughReport {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * An empty list, because this embedded component has no features.
       */
      features?: NetworkCostPassthroughReport.Features;
    }

    export interface NotificationBanner {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * The list of features enabled in the embedded component.
       */
      features?: NotificationBanner.Features;
    }

    export interface PaymentDetails {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * The list of features enabled in the embedded component.
       */
      features?: PaymentDetails.Features;
    }

    export interface PaymentDisputes {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * The list of features enabled in the embedded component.
       */
      features?: PaymentDisputes.Features;
    }

    export interface PaymentMethodSettings {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * The list of features enabled in the embedded component.
       */
      features?: PaymentMethodSettings.Features;
    }

    export interface Payments {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * The list of features enabled in the embedded component.
       */
      features?: Payments.Features;
    }

    export interface PayoutDetails {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * An empty list, because this embedded component has no features.
       */
      features?: PayoutDetails.Features;
    }

    export interface PayoutReconciliationReport {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * An empty list, because this embedded component has no features.
       */
      features?: PayoutReconciliationReport.Features;
    }

    export interface Payouts {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * The list of features enabled in the embedded component.
       */
      features?: Payouts.Features;
    }

    export interface PayoutsList {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * An empty list, because this embedded component has no features.
       */
      features?: PayoutsList.Features;
    }

    export interface ProductTaxCodeSelector {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * An empty list, because this embedded component has no features.
       */
      features?: ProductTaxCodeSelector.Features;
    }

    export interface Recipients {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      features?: Recipients.Features;
    }

    export interface RecipientsList {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * The list of features enabled in the embedded component.
       */
      features?: RecipientsList.Features;
    }

    export interface ReportingChart {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * An empty list, because this embedded component has no features.
       */
      features?: ReportingChart.Features;
    }

    export interface TaxRegistrations {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * An empty list, because this embedded component has no features.
       */
      features?: TaxRegistrations.Features;
    }

    export interface TaxSettings {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * An empty list, because this embedded component has no features.
       */
      features?: TaxSettings.Features;
    }

    export interface TaxThresholdMonitoring {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * An empty list, because this embedded component has no features.
       */
      features?: TaxThresholdMonitoring.Features;
    }

    export interface TerminalHardwareOrders {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * An empty list, because this embedded component has no features.
       */
      features?: TerminalHardwareOrders.Features;
    }

    export interface TerminalHardwareShop {
      /**
       * Whether the embedded component is enabled.
       */
      enabled: boolean;

      /**
       * An empty list, because this embedded component has no features.
       */
      features?: TerminalHardwareShop.Features;
    }

    export namespace AccountManagement {
      export interface Features {
        /**
         * Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.
         */
        disable_stripe_user_authentication?: boolean;

        /**
         * Whether external account collection is enabled. This feature can only be `false` for accounts where you're responsible for collecting updated information when requirements are due or change, like Custom accounts. The default value for this feature is `true`.
         */
        external_account_collection?: boolean;
      }
    }

    export namespace AccountOnboarding {
      export interface Features {
        /**
         * Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.
         */
        disable_stripe_user_authentication?: boolean;

        /**
         * Whether external account collection is enabled. This feature can only be `false` for accounts where you're responsible for collecting updated information when requirements are due or change, like Custom accounts. The default value for this feature is `true`.
         */
        external_account_collection?: boolean;
      }
    }

    export namespace AgenticCommerceSettings {
      export interface Features {}
    }

    export namespace AppInstall {
      export interface Features {
        /**
         * The list of apps allowed to be enabled in the embedded component.
         */
        allowed_apps?: Emptyable<Array<string>>;
      }
    }

    export namespace AppViewport {
      export interface Features {
        /**
         * The list of apps allowed to be enabled in the embedded component.
         */
        allowed_apps?: Emptyable<Array<string>>;
      }
    }

    export namespace BalanceReport {
      export interface Features {}
    }

    export namespace Balances {
      export interface Features {
        /**
         * Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.
         */
        disable_stripe_user_authentication?: boolean;

        /**
         * Whether to allow payout schedule to be changed. Defaults to `true` when `controller.losses.payments` is set to `stripe` for the account, otherwise `false`.
         */
        edit_payout_schedule?: boolean;

        /**
         * Whether external account collection is enabled. This feature can only be `false` for accounts where you're responsible for collecting updated information when requirements are due or change, like Custom accounts. The default value for this feature is `true`.
         */
        external_account_collection?: boolean;

        /**
         * Whether instant payouts are enabled for this component.
         */
        instant_payouts?: boolean;

        /**
         * Whether to allow creation of standard payouts. Defaults to `true` when `controller.losses.payments` is set to `stripe` for the account, otherwise `false`.
         */
        standard_payouts?: boolean;
      }
    }

    export namespace Bills {
      export interface Features {
        /**
         * Whether to allow bill management features.
         */
        bill_management?: boolean;

        /**
         * Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. This is `false` by default.
         */
        disable_stripe_user_authentication?: boolean;

        /**
         * Whether to allow sending money.
         */
        send_money?: boolean;
      }
    }

    export namespace BusinessProfileManagement {
      export interface Features {}
    }

    export namespace CapitalFinancing {
      export interface Features {}
    }

    export namespace CapitalFinancingApplication {
      export interface Features {}
    }

    export namespace CapitalFinancingManualPayment {
      export interface Features {}
    }

    export namespace CapitalFinancingPromotion {
      export interface Features {}
    }

    export namespace CapitalOverview {
      export interface Features {}
    }

    export namespace CheckScanning {
      export interface Features {
        create_us_paper_check_on_application?: boolean;
      }
    }

    export namespace DisputesList {
      export interface Features {
        /**
         * Whether to allow capturing and cancelling payment intents. This is `true` by default.
         */
        capture_payments?: boolean;

        /**
         * Whether connected accounts can manage destination charges that are created on behalf of them. This is `false` by default.
         */
        destination_on_behalf_of_charge_management?: boolean;

        /**
         * Whether responding to disputes is enabled, including submitting evidence and accepting disputes. This is `true` by default.
         */
        dispute_management?: boolean;

        /**
         * Whether sending refunds is enabled. This is `true` by default.
         */
        refund_management?: boolean;

        /**
         * Whether to allow connected accounts to submit disputes using Smart Disputes. Defaults to the value of `dispute_management`.
         */
        smart_disputes_management?: boolean;
      }
    }

    export namespace Documents {
      export interface Features {}
    }

    export namespace ExportTaxTransactions {
      export interface Features {}
    }

    export namespace FinancialAccount {
      export interface Features {
        /**
         * Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.
         */
        disable_stripe_user_authentication?: boolean;

        /**
         * Whether external account collection is enabled. This feature can only be `false` for accounts where you're responsible for collecting updated information when requirements are due or change, like Custom accounts. The default value for this feature is `true`.
         */
        external_account_collection?: boolean;

        /**
         * Whether to allow sending money.
         */
        send_money?: boolean;

        /**
         * Whether to allow transferring balance.
         */
        transfer_balance?: boolean;
      }
    }

    export namespace FinancialAccountRewards {
      export interface Features {}
    }

    export namespace FinancialAccounts {
      export interface Features {
        /**
         * Whether to allow bill management features.
         */
        bill_management?: boolean;

        /**
         * Whether to allow card management features.
         */
        card_management?: boolean;

        /**
         * Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. This is `false` by default.
         */
        disable_stripe_user_authentication?: boolean;

        /**
         * Whether to allow payout schedule to be changed. Defaults to `true` when `controller.losses.payments` is set to `stripe` for the account, otherwise `false`.
         */
        edit_payout_schedule?: boolean;

        /**
         * Whether to allow sending money.
         */
        send_money?: boolean;
      }
    }

    export namespace FinancialAccountsTransactions {
      export interface Features {
        /**
         * Whether to allow capturing and cancelling payment intents. This is `true` by default.
         */
        capture_payments?: boolean;

        /**
         * Whether to allow card management features.
         */
        card_management?: boolean;

        /**
         * Whether to allow card spend dispute management features.
         */
        card_spend_dispute_management?: boolean;

        /**
         * Whether connected accounts can manage destination charges that are created on behalf of them. This is `false` by default.
         */
        destination_on_behalf_of_charge_management?: boolean;

        /**
         * Whether responding to disputes is enabled, including submitting evidence and accepting disputes. This is `true` by default.
         */
        dispute_management?: boolean;

        /**
         * Whether sending refunds is enabled. This is `true` by default.
         */
        refund_management?: boolean;
      }
    }

    export namespace FinancialAccountTransactions {
      export interface Features {
        /**
         * Whether to allow card spend dispute management features.
         */
        card_spend_dispute_management?: boolean;
      }
    }

    export namespace InstantPayoutsPromotion {
      export interface Features {
        /**
         * Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.
         */
        disable_stripe_user_authentication?: boolean;

        /**
         * Whether external account collection is enabled. This feature can only be `false` for accounts where you're responsible for collecting updated information when requirements are due or change, like Custom accounts. The default value for this feature is `true`.
         */
        external_account_collection?: boolean;

        /**
         * Whether instant payouts are enabled for this component.
         */
        instant_payouts?: boolean;
      }
    }

    export namespace IssuingCard {
      export interface Features {
        /**
         * Whether to allow card management features.
         */
        card_management?: boolean;

        /**
         * Whether to allow card spend dispute management features.
         */
        card_spend_dispute_management?: boolean;

        /**
         * Whether to allow cardholder management features.
         */
        cardholder_management?: boolean;

        /**
         * Whether to allow spend control management features.
         */
        spend_control_management?: boolean;
      }
    }

    export namespace IssuingCardsList {
      export interface Features {
        /**
         * Whether to allow card management features.
         */
        card_management?: boolean;

        /**
         * Whether to allow card spend dispute management features.
         */
        card_spend_dispute_management?: boolean;

        /**
         * Whether to allow cardholder management features.
         */
        cardholder_management?: boolean;

        /**
         * Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.
         */
        disable_stripe_user_authentication?: boolean;

        /**
         * Whether to allow spend control management features.
         */
        spend_control_management?: boolean;
      }
    }

    export namespace NetworkCostPassthroughReport {
      export interface Features {}
    }

    export namespace NotificationBanner {
      export interface Features {
        /**
         * Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.
         */
        disable_stripe_user_authentication?: boolean;

        /**
         * Whether external account collection is enabled. This feature can only be `false` for accounts where you're responsible for collecting updated information when requirements are due or change, like Custom accounts. The default value for this feature is `true`.
         */
        external_account_collection?: boolean;
      }
    }

    export namespace PaymentDetails {
      export interface Features {
        /**
         * Whether to allow capturing and cancelling payment intents. This is `true` by default.
         */
        capture_payments?: boolean;

        /**
         * Whether connected accounts can manage destination charges that are created on behalf of them. This is `false` by default.
         */
        destination_on_behalf_of_charge_management?: boolean;

        /**
         * Whether responding to disputes is enabled, including submitting evidence and accepting disputes. This is `true` by default.
         */
        dispute_management?: boolean;

        /**
         * Whether sending refunds is enabled. This is `true` by default.
         */
        refund_management?: boolean;

        /**
         * Whether to allow connected accounts to submit disputes using Smart Disputes. Defaults to the value of `dispute_management`.
         */
        smart_disputes_management?: boolean;
      }
    }

    export namespace PaymentDisputes {
      export interface Features {
        /**
         * Whether connected accounts can manage destination charges that are created on behalf of them. This is `false` by default.
         */
        destination_on_behalf_of_charge_management?: boolean;

        /**
         * Whether responding to disputes is enabled, including submitting evidence and accepting disputes. This is `true` by default.
         */
        dispute_management?: boolean;

        /**
         * Whether sending refunds is enabled. This is `true` by default.
         */
        refund_management?: boolean;

        /**
         * Whether to allow connected accounts to submit disputes using Smart Disputes. Defaults to the value of `dispute_management`.
         */
        smart_disputes_management?: boolean;
      }
    }

    export namespace PaymentMethodSettings {
      export interface Features {
        /**
         * Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. This is `false` by default.
         */
        disable_stripe_user_authentication?: boolean;
      }
    }

    export namespace Payments {
      export interface Features {
        /**
         * Whether to allow capturing and cancelling payment intents. This is `true` by default.
         */
        capture_payments?: boolean;

        /**
         * Whether connected accounts can manage destination charges that are created on behalf of them. This is `false` by default.
         */
        destination_on_behalf_of_charge_management?: boolean;

        /**
         * Whether responding to disputes is enabled, including submitting evidence and accepting disputes. This is `true` by default.
         */
        dispute_management?: boolean;

        /**
         * Whether sending refunds is enabled. This is `true` by default.
         */
        refund_management?: boolean;

        /**
         * Whether to allow connected accounts to submit disputes using Smart Disputes. Defaults to the value of `dispute_management`.
         */
        smart_disputes_management?: boolean;
      }
    }

    export namespace PayoutDetails {
      export interface Features {}
    }

    export namespace PayoutReconciliationReport {
      export interface Features {}
    }

    export namespace Payouts {
      export interface Features {
        /**
         * Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. The default value is the opposite of the `external_account_collection` value. For example, if you don't set `external_account_collection`, it defaults to `true` and `disable_stripe_user_authentication` defaults to `false`.
         */
        disable_stripe_user_authentication?: boolean;

        /**
         * Whether to allow payout schedule to be changed. Defaults to `true` when `controller.losses.payments` is set to `stripe` for the account, otherwise `false`.
         */
        edit_payout_schedule?: boolean;

        /**
         * Whether external account collection is enabled. This feature can only be `false` for accounts where you're responsible for collecting updated information when requirements are due or change, like Custom accounts. The default value for this feature is `true`.
         */
        external_account_collection?: boolean;

        /**
         * Whether instant payouts are enabled for this component.
         */
        instant_payouts?: boolean;

        /**
         * Whether to allow creation of standard payouts. Defaults to `true` when `controller.losses.payments` is set to `stripe` for the account, otherwise `false`.
         */
        standard_payouts?: boolean;
      }
    }

    export namespace PayoutsList {
      export interface Features {}
    }

    export namespace ProductTaxCodeSelector {
      export interface Features {}
    }

    export namespace Recipients {
      export interface Features {
        /**
         * Whether to allow sending money.
         */
        send_money?: boolean;
      }
    }

    export namespace RecipientsList {
      export interface Features {
        /**
         * Whether Stripe user authentication is disabled. This value can only be `true` for accounts where `controller.requirement_collection` is `application` for the account. This is `false` by default.
         */
        disable_stripe_user_authentication?: boolean;

        /**
         * Whether to allow sending money.
         */
        send_money?: boolean;
      }
    }

    export namespace ReportingChart {
      export interface Features {}
    }

    export namespace TaxRegistrations {
      export interface Features {}
    }

    export namespace TaxSettings {
      export interface Features {}
    }

    export namespace TaxThresholdMonitoring {
      export interface Features {}
    }

    export namespace TerminalHardwareOrders {
      export interface Features {}
    }

    export namespace TerminalHardwareShop {
      export interface Features {}
    }
  }
}
