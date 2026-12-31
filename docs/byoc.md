# BYOCloud (your own cloud accounts)

BYOCloud runs Nodus workloads in **your** Azure or Google Cloud account, at your provider's prices, with Nodus planning and scheduling them. The `byoc` area covers connected accounts, scheduled jobs, models deployed in your cloud, and an OpenAI-compatible chat endpoint for those models. See the [operations reference](operations.md#byocloud-your-own-cloud-accounts) for every field.

Connect a cloud account in the [Console](https://console.nodus-compute.ai) first.

## Who can call what

Most BYOCloud operations manage cloud resources and need a signed-in workspace owner; an API key gets `403 forbidden` for them. `byoc.inference.models` and `byoc.inference.chat` accept API keys (scope `byoc:write` for chat, `byoc:read` for the model list), so applications can use your deployed models.

## Operations

| Operation | What it does |
|---|---|
| `byoc.get` | The workspace's BYOCloud state: connections, destinations, routing estimates, deployments and jobs. |
| `byoc.inventory` | Resources in one connected cloud account (at most 1,000). |
| `byoc.jobs.plan` | Plan a job across connected clouds. The plan is a draft for 10 minutes and launches nothing. |
| `byoc.jobs.queue` | Queue a planned job: `rehearse` checks placement only; `deploy` launches in your cloud at your provider's charges. Approval flags confirm scripts, failover and deletes. |
| `byoc.jobs.list`, `byoc.jobs.history`, `byoc.jobs.cancel` | Scheduled jobs, a job's events, and cancelling a queued or draft job. |
| `byoc.models.list`, `byoc.models.enable`, `byoc.models.disable` | Models deployed in your cloud that workspace requests can use. |
| `byoc.offer.save`, `byoc.offer.clear` | A destination's routing alias and per-run estimate. |
| `byoc.inference.models` | Models you can chat with (OpenAI list format). |
| `byoc.inference.chat` | Chat completion on a model in your cloud (OpenAI-compatible request and response, no streaming). |

## Chat with a model in your cloud

```ts
const models = await nodus.byoc.inferenceModels();
const reply = await nodus.byoc.inferenceChat({
  model: 'my-deployed-model',
  messages: [{ role: 'user', content: 'Say hello in one word.' }],
  max_tokens: 16,
});
```

Compute in your cloud is billed by your provider, not by Nodus.
