/* The moving scene above the panel: the place, the animal of the kid, eggs, babies and confetti. */

const scene = $('scene');

scene.innerHTML = `<defs><linearGradient id="sky" x2="0" y2="1"><stop id="sk0" offset=".64"/><stop id="sk1" offset=".93"/></linearGradient>${flowGradients()}</defs>
<rect y="-900" width="4000" height="${SCENE_HEIGHT + 900}" fill="url(#sky)"/><circle id="sunC" cy="120" r="46"/><g id="far"></g><g id="ptero"></g><g id="mid"></g><g id="gnd"></g><g id="peek"></g>
<g id="nests"></g><g id="dinoS"></g><g id="row0"></g><g id="row1"></g><g id="dino"></g><g id="bits"></g><g id="wx"></g><g id="front"></g>`;

$('dinoS').innerHTML = '<ellipse rx="78" ry="9" fill="#2b1c40" opacity=".28"/>';

let sceneWidth = 800;

const fitScene = () => {
  const r = $('stage').getBoundingClientRect();
  if (!r.height) return;
  sceneWidth = Math.min(3000, Math.max(690, (SCENE_HEIGHT * r.width) / r.height));
  const h = Math.max(SCENE_HEIGHT, (sceneWidth * r.height) / r.width);
  /* on tall screens with a title the ground moves up a little, clear of the place name */
  const roomy = [...TITLED, 'dress'].includes(game.view),
    lower = roomy ? Math.min(75, 12 + (h - SCENE_HEIGHT) * 0.6) : 0;
  scene.setAttribute('viewBox', `0 ${SCENE_HEIGHT - h + lower} ${sceneWidth} ${h}`);
  scene.setAttribute('preserveAspectRatio', 'xMidYMax slice');
  $('sunC').setAttribute('cx', sceneWidth * 0.2);
};

const sceneObserver = new ResizeObserver(fitScene);

const moveTo = (e, x, y, o = '') =>
  e.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) ${o}`);

const addToScene = (p, html) => {
  const e = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  e.innerHTML = html;
  $(p).append(e);
  return e;
};

const findLegs = e =>
  [...e.querySelectorAll('.lg')].map(e => ({
    e,
    x: +e.dataset.x,
    s: +e.dataset.s,
    p: e.dataset.p,
  }));

const moveLegs = (l, ph, on, k) => {
  const r = on ? Math.sin(ph) * k : 0;
  for (const g of l) moveTo(g.e, g.x, 0, `rotate(${(r * g.s).toFixed(1)} 0 -${g.p})`);
};

/* who has wings flies; data-p is the shoulder, data-r how far the wing swings */
const findWings = e => [...e.querySelectorAll('.wing')];
const flap = (wings, clock) => {
  const up = reducedMotion ? 0 : 0.5 + 0.5 * Math.sin(clock * 7);
  for (const wing of wings)
    wing.setAttribute('transform', `rotate(${(wing.dataset.r * up).toFixed(1)} ${wing.dataset.p})`);
};
const hover = clock => 1 + (reducedMotion ? 0 : Math.sin(clock * 2.4) * 0.25);
const trailLegs = (legs, clock) => {
  const swing = reducedMotion ? 0 : Math.sin(clock * 3) * 5;
  for (const g of legs) moveTo(g.e, g.x, 0, `rotate(${(22 + swing * g.s).toFixed(1)} 0 -${g.p})`);
};

let place = DINO_PLACES[0];
let weather = [];

/* at the end of a round the next place shows at the right edge of the scene */
let peekOffset = 0;

function showNextPlace(i) {
  const w = { ...currentTheme().worlds[i], amp: place.amp, f: place.f },
    l = sceneWidth * 0.7; /* same hills as here, so the ground meets */
  $('peek').innerHTML =
    `<defs><linearGradient id="sky2" x2="0" y2="1"><stop offset=".64" stop-color="${w.sky[0]}"/><stop offset=".93" stop-color="${w.sky[1]}"/></linearGradient><clipPath id="peekC"><path d="M${l + 50} -900C${l + 20} -500 ${l + 90} -200 ${l + 30} 60S${l + 70} 260 ${l} ${SCENE_HEIGHT + 160}H4000V-900Z"/></clipPath></defs>
