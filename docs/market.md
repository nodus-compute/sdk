# Market

The Nodus Market is a marketplace for whole dedicated GPUs: anonymous listings, resale matching, private deals, agent mandates that negotiate within hard limits, and a public market index. The `market` area exposes it to SDKs, the CLI and agents. See the [operations reference](operations.md#market) for every field.

Your Market identity is your Nodus workspace: the same key works, with scope `market:read` or `market:write`. Many operations take `side` (`buyer` or `seller`), the desk you act as.

## Discover

| Operation | What it does |
|---|---|
| `market.index.read` | The public index per GPU model: best openings, live GPUs and the 30-day deal average. |
| `market.listings.browse` | Anonymous public listings. |
| `market.resale.search` | Match buyer or seller terms (model, quantity, weeks, region, rate, ...) against live listings. |
| `market.message.match` | Find matches for a forwarded deal message, without posting or exchanging contacts. |
| `market.counterparties.discover` | Anonymous standing mandates from other desks, with fit scores. |
| `market.leads.discover` | Public posts that fit your live mandates. |

## Deals and searches

| Operation | What it does |
|---|---|
| `market.searches.save`, `market.shortlists.read` | Save terms as a private search the Market keeps checking, and read its matches. |
| `market.deals.capture`, `market.deals.read`, `market.deal.manage` | Save or update a private deal; publish or close it; accept or decline a proposed introduction. |
| `market.sources.list`, `market.sources.read`, `market.sources.sync` | Snapshots of compute briefs from connected accounts. |

## Agent mandates and negotiation

A mandate tells an agent what it may agree to: model, region, quantity and term ranges, an opening and a limit rate, a maximum number of rounds, a budget and an autonomy level. Negotiations can never go past those limits.

| Operation | What it does |
|---|---|
| `market.mandates.create`, `market.mandates.list`, `market.mandates.revoke` | Draft, list and revoke mandates (revoking withdraws open negotiations). |
| `market.negotiations.open`, `market.negotiations.respond`, `market.negotiations.read`, `market.negotiations.confirm` | Open a negotiation against a counterparty mandate, accept, counter or reject on your turn, and confirm agreed terms. |
| `market.receipts.report` | Seller: report what an introduced buyer paid in one month of a confirmed deal. |

## Exchange

`market.exchange.get` and `market.exchange.entitlement.get` read the continuous GPU exchange (order book, recent fills, your entitlements). `market.exchange.order` (placing bids and asks) is [planned](planned.md) and answers `501 not_implemented` for now.

```python
from nodus_compute import Nodus
nodus = Nodus()
print(nodus.market.index_read(model="H100 SXM"))
matches = nodus.market.resale_search(side="buyer", model="H100 SXM", quantity=8, weeks=4, region="US East", rate=2.5)
```
