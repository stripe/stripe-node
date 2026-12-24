---
title: Report which namespace (`v1`, root, or `v2`) API requests are made through in request telemetry
pr_url: https://github.com/stripe/stripe-node/pull/2959
semver_level: minor
---

- Request telemetry (`last_request_metrics.usage`) now includes a `sdk_namespace:<value>` label identifying how a resource was reached. Raw requests, event fetches, and OAuth requests report `not_applicable`. This lets Stripe track adoption of the `v1` namespace relative to the deprecated root accessors.
- The root accessors and the `v1` namespace now expose separate resource objects. They behave identically, but are no longer the same object: `stripe.customers !== stripe.v1.customers`.
