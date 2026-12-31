# The `nodus` CLI

`nodus` is a single binary built on the Rust SDK. Every operation is a command: `nodus <area> <verb...>`.

## Install

```sh
cargo install --git https://github.com/nodus-compute/sdk nodus-cli
```

or build from a checkout with `cargo build --release -p nodus-cli` (the binary is `target/release/nodus`).

## Use

```sh
export NODUS_API_KEY=<your key>

nodus ops                                         # every operation as JSON (name, method, path, fields)
nodus sandbox create --help                       # one operation's fields
nodus sandbox create --template base --timeout-seconds 600
nodus sandbox run_command --sandbox-id <id> --command 'ls -la /tmp'
nodus sandbox write_file --sandbox-id <id> --path /tmp/a.txt --content 'hello'
nodus sandbox read_file --sandbox-id <id> --path /tmp/a.txt
nodus sandbox kill --sandbox-id <id>
nodus gpu offers list --json '{"model":"H100","count":2}'
nodus billing get
```

- Field `snake_case` becomes flag `--kebab-case` (`timeout_seconds` → `--timeout-seconds`).
- Arrays take repeated flags or a JSON array; objects take JSON; booleans take no value or `true`/`false`.
- `--json '{...}'` passes several fields at once; flags override it.

## Output and exit codes

The result is pretty-printed JSON on stdout, so it pipes into `jq`:

```sh
id=$(nodus sandbox create | jq -r .sandboxID)
nodus sandbox run_command --sandbox-id "$id" --command 'nproc' | jq -r .stdout
nodus sandbox kill --sandbox-id "$id"
```

On failure, stderr gets `{"error":{"code","message","retryable"},"status":N}` and the exit code is 1, or 2 for invalid input (unknown flag, wrong type). Retryable errors are retried twice first, as in the SDKs. See [Errors](errors.md).
