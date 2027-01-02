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

/* What a reset clears; language, sound and the like stay.
   done: level -> its best stars, times: level -> how often it was played to the end;
   dino, hat, extra (a second thing to wear), dinos, hats and extras count for both themes; paint: dinosaur -> its colour in DINO_COLOURS, mane: unicorn -> its mane */
const emptyProgress = () => ({
  hats: 0,
  hat: -1,
  extras: 1,
  extra: -1,
  dinos: 1,
  dino: 0,
  total: 0,
  world: 0,
  worlds: 1,
  open: false,
  done: {},
  times: {},
  story: 0,
  paint: {},
  mane: {},
});

/* asked: false until a new kid has a name, an age and a theme; saves from before count as asked */
const isKnown = k => !!loadJson(currentKey(k), {}).lang;

/* one setting for all kids */
const commonSettings = ({ lang, snd, music, voice }) => ({ lang, snd, music, voice });

/* a kid that has not played yet; at: when the kid last played or chose something, for merging */
const emptySave = () => ({
  age: 3,
  asked: false,
  theme: 'dino',
  topic: 0,
  op: 0,
  mode: 0,
  two: false,
  silb: true,
  at: 0,
  ...emptyProgress(),
});

/* The eighth dinosaur used to be a T. rex in rainbow colours. Who plays as it keeps it, as a painted T. rex. */
function upgradeSave(s) {
  if (s.look === 2) return s;
  if (s.dino === 7 && s.theme !== 'uni') {
    s.dino = 0;
    s.paint = { ...s.paint, 0: s.paint?.[7] ?? 9 };
  }
  if (s.paint) delete s.paint[7];
  s.look = 2;
  return s;
}

const loadSave = (key, defaults) => upgradeSave(loadJson(key, defaults));

let save = loadSave(currentKey('dinoEggs'), {
  lang: (navigator.language || '').startsWith('de') ? 'de' : 'en',
  snd: true,
  music: true,
  voice: true,
  ...emptySave(),
  asked: isKnown('dinoEggs'),
});

/* for the parents' page. skill: '<operation>-<level>' -> [solved, solved without help]; cases: 1 to 4 -> the same for the German cases, words: for the English word types; sums: 'a|operation|b|hole' -> [solved, helped, right in a row]; days: '2026-12-24' -> solved */
const emptyStats = () => ({
  skill: {},
  sums: {},
  days: {},
  cases: { 1: [0, 0], 2: [0, 0], 3: [0, 0], 4: [0, 0] },
  words: { 1: [0, 0], 2: [0, 0], 3: [0, 0], 4: [0, 0] },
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
  /* only sums have a list of hard ones */
  if (q.typ) {
    const counted = q.typ === 'fall' && grammarOf(q.k).counted(q);
    if (counted) {
      const c = stats[languageOf(q.k) === 'en' ? 'words' : 'cases'][counted];
      c[0]++;
      if (ok) c[1]++;
    }
    return saveStats();
  }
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

const saveProfile = () => {
  save.at = Date.now();
  writeProfile();
};

/* saves from before the counting know only that a level was solved */
const timesDone = key => save.times[key] || (save.done[key] ? 1 : 0);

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

/* Chance with a memory, like the shuffle of a music player: what came up lately waits.
   list name -> keys of what came up, the latest last; not part of a backup */
let recent = loadJson(currentKey('dinoEggsRecent'), {});

function remember(list, keys, keep) {
  const old = (recent[list] || []).filter(k => !keys.includes(k));
  recent[list] = [...old, ...keys].slice(-keep);
  storeJson(currentKey('dinoEggsRecent'), recent);
}

/* 0 for what is not among the last n, up to 1 for the latest */
const howRecent = (list, key, n) => {
  const l = (recent[list] || []).slice(-n);
  return (l.lastIndexOf(key) + 1 + (l.includes(key) ? n - l.length : 0)) / n;
};

/* in random order, but what came up lately goes last */
const shuffledByAge = (list, a, keyOf = String) => {
  const old = recent[list] || [];
  return shuffled(a).sort((x, y) => old.indexOf(keyOf(x)) - old.indexOf(keyOf(y)));
};

/* n things of a, none of them from the rounds just before if there are enough */
function dealFresh(list, a, n, keyOf = String) {
  const dealt = shuffledByAge(list, a, keyOf).slice(0, n);
  remember(list, dealt.map(keyOf), Math.max(1, a.length - n));
  return shuffled(dealt);
}

const currentKid = () => kids.list.find(k => k.id === kids.cur);
const kidName = (k = currentKid()) => k.name || t().kid(kids.list.indexOf(k) + 1);

const saveOfKid = k =>
  k.id === kids.cur ? save : loadSave(storageKey('dinoEggs', k.id), emptySave());

function addProfile() {
  const id = Math.max(...kids.list.map(k => k.id)) + 1;
  kids.list.push({ id, name: '', uid: newKidId() });
  return id;
}

function useKid(id) {
  const common = commonSettings(save);
  kids.cur = id;
  storeJson('dinoKids', kids);
  save = loadSave(currentKey('dinoEggs'), { ...emptySave(), asked: isKnown('dinoEggs') });
  Object.assign(save, common);
  offerGrammar();
  stats = loadJson(currentKey('dinoEggsStats'), emptyStats());
  recent = loadJson(currentKey('dinoEggsRecent'), {});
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
