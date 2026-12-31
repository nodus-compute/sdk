# API keys

The `keys` area manages a workspace's API keys. These operations need a signed-in workspace owner: call them from the [Console](https://console.nodus-compute.ai/keys) (which uses the same API) or with an owner's session. An API key gets `403 forbidden` for them, so a leaked key can never create, list or revoke keys.

| Operation | What it does |
|---|---|
| `keys.list` | The workspace's API keys: `id`, `label`, `created`, `scopes` (no secrets). |
| `keys.create` | Create a key. `label` is required; `scopes` is optional. The secret is returned once. |
| `keys.revoke` | Revoke a key by `key_id`. It stops working at once. |

## Scopes

`scopes` is a comma-separated list of grants:

| Grant | Allows |
|---|---|
| `*` | Everything (the default when `scopes` is omitted). |
| `*:read` | Every read-only operation, nothing that changes state or costs money. |
| `<area>:read` | Read-only operations of one area, e.g. `sandbox:read`, `gpu:read`, `billing:read`. |
| `<area>:write` | Every operation of one area, including its reads, e.g. `sandbox:write`. |

Examples: `sandbox:write` for an agent that only uses sandboxes; `sandbox:write,billing:read` for one that also watches spend; `*:read` for dashboards. The scope of every operation is in the [operations reference](operations.md).
