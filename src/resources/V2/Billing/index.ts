// File generated from our OpenAPI spec

import {Stripe} from '../../../stripe.core.js';
import {V2 as V2Namespace0, Contract, ContractResource} from './Contracts.js';
import {
  V2 as V2Namespace1,
  MeterEvent,
  MeterEventResource,
} from './MeterEvents.js';
import {
  V2 as V2Namespace2,
  MeterEventAdjustment,
  MeterEventAdjustmentResource,
} from './MeterEventAdjustments.js';
import {
  V2 as V2Namespace3,
  MeterEventSession,
  MeterEventSessionResource,
} from './MeterEventSession.js';
import {
  V2 as V2Namespace4,
  MeterEventStreamResource,
} from './MeterEventStream.js';
import {ContractTerm} from './ContractTerms.js';
import {ContractTermQuantityChange} from './ContractTermQuantityChanges.js';

export {Contract} from './Contracts.js';
export {MeterEvent} from './MeterEvents.js';
export {MeterEventAdjustment} from './MeterEventAdjustments.js';
export {MeterEventSession} from './MeterEventSession.js';
export {ContractTerm} from './ContractTerms.js';
export {ContractTermQuantityChange} from './ContractTermQuantityChanges.js';

export class Billing {
  contracts: ContractResource;
  meterEvents: MeterEventResource;
  meterEventAdjustments: MeterEventAdjustmentResource;
  meterEventSession: MeterEventSessionResource;
  meterEventStream: MeterEventStreamResource;

  constructor(private readonly stripe: Stripe) {
    this.contracts = new ContractResource(stripe);
    this.meterEvents = new MeterEventResource(stripe);
    this.meterEventAdjustments = new MeterEventAdjustmentResource(stripe);
    this.meterEventSession = new MeterEventSessionResource(stripe);
    this.meterEventStream = new MeterEventStreamResource(stripe);
  }
}

export declare namespace Billing {
  export import ContractListParams = V2Namespace0.Billing.ContractListParams;
  export import ContractCreateParams = V2Namespace0.Billing.ContractCreateParams;
  export import ContractDeleteParams = V2Namespace0.Billing.ContractDeleteParams;
  export import ContractRetrieveParams = V2Namespace0.Billing.ContractRetrieveParams;
  export import ContractUpdateParams = V2Namespace0.Billing.ContractUpdateParams;
  export import ContractActivateParams = V2Namespace0.Billing.ContractActivateParams;
  export import ContractCancelParams = V2Namespace0.Billing.ContractCancelParams;
  export {Contract, ContractResource};
  export import MeterEventCreateParams = V2Namespace1.Billing.MeterEventCreateParams;
  export {MeterEvent, MeterEventResource};
  export import MeterEventAdjustmentCreateParams = V2Namespace2.Billing.MeterEventAdjustmentCreateParams;
  export {MeterEventAdjustment, MeterEventAdjustmentResource};
  export import MeterEventSessionCreateParams = V2Namespace3.Billing.MeterEventSessionCreateParams;
  export {MeterEventSession, MeterEventSessionResource};
  export {ContractTerm};
  export {ContractTermQuantityChange};
}
