# Authentication

Every request carries a Nodus API key. Create one on [API Keys](https://console.nodus-compute.ai/keys) in the Console; the secret is shown once, so store it in a secret manager or environment variable.

## Environment

| Variable | Meaning | Default |
|---|---|---|
| `NODUS_API_KEY` | Your API key. Sent as `Authorization: Bearer <key>`. | none |
| `NODUS_API_URL` | API base URL. | `https://api.nodus-compute.ai` |

Every SDK and the CLI read both variables when you create a client without arguments. You can also pass them explicitly:

| Language | Explicit configuration |
|---|---|
| TypeScript / JavaScript | `new Nodus({ apiKey, baseUrl, maxRetries, timeoutMs })` |
| Python | `Nodus(api_key=..., base_url=..., max_retries=2, timeout=60.0)` |
| Rust | `Client::new(Some(key), Some(url))?`, `BlockingClient::from_env()?` |
| Go | `nodus.NewClientWith(apiKey, baseURL)` |

The REST API accepts the key as `Authorization: Bearer <key>` or `X-API-Key: <key>`.

## What a key can reach

- A key belongs to one workspace. It sees only that workspace's sandboxes, snapshots, GPU instances, jobs and billing. Another workspace's key gets `404` for your resources and never sees them in a list.
- **Scopes.** A key may be limited to grants such as `sandbox:read`, `sandbox:write`, `gpu:read`, `*:read` (read everything, change nothing) or `*` (everything). `area:write` includes `area:read`. A key created without scopes has every scope. Each operation's required scope is in the [operations reference](operations.md). A call outside the key's scopes fails with `403 missing_scope`, and the MCP server leaves those tools out of `tools/list`.
- **Key management** (`keys.list`, `keys.create`, `keys.revoke`) needs a signed-in workspace owner (the Console session). An API key, even one with `*`, gets `403 forbidden` ("An owner session is required.") for these operations, so a leaked key cannot mint more keys.

## Missing or bad credentials

| Status | `error.code` | Meaning |
|---|---|---|
| 401 | `missing_api_key` | No key was sent. |
| 401 | `invalid_api_key` | The key is unknown, revoked or expired. |
| 403 | `missing_scope` | The key is valid but lacks the operation's scope. |
| 403 | `forbidden` | The operation needs a signed-in owner (key management). |

## Good practice

- Use one key per application or agent, labelled so you can revoke it alone.
- Give agents and CI read-only (`*:read`) or narrowly scoped keys where you can.
- Never commit keys. If one leaks, revoke it on [API Keys](https://console.nodus-compute.ai/keys) and create a new one.
