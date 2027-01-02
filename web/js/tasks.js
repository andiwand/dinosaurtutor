/* Reading, grammar and picture games: showing a task and checking the answer. */

/* typ: bild (text, 3 pictures), jn (yes/no), teile (tap in order), frag (story), wahl (3 words), zeichen (< = >) */
const withOptions = (right, wrong) => {
  const o = shuffled([[right, 1], ...wrong.map(w => [w, 0])]);
  return { opts: o.map(x => x[0]), right: o.findIndex(x => x[1]) };
};

const pickThree = a => {
  const m = shuffled(a).slice(0, 3);
  return [m[0], m.slice(1)];
};

/* a sentence about a picture, and three pictures; R is the reading material of a language */
function sceneSentence(R, i) {
  const S = R.scenes,
    k = randomInt(0, 3);
  if (i % 4 === 0) {
    const [f, [g]] = pickThree(S.colours),
      [o, [p]] = pickThree(S.beside);
    return {
      text: S.stands(f[0], o[0]),
      ...withOptions(bild({ k, c: f[1], obj: [o[1]] }), [
        bild({ k, c: g[1], obj: [o[1]] }),
        bild({ k, c: f[1], obj: [p[1]] }),
      ]),
    };
  }
  if (i % 4 === 1) {
    const [h, r] = pickThree(S.hats),
      c = randomItem(S.colours)[1];
    return {
      text: S.wears(h[0]),
      ...withOptions(
        bild({ k, c, hat: h[1] }),
        r.map(x => bild({ k, c, hat: x[1] })),
      ),
    };
  }
  if (i % 4 === 2) {
    const [z, [y]] = pickThree(S.numbers),
      [w, [v]] = pickThree(S.weather);
    return {
      text: S.play(z[0], w[0]),
      ...withOptions(bild({ n: z[1], sky: w[1] }), [
        bild({ n: y[1], sky: w[1] }),
        bild({ n: z[1], sky: v[1] }),
      ]),
    };
  }
  const [a, [b, d]] = pickThree(S.things),
    c = randomItem(S.colours)[1];
  return {
    text: S.has(a[0], b[0]),
    ...withOptions(bild({ k, c, obj: [a[1], b[1]] }), [
      bild({ k, c, obj: [a[1], d[1]] }),
      bild({ k, c, obj: [d[1], b[1]] }),
    ]),
  };
}

/* another sentence than the last ones */
function freshScene(R, i) {
  let s;
  do s = sceneSentence(R, i);
  while (howRecent('scenes', s.text, 8));
  remember('scenes', [s.text], 8);
  return s;
}

function readingTasks(l, lang) {
  const R = READ[lang],
    W = R.words,
    keys = Object.keys(W),
    /* what came up lately is remembered per language; the German lists keep their old names */
    list = name => (lang === 'de' ? name : name + '-' + lang);
  if (l === 0)
    return dealFresh(list('words'), keys, ROUND_LENGTH).map(w => {
      const r = shuffled(keys.filter(x => x !== w)),
        near = r.filter(x => x[0] === w[0]);
      return {
        typ: 'bild',
        frage: R.ask.word,
        text: (W[w][0] + ' ' + W[w][1]).trim(),
        ...withOptions(
          icon(W[w]),
          [...near, ...r.filter(x => x[0] !== w[0])].slice(0, 2).map(x => icon(W[x])),
        ),
      };
    });
  if (l === 1)
    return dealFresh(
      list('syllables'),
      keys.filter(w => W[w][1].includes('|')),
      ROUND_LENGTH,
    )
      .sort((a, b) => W[a][1].split('|').length - W[b][1].split('|').length)
      .map(w => {
        const p = W[w][1].split('|'),
          x = randomItem(R.spare.filter(s => !p.some(q => q.toLowerCase() === s)));
        return {
          typ: 'teile',
          frage: R.ask.build,
          icon: icon(W[w]),
          teile: p,
          opts: shuffled([...p, x]),
          art: W[w][0],
          sep: '',
        };
      });
  if (l === 2)
    return upTo(ROUND_LENGTH).map(i => ({
      typ: 'bild',
      frage: R.ask.scene,
      ...freshScene(R, i),
    }));
  if (l === 3)
    return dealFresh(list('facts'), R.facts, ROUND_LENGTH, s => s[0]).map(s => ({
      typ: 'jn',
      frage: R.ask.fact,
      text: s[0],
      opts: R.yesNo,
      right: s[1] ? 0 : 1,
    }));
  if (l === 4)
    return dealFresh(list('sentences'), R.sentences, ROUND_LENGTH)
      .sort((a, b) => a.split(' ').length - b.split(' ').length)
      .map(s => {
        const p = s.split(' ');
        let o;
        do o = shuffled(p);
        while (o.join() === p.join());
        return { typ: 'teile', frage: R.ask.order, teile: p, opts: o, sep: ' ' };
      });
  if (l === 6 || l === 7) {
    const pairs = l === 6 ? R.rhymes : R.opposites;
    return dealFresh(list(l === 6 ? 'rhymes' : 'opposites'), pairs, ROUND_LENGTH, p => p[0]).map(
      p => {
        const [asked, right] = shuffled(p),
          wrong = shuffled(pairs.filter(q => q !== p)).slice(0, 2);
        return {
          typ: 'wahl',
          frage: l === 6 ? R.ask.rhyme : R.ask.opposite,
          text: asked,
          ...withOptions(right, wrong.map(randomItem)),
        };
      },
    );
  }
  if (l === 8) return R.last().map(task => ({ typ: 'wahl', ...task }));
  const n = R.stories.length,
    a = [save.story % n, (save.story + 1) % n];
  save.story = (save.story + 2) % n;
  saveProfile();
  return a.flatMap(i =>
    R.stories[i].q.map(q => ({
      typ: 'frag',
      story: R.stories[i],
      q: q[0],
      ...withOptions(q[1][0], q[1].slice(1)),
    })),
  );
}

