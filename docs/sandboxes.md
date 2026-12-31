# Sandboxes

A Nodus sandbox is an isolated Linux microVM (4 vCPU, 8 GiB by default) for agents and code execution. It starts in about 2 seconds when capacity is running, runs commands as `root` or another user, holds files, serves ports at public HTTPS addresses, and can be paused, resumed and snapshotted.

Every operation below is in each SDK, the CLI, REST and MCP; see the [operations reference](operations.md) for exact names and fields.

## Lifecycle

| Step | Operation | Notes |
|---|---|---|
| Create | `sandbox.create` | `template`: `base` (default), `helix` (base plus [Helix](helix.md) and Z3), or a snapshot ID. `timeout_seconds`: how long it may run, default 300 (5 minutes). Returns the sandbox, including `sandboxID`. |
| Inspect | `sandbox.get`, `sandbox.list` | `list` returns this workspace's running and paused sandboxes. |
| Extend | `sandbox.set_timeout` | The sandbox ends `timeout_seconds` from now, within 24 hours of its start. |
| Pause / resume | `sandbox.pause`, `sandbox.resume` | Paused sandboxes are free. `memory: false` keeps only the filesystem. |
| End | `sandbox.kill` | Its files are gone afterwards. A sandbox also ends by itself at its timeout. |

Always kill sandboxes you no longer need, in a `finally` / `defer` block, so they stop costing money and free their slot.

```python
from nodus_compute import Nodus
nodus = Nodus()
sbx = nodus.sandbox.create(timeout_seconds=600)
try:
    ...
finally:
    nodus.sandbox.kill(sandbox_id=sbx["sandboxID"])
```

## Commands

`sandbox.run_command` runs a shell command with `bash -l -c` and waits for it:

| Input | Meaning |
|---|---|
| `command` | The shell command (up to 100,000 characters). |
| `cwd` | Working directory; default the user's home. |
| `user` | Linux user; default the sandbox's default user. |
| `timeout_seconds` | Stop waiting after this long (1–600, default 60). |

It returns `exit_code`, `stdout`, `stderr` and `timed_out`. A non-zero exit code is a normal result, not an error.

```ts
const r = await nodus.sandbox.runCommand({ sandbox_id: id, command: 'pip install numpy && python3 -c "import numpy; print(numpy.__version__)"', timeout_seconds: 300 });
if (r.exit_code !== 0) console.error(r.stderr);
```

## Files

- `sandbox.write_file` writes a UTF-8 text file of up to 1 MiB and creates parent directories. Returns `path` and `bytes`.
- `sandbox.read_file` reads a file of up to 1 MiB. Text comes back as is; other bytes come back base64-encoded, with `encoding` telling you which.

Paths are absolute or relative to the user's home. For larger or binary transfers, write them with a command (for example `curl` from inside the sandbox) or use the E2B-compatible file API.

## Ports and previews

A server listening on a port inside a sandbox is public at `https://<port>-<sandbox id>.nodus-compute.ai`. `sandbox.get_preview_url` returns that address for a port. Anyone with the link can reach it, so don't serve anything you wouldn't share with whoever has the link.

## Snapshots

- `sandbox.snapshot.create` saves a running sandbox's filesystem and memory and returns a snapshot ID (`snap-...`).
- `sandbox.create` with `template: "<snapshot ID>"` starts new sandboxes from it.
- `sandbox.snapshot.list` and `sandbox.snapshot.delete` manage them.

Snapshots are private to your workspace. Today a snapshot is kept while capacity is running; one may be lost after a quiet period with nothing paused, so treat snapshots as a cache you can rebuild.

## Limits

| Limit | Value |
|---|---|
| Size | `base`: 4 vCPU, 8 GiB memory (default). `base-2cpu-4gb` and `base-8cpu-16gb`: pass one as `template`. A snapshot starts at the size it was saved from. |
| Concurrent sandboxes per workspace | 20 (running and paused both count). Contact us to raise it. |
| Longest lifetime | 24 hours from each start. Longer requests are shortened to what is left. |
| Default lifetime | 5 minutes (`timeout_seconds: 300`) |
| Start time | About 2 seconds when capacity is running; about 20 seconds to a minute or two for the first sandbox after a quiet period. |
| File read/write through the API | 1 MiB per call |
| Command wait | up to 600 seconds per `run_command` |
| Request body | 4 MiB |

At the concurrency limit, create returns `429 sandbox_limit`. When all capacity is in use it returns `503 no_capacity` (retryable).

## Pricing

| | |
|---|---|
| 2 vCPU, 4 GiB | $0.1094 an hour, billed by the second |
| 4 vCPU, 8 GiB | $0.2188 an hour, billed by the second |
| 8 vCPU, 16 GiB | $0.4376 an hour, billed by the second |
| Paused sandboxes and snapshots | Free |

Pay after use. A new account can run up to $5 of sandboxes without a card; add a card on [Billing](https://console.nodus-compute.ai/billing) to go past that. Starting a sandbox holds the cost of the time it asks for (its timeout) against your account, and extending it holds the extra time first; you pay only for the seconds it ran. When an account has reached what it can owe, `sandbox.create` and `sandbox.set_timeout` return `402` with a message that links to Billing. See [Billing](billing.md).

## Isolation

Each sandbox is its own microVM. Sandboxes and keys belong to one workspace: another workspace's key gets `404` for your sandboxes and never sees them in a list. Sign-in cookies for nodus-compute.ai are never sent to sandboxes or their preview addresses.

## E2B compatibility

Nodus sandboxes also speak the E2B API, so the E2B SDKs for Python and JavaScript work unchanged:

```sh
export E2B_API_KEY=<your Nodus API key>
export E2B_API_URL=https://api.nodus-compute.ai
export E2B_DOMAIN=nodus-compute.ai
```

Both APIs reach the same sandboxes, limits and billing.
