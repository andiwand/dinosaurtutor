/* Switching between the screens and filling them with text. */

const LOCK_ICON =
  '<svg class="lock" viewBox="0 0 20 22" aria-hidden="true"><path d="M5 10V7a5 5 0 0 1 10 0v3" fill="none" style="stroke:var(--faint)" stroke-width="3"/><rect x="2" y="9" width="16" height="12" rx="3" style="fill:var(--faint)"/></svg>';

const BOOK_ICON =
  '<svg viewBox="0 0 30 26" aria-hidden="true"><path d="M15 6C11 2 6 2 2 3V21C6 20 11 20 15 24 19 20 24 20 28 21V3C24 2 19 2 15 6Z" style="fill:var(--acc)"/><path d="M15 6V23M6 8q3 0 5 2M6 13q3 0 5 2M24 8q-3 0-5 2M24 13q-3 0-5 2" stroke="#fff6dc" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';

/* the steps for a new kid */
const SETUP = ['name', 'age', 'theme'];
/* screens that show a title instead of the progress */
const TITLED = ['menu', 'who', 'mate', ...SETUP];
const SCREENS = [...TITLED, 'play', 'end', 'parents', 'dress', 'sheet'];

function showScreen(view) {
  game.view = view;
  const choiceTask = view === 'play' && isChoiceTask();
  $('mathP').hidden = choiceTask;
  $('readP').hidden = !choiceTask;
  for (const id of SCREENS) $(id).hidden = id !== view;

  const layout = $('app').classList;
  layout.toggle('play', view === 'play');
  layout.toggle('lesen', choiceTask);
  layout.toggle('dressing', view === 'dress');
  layout.toggle('par', view === 'parents' || view === 'sheet');
  layout.toggle('tall', view === 'menu' || view === 'dress');

  if (view !== 'parents') importedKids = null;
  if (view === 'parents') {
    $('impMsg').textContent = '';
    renderParents();
  }
  if (view === 'sheet') $('panel').scrollTop = 0;
  fitScene();
  tellTopColor();

  const titled = TITLED.includes(view);
  $('title').hidden = !titled;
  $('home').hidden = titled && view !== 'mate' && !(view === 'menu' && !isMenuHome());
  $('prog').style.visibility = titled || view === 'dress' ? 'hidden' : '';
  renderScreen();
}

const setLabel = (id, label) => $(id).setAttribute('aria-label', label);
const setPressed = (id, on) => $(id).setAttribute('aria-pressed', on);
const showIf = (id, on) => ($(id).style.display = on ? '' : 'none');

/* fills everything on the current screen; called after every change */
function renderScreen() {
  const texts = t(),
    view = game.view;
  document.documentElement.lang = save.lang;
  document.title = texts.app;
  document.querySelector('meta[name=apple-mobile-web-app-title]').content = texts.app;
  /* a new kid starts with dinosaurs, but has not chosen them yet */
  if (save.asked) NATIVE?.theme(save.theme);
  const titles = {
    who: texts.who,
    mate: texts.mateQ,
    name: texts.nameQ,
    age: currentKid().name ? texts.ageOf(currentKid().name) : texts.ageQ,
    theme: texts.themeQ,
  };
  $('title').textContent = titles[view] || menuTitle();
  $('app').classList.toggle('bunt', save.silb);

  renderTopBar();
  renderMenu();
  renderKidButtons();
  if (SETUP.includes(view)) renderSetup();
  if (view === 'dress') renderDress();
  renderRound();
  renderEnd();
  renderStore();
  if (view === 'play' && game.task) drawSum();
}

function renderSetup() {
  const texts = t();
  $('newName').placeholder = texts.kidName;
  setLabel('newName', texts.nameQ);
  $('nameOk').textContent = texts.onward;
  $('nameP').textContent = texts.nameP;
  /* on a new device; a further kid can be cancelled instead */
  $('haveFile').hidden = kidBefore !== null;
  $('haveFile').textContent = texts.haveFile;
  $('cancelKid').hidden = kidBefore === null;
  $('cancelKid').textContent = texts.impNo;
  $('toName').textContent = $('toAge').textContent = texts.back;
  $('ageL').innerHTML = texts.ages
    .map((age, i) => `<button data-a="${i}"><b>${age}</b>${texts.ageN[i]}</button>`)
    .join('');
  $('themeL').innerHTML = themeButtons();
}

