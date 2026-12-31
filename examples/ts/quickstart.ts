// Typechecked by CI against ../../ts/src (see tsconfig.json). In your project: import from '@nodus-compute/sdk'.
import { Nodus, NodusError } from '@nodus-compute/sdk';

async function main(): Promise<void> {
  const nodus = new Nodus({ maxRetries: 2, timeoutMs: 60_000 });
  const sbx = await nodus.sandbox.create({ template: 'base', timeout_seconds: 120 });
  const id = String(sbx.sandboxID);
  try {
    const r = await nodus.sandbox.runCommand({ sandbox_id: id, command: 'uname -a', timeout_seconds: 30 });
    console.log(r.exit_code, r.stdout);
    await nodus.sandbox.writeFile({ sandbox_id: id, path: '/tmp/hello.txt', content: 'hi from ts' });
    const f = await nodus.sandbox.readFile({ sandbox_id: id, path: '/tmp/hello.txt' });
    console.log(f.content);
    const offers = await nodus.gpu.offersList({ model: 'H100', count: 1 });
    console.log(Object.keys(offers));
  } catch (e) {
    if (e instanceof NodusError) console.error(e.status, e.code, e.message, e.retryable);
    throw e;
  } finally {
    await nodus.sandbox.kill({ sandbox_id: id });
  }
}

main();
