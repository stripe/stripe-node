/**
 * Request-scoped SDK adoption labels, carried in `last_request_metrics.usage`.
 *
 * - `sdk_namespace:<value>`: which accessor the caller navigated through.
 */

export type SdkNamespace = 'v1' | 'root' | 'v2' | 'unknown' | 'not_applicable';

const NAMESPACE_PREFIX = 'sdk_namespace:';

/**
 * Returns a fresh usage array holding the caller's existing labels plus the
 * adoption labels. Never mutates the input, which may be shared by every call
 * to a generated method.
 */
export function withSdkAdoptionUsage(
  usage: ReadonlyArray<string> | undefined,
  namespace: SdkNamespace = 'unknown'
): Array<string> {
  const labels = (usage || []).filter(
    (label) => !label.startsWith(NAMESPACE_PREFIX)
  );
  labels.push(`${NAMESPACE_PREFIX}${namespace}`);
  return labels;
}

type Node = Record<string, any>;

const isResource = (node: any): boolean =>
  !!node && typeof node._makeRequest === 'function';

// Version roots (`V1`/`V2`) keep a back-reference to the client under `stripe`.
const isNamespace = (node: any, key: string): boolean =>
  key !== 'stripe' && !!node && typeof node === 'object' && !isResource(node);

/** Tags every resource beneath a namespace object, in place. */
export function tagNamespace(node: Node, namespace: SdkNamespace): void {
  for (const key of Object.keys(node)) {
    const child = node[key];
    if (isResource(child)) {
      tagResource(child, namespace);
    } else if (isNamespace(child, key)) {
      tagNamespace(child, namespace);
    }
  }
}

// Resources can nest sub-resources (e.g. `v2.core.accounts.persons`). Only
// descend into children that are themselves resources: a resource also holds
// back-references to the client (`_stripe`), which must never be traversed.
function tagResource(resource: Node, namespace: SdkNamespace): void {
  resource._usageNamespace = namespace;
  for (const child of Object.values(resource)) {
    if (isResource(child)) {
      tagResource(child, namespace);
    }
  }
}
