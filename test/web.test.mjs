import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { buildSite } from '../tools/web.mjs';

const bytes = path => readFileSync(new URL('../' + path, import.meta.url));
const text = path => bytes(path).toString('utf8').replace(/\r\n?/g, '\n');
const hash = data => createHash('sha256').update(data).digest('hex').slice(0, 16);
const root = 'https://example.org/DeadFlight/';
const site = buildSite({ bytes, text, hash }, root);
const page = site.get('index.html');
const game = site.get(/<script src="([^"]+)" defer\b/.exec(page)[1]);
const run = (checks, context = {}) => runInNewContext(
  ["'use strict';", text('test/environment.js'), game, checks].join('\n'),
  { URL, ...context }, { filename: 'flight-web.js', timeout: 60000 });

test('online page resolves every asset inside a project subdirectory', () => {
  assert.match(page, /rel="canonical" href="https:\/\/example.org\/DeadFlight\/"/);
  assert.doesNotMatch(page + game, /data:image|base64,|\{\{asset:|soundbank=\{"traffic":"|src="\/|href="\//);
  assert.ok(Buffer.byteLength(page + game) < 1_500_000);
  const paths = Array.from(site.keys());
  assert.equal(paths.filter(x => x.endsWith('.wav')).length, 53);
  assert.equal(paths.filter(x => /\.(jpg|png)$/.test(x)).length, 5);
  for (const path of paths) {
    if (path === 'index.html') continue;
    assert.ok((page + game).includes(path), path);
    assert.ok(new URL(path, root).href.startsWith(root), path);
  }
  run(text('test/checks.js'));
});

test('sharing drops search parameters and fragments, with a manual copy fallback', async () => {
  const links = [];
  const api = run('({ document, home, pref, shareFlight, overlay, closeBox })', {
    location: { href: root + 'index.html?from=sender#private' },
    navigator: { clipboard: { writeText: async url => links.push(url) } }
  });
  assert.equal(api.document.shareButton.title, '分享游戏链接');
  api.document.shareButton.onclick();
  const field = api.document.getElementById('flightLink');
  assert.equal(field.value, root);
  await api.document.getElementById('copyFlight').onclick();
  assert.deepEqual(links, [root]);
  api.closeBox();
  api.pref.en = true;
  api.home();
  assert.equal(api.document.shareButton.title, 'Share game link');
  const fallback = run('({ document, shareFlight })', {
    location: { href: root }, navigator: {}
  });
  fallback.shareFlight();
  let selected = false;
  fallback.document.getElementById('flightLink').select = () => { selected = true; };
  await fallback.document.getElementById('copyFlight').onclick();
  assert.ok(selected);
});

test('online clips load lazily, deduplicate and respect stop and replay', async () => {
  const requests = [], starts = [];
  const api = run('ac = mockAudio; ({ webClip, playList, stopVoice, pendingClips })', {
    AbortController,
    fetch: async url => {
      requests.push(url);
      return { ok: true, arrayBuffer: async () => site.get(url) };
    },
    mockAudio: {
      currentTime: 1,
      createGain: () => ({ gain: {}, connect() {} }),
      createBufferSource: () => ({ connect() {}, start(t) { starts.push(t); }, stop() {} }),
      decodeAudioData: async data => {
        assert.equal(data.toString('ascii', 0, 4), 'RIFF');
        return {};
      }
    }
  });
  assert.equal(requests.length, 0);
  api.playList(['traffic'], false, true);
  api.stopVoice();
  await api.webClip('traffic');
  assert.equal(requests.length, 1);
  assert.equal(starts.length, 0);
  api.playList(['traffic'], false, true);
  assert.deepEqual(starts, [1]);
  assert.equal(requests.length, 1);
  assert.equal(api.pendingClips.size, 0);
});

test('a slow first recording cannot be overtaken by a cached second recording', async () => {
  const starts = [];
  let release;
  const first = new Promise(resolve => { release = resolve; });
  const api = run('ac = mockAudio; dbAudio.pull = { id: "pull" }; ({ webPlay, speaking, webClip, clipTime })', {
    AbortController,
    fetch: async () => ({ ok: true, arrayBuffer: () => first }),
    mockAudio: {
      currentTime: 2,
      createBufferSource: () => ({
        connect() {},
        start(t) { starts.push([this.buffer.id, t]); }
      }),
      decodeAudioData: async () => ({ id: 'terrain' })
    }
  });
  const queue = { group: api.speaking, tail: null, next: 1 };
  api.webPlay({}, 'terrain', 1, queue, false, true);
  api.webPlay({}, 'pull', 1.2, queue, false, true);
  assert.equal(starts.length, 0);
  release();
  await queue.tail;
  assert.deepEqual(starts.map(([name]) => name), ['terrain', 'pull']);
  assert.ok(starts[1][1] >= starts[0][1] + api.clipTime('terrain'));
});