function renderTopBar() {
  const texts = t(),
    german = save.lang === 'de',
    playing = game.view === 'play';
  /* everywhere except in a round, whose tasks are in one language */
  $('lang').hidden = ['play', 'end'].includes(game.view);
  $('lang').textContent = german ? 'EN' : 'DE';
  setLabel('lang', german ? 'Switch to English' : 'Auf Deutsch umschalten');

  /* questions are read aloud in the picture games only */
  $('vox').hidden = !(playing && isPictureGame() && speech && save.snd);
  setLabel('vox', texts.voxL);
  setPressed('vox', save.voice);
  showIf('voxOff', !save.voice);

  /* coloured syllables, for reading only */
  $('silb').hidden = !(playing && isReading());
  $('silb').innerHTML =
    `<span class="bunt">${silben({ de: 'Sil|ben', en: 'Syl|la|bles' }[save.lang])}</span>`;
  setLabel('silb', texts.silb);
  setPressed('silb', save.silb);

  const music = save.snd && save.music;
  setLabel('mus', texts.music);
  setPressed('mus', music);
  showIf('musOff', !music);
  setPressed('snd', save.snd);
  showIf('wave', save.snd);
  showIf('mute', !save.snd);

  setLabel('full', texts.full);
  /* inside the menu the house becomes an arrow, one step back */
  const back = game.view === 'menu';
  setLabel('home', back ? texts.back : texts.other);
  showIf('house', !back);
  showIf('arrow', back);
  setLabel('snd', texts.sound);
  $('pad').querySelector('.del')?.setAttribute('aria-label', texts.del);
}

/* ---------- the menu ---------- */

/* It asks one thing at a time: the topic, the exercise, the level. A step with one answer is left out. */
function menuSteps() {
  const steps = [];
  if (ageGroup().topics.length > 1) steps.push('topics');
  if (exercisesOf(currentTopic()).length > 1) steps.push('exercises');
  return [...steps, 'levels'];
}

const menuStep = () => (menuSteps().includes(game.menuStep) ? game.menuStep : menuSteps()[0]);
const isMenuHome = () => menuStep() === menuSteps()[0];

function showMenu(step = 'topics') {
  game.menuStep = step;
  showScreen('menu');
}

/* by: 1 is one step on, -1 one step back */
function moveInMenu(by) {
  const steps = menuSteps();
  showMenu(steps[steps.indexOf(menuStep()) + by]);
  $('panel').scrollTop = 0;
  $('title').focus({ preventScroll: true });
}

function menuTitle() {
  const texts = t(),
    topic = currentTopic();
  if (game.view !== 'menu' || isMenuHome()) return texts.title;
  if (menuStep() === 'levels' && topic === MATH) return texts.ops[currentSumKind()];
  if (menuStep() === 'levels' && topic === GRAMMAR) return texts.modes[save.mode][0];
  return texts.topics[topic];
}

function renderMenu() {
  const texts = t(),
    step = menuStep(),
    home = isMenuHome(),
    grammar = currentTopic() === GRAMMAR;
  $('topics').hidden = step !== 'topics';
  $('ops').hidden = step !== 'exercises';
  $('lv').hidden = step !== 'levels';
  if (step === 'topics') renderTopics();
  if (step === 'exercises') renderExercises();
  if (step === 'levels') renderLevels();

  /* the youngest have only levels, and they cannot read yet */
  $('what').hidden = home && step === 'levels';
  $('what').textContent =
    step === 'levels' && grammar ? texts.modes[save.mode][1] : texts.menuAsk[step];

  $('world').hidden = !(game.view === 'menu' && home) && game.view !== 'dress';
  showPlaceName();
  setLabel('wPrev', texts.prev);
  setLabel('wNext', texts.nxt);

  $('dressB').hidden = $('twoB').hidden = $('parB').hidden = !home;
  $('dressT').textContent = texts.mine;
  $('dressB').firstChild.innerHTML = currentTheme().hero(save, -1);
  $('twoB').textContent = save.two && otherKids().length ? texts.twoWith(playerName(1)) : texts.two;
  setPressed('twoB', save.two);
  $('sheetB').hidden = home || !grammar;
  $('sheetB').textContent = texts.sheet;
  $('sheetDe').hidden = save.lang !== 'de';
  $('sheetEn').hidden = save.lang !== 'en';
  $('sheetOk').textContent = texts.back;
  $('parB').textContent = $('whoPar').textContent = texts.par;
}

