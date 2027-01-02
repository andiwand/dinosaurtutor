/* The parents' page: progress, settings, installing and the backup. */

/* installing: Chrome hands over an install prompt; Safari has none, so there the page explains the steps */
let installOffer = null;

const isIos =
  /iP(hone|ad|od)/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

const isInstalled = () =>
  !!NATIVE || matchMedia('(display-mode:standalone)').matches || !!navigator.standalone;

const setInstallOffer = e => {
  installOffer = e;
  if (game.view === 'parents') renderParents();
};

addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  setInstallOffer(event);
});

addEventListener('appinstalled', () => setInstallOffer(null));

const percent = ([solved, alone]) => (solved ? (alone / solved) * 100 : 0);
/* one line of a bar chart: how many were solved without help */
const statBar = (label, counts) =>
  `<span>${label}</span><i><b style="width:${percent(counts)}%"></b></i><em>${counts[1]}/${counts[0]}</em>`;

function renderParents() {
  const texts = t(),
    solvedAny = Object.keys(stats.skill).length > 0;
  $('parT').textContent = texts.par;
  $('parNote').textContent = texts.note;
  $('pdf').textContent = texts.pdf;
  $('parOk').textContent = texts.back;
  $('privacy').textContent = texts.privacy;
  $('privacy').href = `privacy-${save.lang}.html`;
  renderLanguage();
  renderProfile();
  renderProgress();
  renderWeek(solvedAny);
  renderHardSums();
  renderSkills(solvedAny);
  renderCases();
  renderInstall();
  renderSettings(solvedAny);
}

function renderLanguage() {
  $('langT').textContent = t().langT;
  $('langP').textContent = t().langP;
  $('langs').innerHTML = Object.entries({ de: 'Deutsch', en: 'English' })
    .map(
      ([lang, name]) =>
        `<button data-l="${lang}" lang="${lang}" aria-pressed="${lang === save.lang}">${name}</button>`,
    )
    .join('');
}

/* the kids, and name, age and theme of the current one */
function renderProfile() {
  const texts = t();
  $('kidsT').textContent = texts.kidsT;
  $('kids').innerHTML =
    kids.list
      .map(
        kid =>
          `<button data-k="${kid.id}" aria-pressed="${kid.id === kids.cur}">${esc(kidName(kid))}</button>`,
      )
      .join('') + `<button data-k="new" class="risky">+ ${texts.addKid}</button>`;
  $('nameL').firstChild.textContent = texts.kidName;
  $('kidName').value = currentKid().name;
  $('kidName').placeholder = kidName();

  $('ageT').textContent = texts.ageT;
  $('ageP').textContent = texts.ageP;
  $('ages').innerHTML = texts.ages
    .map(
      (age, i) =>
        `<button data-a="${i}" aria-pressed="${save.age === i}">${age} · ${texts.ageN[i]}</button>`,
    )
    .join('');

  $('themeT').textContent = texts.themeT;
  $('themeP').innerHTML = themeButtons();
}

function renderProgress() {
  const texts = t(),
    levels = levelsOfAge(),
    { hats } = currentTheme();
  const numbers = [
    [levels.filter(key => save.done[key]).length, levels.length],
    [save.dinos, HERO.length],
    [Math.min(save.hats, hats), hats],
    [openPlaces(), PLACE_COUNT],
    [save.total],
  ];
  $('progT').textContent = texts.progT(kidName());
  $('progress').innerHTML = numbers
    .map((n, i) => `<div><dt>${texts.prog[i]}</dt><dd>${n.join('/')}</dd></div>`)
    .join('');

  const counts = Object.values(stats.skill),
    solved = counts.reduce((sum, [all]) => sum + all, 0),
    alone = counts.reduce((sum, [, without]) => sum + without, 0);
  $('parSum').textContent = solved
    ? texts.parSum(solved, Math.round((alone / solved) * 100))
    : texts.none;
}

