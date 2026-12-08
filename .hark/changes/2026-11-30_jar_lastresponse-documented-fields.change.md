---
title: "`lastResponse` now contains only its documented fields: `headers`, `requestId`, `statusCode`, `apiVersion`, `idempotencyKey`, and `stripeAccount`"
pr_url: https://github.com/stripe/stripe-node/pull/2940
semver_level: patch
jira_tickets_closed:
- RUN_DEVSDK-3776
released_in_version: 23.3.0
---

- With the default Node HTTP client, `lastResponse` used to be the underlying `http.IncomingMessage`. It is now a plain object with the six fields above, holding the same values as before. Code that read other properties of the raw response through `lastResponse`, such as `statusMessage`, `rawHeaders`, or `req`, no longer works.
- With the fetch HTTP client, `lastResponse.headers` is now a plain object mapping lowercase header names to values, as declared in the TypeScript types, instead of a `Headers` instance.