function drawSlots() {
  const task = game.task;
  $('text').innerHTML =
    (task.icon || '') +
    (task.art ? task.art + ' ' : '') +
    task.teile
      .map((p, i) =>
        i < game.tapped
          ? task.sep
            ? silben(p)
            : `<span class="w"><i class="s${i % 2}">${p}</i></span>`
          : '<span class="slot"></span>',
      )
      .join(task.sep);
}

function drawTask() {
  const task = game.task,
    tale = task.typ === 'frag';
  game.tapped = 0;
  $('tipp').hidden = $('foot').hidden = true;
  if (task.typ === 'fall') return drawCase();
  $('readP').lang = isReading() ? READ[languageOf(game.exercise)].voice : save.lang;
  $('frageL').className = isPictureGame() ? 'klein' : '';
  $('sayB').hidden = !isPictureGame() || !speech;
  $('opts').hidden = false;
  $('text').hidden = task.pic === '';
  if (isPictureGame()) speakIfOn(task.frage);
  $('frage').textContent = task.frage || '';
  $('frage').hidden = tale;
  $('text').className = tale ? 'lang' : '';
  $('opts').className = task.typ + (task.opts.length === 4 && task.typ === 'bild' ? ' vier' : '');
  if (task.typ === 'teile') drawSlots();
  else
    $('text').innerHTML = tale
      ? `<h2>${esc(task.story.t)}</h2>${silben(task.story.x)}`
      : (task.pic ?? silben(task.text));
  $('opts').innerHTML =
    (tale ? `<div class="quest">${plain(task.q)}</div>` : '') +
    task.opts
      .map(
        (o, i) =>
          `<button data-i="${i}" ${task.typ === 'bild' ? `aria-label="${task.lab ? task.lab[i] : t().pic + ' ' + (i + 1)}"` : ''}>${task.typ === 'bild' ? o : silben(o)}</button>`,
      )
      .join('');
  if (!(tale && game.solved % 4)) $('panel').scrollTop = 0;
  if (!$('panel').contains(document.activeElement) || !document.activeElement.offsetParent)
    $(tale ? 'text' : 'frage').focus({
      preventScroll: true,
    }); /* so the keyboard and screen readers go on from here */
}

/* grammar: after the right answer the task stays, with the reason, until the kid goes on */
function drawCase(done) {
  const task = game.task,
    G = grammarOf(game.exercise);
  $('readP').lang = G.voice;
  $('frageL').className = '';
  $('sayB').hidden = true;
  $('frage').hidden = $('text').hidden = $('foot').hidden = false;
  $('frage').innerHTML = G.question(task);
  $('text').className = 'fall';
  $('text').innerHTML = G.text(task, done, speech);
  $('tippB').hidden = !!done;
  $('weiter').hidden = !done;
  $('tippB').textContent = t().hint;
  $('weiter').textContent = t().onward;
  if (done) {
    $('tipp').innerHTML = G.why(task);
    $('tipp').hidden = false;
    $('opts')
      .querySelectorAll('button')
      .forEach(b => (b.disabled = true));
    $('weiter').focus();
    return;
  }
  $('opts').hidden = G.tapsSentence(task);
  $('opts').className = task.opts ? 'wort' : 'fall';
  $('opts').innerHTML = G.options(task);
  $('panel').scrollTop = 0;
  $('frage').focus({ preventScroll: true });
}