function renderWeek(solvedAny) {
  const days = [6, 5, 4, 3, 2, 1, 0]
      .map(daysAgo)
      .map(date => ({ date, solved: stats.days[dayKey(date)] || 0 })),
    most = Math.max(1, ...days.map(day => day.solved));
  $('weekT').hidden = $('week').hidden = !solvedAny;
  $('weekT').textContent = t().week;
  $('week').innerHTML = days
    .map(({ date, solved }) => {
      const name = date.toLocaleDateString(save.lang, { weekday: 'short' });
      return `<div>${solved || ''}<i style="height:${(solved / most) * 75}px"></i><span>${name}</span></div>`;
    })
    .join('');
}

/* sums that needed help, the ones that needed it most often first */
function renderHardSums() {
  const texts = t(),
    playedSums = Object.keys(stats.skill).some(key => /^\d/.test(key));
  for (const id of ['hardT', 'hardP', 'hard']) $(id).hidden = !playedSums;
  const hard = Object.entries(stats.sums)
    .sort(([, a], [, b]) => b[1] - a[1] || b[1] / b[0] - a[1] / a[0])
    .slice(0, 16);
  $('hardT').textContent = texts.hard;
  $('hardP').textContent = hard.length ? texts.hardP : texts.noHard;
  $('hard').innerHTML = hard
    .map(([key, [solved, helped]]) => {
      /* hole: '' the result was asked for, 0 the first number, 1 the second */
      const [a, kind, b, hole] = key.split('|'),
        result = [+a + +b, a - b, a * b, a / b][kind],
        mark = (number, asked) => (asked ? `<u>${number}</u>` : number);
      return `<span>${mark(a, hole === '0')} ${texts.op[kind]} ${mark(b, hole === '1')} = ${mark(result, hole === '')}<small>${texts.helped(helped, solved)}</small></span>`;
    })
    .join('');
}

function renderSkills(solvedAny) {
  const texts = t(),
    topicOf = {
      r: READING,
      e: READING,
      a: FIRST_GAMES,
      b: PRESCHOOL,
      c: GRAMMAR,
      g: GRAMMAR,
    },
    /* numbers from the other language stay, and say so */
    other = exercise =>
      'rceg'.includes(exercise[0]) && languageOf(exercise) !== save.lang ? texts.otherLang : '';
  $('skillT').hidden = $('skills').hidden = !solvedAny;
  $('skillT').textContent = texts.skill;
  $('skills').innerHTML = Object.entries(stats.skill)
    .sort(([, a], [, b]) => percent(a) - percent(b))
    .map(([key, counts]) => {
      const [exercise, level] = key.split('-'),
        group = texts.topics[topicOf[exercise[0]]] || texts.ops[exercise];
      return statBar(`${group}${other(exercise)}: ${levelName(exercise, level)}`, counts);
    })
    .join('');
}

function renderCases() {
  const texts = t(),
    cases = Object.entries(save.lang === 'en' ? stats.words : stats.cases);
  $('caseT').hidden = $('cases').hidden = !cases.some(([, [solved]]) => solved);
  $('caseT').textContent = texts.caseT;
  $('cases').innerHTML = cases
    .map(([number, counts]) => statBar(texts.caseN(number), counts))
    .join('');
}

function renderInstall() {
  const texts = t();
  $('inst').hidden = isInstalled();
  $('instT').textContent = texts.instT;
  $('instB').textContent = texts.inst;
  $('instB').hidden = !installOffer;
  $('instP').hidden = !!installOffer;
  $('instP').textContent = isIos ? texts.instIos : texts.instHow;
}

function renderSettings(solvedAny) {
  const texts = t(),
    name = kidName();
  $('bakT').textContent = texts.bakT;
  $('bakP').textContent = texts.bakP;
  $('expOne').textContent = texts.expOne(name);
  $('expAll').textContent = texts.expAll;
  $('expAll').hidden = kids.list.length < 2;
  $('impB').textContent = texts.impB;
  renderImport();

  $('setT').textContent = texts.settings(name);
  $('openB').textContent = save.open ? texts.closeB : texts.openB;
  $('dressAll').textContent = texts.dressAll;
  $('dressAll').hidden =
    save.dinos === HERO.length && save.hats >= currentTheme().hats && save.extras === EXTRAS.length;
  for (const id of ['wipe', 'reset', 'dropKid']) {
    $(id).textContent = texts[id];
    $(id).classList.remove('sure');
  }
  $('wipe').hidden = !solvedAny;
  $('dropKid').hidden = kids.list.length < 2;
}

