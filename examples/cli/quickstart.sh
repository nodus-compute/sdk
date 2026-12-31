#!/bin/sh
# sh examples/cli/quickstart.sh   (needs `nodus` on PATH, jq, and NODUS_API_KEY)
set -eu
id=$(nodus sandbox create --template base --timeout-seconds 120 | jq -r .sandboxID)
echo "created $id"
trap 'nodus sandbox kill --sandbox-id "$id" >/dev/null && echo "killed $id"' EXIT
nodus sandbox run_command --sandbox-id "$id" --command 'echo hello from $(uname -s)' | jq -r .stdout
nodus sandbox write_file --sandbox-id "$id" --path /tmp/hello.txt --content 'hi from the cli' >/dev/null
nodus sandbox read_file --sandbox-id "$id" --path /tmp/hello.txt | jq -r .content
