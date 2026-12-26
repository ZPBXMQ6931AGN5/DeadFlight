// Executed in a private scope after loading the packed classic script.
// No checks or test hooks are included in the player build.
(() => {
  const check = (ok, reason) => { if (!ok) throw new Error(reason); };
  check(stage.innerHTML.includes('机模预览'), 'Home screen did not initialize');
  check(Object.keys(scenes).length >= 117 && ends.length >= 44, 'Incomplete story');
  check(Object.keys(soundbank).length === 53, 'Missing audio data');
  check(Object.keys(soundbank).every(k => clipTime(k) > 0), 'Clip with no frames');
  check(closeCameras.length === 15 && shotName.length === closeCameras.length + 1, 'Camera list');
  check(focalOrder.every(i => i >= 0 && i < shotName.length), 'Unknown exterior camera');
  for (const s of Object.values(scenes)) {
    for (const [, dest] of s.opts) {
      if (dest[0] === '#') check(ends[Number(dest.slice(1))], 'Bad ending from ' + s.id);
      else if (dest[0] !== '?') check(scenes[dest], 'Bad destination ' + s.id + ' -> ' + dest);
    }
  }

  g = fresh();
  g.roll = 17;
  initLedger();
  function choose(index) {
    const scene = node();
    const opt = scene.opts[index];
    g.log.push(snapshot(privateMoment12(scene.id) ? '想了一会儿|A moment to think' : opt[0]));
    g.node = route(opt);
    return g.node;
  }
  choose(0);
  choose(0);
  check(g.node === 'nightlight', 'Missing private decision');
  const san = g.san;
  check(choose(1) === 'count' && g.san === san, 'Scored private decision');
  check(bulletin12().includes('只应答两位副驾驶') && !folio12().includes('关店'), 'Circular');
  choose(0);
  choose(0);
  choose(1);
  check(manual12().includes('划去多余航点'), 'Handbook did not change');
  // Rewind to the snapshot saved before the very first response.
  g = { ...copy(g.log[0].state), log: [] };
  initLedger();
  choose(1);
  choose(0);
  choose(0);
  check(bulletin12().includes('按响客舱铃') && !manual12().includes('划去多余航点'), 'Stale response');
  for (const path of ['mira', 'linbuf']) {
    g.node = path;
    check(choose(0) === 'booth', 'Missing convergence');
    const f = caseFor();
    check(f.cards.length === 2 && f.picks[Number(f.answer) - 1].startsWith('638'), 'Evidence pairing');
    check(choose(0) === 'carbonDesk' && choose(0) === 'traffic', 'Missing tape transition');
  }
  check(tribute12(true).includes('Half-Life'), 'Missing acknowledgement');

  // Count actual near-detail seat cushions, including the last row.
  const original = ellip;
  let total = 0;
  try {
    const centers = [];
    ellip = p => { if (p[1] === .444) centers.push(p[0]); };
    for (const section of seatSections10.filter(s => s.ids[0] >= 21)) {
      centers.length = 0;
      seatBank(true, section.k);
      const groups = [-1, 0, 1].map(lane => centers.filter(x =>
        (Math.abs(x) < aisleX ? 0 : Math.sign(x)) === lane).length);
      check(groups.join('-') === '2-5-2', 'Economy layout');
      total += section.ids.length * centers.length;
    }
  } finally { ellip = original; }
  check(total === 207, 'Economy capacity');

  buildAirframe();
  check(wingLights12.length === 4 && wingLights12.every(p => p.every(Number.isFinite)), 'Landing lights');
  const points = geom.outerCargoDoor;
  const panes = hull14.ports.flatMap(stationZ => [-1, 1].map(side => {
    const station = stationZ - hull14.datum;
    const y = [], z = [];
    for (let i = 0; i < points.length; i += 12) {
      if (points[i+9] !== -2.14 || Math.sign(points[i]) !== side || Math.abs(points[i+2] - station) > .16 || Math.abs(points[i+1] - windowLine14) > .201) continue;
      y.push(points[i+1]);
      z.push(points[i+2]);
    }
    check(y.length > 0, 'Missing pane at ' + station);
    return [Math.min(...y), Math.max(...y), Math.max(...z) - Math.min(...z)];
  }));
  check(panes.length === 4 && panes.every(p => p.every((v, i) => Math.abs(v - panes[0][i]) < 1e-6)), 'Pane alignment');
})();
