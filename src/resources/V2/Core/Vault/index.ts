// File generated from our OpenAPI spec

import {Stripe} from '../../../../stripe.core.js';
import {
  V2 as V2Namespace0,
  GbBankAccount,
  GbBankAccountResource,
} from './GbBankAccounts.js';
import {
  V2 as V2Namespace1,
  NetworkToken,
  NetworkTokenResource,
} from './NetworkTokens.js';
import {
  V2 as V2Namespace2,
  OutboundRoute,
  OutboundRouteResource,
} from './OutboundRoutes.js';
import {
  V2 as V2Namespace3,
  UsBankAccount,
  UsBankAccountResource,
} from './UsBankAccounts.js';

export {GbBankAccount} from './GbBankAccounts.js';
export {NetworkToken} from './NetworkTokens.js';
export {OutboundRoute} from './OutboundRoutes.js';
export {UsBankAccount} from './UsBankAccounts.js';

export class Vault {
  gbBankAccounts: GbBankAccountResource;
  networkTokens: NetworkTokenResource;
  outboundRoutes: OutboundRouteResource;
  usBankAccounts: UsBankAccountResource;

  constructor(private readonly stripe: Stripe) {
    this.gbBankAccounts = new GbBankAccountResource(stripe);
    this.networkTokens = new NetworkTokenResource(stripe);
    this.outboundRoutes = new OutboundRouteResource(stripe);
    this.usBankAccounts = new UsBankAccountResource(stripe);
  }
}

export declare namespace Vault {
  export import GbBankAccountListParams = V2Namespace0.Core.Vault.GbBankAccountListParams;
  export import GbBankAccountCreateParams = V2Namespace0.Core.Vault.GbBankAccountCreateParams;
  export import GbBankAccountRetrieveParams = V2Namespace0.Core.Vault.GbBankAccountRetrieveParams;
  export import GbBankAccountArchiveParams = V2Namespace0.Core.Vault.GbBankAccountArchiveParams;
  export import GbBankAccountUnarchiveParams = V2Namespace0.Core.Vault.GbBankAccountUnarchiveParams;
  export {GbBankAccount, GbBankAccountResource};
  export import NetworkTokenCreateParams = V2Namespace1.Core.Vault.NetworkTokenCreateParams;
  export import NetworkTokenCreateFromCredentialParams = V2Namespace1.Core.Vault.NetworkTokenCreateFromCredentialParams;
  export import NetworkTokenRetrieveParams = V2Namespace1.Core.Vault.NetworkTokenRetrieveParams;
  export import NetworkTokenGenerateCryptogramParams = V2Namespace1.Core.Vault.NetworkTokenGenerateCryptogramParams;
  export {NetworkToken, NetworkTokenResource};
  export import OutboundRouteListParams = V2Namespace2.Core.Vault.OutboundRouteListParams;
  export import OutboundRouteCreateParams = V2Namespace2.Core.Vault.OutboundRouteCreateParams;
  export import OutboundRouteDeleteParams = V2Namespace2.Core.Vault.OutboundRouteDeleteParams;
  export import OutboundRouteRetrieveParams = V2Namespace2.Core.Vault.OutboundRouteRetrieveParams;
  export import OutboundRouteUpdateParams = V2Namespace2.Core.Vault.OutboundRouteUpdateParams;
  export {OutboundRoute, OutboundRouteResource};
  export import UsBankAccountListParams = V2Namespace3.Core.Vault.UsBankAccountListParams;
  export import UsBankAccountCreateParams = V2Namespace3.Core.Vault.UsBankAccountCreateParams;
  export import UsBankAccountRetrieveParams = V2Namespace3.Core.Vault.UsBankAccountRetrieveParams;
  export import UsBankAccountUpdateParams = V2Namespace3.Core.Vault.UsBankAccountUpdateParams;
  export import UsBankAccountArchiveParams = V2Namespace3.Core.Vault.UsBankAccountArchiveParams;
  export import UsBankAccountConfirmMicrodepositsParams = V2Namespace3.Core.Vault.UsBankAccountConfirmMicrodepositsParams;
  export import UsBankAccountSendMicrodepositsParams = V2Namespace3.Core.Vault.UsBankAccountSendMicrodepositsParams;
  export import UsBankAccountUnarchiveParams = V2Namespace3.Core.Vault.UsBankAccountUnarchiveParams;
  export {UsBankAccount, UsBankAccountResource};
}
