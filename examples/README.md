# Examples

Each quickstart creates a sandbox, runs a command, writes and reads a file, and always kills the sandbox. Set `NODUS_API_KEY` first. Running one starts a real sandbox, which costs a few seconds of sandbox time.

| Language | File | Run |
|---|---|---|
| JavaScript | [js/quickstart.mjs](js/quickstart.mjs) | `cd ts && npm install && npm run build && cd .. && node examples/js/quickstart.mjs` |
| TypeScript | [ts/quickstart.ts](ts/quickstart.ts) | typecheck: `npx -p typescript tsc -p examples/ts`; run it with any TS runner |
| Python | [python/quickstart.py](python/quickstart.py) | `pip install ./python && python3 examples/python/quickstart.py` |
| Rust | [../rust/examples/quickstart.rs](../rust/examples/quickstart.rs) | `cargo run -p nodus-compute --example quickstart` |
| Go | [../go/examples/quickstart/main.go](../go/examples/quickstart/main.go) | `cd go && go run ./examples/quickstart` |
| CLI | [cli/quickstart.sh](cli/quickstart.sh) | `sh examples/cli/quickstart.sh` (needs `nodus` and `jq`) |
