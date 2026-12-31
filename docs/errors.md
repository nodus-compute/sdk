# Errors and retries

Every failure from the Nodus API has one shape, whatever the operation or product:

```json
{ "error": { "code": "sandbox_limit", "message": "Human-readable explanation.", "retryable": false } }
```

- `code` is a stable, machine-readable string. Branch on it, not on the message.
- `message` is for people and may change.
- `retryable` is `true` when the same request may succeed later unchanged. The API sets it for every `429` and `5xx` answer, and when a backend says so.

Each SDK raises one error type carrying the HTTP status and these three fields:

| Language | Type | Fields |
|---|---|---|
| TypeScript / JavaScript | `NodusError` | `status`, `code`, `message`, `retryable` |
| Python | `NodusError` | `status`, `code`, `message`, `retryable` |
| Rust | `NodusError` (`nodus_compute::Result<T>`) | `status`, `code`, `message`, `retryable` |
| Go | `*nodus.Error` (use `errors.As`) | `Status`, `Code`, `Message`, `Retryable` |
| CLI | error JSON on stderr | exit code 1; 2 for usage errors |

## Retries

The SDKs retry a request automatically only when the API marks it `retryable: true`: up to 2 more attempts, waiting 250 ms and then 500 ms. Everything else is returned to you at once. Set the number of retries with `maxRetries` (TS), `max_retries` (Python) or `MaxRetries` (Go); the default request timeout is 60 seconds.

Network failures (DNS, connection reset, timeout) surface as `code: "network_error"` with `status: 0` and are not retried automatically, because a create may already have happened. Retry them yourself where the operation is safe to repeat, or check state first (for example `sandbox.list`). `gpu.launch` takes a `request_id` so that repeating a launch returns the same launch instead of renting twice.

A response that is not the JSON error shape (for example from a proxy) becomes `code: "http_<status>"` with the start of the body as the message.

## Common codes

| Status | Code | Meaning | Retryable |
|---|---|---|---|
| 400 | `invalid_input` | An input field is missing, has the wrong type or breaks a limit; the message names the field. | no |
| 400 | `invalid_json` | The body is not JSON. | no |
| 401 | `missing_api_key`, `invalid_api_key` | See [Authentication](authentication.md). | no |
| 402 | `payment_required` | The account has reached what it can owe; add a card on [Billing](https://console.nodus-compute.ai/billing). | no |
| 403 | `missing_scope` | The key lacks the operation's scope. | no |
| 404 | `not_found`, `sandbox_not_found` | No such resource in this workspace. | no |
| 405 | `method_not_allowed` | Wrong HTTP method for the path. | no |
| 409 | `conflict` | The resource is in a state that does not allow the operation. | no |
| 413 | `too_large` | The request body is too large (4 MiB). | no |
| 429 | `sandbox_limit` | The workspace is at its concurrent sandbox limit; kill one to free a slot. | yes (every 429 is marked retryable; it succeeds once a slot is free) |
| 429 | `rate_limited` | Too many requests. | yes |
| 501 | `not_implemented` | A [planned](planned.md) operation. | no |
| 5xx | `bad_gateway`, `backend_error` | An upstream service failed. | yes |
| 503 | `no_capacity`, `unavailable` | No capacity right now. | yes |

Sandbox and GPU backends can return more specific codes than these; they always use the same shape.
