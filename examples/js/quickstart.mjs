// node examples/js/quickstart.mjs   (NODUS_API_KEY in the environment)
import { Nodus, NodusError } from '../../ts/dist/esm/index.js'; // in your project: from '@nodus-compute/sdk'

const nodus = new Nodus();
const sbx = await nodus.sandbox.create({ template: 'base', timeout_seconds: 120 });
const id = sbx.sandboxID;
console.log('created', id);
try {
  const r = await nodus.sandbox.runCommand({ sandbox_id: id, command: 'echo hello from $(uname -s) && python3 -c "print(6*7)"' });
  console.log('exit', r.exit_code, r.stdout.trim());
  await nodus.sandbox.writeFile({ sandbox_id: id, path: '/tmp/hello.txt', content: 'hi from js' });
  const f = await nodus.sandbox.readFile({ sandbox_id: id, path: '/tmp/hello.txt' });
  console.log('read', f.content);
} catch (e) {
  if (e instanceof NodusError) console.error('nodus error', e.status, e.code, e.message, e.retryable);
  process.exitCode = 1;
} finally {
  await nodus.sandbox.kill({ sandbox_id: id });
  console.log('killed', id);
}