/* a card shows below its name how much is solved */
const solvedBar = exercises =>
  `<i class="bar"><b style="width:${solvedShare(exercises) * 100}%"></b></i>`;

const topicIcon = topic =>
  ({
    [MATH]:
      '<svg viewBox="0 0 60 40" aria-hidden="true"><text x="30" y="32" text-anchor="middle">1+2</text></svg>',
    [READING]: BOOK_ICON,
    [FIRST_GAMES]: littleIcon('a', 1),
    [PRESCHOOL]: littleIcon('b', 2),
    [GRAMMAR]:
      '<svg viewBox="0 0 60 40" aria-hidden="true"><path d="M8 2H52Q58 2 58 8V24Q58 30 52 30H26L16 39V30H8Q2 30 2 24V8Q2 2 8 2Z" style="fill:var(--acc)"/><text x="30" y="23" text-anchor="middle" class="small">' +
      { de: 'der', en: 'the' }[save.lang] +
      '</text></svg>',
  })[topic];

function renderTopics() {
  $('topics').innerHTML = ageGroup()
    .topics.map(
      topic =>
        `<button data-t="${topic}">${topicIcon(topic)}<span>${t().topics[topic]}</span>${solvedBar(exercisesOf(topic))}</button>`,
    )
    .join('');
}

/* the kinds of sums, or the ways to practise grammar */
function renderExercises() {
  const texts = t(),
    grammar = currentTopic() === GRAMMAR,
    exercises = exercisesOf(currentTopic());
  $('ops').className = grammar ? 'modes' : '';
  /* plus, minus, times and divide have a sign; then come the mix, the missing number, the stories and comparing */
  const signs = [...texts.op, '+−', '?', BOOK_ICON, '&lt;&gt;'];
  $('ops').innerHTML = exercises
    .map((exercise, i) => {
      const number = grammar ? i : exercise,
        [big, small] = grammar ? texts.modes[i] : [signs[number], texts.ops[number]];
      return `<button data-o="${number}"><b>${big}</b><span>${small}</span>${solvedBar([exercise])}</button>`;
    })
    .join('');
}

/* [big text or picture, name] of every level of an exercise */
function levelLabels(exercise) {
  const texts = t();
  switch (currentTopic()) {
    case GRAMMAR:
      return grammarOf(exercise).levels(save.mode);
    case READING:
      return texts.rlv;
    case MATH:
      return texts.lv[exercise]
        .slice(0, levelCount(exercise))
        .map((name, i) => [levelExample(i), name]);
    default:
      return texts.plv[exercise].map((name, i) => [littleIcon(exercise, i, save.theme), name]);
  }
}

function renderLevels() {
  const texts = t(),
    exercise = currentExercise(),
    labels = levelLabels(exercise),
    stars = i => save.done[exercise + '-' + i];
  /* the one to play next glows */
  const nextUp = labels.findIndex((_, i) => isLevelOpen(exercise, i) && !stars(i));
  $('lv').className = { [READING]: 'words', [GRAMMAR]: 'four' }[currentTopic()] || '';
  $('lv').innerHTML = labels
    .map(([big, name], i) => {
      if (!isLevelOpen(exercise, i))
        return `<button data-l="${i}" aria-disabled="true" aria-description="${texts.locked}"><b>${big}</b>${name}${LOCK_ICON}</button>`;
      const won = stars(i) ? `<span class="st">${STAR_ICON.repeat(stars(i))}</span>` : '';
      const times = timesDone(exercise + '-' + i),
        medal = times ? `<span class="md">${medalPic(times, texts.timesDone(times))}</span>` : '';
      return `<button data-l="${i}" class="${i === nextUp ? 'next' : ''}"><b>${big}</b>${name}${medal}${won}</button>`;
    })
    .join('');
}

const kidButton = (id, picture, name) =>
  `<button data-k="${id}"><svg viewBox="-135 -250 260 255" aria-hidden="true">${picture}</svg>${esc(name)}</button>`;

