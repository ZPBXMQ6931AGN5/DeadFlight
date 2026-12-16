import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { assemble, decodeWave } from '../tools/assemble.mjs';

const bytes = path => readFileSync(new URL('../' + path, import.meta.url));
const text = path => bytes(path).toString('utf8').replace(/\r\n?/g, '\n');
const base64 = buffer => buffer.toString('base64');

test('malformed wave files fail before packing', () => {
  assert.throws(() => decodeWave(Buffer.alloc(44), 'bad.wav'), /RIFF/);
  const data = bytes('assets/audio/tcas/traffic.wav');
  assert.throws(() => decodeWave(data.subarray(0, 38), 'short.wav'), /truncated/);
});

test('assemble a self-contained player and run story and airframe checks', () => {
  const page = assemble({ bytes, text, base64 });
  assert.equal(page.match(/<script>/g)?.length, 1);
  assert.equal(page.match(/data:image\/(png|jpeg);base64,/g)?.length, 5);
  const game = /<script>([\s\S]*?)<\/script>/.exec(page)[1];
  runInNewContext(["'use strict';", text('test/environment.js'), game, text('test/checks.js')].join('\n'),
    {}, { filename: 'deadflight-smoke.js', timeout: 60000 });
});
