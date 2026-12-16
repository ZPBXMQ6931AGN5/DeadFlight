import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve, sep } from 'node:path';
import { Script } from 'node:vm';
import { assemble } from './assemble.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const pathFor = file => {
  const path = resolve(root, file);
  if (!path.startsWith(resolve(root) + sep)) throw new Error('Path outside repository: ' + file);
  return path;
};
const bytes = file => readFileSync(pathFor(file));
const text = file => bytes(file).toString('utf8').replace(/\r\n?/g, '\n');
const base64 = data => data.toString('base64');

const { version } = JSON.parse(text('package.json'));
const name = 'DeadFlight-v' + version + '.html';
const html = assemble({ bytes, text, base64 });
const source = /<script>([\s\S]*?)<\/script>/.exec(html)?.[1];
if (!source) throw new Error('Missing game script');
new Script(source, { filename: name });
const digest = createHash('sha256').update(html, 'utf8').digest('hex');
if (process.argv.includes('--verify')) {
  const [expected, artifact] = text('checksums/' + name + '.sha256').trim().split(/\s+/);
  if (digest !== expected || artifact !== name) throw new Error('Release mismatch: ' + digest);
}
mkdirSync(pathFor('dist'), { recursive: true });
writeFileSync(pathFor('dist/' + name), html, 'utf8');
console.log(name + '  ' + Buffer.byteLength(html) + ' bytes\nSHA-256  ' + digest);
