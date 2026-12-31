# Contributing

Thanks for helping improve the Nodus SDKs.

## The code here is generated

Everything under `ts/`, `python/`, `rust/`, `go/` and `cli/`, plus `docs/operations.md` and `catalog/catalog.json`, is generated from the Nodus API catalog: one machine-readable description of every operation that also produces the API's request validation, the OpenAPI spec and the Remote MCP tools. That is what keeps every language, the CLI and the API in agreement, and it means a hand edit here would be overwritten by the next sync.

So we don't merge pull requests against generated files. Instead, please **open an issue** with:

- what you expected and what happened, with the SDK, its version and the language version;
- the operation (for example `sandbox.run_command`) and a minimal snippet;
- the `error.code` and HTTP status if a call failed (never paste your API key).

We fix it in the generator or the catalog, regenerate, and every language gets the fix at once. The commit that syncs the fix will reference your issue.

Pull requests are welcome for the hand-written parts: the guides in `docs/` (except `docs/operations.md`), the examples in `examples/`, `rust/examples/`, `go/examples/`, and CI. Keep examples small, always clean up the sandboxes they create, and make sure CI passes.

## Building locally

| SDK | Build or typecheck |
|---|---|
| TypeScript / JavaScript | `cd ts && npm ci && npm run build` |
| Python | `python3 -m py_compile python/nodus_compute/*.py` |
| Rust and CLI | `cargo build --workspace --all-targets` |
| Go | `cd go && go vet ./... && go build ./...` |

## Feature requests

New operations and fields come from the API itself. Open an issue describing the use case; if the API gains it, every SDK gains it in the same release.
