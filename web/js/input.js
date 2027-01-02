/* What happens on taps and keys. Comes last, because it also starts the game. */

sceneObserver.observe($('stage'));

document.addEventListener('visibilitychange', () => {
  /* a voice that is cut off by a switch of apps can stay stuck */
  if (document.hidden) stopSpeech();
  else if (audioContext && save.snd) startAudio();
  playMusic();
});

setInterval(playMusic, 120);

$('text').onclick = event => {
  const button = event.target.closest('button');
  if (button)
    return button.id === 'earB'
      ? readAloud(grammarOf(game.exercise).loud(game.task), languageOf(game.exercise))
      : pickAnswer(button);
  const c = event.target.closest('.ct');
  if (!c || game.mode !== 'ask') return;
  const n = countThing(c);
  if (n) speakIfOn(String(n));
};

$('pad').innerHTML = ['1', '2', '3', '4', '5', 'del', '6', '7', '8', '9', '0', 'ok']
  .map(
    k =>
      `<button data-k="${k}" class="${k}" >${k === 'del' ? '⌫' : k === 'ok' ? 'OK' : k}</button>`,
  )
  .join('');

$('pad').onclick = event => {
  const button = event.target.closest('button');
  if (button) pressKey(button.dataset.k);
};

/* a locked button shakes and tells how to open it */
function isLocked(button, hint, seconds) {
  if (!button.getAttribute('aria-disabled')) return false;
  button.classList.remove('no');
  void button.offsetWidth;
  button.classList.add('no');
  say(hint, seconds);
  playWrong();
  return true;
}

$('lv').onclick = event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (!isLocked(button, t().first, 2)) startRound(currentExercise(), +button.dataset.l);
};

$('topics').onclick = event => {
  const button = event.target.closest('button');
  if (!button) return;
  save.topic = +button.dataset.t;
  saveProfile();
  tone(440 + save.topic * 60, 0, 0.1);
  moveInMenu(1);
};

$('opts').onclick = event => {
  const button = event.target.closest('button');
  if (button) pickAnswer(button);
};

$('silb').onclick = () => {
  save.silb = !save.silb;
  saveProfile();
  renderScreen();
};

$('panel').addEventListener('click', event => {
  const b = event.target.closest('[data-th]');
  if (!b) return;
  const k = b.dataset.th,
    p = b.parentNode.id;
  setTheme(k);
  if (p === 'themeL') return finishSetup();
  renderScreen();
  if (p === 'themeP') renderParents();
  $(p).querySelector(`[data-th="${k}"]`).focus({ preventScroll: true });
});

$('hats').onclick = event => {
  const button = event.target.closest('button');
  if (!button) return;
  const i = +button.dataset.h;
  if (isLocked(button, t().hatHow, 5)) return;
  save.hat = save.hat >= 0 && save.hat % currentTheme().hats === i ? -1 : i;
  saveProfile();
  setHero();
  renderScreen();
  $('hats').children[i].focus({ preventScroll: true });
  jump = 1;
  tone(600, 0, 0.12);
};

$('extras').onclick = event => {
  const button = event.target.closest('button');
  if (!button) return;
  const i = +button.dataset.e;
  if (isLocked(button, t().extraHow, 5)) return;
  save.extra = save.extra === i ? -1 : i;
  saveProfile();
  setHero();
  renderScreen();
  $('extras').children[i].focus({ preventScroll: true });
  jump = 1;
  tone(700, 0, 0.12);
};

$('dinos').onclick = event => {
  const button = event.target.closest('button');
  if (!button) return;
  const i = +button.dataset.d;
  if (isLocked(button, t().animalHow, 5)) return;
  save.dino = i;
  saveProfile();
  setHero();
  renderScreen();
  $('dinos').children[i].focus({ preventScroll: true });
  say(currentTheme().name(i), 2);
  jump = 1;
  roar();
};

$('cols').onclick = event => {
  const button = event.target.closest('button');
  if (!button) return;
  const i = +button.dataset.c;
  if (isLocked(button, t().colourHow(FLOWS_FROM + i - currentTheme().still), 5)) return;
  currentTheme().dye(save, i);
  saveProfile();
  setHero();
  renderScreen();
  $('cols').children[i].focus({ preventScroll: true });
  jump = 1;
  tone(440 + i * 50, 0, 0.12);
};