/* who plays, who is player 2, and the button in the menu to change that */
function renderKidButtons() {
  const texts = t(),
    buttonOf = kid => kidButton(kid.id, dressedHero(saveOfKid(kid)), kidName(kid));
  $('kidB').hidden = game.view !== 'menu' || !isMenuHome() || kids.list.length < 2;
  setLabel('kidB', texts.swap + ': ' + kidName());
  $('kidB').firstChild.innerHTML = dressedHero(save);
  $('kidB').lastChild.textContent = kidName();
  if (game.view === 'who') $('whoL').innerHTML = kids.list.map(buttonOf).join('');
  if (game.view === 'mate')
    $('mateL').innerHTML =
      otherKids().map(buttonOf).join('') + kidButton(GUEST, dressedHero(guestSave()), texts.guest);
}

/* a unicorn needs room for its horn */
const heroBox = () => (save.theme === 'uni' ? '-135 -250 260 255' : '-135 -210 260 215');

const extraBox = ({ eye }) => (eye ? '-48 -30 96 60' : '-46 -28 92 88');

/* a tap on it tells how to get it */
const LOCKED = 'aria-disabled="true"';

/* One group at a time, so the animal on stage stays in sight. The tabs show what is worn now. */
function renderDressTabs() {
  const theme = currentTheme(),
    extra = EXTRAS[Math.max(0, save.extra)],
    [hatBox, hat] = theme.hat(Math.max(0, save.hat) % theme.hats),
    svg = (box, picture) => `<svg viewBox="${box}" aria-hidden="true">${picture}</svg>`,
    icons = [
      svg(heroBox(), theme.hero(save, -1)),
      '<i class="wheel"></i>',
      svg(hatBox, hat),
      svg(extraBox(extra), extra.pic),
    ];
  $('dressTabs').innerHTML = icons
    .map(
      (icon, i) =>
        `<button data-p="${i}" aria-label="${t().dressParts[i]}" aria-pressed="${i === game.dressPart}">${icon}</button>`,
    )
    .join('');
  [...$('dressParts').children].forEach((part, i) =>
    part.classList.toggle('on', i === game.dressPart),
  );
}

function renderDress() {
  const texts = t(),
    theme = currentTheme();
  renderDressTabs();
  $('themeD').innerHTML = themeButtons();

  const viewBox = heroBox();
  $('dinos').innerHTML = HERO.map((_, i) => {
    const open = i < save.dinos;
    return `<button data-d="${i}" aria-label="${open ? theme.name(i) : '?'}" aria-pressed="${save.dino === i}" ${open ? '' : LOCKED}><svg viewBox="${viewBox}">${theme.hero(save, -1, i)}</svg></button>`;
  }).join('');

  const secret = [
    '-46 -62 92 74',
    '<text y="0" text-anchor="middle" font-size="46" font-weight="800" style="fill:var(--faint)">?</text>',
  ];
  $('cols').innerHTML = theme
    .dyes(save)
    .map((dye, i) => {
      if (!dye)
        return `<button data-c="${i}" aria-label="?" aria-disabled="true"><svg viewBox="${secret[0]}">${secret[1]}</svg></button>`;
      const [name, chosen, background, moving] = dye;
      return `<button class="${moving ? 'moving' : ''}" data-c="${i}" aria-label="${name}" aria-pressed="${chosen}" style="background-image:${background.startsWith('#') ? 'none' : background};background-color:${background.startsWith('#') ? background : 'transparent'}"></button>`;
    })
    .join('');

  $('hats').innerHTML = [...Array(theme.hats).keys()]
    .map(i => {
      const open = i < save.hats,
        worn = save.hat >= 0 && save.hat % theme.hats === i,
        [box, picture] = open ? theme.hat(i) : secret;
      return `<button data-h="${i}" aria-label="${open ? texts.hatN(i + 1) : '?'}" aria-pressed="${worn}" ${open ? '' : LOCKED}><svg viewBox="${box}">${picture}</svg></button>`;
    })
    .join('');

  $('extras').innerHTML = EXTRAS.map((extra, i) => {
    const open = i < save.extras,
      box = open ? extraBox(extra) : secret[0];
    return `<button data-e="${i}" aria-label="${open ? texts.extras[i] : '?'}" aria-pressed="${save.extra === i}" ${open ? '' : LOCKED}><svg viewBox="${box}">${open ? extra.pic : secret[1]}</svg></button>`;
  }).join('');
}

