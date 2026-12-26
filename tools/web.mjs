import { gameScript, prepareAudio } from './assemble.mjs';

// Build only deployable files. All URLs used during play are relative to
// index.html, even if the site is served from a repository subdirectory.
export function buildSite(io, base = 'https://zpbxmq6931agn5.github.io/DeadFlight/') {
  const { bytes, text, hash } = io;
  if (!/^https:\/\/[\w.-]+(?::\d+)?\/(?:[\w.-]+\/)*$/.test(base)) {
    throw new Error('Expected an HTTPS site URL ending in /');
  }
  base = base.replace(/^https:\/\/[^/]+/, host => host.toLowerCase());
  const files = new Map();
  const urls = new Map();
  function asset(path) {
    if (!/^assets\/(?:images|audio|night)\/[\w/-]+\.(jpg|png|wav|mp3)$/.test(path)) {
      throw new Error('Unexpected web asset path: ' + path);
    }
    if (!urls.has(path)) {
      const data = bytes(path);
      const url = path.replace(/\.(\w+)$/, '.' + hash(data) + '.$1');
      files.set(url, data);
      urls.set(path, url);
    }
    return urls.get(path);
  }
  function resolveImages(source) {
    return source.replace(/data:image\/(?:png|jpeg);base64,\{\{asset:([^}]+)\}\}/g,
      (_, path) => asset(path));
  }
  const audio = prepareAudio(io, (file, wav) => ({
    url: asset(file), duration: wav.frames / wav.rate
  }));
  const tracks = JSON.parse(text('assets/night/index.json'));
  const night = Object.fromEntries(Object.entries(tracks).map(([id, name]) =>
    [id, asset('assets/night/' + name)]));
  const script = resolveImages(gameScript(text, audio, true)
    .replace('/* NIGHT_MEDIA */null', () => JSON.stringify(night)));
  const scriptFile = 'flight.' + hash(script) + '.js';
  files.set(scriptFile, script);
  files.set('flight.svg', text('src/web/flight.svg'));
  const head = text('src/web/head.html.in')
    .replaceAll('{{base}}', base)
    .replaceAll('{{cover}}', asset('assets/images/cover.png'))
    .replaceAll('{{titleArt}}', asset('assets/images/title-zh.png'));
  const loader = text('src/web/boarding.html.in');
  const failed = "document.getElementById('boardingStatus').textContent='加载失败，请重新加载 · Connection failed. Please retry.';" +
    "document.querySelector('#boarding progress').hidden=true";
  const online = '<script src="' + scriptFile + '" defer onerror="' + failed + '"></script>';
  const page = resolveImages(text('src/page.html.in')
    .replace(/\{\{css:([a-z-]+)\}\}/g, (_, name) => text('styles/' + name + '.css'))
    .replace('</head>', () => head + '<style>' + text('styles/web.css') + '</style></head>')
    .replace('<div id="stage"></div>', () => '<div id="stage">' + loader + '</div>')
    .replace(/<script>\s*\{\{scripts\}\}<\/script>/, online));
  if (!page.includes(online) || !page.includes('id="boarding"') ||
      /\{\{(?:base|css:|scripts|asset:|titleArt|cover)/.test(page + script)) {
    throw new Error('Unresolved site template');
  }
  files.set('index.html', page);
  return files;
}