$('tryB').onclick = () => {
  save.dino = game.newAnimal;
  saveProfile();
  setHero();
  renderScreen();
  $('again').focus({ preventScroll: true });
  jump = 1;
  roar();
};

$('dressB').onclick = () => {
  game.dressPart = 0;
  showScreen('dress');
};

$('dressTabs').onclick = event => {
  const button = event.target.closest('button');
  if (!button) return;
  game.dressPart = +button.dataset.p;
  say('');
  renderDress();
  $('panel').scrollTop = 0;
  $('dressTabs').children[game.dressPart].focus({ preventScroll: true });
  tone(500 + game.dressPart * 60, 0, 0.1);
};

$('dressOk').onclick = () => {
  say('');
  showMenu();
};

$('tippB').onclick = () => {
  if (game.mode === 'ask') showCaseHint(!$('tipp').hidden);
};

$('weiter').onclick = () => {
  if (game.mode === 'hatch') {
    wearHat();
    nextTask();
  }
};

$('sheetB').onclick = () => showScreen('sheet');

$('sheetOk').onclick = () => showMenu(game.menuStep);

$('hintB').onclick = () => {
  if (game.mode === 'ask') showSumHint(!$('hint').hidden || game.misses > 1);
};

$('mateL').onclick = event => {
  const button = event.target.closest('button');
  if (!button) return;
  save.mate = +button.dataset.k;
  save.two = true;
  saveProfile();
  tone(660, 0, 0.1);
  showMenu();
};

$('twoB').onclick = () => {
  if (!save.two && otherKids().length) return showScreen('mate');
  save.two = !save.two;
  saveProfile();
  renderScreen();
  tone(save.two ? 660 : 440, 0, 0.1);
};

$('vox').onclick = () => {
  save.voice = !save.voice;
  saveProfile();
  renderScreen();
  if (save.voice) {
    if (game.task) speakIfOn(game.task.frage);
  } else stopSpeech();
};

$('sayB').onclick = () => readAloud(game.task.frage);

$('readB').onclick = () => readAloud($('tale').textContent);

$('parB').onclick = $('whoPar').onclick = () => showScreen('parents');

$('parOk').onclick = () => openFirstScreen();

$('kidB').onclick = () => showScreen('who');

$('whoL').onclick = event => {
  const button = event.target.closest('button');
  if (!button) return;
  const id = +button.dataset.k;
  if (id !== kids.last) {
    kids.prev = kids.last;
    kids.last = id;
  }
  useKid(id);
  openStartScreen();
  jump = 1;
  roar();
};

/* ---------- a new kid: name, age, theme ---------- */

$('nameF').onsubmit = event => {
  event.preventDefault();
  currentKid().name = $('newName').value.trim();
  storeJson('dinoKids', kids);
  $('newName').blur();
  tone(660, 0, 0.1);
  showScreen('age');
};

$('ageL').onclick = event => {
  const button = event.target.closest('button');
  if (!button) return;
  setAge(+button.dataset.a);
  jump = 1;
  roar();
  showScreen('theme');
};

function finishSetup() {
  save.asked = true;
  saveProfile();
  if (kidBefore === null) return showMenu();
  kidBefore = null;
  showScreen('parents');
  $('kids').querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
}

$('toName').onclick = openSetup;
$('toAge').onclick = () => showScreen('age');

$('haveFile').onclick = () => {
  showScreen('parents');
  $('impB').scrollIntoView({ block: 'center' });
  $('impB').focus({ preventScroll: true });
};

$('cancelKid').onclick = () => {
  const back = kidBefore;
  kidBefore = null;
  removeCurrentKid(back);
  showScreen('parents');
};

/* ---------- moving around ---------- */

$('home').onclick = () => {
  if (game.view === 'menu') moveInMenu(-1);
  else if (game.view === 'parents') openFirstScreen();
  else openMenu();
};

/* back to the levels, unless a new age has just brought new topics */
$('other').onclick = () => openMenu(game.olderNow ? 'topics' : 'levels');

$('again').onclick = () => startRound(game.exercise, game.level);

$('nextL').onclick = () => startRound(game.exercise, game.level + 1);

