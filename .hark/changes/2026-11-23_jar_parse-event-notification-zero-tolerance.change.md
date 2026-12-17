---
title: Fix `parseEventNotification` and `parseEventNotificationAsync` ignoring a `tolerance` of `0`
pr_url: https://github.com/stripe/stripe-node/pull/2937
semver_level: patch
released_in_version: 23.3.0
---

A `tolerance` of `0` now works the same as it does with `constructEvent` and `verifyHeader` instead of substituting in the default tolerance of 300 seconds.
