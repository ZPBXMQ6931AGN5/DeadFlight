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
  assert.equal(paths.filter(x => x.endsWith('.mp3')).length, 14);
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

test('a cold AP warning waits for the WAV and never starts during pause or after cancellation', async () => {
  const starts = [], responses = [];
  const decoded = {};
  const api = run(`
    g=fresh();g.ops.flying=true;ac=mockAudio;
    ({ disconnect17,stepAP17,acknowledge17,g,webClip,
       pause:v=>popup=v?'pause':'',get:()=>apAudio17 })
  `, {
    AbortController,
    fetch: url => new Promise(resolve => {
      assert.match(url, /APDisconnect\.[a-f0-9]+\.wav$/);
      responses.push(() => resolve({ok:true,arrayBuffer:async()=>site.get(url)}));
    }),
    mockAudio: {
      currentTime: 1,
      createGain: () => ({gain:{setTargetAtTime(){}},connect(){},disconnect(){}}),
      createBufferSource: () => ({connect(){},disconnect(){},start(...args){starts.push(args)},stop(){}}),
      decodeAudioData: async data => {
        assert.equal(data.toString('ascii',0,4),'RIFF');
        return decoded;
      }
    }
  });
  api.disconnect17(false);
  api.stepAP17(4);
  assert.equal(api.g.ops.apAlert17.age,0);
  api.g.ops.flying=false; api.stepAP17(.1);
  assert.equal(api.g.ops.apAlert17,null);
  api.g.ops.flying=true; api.disconnect17(true);
  assert.equal(responses.length,1);
  api.pause(true); responses[0]();
  await api.webClip('APDisconnect');
  api.stepAP17(.5);
  assert.equal(starts.length,0);
  api.pause(false);api.stepAP17(.08);
  assert.equal(starts.length,1);
  assert.equal(api.get().src.buffer,decoded);
  assert.equal(api.get().src.loop,true);
  api.acknowledge17();
  assert.equal(api.get().src.loop,false);
  api.stepAP17(3);
  assert.equal(api.get(),null);
  assert.equal(starts.length,1);
});

test('online engine beds, music and effects use actual MP3 URLs and allow retry', async () => {
  const paths=[];
  const api = run('ac=mockAudio; ({readTrack13,files13})', {
    AbortController,
    fetch: async url => {
      paths.push(url);
      return {ok:paths.length!==1,arrayBuffer:async()=>site.get(url)};
    },
    mockAudio:{ decodeAudioData:async data=>data.length }
  });
  assert.equal(paths.length,0);
  assert.equal(await api.readTrack13('wind'),null);
  for(const [id,url] of Object.entries(api.files13)){
    assert.match(url,/^assets\/night\/[a-z0-9]+\.[a-f0-9]+\.mp3$/);
    assert.equal(await api.readTrack13(id),site.get(url).length);
    assert.equal(await api.readTrack13(id),site.get(url).length);
  }
  assert.equal(paths.length,15);
});

test('first edition settings, archive, port, rewind and export migrate without overwriting either slot', () => {
  const fixture=run(`
    g=fresh();g.roll=27;initLedger();
    g.spatialRev=12;delete g.ops;g.log.push(snapshot('log'));
    g.node='port714';g.up=true;g.open=true;g.x=1.65;g.z=20.18;JSON.stringify(g)
  `);
  const saved=new Map([['deadfreight.spatial.1.save',fixture],['deadfreight.spatial.1.pref','{"en":true}'],
    ['deadfreight.spatial.1.archive','[3,7]']]);
  const restore=()=>runInNewContext([
    text('test/environment.js'),'localStorage.getItem=k=>saved.get(k)??null;',
    game,'({slot,archive,pref,windowZ,parseFlight17})'
  ].join('\n'),{saved,URL});
  const api=restore();
  assert.equal(api.pref.en,true);
  assert.equal(api.slot.node,'port714');
  assert.equal(api.slot.z,api.windowZ);
  assert.equal(api.slot.log[0].state.spatialRev,14);
  assert.equal(api.archive.join(','),'3,7');
  assert.equal(api.parseFlight17(JSON.stringify({format:'DeadFlight/17',flight:api.slot})).roll,27);
  assert.equal(saved.get('deadfreight.spatial.1.save'),fixture);
  saved.set('deadfreight.local13.save',JSON.stringify({...api.slot,roll:38}));
  assert.equal(restore().slot.roll,38);
  saved.delete('deadfreight.local13.save');saved.set('deadfreight.spatial.1.save','{');
  assert.equal(restore().slot,null);
});
