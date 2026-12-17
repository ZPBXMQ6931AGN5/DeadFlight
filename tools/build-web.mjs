import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Script } from 'node:vm';
import { buildSite } from './web.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = resolve(root, 'dist/web');
const bytes = file => readFileSync(new URL('../' + file, import.meta.url));
const text = file => bytes(file).toString('utf8').replace(/\r\n?/g, '\n');
const hash = data => createHash('sha256').update(data).digest('hex').slice(0, 16);
const files = buildSite({ bytes, text, hash }, process.env.PAGES_URL);
for (const [name, data] of files) {
  const path = resolve(output, name);
  if (!path.startsWith(output + sep)) throw new Error('Invalid output: ' + name);
  if (name.endsWith('.js')) new Script(data, { filename: name });
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, data);
}
console.log('Built ' + files.size + ' files in dist/web');
