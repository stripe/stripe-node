// File generated from our OpenAPI spec

import {StripeResource} from '../../../../StripeResource.js';
import * as MoneyManagement from './../../../V2/MoneyManagement/index.js';
import {OtherString} from '../../../../shared.js';
import {RequestOptions, Response} from '../../../../lib.js';

export class InboundTransferResource extends StripeResource {
  /**
   * Fails an InboundTransfer for testing purposes in a Sandbox environment.
   */
  fail(
    id: string,
    params?: V2.TestHelpers.MoneyManagement.InboundTransferFailParams,
    options?: RequestOptions
  ): Promise<Response<MoneyManagement.InboundTransfer>> {
    return this._makeRequest(
      'POST',
      `/v2/test_helpers/money_management/inbound_transfers/${encodeURIComponent(
        id
      )}/fail`,
      params,
      options
    ) as any;
  }
  /**
   * Succeeds an InboundTransfer for testing purposes in a Sandbox environment.
   */
  succeed(
    id: string,
    params?: V2.TestHelpers.MoneyManagement.InboundTransferSucceedParams,
    options?: RequestOptions
  ): Promise<Response<MoneyManagement.InboundTransfer>> {
    return this._makeRequest(
      'POST',
      `/v2/test_helpers/money_management/inbound_transfers/${encodeURIComponent(
        id
      )}/succeed`,
      params,
      options
    ) as any;
  }
}
export namespace V2 {
  export namespace TestHelpers {
    export namespace MoneyManagement {
      export interface InboundTransferFailParams {
        /**
         * The failure reason to attach to the failed InboundTransfer.
         */
        failure_reason?: InboundTransferFailParams.FailureReason;

        /**
         * The ACH return code to simulate, such as `R01`. Supported only for ACH InboundTransfers. When `failure_reason` is omitted, it's derived from this code.
         */
        return_code?: string;
      }

      export namespace InboundTransferFailParams {
        export type FailureReason =
          | 'bank_account_closed'
          | 'bank_account_not_found'
          | 'bank_debit_could_not_be_processed'
          | 'bank_debit_not_authorized'
          | 'insufficient_funds'
          | OtherString;
      }
    }
  }
}
export namespace V2 {
  export namespace TestHelpers {
    export namespace MoneyManagement {
      export interface InboundTransferSucceedParams {}
    }
  }
}
