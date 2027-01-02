/* A round of eight tasks, from the start to the reward. */

function nextTask() {
  if (game.solved >= ROUND_LENGTH) return finishRound();
  const again = game.missedSums.findIndex(q => q.due <= game.solved);
  game.task = isChoiceTask()
    ? game.tasks[game.solved]
    : again < 0
      ? makeSum(game.exercise, game.level)
      : game.missedSums.splice(again, 1)[0];
  game.typed = '';
  game.misses = 0;
  game.helped = false;
  game.mode = 'walk';
  stopSpeech();
  if (game.twoPlayers) {
    if (game.solved) game.turn = 1 - game.solvedBy[game.solved - 1];
    showTurn();
  }
  stillToWalk = reducedMotion ? 0 : Math.max(420, sceneWidth - heroX());
  $('hint').hidden = true;
  addNest(game.solved);
  if (isChoiceTask()) drawTask();
  say(game.twoPlayers ? t().turn(playerName(game.turn)) : '', 3);
  drawSum();
  if (game.solved === ROUND_LENGTH - 1) say(t().gold, 3);
}

function showTurn() {
  if (game.turn) {
    const b = secondKid() ? saveOfKid(secondKid()) : guestSave();
    setHero(themeOf(b) === currentTheme() ? currentTheme().differ(b, save) : b);
  } else setHero();
  renderScreen();
}

function leaveRound() {
  stopSpeech();
  if (game.mode === 'party') setPlace(game.nextPlace);
  setHero();
}

function startRound(op, l) {
  clearScene();
  leaveRound();
  saveProfile();
  Object.assign(game, {
    exercise: op,
    level: l,
    solved: 0,
    usedSums: [],
    missedSums: [],
    newAnimal: 0,
    newExtra: -1,
    olderNow: false,
    withoutHelp: 0,
    stars: 0,
    hatEgg: randomInt(2, 5),
    task: null,
    twoPlayers: save.two,
    turn: 0,
    solvedBy: [],
  });
  if (isChoiceTask())
    game.tasks = (
      isGrammar()
        ? grammarOf(op).tasks(+op[1], l)
        : isPictureGame()
          ? littleTasks(op, l, save.lang, ROUND_LENGTH, save.theme)
          : isComparing()
            ? compareTasks(l)
            : readingTasks(l, languageOf(op))
    ).map(q => ({ ...q, k: op + '-' + l }));
  showScreen('play');
  if (!isChoiceTask()) $('sum').focus({ preventScroll: true });
  nextTask();
  tone(440, 0, 0.1);
  tone(660, 0.1, 0.15);
}

function openMenu(step) {
  clearScene();
  leaveRound();
  saveProfile();
  game.mode = 'idle';
  game.solved = 0;
  say('');
  showMenu(step);
}

/* counted as soon as the last egg hatches, so going home early loses nothing */
function giveReward() {
  const key = game.exercise + '-' + game.level,
    was = isAgeSolved(),
    more = !save.done[key] && save.worlds < PLACE_COUNT;
  if (more) save.worlds++;
  game.stars = game.twoPlayers
    ? 0
    : game.withoutHelp >= ROUND_LENGTH - 1
      ? 3
      : game.withoutHelp >= ROUND_LENGTH - 3
        ? 2
        : 1;
  save.times[key] = timesDone(key) + 1;
  /* every medal after the first brings something new to wear */
  const medal = medalOf(save.times[key]);
  if (medal > 0 && medal > medalOf(save.times[key] - 1) && save.extras < EXTRAS.length)
    game.newExtra = save.extras++;
  save.done[key] = Math.max(save.done[key] || 1, game.stars);
  if (!was && isAgeSolved()) {
    save.age++;
    save.grown = true;
    game.olderNow = true;
    save.topic = ageGroup().topics[0];
  }
  game.foundPlace = more && !save.open;
  game.nextPlace = game.foundPlace ? save.worlds - 1 : (save.world + 1) % openPlaces();
  if (save.dinos < HERO.length)
    game.newAnimal =
      save.dinos++; /* the kid keeps the chosen dinosaur and can switch with a button */
  saveProfile();
}

function finishRound() {
  game.mode = 'party';
  if (game.nextPlace !== save.world) showNextPlace(game.nextPlace);
  wearHat();
  if (game.newExtra >= 0 && !game.twoPlayers) {
    save.extra = game.newExtra;
    setHero();
  }
  saveProfile();
  say('');
  showScreen('end');
  $('endT').focus({ preventScroll: true });
  [523, 523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.14, 0.25));
  throwConfetti(
    sceneWidth / 2,
    200,
    50,
    DINO_BABIES.map((_, i) => currentTheme().color(i)),
  );
}

function hatchEgg(pause = 1.7) {
  game.mode = 'hatch';
  waitLeft = pause;
  const i = game.solved++;
  save.total++;
  if (game.twoPlayers) game.solvedBy.push(game.turn);
  else recordAnswer(game.task, !game.helped);
  stopSpeech();
  saveProfile();
  $('hint').hidden = true;
  currentNest.egg.innerHTML = currentTheme().open(i);
  const m = currentTheme(),
    fresh = save.hats < m.hats,
    hat = i === game.hatEgg ? (fresh ? save.hats++ : randomInt(0, m.hats - 1)) : -1,
    who = i === ROUND_LENGTH - 1 && save.dinos < HERO.length ? save.dinos : undefined;
  addBaby(i, eggX(), who, hat);
  if (!game.helped) game.withoutHelp++;
  if (i === ROUND_LENGTH - 1) giveReward();
  saveProfile();
  if (hat >= 0 && fresh) {
    waitLeft = Math.max(waitLeft, 2.8);
    flyingHat = { i: hat, t: 0, e: addToScene('bits', themeOf(heroOwner).loose(hat)) };
  }
  if (i === ROUND_LENGTH - 1) waitLeft = Math.max(waitLeft, 2.4);
  throwConfetti(eggX(), GROUND_Y - 50 + groundOffset(eggX()), 22, [...m.crumbs, m.color(i)]);
  jump = 1;
  playRight();
  renderScreen();
  say(flyingHat ? t().hat : `${randomItem(t().yes)} ${m.babyName(i, who)}`);
}
