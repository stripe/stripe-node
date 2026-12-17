---
title: Add a v1 namespace for API services
pr_url: https://github.com/stripe/stripe-node/pull/2931
semver_level: minor
released_in_version: 23.3.0
---

All top-level, non-[v2 API services](https://docs.stripe.com/api-v2-overview) on `Stripe` are made available under the new `v1` namespace. For example, you can now write:

```typescript
const stripe = new Stripe('sk_test_...');
stripe.v1.customers.list(); // recommended way to access v1 endpoints
```

The existing accessor:
```typescript
stripe.customers.list() // existing way to access v1 endpoints
```
remains supported but will be marked as deprecated in the next major release.
