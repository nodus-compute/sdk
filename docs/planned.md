# Planned areas

These operations are already in the catalog, so they appear in every SDK, the CLI, the OpenAPI spec and the MCP tool list. Until their backends ship they answer `501` with `code: "not_implemented"`, and nothing is charged. Writing against them now means your code works the day they go live, with no SDK change beyond an update.

| Operation | REST | What it will do |
|---|---|---|
| `inference.chat` | `POST /v1/inference/chat` | Chat completion on a Nodus-hosted model (`model`, `messages` of `{role, content}`). |
| `training.create` | `POST /v1/training/jobs` | Start a training job (`model`, `dataset`, optional `gpu`, `hours`). |
| `rl.create` | `POST /v1/rl/jobs` | Start a reinforcement-learning run (`model`, `environment`, optional `gpu`, `hours`). |
| `market.exchange.order` | `POST /v1/market/exchange/orders` | Place a bid or ask on the continuous GPU exchange. |

```python
from nodus_compute import Nodus, NodusError
try:
    Nodus().training.create(model="my-model", dataset="s3://bucket/data.jsonl")
except NodusError as e:
    assert e.code == "not_implemented"
```

Inputs may grow before launch; new fields will be optional. Watch this repository's releases for each area going live.