$('ages').onclick = event => {
  const button = event.target.closest('button');
  if (!button) return;
  setAge(+button.dataset.a);
  renderParents();
  $('ages').children[save.age].focus({ preventScroll: true });
};

$('openB').onclick = () => {
  save.open = !save.open;
  saveProfile();
  setPlace(Math.min(save.world, openPlaces() - 1));
  renderParents();
};

$('dressAll').onclick = () => {
  save.dinos = HERO.length;
  save.hats = HATS.length;
  save.extras = EXTRAS.length;
  saveProfile();
  renderParents();
};

/* deleting takes a second tap on the same button */
const onSecondTap = (id, f) =>
  ($(id).onclick = () => {
    const b = $(id),
      sure = b.classList.contains('sure');
    renderParents();
    if (sure) f();
    else {
      b.classList.add('sure');
      b.textContent = t().sure;
    }
  });

const clearStats = () => {
  stats = emptyStats();
  saveStats();
  renderParents();
};

$('instB').onclick = () => {
  installOffer.prompt();
  setInstallOffer(null);
};

$('kids').onclick = event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.k !== 'new') return useKid(+button.dataset.k);
  kidBefore = kids.cur;
  useKid(addProfile());
  openSetup();
};

/* only the labels change here: new buttons would swallow the tap that ends the typing */
$('kidName').oninput = () => {
  currentKid().name = $('kidName').value.trim();
  storeJson('dinoKids', kids);
  const me = kidName();
  $('kids').querySelector(`[data-k="${kids.cur}"]`).textContent = me;
  $('progT').textContent = t().progT(me);
  $('setT').textContent = t().settings(me);
};

/* the apps show the PDF with what the phone has for it */
$('pdf').onclick = event => {
  if (!NATIVE) return;
  event.preventDefault();
  NATIVE.openWorksheets();
};

let importedKids = null;

const statsById = id =>
  id === kids.cur ? stats : loadJson(storageKey('dinoEggsStats', id), emptyStats());

async function saveFile(list, label) {
  const text = BACKUP.write(
      list.map(k => ({ name: k.name, uid: k.uid, save: saveOfKid(k), stats: statsById(k.id) })),
    ),
    name = `backup-${
      label
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, '-')
        .replace(/^-|-$/g, '') || 'kid'
    }-${dayKey(new Date())}.json`;
  $('impMsg').textContent = '';
  if (NATIVE) return NATIVE.saveFile(name, text);
  try {
    /* an installed app on an iPhone cannot download, but it can share a file, also to its own files */
    if (isIos && navigator.canShare) {
      const f = new File([text], name, { type: 'application/json' });
      if (navigator.canShare({ files: [f] }))
        try {
          return await navigator.share({ files: [f] });
        } catch (e) {
          if (e.name === 'AbortError') return;
        }
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 6e4);
  } catch (e) {
    $('impMsg').textContent = t().noSave;
  }
}

$('expOne').onclick = () => saveFile([currentKid()], kidName());

$('expAll').onclick = () => saveFile(kids.list, t().kidsT);

$('impB').onclick = () => $('impF').click();

$('impF').onchange = async () => {
  const f = $('impF').files[0];
  if (!f) return;
  $('impMsg').textContent = '';
  try {
    if (f.size > 5e6) throw new Error('too big');
    importedKids = BACKUP.read(await f.text());
  } catch (e) {
    importedKids = null;
    $('impMsg').textContent = t().badFile;
  }
  $('impF').value = '';
  renderImport();
  if (importedKids) $('impK').querySelector('select').focus();
};

/* the same kid as in the file: by its mark, else by its name; a new device holds one kid that never played, which makes room */
const levelsDone = s => Object.keys(s.done).length;
const neverPlayed = k => !k.name && !saveOfKid(k).total;

const sameKid = k =>
  kids.list.find(l => k.uid && l.uid === k.uid) ||
  kids.list.find(l => k.name && l.name.toLowerCase() === k.name.toLowerCase());

