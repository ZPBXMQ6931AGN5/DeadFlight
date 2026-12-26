// Only the online build includes this script. Relative URLs also work on
// project Pages sites hosted below a path, e.g. /DeadFlight/.
const webImages = {
  DXB: 'data:image/jpeg;base64,{{asset:assets/images/n621fe-dxb.jpg}}',
  KIX: 'data:image/jpeg;base64,{{asset:assets/images/n621fe-kix.jpg}}'
};

function webMenu() {
  const tools = stage.querySelector('.homeHead .tools');
  const share = document.createElement('button');
  share.type = 'button';
  share.className = 'shareFlight';
  share.title = e('分享游戏链接', 'Share game link');
  share.setAttribute('aria-label', share.title);
  share.innerHTML = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5 15.4 6.5m-6.8 7 6.8 4"/></svg>' +
    '<span>' + e('分享', 'Share') + '</span>';
  share.onclick = shareFlight;
  tools.prepend(share);
}

function shareFlight() {
  // Never copy query parameters, fragments or save data into a shared URL.
  const url = new URL('./', location.href).href;
  const label = e('分享游戏', 'Share game');
  modal('share', label, tag('FX 071　/　JFK — GVA') +
    '<p>' + e('打开链接即可开始飞行。每位玩家的存档只保存在自己的浏览器中。',
      'Open the link to play. Each player’s progress stays in their own browser.') + '</p>' +
    '<input id="flightLink" type="url" readonly aria-label="' + e('游戏链接', 'Game link') + '">' +
    '<div class="footer">' +
    (navigator.share ? '<button id="systemShare" class="outline">' + e('系统分享', 'Share via…') + '</button>' : '') +
    '<button class="primary" id="copyFlight">' + e('复制链接', 'Copy link') + '</button></div>');
  const field = $('flightLink'), copy = $('copyFlight');
  field.value = url;
  const select = () => { field.focus(); field.select(); };
  field.onclick = select;
  copy.focus();
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(url);
      copy.textContent = e('已复制', 'Copied');
      notice(e('游戏链接已复制', 'Game link copied'));
    } catch {
      select();
      notice(e('请手动复制选中的链接', 'Copy the selected link manually'));
    }
  };
  if (navigator.share) $('systemShare').onclick = async () => {
    try {
      await navigator.share({ title: document.title, url });
    } catch (err) {
      if (err.name !== 'AbortError') {
        select();
        notice(e('请复制链接分享', 'Copy the link to share it'));
      }
    }
  };
}

// Use the same 53 unmodified WAVs as the standalone game. Decoding is
// deferred until an actual user gesture unlocks the audio context.
async function webDecode(url) {
  const ctrl = new AbortController();
  const timeout = setTimeout(() => ctrl.abort(), 12000);
  try {
    const response = await fetch(url, { signal: ctrl.signal });
    if (!response.ok) throw new Error('Clip unavailable: ' + url);
    return await ac.decodeAudioData(await response.arrayBuffer());
  } finally {
    clearTimeout(timeout);
  }
}

const pendingClips = new Map();
function webClip(id) {
  if (dbAudio[id]) return Promise.resolve(dbAudio[id]);
  if (pendingClips.has(id)) return pendingClips.get(id);
  const request = webDecode(soundbank[id].url)
    .then(buffer => dbAudio[id] = buffer)
    .finally(() => pendingClips.delete(id));
  pendingClips.set(id, request);
  return request;
}

function warmAudio(ids = ['Level3Tritone', 'APDisconnect', 'traffic', 'terrain', 'pull']) {
  if (!ac || !pref.voice || !pref.volume || navigator.connection?.saveData) return;
  for (const id of ids) {
    webClip(id).catch(() => {}); // A playback request can retry this clip.
  }
}

function webPlay(gainNode, id, when, queue, test, recorded) {
  // stopVoice replaces the group. Ignore requests completing after stop,
  // rewind or a new selection. Load in parallel, but always play in order.
  const current = () => queue.group === speaking && pref.volume && (test || pref.voice);
  const schedule = buffer => {
    if (!current()) return;
    if (!buffer) {
      notice(e('录音未能加载，请检查网络后重试', 'Recording unavailable. Check your connection and retry.'));
      return;
    }
    // Never play a stale warning over a later scene. Replays and the test
    // bench wait for the recording, even on a slow connection.
    if (!test && !recorded && ac.currentTime > when + clipTime(id)) return;
    const source = ac.createBufferSource();
    source.buffer = buffer;
    source.connect(gainNode);
    const start = Math.max(ac.currentTime, when, queue.next);
    source.start(start);
    queue.next = start + clipTime(id) + .11;
    queue.group.push(source);
  };
  if (dbAudio[id] && !queue.tail) { schedule(dbAudio[id]); return; }
  const clip = webClip(id).catch(() => null);
  queue.tail = Promise.all([queue.tail, clip]).then(([, buffer]) => schedule(buffer));
}

// The touch layout benefits from the standard render budget on a phone.
// The player can still enable the HD option in Settings.
if (!read('pref', null) && window.matchMedia?.('(pointer: coarse) and (max-width: 960px)').matches) {
  pref.hd = false;
}
window.addEventListener('pagehide', () => { if (mode === 'play' && g && ready) save(); });
