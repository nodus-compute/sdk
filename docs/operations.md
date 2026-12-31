<!-- Generated from the Nodus catalog sha256:6d81edc377d5f90696436e29b3d1183df9db48eac1a569a695d8913d1baf66f7. DO NOT EDIT. -->
# Operations reference

Every operation of the Nodus API, generated from the catalog that also generates the SDKs, the CLI, the [OpenAPI spec](https://api.nodus-compute.ai/v1/openapi.json) and the [Remote MCP](https://github.com/nodus-compute/mcp) tools. Catalog version `2026-12-30`, 140 operations, SDK version `2.0.1`.

Each operation has one name in every access point:

- **REST**: `METHOD https://api.nodus-compute.ai/v1/...`. Path fields go in the path, the rest in the JSON body (`POST`, `PUT`) or the query string (`GET`, `DELETE`).
- **MCP tool**: the operation ID with dots as underscores (`sandbox.run_command` → `sandbox_run_command`).
- **CLI**: `nodus <area> <verb...> --field-name value`.
- **SDKs**: one namespace per area and one method per operation.

**Scope** is the API key grant the operation needs (see [Authentication](authentication.md)). **Billed** operations can cost money.

## Contents

- [Sandboxes](#sandboxes): [`sandbox.create`](#sandboxcreate), [`sandbox.list`](#sandboxlist), [`sandbox.get`](#sandboxget), [`sandbox.kill`](#sandboxkill), [`sandbox.pause`](#sandboxpause), [`sandbox.resume`](#sandboxresume), [`sandbox.set_timeout`](#sandboxset_timeout), [`sandbox.run_command`](#sandboxrun_command), [`sandbox.write_file`](#sandboxwrite_file), [`sandbox.read_file`](#sandboxread_file), [`sandbox.get_preview_url`](#sandboxget_preview_url), [`sandbox.access`](#sandboxaccess), [`sandbox.snapshot.create`](#sandboxsnapshotcreate), [`sandbox.snapshot.list`](#sandboxsnapshotlist), [`sandbox.snapshot.delete`](#sandboxsnapshotdelete)
- [GPU workspaces](#gpu-workspaces): [`gpu.offers.list`](#gpuofferslist), [`gpu.workspace.get`](#gpuworkspaceget), [`gpu.instances.list`](#gpuinstanceslist), [`gpu.launch`](#gpulaunch), [`gpu.instance.action`](#gpuinstanceaction), [`gpu.jobs.list`](#gpujobslist), [`gpu.job.action`](#gpujobaction), [`gpu.jobs.launch`](#gpujobslaunch), [`gpu.watches.create`](#gpuwatchescreate), [`gpu.volumes.list`](#gpuvolumeslist), [`gpu.volumes.grant`](#gpuvolumesgrant), [`gpu.volumes.revoke`](#gpuvolumesrevoke), [`gpu.setups.list`](#gpusetupslist), [`gpu.setups.get`](#gpusetupsget), [`gpu.setups.save`](#gpusetupssave), [`gpu.setups.delete`](#gpusetupsdelete), [`gpu.ssh_key.set`](#gpussh_keyset), [`gpu.ssh_key.remove`](#gpussh_keyremove)
- [Billing](#billing): [`billing.get`](#billingget), [`billing.checkout`](#billingcheckout), [`billing.card.setup`](#billingcardsetup), [`billing.card.remove`](#billingcardremove), [`billing.auto_topup.set`](#billingauto_topupset)
- [API keys](#api-keys): [`keys.list`](#keyslist), [`keys.create`](#keyscreate), [`keys.revoke`](#keysrevoke)
- [BYOCloud (your own cloud accounts)](#byocloud-your-own-cloud-accounts): [`byoc.get`](#byocget), [`byoc.inventory`](#byocinventory), [`byoc.jobs.list`](#byocjobslist), [`byoc.jobs.plan`](#byocjobsplan), [`byoc.jobs.queue`](#byocjobsqueue), [`byoc.jobs.cancel`](#byocjobscancel), [`byoc.jobs.history`](#byocjobshistory), [`byoc.models.list`](#byocmodelslist), [`byoc.models.enable`](#byocmodelsenable), [`byoc.models.disable`](#byocmodelsdisable), [`byoc.offer.save`](#byocoffersave), [`byoc.offer.clear`](#byocofferclear), [`byoc.inference.models`](#byocinferencemodels), [`byoc.inference.chat`](#byocinferencechat), [`byoc.services.list`](#byocserviceslist), [`byoc.services.create`](#byocservicescreate), [`byoc.services.remove`](#byocservicesremove), [`byoc.requests.submit`](#byocrequestssubmit), [`byoc.requests.get`](#byocrequestsget)
- [Market](#market): [`market.listings.browse`](#marketlistingsbrowse), [`market.resale.search`](#marketresalesearch), [`market.message.match`](#marketmessagematch), [`market.shortlists.read`](#marketshortlistsread), [`market.searches.save`](#marketsearchessave), [`market.deals.read`](#marketdealsread), [`market.deals.capture`](#marketdealscapture), [`market.deal.manage`](#marketdealmanage), [`market.sources.list`](#marketsourceslist), [`market.sources.read`](#marketsourcesread), [`market.sources.sync`](#marketsourcessync), [`market.mandates.create`](#marketmandatescreate), [`market.mandates.list`](#marketmandateslist), [`market.mandates.revoke`](#marketmandatesrevoke), [`market.counterparties.discover`](#marketcounterpartiesdiscover), [`market.negotiations.open`](#marketnegotiationsopen), [`market.negotiations.respond`](#marketnegotiationsrespond), [`market.negotiations.read`](#marketnegotiationsread), [`market.negotiations.confirm`](#marketnegotiationsconfirm), [`market.receipts.report`](#marketreceiptsreport), [`market.index.read`](#marketindexread), [`market.leads.discover`](#marketleadsdiscover), [`market.exchange.get`](#marketexchangeget), [`market.exchange.entitlement.get`](#marketexchangeentitlementget), [`market.board.get`](#marketboardget), [`market.desk.get`](#marketdeskget), [`market.searches.stop`](#marketsearchesstop), [`market.listings.publish`](#marketlistingspublish), [`market.listings.withdraw`](#marketlistingswithdraw), [`market.intros.request`](#marketintrosrequest), [`market.intros.decide`](#marketintrosdecide), [`market.channel_listings.respond`](#marketchannel_listingsrespond), [`market.channel_listings.decide`](#marketchannel_listingsdecide), [`market.desk.message`](#marketdeskmessage), [`market.brokerage.get`](#marketbrokerageget), [`market.terms.accept`](#markettermsaccept), [`market.mandates.pause`](#marketmandatespause), [`market.mandates.resume`](#marketmandatesresume), [`market.invoices.pay`](#marketinvoicespay), [`market.profile.get`](#marketprofileget), [`market.profile.update`](#marketprofileupdate), [`market.profile.reputation`](#marketprofilereputation), [`market.profile.sharing.get`](#marketprofilesharingget), [`market.profile.sharing.set`](#marketprofilesharingset), [`market.contacts.get`](#marketcontactsget), [`market.deal_sources.list`](#marketdeal_sourceslist), [`market.deal_sources.search`](#marketdeal_sourcessearch), [`market.deal_sources.add`](#marketdeal_sourcesadd), [`market.deal_sources.refresh`](#marketdeal_sourcesrefresh), [`market.deal_sources.remove`](#marketdeal_sourcesremove), [`market.team.get`](#marketteamget), [`market.team.manage`](#marketteammanage), [`market.outcomes.list`](#marketoutcomeslist), [`market.outcomes.record`](#marketoutcomesrecord), [`market.intro_messages.list`](#marketintro_messageslist), [`market.intro_messages.send`](#marketintro_messagessend), [`market.intros.slack`](#marketintrosslack), [`market.infrastructure.get`](#marketinfrastructureget), [`market.infrastructure.manage`](#marketinfrastructuremanage), [`market.weeks.list`](#marketweekslist), [`market.weeks.calendar`](#marketweekscalendar), [`market.weeks.manage`](#marketweeksmanage), [`market.channels.get`](#marketchannelsget), [`market.channels.manage`](#marketchannelsmanage), [`market.agent_grants.list`](#marketagent_grantslist), [`market.agent_grants.create`](#marketagent_grantscreate), [`market.agent_grants.update`](#marketagent_grantsupdate), [`market.agent_grants.revoke`](#marketagent_grantsrevoke), [`market.account.get`](#marketaccountget), [`market.account.manage`](#marketaccountmanage), [`market.screening.status`](#marketscreeningstatus), [`market.screening.check`](#marketscreeningcheck), [`market.chat_briefs.open`](#marketchat_briefsopen), [`market.broker.ask`](#marketbrokerask), [`market.exchange.order`](#marketexchangeorder)
- [Helix (verified kernels)](#helix-verified-kernels): [`helix.verify`](#helixverify), [`helix.run`](#helixrun)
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
| `template` | `string` | no | 'base' (default: 4 vCPU, 8 GiB), 'base-2cpu-4gb', 'base-8cpu-16gb', 'helix' (base with the Helix toolchain: helix, Z3), or a snapshot ID this workspace made, which starts at the size it was saved from. | max length 69; pattern `^(base\\|base-2cpu-4gb\\|base-4cpu-8gb\\|base-8cpu-16gb\\|helix\\|snap-[a-f0-9]{16,64})$` |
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

### `sandbox.access`

The address and token that reach a sandbox directly, for terminals and file transfer.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/sandboxes/{sandbox_id}/access` |
| MCP tool | `sandbox_access` |
| CLI | `nodus sandbox access --sandbox-id <sandbox_id>` |
| TypeScript / JavaScript | `await nodus.sandbox.access({ ... })` |
| Python | `nodus.sandbox.access(sandbox_id=...)` |
| Rust | `nodus.sandbox().access(SandboxAccessInput { .. }).await?` |
| Go | `c.Sandbox.Access(ctx, nodus.SandboxAccessInput{ ... })` |
| Scope | `sandbox:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `sandbox_id` (path) | `string` | yes | Sandbox ID, as sandbox.create or sandbox.list returns it. | max length 64; pattern `^[a-z0-9][a-z0-9-]{0,63}$` |

Returns: `url` (`string`), `access_token` (`string`).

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
| `action` | `string` | yes | force: end a managed workspace without saving (needs confirm_loss). cancel: cancel a launch that is still waiting for capacity. | one of `start`, `stop`, `terminate`, `force`, `cancel` |
| `confirm_loss` | `boolean` | no | force: confirm that unsaved work is lost. |  |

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

### `gpu.jobs.launch`

Launch a managed GPU job on a project volume (checkpointed, restartable, moves between suppliers).

| | |
|---|---|
| Status | live |
| REST | `POST /v1/gpu/jobs` |
| MCP tool | `gpu_jobs_launch` |
| CLI | `nodus gpu jobs launch --request-id <request_id> --name <name> --volume <volume> --gpu <gpu> --count <count> --vram <vram> --kind <kind> --disk <disk> --included-disk <included_disk> --location <location> --max-total <max_total> --hours <hours> --idle <idle> --ssh-revision <ssh_revision> --minimum-cents <minimum_cents> --approved <approved>` |
| TypeScript / JavaScript | `await nodus.gpu.jobsLaunch({ ... })` |
| Python | `nodus.gpu.jobs_launch(request_id=..., name=..., volume=..., gpu=..., count=..., vram=..., kind=..., disk=..., included_disk=..., location=..., max_total=..., hours=..., idle=..., ssh_revision=..., minimum_cents=..., approved=...)` |
| Rust | `nodus.gpu().jobs_launch(GpuJobsLaunchInput { .. }).await?` |
| Go | `c.Gpu.JobsLaunch(ctx, nodus.GpuJobsLaunchInput{ ... })` |
| Scope | `gpu:write` |
| Billed | yes |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `request_id` | `string` | yes | A new UUID; repeating it returns the same job. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `name` | `string` | yes |  | max length 48; pattern `^[a-zA-Z0-9][a-zA-Z0-9_-]{0,47}$` |
| `volume` | `string` | yes | Project volume ID, as gpu.volumes.list shows it. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `gpu` | `string` | yes | GPU model, as gpu.offers.list names it. | max length 64; pattern `^[A-Za-z0-9 ._+()/-]{1,64}$` |
| `count` | `integer` | yes | GPUs: 1, 2, 4 or 8. | ≥ 1; ≤ 8 |
| `vram` | `number` | yes | GB per GPU, as the offer shows. | ≥ 0.001; ≤ 4096 |
| `kind` | `string` | yes |  | one of `container`, `vm` |
| `disk` | `integer` | yes | GB: 20, 50, 100, 200 or 500. | ≥ 20; ≤ 500 |
| `included_disk` | `integer` | yes | The offer's included disk (at least disk). | ≥ 20; ≤ 16384 |
| `location` | `string` | yes |  | max length 150; pattern `\S` |
| `max_total` | `number` | yes | Most you will pay per hour, in dollars. | ≥ 0.000001; ≤ 100000 |
| `hours` | `number` | yes | Time limit in hours. | ≥ 0.01; ≤ 168 |
| `idle` | `integer` | yes | Minutes idle before it stops: 0, 15, 30, 60 or 120. | ≥ 0; ≤ 120 |
| `model` | `string` | no | Model the health check calls (with probe_kind chat or embedding). | max length 120; pattern `^[A-Za-z0-9._/-]{0,120}$` |
| `startup` | `string` | no | A .py or .sh script relative to the project directory, run at start. | max length 240 |
| `probe_kind` | `string` | no |  | one of `completion`, `chat`, `embedding` |
| `managed_image` | `string` | no | An approved runtime image from gpu.workspace.get managedImages. | max length 255 |
| `end_on_exit` | `boolean` | no | End the job when the startup script exits. |  |
| `recover` | `boolean` | no | Restart from the last checkpoint after a supplier failure. |  |
| `recover_stalled` | `boolean` | no | With recover: also restart when checkpoint progress stalls. |  |
| `train` | `boolean` | no | Run the managed training entry point. |  |
| `roam` | `boolean` | no | Allow any location with the same hardware. |  |
| `ssh_revision` | `string` | yes | The SSH key revision gpu.workspace.get shows. | max length 64 |
| `minimum_cents` | `integer` | yes | The managed minimum charge gpu.workspace.get shows (managedMinimumCents); confirms it. | ≥ 0; ≤ 100000 |
| `approved` | `boolean` | yes | Must be true: approve the hold for max_total x hours. |  |

Returns: a JSON object.

### `gpu.watches.create`

Watch for capacity: be told when an offer with this hardware fits the rate (at most 10 watches).

| | |
|---|---|
| Status | live |
| REST | `POST /v1/gpu/watches` |
| MCP tool | `gpu_watches_create` |
| CLI | `nodus gpu watches create --gpu <gpu> --count <count> --vram <vram> --kind <kind> --disk <disk> --included-disk <included_disk> --location <location> --max-total <max_total>` |
| TypeScript / JavaScript | `await nodus.gpu.watchesCreate({ ... })` |
| Python | `nodus.gpu.watches_create(gpu=..., count=..., vram=..., kind=..., disk=..., included_disk=..., location=..., max_total=...)` |
| Rust | `nodus.gpu().watches_create(GpuWatchesCreateInput { .. }).await?` |
| Go | `c.Gpu.WatchesCreate(ctx, nodus.GpuWatchesCreateInput{ ... })` |
| Scope | `gpu:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `gpu` | `string` | yes | GPU model, as gpu.offers.list names it. | max length 64; pattern `^[A-Za-z0-9 ._+()/-]{1,64}$` |
| `count` | `integer` | yes | GPUs: 1, 2, 4 or 8. | ≥ 1; ≤ 8 |
| `vram` | `number` | yes | GB per GPU, as the offer shows. | ≥ 0.001; ≤ 4096 |
| `kind` | `string` | yes |  | one of `container`, `vm` |
| `disk` | `integer` | yes | GB: 20, 50, 100, 200 or 500. | ≥ 20; ≤ 500 |
| `included_disk` | `integer` | yes | The offer's included disk (at least disk). | ≥ 20; ≤ 16384 |
| `location` | `string` | yes |  | max length 150; pattern `\S` |
| `max_total` | `number` | yes | Most you will pay per hour, in dollars. | ≥ 0.000001; ≤ 100000 |

Returns: a JSON object.

### `gpu.volumes.list`

This workspace's project volumes (checkpoint storage) and their latest checkpoint.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/gpu/volumes` |
| MCP tool | `gpu_volumes_list` |
| CLI | `nodus gpu volumes list` |
| TypeScript / JavaScript | `await nodus.gpu.volumesList()` |
| Python | `nodus.gpu.volumes_list()` |
| Rust | `nodus.gpu().volumes_list(GpuVolumesListInput { .. }).await?` |
| Go | `c.Gpu.VolumesList(ctx, nodus.GpuVolumesListInput{ ... })` |
| Scope | `gpu:read` (read-only) |
| Billed | no |

_No input fields._

Returns: a JSON object.

### `gpu.volumes.grant`

Create a project volume, or renew its 24-hour checkpoint grant; the grant secret is shown once.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/gpu/volumes` |
| MCP tool | `gpu_volumes_grant` |
| CLI | `nodus gpu volumes grant --name <name>` |
| TypeScript / JavaScript | `await nodus.gpu.volumesGrant({ ... })` |
| Python | `nodus.gpu.volumes_grant(name=...)` |
| Rust | `nodus.gpu().volumes_grant(GpuVolumesGrantInput { .. }).await?` |
| Go | `c.Gpu.VolumesGrant(ctx, nodus.GpuVolumesGrantInput{ ... })` |
| Scope | `gpu:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `name` | `string` | yes |  | max length 48; pattern `^[a-zA-Z0-9][a-zA-Z0-9_-]{0,47}$` |

Returns: a JSON object.

### `gpu.volumes.revoke`

Revoke a project volume's checkpoint grant (not while a job uses it).

| | |
|---|---|
| Status | live |
| REST | `POST /v1/gpu/volumes/{volume_id}/revoke` |
| MCP tool | `gpu_volumes_revoke` |
| CLI | `nodus gpu volumes revoke --volume-id <volume_id>` |
| TypeScript / JavaScript | `await nodus.gpu.volumesRevoke({ ... })` |
| Python | `nodus.gpu.volumes_revoke(volume_id=...)` |
| Rust | `nodus.gpu().volumes_revoke(GpuVolumesRevokeInput { .. }).await?` |
| Go | `c.Gpu.VolumesRevoke(ctx, nodus.GpuVolumesRevokeInput{ ... })` |
| Scope | `gpu:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `volume_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

Returns: a JSON object.

### `gpu.setups.list`

Saved launch setups.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/gpu/setups` |
| MCP tool | `gpu_setups_list` |
| CLI | `nodus gpu setups list` |
| TypeScript / JavaScript | `await nodus.gpu.setupsList()` |
| Python | `nodus.gpu.setups_list()` |
| Rust | `nodus.gpu().setups_list(GpuSetupsListInput { .. }).await?` |
| Go | `c.Gpu.SetupsList(ctx, nodus.GpuSetupsListInput{ ... })` |
| Scope | `gpu:read` (read-only) |
| Billed | no |

_No input fields._

Returns: a JSON object.

### `gpu.setups.get`

One saved launch setup.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/gpu/setups/{setup_id}` |
| MCP tool | `gpu_setups_get` |
| CLI | `nodus gpu setups get --setup-id <setup_id>` |
| TypeScript / JavaScript | `await nodus.gpu.setupsGet({ ... })` |
| Python | `nodus.gpu.setups_get(setup_id=...)` |
| Rust | `nodus.gpu().setups_get(GpuSetupsGetInput { .. }).await?` |
| Go | `c.Gpu.SetupsGet(ctx, nodus.GpuSetupsGetInput{ ... })` |
| Scope | `gpu:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `setup_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

Returns: a JSON object.

### `gpu.setups.save`

Save a launch setup, or replace one by its ID (at most 50).

| | |
|---|---|
| Status | live |
| REST | `POST /v1/gpu/setups` |
| MCP tool | `gpu_setups_save` |
| CLI | `nodus gpu setups save --name <name> --gpu <gpu> --count <count> --vram <vram> --location <location> --kind <kind> --disk <disk> --hours <hours>` |
| TypeScript / JavaScript | `await nodus.gpu.setupsSave({ ... })` |
| Python | `nodus.gpu.setups_save(name=..., gpu=..., count=..., vram=..., location=..., kind=..., disk=..., hours=...)` |
| Rust | `nodus.gpu().setups_save(GpuSetupsSaveInput { .. }).await?` |
| Go | `c.Gpu.SetupsSave(ctx, nodus.GpuSetupsSaveInput{ ... })` |
| Scope | `gpu:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `setup_id` | `string` | no | Replace this setup. Omit to add one. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `name` | `string` | yes |  | max length 48; pattern `^[a-zA-Z0-9][a-zA-Z0-9_-]{0,47}$` |
| `gpu` | `string` | yes |  | max length 100; pattern `\S` |
| `count` | `integer` | yes | 1, 2, 4 or 8. | ≥ 1; ≤ 8 |
| `vram` | `number` | yes |  | ≥ 0.001; ≤ 4096 |
| `location` | `string` | yes |  | max length 150; pattern `\S` |
| `kind` | `string` | yes |  | one of `container`, `vm` |
| `disk` | `integer` | yes | GB: 20, 50, 100, 200 or 500. | ≥ 20; ≤ 500 |
| `hours` | `number` | yes |  | ≥ 0.01; ≤ 168 |
| `image` | `string` | no | Container image (containers only). | max length 255 |

Returns: a JSON object.

### `gpu.setups.delete`

Delete a saved launch setup.

| | |
|---|---|
| Status | live |
| REST | `DELETE /v1/gpu/setups/{setup_id}` |
| MCP tool | `gpu_setups_delete` |
| CLI | `nodus gpu setups delete --setup-id <setup_id>` |
| TypeScript / JavaScript | `await nodus.gpu.setupsDelete({ ... })` |
| Python | `nodus.gpu.setups_delete(setup_id=...)` |
| Rust | `nodus.gpu().setups_delete(GpuSetupsDeleteInput { .. }).await?` |
| Go | `c.Gpu.SetupsDelete(ctx, nodus.GpuSetupsDeleteInput{ ... })` |
| Scope | `gpu:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `setup_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

Returns: a JSON object.

### `gpu.ssh_key.set`

Set the SSH public key installed on future launches (one OpenSSH Ed25519 key).

| | |
|---|---|
| Status | live |
| REST | `PUT /v1/gpu/ssh-key` |
| MCP tool | `gpu_ssh_key_set` |
| CLI | `nodus gpu ssh_key set --public-key <public_key>` |
| TypeScript / JavaScript | `await nodus.gpu.sshKeySet({ ... })` |
| Python | `nodus.gpu.ssh_key_set(public_key=...)` |
| Rust | `nodus.gpu().ssh_key_set(GpuSshKeySetInput { .. }).await?` |
| Go | `c.Gpu.SshKeySet(ctx, nodus.GpuSshKeySetInput{ ... })` |
| Scope | `gpu:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `public_key` | `string` | yes | The line from your .pub file, e.g. 'ssh-ed25519 AAAA... me@host'. | max length 400; pattern `^ssh-ed25519 ` |

Returns: a JSON object.

### `gpu.ssh_key.remove`

Remove the SSH key.

| | |
|---|---|
| Status | live |
| REST | `DELETE /v1/gpu/ssh-key` |
| MCP tool | `gpu_ssh_key_remove` |
| CLI | `nodus gpu ssh_key remove` |
| TypeScript / JavaScript | `await nodus.gpu.sshKeyRemove()` |
| Python | `nodus.gpu.ssh_key_remove()` |
| Rust | `nodus.gpu().ssh_key_remove(GpuSshKeyRemoveInput { .. }).await?` |
| Go | `c.Gpu.SshKeyRemove(ctx, nodus.GpuSshKeyRemoveInput{ ... })` |
| Scope | `gpu:write` |
| Billed | no |

_No input fields._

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

### `billing.checkout`

Start a credit top-up: returns a Stripe Checkout URL to pay at.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/billing/checkout` |
| MCP tool | `billing_checkout` |
| CLI | `nodus billing checkout --cents <cents>` |
| TypeScript / JavaScript | `await nodus.billing.checkout({ ... })` |
| Python | `nodus.billing.checkout(cents=...)` |
| Rust | `nodus.billing().checkout(BillingCheckoutInput { .. }).await?` |
| Go | `c.Billing.Checkout(ctx, nodus.BillingCheckoutInput{ ... })` |
| Scope | `billing:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `cents` | `integer` | yes | Amount in US cents, within the limits gpu.workspace.get shows (payments). | ≥ 50; ≤ 100000000 |
| `save` | `boolean` | no | Save the card for automatic top-ups. |  |

Returns: a JSON object.

### `billing.card.setup`

Save a card for usage and automatic top-ups: returns a Stripe Checkout URL.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/billing/card` |
| MCP tool | `billing_card_setup` |
| CLI | `nodus billing card setup` |
| TypeScript / JavaScript | `await nodus.billing.cardSetup()` |
| Python | `nodus.billing.card_setup()` |
| Rust | `nodus.billing().card_setup(BillingCardSetupInput { .. }).await?` |
| Go | `c.Billing.CardSetup(ctx, nodus.BillingCardSetupInput{ ... })` |
| Scope | `billing:write` |
| Billed | no |

_No input fields._

Returns: a JSON object.

### `billing.card.remove`

Remove the saved card (only when nothing is owed); turns automatic top-ups off.

| | |
|---|---|
| Status | live |
| REST | `DELETE /v1/billing/card` |
| MCP tool | `billing_card_remove` |
| CLI | `nodus billing card remove` |
| TypeScript / JavaScript | `await nodus.billing.cardRemove()` |
| Python | `nodus.billing.card_remove()` |
| Rust | `nodus.billing().card_remove(BillingCardRemoveInput { .. }).await?` |
| Go | `c.Billing.CardRemove(ctx, nodus.BillingCardRemoveInput{ ... })` |
| Scope | `billing:write` |
| Billed | no |

_No input fields._

Returns: a JSON object.

### `billing.auto_topup.set`

Turn automatic top-ups on (charge the saved card when the balance falls below a threshold) or off.

| | |
|---|---|
| Status | live |
| REST | `PUT /v1/billing/auto-topup` |
| MCP tool | `billing_auto_topup_set` |
| CLI | `nodus billing auto_topup set --enabled <enabled>` |
| TypeScript / JavaScript | `await nodus.billing.autoTopupSet({ ... })` |
| Python | `nodus.billing.auto_topup_set(enabled=...)` |
| Rust | `nodus.billing().auto_topup_set(BillingAutoTopupSetInput { .. }).await?` |
| Go | `c.Billing.AutoTopupSet(ctx, nodus.BillingAutoTopupSetInput{ ... })` |
| Scope | `billing:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `enabled` | `boolean` | yes |  |  |
| `threshold` | `integer` | no | enabled: top up when the balance falls below this many cents. | ≥ 100; ≤ 100000000 |
| `amount` | `integer` | no | enabled: cents to add each time. | ≥ 50; ≤ 100000000 |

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

### `byoc.services.list`

Worker services, their machines and request counts.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/byoc/services` |
| MCP tool | `byoc_services_list` |
| CLI | `nodus byoc services list` |
| TypeScript / JavaScript | `await nodus.byoc.servicesList()` |
| Python | `nodus.byoc.services_list()` |
| Rust | `nodus.byoc().services_list(ByocServicesListInput { .. }).await?` |
| Go | `c.Byoc.ServicesList(ctx, nodus.ByocServicesListInput{ ... })` |
| Scope | `byoc:read` (read-only) |
| Billed | no |

_No input fields._

Returns: a JSON object.

### `byoc.services.create`

Create a worker service; its worker secrets are shown once.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/byoc/services` |
| MCP tool | `byoc_services_create` |
| CLI | `nodus byoc services create --name <name> --approved <approved>` |
| TypeScript / JavaScript | `await nodus.byoc.servicesCreate({ ... })` |
| Python | `nodus.byoc.services_create(name=..., approved=...)` |
| Rust | `nodus.byoc().services_create(ByocServicesCreateInput { .. }).await?` |
| Go | `c.Byoc.ServicesCreate(ctx, nodus.ByocServicesCreateInput{ ... })` |
| Scope | `byoc:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `name` | `string` | yes |  | max length 60; pattern `\S` |
| `native` | `boolean` | no | One native worker with no standby. |  |
| `approved` | `boolean` | yes | Must be true: approve worker access. |  |

Returns: a JSON object.

### `byoc.services.remove`

Remove a worker service with its machines and requests.

| | |
|---|---|
| Status | live |
| REST | `DELETE /v1/byoc/services/{service_id}` |
| MCP tool | `byoc_services_remove` |
| CLI | `nodus byoc services remove --service-id <service_id> --approved <approved>` |
| TypeScript / JavaScript | `await nodus.byoc.servicesRemove({ ... })` |
| Python | `nodus.byoc.services_remove(service_id=..., approved=...)` |
| Rust | `nodus.byoc().services_remove(ByocServicesRemoveInput { .. }).await?` |
| Go | `c.Byoc.ServicesRemove(ctx, nodus.ByocServicesRemoveInput{ ... })` |
| Scope | `byoc:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `service_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `approved` | `boolean` | yes | Must be true. |  |

Returns: a JSON object.

### `byoc.requests.submit`

Submit a request (JSON up to 8 KiB) to a worker service and wait up to 28 s for its result.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/byoc/services/{service_id}/requests` |
| MCP tool | `byoc_requests_submit` |
| CLI | `nodus byoc requests submit --service-id <service_id> --request-id <request_id> --input <input> --retry-safe <retry_safe>` |
| TypeScript / JavaScript | `await nodus.byoc.requestsSubmit({ ... })` |
| Python | `nodus.byoc.requests_submit(service_id=..., request_id=..., input=..., retry_safe=...)` |
| Rust | `nodus.byoc().requests_submit(ByocRequestsSubmitInput { .. }).await?` |
| Go | `c.Byoc.RequestsSubmit(ctx, nodus.ByocRequestsSubmitInput{ ... })` |
| Scope | `byoc:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `service_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `request_id` | `string` | yes | A new UUID; resubmitting it returns the same request. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `input` | `map` | yes | The request your worker receives. |  |
| `retry_safe` | `boolean` | yes | Must be true: the work is safe to repeat. |  |
| `wait_seconds` | `integer` | no |  | ≥ 0; ≤ 28 |

Returns: a JSON object.

### `byoc.requests.get`

A request's state and result, waiting up to 28 s while it runs.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/byoc/services/{service_id}/requests/{request_id}` |
| MCP tool | `byoc_requests_get` |
| CLI | `nodus byoc requests get --service-id <service_id> --request-id <request_id>` |
| TypeScript / JavaScript | `await nodus.byoc.requestsGet({ ... })` |
| Python | `nodus.byoc.requests_get(service_id=..., request_id=...)` |
| Rust | `nodus.byoc().requests_get(ByocRequestsGetInput { .. }).await?` |
| Go | `c.Byoc.RequestsGet(ctx, nodus.ByocRequestsGetInput{ ... })` |
| Scope | `byoc:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `service_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `request_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `wait_seconds` | `integer` | no |  | ≥ 0; ≤ 28 |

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

### `market.board.get`

The public market board: live anonymous requests and offers.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/board` |
| MCP tool | `market_board_get` |
| CLI | `nodus market board get` |
| TypeScript / JavaScript | `await nodus.market.boardGet()` |
| Python | `nodus.market.board_get()` |
| Rust | `nodus.market().board_get(MarketBoardGetInput { .. }).await?` |
| Go | `c.Market.BoardGet(ctx, nodus.MarketBoardGetInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

_No input fields._

Returns: a JSON object.

### `market.desk.get`

This desk's listings, matches, saved searches, deals and introductions (keys work).

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/desk` |
| MCP tool | `market_desk_get` |
| CLI | `nodus market desk get --side <side>` |
| TypeScript / JavaScript | `await nodus.market.deskGet({ ... })` |
| Python | `nodus.market.desk_get(side=...)` |
| Rust | `nodus.market().desk_get(MarketDeskGetInput { .. }).await?` |
| Go | `c.Market.DeskGet(ctx, nodus.MarketDeskGetInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `partial_searches` | `boolean` | no | Include saved searches with only some terms. |  |

Returns: a JSON object.

### `market.searches.stop`

Stop a saved search.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/searches/{search_id}/stop` |
| MCP tool | `market_searches_stop` |
| CLI | `nodus market searches stop --search-id <search_id> --side <side>` |
| TypeScript / JavaScript | `await nodus.market.searchesStop({ ... })` |
| Python | `nodus.market.searches_stop(search_id=..., side=...)` |
| Rust | `nodus.market().searches_stop(MarketSearchesStopInput { .. }).await?` |
| Go | `c.Market.SearchesStop(ctx, nodus.MarketSearchesStopInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `search_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |

Returns: a JSON object.

### `market.listings.publish`

Publish a listing: a dedicated-GPU request (buyer) or offer (seller).

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/listings` |
| MCP tool | `market_listings_publish` |
| CLI | `nodus market listings publish --listing-id <listing_id> --side <side> --specs <specs>` |
| TypeScript / JavaScript | `await nodus.market.listingsPublish({ ... })` |
| Python | `nodus.market.listings_publish(listing_id=..., side=..., specs=...)` |
| Rust | `nodus.market().listings_publish(MarketListingsPublishInput { .. }).await?` |
| Go | `c.Market.ListingsPublish(ctx, nodus.MarketListingsPublishInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `listing_id` | `string` | yes | A new UUID for the listing; reuse it when retrying. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `specs` | `map` | yes | Terms as the desk's form sends them: kind 'gpu', model, quantity (or minQuantity/maxQuantity), weeks, region, rate (or quoteOnRequest), optional startDate, city, site, deployment; sellers may add priceOptions [{weeks, prepay, rate}]. |  |
| `board` | `boolean` | no | Also show it on the public board. |  |

Returns: a JSON object.

### `market.listings.withdraw`

Withdraw one of your listings.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/listings/{listing_id}/withdraw` |
| MCP tool | `market_listings_withdraw` |
| CLI | `nodus market listings withdraw --listing-id <listing_id> --side <side>` |
| TypeScript / JavaScript | `await nodus.market.listingsWithdraw({ ... })` |
| Python | `nodus.market.listings_withdraw(listing_id=..., side=...)` |
| Rust | `nodus.market().listings_withdraw(MarketListingsWithdrawInput { .. }).await?` |
| Go | `c.Market.ListingsWithdraw(ctx, nodus.MarketListingsWithdrawInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `listing_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |

Returns: a JSON object.

### `market.intros.request`

Ask for a private introduction between a buyer request and a seller offer (one of them yours).

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/intros` |
| MCP tool | `market_intros_request` |
| CLI | `nodus market intros request --side <side> --request-listing-id <request_listing_id> --offer-listing-id <offer_listing_id>` |
| TypeScript / JavaScript | `await nodus.market.introsRequest({ ... })` |
| Python | `nodus.market.intros_request(side=..., request_listing_id=..., offer_listing_id=...)` |
| Rust | `nodus.market().intros_request(MarketIntrosRequestInput { .. }).await?` |
| Go | `c.Market.IntrosRequest(ctx, nodus.MarketIntrosRequestInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `request_listing_id` | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `offer_listing_id` | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

Returns: a JSON object.

### `market.intros.decide`

Accept or decline an introduction someone asked you for.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/intros/decision` |
| MCP tool | `market_intros_decide` |
| CLI | `nodus market intros decide --side <side> --state <state>` |
| TypeScript / JavaScript | `await nodus.market.introsDecide({ ... })` |
| Python | `nodus.market.intros_decide(side=..., state=...)` |
| Rust | `nodus.market().intros_decide(MarketIntrosDecideInput { .. }).await?` |
| Go | `c.Market.IntrosDecide(ctx, nodus.MarketIntrosDecideInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `state` | `string` | yes |  | one of `accepted`, `declined` |
| `request_listing_id` | `string` | no |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `offer_listing_id` | `string` | no |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `legacy_id` | `string` | no | Older introductions (sellers): their ID instead of the two listings. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

Returns: a JSON object.

### `market.channel_listings.respond`

Respond to a listing posted in a chat channel (asks its author for an introduction).

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/channel-listings/{listing_ref}/respond` |
| MCP tool | `market_channel_listings_respond` |
| CLI | `nodus market channel_listings respond --listing-ref <listing_ref> --side <side>` |
| TypeScript / JavaScript | `await nodus.market.channelListingsRespond({ ... })` |
| Python | `nodus.market.channel_listings_respond(listing_ref=..., side=...)` |
| Rust | `nodus.market().channel_listings_respond(MarketChannelListingsRespondInput { .. }).await?` |
| Go | `c.Market.ChannelListingsRespond(ctx, nodus.MarketChannelListingsRespondInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `listing_ref` (path) | `string` | yes | L-... as the desk shows it. | max length 18; pattern `^L-[0-9A-F]{16}$` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |

Returns: a JSON object.

### `market.channel_listings.decide`

Accept or decline a response to your channel listing.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/channel-listings/responses/{ref}` |
| MCP tool | `market_channel_listings_decide` |
| CLI | `nodus market channel_listings decide --ref <ref> --side <side> --state <state>` |
| TypeScript / JavaScript | `await nodus.market.channelListingsDecide({ ... })` |
| Python | `nodus.market.channel_listings_decide(ref=..., side=..., state=...)` |
| Rust | `nodus.market().channel_listings_decide(MarketChannelListingsDecideInput { .. }).await?` |
| Go | `c.Market.ChannelListingsDecide(ctx, nodus.MarketChannelListingsDecideInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `ref` (path) | `string` | yes |  | max length 32; pattern `^[a-f0-9]{32}$` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `state` | `string` | yes |  | one of `accepted`, `declined` |

Returns: a JSON object.

### `market.desk.message`

Send the desk agent a deal message: capture, search or a deal action, as typed on the desk.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/desk/messages` |
| MCP tool | `market_desk_message` |
| CLI | `nodus market desk message --side <side> --message-id <message_id> --message <message>` |
| TypeScript / JavaScript | `await nodus.market.deskMessage({ ... })` |
| Python | `nodus.market.desk_message(side=..., message_id=..., message=...)` |
| Rust | `nodus.market().desk_message(MarketDeskMessageInput { .. }).await?` |
| Go | `c.Market.DeskMessage(ctx, nodus.MarketDeskMessageInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `message_id` | `string` | yes | A new UUID; resending it is a no-op. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `message` | `string` | yes |  | max length 1500; pattern `\S` |

Returns: a JSON object.

### `market.brokerage.get`

Agent brokerage desk: your mandates, negotiations, Deal Terms status, fees and statement (keys work).

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/brokerage` |
| MCP tool | `market_brokerage_get` |
| CLI | `nodus market brokerage get` |
| TypeScript / JavaScript | `await nodus.market.brokerageGet()` |
| Python | `nodus.market.brokerage_get()` |
| Rust | `nodus.market().brokerage_get(MarketBrokerageGetInput { .. }).await?` |
| Go | `c.Market.BrokerageGet(ctx, nodus.MarketBrokerageGetInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

_No input fields._

Returns: a JSON object.

### `market.terms.accept`

Accept the current agent brokerage Deal Terms.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/terms` |
| MCP tool | `market_terms_accept` |
| CLI | `nodus market terms accept --version <version> --agree <agree>` |
| TypeScript / JavaScript | `await nodus.market.termsAccept({ ... })` |
| Python | `nodus.market.terms_accept(version=..., agree=...)` |
| Rust | `nodus.market().terms_accept(MarketTermsAcceptInput { .. }).await?` |
| Go | `c.Market.TermsAccept(ctx, nodus.MarketTermsAcceptInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `version` | `string` | yes | The Deal Terms version market.brokerage.get shows. | max length 40 |
| `agree` | `boolean` | yes | Must be true. |  |

Returns: a JSON object.

### `market.mandates.pause`

Pause a mandate (keys work).

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/mandates/{mandate_id}/pause` |
| MCP tool | `market_mandates_pause` |
| CLI | `nodus market mandates pause --mandate-id <mandate_id>` |
| TypeScript / JavaScript | `await nodus.market.mandatesPause({ ... })` |
| Python | `nodus.market.mandates_pause(mandate_id=...)` |
| Rust | `nodus.market().mandates_pause(MarketMandatesPauseInput { .. }).await?` |
| Go | `c.Market.MandatesPause(ctx, nodus.MarketMandatesPauseInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `mandate_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

Returns: a JSON object.

### `market.mandates.resume`

Resume a paused mandate (keys work).

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/mandates/{mandate_id}/resume` |
| MCP tool | `market_mandates_resume` |
| CLI | `nodus market mandates resume --mandate-id <mandate_id>` |
| TypeScript / JavaScript | `await nodus.market.mandatesResume({ ... })` |
| Python | `nodus.market.mandates_resume(mandate_id=...)` |
| Rust | `nodus.market().mandates_resume(MarketMandatesResumeInput { .. }).await?` |
| Go | `c.Market.MandatesResume(ctx, nodus.MarketMandatesResumeInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `mandate_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

Returns: a JSON object.

### `market.invoices.pay`

Pay an open brokerage fee invoice: returns a Stripe Checkout URL.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/invoices/pay` |
| MCP tool | `market_invoices_pay` |
| CLI | `nodus market invoices pay --thread-id <thread_id> --seq <seq>` |
| TypeScript / JavaScript | `await nodus.market.invoicesPay({ ... })` |
| Python | `nodus.market.invoices_pay(thread_id=..., seq=...)` |
| Rust | `nodus.market().invoices_pay(MarketInvoicesPayInput { .. }).await?` |
| Go | `c.Market.InvoicesPay(ctx, nodus.MarketInvoicesPayInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `thread_id` | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `seq` | `integer` | yes |  | ≥ 0; ≤ 1000000 |

Returns: a JSON object.

### `market.profile.get`

Your contact profile (organization, phone, Telegram), shown to accepted introductions.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/profile` |
| MCP tool | `market_profile_get` |
| CLI | `nodus market profile get` |
| TypeScript / JavaScript | `await nodus.market.profileGet()` |
| Python | `nodus.market.profile_get()` |
| Rust | `nodus.market().profile_get(MarketProfileGetInput { .. }).await?` |
| Go | `c.Market.ProfileGet(ctx, nodus.MarketProfileGetInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

_No input fields._

Returns: a JSON object.

### `market.profile.update`

Update your contact profile.

| | |
|---|---|
| Status | live |
| REST | `PUT /v1/market/profile` |
| MCP tool | `market_profile_update` |
| CLI | `nodus market profile update --revision <revision> --organization <organization> --phone <phone> --telegram <telegram>` |
| TypeScript / JavaScript | `await nodus.market.profileUpdate({ ... })` |
| Python | `nodus.market.profile_update(revision=..., organization=..., phone=..., telegram=...)` |
| Rust | `nodus.market().profile_update(MarketProfileUpdateInput { .. }).await?` |
| Go | `c.Market.ProfileUpdate(ctx, nodus.MarketProfileUpdateInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `revision` | `integer` | yes | The revision market.profile.get shows. | ≥ 0; ≤ 9007199254740991 |
| `organization` | `string` | yes |  | max length 120 |
| `phone` | `string` | yes | '' or a phone number. | max length 48 |
| `telegram` | `string` | yes | '' or a Telegram username. | max length 33 |

Returns: a JSON object.

### `market.profile.reputation`

Your ratings from introductions.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/profile/reputation` |
| MCP tool | `market_profile_reputation` |
| CLI | `nodus market profile reputation` |
| TypeScript / JavaScript | `await nodus.market.profileReputation()` |
| Python | `nodus.market.profile_reputation()` |
| Rust | `nodus.market().profile_reputation(MarketProfileReputationInput { .. }).await?` |
| Go | `c.Market.ProfileReputation(ctx, nodus.MarketProfileReputationInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

_No input fields._

Returns: a JSON object.

### `market.profile.sharing.get`

The public link to your anonymous profile, if shared.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/profile/sharing` |
| MCP tool | `market_profile_sharing_get` |
| CLI | `nodus market profile sharing get` |
| TypeScript / JavaScript | `await nodus.market.profileSharingGet()` |
| Python | `nodus.market.profile_sharing_get()` |
| Rust | `nodus.market().profile_sharing_get(MarketProfileSharingGetInput { .. }).await?` |
| Go | `c.Market.ProfileSharingGet(ctx, nodus.MarketProfileSharingGetInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

_No input fields._

Returns: a JSON object.

### `market.profile.sharing.set`

Share or unshare your anonymous public profile.

| | |
|---|---|
| Status | live |
| REST | `PUT /v1/market/profile/sharing` |
| MCP tool | `market_profile_sharing_set` |
| CLI | `nodus market profile sharing set --visible <visible>` |
| TypeScript / JavaScript | `await nodus.market.profileSharingSet({ ... })` |
| Python | `nodus.market.profile_sharing_set(visible=...)` |
| Rust | `nodus.market().profile_sharing_set(MarketProfileSharingSetInput { .. }).await?` |
| Go | `c.Market.ProfileSharingSet(ctx, nodus.MarketProfileSharingSetInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `visible` | `boolean` | yes |  |  |

Returns: a JSON object.

### `market.contacts.get`

An accepted introduction's contact card.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/contacts/{ref}` |
| MCP tool | `market_contacts_get` |
| CLI | `nodus market contacts get --ref <ref> --side <side>` |
| TypeScript / JavaScript | `await nodus.market.contactsGet({ ... })` |
| Python | `nodus.market.contacts_get(ref=..., side=...)` |
| Rust | `nodus.market().contacts_get(MarketContactsGetInput { .. }).await?` |
| Go | `c.Market.ContactsGet(ctx, nodus.MarketContactsGetInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `ref` (path) | `string` | yes | The introduction reference the desk shows. | max length 160; pattern `\S` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |

Returns: a JSON object.

### `market.deal_sources.list`

This desk's connected deal sources (spreadsheets, CRMs, channels, tenders; keys work).

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/deal-sources` |
| MCP tool | `market_deal_sources_list` |
| CLI | `nodus market deal_sources list --side <side>` |
| TypeScript / JavaScript | `await nodus.market.dealSourcesList({ ... })` |
| Python | `nodus.market.deal_sources_list(side=...)` |
| Rust | `nodus.market().deal_sources_list(MarketDealSourcesListInput { .. }).await?` |
| Go | `c.Market.DealSourcesList(ctx, nodus.MarketDealSourcesListInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |

Returns: a JSON object.

### `market.deal_sources.search`

Search this desk's deal sources and public posts for a brief (keys work).

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/deal-sources/search` |
| MCP tool | `market_deal_sources_search` |
| CLI | `nodus market deal_sources search --side <side>` |
| TypeScript / JavaScript | `await nodus.market.dealSourcesSearch({ ... })` |
| Python | `nodus.market.deal_sources_search(side=...)` |
| Rust | `nodus.market().deal_sources_search(MarketDealSourcesSearchInput { .. }).await?` |
| Go | `c.Market.DealSourcesSearch(ctx, nodus.MarketDealSourcesSearchInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `brief` | `map` | no | Optional terms: model, quantity, weeks, region, rate. |  |

Returns: a JSON object.

### `market.deal_sources.add`

Connect a deal source (keys work).

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/deal-sources` |
| MCP tool | `market_deal_sources_add` |
| CLI | `nodus market deal_sources add --source-id <source_id> --side <side> --kind <kind> --label <label>` |
| TypeScript / JavaScript | `await nodus.market.dealSourcesAdd({ ... })` |
| Python | `nodus.market.deal_sources_add(source_id=..., side=..., kind=..., label=...)` |
| Rust | `nodus.market().deal_sources_add(MarketDealSourcesAddInput { .. }).await?` |
| Go | `c.Market.DealSourcesAdd(ctx, nodus.MarketDealSourcesAddInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `source_id` | `string` | yes | A new UUID. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `kind` | `string` | yes |  | one of `sheets`, `airtable`, `csv`, `inbox`, `slackChannel`, `discordChannel`, `hubspot`, `salesforce`, `portfolio`, `ted`, `sam`, `xPost`, `linkedin`, `discord` |
| `label` | `string` | yes |  | max length 80; pattern `\S` |
| `value` | `string` | no | The source URL or ID, as the kind needs. | max length 2048 |
| `market_side` | `string` | no | Which side the source lists. | one of `buyer`, `seller` |
| `token` | `string` | no | Access token, where the kind needs one (stored encrypted). | max length 4096 |
| `content` | `string` | no | Pasted post text (linkedin, discord, xPost). | max length 1200 |

Returns: a JSON object.

### `market.deal_sources.refresh`

Pull a deal source again (keys work).

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/deal-sources/{source_id}/refresh` |
| MCP tool | `market_deal_sources_refresh` |
| CLI | `nodus market deal_sources refresh --source-id <source_id> --side <side> --revision <revision>` |
| TypeScript / JavaScript | `await nodus.market.dealSourcesRefresh({ ... })` |
| Python | `nodus.market.deal_sources_refresh(source_id=..., side=..., revision=...)` |
| Rust | `nodus.market().deal_sources_refresh(MarketDealSourcesRefreshInput { .. }).await?` |
| Go | `c.Market.DealSourcesRefresh(ctx, nodus.MarketDealSourcesRefreshInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `source_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `revision` | `integer` | yes |  | ≥ 0; ≤ 1000000000 |

Returns: a JSON object.

### `market.deal_sources.remove`

Disconnect a deal source (keys work).

| | |
|---|---|
| Status | live |
| REST | `DELETE /v1/market/deal-sources/{source_id}` |
| MCP tool | `market_deal_sources_remove` |
| CLI | `nodus market deal_sources remove --source-id <source_id> --side <side> --revision <revision>` |
| TypeScript / JavaScript | `await nodus.market.dealSourcesRemove({ ... })` |
| Python | `nodus.market.deal_sources_remove(source_id=..., side=..., revision=...)` |
| Rust | `nodus.market().deal_sources_remove(MarketDealSourcesRemoveInput { .. }).await?` |
| Go | `c.Market.DealSourcesRemove(ctx, nodus.MarketDealSourcesRemoveInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `source_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `revision` | `integer` | yes |  | ≥ 0; ≤ 1000000000 |

Returns: a JSON object.

### `market.team.get`

Your Market teams, invitations, members, shared deals and captured chats.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/team` |
| MCP tool | `market_team_get` |
| CLI | `nodus market team get` |
| TypeScript / JavaScript | `await nodus.market.teamGet({ ... })` |
| Python | `nodus.market.team_get()` |
| Rust | `nodus.market().team_get(MarketTeamGetInput { .. }).await?` |
| Go | `c.Market.TeamGet(ctx, nodus.MarketTeamGetInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `team` | `string` | no | Show this team in detail. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

Returns: a JSON object.

### `market.team.manage`

Manage Market teams: create, invite, accept, decline, remove, leave, share and capture settings.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/team/actions` |
| MCP tool | `market_team_manage` |
| CLI | `nodus market team manage --action <action>` |
| TypeScript / JavaScript | `await nodus.market.teamManage({ ... })` |
| Python | `nodus.market.team_manage(action=...)` |
| Rust | `nodus.market().team_manage(MarketTeamManageInput { .. }).await?` |
| Go | `c.Market.TeamManage(ctx, nodus.MarketTeamManageInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `action` | `string` | yes |  | one of `create`, `accept`, `decline`, `invite`, `remove`, `leave`, `share`, `unshare`, `automatic`, `whatsapp`, `capture-inbox`, `update-capture`, `import-history` |
| `team` | `string` | no |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `id` | `string` | no | accept, decline, remove: the membership; unshare: the share; update-capture: the capture. | max length 80 |
| `name` | `string` | no |  | max length 80 |
| `email` | `string` | no | invite: the teammate. | max length 254 |
| `enabled` | `boolean` | no |  |  |
| `side` | `string` | no | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `phone` | `string` | no | whatsapp: your number in E.164. | max length 16; pattern `^\+[1-9][0-9]{6,14}$` |
| `kind` | `string` | no |  | one of `deal`, `listing` |
| `ref` | `string` | no |  | max length 80 |
| `terms` | `map` | no | share: the terms as market.team.get shows them. |  |
| `follow_changes` | `boolean` | no |  |  |
| `stage` | `string` | no |  | one of `New`, `Qualifying`, `Negotiating`, `Won`, `Lost` |
| `cost_rate` | `number` | no |  | ≥ 0; ≤ 100000 |
| `sell_rate` | `number` | no |  | ≥ 0; ≤ 100000 |
| `revision` | `integer` | no |  | ≥ 0; ≤ 9007199254740991 |
| `rows` | `array<map>` | no | import-history: captured chat rows. | max 25 items |

Returns: a JSON object.

### `market.outcomes.list`

Your introductions with their outcomes, ratings and notes.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/outcomes` |
| MCP tool | `market_outcomes_list` |
| CLI | `nodus market outcomes list --side <side>` |
| TypeScript / JavaScript | `await nodus.market.outcomesList({ ... })` |
| Python | `nodus.market.outcomes_list(side=...)` |
| Rust | `nodus.market().outcomes_list(MarketOutcomesListInput { .. }).await?` |
| Go | `c.Market.OutcomesList(ctx, nodus.MarketOutcomesListInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |

Returns: a JSON object.

### `market.outcomes.record`

Record how an introduction went.

| | |
|---|---|
| Status | live |
| REST | `PUT /v1/market/outcomes/{ref}` |
| MCP tool | `market_outcomes_record` |
| CLI | `nodus market outcomes record --ref <ref> --side <side> --revision <revision> --outcome <outcome>` |
| TypeScript / JavaScript | `await nodus.market.outcomesRecord({ ... })` |
| Python | `nodus.market.outcomes_record(ref=..., side=..., revision=..., outcome=...)` |
| Rust | `nodus.market().outcomes_record(MarketOutcomesRecordInput { .. }).await?` |
| Go | `c.Market.OutcomesRecord(ctx, nodus.MarketOutcomesRecordInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `ref` (path) | `string` | yes |  | max length 160; pattern `\S` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `revision` | `integer` | yes |  | ≥ 0; ≤ 9007199254740991 |
| `outcome` | `string` | yes |  | one of `discussing`, `agreed`, `completed`, `passed` |
| `rating` | `integer` | no |  | ≥ 1; ≤ 5 |
| `note` | `string` | no |  | max length 1000 |
| `shared` | `boolean` | no | Share the rating (needs a rating). |  |

Returns: a JSON object.

### `market.intro_messages.list`

Messages with the other party of an accepted introduction.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/outcomes/{ref}/messages` |
| MCP tool | `market_intro_messages_list` |
| CLI | `nodus market intro_messages list --ref <ref> --side <side>` |
| TypeScript / JavaScript | `await nodus.market.introMessagesList({ ... })` |
| Python | `nodus.market.intro_messages_list(ref=..., side=...)` |
| Rust | `nodus.market().intro_messages_list(MarketIntroMessagesListInput { .. }).await?` |
| Go | `c.Market.IntroMessagesList(ctx, nodus.MarketIntroMessagesListInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `ref` (path) | `string` | yes |  | max length 160; pattern `\S` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `before` | `integer` | no |  | ≥ 1; ≤ 9007199254740991 |

Returns: a JSON object.

### `market.intro_messages.send`

Send a message to the other party of an accepted introduction.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/outcomes/{ref}/messages` |
| MCP tool | `market_intro_messages_send` |
| CLI | `nodus market intro_messages send --ref <ref> --side <side> --message-id <message_id> --body <body>` |
| TypeScript / JavaScript | `await nodus.market.introMessagesSend({ ... })` |
| Python | `nodus.market.intro_messages_send(ref=..., side=..., message_id=..., body=...)` |
| Rust | `nodus.market().intro_messages_send(MarketIntroMessagesSendInput { .. }).await?` |
| Go | `c.Market.IntroMessagesSend(ctx, nodus.MarketIntroMessagesSendInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `ref` (path) | `string` | yes |  | max length 160; pattern `\S` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `message_id` | `string` | yes | A new UUID. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `body` | `string` | yes |  | max length 1500; pattern `\S` |

Returns: a JSON object.

### `market.intros.slack`

Open a shared Slack channel with an accepted introduction (both desks paired to Slack).

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/outcomes/{ref}/slack` |
| MCP tool | `market_intros_slack` |
| CLI | `nodus market intros slack --ref <ref> --side <side>` |
| TypeScript / JavaScript | `await nodus.market.introsSlack({ ... })` |
| Python | `nodus.market.intros_slack(ref=..., side=...)` |
| Rust | `nodus.market().intros_slack(MarketIntrosSlackInput { .. }).await?` |
| Go | `c.Market.IntrosSlack(ctx, nodus.MarketIntrosSlackInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `ref` (path) | `string` | yes |  | max length 160; pattern `\S` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |

Returns: a JSON object.

### `market.infrastructure.get`

The infrastructure market (hardware, colocation, other): board, your listings and introductions.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/infrastructure` |
| MCP tool | `market_infrastructure_get` |
| CLI | `nodus market infrastructure get --side <side> --category <category>` |
| TypeScript / JavaScript | `await nodus.market.infrastructureGet({ ... })` |
| Python | `nodus.market.infrastructure_get(side=..., category=...)` |
| Rust | `nodus.market().infrastructure_get(MarketInfrastructureGetInput { .. }).await?` |
| Go | `c.Market.InfrastructureGet(ctx, nodus.MarketInfrastructureGetInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `category` | `string` | yes |  | one of `hardware`, `colocation`, `other` |

Returns: a JSON object.

### `market.infrastructure.manage`

Draft, publish or withdraw an infrastructure listing; request, accept, decline or cancel an introduction.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/infrastructure/{action}` |
| MCP tool | `market_infrastructure_manage` |
| CLI | `nodus market infrastructure manage --action <action> --side <side> --category <category>` |
| TypeScript / JavaScript | `await nodus.market.infrastructureManage({ ... })` |
| Python | `nodus.market.infrastructure_manage(action=..., side=..., category=...)` |
| Rust | `nodus.market().infrastructure_manage(MarketInfrastructureManageInput { .. }).await?` |
| Go | `c.Market.InfrastructureManage(ctx, nodus.MarketInfrastructureManageInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `action` (path) | `string` | yes |  | one of `draft`, `publish`, `withdraw`, `connect`, `accept`, `decline`, `cancel` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `category` | `string` | yes |  | one of `hardware`, `colocation`, `other` |
| `id` | `string` | no | draft/publish/withdraw: the listing (a new UUID to add one); connect: a new introduction UUID; accept/decline/cancel: the introduction. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `revision` | `integer` | no | draft/publish/withdraw: 0 for a new listing, else its revision. | ≥ 0; ≤ 9007199254740991 |
| `specs` | `map` | no | draft/publish: resource, quantity, months, region, priceCents, basis, details and the category fields. |  |
| `ceiling_cents` | `integer` | no |  | ≥ 1; ≤ 100000000000 |
| `ceiling_basis` | `string` | no |  | max length 40 |
| `ceiling_team` | `string` | no |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `listing_id` | `string` | no | connect: the listing. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

Returns: a JSON object.

### `market.weeks.list`

Weekly node reservations: open windows and your reservations.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/weeks` |
| MCP tool | `market_weeks_list` |
| CLI | `nodus market weeks list --side <side>` |
| TypeScript / JavaScript | `await nodus.market.weeksList({ ... })` |
| Python | `nodus.market.weeks_list(side=...)` |
| Rust | `nodus.market().weeks_list(MarketWeeksListInput { .. }).await?` |
| Go | `c.Market.WeeksList(ctx, nodus.MarketWeeksListInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |

Returns: a JSON object.

### `market.weeks.calendar`

A weekly window's free nodes per week.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/weeks/{window_id}/calendar` |
| MCP tool | `market_weeks_calendar` |
| CLI | `nodus market weeks calendar --window-id <window_id>` |
| TypeScript / JavaScript | `await nodus.market.weeksCalendar({ ... })` |
| Python | `nodus.market.weeks_calendar(window_id=...)` |
| Rust | `nodus.market().weeks_calendar(MarketWeeksCalendarInput { .. }).await?` |
| Go | `c.Market.WeeksCalendar(ctx, nodus.MarketWeeksCalendarInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `window_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

Returns: a JSON object.

### `market.weeks.manage`

Weekly reservations: sellers publish, close, accept or decline; buyers request, withdraw or release.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/weeks/{action}` |
| MCP tool | `market_weeks_manage` |
| CLI | `nodus market weeks manage --action <action> --side <side> --id <id>` |
| TypeScript / JavaScript | `await nodus.market.weeksManage({ ... })` |
| Python | `nodus.market.weeks_manage(action=..., side=..., id=...)` |
| Rust | `nodus.market().weeks_manage(MarketWeeksManageInput { .. }).await?` |
| Go | `c.Market.WeeksManage(ctx, nodus.MarketWeeksManageInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `action` (path) | `string` | yes |  | one of `publish`, `request`, `close`, `accept`, `decline`, `withdraw`, `release` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `id` | `string` | yes | publish/request: a new UUID; otherwise the window or reservation. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `window_id` | `string` | no | request: the window. | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `model` | `string` | no | GPU model as the Market names it, e.g. 'H100 SXM'. | max length 40 |
| `region` | `string` | no | 'US East', 'US Central', 'US West', 'Europe', 'Asia Pacific' (or 'Any region' for buyers). | max length 40 |
| `pool` | `string` | no |  | max length 64 |
| `delivery` | `string` | no |  | max length 400 |
| `gpus_per_node` | `integer` | no |  | ≥ 1; ≤ 128 |
| `nodes` | `integer` | no |  | ≥ 1; ≤ 10000 |
| `cents_per_node_week` | `integer` | no |  | ≥ 1; ≤ 100000000 |
| `first_week` | `string` | no | A Monday, YYYY-MM-DD. | max length 10; pattern `^[0-9]{4}-[0-9]{2}-[0-9]{2}$` |
| `last_week` | `string` | no | A Monday, YYYY-MM-DD. | max length 10; pattern `^[0-9]{4}-[0-9]{2}-[0-9]{2}$` |

Returns: a JSON object.

### `market.channels.get`

This desk's chat channels (Slack, Telegram, WhatsApp, X, email), delivery and schedule (keys work).

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/channels` |
| MCP tool | `market_channels_get` |
| CLI | `nodus market channels get --side <side>` |
| TypeScript / JavaScript | `await nodus.market.channelsGet({ ... })` |
| Python | `nodus.market.channels_get(side=...)` |
| Rust | `nodus.market().channels_get(MarketChannelsGetInput { .. }).await?` |
| Go | `c.Market.ChannelsGet(ctx, nodus.MarketChannelsGetInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |

Returns: a JSON object.

### `market.channels.manage`

Chat channels: get a pairing code, unlink, disconnect, mute, unmute, set the delivery channel or the schedule.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/channels/{action}` |
| MCP tool | `market_channels_manage` |
| CLI | `nodus market channels manage --action <action> --side <side>` |
| TypeScript / JavaScript | `await nodus.market.channelsManage({ ... })` |
| Python | `nodus.market.channels_manage(action=..., side=...)` |
| Rust | `nodus.market().channels_manage(MarketChannelsManageInput { .. }).await?` |
| Go | `c.Market.ChannelsManage(ctx, nodus.MarketChannelsManageInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `action` (path) | `string` | yes |  | one of `code`, `unlink`, `disconnect`, `mute`, `unmute`, `destination`, `schedule` |
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `provider` | `string` | no |  | one of `slack`, `telegram`, `whatsapp`, `x`, `email` |
| `digest` | `boolean` | no |  |  |
| `expiry` | `boolean` | no |  |  |

Returns: a JSON object.

### `market.agent_grants.list`

Agent connections (nds_ tokens for the Market's own MCP server).

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/agent-grants` |
| MCP tool | `market_agent_grants_list` |
| CLI | `nodus market agent_grants list` |
| TypeScript / JavaScript | `await nodus.market.agentGrantsList()` |
| Python | `nodus.market.agent_grants_list()` |
| Rust | `nodus.market().agent_grants_list(MarketAgentGrantsListInput { .. }).await?` |
| Go | `c.Market.AgentGrantsList(ctx, nodus.MarketAgentGrantsListInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

_No input fields._

Returns: a JSON object.

### `market.agent_grants.create`

Create an agent connection token for the Market MCP server; shown once, 30 days.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/agent-grants` |
| MCP tool | `market_agent_grants_create` |
| CLI | `nodus market agent_grants create --label <label> --access <access>` |
| TypeScript / JavaScript | `await nodus.market.agentGrantsCreate({ ... })` |
| Python | `nodus.market.agent_grants_create(label=..., access=...)` |
| Rust | `nodus.market().agent_grants_create(MarketAgentGrantsCreateInput { .. }).await?` |
| Go | `c.Market.AgentGrantsCreate(ctx, nodus.MarketAgentGrantsCreateInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `label` | `string` | yes |  | max length 60; pattern `\S` |
| `access` | `string` | yes |  | one of `read`, `write` |

Returns: a JSON object.

### `market.agent_grants.update`

Change an agent connection's access.

| | |
|---|---|
| Status | live |
| REST | `PUT /v1/market/agent-grants/{grant_id}` |
| MCP tool | `market_agent_grants_update` |
| CLI | `nodus market agent_grants update --grant-id <grant_id> --access <access>` |
| TypeScript / JavaScript | `await nodus.market.agentGrantsUpdate({ ... })` |
| Python | `nodus.market.agent_grants_update(grant_id=..., access=...)` |
| Rust | `nodus.market().agent_grants_update(MarketAgentGrantsUpdateInput { .. }).await?` |
| Go | `c.Market.AgentGrantsUpdate(ctx, nodus.MarketAgentGrantsUpdateInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `grant_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |
| `access` | `string` | yes |  | one of `read`, `write` |

Returns: a JSON object.

### `market.agent_grants.revoke`

Revoke an agent connection.

| | |
|---|---|
| Status | live |
| REST | `DELETE /v1/market/agent-grants/{grant_id}` |
| MCP tool | `market_agent_grants_revoke` |
| CLI | `nodus market agent_grants revoke --grant-id <grant_id>` |
| TypeScript / JavaScript | `await nodus.market.agentGrantsRevoke({ ... })` |
| Python | `nodus.market.agent_grants_revoke(grant_id=...)` |
| Rust | `nodus.market().agent_grants_revoke(MarketAgentGrantsRevokeInput { .. }).await?` |
| Go | `c.Market.AgentGrantsRevoke(ctx, nodus.MarketAgentGrantsRevokeInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `grant_id` (path) | `string` | yes |  | max length 36; pattern `^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$` |

Returns: a JSON object.

### `market.account.get`

Your Market account: devices and linked X account; or one page of a data export.

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/account` |
| MCP tool | `market_account_get` |
| CLI | `nodus market account get` |
| TypeScript / JavaScript | `await nodus.market.accountGet({ ... })` |
| Python | `nodus.market.account_get()` |
| Rust | `nodus.market().account_get(MarketAccountGetInput { .. }).await?` |
| Go | `c.Market.AccountGet(ctx, nodus.MarketAccountGetInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `export` | `string` | no |  | one of `sections`, `profile`, `listings`, `channelListings`, `deals`, `searches`, `memory`, `outcomes`, `messages`, `mailbox`, `devices` |
| `cursor` | `integer` | no |  | ≥ 0; ≤ 9007199254740991 |

Returns: a JSON object.

### `market.account.manage`

Unlink X, sign out every device and agent, or close the Market account (confirm 'CLOSE').

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/account/actions` |
| MCP tool | `market_account_manage` |
| CLI | `nodus market account manage --action <action>` |
| TypeScript / JavaScript | `await nodus.market.accountManage({ ... })` |
| Python | `nodus.market.account_manage(action=...)` |
| Rust | `nodus.market().account_manage(MarketAccountManageInput { .. }).await?` |
| Go | `c.Market.AccountManage(ctx, nodus.MarketAccountManageInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `action` | `string` | yes |  | one of `unlink-x`, `logout-all`, `close` |
| `confirm` | `string` | no | close: exactly 'CLOSE'. | max length 5 |

Returns: a JSON object.

### `market.screening.status`

Counterparty screening list status (US Consolidated Screening List; keys work).

| | |
|---|---|
| Status | live |
| REST | `GET /v1/market/screening` |
| MCP tool | `market_screening_status` |
| CLI | `nodus market screening status` |
| TypeScript / JavaScript | `await nodus.market.screeningStatus()` |
| Python | `nodus.market.screening_status()` |
| Rust | `nodus.market().screening_status(MarketScreeningStatusInput { .. }).await?` |
| Go | `c.Market.ScreeningStatus(ctx, nodus.MarketScreeningStatusInput{ ... })` |
| Scope | `market:read` (read-only) |
| Billed | no |

_No input fields._

Returns: a JSON object.

### `market.screening.check`

Screen a counterparty name against the Consolidated Screening List (keys work).

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/screening` |
| MCP tool | `market_screening_check` |
| CLI | `nodus market screening check --name <name>` |
| TypeScript / JavaScript | `await nodus.market.screeningCheck({ ... })` |
| Python | `nodus.market.screening_check(name=...)` |
| Rust | `nodus.market().screening_check(MarketScreeningCheckInput { .. }).await?` |
| Go | `c.Market.ScreeningCheck(ctx, nodus.MarketScreeningCheckInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `name` | `string` | yes |  | max length 400; pattern `\S` |

Returns: a JSON object.

### `market.chat_briefs.open`

Review or save a brief captured from a chat link (keys work).

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/chat-briefs` |
| MCP tool | `market_chat_briefs_open` |
| CLI | `nodus market chat_briefs open --token <token> --action <action>` |
| TypeScript / JavaScript | `await nodus.market.chatBriefsOpen({ ... })` |
| Python | `nodus.market.chat_briefs_open(token=..., action=...)` |
| Rust | `nodus.market().chat_briefs_open(MarketChatBriefsOpenInput { .. }).await?` |
| Go | `c.Market.ChatBriefsOpen(ctx, nodus.MarketChatBriefsOpenInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `token` | `string` | yes |  | max length 64; pattern `^[a-f0-9]{64}$` |
| `action` | `string` | yes |  | one of `review`, `save` |
| `sync` | `boolean` | no | save: also follow the chat as a source. |  |

Returns: a JSON object.

### `market.broker.ask`

One turn with the Market sourcing agent: it searches listings and sources for your brief (keys work).

| | |
|---|---|
| Status | live |
| REST | `POST /v1/market/broker` |
| MCP tool | `market_broker_ask` |
| CLI | `nodus market broker ask --side <side> --message <message>` |
| TypeScript / JavaScript | `await nodus.market.brokerAsk({ ... })` |
| Python | `nodus.market.broker_ask(side=..., message=...)` |
| Rust | `nodus.market().broker_ask(MarketBrokerAskInput { .. }).await?` |
| Go | `c.Market.BrokerAsk(ctx, nodus.MarketBrokerAskInput{ ... })` |
| Scope | `market:write` |
| Billed | no |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `side` | `string` | yes | The desk: 'buyer' or 'seller'. | one of `buyer`, `seller` |
| `message` | `string` | yes |  | max length 1500; pattern `\S` |
| `history` | `array<array<string>>` | no | Earlier turns as ['user' \| 'agent', text]. | max 8 items |
| `brief` | `map` | no | Terms so far: model, quantity, weeks, region, rate, startDate. |  |
| `explicit_selection` | `boolean` | no |  |  |
| `selected` | `string` | no |  | max length 36 |
| `results` | `array<string>` | no |  | max 8 items |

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

## Helix (verified kernels)

### `helix.verify`

Check a Helix kernel's contracts with Z3 and report each clause (VERIFIED, CHECKED or UNSUPPORTED).

| | |
|---|---|
| Status | live |
| REST | `POST /v1/helix/verify` |
| MCP tool | `helix_verify` |
| CLI | `nodus helix verify --source <source>` |
| TypeScript / JavaScript | `await nodus.helix.verify({ ... })` |
| Python | `nodus.helix.verify(source=...)` |
| Rust | `nodus.helix().verify(HelixVerifyInput { .. }).await?` |
| Go | `c.Helix.Verify(ctx, nodus.HelixVerifyInput{ ... })` |
| Scope | `sandbox:write` |
| Billed | yes |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `source` | `string` | yes | The Helix program (.hx source). | max length 262144; pattern `\S` |
| `entry` | `string` | no | A function to call after the program: appends print(entry(args)). | max length 64; pattern `^[A-Za-z_][A-Za-z0-9_]{0,63}$` |
| `args` | `string` | no | Helix arguments for entry, one line, e.g. '[1.0, 2.0], [3.0, 4.0], 2'. | max length 65536; pattern `^[^\r\n]*$` |

Returns: a JSON object.

### `helix.run`

Verify a Helix kernel, then run it and return its stdout, stderr and exit code; refused before any run if a call may break a contract.

| | |
|---|---|
| Status | live |
| REST | `POST /v1/helix/run` |
| MCP tool | `helix_run` |
| CLI | `nodus helix run --source <source>` |
| TypeScript / JavaScript | `await nodus.helix.run({ ... })` |
| Python | `nodus.helix.run(source=...)` |
| Rust | `nodus.helix().run(HelixRunInput { .. }).await?` |
| Go | `c.Helix.Run(ctx, nodus.HelixRunInput{ ... })` |
| Scope | `sandbox:write` |
| Billed | yes |

| Field | Type | Required | Description | Constraints |
|---|---|---|---|---|
| `source` | `string` | yes | The Helix program (.hx source). | max length 262144; pattern `\S` |
| `entry` | `string` | no | A function to call after the program: appends print(entry(args)). | max length 64; pattern `^[A-Za-z_][A-Za-z0-9_]{0,63}$` |
| `args` | `string` | no | Helix arguments for entry, one line, e.g. '[1.0, 2.0], [3.0, 4.0], 2'. | max length 65536; pattern `^[^\r\n]*$` |
| `engine` | `string` | no | 'eval' (the evaluator, default) or 'vm' (the bytecode VM). | one of `eval`, `vm` |
| `max_steps` | `integer` | no | Step budget for the run (helix default 50000000). | ≥ 1; ≤ 10000000000 |
| `timeout_seconds` | `integer` | no | Stop the run after this long. Default 30. | ≥ 1; ≤ 50 |
| `allow_checked` | `boolean` | no | Run even when Z3 found a counterexample to a call's requires clause; the runtime check stays on. |  |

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