function renderImport() {
  $('impL').hidden = !importedKids;
  if (!importedKids) return;
  const texts = t(),
    room = kids.list.length === 1 && neverPlayed(kids.list[0]) && !importedKids.some(sameKid);
  $('impP').textContent = texts.impP;
  $('impOk').textContent = texts.impOk;
  $('impOk').classList.remove('sure');
  $('impNo').textContent = texts.impNo;
  $('impK').innerHTML = importedKids
    .map((k, i) => {
      const same = sameKid(k),
        now = same ? 'm' + same.id : room && !i ? 'r' + kids.list[0].id : 'n',
        o = (v, s) => `<option value="${v}" ${v === now ? 'selected' : ''}>${esc(s)}</option>`;
      return `<label><span>${esc(k.name || texts.kid(i + 1))}<small>${texts.impSum(levelsDone(k.save), k.save.total)}</small></span><select>${o('n', texts.impNew)}${kids.list.map(l => o('m' + l.id, texts.impMerge(kidName(l)))).join('')}${kids.list.map(l => o('r' + l.id, texts.impSwap(kidName(l)))).join('')}${o('x', texts.impSkip)}</select></label>`;
    })
    .join('');
}

$('impK').onchange = () => {
  $('impOk').textContent = t().impOk;
  $('impOk').classList.remove('sure');
};

$('impNo').onclick = () => {
  importedKids = null;
  renderImport();
  $('impB').focus();
};

function removeCurrentKid(next) {
  for (const key of ['dinoEggs', 'dinoEggsStats', 'dinoEggsRecent'])
    localStorage.removeItem(currentKey(key));
  kids.list = kids.list.filter(k => k.id !== kids.cur);
  useKid(next);
}

onSecondTap('dropKid', () => removeCurrentKid(otherKids()[0].id));

onSecondTap('wipe', clearStats);

onSecondTap('reset', () => {
  Object.assign(save, emptyProgress());
  saveProfile();
  setPlace(0);
  setHero();
  clearStats();
});

/* writes one kid from a file into the profile with this id */
function importInto(id, imported, merge) {
  const profile = kids.list.find(k => k.id === id),
    saveKey = storageKey('dinoEggs', id),
    statsKey = storageKey('dinoEggsStats', id);
  let newSave = imported.save,
    newStats = imported.stats;
  if (merge) {
    newSave = BACKUP.mergeSave(loadSave(saveKey, emptySave()), newSave);
    newStats = BACKUP.mergeStats(BACKUP.cleanStats(loadJson(statsKey, emptyStats())), newStats);
  }
  if (imported.name && !(merge && profile.name)) profile.name = imported.name;
  if (imported.uid && !kids.list.some(k => k.uid === imported.uid)) profile.uid = imported.uid;
  storeJson(saveKey, { ...commonSettings(save), ...newSave });
  storeJson(statsKey, newStats);
}

/* the choice for each kid: n new, m<id> merge with, r<id> replace, x leave out */
$('impOk').onclick = () => {
  const button = $('impOk'),
    choices = [...$('impK').querySelectorAll('select')]
      .map((select, i) => ({
        imported: importedKids[i],
        action: select.value[0],
        id: +select.value.slice(1),
      }))
      .filter(choice => choice.action !== 'x');
  const replacedWithOthers = choices.some(
    ({ action, id }, i) =>
      action === 'r' && choices.some((c, j) => j !== i && c.action !== 'n' && c.id === id),
  );
  $('impMsg').textContent = replacedWithOthers ? t().impTwice : '';
  if (replacedWithOthers) return;
  const losesProgress = choices.some(
    ({ action, id }) => action === 'r' && !neverPlayed(kids.list.find(k => k.id === id)),
  );
  if (losesProgress && !button.classList.contains('sure')) {
    button.classList.add('sure');
    button.textContent = t().impSure;
    return;
  }
  for (const { imported, action, id } of choices)
    importInto(action === 'n' ? addProfile() : id, imported, action === 'm');
  importedKids = null;
  useKid(kids.cur);
  $('impMsg').textContent = t().impDone(choices.length);
  $('impB').focus();
};
