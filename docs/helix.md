# Helix

[Helix](https://github.com/nodus-compute/nodus-helix) is a small Python-shaped language for numeric kernels. Functions carry `@requires` and `@ensures` contracts, and Helix checks them with the Z3 SMT solver before anything runs. Nodus runs Helix as a supported language: every SDK, the CLI, REST and MCP can verify a kernel and run it on Nodus with one call.

You don't need Helix, Z3 or Rust installed. You send the source, and Nodus runs the checks and the kernel in a fresh sandbox, then ends that sandbox.

| Operation | What it does |
|---|---|
| `helix.verify` | Checks every contract with Z3 and reports each clause as `VERIFIED`, `CHECKED` or `UNSUPPORTED`, plus the call sites whose `requires` clause Z3 refuted with a counterexample. Nothing is run. |
| `helix.run` | Verifies the kernel the same way, then runs it and returns `stdout`, `stderr`, `exit_code`, the verification report and timings. If Z3 found a counterexample to a call's `requires` clause, the run is refused with `422 contract_refused` before anything runs. |

Both need the `sandbox:write` scope, because they run on a sandbox and sandbox time is billed by the second as usual (a typical call takes a few seconds). See the [operations reference](operations.md) for every field.

## Example kernel

`dot.hx`, from the Helix repository's `examples/`:

```python
@requires(len(a) == n and len(b) == n and n >= 0)
@ensures(result == sum(i, 0, n, a[i] * b[i]))
def dot(a, b, n):
    acc = 0.0
    i = 0
    while i < n:
        acc = acc + a[i] * b[i]
        i = i + 1
    return acc

print(dot([1.0, 2.0, 3.0, 4.0], [5.0, 6.0, 7.0, 8.0], 4))
```

`helix run dot.hx` prints `70.0` on your machine, and `helix.run` returns `"stdout": "70.0\n"`.

## Every access point

### CLI

The CLI reads the file for you:

```sh
nodus helix verify dot.hx
nodus helix run dot.hx
nodus helix run dot.hx --engine vm --timeout-seconds 20
```

### TypeScript / JavaScript

```ts
import { readFileSync } from 'node:fs';
import { Nodus } from '@nodus-compute/sdk';

const nodus = new Nodus();
const r = await nodus.helix.run({ source: readFileSync('dot.hx', 'utf8') });
console.log(r.stdout); // 70.0
```

### Python

```python
from nodus_compute import Nodus

nodus = Nodus()
r = nodus.helix.run(source=open("dot.hx").read())
print(r["stdout"])  # 70.0
```

### Rust

```rust
use nodus_compute::{Client, HelixRunInput};

let nodus = Client::from_env()?;
let r = nodus.helix().run(HelixRunInput { source: std::fs::read_to_string("dot.hx")?, ..Default::default() }).await?;
println!("{}", r["stdout"].as_str().unwrap_or(""));
```

### Go

```go
src, _ := os.ReadFile("dot.hx")
r, err := c.Helix.Run(ctx, nodus.HelixRunInput{Source: string(src)})
if err != nil { log.Fatal(err) }
fmt.Print((*r)["stdout"])
```

### REST

```sh
curl -s https://api.nodus-compute.ai/v1/helix/run \
  -H "Authorization: Bearer $NODUS_API_KEY" -H 'content-type: application/json' \
  --data "$(jq -Rs '{source: .}' dot.hx)"
```

### MCP

The [Remote MCP server](https://github.com/nodus-compute/mcp) has the tools `helix_verify` and `helix_run`, with the same inputs. An agent can write a kernel, check its contracts and run it without creating or cleaning up a sandbox itself.

## Inputs

| Field | Operations | Meaning |
|---|---|---|
| `source` | both | The program (`.hx` source), up to 262,144 characters. Required. |
| `entry`, `args` | both | Optional. Appends a driver line `print(entry(args))`, so you can call a function without editing the source. `args` is one line of Helix, for example `[1.0, 2.0], [3.0, 4.0], 2`. The call is verified like any other call site. |
| `engine` | `helix.run` | `eval` (the evaluator, default) or `vm` (the bytecode VM). |
| `max_steps` | `helix.run` | Step budget (Helix's default is 50,000,000). |
| `timeout_seconds` | `helix.run` | Stop the run after this long: 1–50, default 30. A run cut off by this limit returns `timed_out: true` and `exit_code: null`. |
| `allow_checked` | `helix.run` | Run even if Z3 found a counterexample to a call's `requires` clause. The runtime check stays on, so a call that really breaks the contract fails at run time. |

## Results

`helix.run` returns:

```json
{
  "exit_code": 0,
  "stdout": "70.0\n",
  "stderr": "== dot ==\n  requires #1 ... VERIFIED ...",
  "timed_out": false,
  "engine": "eval",
  "verify": {
    "summary": { "verified": 2, "checked": 0, "unsupported": 0 },
    "refuted_calls": [],
    "runnable": true,
    "report": { "functions": [...], "call_sites": [...], "summary": {...} },
    "text": "the human-readable `helix verify` report"
  },
  "sandbox": { "id": "...", "template": "helix", "killed": true },
  "timings": { "create_ms": 900, "upload_ms": 500, "verify_ms": 700, "run_ms": 600, "kill_ms": 300, "total_ms": 3000 }
}
```

`stdout` is only the kernel's own output, so you can compare it with a local `helix run`. Helix's compile log is in `stderr`. A kernel that fails at run time (for example a contract violation caught by the runtime check) still returns `200` with a non-zero `exit_code`. That's the kernel's result, not an API error.

`helix.verify` returns `{ verify, sandbox, timings }` with the same `verify` object. `runnable: false` means `helix.run` would refuse this program.

## When a contract may be broken

Change the driver call so `b` has three elements but `n` is 4:

```python
print(dot([1.0, 2.0, 3.0, 4.0], [5.0, 6.0, 7.0], 4))
```

```sh
$ nodus helix run dot_bad.hx
{"error":{"code":"contract_refused","message":"Not run: line 19: the call to 'dot' may violate requires #1: counterexample (a solver hint, not a run): a.len = 4, n = 4, b.len = 3. Fix the call or the contract, or pass allow_checked to run it with the runtime check kept.","retryable":false},"status":422}
```

Nothing runs. The verification itself happened on a sandbox, and that sandbox has already ended. The counterexample is a solver hint, so it can refuse a correct program in rare cases. `allow_checked: true` (`--allow-checked`) runs it anyway, with the runtime contract check on.

## Errors

| Status | Code | Meaning |
|---|---|---|
| 400 | `helix_syntax_error` | The source doesn't parse. The message is Helix's own error. |
| 400 | `helix_check_failed` | `helix check` failed for another reason. |
| 422 | `contract_refused` | `helix.run` only: a call may break a `requires` clause (see above). |
| 503 | `helix_unavailable` | The Helix template isn't available right now. |
| 504 | `helix_verify_timeout` | Verification took longer than 60 seconds. |

Sandbox errors (`payment_required`, `rate_limited`, `no_capacity`, ...) pass through unchanged. See [errors](errors.md).

## How it runs

Each call creates a sandbox from the `helix` template (the base image plus Z3 and the `helix` binary) and writes the source to it. It runs `helix check --json` and `helix verify`, then `helix run` for `helix.run`, and ends the sandbox on every path: success, refusal, error or timeout. The sandbox is also created with a short lifetime, so it ends by itself even if the call is interrupted. You can boot the same template yourself with `sandbox.create` and `template: "helix"`.

The template tracks Helix releases. The current one is built from nodus-helix commit `4de595e`.
