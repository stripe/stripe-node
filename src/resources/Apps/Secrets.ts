// File generated from our OpenAPI spec

import {StripeResource} from '../../StripeResource.js';
import {OtherString, PaginationParams} from '../../shared.js';
import {RequestOptions, ApiListPromise, Response} from '../../lib.js';

export class SecretResource extends StripeResource {
  /**
   * List all secrets stored on the given scope.
   */
  list(
    params: Apps.SecretListParams,
    options?: RequestOptions
  ): ApiListPromise<Secret> {
    return this._makeRequest('GET', '/v1/apps/secrets', params, options, {
      methodType: 'list',
    }) as any;
  }
  /**
   * Create or replace a secret in the secret store.
   */
  create(
    params: Apps.SecretCreateParams,
    options?: RequestOptions
  ): Promise<Response<Secret>> {
    return this._makeRequest(
      'POST',
      '/v1/apps/secrets',
      params,
      options
    ) as any;
  }
  /**
   * Finds a secret in the secret store by name and scope.
   */
  find(
    params: Apps.SecretFindParams,
    options?: RequestOptions
  ): Promise<Response<Secret>> {
    return this._makeRequest(
      'GET',
      '/v1/apps/secrets/find',
      params,
      options
    ) as any;
  }
  /**
   * Deletes a secret from the secret store by name and scope.
   */
  deleteWhere(
    params: Apps.SecretDeleteWhereParams,
    options?: RequestOptions
  ): Promise<Response<Secret>> {
    return this._makeRequest(
      'POST',
      '/v1/apps/secrets/delete',
      params,
      options
    ) as any;
  }
}
export interface Secret {
  /**
   * Unique identifier for the object.
   */
  id: string;

  /**
   * String representing the object's type. Objects of the same type share the same value.
   */
  object: 'apps.secret';

  /**
   * Time at which the object was created. Measured in seconds since the Unix epoch.
   */
  created: number;

  /**
   * If true, indicates that this secret has been deleted
   */
  deleted?: boolean;

  /**
   * The Unix timestamp for the expiry time of the secret, after which the secret deletes.
   */
  expires_at: number | null;

  /**
   * If the object exists in live mode, the value is `true`. Otherwise, the value is `false`, including for objects in a sandbox.
   */
  livemode: boolean;

  /**
   * A name for the secret that's unique within the scope.
   */
  name: string;

  /**
   * The plaintext secret value to be stored.
   */
  payload?: string | null;

  scope: Secret.Scope;
}
export namespace Secret {
  export interface Scope {
    /**
     * The secret scope type.
     */
    type: Scope.Type;

    /**
     * The user ID, if type is set to "user"
     */
    user?: string;
  }

  export namespace Scope {
    export type Type = 'account' | 'user' | OtherString;
  }
}
export namespace Apps {
  export interface SecretCreateParams {
    /**
     * A name for the secret that's unique within the scope.
     */
    name: string;

    /**
     * The plaintext secret value to be stored.
     */
    payload: string;

    /**
     * Specifies the scoping of the secret. Requests originating from UI extensions can only access account-scoped secrets or secrets scoped to their own user.
     */
    scope: SecretCreateParams.Scope;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;

    /**
     * The Unix timestamp for the expiry time of the secret, after which the secret deletes.
     */
    expires_at?: number;
  }

  export namespace SecretCreateParams {
    export interface Scope {
      /**
       * The secret scope type.
       */
      type: Scope.Type;

      /**
       * The user ID. This field is required if `type` is set to `user`, and should not be provided if `type` is set to `account`.
       */
      user?: string;
    }

    export namespace Scope {
      export type Type = 'account' | 'user' | OtherString;
    }
  }
}
export namespace Apps {
  export interface SecretListParams extends PaginationParams {
    /**
     * Specifies the scoping of the secret. Requests originating from UI extensions can only access account-scoped secrets or secrets scoped to their own user.
     */
    scope: SecretListParams.Scope;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }

  export namespace SecretListParams {
    export interface Scope {
      /**
       * The secret scope type.
       */
      type: Scope.Type;

      /**
       * The user ID. This field is required if `type` is set to `user`, and should not be provided if `type` is set to `account`.
       */
      user?: string;
    }

    export namespace Scope {
      export type Type = 'account' | 'user' | OtherString;
    }
  }
}
export namespace Apps {
  export interface SecretDeleteWhereParams {
    /**
     * A name for the secret that's unique within the scope.
     */
    name: string;

    /**
     * Specifies the scoping of the secret. Requests originating from UI extensions can only access account-scoped secrets or secrets scoped to their own user.
     */
    scope: SecretDeleteWhereParams.Scope;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }

  export namespace SecretDeleteWhereParams {
    export interface Scope {
      /**
       * The secret scope type.
       */
      type: Scope.Type;

      /**
       * The user ID. This field is required if `type` is set to `user`, and should not be provided if `type` is set to `account`.
       */
      user?: string;
    }

    export namespace Scope {
      export type Type = 'account' | 'user' | OtherString;
    }
  }
}
export namespace Apps {
  export interface SecretFindParams {
    /**
     * A name for the secret that's unique within the scope.
     */
    name: string;

    /**
     * Specifies the scoping of the secret. Requests originating from UI extensions can only access account-scoped secrets or secrets scoped to their own user.
     */
    scope: SecretFindParams.Scope;

    /**
     * Specifies which fields in the response should be expanded.
     */
    expand?: Array<string>;
  }

  export namespace SecretFindParams {
    export interface Scope {
      /**
       * The secret scope type.
       */
      type: Scope.Type;

      /**
       * The user ID. This field is required if `type` is set to `user`, and should not be provided if `type` is set to `account`.
       */
      user?: string;
    }

    export namespace Scope {
      export type Type = 'account' | 'user' | OtherString;
    }
  }
}
