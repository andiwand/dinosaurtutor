/* Backup files: what they hold, checking what comes in, and merging two states of the same kid. */
const BACKUP = (() => {
  const FORMAT = 'kids-tutor-backup';
  const obj = o => (o && typeof o === 'object' && !Array.isArray(o) ? o : {});
  const int = (v, a, b, d = a) =>
    typeof v === 'number' && Number.isFinite(v) ? Math.min(b, Math.max(a, Math.round(v))) : d;
  const only = (o, re, f) =>
    Object.fromEntries(
      Object.entries(obj(o))
        .filter(([k]) => re.test(k))
        .map(([k, v]) => [k, f(v)]),
    );
  const LEVEL = /^(([0-7]|r|e|a|b)-[0-8]|[cg][0-5]-[0-3])$/,
    /* nothing is divided by 0 */
    SUM = /^\d{1,3}\|([0-2]\|\d{1,3}|3\|[1-9]\d{0,2})\|[01]?$/,
    DAY = /^\d{4}-\d\d-\d\d$/,
    BIG = 1e6;
  /* only known fields with sane values get through: a file may be old, damaged or not ours */
  function cleanSave(o) {
    o = upgradeSave({ ...obj(o), paint: { ...obj(obj(o).paint) } });
    const dinos = int(o.dinos, 1, 12),
      hats = int(o.hats, 0, 18),
      extras = int(o.extras, 1, 6),
      worlds = int(o.worlds, 1, 5),
      open = o.open === true;
    return {
      age: int(o.age, 0, 4, 3),
      theme: o.theme === 'uni' ? 'uni' : 'dino',
      asked: true,
      grown: o.grown === true,
      dinos,
      dino: int(o.dino, 0, dinos - 1),
      hats,
      hat: int(o.hat, -1, hats - 1),
      extras,
      extra: int(o.extra, -1, extras - 1),
      look: 2,
      worlds,
      world: int(o.world, 0, open ? 4 : worlds - 1),
      open,
      total: int(o.total, 0, BIG),
      story: int(o.story, 0, 1e3),
      at: int(o.at, 0, Date.now()),
      done: only(o.done, LEVEL, v => int(v, 1, 3)),
      times: only(o.times, LEVEL, v => int(v, 1, BIG)),
      paint: only(o.paint, /^(\d|1[01])$/, v => int(v, 0, 13)),
      mane: only(o.mane, /^(\d|1[01])$/, v => int(v, 0, 12)),
    };
  }
  const pair = v => {
    v = Array.isArray(v) ? v : [];
    const n = int(v[0], 0, BIG);
    return [n, int(v[1], 0, n)];
  };
  function cleanStats(o) {
    o = obj(o);
    const four = o => ({ 1: [0, 0], 2: [0, 0], 3: [0, 0], 4: [0, 0], ...only(o, /^[1-4]$/, pair) });
    return {
      skill: only(o.skill, LEVEL, pair),
      sums: only(o.sums, SUM, v => [...pair(v), int(Array.isArray(v) ? v[2] : 0, 0, 3)]),
      days: only(o.days, DAY, v => int(v, 0, BIG)),
      cases: four(o.cases),
      words: four(o.words),
    };
  }
  const join = (a, b, f) => {
    const r = { ...a };
    for (const k in b) r[k] = k in a ? f(a[k], b[k]) : b[k];
    return r;
  };
  /* progress takes the better of both, choices come from the state saved last; so importing a file twice changes nothing */
  function mergeSave(a, b) {
    const [old, now] = b.at > (a.at || 0) ? [a, b] : [b, a],
      top = k => Math.max(a[k], b[k]);
    return {
      ...old,
      ...now,
      dinos: top('dinos'),
      hats: top('hats'),
      extras: top('extras'),
      worlds: top('worlds'),
      total: top('total'),
      story: top('story'),
      at: Math.max(a.at || 0, b.at),
      done: join(a.done, b.done, Math.max),
      times: join(a.times, b.times, Math.max),
      paint: { ...old.paint, ...now.paint },
      mane: { ...old.mane, ...now.mane },
    };
  }
  const more = (x, y) => (y[0] > x[0] ? y : x);
  const mergeStats = (a, b) => ({
    skill: join(a.skill, b.skill, more),
    sums: join(a.sums, b.sums, more),
    days: join(a.days, b.days, Math.max),
    cases: join(a.cases, b.cases, more),
    words: join(a.words, b.words, more),
  });
  const name = s => (typeof s === 'string' ? s.trim().slice(0, 20) : '');
  const uid = s => (typeof s === 'string' && /^[a-z0-9]{6,40}$/.test(s) ? s : '');
  const kid = k => ({
    name: name(k.name),
    uid: uid(k.uid),
    save: cleanSave(k.save),
    stats: cleanStats(k.stats),
  });
  const write = list =>
    JSON.stringify(
      {
        format: FORMAT,
        version: 1,
        date: new Date().toISOString().slice(0, 10),
        kids: list.map(kid),
      },
      null,
      1,
    );
  function read(text) {
    const o = obj(JSON.parse(text));
    if (o.format !== FORMAT || o.version !== 1 || !Array.isArray(o.kids) || !o.kids.length)
      throw new Error('not a backup');
    return o.kids.slice(0, 30).map(k => kid(obj(k)));
  }
  return { write, read, mergeSave, mergeStats, cleanStats };
})();
