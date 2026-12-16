// Pure packer. All paths are project-relative. Reading binary data is delegated
// to the caller so the exact same packer can run in the build and in tests.
const assert = (condition, message) => {
  if (!condition) throw new Error(message);
};

function field(view, offset, size) {
  let text = '';
  for (let i = 0; i < size; i++) text += String.fromCharCode(view.getUint8(offset + i));
  return text;
}

// Keep only the interleaved, signed 16-bit samples. Permit ancillary RIFF
// chunks such as LIST and JUNK so WAVs can be edited in a normal audio editor.
export function decodeWave(bytes, path) {
  const v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const u32 = i => v.getUint32(i, true);
  const u16 = i => v.getUint16(i, true);
  const check = (ok, msg) => assert(ok, path + ': ' + msg);
  check(v.byteLength >= 12 && field(v, 0, 4) === 'RIFF' && field(v, 8, 4) === 'WAVE', 'expected RIFF/WAVE');
  const end = 8 + u32(4);
  check(end <= v.byteLength, 'truncated WAV');
  let channels, rate, pcm;
  for (let i = 12; i + 8 <= end;) {
    const id = field(v, i, 4);
    const n = u32(i + 4);
    const p = i + 8;
    check(p + n <= end, 'truncated ' + id + ' chunk');
    if (id === 'fmt ') {
      check(n >= 16 && u16(p) === 1 && u16(p + 14) === 16, 'expected 16-bit PCM');
      channels = u16(p + 2);
      rate = u32(p + 4);
      check((channels === 1 || channels === 2) && rate > 0, 'invalid channels or sample rate');
      check(u16(p + 12) === 2 * channels && u32(p + 8) === rate * 2 * channels, 'invalid block size');
    }
    if (id === 'data') {
      check(!pcm, 'multiple data chunks');
      pcm = bytes.subarray(p, p + n);
    }
    i = p + n + (n % 2);
  }
  check(rate && pcm?.length && pcm.length % (channels * 2) === 0, 'missing or incomplete samples');
  return { channels, rate, frames: pcm.length / (2 * channels), pcm };
}

function assembleClips({ text, bytes, base64 }) {
  const { clips, aircraft } = JSON.parse(text('assets/audio/manifest.json'));
  const bank = {};
  const tcas = new Set(['traffic', 'clear', 'climb', 'descend', 'monitor']);
  for (const id of Object.keys(aircraft)) {
    assert(Object.hasOwn(clips, id), 'Missing aircraft clip ' + id);
  }
  for (const [id, file] of Object.entries(clips)) {
    const wav = decodeWave(bytes(file), file);
    const info = aircraft[id];
    if (info) {
      // Report the current sample count when a recording is replaced.
      info[1] = wav.channels;
      info[2] = wav.rate;
      info[3] = wav.frames;
    } else {
      const rate = tcas.has(id) ? 24000 : 16000;
      assert(wav.channels === 1 && wav.rate === rate, file + ' must be mono, ' + rate + ' Hz');
    }
    bank[id] = base64(wav.pcm);
  }
  return 'const soundbank=' + JSON.stringify(bank) + ';\n' +
    'const aircraftSamples=' + JSON.stringify(aircraft) + ';\n\n\n';
}

export function assemble(io) {
  const { text, bytes, base64 } = io;
  const order = JSON.parse(text('src/scripts.json'));
  assert(new Set(order).size === order.length && order.includes('$audio'), 'Check src/scripts.json');
  // Classic scripts share a lexical scope and some story files extend earlier
  // routes at load time. The manifest, not filename order, defines that sequence.
  const scripts = order.map(file => {
    if (file === '$audio') return assembleClips(io);
    const source = text(file);
    return source.endsWith('\n') ? source : source + '\n';
  }).join('');
  const page = text('src/page.html.in')
    .replace(/\{\{css:([a-z-]+)\}\}/g, (_, name) => text('styles/' + name + '.css'))
    .replace('{{scripts}}', () => scripts)
    .replace(/\{\{asset:(assets\/images\/[\w.-]+)\}\}/g, (_, file) => base64(bytes(file)));
  assert(!/\{\{(?:css:|asset:|scripts\}\})/.test(page), 'Unresolved page template marker');
  return page;
}