function showCaseHint(deep) {
  game.helped = true;
  $('tipp').innerHTML = grammarOf(game.exercise).hint(game.task, deep);
  $('tipp').hidden = false;
}

/* a wrong answer cannot be picked again; with the keyboard the next one gets the focus */
function ruleOut(button) {
  const byKey = button.matches(':focus-visible');
  button.disabled = true;
  if (byKey) button.parentNode.querySelector('button:enabled:not(#earB)')?.focus();
}

function pickCaseAnswer(b) {
  const task = game.task;
  if (grammarOf(game.exercise).right(task, b.dataset)) {
    b.classList.add('ok');
    hatchEgg(1e6);
    drawCase(true);
    return;
  } /* the kid goes on with a button */
  if (
    !game.misses &&
    !game.twoPlayers &&
    !task.again &&
    game.solved + 2 < ROUND_LENGTH &&
    task.m !== 5
  ) {
    /* a missed one comes back once, two later; the one that goes has the same case,
       or else a case that comes up twice, so no case gets lost */
    const back = game.solved + 2,
      later = [...game.tasks.keys()].slice(back).filter(i => !game.tasks[i].again),
      count = f => game.tasks.filter(q => q.f === f).length,
      goes =
        later.find(i => game.tasks[i].f === task.f) ??
        later.find(i => count(game.tasks[i].f) > 1) ??
        back;
    game.tasks[goes] = game.tasks[back];
    game.tasks[back] = { ...task, again: true, opts: task.opts && shuffled(task.opts) };
  }
  game.misses++;
  wobble = 1;
  playWrong();
  b.classList.remove('no');
  void b.offsetWidth;
  b.classList.add('no');
  ruleOut(b);
  showCaseHint(game.misses > 1);
  if (game.twoPlayers) {
    game.turn = 1 - game.turn;
    showTurn();
  }
  say(game.twoPlayers ? t().steal(playerName(game.turn)) : t().cno[game.misses > 1 ? 1 : 0], 3);
}

/* tapping the things of a counting task numbers them; after a wrong answer the game counts them itself */
function countThing(c) {
  if (!c || c.querySelector('.nr')) return;
  const n = $('text').querySelectorAll('.nr').length + 1;
  c.insertAdjacentHTML(
    'beforeend',
    `<g class="nr"><circle cx="12" cy="12" r="10.500" fill="#173b34"/><text x="12" y="17" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">${n}</text></g>`,
  );
  tone(380 + n * 45, 0, 0.12);
  return n;
}

let countTimers = [];

function countAllThings() {
  countTimers.forEach(clearTimeout);
  const task = game.task;
  $('text')
    .querySelectorAll('.nr')
    .forEach(e => e.remove());
  countTimers = [...$('text').querySelectorAll('.ct')].map((c, i) =>
    setTimeout(
      () => {
        if (game.task === task && game.view === 'play' && c.isConnected) countThing(c);
      },
      500 + i * 380,
    ),
  );
}

function pickAnswer(b) {
  if (game.mode !== 'ask' || b.disabled) return;
  if (game.task.typ === 'fall') return pickCaseAnswer(b);
  const task = game.task,
    i = +b.dataset.i,
    parts = task.typ === 'teile';
  if (!(parts ? task.opts[i] === task.teile[game.tapped] : i === task.right)) {
    game.misses++;
    game.helped = true;
    wobble = 1;
    playWrong();
    b.classList.remove('no');
    void b.offsetWidth;
    b.classList.add('no');
    if (!parts) ruleOut(b);
    if (task.tipp) {
      $('tipp').innerHTML = task.tipp;
      $('tipp').hidden = false;
    }
    if (isPictureGame()) countAllThings();
    if (game.twoPlayers) {
      game.turn = 1 - game.turn;
      showTurn();
    }
    say(
      game.twoPlayers
        ? t().steal(playerName(game.turn))
        : t()[isReading() ? 'rno' : 'pno'][game.misses > 1 ? 1 : 0],
      3,
    );
    return;
  }
  if (parts) {
    b.disabled = true;
    game.tapped++;
    drawSlots();
    tone(420 + 60 * game.tapped, 0, 0.1);
    if (game.tapped === task.teile.length) hatchEgg(2.4);
  } else {
    b.classList.add('ok');
    if (task.solution) $('text').innerHTML = task.solution;
    hatchEgg();
    if (task.tell) speakIfOn(task.tell);
  }
}
