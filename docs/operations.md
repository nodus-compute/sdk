<!-- Generated from the Nodus catalog sha256:056843b4b47a85a0b50e6d382e14296eaa691d992d3e6224a5df73825f299c93. DO NOT EDIT. -->
# Operations reference

Every operation of the Nodus API, generated from the catalog that also generates the SDKs, the CLI, the [OpenAPI spec](https://api.nodus-compute.ai/v1/openapi.json) and the [Remote MCP](https://github.com/nodus-compute/mcp) tools. Catalog version `2026-12-30`, 67 operations, SDK version `0.1.0`.

Each operation has one name in every access point:

- **REST**: `METHOD https://api.nodus-compute.ai/v1/...`. Path fields go in the path, the rest in the JSON body (`POST`, `PUT`) or the query string (`GET`, `DELETE`).
- **MCP tool**: the operation ID with dots as underscores (`sandbox.run_command` → `sandbox_run_command`).
- **CLI**: `nodus <area> <verb...> --field-name value`.
- **SDKs**: one namespace per area and one method per operation.

**Scope** is the API key grant the operation needs (see [Authentication](authentication.md)). **Billed** operations can cost money.

## Contents

- [Sandboxes](#sandboxes): [`sandbox.create`](#sandboxcreate), [`sandbox.list`](#sandboxlist), [`sandbox.get`](#sandboxget), [`sandbox.kill`](#sandboxkill), [`sandbox.pause`](#sandboxpause), [`sandbox.resume`](#sandboxresume), [`sandbox.set_timeout`](#sandboxset_timeout), [`sandbox.run_command`](#sandboxrun_command), [`sandbox.write_file`](#sandboxwrite_file), [`sandbox.read_file`](#sandboxread_file), [`sandbox.get_preview_url`](#sandboxget_preview_url), [`sandbox.snapshot.create`](#sandboxsnapshotcreate), [`sandbox.snapshot.list`](#sandboxsnapshotlist), [`sandbox.snapshot.delete`](#sandboxsnapshotdelete)
- [GPU workspaces](#gpu-workspaces): [`gpu.offers.list`](#gpuofferslist), [`gpu.workspace.get`](#gpuworkspaceget), [`gpu.instances.list`](#gpuinstanceslist), [`gpu.launch`](#gpulaunch), [`gpu.instance.action`](#gpuinstanceaction), [`gpu.jobs.list`](#gpujobslist), [`gpu.job.action`](#gpujobaction)
- [Billing](#billing): [`billing.get`](#billingget)
- [API keys](#api-keys): [`keys.list`](#keyslist), [`keys.create`](#keyscreate), [`keys.revoke`](#keysrevoke)
- [BYOCloud (your own cloud accounts)](#byocloud-your-own-cloud-accounts): [`byoc.get`](#byocget), [`byoc.inventory`](#byocinventory), [`byoc.jobs.list`](#byocjobslist), [`byoc.jobs.plan`](#byocjobsplan), [`byoc.jobs.queue`](#byocjobsqueue), [`byoc.jobs.cancel`](#byocjobscancel), [`byoc.jobs.history`](#byocjobshistory), [`byoc.models.list`](#byocmodelslist), [`byoc.models.enable`](#byocmodelsenable), [`byoc.models.disable`](#byocmodelsdisable), [`byoc.offer.save`](#byocoffersave), [`byoc.offer.clear`](#byocofferclear), [`byoc.inference.models`](#byocinferencemodels), [`byoc.inference.chat`](#byocinferencechat)
- [Market](#market): [`market.listings.browse`](#marketlistingsbrowse), [`market.resale.search`](#marketresalesearch), [`market.message.match`](#marketmessagematch), [`market.shortlists.read`](#marketshortlistsread), [`market.searches.save`](#marketsearchessave), [`market.deals.read`](#marketdealsread), [`market.deals.capture`](#marketdealscapture), [`market.deal.manage`](#marketdealmanage), [`market.sources.list`](#marketsourceslist), [`market.sources.read`](#marketsourcesread), [`market.sources.sync`](#marketsourcessync), [`market.mandates.create`](#marketmandatescreate), [`market.mandates.list`](#marketmandateslist), [`market.mandates.revoke`](#marketmandatesrevoke), [`market.counterparties.discover`](#marketcounterpartiesdiscover), [`market.negotiations.open`](#marketnegotiationsopen), [`market.negotiations.respond`](#marketnegotiationsrespond), [`market.negotiations.read`](#marketnegotiationsread), [`market.negotiations.confirm`](#marketnegotiationsconfirm), [`market.receipts.report`](#marketreceiptsreport), [`market.index.read`](#marketindexread), [`market.leads.discover`](#marketleadsdiscover), [`market.exchange.get`](#marketexchangeget), [`market.exchange.entitlement.get`](#marketexchangeentitlementget), [`market.exchange.order`](#marketexchangeorder)
- [Inference (planned)](#inference-planned): [`inference.chat`](#inferencechat)
- [Training (planned)](#training-planned): [`training.create`](#trainingcreate)
- [Reinforcement learning (planned)](#reinforcement-learning-planned): [`rl.create`](#rlcreate)

## Sandboxes

### `sandbox.create`

Create a sandbox.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/sandboxes` |
| MCP tool | `sandbox_create` |
| CLI | `nodus sandbox create` |
| TypeScript / JavaScript | `await nodus.sandbox.create({ ... })` |
| Python | `nodus.sandbox.create()` |
| Rust | `nodus.sandbox().create(SandboxCreateInput { .. }).await?` |
| Go | `c.Sandbox.Create(ctx, nodus.SandboxCreateInput{ ... })` |
| Scope | `sandbox:write` |
| Billed | yes |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `template` | `string` | no | 'base' (default), or a snapshot ID this workspace made. | max length 69; pattern `^(base\\|snap-[a-f0-9]{16,64})$` |
| `timeout_seconds` | `integer` | no | Seconds it may run before it ends by itself. Default 300. | ≥ 1; ≤ 86400 |

Returns: a JSON object.

### `sandbox.list`

List this workspace's running and paused sandboxes.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/sandboxes` |
| MCP tool | `sandbox_list` |
| CLI | `nodus sandbox list` |
| TypeScript / JavaScript | `await nodus.sandbox.list()` |
| Python | `nodus.sandbox.list()` |
| Rust | `nodus.sandbox().list(SandboxListInput { .. }).await?` |
| Go | `c.Sandbox.List(ctx, nodus.SandboxListInput{ ... })` |
| Scope | `sandbox:read` (read-only) |
| Billed | no |

_No input fields._

Returns: an array of objects.

### `sandbox.get`

Get one sandbox.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/sandboxes/{sandbox_id}` |
| MCP tool | `sandbox_get` |
| CLI | `nodus sandbox get --sandbox-id <sandbox_id>` |
| TypeScript / JavaScript | `await nodus.sandbox.get({ ... })` |
| Python | `nodus.sandbox.get(sandbox_id=...)` |
| Rust | `nodus.sandbox().get(SandboxGetInput { .. }).await?` |
| Go | `c.Sandbox.Get(ctx, nodus.SandboxGetInput{ ... })` |
| Scope | `sandbox:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `sandbox_id` (path) | `string` | yes | Sandbox ID, as sandbox.create or sandbox.list returns it. | max length 64; pattern `^[a-z0-9][a-z0-9-]{0,63}$` |

Returns: a JSON object.

### `sandbox.kill`

End a sandbox now; its files are gone afterwards.

| | |
|---|---|
| Status | live |
| REST | `DELETE /v1/sandboxes/{sandbox_id}` |
| MCP tool | `sandbox_kill` |
| CLI | `nodus sandbox kill --sandbox-id <sandbox_id>` |
| TypeScript / JavaScript | `await nodus.sandbox.kill({ ... })` |
| Python | `nodus.sandbox.kill(sandbox_id=...)` |
| Rust | `nodus.sandbox().kill(SandboxKillInput { .. }).await?` |
| Go | `c.Sandbox.Kill(ctx, nodus.SandboxKillInput{ ... })` |
| Scope | `sandbox:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `sandbox_id` (path) | `string` | yes | Sandbox ID, as sandbox.create or sandbox.list returns it. | max length 64; pattern `^[a-z0-9][a-z0-9-]{0,63}$` |

Returns: a JSON object.

### `sandbox.pause`

Pause a sandbox (billing stops until it resumes).

| | |
|---|---|
| Status | live |
| REST | `POST /v1/sandboxes/{sandbox_id}/pause` |
| MCP tool | `sandbox_pause` |
| CLI | `nodus sandbox pause --sandbox-id <sandbox_id>` |
| TypeScript / JavaScript | `await nodus.sandbox.pause({ ... })` |
| Python | `nodus.sandbox.pause(sandbox_id=...)` |
| Rust | `nodus.sandbox().pause(SandboxPauseInput { .. }).await?` |
| Go | `c.Sandbox.Pause(ctx, nodus.SandboxPauseInput{ ... })` |
| Scope | `sandbox:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `sandbox_id` (path) | `string` | yes | Sandbox ID, as sandbox.create or sandbox.list returns it. | max length 64; pattern `^[a-z0-9][a-z0-9-]{0,63}$` |
| `memory` | `boolean` | no | Keep memory (default true). false keeps only the filesystem. |  |

Returns: a JSON object.

### `sandbox.resume`

Resume a paused sandbox.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/sandboxes/{sandbox_id}/resume` |
| MCP tool | `sandbox_resume` |
| CLI | `nodus sandbox resume --sandbox-id <sandbox_id>` |
| TypeScript / JavaScript | `await nodus.sandbox.resume({ ... })` |
| Python | `nodus.sandbox.resume(sandbox_id=...)` |
| Rust | `nodus.sandbox().resume(SandboxResumeInput { .. }).await?` |
| Go | `c.Sandbox.Resume(ctx, nodus.SandboxResumeInput{ ... })` |
| Scope | `sandbox:write` |
| Billed | yes |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `sandbox_id` (path) | `string` | yes | Sandbox ID, as sandbox.create or sandbox.list returns it. | max length 64; pattern `^[a-z0-9][a-z0-9-]{0,63}$` |
| `timeout_seconds` | `integer` | no | Seconds the sandbox may run from now (at most 24 hours from its start). | ≥ 1; ≤ 86400 |

Returns: a JSON object.

### `sandbox.set_timeout`

Make a sandbox end this many seconds from now.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/sandboxes/{sandbox_id}/timeout` |
| MCP tool | `sandbox_set_timeout` |
| CLI | `nodus sandbox set_timeout --sandbox-id <sandbox_id> --timeout-seconds <timeout_seconds>` |
| TypeScript / JavaScript | `await nodus.sandbox.setTimeout({ ... })` |
| Python | `nodus.sandbox.set_timeout(sandbox_id=..., timeout_seconds=...)` |
| Rust | `nodus.sandbox().set_timeout(SandboxSetTimeoutInput { .. }).await?` |
| Go | `c.Sandbox.SetTimeout(ctx, nodus.SandboxSetTimeoutInput{ ... })` |
| Scope | `sandbox:write` |
| Billed | yes |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `sandbox_id` (path) | `string` | yes | Sandbox ID, as sandbox.create or sandbox.list returns it. | max length 64; pattern `^[a-z0-9][a-z0-9-]{0,63}$` |
| `timeout_seconds` | `integer` | yes | Seconds the sandbox may run from now (at most 24 hours from its start). | ≥ 1; ≤ 86400 |

Returns: a JSON object.

### `sandbox.run_command`

Run a shell command (bash -l -c) and return its exit code, stdout and stderr.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/sandboxes/{sandbox_id}/commands` |
| MCP tool | `sandbox_run_command` |
| CLI | `nodus sandbox run_command --sandbox-id <sandbox_id> --command <command>` |
| TypeScript / JavaScript | `await nodus.sandbox.runCommand({ ... })` |
| Python | `nodus.sandbox.run_command(sandbox_id=..., command=...)` |
| Rust | `nodus.sandbox().run_command(SandboxRunCommandInput { .. }).await?` |
| Go | `c.Sandbox.RunCommand(ctx, nodus.SandboxRunCommandInput{ ... })` |
| Scope | `sandbox:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `sandbox_id` (path) | `string` | yes | Sandbox ID, as sandbox.create or sandbox.list returns it. | max length 64; pattern `^[a-z0-9][a-z0-9-]{0,63}$` |
| `command` | `string` | yes | The shell command. | max length 100000; pattern `\S` |
| `cwd` | `string` | no | Working directory. Default: the user's home. | max length 4096; pattern `\S` |
| `timeout_seconds` | `integer` | no | Stop waiting after this long. Default 60. | ≥ 1; ≤ 600 |
| `user` | `string` | no | Linux user, e.g. 'root'. Default: the sandbox's default user. | max length 32; pattern `^[a-z_][a-z0-9_-]{0,31}$` |

Returns: `exit_code` (`integer`), `stdout` (`string`), `stderr` (`string`), `timed_out` (`boolean`).

### `sandbox.write_file`

Write a UTF-8 text file (up to 1 MiB), creating parent directories.

| | |
|---|---|
| Status | live |
| REST | `PUT /v1/sandboxes/{sandbox_id}/files` |
| MCP tool | `sandbox_write_file` |
| CLI | `nodus sandbox write_file --sandbox-id <sandbox_id> --path <path> --content <content>` |
| TypeScript / JavaScript | `await nodus.sandbox.writeFile({ ... })` |
| Python | `nodus.sandbox.write_file(sandbox_id=..., path=..., content=...)` |
| Rust | `nodus.sandbox().write_file(SandboxWriteFileInput { .. }).await?` |
| Go | `c.Sandbox.WriteFile(ctx, nodus.SandboxWriteFileInput{ ... })` |
| Scope | `sandbox:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `sandbox_id` (path) | `string` | yes | Sandbox ID, as sandbox.create or sandbox.list returns it. | max length 64; pattern `^[a-z0-9][a-z0-9-]{0,63}$` |
| `path` | `string` | yes | File path, absolute or relative to the home directory. | max length 4096; pattern `\S` |
| `content` | `string` | yes | File content (at most 1 MiB as UTF-8). | max length 1048576 |
| `user` | `string` | no | Linux user, e.g. 'root'. Default: the sandbox's default user. | max length 32; pattern `^[a-z_][a-z0-9_-]{0,31}$` |

Returns: `path` (`string`), `bytes` (`integer`).

### `sandbox.read_file`

Read a file (up to 1 MiB); text as is, other bytes as base64.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/sandboxes/{sandbox_id}/files` |
| MCP tool | `sandbox_read_file` |
| CLI | `nodus sandbox read_file --sandbox-id <sandbox_id> --path <path>` |
| TypeScript / JavaScript | `await nodus.sandbox.readFile({ ... })` |
| Python | `nodus.sandbox.read_file(sandbox_id=..., path=...)` |
| Rust | `nodus.sandbox().read_file(SandboxReadFileInput { .. }).await?` |
| Go | `c.Sandbox.ReadFile(ctx, nodus.SandboxReadFileInput{ ... })` |
| Scope | `sandbox:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `sandbox_id` (path) | `string` | yes | Sandbox ID, as sandbox.create or sandbox.list returns it. | max length 64; pattern `^[a-z0-9][a-z0-9-]{0,63}$` |
| `path` | `string` | yes | File path, absolute or relative to the home directory. | max length 4096; pattern `\S` |
| `user` | `string` | no | Linux user, e.g. 'root'. Default: the sandbox's default user. | max length 32; pattern `^[a-z_][a-z0-9_-]{0,31}$` |

Returns: `path` (`string`), `bytes` (`integer`), `content` (`string`), `encoding` (`string`).

### `sandbox.get_preview_url`

The public HTTPS address of a port inside a sandbox.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/sandboxes/{sandbox_id}/preview-url` |
| MCP tool | `sandbox_get_preview_url` |
| CLI | `nodus sandbox get_preview_url --sandbox-id <sandbox_id> --port <port>` |
| TypeScript / JavaScript | `await nodus.sandbox.getPreviewUrl({ ... })` |
| Python | `nodus.sandbox.get_preview_url(sandbox_id=..., port=...)` |
| Rust | `nodus.sandbox().get_preview_url(SandboxGetPreviewUrlInput { .. }).await?` |
| Go | `c.Sandbox.GetPreviewUrl(ctx, nodus.SandboxGetPreviewUrlInput{ ... })` |
| Scope | `sandbox:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `sandbox_id` (path) | `string` | yes | Sandbox ID, as sandbox.create or sandbox.list returns it. | max length 64; pattern `^[a-z0-9][a-z0-9-]{0,63}$` |
| `port` | `integer` | yes | Port a server listens on inside the sandbox. | ≥ 1; ≤ 65535 |

Returns: `url` (`string`), `port` (`integer`).

### `sandbox.snapshot.create`

Snapshot a sandbox's filesystem and memory.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/sandboxes/{sandbox_id}/snapshots` |
| MCP tool | `sandbox_snapshot_create` |
| CLI | `nodus sandbox snapshot create --sandbox-id <sandbox_id>` |
| TypeScript / JavaScript | `await nodus.sandbox.snapshotCreate({ ... })` |
| Python | `nodus.sandbox.snapshot_create(sandbox_id=...)` |
| Rust | `nodus.sandbox().snapshot_create(SandboxSnapshotCreateInput { .. }).await?` |
| Go | `c.Sandbox.SnapshotCreate(ctx, nodus.SandboxSnapshotCreateInput{ ... })` |
| Scope | `sandbox:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `sandbox_id` (path) | `string` | yes | Sandbox ID, as sandbox.create or sandbox.list returns it. | max length 64; pattern `^[a-z0-9][a-z0-9-]{0,63}$` |
| `name` | `string` | no | Optional name. | max length 200 |

Returns: a JSON object.

### `sandbox.snapshot.list`

List this workspace's snapshots.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/snapshots` |
| MCP tool | `sandbox_snapshot_list` |
| CLI | `nodus sandbox snapshot list` |
| TypeScript / JavaScript | `await nodus.sandbox.snapshotList({ ... })` |
| Python | `nodus.sandbox.snapshot_list()` |
| Rust | `nodus.sandbox().snapshot_list(SandboxSnapshotListInput { .. }).await?` |
| Go | `c.Sandbox.SnapshotList(ctx, nodus.SandboxSnapshotListInput{ ... })` |
| Scope | `sandbox:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `sandbox_id` | `string` | no | Only snapshots of this sandbox. | max length 64; pattern `^[a-z0-9][a-z0-9-]{0,63}$` |
| `name` | `string` | no | Only snapshots with this name. | max length 200 |

Returns: an array of objects.

### `sandbox.snapshot.delete`

Delete a snapshot.

| | |
|---|---|
| Status | live |
| REST | `DELETE /v1/snapshots/{snapshot_id}` |
| MCP tool | `sandbox_snapshot_delete` |
| CLI | `nodus sandbox snapshot delete --snapshot-id <snapshot_id>` |
| TypeScript / JavaScript | `await nodus.sandbox.snapshotDelete({ ... })` |
| Python | `nodus.sandbox.snapshot_delete(snapshot_id=...)` |
| Rust | `nodus.sandbox().snapshot_delete(SandboxSnapshotDeleteInput { .. }).await?` |
| Go | `c.Sandbox.SnapshotDelete(ctx, nodus.SandboxSnapshotDeleteInput{ ... })` |
| Scope | `sandbox:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `snapshot_id` (path) | `string` | yes | Snapshot ID (snap-...). | max length 69; pattern `^snap-[a-f0-9]{16,64}$` |

Returns: a JSON object.

## GPU workspaces

### `gpu.offers.list`

GPU offers with live prices.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/gpu/offers` |
| MCP tool | `gpu_offers_list` |
| CLI | `nodus gpu offers list` |
| TypeScript / JavaScript | `await nodus.gpu.offersList({ ... })` |
| Python | `nodus.gpu.offers_list()` |
| Rust | `nodus.gpu().offers_list(GpuOffersListInput { .. }).await?` |
| Go | `c.Gpu.OffersList(ctx, nodus.GpuOffersListInput{ ... })` |
| Scope | `gpu:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `model` | `string` | no | GPU model, e.g. H100. | max length 80 |
| `count` | `integer` | no | GPUs per machine. Default 1. | ≥ 1; ≤ 16 |
| `disk` | `integer` | no | Disk in GB. Default 20. | ≥ 1; ≤ 16384 |
| `location` | `string` | no | Only this location (with refresh and model). | max length 160 |
| `refresh` | `boolean` | no | Ask suppliers now instead of the cached market. |  |
| `locations` | `boolean` | no | One offer per location. |  |

Returns: a JSON object.

### `gpu.workspace.get`

The workspace: balance, SSH key revision and launch features.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/gpu/workspace` |
| MCP tool | `gpu_workspace_get` |
| CLI | `nodus gpu workspace get` |
| TypeScript / JavaScript | `await nodus.gpu.workspaceGet()` |
| Python | `nodus.gpu.workspace_get()` |
| Rust | `nodus.gpu().workspace_get(GpuWorkspaceGetInput { .. }).await?` |
| Go | `c.Gpu.WorkspaceGet(ctx, nodus.GpuWorkspaceGetInput{ ... })` |
| Scope | `gpu:read` (read-only) |
| Billed | no |

_No input fields._

Returns: a JSON object.

### `gpu.instances.list`

This workspace's GPU instances.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/gpu/instances` |
| MCP tool | `gpu_instances_list` |
| CLI | `nodus gpu instances list` |
| TypeScript / JavaScript | `await nodus.gpu.instancesList()` |
| Python | `nodus.gpu.instances_list()` |
| Rust | `nodus.gpu().instances_list(GpuInstancesListInput { .. }).await?` |
| Go | `c.Gpu.InstancesList(ctx, nodus.GpuInstancesListInput{ ... })` |
| Scope | `gpu:read` (read-only) |
| Billed | no |

_No input fields._

Returns: a JSON object.

### `gpu.launch`

Rent a GPU instance on local disk.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/gpu/instances` |
| MCP tool | `gpu_launch` |
| CLI | `nodus gpu launch --request-id <request_id> --name <name> --gpu <gpu> --kind <kind> --included-disk <included_disk> --max-total <max_total> --hours <hours> --ssh-revision <ssh_revision>` |
| TypeScript / JavaScript | `await nodus.gpu.launch({ ... })` |
| Python | `nodus.gpu.launch(request_id=..., name=..., gpu=..., kind=..., included_disk=..., max_total=..., hours=..., ssh_revision=...)` |
| Rust | `nodus.gpu().launch(GpuLaunchInput { .. }).await?` |
| Go | `c.Gpu.Launch(ctx, nodus.GpuLaunchInput{ ... })` |
| Scope | `gpu:write` |
| Billed | yes |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `request_id` | `string` | yes | A new UUID; repeating it returns the same launch. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `name` | `string` | yes |  | max length 48; pattern `^[a-zA-Z0-9][a-zA-Z0-9_-]{0,47}$` |
| `gpu` | `string` | yes | GPU model, as gpu.offers.list names it. | max length 80 |
| `count` | `integer` | no |  | ≥ 1; ≤ 16 |
| `vram` | `number` | no |  | ≥ 0; ≤ 4096 |
| `location` | `string` | no |  | max length 160 |
| `disk` | `integer` | no |  | ≥ 1; ≤ 16384 |
| `kind` | `string` | yes |  | one of `container`, `vm` |
| `included_disk` | `integer` | yes |  | ≥ 0; ≤ 16384 |
| `max_total` | `number` | yes | Most you will pay per hour, in dollars. | ≥ 0; ≤ 100000 |
| `hours` | `number` | yes |  | ≥ 0.01; ≤ 168 |
| `image` | `string` | no | Container image (containers only). | max length 255; pattern `^[a-zA-Z0-9][a-zA-Z0-9./_:@-]{0,254}$` |
| `ssh_revision` | `string` | yes | The SSH key revision gpu.workspace.get shows; confirms the key to install. | max length 64 |
| `wait_seconds` | `integer` | no | Wait this long for capacity. Default 0. | ≥ 0; ≤ 90 |
| `allow_other_locations` | `boolean` | no |  |  |

Returns: a JSON object.

### `gpu.instance.action`

Start, stop or terminate a GPU instance.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/gpu/instances/{instance_id}/actions` |
| MCP tool | `gpu_instance_action` |
| CLI | `nodus gpu instance action --instance-id <instance_id> --action <action>` |
| TypeScript / JavaScript | `await nodus.gpu.instanceAction({ ... })` |
| Python | `nodus.gpu.instance_action(instance_id=..., action=...)` |
| Rust | `nodus.gpu().instance_action(GpuInstanceActionInput { .. }).await?` |
| Go | `c.Gpu.InstanceAction(ctx, nodus.GpuInstanceActionInput{ ... })` |
| Scope | `gpu:write` |
| Billed | yes |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `instance_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `action` | `string` | yes |  | one of `start`, `stop`, `terminate` |

Returns: a JSON object.

### `gpu.jobs.list`

This workspace's managed GPU jobs and capacity watches.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/gpu/jobs` |
| MCP tool | `gpu_jobs_list` |
| CLI | `nodus gpu jobs list` |
| TypeScript / JavaScript | `await nodus.gpu.jobsList()` |
| Python | `nodus.gpu.jobs_list()` |
| Rust | `nodus.gpu().jobs_list(GpuJobsListInput { .. }).await?` |
| Go | `c.Gpu.JobsList(ctx, nodus.GpuJobsListInput{ ... })` |
| Scope | `gpu:read` (read-only) |
| Billed | no |

_No input fields._

Returns: a JSON object.

### `gpu.job.action`

Cancel or move a managed GPU job, or remove a capacity watch.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/gpu/jobs/{job_id}/actions` |
| MCP tool | `gpu_job_action` |
| CLI | `nodus gpu job action --job-id <job_id> --action <action>` |
| TypeScript / JavaScript | `await nodus.gpu.jobAction({ ... })` |
| Python | `nodus.gpu.job_action(job_id=..., action=...)` |
| Rust | `nodus.gpu().job_action(GpuJobActionInput { .. }).await?` |
| Go | `c.Gpu.JobAction(ctx, nodus.GpuJobActionInput{ ... })` |
| Scope | `gpu:write` |
| Billed | yes |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `job_id` (path) | `string` | yes | Job ID (or, for unwatch, the watch ID). | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `action` | `string` | yes |  | one of `cancel`, `move`, `unwatch` |
| `mode` | `string` | no | move: how state moves ('files'). | one of `files` |
| `confirm_move` | `boolean` | no |  |  |
| `move_revision` | `string` | no | move: the moveRevision gpu.jobs.list shows. | max length 128 |

Returns: a JSON object.

## Billing

### `billing.get`

Balance, holds and recent charges across every product.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/billing` |
| MCP tool | `billing_get` |
| CLI | `nodus billing get` |
| TypeScript / JavaScript | `await nodus.billing.get()` |
| Python | `nodus.billing.get()` |
| Rust | `nodus.billing().get(BillingGetInput { .. }).await?` |
| Go | `c.Billing.Get(ctx, nodus.BillingGetInput{ ... })` |
| Scope | `billing:read` (read-only) |
| Billed | no |

_No input fields._

Returns: a JSON object.

## API keys

### `keys.list`

This workspace's API keys and their scopes.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/keys` |
| MCP tool | `keys_list` |
| CLI | `nodus keys list` |
| TypeScript / JavaScript | `await nodus.keys.list()` |
| Python | `nodus.keys.list()` |
| Rust | `nodus.keys().list(KeysListInput { .. }).await?` |
| Go | `c.Keys.List(ctx, nodus.KeysListInput{ ... })` |
| Scope | `keys:read` (read-only) |
| Billed | no |

_No input fields._

Returns: a JSON object.

### `keys.create`

Create an API key; the secret is shown once.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/keys` |
| MCP tool | `keys_create` |
| CLI | `nodus keys create --label <label>` |
| TypeScript / JavaScript | `await nodus.keys.create({ ... })` |
| Python | `nodus.keys.create(label=...)` |
| Rust | `nodus.keys().create(KeysCreateInput { .. }).await?` |
| Go | `c.Keys.Create(ctx, nodus.KeysCreateInput{ ... })` |
| Scope | `keys:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `label` | `string` | yes |  | max length 60; pattern `\S` |
| `scopes` | `string` | no | Comma-separated grants: 'area:read', 'area:write', '*:read' or '*'. Omit for every scope. | max length 512; pattern `^(\*\\|\*:read\\|[a-z]+:(read\\|write))(,(\*\\|\*:read\\|[a-z]+:(read\\|write)))*$` |

Returns: a JSON object.

### `keys.revoke`

Revoke an API key.

| | |
|---|---|
| Status | live |
| REST | `DELETE /v1/keys/{key_id}` |
| MCP tool | `keys_revoke` |
| CLI | `nodus keys revoke --key-id <key_id>` |
| TypeScript / JavaScript | `await nodus.keys.revoke({ ... })` |
| Python | `nodus.keys.revoke(key_id=...)` |
| Rust | `nodus.keys().revoke(KeysRevokeInput { .. }).await?` |
| Go | `c.Keys.Revoke(ctx, nodus.KeysRevokeInput{ ... })` |
| Scope | `keys:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `key_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

Returns: a JSON object.

## BYOCloud (your own cloud accounts)

### `byoc.get`

This workspace's BYOCloud state: connections, destinations, routing estimates, deployments and jobs.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/byoc` |
| MCP tool | `byoc_get` |
| CLI | `nodus byoc get` |
| TypeScript / JavaScript | `await nodus.byoc.get()` |
| Python | `nodus.byoc.get()` |
| Rust | `nodus.byoc().get(ByocGetInput { .. }).await?` |
| Go | `c.Byoc.Get(ctx, nodus.ByocGetInput{ ... })` |
| Scope | `byoc:read` (read-only) |
| Billed | no |

_No input fields._

Returns: a JSON object.

### `byoc.inventory`

Resources in one connected cloud account (at most 1,000).

| | |
|---|---|
| Status | live |
| REST | `GET /v1/byoc/inventory` |
| MCP tool | `byoc_inventory` |
| CLI | `nodus byoc inventory --source <source> --connection-id <connection_id>` |
| TypeScript / JavaScript | `await nodus.byoc.inventory({ ... })` |
| Python | `nodus.byoc.inventory(source=..., connection_id=...)` |
| Rust | `nodus.byoc().inventory(ByocInventoryInput { .. }).await?` |
| Go | `c.Byoc.Inventory(ctx, nodus.ByocInventoryInput{ ... })` |
| Scope | `byoc:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `source` | `string` | yes | azure: an Azure subscription grant; gcp: a validated Google Cloud connection; reporting: a reporting-only project. | one of `azure`, `gcp`, `reporting` |
| `connection_id` | `string` | yes | The connection, grant or reporting ID, as byoc.get lists it. | max length 80; pattern `^[A-Za-z0-9_-]{1,80}$` |

Returns: a JSON object.

### `byoc.jobs.list`

Scheduled BYOCloud jobs, queued first.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/byoc/jobs` |
| MCP tool | `byoc_jobs_list` |
| CLI | `nodus byoc jobs list` |
| TypeScript / JavaScript | `await nodus.byoc.jobsList({ ... })` |
| Python | `nodus.byoc.jobs_list()` |
| Rust | `nodus.byoc().jobs_list(ByocJobsListInput { .. }).await?` |
| Go | `c.Byoc.JobsList(ctx, nodus.ByocJobsListInput{ ... })` |
| Scope | `byoc:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `limit` | `integer` | no | Page size. Default 100. | ≥ 1; ≤ 100 |
| `cursor` | `string` | no | next_cursor from the previous page. | max length 56; pattern `^[0-2]:[0-9]{1,16}:[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

Returns: a JSON object.

### `byoc.jobs.plan`

Plan a job across connected clouds; the plan is a draft for 10 minutes and launches nothing.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/byoc/jobs/plans` |
| MCP tool | `byoc_jobs_plan` |
| CLI | `nodus byoc jobs plan --name <name> --purpose <purpose>` |
| TypeScript / JavaScript | `await nodus.byoc.jobsPlan({ ... })` |
| Python | `nodus.byoc.jobs_plan(name=..., purpose=...)` |
| Rust | `nodus.byoc().jobs_plan(ByocJobsPlanInput { .. }).await?` |
| Go | `c.Byoc.JobsPlan(ctx, nodus.ByocJobsPlanInput{ ... })` |
| Scope | `byoc:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `name` | `string` | yes |  | max length 60; pattern `\S` |
| `purpose` | `string` | yes |  | one of `inference`, `training`, `development`, `agent`, `container`, `custom` |
| `targets` | `array<string>` | no | One to six destination IDs (or give group). | max 6 items |
| `group` | `string` | no | A routing alias from byoc.offer.save instead of targets. | max length 60; pattern `\S` |
| `policy` | `string` | no |  | one of `cost`, `load` |
| `location` | `string` | no |  | max length 64; pattern `^[a-z0-9-]{0,64}$` |
| `ceiling` | `integer` | no | Most one run may be estimated at, in USD micros. | ≥ 0; ≤ 10000000000000 |
| `verified` | `boolean` | no |  |  |
| `start` | `integer` | no | Start time, ms since the epoch, within 30 days. | ≥ 0; ≤ 9007199254740991 |
| `after` | `string` | no | A prerequisite job ID. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `condition` | `string` | no |  | one of `running`, `completed`, `rehearsed` |
| `cpu` | `integer` | no |  | ≥ 0; ≤ 100000 |
| `memory` | `integer` | no |  | ≥ 0; ≤ 100000000 |
| `gpus` | `integer` | no |  | ≥ 0; ≤ 1024 |
| `accelerator` | `string` | no |  | max length 80; pattern `^[a-z0-9-]{0,80}$` |
| `lifetime` | `integer` | no | Minutes before timed cleanup (5 to 10080). | ≥ 0; ≤ 10080 |
| `image` | `string` | no | Container image pinned by digest (name@sha256:...). | max length 500 |
| `runner` | `object{id:string!,name:string!}` | no |  |  |
| `failover` | `string` | no |  | one of `never`, `on-failure` |
| `primary` | `string` | no |  | one of ``, `azure`, `gcp` |
| `retry_safe` | `boolean` | no | The workload is idempotent (required for recovery). |  |
| `checkpoint` | `boolean` | no |  |  |
| `script` | `string` | no | custom jobs: an LF-only shell script. | max length 4096 |

Returns: a JSON object.

### `byoc.jobs.queue`

Queue a planned job: 'rehearse' checks placement only; 'deploy' launches in your cloud at your provider's charges.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/byoc/jobs/{job_id}/queue` |
| MCP tool | `byoc_jobs_queue` |
| CLI | `nodus byoc jobs queue --job-id <job_id> --mode <mode>` |
| TypeScript / JavaScript | `await nodus.byoc.jobsQueue({ ... })` |
| Python | `nodus.byoc.jobs_queue(job_id=..., mode=...)` |
| Rust | `nodus.byoc().jobs_queue(ByocJobsQueueInput { .. }).await?` |
| Go | `c.Byoc.JobsQueue(ctx, nodus.ByocJobsQueueInput{ ... })` |
| Scope | `byoc:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `job_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `mode` | `string` | yes |  | one of `rehearse`, `deploy` |
| `approved` | `boolean` | no | deploy: approve provider charges. |  |
| `approve_script` | `string` | no | deploy with a script: its scriptDigest from the plan. | max length 128 |
| `approve_failover` | `boolean` | no |  |  |
| `approve_delete` | `boolean` | no | deploy with a lifetime: approve timed deletion. |  |

Returns: a JSON object.

### `byoc.jobs.cancel`

Cancel a queued or draft job.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/byoc/jobs/{job_id}/cancel` |
| MCP tool | `byoc_jobs_cancel` |
| CLI | `nodus byoc jobs cancel --job-id <job_id>` |
| TypeScript / JavaScript | `await nodus.byoc.jobsCancel({ ... })` |
| Python | `nodus.byoc.jobs_cancel(job_id=...)` |
| Rust | `nodus.byoc().jobs_cancel(ByocJobsCancelInput { .. }).await?` |
| Go | `c.Byoc.JobsCancel(ctx, nodus.ByocJobsCancelInput{ ... })` |
| Scope | `byoc:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `job_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

Returns: a JSON object.

### `byoc.jobs.history`

A job's events, spec and destinations.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/byoc/jobs/{job_id}/history` |
| MCP tool | `byoc_jobs_history` |
| CLI | `nodus byoc jobs history --job-id <job_id>` |
| TypeScript / JavaScript | `await nodus.byoc.jobsHistory({ ... })` |
| Python | `nodus.byoc.jobs_history(job_id=...)` |
| Rust | `nodus.byoc().jobs_history(ByocJobsHistoryInput { .. }).await?` |
| Go | `c.Byoc.JobsHistory(ctx, nodus.ByocJobsHistoryInput{ ... })` |
| Scope | `byoc:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `job_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

Returns: a JSON object.

### `byoc.models.list`

Models enabled for workspace requests, with their cloud deployments.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/byoc/connected-models` |
| MCP tool | `byoc_models_list` |
| CLI | `nodus byoc models list` |
| TypeScript / JavaScript | `await nodus.byoc.modelsList()` |
| Python | `nodus.byoc.models_list()` |
| Rust | `nodus.byoc().models_list(ByocModelsListInput { .. }).await?` |
| Go | `c.Byoc.ModelsList(ctx, nodus.ByocModelsListInput{ ... })` |
| Scope | `byoc:read` (read-only) |
| Billed | no |

_No input fields._

Returns: a JSON object.

### `byoc.models.enable`

Enable a model deployed in your cloud for workspace requests.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/byoc/connected-models` |
| MCP tool | `byoc_models_enable` |
| CLI | `nodus byoc models enable --connection-id <connection_id> --model <model> --approved <approved>` |
| TypeScript / JavaScript | `await nodus.byoc.modelsEnable({ ... })` |
| Python | `nodus.byoc.models_enable(connection_id=..., model=..., approved=...)` |
| Rust | `nodus.byoc().models_enable(ByocModelsEnableInput { .. }).await?` |
| Go | `c.Byoc.ModelsEnable(ctx, nodus.ByocModelsEnableInput{ ... })` |
| Scope | `byoc:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `connection_id` | `string` | yes | Azure grant (az-...) or Google Cloud connection ID. | max length 80; pattern `^[A-Za-z0-9_-]{1,80}$` |
| `model` | `string` | yes |  | max length 128 |
| `host` | `string` | no | Azure: the resource host, as model discovery lists it. | max length 128 |
| `deployment` | `string` | no |  | max length 128 |
| `version` | `string` | no |  | max length 64 |
| `approved` | `boolean` | yes | Must be true: approve this model for workspace requests. |  |

Returns: a JSON object.

### `byoc.models.disable`

Stop routing workspace requests to an enabled model.

| | |
|---|---|
| Status | live |
| REST | `DELETE /v1/byoc/connected-models/{model_id}` |
| MCP tool | `byoc_models_disable` |
| CLI | `nodus byoc models disable --model-id <model_id>` |
| TypeScript / JavaScript | `await nodus.byoc.modelsDisable({ ... })` |
| Python | `nodus.byoc.models_disable(model_id=...)` |
| Rust | `nodus.byoc().models_disable(ByocModelsDisableInput { .. }).await?` |
| Go | `c.Byoc.ModelsDisable(ctx, nodus.ByocModelsDisableInput{ ... })` |
| Scope | `byoc:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `model_id` (path) | `string` | yes | The id byoc.models.list shows. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

Returns: a JSON object.

### `byoc.offer.save`

Save a routing alias and per-run estimate for a destination.

| | |
|---|---|
| Status | live |
| REST | `PUT /v1/byoc/offers/{connection_id}` |
| MCP tool | `byoc_offer_save` |
| CLI | `nodus byoc offer save --connection-id <connection_id> --alias <alias> --gross <gross> --approved <approved>` |
| TypeScript / JavaScript | `await nodus.byoc.offerSave({ ... })` |
| Python | `nodus.byoc.offer_save(connection_id=..., alias=..., gross=..., approved=...)` |
| Rust | `nodus.byoc().offer_save(ByocOfferSaveInput { .. }).await?` |
| Go | `c.Byoc.OfferSave(ctx, nodus.ByocOfferSaveInput{ ... })` |
| Scope | `byoc:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `connection_id` (path) | `string` | yes |  | max length 80; pattern `^[A-Za-z0-9_-]{1,80}$` |
| `alias` | `string` | yes |  | max length 60; pattern `\S` |
| `gross` | `string` | yes | USD per run, or '' for no estimate. | max length 14; pattern `^(\\|[0-9]{1,7}(\.[0-9]{1,6})?)$` |
| `credit` | `string` | no | Credit applicable to one run, in USD. | max length 14; pattern `^[0-9]{1,7}(\.[0-9]{1,6})?$` |
| `expires` | `string` | no | When the estimate expires (ISO 8601, within 31 days). Needed with gross. | max length 40 |
| `approved` | `boolean` | yes | Must be true: the destinations run equivalent workloads. |  |

Returns: a JSON object.

### `byoc.offer.clear`

Remove a destination's routing estimate.

| | |
|---|---|
| Status | live |
| REST | `DELETE /v1/byoc/offers/{connection_id}` |
| MCP tool | `byoc_offer_clear` |
| CLI | `nodus byoc offer clear --connection-id <connection_id>` |
| TypeScript / JavaScript | `await nodus.byoc.offerClear({ ... })` |
| Python | `nodus.byoc.offer_clear(connection_id=...)` |
| Rust | `nodus.byoc().offer_clear(ByocOfferClearInput { .. }).await?` |
| Go | `c.Byoc.OfferClear(ctx, nodus.ByocOfferClearInput{ ... })` |
| Scope | `byoc:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `connection_id` (path) | `string` | yes |  | max length 80; pattern `^[A-Za-z0-9_-]{1,80}$` |

Returns: a JSON object.

### `byoc.inference.models`

Models you can chat with through BYOCloud (OpenAI list format).

| | |
|---|---|
| Status | live |
| REST | `GET /v1/byoc/models` |
| MCP tool | `byoc_inference_models` |
| CLI | `nodus byoc inference models` |
| TypeScript / JavaScript | `await nodus.byoc.inferenceModels()` |
| Python | `nodus.byoc.inference_models()` |
| Rust | `nodus.byoc().inference_models(ByocInferenceModelsInput { .. }).await?` |
| Go | `c.Byoc.InferenceModels(ctx, nodus.ByocInferenceModelsInput{ ... })` |
| Scope | `byoc:read` (read-only) |
| Billed | no |

_No input fields._

Returns: a JSON object.

### `byoc.inference.chat`

Chat completion on a model in your own cloud (OpenAI-compatible, no streaming).

| | |
|---|---|
| Status | live |
| REST | `POST /v1/byoc/chat/completions` |
| MCP tool | `byoc_inference_chat` |
| CLI | `nodus byoc inference chat --model <model> --messages <messages>` |
| TypeScript / JavaScript | `await nodus.byoc.inferenceChat({ ... })` |
| Python | `nodus.byoc.inference_chat(model=..., messages=...)` |
| Rust | `nodus.byoc().inference_chat(ByocInferenceChatInput { .. }).await?` |
| Go | `c.Byoc.InferenceChat(ctx, nodus.ByocInferenceChatInput{ ... })` |
| Scope | `byoc:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `model` | `string` | yes | A model byoc.inference.models lists. | max length 200 |
| `messages` | `array<object{role:string!,content:string!,name:string?}>` | yes |  | max 1000 items |
| `temperature` | `number` | no |  | ≥ 0; ≤ 2 |
| `top_p` | `number` | no |  | ≥ 0; ≤ 1 |
| `max_tokens` | `integer` | no |  | ≥ 1; ≤ 1000000 |
| `max_completion_tokens` | `integer` | no |  | ≥ 1; ≤ 1000000 |
| `seed` | `integer` | no |  | ≥ -9007199254740991; ≤ 9007199254740991 |
| `stop` | `array<string>` | no |  | max 4 items |
| `user` | `string` | no |  | max length 256 |

Returns: a JSON object.

## Market

### `market.listings.browse`

Browse anonymous public listings for whole dedicated GPUs.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/listings` |
| MCP tool | `market_listings_browse` |
| CLI | `nodus market listings browse` |
| TypeScript / JavaScript | `await nodus.market.listingsBrowse({ ... })` |
| Python | `nodus.market.listings_browse()` |
| Rust | `nodus.market().listings_browse(MarketListingsBrowseInput { .. }).await?` |
| Go | `c.Market.ListingsBrowse(ctx, nodus.MarketListingsBrowseInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | no | Only this side. | one of `buyer`, `seller` |
| `model` | `string` | no | GPU model as the Market names it, e.g. 'H100 SXM'. | max length 40 |
| `region` | `string` | no | 'US East', 'US Central', 'US West', 'Europe', 'Asia Pacific' (or 'Any region' for buyers). | max length 40 |
| `offset` | `integer` | no |  | ≥ 0; ≤ 100000 |

Returns: a JSON object.

### `market.resale.search`

Match a buyer or seller brief against live anonymous listings.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/resale` |
| MCP tool | `market_resale_search` |
| CLI | `nodus market resale search --side <side> --model <model> --quantity <quantity> --weeks <weeks> --region <region> --rate <rate>` |
| TypeScript / JavaScript | `await nodus.market.resaleSearch({ ... })` |
| Python | `nodus.market.resale_search(side=..., model=..., quantity=..., weeks=..., region=..., rate=...)` |
| Rust | `nodus.market().resale_search(MarketResaleSearchInput { .. }).await?` |
| Go | `c.Market.ResaleSearch(ctx, nodus.MarketResaleSearchInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `model` | `string` | yes | GPU model as the Market names it, e.g. 'H100 SXM'. | max length 40 |
| `quantity` | `integer` | yes |  | ≥ 1; ≤ 100000 |
| `weeks` | `integer` | yes |  | ≥ 1; ≤ 260 |
| `region` | `string` | yes | 'US East', 'US Central', 'US West', 'Europe', 'Asia Pacific' (or 'Any region' for buyers). | max length 40 |
| `rate` | `number` | yes | USD per GPU-hour: buyer ceiling or seller minimum. | ≥ 0.0001; ≤ 100000 |
| `city` | `string` | no |  | max length 100 |
| `site` | `string` | no |  | max length 100 |
| `deployment` | `string` | no |  | one of `Bare metal`, `Virtual machine`, `Managed Kubernetes`, `Managed cluster` |
| `start_date` | `string` | no | UTC start date, YYYY-MM-DD. | max length 10; pattern `^[0-9]{4}-[0-9]{2}-[0-9]{2}$` |

Returns: a JSON object.

### `market.message.match`

Find resale matches for a forwarded deal message (no posting, no contact exchange).

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/messages/match` |
| MCP tool | `market_message_match` |
| CLI | `nodus market message match --side <side> --message <message>` |
| TypeScript / JavaScript | `await nodus.market.messageMatch({ ... })` |
| Python | `nodus.market.message_match(side=..., message=...)` |
| Rust | `nodus.market().message_match(MarketMessageMatchInput { .. }).await?` |
| Go | `c.Market.MessageMatch(ctx, nodus.MarketMessageMatchInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `message` | `string` | yes |  | max length 1500; pattern `\S` |

Returns: a JSON object.

### `market.shortlists.read`

This desk's saved searches and their current matches.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/shortlists` |
| MCP tool | `market_shortlists_read` |
| CLI | `nodus market shortlists read --side <side>` |
| TypeScript / JavaScript | `await nodus.market.shortlistsRead({ ... })` |
| Python | `nodus.market.shortlists_read(side=...)` |
| Rust | `nodus.market().shortlists_read(MarketShortlistsReadInput { .. }).await?` |
| Go | `c.Market.ShortlistsRead(ctx, nodus.MarketShortlistsReadInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |

Returns: a JSON object.

### `market.searches.save`

Save confirmed GPU terms as a private search the Market keeps checking.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/searches` |
| MCP tool | `market_searches_save` |
| CLI | `nodus market searches save --side <side> --model <model> --quantity <quantity> --weeks <weeks> --region <region> --rate <rate>` |
| TypeScript / JavaScript | `await nodus.market.searchesSave({ ... })` |
| Python | `nodus.market.searches_save(side=..., model=..., quantity=..., weeks=..., region=..., rate=...)` |
| Rust | `nodus.market().searches_save(MarketSearchesSaveInput { .. }).await?` |
| Go | `c.Market.SearchesSave(ctx, nodus.MarketSearchesSaveInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `model` | `string` | yes | GPU model as the Market names it, e.g. 'H100 SXM'. | max length 40 |
| `quantity` | `integer` | yes |  | ≥ 1; ≤ 100000 |
| `weeks` | `integer` | yes |  | ≥ 1; ≤ 260 |
| `region` | `string` | yes | 'US East', 'US Central', 'US West', 'Europe', 'Asia Pacific' (or 'Any region' for buyers). | max length 40 |
| `rate` | `number` | yes | USD per GPU-hour: buyer ceiling or seller minimum. | ≥ 0.0001; ≤ 100000 |
| `city` | `string` | no |  | max length 100 |
| `site` | `string` | no |  | max length 100 |
| `deployment` | `string` | no |  | one of `Bare metal`, `Virtual machine`, `Managed Kubernetes`, `Managed cluster` |
| `start_date` | `string` | no | UTC start date, YYYY-MM-DD. | max length 10; pattern `^[0-9]{4}-[0-9]{2}-[0-9]{2}$` |
| `source_url` | `string` | no | Optional private HTTPS link to the original message. | max length 2048; pattern `^https://` |

Returns: a JSON object.

### `market.deals.read`

This desk's private deals, match stages and approved introductions.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/deals` |
| MCP tool | `market_deals_read` |
| CLI | `nodus market deals read --side <side>` |
| TypeScript / JavaScript | `await nodus.market.dealsRead({ ... })` |
| Python | `nodus.market.deals_read(side=...)` |
| Rust | `nodus.market().deals_read(MarketDealsReadInput { .. }).await?` |
| Go | `c.Market.DealsRead(ctx, nodus.MarketDealsReadInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |

Returns: a JSON object.

### `market.deals.capture`

Save a private GPU deal, or update one by its deal reference.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/deals` |
| MCP tool | `market_deals_capture` |
| CLI | `nodus market deals capture --side <side> --request-id <request_id> --brief <brief>` |
| TypeScript / JavaScript | `await nodus.market.dealsCapture({ ... })` |
| Python | `nodus.market.deals_capture(side=..., request_id=..., brief=...)` |
| Rust | `nodus.market().deals_capture(MarketDealsCaptureInput { .. }).await?` |
| Go | `c.Market.DealsCapture(ctx, nodus.MarketDealsCaptureInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `request_id` | `string` | yes | A new UUID; reuse it when retrying. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `brief` | `string` | yes |  | max length 1450; pattern `\S` |
| `deal_ref` | `string` | no |  | max length 12; pattern `^D-[A-F0-9]{10}$` |

Returns: a JSON object.

### `market.deal.manage`

Publish or close an owned deal, or accept or decline a proposed introduction.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/deals/{ref}/actions` |
| MCP tool | `market_deal_manage` |
| CLI | `nodus market deal manage --ref <ref> --side <side> --action <action> --request-id <request_id>` |
| TypeScript / JavaScript | `await nodus.market.dealManage({ ... })` |
| Python | `nodus.market.deal_manage(ref=..., side=..., action=..., request_id=...)` |
| Rust | `nodus.market().deal_manage(MarketDealManageInput { .. }).await?` |
| Go | `c.Market.DealManage(ctx, nodus.MarketDealManageInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `ref` (path) | `string` | yes | D-... for publish and close; M-... for introductions. | max length 12; pattern `^[DM]-[A-F0-9]{10}$` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `action` | `string` | yes |  | one of `publish`, `close`, `accept_intro`, `decline_intro` |
| `request_id` | `string` | yes | A new UUID; reuse it when retrying. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

Returns: a JSON object.

### `market.sources.list`

This desk's connected-account snapshots.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/sources` |
| MCP tool | `market_sources_list` |
| CLI | `nodus market sources list --side <side>` |
| TypeScript / JavaScript | `await nodus.market.sourcesList({ ... })` |
| Python | `nodus.market.sources_list(side=...)` |
| Rust | `nodus.market().sources_list(MarketSourcesListInput { .. }).await?` |
| Go | `c.Market.SourcesList(ctx, nodus.MarketSourcesListInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |

Returns: a JSON object.

### `market.sources.read`

A connected account's private compute briefs.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/sources/{source_id}` |
| MCP tool | `market_sources_read` |
| CLI | `nodus market sources read --source-id <source_id> --side <side>` |
| TypeScript / JavaScript | `await nodus.market.sourcesRead({ ... })` |
| Python | `nodus.market.sources_read(source_id=..., side=...)` |
| Rust | `nodus.market().sources_read(MarketSourcesReadInput { .. }).await?` |
| Go | `c.Market.SourcesRead(ctx, nodus.MarketSourcesReadInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `source_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |

Returns: a JSON object.

### `market.sources.sync`

Replace one private source snapshot with compute briefs (revision 0 creates it).

| | |
|---|---|
| Status | live |
| REST | `PUT /v1/market/sources/{source_id}` |
| MCP tool | `market_sources_sync` |
| CLI | `nodus market sources sync --source-id <source_id> --side <side> --revision <revision> --label <label> --market-side <market_side> --briefs <briefs>` |
| TypeScript / JavaScript | `await nodus.market.sourcesSync({ ... })` |
| Python | `nodus.market.sources_sync(source_id=..., side=..., revision=..., label=..., market_side=..., briefs=...)` |
| Rust | `nodus.market().sources_sync(MarketSourcesSyncInput { .. }).await?` |
| Go | `c.Market.SourcesSync(ctx, nodus.MarketSourcesSyncInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `source_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `revision` | `integer` | yes |  | ≥ 0; ≤ 1000000000 |
| `label` | `string` | yes |  | max length 80; pattern `\S` |
| `market_side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `briefs` | `array<string>` | yes |  | max 50 items |

Returns: a JSON object.

### `market.mandates.create`

Draft a standing agent mandate with hard price, quantity and term limits.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/mandates` |
| MCP tool | `market_mandates_create` |
| CLI | `nodus market mandates create --side <side> --label <label> --model <model> --max-quantity <max_quantity> --max-weeks <max_weeks> --opening-rate <opening_rate> --limit-rate <limit_rate>` |
| TypeScript / JavaScript | `await nodus.market.mandatesCreate({ ... })` |
| Python | `nodus.market.mandates_create(side=..., label=..., model=..., max_quantity=..., max_weeks=..., opening_rate=..., limit_rate=...)` |
| Rust | `nodus.market().mandates_create(MarketMandatesCreateInput { .. }).await?` |
| Go | `c.Market.MandatesCreate(ctx, nodus.MarketMandatesCreateInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `label` | `string` | yes |  | max length 60; pattern `\S` |
| `model` | `string` | yes | GPU model, e.g. H100 SXM. | max length 40 |
| `region` | `string` | no | 'US East', 'US Central', 'US West', 'Europe', 'Asia Pacific' (or 'Any region' for buyers). | max length 40 |
| `min_quantity` | `integer` | no |  | ≥ 1; ≤ 100000 |
| `max_quantity` | `integer` | yes |  | ≥ 1; ≤ 100000 |
| `min_weeks` | `integer` | no |  | ≥ 1; ≤ 260 |
| `max_weeks` | `integer` | yes |  | ≥ 1; ≤ 260 |
| `opening_rate` | `number` | yes | USD per GPU-hour the agent opens at. | ≥ 0; ≤ 100000 |
| `limit_rate` | `number` | yes | USD per GPU-hour the agent may never cross. | ≥ 0; ≤ 100000 |
| `max_rounds` | `integer` | no |  | ≥ 1; ≤ 12 |
| `autonomy` | `string` | no |  | one of `propose`, `negotiate` |
| `driver` | `string` | no |  | one of `nodus`, `external` |
| `budget_usd` | `number` | no |  | ≥ 0; ≤ 1000000000 |
| `expires_days` | `integer` | no |  | ≥ 1; ≤ 30 |

Returns: a JSON object.

### `market.mandates.list`

This owner's mandates, limits, autonomy and spend.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/mandates` |
| MCP tool | `market_mandates_list` |
| CLI | `nodus market mandates list` |
| TypeScript / JavaScript | `await nodus.market.mandatesList()` |
| Python | `nodus.market.mandates_list()` |
| Rust | `nodus.market().mandates_list(MarketMandatesListInput { .. }).await?` |
| Go | `c.Market.MandatesList(ctx, nodus.MarketMandatesListInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

_No input fields._

Returns: a JSON object.

### `market.mandates.revoke`

Revoke a mandate and withdraw its open negotiations.

| | |
|---|---|
| Status | live |
| REST | `DELETE /v1/market/mandates/{mandate_id}` |
| MCP tool | `market_mandates_revoke` |
| CLI | `nodus market mandates revoke --mandate-id <mandate_id>` |
| TypeScript / JavaScript | `await nodus.market.mandatesRevoke({ ... })` |
| Python | `nodus.market.mandates_revoke(mandate_id=...)` |
| Rust | `nodus.market().mandates_revoke(MarketMandatesRevokeInput { .. }).await?` |
| Go | `c.Market.MandatesRevoke(ctx, nodus.MarketMandatesRevokeInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `mandate_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

Returns: a JSON object.

### `market.counterparties.discover`

Anonymous standing mandates from other desks, with fit scores.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/counterparties` |
| MCP tool | `market_counterparties_discover` |
| CLI | `nodus market counterparties discover` |
| TypeScript / JavaScript | `await nodus.market.counterpartiesDiscover({ ... })` |
| Python | `nodus.market.counterparties_discover()` |
| Rust | `nodus.market().counterparties_discover(MarketCounterpartiesDiscoverInput { .. }).await?` |
| Go | `c.Market.CounterpartiesDiscover(ctx, nodus.MarketCounterpartiesDiscoverInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | no | Only this side. | one of `buyer`, `seller` |
| `model` | `string` | no | GPU model as the Market names it, e.g. 'H100 SXM'. | max length 40 |
| `region` | `string` | no | 'US East', 'US Central', 'US West', 'Europe', 'Asia Pacific' (or 'Any region' for buyers). | max length 40 |

Returns: a JSON object.

### `market.negotiations.open`

Open a negotiation between your mandate and a counterparty mandate.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/negotiations` |
| MCP tool | `market_negotiations_open` |
| CLI | `nodus market negotiations open --mandate-id <mandate_id> --counterparty-mandate-id <counterparty_mandate_id>` |
| TypeScript / JavaScript | `await nodus.market.negotiationsOpen({ ... })` |
| Python | `nodus.market.negotiations_open(mandate_id=..., counterparty_mandate_id=...)` |
| Rust | `nodus.market().negotiations_open(MarketNegotiationsOpenInput { .. }).await?` |
| Go | `c.Market.NegotiationsOpen(ctx, nodus.MarketNegotiationsOpenInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `mandate_id` | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `counterparty_mandate_id` | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `rate` | `number` | no |  | ≥ 0; ≤ 100000 |

Returns: a JSON object.

### `market.negotiations.respond`

Accept, counter or reject when it is your turn.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/negotiations/{thread_id}/responses` |
| MCP tool | `market_negotiations_respond` |
| CLI | `nodus market negotiations respond --thread-id <thread_id> --action <action>` |
| TypeScript / JavaScript | `await nodus.market.negotiationsRespond({ ... })` |
| Python | `nodus.market.negotiations_respond(thread_id=..., action=...)` |
| Rust | `nodus.market().negotiations_respond(MarketNegotiationsRespondInput { .. }).await?` |
| Go | `c.Market.NegotiationsRespond(ctx, nodus.MarketNegotiationsRespondInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `thread_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `action` | `string` | yes |  | one of `accept`, `counter`, `reject` |
| `rate` | `number` | no |  | ≥ 0; ≤ 100000 |

Returns: a JSON object.

### `market.negotiations.read`

This owner's negotiations, turns, history and agreed terms.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/negotiations` |
| MCP tool | `market_negotiations_read` |
| CLI | `nodus market negotiations read` |
| TypeScript / JavaScript | `await nodus.market.negotiationsRead({ ... })` |
| Python | `nodus.market.negotiations_read()` |
| Rust | `nodus.market().negotiations_read(MarketNegotiationsReadInput { .. }).await?` |
| Go | `c.Market.NegotiationsRead(ctx, nodus.MarketNegotiationsReadInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `thread_id` | `string` | no |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

Returns: a JSON object.

### `market.negotiations.confirm`

Confirm agreed terms (commit autonomy and accepted Deal Terms only).

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/negotiations/{thread_id}/confirm` |
| MCP tool | `market_negotiations_confirm` |
| CLI | `nodus market negotiations confirm --thread-id <thread_id>` |
| TypeScript / JavaScript | `await nodus.market.negotiationsConfirm({ ... })` |
| Python | `nodus.market.negotiations_confirm(thread_id=...)` |
| Rust | `nodus.market().negotiations_confirm(MarketNegotiationsConfirmInput { .. }).await?` |
| Go | `c.Market.NegotiationsConfirm(ctx, nodus.MarketNegotiationsConfirmInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `thread_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

Returns: a JSON object.

### `market.receipts.report`

Seller: report what the introduced buyer paid in one month of a confirmed deal.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/negotiations/{thread_id}/receipts` |
| MCP tool | `market_receipts_report` |
| CLI | `nodus market receipts report --thread-id <thread_id> --month <month> --usd <usd>` |
| TypeScript / JavaScript | `await nodus.market.receiptsReport({ ... })` |
| Python | `nodus.market.receipts_report(thread_id=..., month=..., usd=...)` |
| Rust | `nodus.market().receipts_report(MarketReceiptsReportInput { .. }).await?` |
| Go | `c.Market.ReceiptsReport(ctx, nodus.MarketReceiptsReportInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `thread_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `month` | `string` | yes |  | max length 7; pattern `^20[0-9][0-9]-(0[1-9]\\|1[0-2])$` |
| `usd` | `number` | yes |  | ≥ 0; ≤ 1000000000 |
| `final` | `boolean` | no |  |  |

Returns: a JSON object.

### `market.index.read`

The public market index per GPU model: best openings, live GPUs and 30-day deal average.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/index` |
| MCP tool | `market_index_read` |
| CLI | `nodus market index read` |
| TypeScript / JavaScript | `await nodus.market.indexRead({ ... })` |
| Python | `nodus.market.index_read()` |
| Rust | `nodus.market().index_read(MarketIndexReadInput { .. }).await?` |
| Go | `c.Market.IndexRead(ctx, nodus.MarketIndexReadInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `model` | `string` | no | GPU model as the Market names it, e.g. 'H100 SXM'. | max length 40 |

Returns: a JSON object.

### `market.leads.discover`

Public posts scouts found that fit this owner's live mandates.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/leads` |
| MCP tool | `market_leads_discover` |
| CLI | `nodus market leads discover` |
| TypeScript / JavaScript | `await nodus.market.leadsDiscover({ ... })` |
| Python | `nodus.market.leads_discover()` |
| Rust | `nodus.market().leads_discover(MarketLeadsDiscoverInput { .. }).await?` |
| Go | `c.Market.LeadsDiscover(ctx, nodus.MarketLeadsDiscoverInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `mandate_id` | `string` | no |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

Returns: a JSON object.

### `market.exchange.get`

The continuous GPU exchange: order book, recent fills and your entitlements.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/exchange` |
| MCP tool | `market_exchange_get` |
| CLI | `nodus market exchange get` |
| TypeScript / JavaScript | `await nodus.market.exchangeGet()` |
| Python | `nodus.market.exchange_get()` |
| Rust | `nodus.market().exchange_get(MarketExchangeGetInput { .. }).await?` |
| Go | `c.Market.ExchangeGet(ctx, nodus.MarketExchangeGetInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

_No input fields._

Returns: a JSON object.

### `market.exchange.entitlement.get`

One exchange entitlement.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/exchange/entitlements/{entitlement_id}` |
| MCP tool | `market_exchange_entitlement_get` |
| CLI | `nodus market exchange entitlement get --entitlement-id <entitlement_id>` |
| TypeScript / JavaScript | `await nodus.market.exchangeEntitlementGet({ ... })` |
| Python | `nodus.market.exchange_entitlement_get(entitlement_id=...)` |
| Rust | `nodus.market().exchange_entitlement_get(MarketExchangeEntitlementGetInput { .. }).await?` |
| Go | `c.Market.ExchangeEntitlementGet(ctx, nodus.MarketExchangeEntitlementGetInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `entitlement_id` (path) | `string` | yes |  | max length 80; pattern `^[A-Za-z0-9_-]{1,80}$` |

Returns: a JSON object.

### `market.exchange.order`

Place a bid or ask on the continuous GPU exchange.

| | |
|---|---|
| Status | planned: answers `501 not_implemented` until it ships |
| REST | `POST /v1/market/exchange/orders` |
| MCP tool | `market_exchange_order` |
| CLI | `nodus market exchange order --side <side> --sku <sku> --quantity <quantity>` |
| TypeScript / JavaScript | `await nodus.market.exchangeOrder({ ... })` |
| Python | `nodus.market.exchange_order(side=..., sku=..., quantity=...)` |
| Rust | `nodus.market().exchange_order(MarketExchangeOrderInput { .. }).await?` |
| Go | `c.Market.ExchangeOrder(ctx, nodus.MarketExchangeOrderInput{ ... })` |
| Scope | `market:write` |
| Billed | yes |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes |  | one of `bid`, `ask` |
| `order_type` | `string` | no |  | one of `limit`, `market` |
| `sku` | `string` | yes |  | max length 80 |
| `region` | `string` | no | 'US East', 'US Central', 'US West', 'Europe', 'Asia Pacific' (or 'Any region' for buyers). | max length 40 |
| `quantity` | `integer` | yes |  | ≥ 1; ≤ 512 |
| `hours` | `integer` | no |  | ≥ 1; ≤ 2160 |
| `rate_usd` | `number` | no |  | ≥ 0; ≤ 100000 |

Returns: a JSON object.

## Inference (planned)

### `inference.chat`

Chat completion on a Nodus-hosted model.

| | |
|---|---|
| Status | planned: answers `501 not_implemented` until it ships |
| REST | `POST /v1/inference/chat` |
| MCP tool | `inference_chat` |
| CLI | `nodus inference chat --model <model> --messages <messages>` |
| TypeScript / JavaScript | `await nodus.inference.chat({ ... })` |
| Python | `nodus.inference.chat(model=..., messages=...)` |
| Rust | `nodus.inference().chat(InferenceChatInput { .. }).await?` |
| Go | `c.Inference.Chat(ctx, nodus.InferenceChatInput{ ... })` |
| Scope | `inference:write` |
| Billed | yes |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `model` | `string` | yes |  | max length 200 |
| `messages` | `array<object{role:string!,content:string!}>` | yes |  | max 1000 items |

Returns: a JSON object.

## Training (planned)

### `training.create`

Start a training job.

| | |
|---|---|
| Status | planned: answers `501 not_implemented` until it ships |
| REST | `POST /v1/training/jobs` |
| MCP tool | `training_create` |
| CLI | `nodus training create --model <model> --dataset <dataset>` |
| TypeScript / JavaScript | `await nodus.training.create({ ... })` |
| Python | `nodus.training.create(model=..., dataset=...)` |
| Rust | `nodus.training().create(TrainingCreateInput { .. }).await?` |
| Go | `c.Training.Create(ctx, nodus.TrainingCreateInput{ ... })` |
| Scope | `training:write` |
| Billed | yes |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `model` | `string` | yes |  | max length 200 |
| `dataset` | `string` | yes |  | max length 2048 |
| `gpu` | `string` | no |  | max length 80 |
| `hours` | `number` | no |  | ≥ 0.01; ≤ 720 |

Returns: a JSON object.

## Reinforcement learning (planned)

### `rl.create`

Start a reinforcement-learning run.

| | |
|---|---|
| Status | planned: answers `501 not_implemented` until it ships |
| REST | `POST /v1/rl/jobs` |
| MCP tool | `rl_create` |
| CLI | `nodus rl create --model <model> --environment <environment>` |
| TypeScript / JavaScript | `await nodus.rl.create({ ... })` |
| Python | `nodus.rl.create(model=..., environment=...)` |
| Rust | `nodus.rl().create(RlCreateInput { .. }).await?` |
| Go | `c.Rl.Create(ctx, nodus.RlCreateInput{ ... })` |
| Scope | `rl:write` |
| Billed | yes |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `model` | `string` | yes |  | max length 200 |
| `environment` | `string` | yes |  | max length 2048 |
| `gpu` | `string` | no |  | max length 80 |
| `hours` | `number` | no |  | ≥ 0.01; ≤ 720 |

Returns: a JSON object.
