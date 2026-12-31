# GPU workspaces

The `gpu` area rents GPU machines from the Nodus market at live prices and manages them. All of it is in each SDK, the CLI, REST and MCP; see the [operations reference](operations.md) for every field.

| Operation | What it does | Billed |
|---|---|---|
| `gpu.offers.list` | Current offers with live prices. Filter by `model`, `count` (GPUs per machine), `disk`, `location`; `refresh: true` asks suppliers now instead of the cached market; `locations: true` returns one offer per location. | no |
| `gpu.workspace.get` | Your workspace: balance, the SSH key revision (`ssh_revision`) and launch features. | no |
| `gpu.launch` | Rent an instance. | yes |
| `gpu.instances.list` | Your instances and their state. | no |
| `gpu.instance.action` | `start`, `stop` or `terminate` an instance. | yes |
| `gpu.jobs.list` | Your managed GPU jobs and capacity watches. | no |
| `gpu.job.action` | `cancel` or `move` a managed job, or `unwatch` a capacity watch. | yes |

## Launching

`gpu.launch` costs money, so it asks you to confirm what you are buying:

| Field | Meaning |
|---|---|
| `request_id` | A new UUID. Repeating the same `request_id` returns the same launch, so retries never rent twice. |
| `name` | Your name for the instance. |
| `gpu`, `count`, `location` | What and where, as `gpu.offers.list` names them. |
| `kind` | `container` or `vm`. `image` sets the container image (containers only). |
| `included_disk`, `disk` | Disk in GB. |
| `max_total` | The most you will pay per hour, in dollars. The launch fails instead of exceeding it. |
| `hours` | How long to rent (0.01–168). |
| `ssh_revision` | The `ssh_revision` from `gpu.workspace.get`. It confirms which SSH key is installed on the machine. |
| `wait_seconds` | Wait up to this long for capacity (default 0). |
| `allow_other_locations` | Allow another location if the requested one is full. |

```python
import uuid
from nodus_compute import Nodus

nodus = Nodus()
offers = nodus.gpu.offers_list(model="H100", count=1)
ws = nodus.gpu.workspace_get()
inst = nodus.gpu.launch(
    request_id=str(uuid.uuid4()), name="train-1", gpu="H100", kind="container",
    included_disk=50, max_total=3.0, hours=2, ssh_revision=ws["workspace"]["sshRevision"],
)
```

Response bodies use the backend's camelCase field names (for example `workspace.sshRevision` in `gpu.workspace.get`); print one response to see the rest. Set your SSH key in the [Console](https://console.nodus-compute.ai) before launching.

## Billing

GPU time is charged to the same workspace balance as sandboxes. See [Billing](billing.md).
