# Nodus Compute SDKs

Official SDKs and CLI for [Nodus Compute](https://nodus-compute.ai): sandboxes (isolated Linux microVMs for agents and code execution), GPU workspaces, BYOCloud, the GPU Market, billing and API keys, from one API. [Helix](https://github.com/nodus-compute/nodus-helix) kernels, with their contracts checked by Z3, run on Nodus from every SDK and the CLI.

| Language | Package | Directory |
|---|---|---|
| TypeScript / JavaScript | `@nodus-compute/sdk` (ESM, CommonJS and `.d.ts`) | [`ts/`](ts) |
| Python | `nodus-compute` (standard library only, Python 3.8+) | [`python/`](python) |
| Rust | `nodus-compute` (async `Client` and `BlockingClient`) | [`rust/`](rust) |
| Go | `github.com/nodus-compute/sdk/go/v2` (`net/http` only) | [`go/`](go) |
| CLI | `nodus` (Rust binary) | [`cli/`](cli) |
| Helix | `.hx` kernels, verified and run on Nodus through any of the above (`helix.verify`, `helix.run`) | [`docs/helix.md`](docs/helix.md) |

Every SDK, the CLI, the [OpenAPI spec](https://api.nodus-compute.ai/v1/openapi.json) and the [Remote MCP server](https://github.com/nodus-compute/mcp) are generated from one catalog of operations, so an operation has the same name, inputs and errors everywhere. See [catalog/VERSION](catalog/VERSION) for the catalog version this checkout was generated from.

```sh
pip install nodus-compute            # Python
npm install @nodus-compute/sdk       # TypeScript / JavaScript
cargo add nodus-compute              # Rust
go get github.com/nodus-compute/sdk/go/v2
cargo install nodus-cli              # the `nodus` CLI
```

> Version 2 replaces the older `nodus-compute` 1.x Python SDK. Pin `nodus-compute<2` if you still need it.

## Get an API key

1. [Sign in](https://account.nodus-compute.ai/sign-in?next=https%3A%2F%2Fconsole.nodus-compute.ai%2Fkeys) with Google, GitHub or email. No invitation or card is needed to start.
2. On [API Keys](https://console.nodus-compute.ai/keys), create a key. The secret is shown once.
3. Export it:

```sh
export NODUS_API_KEY=<your Nodus API key>
# optional; this is the default
export NODUS_API_URL=https://api.nodus-compute.ai
```

## Quickstart

Each example creates a sandbox, runs a command, writes and reads a file, and kills the sandbox. Complete versions are in [`examples/`](examples) and are built by CI.

### TypeScript / JavaScript

```sh
npm install @nodus-compute/sdk
```

```ts
import { Nodus, NodusError } from '@nodus-compute/sdk';

const nodus = new Nodus(); // reads NODUS_API_KEY and NODUS_API_URL
const sbx = await nodus.sandbox.create({ template: 'base', timeout_seconds: 300 });
const id = sbx.sandboxID as string;
try {
  const r = await nodus.sandbox.runCommand({ sandbox_id: id, command: 'python3 -c "print(6*7)"' });
  console.log(r.exit_code, r.stdout);
  await nodus.sandbox.writeFile({ sandbox_id: id, path: '/tmp/hello.txt', content: 'hi' });
  console.log((await nodus.sandbox.readFile({ sandbox_id: id, path: '/tmp/hello.txt' })).content);
} catch (e) {
  if (e instanceof NodusError) console.error(e.status, e.code, e.message, e.retryable);
  throw e;
} finally {
  await nodus.sandbox.kill({ sandbox_id: id });
}
```

Plain JavaScript works the same with no build step: `import { Nodus } from '@nodus-compute/sdk'` (ESM) or `const { Nodus } = require('@nodus-compute/sdk')` (CommonJS). Node 18 or newer.

### Python

```sh
pip install nodus-compute
```

```python
from nodus_compute import Nodus, NodusError

nodus = Nodus()  # reads NODUS_API_KEY and NODUS_API_URL
sbx = nodus.sandbox.create(template="base", timeout_seconds=300)
sid = sbx["sandboxID"]
try:
    r = nodus.sandbox.run_command(sandbox_id=sid, command="python3 -c 'print(6*7)'")
    print(r["exit_code"], r["stdout"])
    nodus.sandbox.write_file(sandbox_id=sid, path="/tmp/hello.txt", content="hi")
    print(nodus.sandbox.read_file(sandbox_id=sid, path="/tmp/hello.txt")["content"])
except NodusError as e:
    print(e.status, e.code, e.message, e.retryable)
    raise
finally:
    nodus.sandbox.kill(sandbox_id=sid)
```

### Rust

```sh
cargo add nodus-compute
```

```rust
use nodus_compute::*;

fn main() -> Result<()> {
    let nodus = BlockingClient::from_env()?; // NODUS_API_KEY, NODUS_API_URL
    let sbx = nodus.sandbox().create(SandboxCreateInput { template: Some("base".into()), timeout_seconds: Some(300) })?;
    let id = sbx["sandboxID"].as_str().unwrap_or_default().to_string();
    let r = nodus.sandbox().run_command(SandboxRunCommandInput {
        sandbox_id: id.clone(), command: "uname -a".into(), ..Default::default()
    });
    nodus.sandbox().kill(SandboxKillInput { sandbox_id: id })?;
    println!("{:?}", r?.stdout);
    Ok(())
}
```

The async `Client` has the same methods (`Client::from_env()?.sandbox().create(..).await?`).

### Go

```sh
go get github.com/nodus-compute/sdk/go/v2
```

```go
import nodus "github.com/nodus-compute/sdk/go/v2"

c := nodus.NewClient() // NODUS_API_KEY, NODUS_API_URL
sbx, err := c.Sandbox.Create(ctx, nodus.SandboxCreateInput{Template: nodus.Ptr("base"), TimeoutSeconds: nodus.Ptr(int64(300))})
if err != nil { return err }
id, _ := (*sbx)["sandboxID"].(string)
defer c.Sandbox.Kill(ctx, nodus.SandboxKillInput{SandboxID: id})
r, err := c.Sandbox.RunCommand(ctx, nodus.SandboxRunCommandInput{SandboxID: id, Command: "uname -a"})
var ne *nodus.Error
if errors.As(err, &ne) { fmt.Println(ne.Status, ne.Code, ne.Message, ne.Retryable) }
```

### CLI

```sh
cargo install nodus-cli   # installs `nodus`
nodus sandbox create --template base --timeout-seconds 300
nodus sandbox run_command --sandbox-id <id> --command 'ls -la /tmp'
nodus sandbox kill --sandbox-id <id>
nodus ops                      # every operation as JSON
nodus sandbox create --help    # the fields of one operation
```

Output is JSON on stdout. Errors are the API's error JSON on stderr, with exit code 1 (2 for usage errors). See [docs/cli.md](docs/cli.md).

### Helix

Send a [Helix](https://github.com/nodus-compute/nodus-helix) kernel and get its verification report and output back. Nodus checks the contracts with Z3, runs the kernel in a fresh sandbox and ends the sandbox. A call that may break a contract is refused before anything runs.

```sh
nodus helix run dot.hx            # the CLI reads the file: "stdout": "70.0\n"
```

```python
r = nodus.helix.run(source=open("dot.hx").read())
print(r["stdout"], r["verify"]["summary"])
```

See [docs/helix.md](docs/helix.md) for every SDK, MCP, inputs, results and the contract refusal.

### REST

Every operation is also a plain HTTPS call:

```sh
curl -s https://api.nodus-compute.ai/v1/sandboxes -H "Authorization: Bearer $NODUS_API_KEY" \
  -H 'content-type: application/json' -d '{"template":"base","timeout_seconds":300}'
```

## Documentation

| Topic | |
|---|---|
| [Authentication](docs/authentication.md) | API keys, `NODUS_API_KEY`, `NODUS_API_URL`, scopes and read-only keys |
| [Errors and retries](docs/errors.md) | The one error shape `{ "error": { "code", "message", "retryable" } }`, codes, and the retry policy |
| [Operations reference](docs/operations.md) | Every operation: REST path, MCP tool, CLI command, SDK method and input fields (generated) |
| [Sandboxes](docs/sandboxes.md) | Lifecycle, commands, files, previews, snapshots, limits and pricing |
| [GPU workspaces](docs/gpu.md) | Offers, launching, instances and managed jobs |
| [BYOCloud](docs/byoc.md) | Jobs, models and chat in your own Azure or Google Cloud account |
| [Market](docs/market.md) | GPU listings, resale matching, deals, agent mandates and negotiation |
| [Billing](docs/billing.md) | Balance, holds and charges |
| [API keys](docs/keys.md) | Listing, creating with scopes, and revoking keys |
| [Helix](docs/helix.md) | Verify and run Helix kernels (Z3-checked contracts) on Nodus from every SDK, the CLI, REST and MCP |
| [Planned areas](docs/planned.md) | Inference, training, RL and exchange orders: in the API today, answering `501` until they ship |
| [CLI](docs/cli.md) | The `nodus` command |
| [OpenAPI](https://api.nodus-compute.ai/v1/openapi.json) | The live OpenAPI 3.1 spec |
| [Catalog snapshot](catalog/catalog.json) | The operations as JSON: inputs, outputs, scopes |
| [Remote MCP](https://github.com/nodus-compute/mcp) | The same operations as MCP tools for agents |

Using the E2B SDK? Nodus sandboxes also speak the E2B API: set `E2B_API_KEY` to your Nodus key, `E2B_API_URL=https://api.nodus-compute.ai` and `E2B_DOMAIN=nodus-compute.ai`. See the [Nodus docs](https://nodus-compute.ai/docs/).

## Repository layout

```
ts/  python/  rust/  go/  cli/    generated SDKs and CLI (do not edit by hand)
docs/                             guides; docs/operations.md is generated
catalog/catalog.json              the operations these SDKs were generated from
examples/                         one runnable quickstart per language
```

## Status

Version `2.0.0`. The API is stable for the operations marked `live` in the [operations reference](docs/operations.md); `planned` operations are listed so clients can be written against them, and answer `501 not_implemented` for now. Service status: [status.nodus-compute.ai](https://status.nodus-compute.ai).

## Contributing, security and license

The code here is generated, so changes land through the generator, not pull requests. Please open an [issue](https://github.com/nodus-compute/sdk/issues): see [CONTRIBUTING.md](CONTRIBUTING.md). Report vulnerabilities privately as described in [SECURITY.md](SECURITY.md). MIT licensed: see [LICENSE](LICENSE).
