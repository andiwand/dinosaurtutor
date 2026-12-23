/* The basics: small helpers, the profiles of the kids and what is saved in the browser. */

const $ = i => document.getElementById(i);
const ROUND_LENGTH = 8;
const GROUND_Y = 372;
const SCENE_HEIGHT = 450;
const PLACE_WIDTH = 1600;
const reducedMotion = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* one profile per kid, each with its own progress and numbers; the first one uses the plain keys */
const loadJson = (k, d) => {
  try {
    return Object.assign(d, JSON.parse(localStorage.getItem(k) || '{}'));
  } catch (e) {
    return d;
  }
};

const storeJson = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch (e) {}
};

const kids = loadJson('dinoKids', { cur: 0, list: [{ id: 0, name: '' }] });
const storageKey = (k, id) => (id ? k + '-' + id : k);
const currentKey = k => storageKey(k, kids.cur);

/* recognises a kid again when a backup comes back */
const newKidId = () =>
  [0, 0, 0].map(() => Math.random().toString(36).slice(2, 8).padEnd(6, '0')).join('');

for (const k of kids.list) k.uid = k.uid || newKidId();

storeJson('dinoKids', kids);

/* what a reset clears; language, sound and the like stay */
/* dino, hat, dinos and hats count for both themes; paint: dinosaur -> its colour in DINO_COLOURS, mane: unicorn -> its mane */
const emptyProgress = () => ({
  hats: 0,
  hat: -1,
  dinos: 1,
  dino: 0,
  total: 0,
  world: 0,
  worlds: 1,
  open: false,
  done: {},
  story: 0,
  paint: {},
  mane: {},
});

/* asked: false until somebody has told the age of a new kid; saves from before count as asked */
const isKnown = k => !!loadJson(currentKey(k), {}).lang;

let save = {
  age: 3,
  asked: isKnown('dinoEggs'),
  voice: true,
  lang: (navigator.language || '').startsWith('de') ? 'de' : 'en',
  snd: true,
  music: true,
  op: 0,
  topic: 0,
  mode: 0,
  theme: 'dino',
  two: false,
  silb: true,
  ...emptyProgress(),
};

save = loadJson(currentKey('dinoEggs'), save);

/* for the parents' page. skill: '<operation>-<level>' -> [solved, solved without help]; cases: 1 to 4 -> the same for the German cases; sums: 'a|operation|b|hole' -> [solved, helped, right in a row]; days: '2026-12-24' -> solved */
const emptyStats = () => ({
  skill: {},
  sums: {},
  days: {},
  cases: { 1: [0, 0], 2: [0, 0], 3: [0, 0], 4: [0, 0] },
});

let stats = loadJson(currentKey('dinoEggsStats'), emptyStats());
const saveStats = () => storeJson(currentKey('dinoEggsStats'), stats);

const daysAgo = n => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d;
};

