/**
 * Request-scoped SDK adoption labels, carried in `last_request_metrics.usage`.
 *
 * - `sdk_adoption_v1`: the request uses this classification contract.
 * - `sdk_entrypoint:<value>`: the SDK interface used. Node has no
 *   resource/static alternative, so every service call is `stripe_client`.
 * - `sdk_namespace:<value>`: which accessor the caller navigated through.
 */

export type SdkNamespace =
  | 'explicit_v1'
  | 'root'
  | 'v2'
  | 'unknown'
  | 'not_applicable';

export const SDK_ADOPTION_MARKER = 'sdk_adoption_v1';
const ENTRYPOINT_PREFIX = 'sdk_entrypoint:';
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
    (label) =>
      label !== SDK_ADOPTION_MARKER &&
      !label.startsWith(ENTRYPOINT_PREFIX) &&
      !label.startsWith(NAMESPACE_PREFIX)
  );
  labels.push(
    SDK_ADOPTION_MARKER,
    `${ENTRYPOINT_PREFIX}stripe_client`,
    `${NAMESPACE_PREFIX}${namespace}`
  );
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
      child._usageNamespace = namespace;
    } else if (isNamespace(child, key)) {
      tagNamespace(child, namespace);
    }
  }
}

/**
 * Builds a distinct view of a resource or namespace tree that shares all
 * state and behavior with the original but reports `root` provenance. Views
 * are built once, so repeated access returns the same object.
 */
export function makeRootView<T extends Node>(node: T): T {
  if (isResource(node)) {
    const view = Object.create(node);
    view._usageNamespace = 'root';
    return view;
  }
  const view = Object.create(Object.getPrototypeOf(node));
  for (const key of Object.keys(node)) {
    const child = node[key];
    view[key] =
      isResource(child) || isNamespace(child, key)
        ? makeRootView(child)
        : child;
  }
  return view;
}