<g clip-path="url(#peekC)"><rect y="-900" width="4000" height="${SCENE_HEIGHT + 900}" fill="url(#sky2)"/>${['far', 'mid'].map(k => `<g transform="translate(${l} 0)">${w[k](w)}</g>`).join('')}<g transform="translate(${(-(walked % PLACE_WIDTH)).toFixed(1)} 0)">${repeated(w.gnd(w))}</g></g>
<path d="M${l + 50} -900C${l + 20} -500 ${l + 90} -200 ${l + 30} 60S${l + 70} 260 ${l} ${SCENE_HEIGHT + 160}" fill="none" stroke="#fff6dc" stroke-width="7"/>`;
  peekOffset = reducedMotion ? 0 : sceneWidth * 0.32;
}

/* the icon in the tab, on the home screen and when installing */
function showLogo(logo) {
  for (const rel in logo) {
    const link = document.querySelector(`link[rel=${rel}]`);
    if (link.getAttribute('href') !== logo[rel]) link.setAttribute('href', logo[rel]);
  }
}

/* the parents' page and the cheat sheet have no sky */
const tellTopColor = () =>
  NATIVE?.topColor(['parents', 'sheet'].includes(game.view) ? currentTheme().deep : place.sky[0]);

function setPlace(i) {
  const m = currentTheme();
  save.world = (i + openPlaces()) % openPlaces();
  place = m.worlds[save.world];
  $('peek').innerHTML = '';
  document.documentElement.classList.toggle('uni', save.theme === 'uni');
  document.querySelector('meta[name=theme-color]').content = m.deep;
  showLogo(logoOf(m));
  tellTopColor();
  $('ptero').innerHTML = m.sky;
  for (const k of ['far', 'mid', 'gnd', 'front']) $(k).innerHTML = repeated(place[k](place));
  $('sk0').setAttribute('stop-color', place.sky[0]);
  $('sk1').setAttribute('stop-color', place.sky[1]);
  $('sunC').setAttribute('fill', place.sun);
  $('title').style.color = place.h1;
  $('title').style.textShadow = [
    [3, 0],
    [-3, 0],
    [0, 3],
    [0, -3],
    [2, 2],
    [-2, 2],
    [2, -2],
    [-2, -2],
  ]
    .map(([x, y]) => `${x}px ${y}px 0 ${m.rim(save.world)}`)
    .join();
  $('ptero').setAttribute('fill', save.world === 4 ? '#0f1038' : '#7d4a63');
  $('wx').innerHTML = '';
  weather = [];
  if (place.wx && !reducedMotion)
    for (let k = 0; k < 30; k++) {
      const snow = place.wx === 'snow',
        e = addToScene(
          'wx',
          `<circle r="${snow ? 2 + (k % 4) : 4}" fill="${snow ? '#fff' : '#fff28a'}"/>`,
        );
      weather.push({
        e,
        x: randomInt(0, 3000),
        y: randomInt(snow ? -300 : 120, SCENE_HEIGHT),
        v: randomInt(30, 70),
        p: randomInt(0, 60) / 10,
      });
    }
  showPlaceName();
}

function showPlaceName() {
  const n = openPlaces();
  $('wName').innerHTML =
    t().worlds[save.world] +
    `<span class="dots" role="img" aria-label="${t().placeN(save.world + 1, PLACE_COUNT, n)}">${DINO_PLACES.map((_, i) => `<i class="${i === save.world ? 'on' : i < n ? '' : 'shut'}"></i>`).join('')}</span>`;
  $('wPrev').hidden = $('wNext').hidden = n < 2;
}

const groundOffset = x => hillHeight(place, x + walked);
const groundTilt = x => Math.atan(hillSlope(place, x + walked)) * 57.3 * 0.8;

/* the round that is being played; the exercises are explained in ages.js */
const game = {
  stars: 0,
  view: 'menu',
  menuStep: 'topics',
  dressPart: 0,
  mode: 'idle',
  exercise: 0,
  level: 0,
  solved: 0,
  task: null,
  typed: '',
  misses: 0,
  usedSums: [],
  missedSums: [],
  newAnimal: 0,
  newExtra: -1,
  hatEgg: 3,
  helped: false,
  twoPlayers: false,
  turn: 0,
  solvedBy: [],
  tasks: [],
  tapped: 0,
};

const isComparing = () => game.exercise === COMPARE;
const isChoiceTask = () => typeof game.exercise === 'string' || isComparing();
const isGrammar = () => isGrammarKey(String(game.exercise));
const isReading = () => isReadingKey(game.exercise);
const isPictureGame = () => game.exercise === 'a' || game.exercise === 'b';
let walked = 0;
let stillToWalk = 0;
let waitLeft = 0;
let stride = 0;
let jump = 0;
let wobble = 0;
let lastFrame = 0;
let currentNest = null;
let nests = [];
let babies = [];
let confetti = [];
let sayTime = 0;
let heroLegs = [];
let heroWings = [];
let heroHeight = 0; /* above the ground */
let heroReach = { back: 130, front: 120 };
let flyingHat = null;
const heroX = () => Math.min(sceneWidth - 250, Math.max(sceneWidth * 0.5, 440));
const eggX = () => heroX() + 187;

/* whose animal is on stage */
let heroOwner = save;

function setHero(s = save, hat = s.hat) {
  heroOwner = s;
  $('dino').innerHTML = themeOf(s).hero(s, hat, s.dino, s.extra);
  heroLegs = findLegs($('dino'));
  heroWings = findWings($('dino'));
  const box = $('dino').getBBox();
  if (box.width) heroReach = { back: -box.x + 10, front: box.x + box.width + 10 };
}

/* a found hat sails from the baby to the player's animal */
function wearHat() {
  if (!flyingHat) return;
  const i = flyingHat.i;
  flyingHat.e.remove();
  flyingHat = null;
  if (!(game.twoPlayers && game.turn)) {
    save.hat = i;
    saveProfile();
  }
  setHero(heroOwner, i); /* player 2 only tries it on */
  jump = 1;
  tone(784, 0, 0.12);
  tone(1175, 0.1, 0.25);
}

const say = (s, ms = 0) => {
  $('say').textContent = s;
  $('say').hidden = !s;
  sayTime = ms;
};

function addNest(i) {
  const e = addToScene('nests', currentTheme().egg(i));
  currentNest = { e, egg: e.querySelector('.egg'), x: 0 };
  nests.push(currentNest);
  while (nests.length > 2) nests.shift().e.remove();
}

/* h: the number of a new animal for the kid, if one hatches */
function addBaby(i, x, h, hat = -1) {
  const e = addToScene('row' + (i % 2), '<g>' + currentTheme().baby(i, h, hat) + '</g>');
  babies.push({ e, l: findLegs(e), wings: findWings(e), x, i });
}

const clearScene = () => {
  wearHat();
  nests.forEach(n => n.e.remove());
  babies.forEach(b => b.e.remove());
  confetti.forEach(b => b.e.remove());
  nests = [];
  babies = [];
  confetti = [];
  currentNest = null;
};

function throwConfetti(x, y, n, cols) {
  if (reducedMotion) return;
  for (let i = 0; i < n; i++) {
    const e = addToScene('bits', currentTheme().bit(randomItem(cols)));
    confetti.push({
      e,
      x,
      y,
      vx: randomInt(-220, 220),
      vy: randomInt(-460, -150),
      r: randomInt(0, 360),
      life: 1.8,
    });
  }
}

/* ---------- animation ---------- */

/* times are in seconds: delta since the last frame, clock since the page was opened */
function frame(now) {
  const delta = Math.min(0.05, (now - lastFrame) / 1000 || 0),
    clock = now / 1000;
  lastFrame = now;
  const walking = game.mode === 'walk' || (game.mode === 'idle' && !reducedMotion);
  if (walking) walkOn(delta);
  if (currentNest) currentNest.x = eggX() + (game.mode === 'walk' ? stillToWalk : 0);
  if (game.mode === 'hatch') {
    waitLeft -= delta;
    /* let the answer be said to its end, but not for ever */
    const talking = game.task.tell && isTalking() && waitLeft >= -3;
    if (waitLeft <= 0 && !talking) nextTask();
  }
  if (sayTime > 0) {
    sayTime -= delta;
    if (sayTime <= 0) say('');
  }
  moveLandscape(delta);
  moveHero(delta, clock, walking);
  moveNests(delta, now);
  babies.forEach((baby, i) => moveBaby(baby, i, delta, clock, walking));
  if (flyingHat) moveFlyingHat(delta);
  moveConfetti(delta);
  moveSky(clock);
  moveWeather(delta, clock);
  requestAnimationFrame(frame);
}

function walkOn(delta) {
  const toEgg = game.mode === 'walk',
    step = toEgg ? Math.min(stillToWalk, 340 * delta) : 70 * delta;
  walked += step;
  stride += delta * (toEgg ? 13 : 5);
  stillToWalk -= step;
  for (const nest of nests) if (nest !== currentNest) nest.x -= step;
  if (toEgg && stillToWalk <= 0.01) {
    game.mode = 'ask';
    drawSum();
    if (!game.solved && !game.twoPlayers) say(firstWords());
  }
}

function firstWords() {
  if (isGrammar()) return t().cgo;
  if (isPictureGame()) return t().pgo;
  if (isComparing()) return t().go;
  return isChoiceTask() ? t().rgo : t().go;
}

/* the further away, the slower */
const LAYER_SPEED = { far: 0.08, mid: 0.35, gnd: 1, front: 1.4 };

function moveLandscape(delta) {
  for (const layer in LAYER_SPEED)
    moveTo($(layer), -((walked * LAYER_SPEED[layer]) % PLACE_WIDTH), 0);
  if (peekOffset > 0.5) {
    peekOffset *= Math.exp(-delta * 2.5);
    moveTo($('peek'), peekOffset, 0);
  }
}

const isParty = () => game.mode === 'party';
/* the baby dance follows this beat */
const beatAt = clock => clock * 7;
const heroPlace = () => (isParty() ? sceneWidth * 0.5 : heroX());

function moveHero(delta, clock, walking) {
  const x = heroPlace();
  jump = Math.max(0, jump - delta * 1.9);
  const flying = heroWings.length > 0;
  let height = flying ? 36 * hover(clock) : 0;
  if (!reducedMotion) {
    height += Math.sin(jump * Math.PI) * (flying ? 45 : 62);
    if (isParty()) height += Math.abs(Math.sin(beatAt(clock) * 0.6)) * 18;
  }
  heroHeight = height;
  const bob = walking && !flying ? Math.abs(Math.sin(stride)) * 4 : 0,
    sway = walking ? Math.sin(stride) * 1.5 : 0;
  moveTo(
    $('dinoS'),
    x - 10,
    GROUND_Y + 3 + groundOffset(x),
    `scale(${Math.max(0.25, 1 - height / 140)} 1)`,
  );
  moveTo(
    $('dino'),
    x,
    GROUND_Y + groundOffset(x) - height - bob,
    `rotate(${(groundTilt(x) + sway).toFixed(2)})`,
  );
  if (flying) {
    trailLegs(heroLegs, clock);
    flap(heroWings, clock);
  } else moveLegs(heroLegs, stride, walking, 24);
  const tail = $('dino').querySelector('.tail');
  if (tail && !reducedMotion)
    tail.setAttribute('transform', `rotate(${(Math.sin(clock * 2.2) * 5).toFixed(1)} -72 -96)`);
}

function moveNests(delta, now) {
  for (const { e, x } of nests)
    moveTo(e, x, GROUND_Y + 8 + groundOffset(x), `rotate(${groundTilt(x).toFixed(1)})`);
  if (!currentNest || isParty()) return;
  /* the egg shakes after a wrong answer and rocks gently while it waits */
  wobble = Math.max(0, wobble - delta * 1.6);
  let turn = 0;
  if (!reducedMotion) {
    turn = Math.sin(now / 55) * wobble * 13;
    if (game.mode === 'ask') turn += Math.sin(now / 300) * 2.5;
  }
  currentNest.egg.setAttribute('transform', `rotate(${turn.toFixed(2)})`);
}

/* how far a baby reaches to the left and to the right */
const BABY_REACH = { back: 74, front: 62 };
const BABY_WIDTH = BABY_REACH.back + BABY_REACH.front;

/* Where a baby belongs and its size: in a row behind the hero, at the party on both sides.
   They keep clear of the hero, and are smaller where there is little room. */
function babyPlace(i) {
  const party = isParty(),
    left = !party || i < 4,
    room = party
      ? sceneWidth * 0.5 - (left ? heroReach.back : heroReach.front)
      : heroX() - heroReach.back,
    most = party ? 3 : ROUND_LENGTH - 1,
    size = Math.min(1, Math.max(0.65, room / (BABY_WIDTH + most * 45))),
    nth = party ? i % 4 : babies.length - 1 - i,
    gaps = party ? 3 : Math.max(1, babies.length - 1),
    gap = Math.min(party ? 130 : 58, (room - BABY_WIDTH * size) / gaps),
    x = left
      ? room - BABY_REACH.front * size - nth * gap
      : sceneWidth - room + BABY_REACH.back * size + nth * gap;
  return { x, size };
}

function moveBaby(baby, i, delta, clock, walking) {
  const beat = beatAt(clock),
    justHatched = game.mode === 'hatch' && i === babies.length - 1;
  const { x, size } = babyPlace(i),
    flying = baby.wings.length > 0;
  if (!justHatched) baby.x += (x - baby.x) * Math.min(1, delta * 3.2);
  let height = 0;
  if (reducedMotion) height = 0;
  else if (justHatched) {
    /* it calms down after a while, because grammar tasks wait for the kid */
    baby.joy = Math.max(0.12, (baby.joy ?? 1.6) - delta * 0.25);
    height = Math.abs(Math.sin(beat * 0.8)) * 34 * Math.min(1, baby.joy);
  } else if (isParty()) height = Math.abs(Math.sin(beat * 0.8 + i)) * 26;
  else if (walking && !flying) height = Math.abs(Math.sin(stride + i)) * 6;
  if (flying) height += 20 * hover(clock + i);
  const row = GROUND_Y + (isParty() ? 14 : -4) + (i % 2) * 24;
  moveTo(
    baby.e,
    baby.x,
    row + groundOffset(baby.x) - height,
    `rotate(${groundTilt(baby.x).toFixed(1)}) scale(${size.toFixed(2)})`,
  );
  if (flying) {
    trailLegs(baby.l, clock + i);
    flap(baby.wings, clock + i);
  } else moveLegs(baby.l, stride + i, walking, 20);
}

/* a new hat waits a moment above the baby, then sails over to the hero */
function moveFlyingHat(delta) {
  flyingHat.t += delta;
  let way = Math.min(1, Math.max(0, (flyingHat.t - 0.9) / 0.9));
  if (reducedMotion) way = flyingHat.t > 1 ? 1 : 0;
  const x = heroPlace(),
    [hatX, hatY] = themeOf(heroOwner).spot(heroOwner, flyingHat.i),
    from = { x: eggX() + 20, y: GROUND_Y - 100 + groundOffset(eggX()) },
    to = { x: x + hatX, y: GROUND_Y + groundOffset(x) + hatY - heroHeight };
  let size = 0.4 + 0.6 * way;
  if (!way) size = save.theme === 'uni' ? Math.min(1, flyingHat.t * 2.5) : 0;
  moveTo(
    flyingHat.e,
    from.x + (to.x - from.x) * way,
    from.y + (to.y - from.y) * way - Math.sin(way * Math.PI) * 90,
    `rotate(${(way * 360).toFixed(0)}) scale(${size.toFixed(2)})`,
  );
  if (way >= 1) wearHat();
}

function moveConfetti(delta) {
  confetti = confetti.filter(bit => {
    bit.life -= delta;
    if (bit.life <= 0) {
      bit.e.remove();
      return false;
    }
    bit.vy += 620 * delta;
    bit.x += bit.vx * delta;
    bit.y += bit.vy * delta;
    bit.r += 300 * delta;
    moveTo(bit.e, bit.x, bit.y, `rotate(${bit.r.toFixed(0)})`);
    return true;
  });
}

/* a pterosaur or a butterfly crosses the sky */
function moveSky(clock) {
  const x = reducedMotion
    ? sceneWidth * 0.75
    : sceneWidth + 150 - ((clock * 45) % (sceneWidth + 900));
  currentTheme().fly($('ptero'), clock, x);
}

/* snow falls, fireflies float; what leaves on one side comes back on the other */
function moveWeather(delta, clock) {
  const width = sceneWidth + 40,
    around = x => (((x % width) + width) % width) - 20;
  for (const p of weather) {
    const x = p.x - walked * 0.5;
    if (place.wx === 'snow') {
      p.y += p.v * delta;
      if (p.y > SCENE_HEIGHT) p.y = -320;
      moveTo(p.e, around(x + Math.sin(clock + p.p) * 18), p.y);
    } else {
      moveTo(
        p.e,
        around(x + Math.sin(clock * 0.7 + p.p) * 40),
        p.y + Math.sin(clock + p.p * 2) * 16,
      );
      p.e.setAttribute('opacity', (0.55 + 0.45 * Math.sin(clock * 2.5 + p.p * 3)).toFixed(2));
    }
  }
}