const PLAYER_COLOURS = ['#b8330f', '#1f5fc0'];
const solvedBy = player => game.solvedBy.filter(p => p === player).length;

/* progress and, with two players, the score */
function renderRound() {
  const texts = t(),
    theme = currentTheme();
  $('hintB').textContent = texts.hint;
  setLabel('readB', texts.read);
  $('duo').hidden = game.view !== 'play' || !game.twoPlayers;
  [...$('duo').children].forEach((label, i) => {
    label.textContent = `${playerName(i)}: ${solvedBy(i)}`;
    label.className = i === game.turn ? 'on' : '';
  });
  $('prog').innerHTML = [...Array(ROUND_LENGTH).keys()]
    .map(i => {
      const solved = i < game.solved;
      const colour = solved && game.twoPlayers ? PLAYER_COLOURS[game.solvedBy[i]] : theme.color(i);
      return theme.mark(solved, colour);
    })
    .join('');
}

/* how often this level is done, and how far it is to the next medal */
function renderMedal() {
  const texts = t(),
    times = timesDone(game.exercise + '-' + game.level),
    next = medalOf(times) + 1,
    toGo = MEDALS[next] && texts.toMedal(MEDALS[next].from - times, texts.medals[next]);
  $('endM').innerHTML =
    medalPic(times, '') + `<span>${texts.timesDone(times)}${toGo ? `<br />${toGo}` : ''}</span>`;
}

function renderEnd() {
  const texts = t(),
    { newAnimal, foundPlace, twoPlayers } = game;
  $('endS').hidden = twoPlayers;
  setLabel('endS', texts.stars(game.stars));
  /* drawn only once, so the stars do not pop up again */
  if (game.view !== 'end') $('endS').innerHTML = '';
  else if (!$('endS').children.length)
    $('endS').innerHTML = [0, 1, 2]
      .map(i => STAR_ICON.replace('<svg', `<svg class="${i < game.stars ? '' : 'dim'}"`))
      .join('');

  if (game.view === 'end') renderMedal();

  const news = [];
  if (game.newExtra >= 0) news.push(texts.extraNew(texts.extras[game.newExtra]));
  if (twoPlayers) news.push(texts.score(playerName(0), solvedBy(0), playerName(1), solvedBy(1)));
  if (!twoPlayers && !newAnimal && !foundPlace && game.newExtra < 0)
    news.push(texts.noHat(save.total));
  if (foundPlace) news.push(texts.worldNew(texts.worlds[game.nextPlace]));
  if (game.olderNow) news.push(texts.up(texts.ageN[save.age]));
  $('endT').textContent = texts.endT;
  $('endP').textContent = news.join(' ');
  $('endP').hidden = !news.length;

  const setText = (id, text) => ($(id).querySelector('span').textContent = text);
  $('nextL').hidden = game.level + 1 >= levelCount(game.exercise);
  setText('nextL', texts.nextL);
  setText('again', texts.again);
  setText('other', texts.levels);

  /* the prize: a tap plays as the new animal; the card stays, so the buttons below do not move */
  $('tryB').hidden = !newAnimal;
  if (!newAnimal) return;
  const name = currentTheme().name(newAnimal),
    [picture, label] = $('tryB').children;
  picture.setAttribute('viewBox', heroBox());
  picture.innerHTML = currentTheme().hero(save, -1, newAnimal);
  label.firstChild.textContent = texts.newDino(name);
  label.lastChild.textContent = texts.tryD(name);
  label.lastChild.hidden = $('tryB').disabled = save.dino === newAnimal;
}

/* with several kids the game opens with the question who plays; the parents' page may have switched the profile */
const openStartScreen = () => (save.asked ? showMenu() : openSetup());

function openFirstScreen() {
  if (kids.list.length > 1) showScreen('who');
  else openStartScreen();
}

/* the kid that was chosen when a parent added another one; the steps then lead back to the parents' page */
let kidBefore = null;

function openSetup() {
  $('newName').value = currentKid().name;
  showScreen('name');
  /* on a phone this would open the keyboard over the page */
  if (matchMedia('(pointer: fine)').matches) $('newName').focus({ preventScroll: true });
}

const setAge = i => {
  save.age = i;
  save.topic = AGES[i].topics[0];
  save.grown = true;
  saveProfile();
};
