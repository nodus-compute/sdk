# Billing

One balance pays for every Nodus product in a workspace: sandboxes, GPU instances and, when they ship, inference, training and RL.

`billing.get` (scope `billing:read`) returns the balance, holds and recent charges:

| Field | Meaning |
|---|---|
| `currency` | `USD` |
| `scale` | Amounts are integers in units of 1/`scale` of a dollar (for example `scale: 1000000` means micro-dollars). |
| `balance.available`, `balance.reserved`, `balance.settled` | Spendable, held for running work, and settled amounts. |
| `services` | Per-product totals. |
| `entries` | Recent charges: `service`, `resource`, `created`, `state`, `amount`, `quantity`, `unit`. |

```ts
const b = await nodus.billing.get();
console.log(b.currency, Number((b.balance as any).available) / Number(b.scale));
```

## How charging works

- **Pay after use.** A new account can run up to $5 of sandboxes without a card. Add a card on [Billing](https://console.nodus-compute.ai/billing) to go past that; it is charged for what you used.
- **Holds.** Starting billed work holds its expected cost (for a sandbox, the time it asks for) and extending it holds the extra first. You pay only for what actually ran; the rest of the hold is released.
- **Limits.** When an account has reached what it can owe, billed operations return `402 payment_required` with a message that links to Billing. Running work is not cut short by a refused extension; it keeps its current end.

Pricing for each product is on its page: [sandboxes](sandboxes.md#pricing), [GPU workspaces](gpu.md) (live offer prices from `gpu.offers.list`).