const dayKey = d =>
  [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');

function recordAnswer(q, ok) {
  const s = (stats.skill[q.k] = stats.skill[q.k] || [0, 0]),
    key = [q.a, q.m, q.b, q.h ?? ''].join('|'),
    u = stats.sums[key] || (ok ? null : [0, 0, 0]);
  const d = dayKey(new Date());
  s[0]++;
  if (ok) s[1]++;
  stats.days[d] = (stats.days[d] || 0) + 1;
  if (q.typ) {
    if (q.f) {
      const c = stats.cases[q.f];
      c[0]++;
      if (ok) c[1]++;
    }
    return saveStats();
  } /* no list of hard sums here */
  if (u) {
    u[0]++;
    if (ok) u[2]++;
    else {
      u[1]++;
      u[2] = 0;
    }
    stats.sums[key] = u;
    if (u[2] > 2) delete stats.sums[key];
  }
  saveStats();
}

const writeProfile = () => storeJson(currentKey('dinoEggs'), save);

/* at: when the kid last played or chose something, for merging */
const saveProfile = () => {
  save.at = Date.now();
  writeProfile();
};

const randomInt = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const randomItem = a => a[randomInt(0, a.length - 1)];

const shuffled = a => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = randomInt(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const currentKid = () => kids.list.find(k => k.id === kids.cur);
const kidName = (k = currentKid()) => k.name || t().kid(kids.list.indexOf(k) + 1);

const saveOfKid = k =>
  k.id === kids.cur ? save : loadJson(k.id ? 'dinoEggs-' + k.id : 'dinoEggs', emptyProgress());

function addProfile() {
  const id = Math.max(...kids.list.map(k => k.id)) + 1;
  kids.list.push({ id, name: '', uid: newKidId() });
  return id;
}

/* a new kid starts from zero; language, sound and the like are one setting for all kids */
function useKid(id) {
  const { lang, snd, music, voice } = save;
  kids.cur = id;
  storeJson('dinoKids', kids);
  save = Object.assign(
    loadJson(currentKey('dinoEggs'), {
      ...save,
      ...emptyProgress(),
      age: 3,
      asked: isKnown('dinoEggs'),
      two: false,
      op: 0,
      topic: 0,
      mode: 0,
      theme: 'dino',
    }),
    { lang, snd, music, voice },
  );
  stats = loadJson(currentKey('dinoEggsStats'), emptyStats());
  writeProfile();
  setPlace(save.world);
  setHero();
  renderScreen();
  renderParents();
}

/* player 2 is the kid chosen for it, with that kid's own animal, or a guest; without a choice the kid who played before this one */
const GUEST = -1;
const otherKids = () => kids.list.filter(k => k.id !== kids.cur);

const secondKid = () =>
  save.mate === GUEST
    ? undefined
    : otherKids().find(k => k.id === save.mate) ||
      otherKids().find(k => k.id === kids.prev) ||
      otherKids()[0];

const playerName = i =>
  !otherKids().length
    ? t().player(i)
    : !i
      ? kidName()
      : secondKid()
        ? kidName(secondKid())
        : t().guest;

const guestSave = () =>
  currentTheme().differ({ theme: save.theme, dino: 0, hat: -1, paint: { 0: 2 }, mane: {} }, save);

$('impOk').onclick = () => {
  const todo = [...$('impK').querySelectorAll('select')]
      .map((e, i) => [importedKids[i], e.value[0], +e.value.slice(1)])
      .filter(([, how]) => how !== 'x'),
    b = $('impOk');
  if (
    todo.some(([, how, id]) => how === 'r' && !neverPlayed(kids.list.find(k => k.id === id))) &&
    !b.classList.contains('sure')
  ) {
    b.classList.add('sure');
    b.textContent = t().impSure;
    return;
  }
  const { lang, snd, music, voice } = save,
    free = u => u && !kids.list.some(k => k.uid === u);
  for (const [k, how, to] of todo) {
    const id = how === 'n' ? Math.max(...kids.list.map(l => l.id)) + 1 : to,
      old = how === 'm' && loadJson(storageKey('dinoEggs', id), emptySave()),
      had = how === 'm' && loadJson(storageKey('dinoEggsStats', id), emptyStats());
    if (how === 'n') kids.list.push({ id, name: '', uid: newKidId() });
    const l = kids.list.find(l => l.id === id);
    if (k.name && (how !== 'm' || !l.name)) l.name = k.name;
    if (free(k.uid)) l.uid = k.uid;
    storeJson(storageKey('dinoEggs', id), {
      lang,
      snd,
      music,
      voice,
      ...(old ? BACKUP.mergeSave(old, k.save) : k.save),
    });
    storeJson(
      storageKey('dinoEggsStats', id),
      had ? BACKUP.mergeStats(BACKUP.cleanStats(had), k.stats) : k.stats,
    );
  }
  importedKids = null;
  useKid(kids.cur);
  $('impMsg').textContent = t().impDone(todo.length);
  $('impB').focus();
};