$('ops').onclick = event => {
  const button = event.target.closest('button');
  if (!button) return;
  const number = +button.dataset.o;
  save[currentTopic() === GRAMMAR ? 'mode' : 'op'] = number;
  saveProfile();
  tone(440 + number * 70, 0, 0.1);
  moveInMenu(1);
};

$('wPrev').onclick = () => {
  setPlace(save.world - 1);
  saveProfile();
  tone(420, 0, 0.1);
};

$('wNext').onclick = () => {
  setPlace(save.world + 1);
  saveProfile();
  tone(520, 0, 0.1);
};

/* ---------- full screen ---------- */

/* older Safari needs the webkit names; iPhones have none, so the button stays hidden there */
const page = document;
const pageRoot = page.documentElement;
const isFullScreen = () => page.fullscreenElement || page.webkitFullscreenElement;

const drawFullScreenIcon = () =>
  $('fullP').setAttribute(
    'd',
    isFullScreen()
      ? 'M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6'
      : 'M3 9V3h6M21 9V3h-6M3 15v6h6M21 15v6h-6',
  );

$('full').hidden = NATIVE || !(page.fullscreenEnabled || page.webkitFullscreenEnabled);

drawFullScreenIcon();

for (const n of ['fullscreenchange', 'webkitfullscreenchange'])
  page.addEventListener(n, drawFullScreenIcon);

$('full').onclick = async () => {
  try {
    if (isFullScreen()) await (page.exitFullscreen || page.webkitExitFullscreen).call(page);
    else await (pageRoot.requestFullscreen || pageRoot.webkitRequestFullscreen).call(pageRoot);
  } catch (e) {
    say(t().noFull, 3);
  }
};

/* the one place where the language changes: menus, reading, grammar, name and icon follow */
function setLanguage(lang) {
  save.lang = lang;
  saveProfile();
  say('');
  showLogo(logoOf(currentTheme()));
  renderScreen();
  if (game.view === 'parents') renderParents();
}

$('lang').onclick = () => setLanguage(save.lang === 'de' ? 'en' : 'de');

$('langs').onclick = event => {
  const button = event.target.closest('button');
  if (!button) return;
  setLanguage(button.dataset.l);
  $('langs').querySelector(`[data-l="${save.lang}"]`).focus({ preventScroll: true });
};

$('mus').onclick = () => {
  save.music = !(save.music && save.snd);
  if (save.music) save.snd = true;
  saveProfile();
  renderScreen();
  playMusic();
};

$('snd').onclick = () => {
  save.snd = !save.snd;
  if (!save.snd) stopSpeech();
  saveProfile();
  renderScreen();
  tone(660);
};

scene.onclick = () => {
  if (jump <= 0) {
    jump = 1;
    roar();
  }
};

addEventListener('keydown', event => {
  if (game.view !== 'play' || event.ctrlKey || event.metaKey || event.altKey) return;
  if (isGrammar()) {
    const b =
      /^[1-9]$/.test(event.key) &&
      (grammarOf(game.exercise).tapsSentence(game.task)
        ? $('text').querySelectorAll('.chips button')
        : $('opts').querySelectorAll('button'))[event.key - 1];
    if (b) pickAnswer(b);
    return;
  }
  if (isChoiceTask()) {
    const sign = isComparing() ? COMPARE_SIGNS.indexOf(event.key) : -1;
    if (sign >= 0) return pickAnswer($('opts').children[sign]);
    const i =
        game.task.lab && /^\d/.test(game.task.lab[0])
          ? game.task.lab.indexOf(event.key)
          : event.key - 1,
      b = /^[1-9]$/.test(event.key) && $('opts').querySelectorAll('button')[i];
    if (b) pickAnswer(b);
    return;
  }
  if (/^\d$/.test(event.key)) pressKey(event.key);
  else if (event.key === 'Backspace') pressKey('del');
  else if (event.key === 'Enter' && !event.target.closest('#top,#hintB,#readB')) {
    event.preventDefault();
    if (!event.repeat) pressKey('ok');
  }
});

/* ---------- start ---------- */

offerGrammar();
setPlace(save.world);

if (!HERO[save.dino]) save.dino = 0;

setHero();

openFirstScreen();

requestAnimationFrame(frame);
