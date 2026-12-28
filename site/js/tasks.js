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

function sceneSentence(i) {
  const k = randomInt(0, 3);
  if (i % 4 === 0) {
    const [f, [g]] = pickThree(FARBE),
      [o, [p]] = pickThree(NEBEN);
    return {
      text: `Der ${f[0]} Di|no steht ne|ben ${o[0]}.`,
      ...withOptions(bild({ k, c: f[1], obj: [o[1]] }), [
        bild({ k, c: g[1], obj: [o[1]] }),
        bild({ k, c: f[1], obj: [p[1]] }),
      ]),
    };
  }
  if (i % 4 === 1) {
    const [h, r] = pickThree(KOPF),
      c = randomItem(FARBE)[1];
    return {
      text: `Der Di|no trägt ${h[0]}.`,
      ...withOptions(
        bild({ k, c, hat: h[1] }),
        r.map(x => bild({ k, c, hat: x[1] })),
      ),
    };
  }
  if (i % 4 === 2) {
    const [z, [y]] = pickThree(ZAHL),
      [w, [v]] = pickThree(WETTER);
    return {
      text: `${z[0]} Di|nos spie|len ${w[0]}.`,
      ...withOptions(bild({ n: z[1], sky: w[1] }), [
        bild({ n: y[1], sky: w[1] }),
        bild({ n: z[1], sky: v[1] }),
      ]),
    };
  }
  const [a, [b, d]] = pickThree(HAT),
    c = randomItem(FARBE)[1];
  return {
    text: `Der Di|no hat ${a[0]} und ${b[0]}.`,
    ...withOptions(bild({ k, c, obj: [a[1], b[1]] }), [
      bild({ k, c, obj: [a[1], d[1]] }),
      bild({ k, c, obj: [d[1], b[1]] }),
    ]),
  };
}

/* another sentence than the last ones */
function freshScene(i) {
  let s;
  do s = sceneSentence(i);
  while (howRecent('scenes', s.text, 8));
  remember('scenes', [s.text], 8);
  return s;
}

function readingTasks(l) {
  const W = Object.keys(WORT);
  if (l === 0)
    return dealFresh('words', W, ROUND_LENGTH).map(w => {
      const r = shuffled(W.filter(x => x !== w)),
        near = r.filter(x => x[0] === w[0]);
      return {
        typ: 'bild',
        frage: 'Welches Bild passt zum Wort?',
        text: WORT[w][0] + ' ' + WORT[w][1],
        ...withOptions(icon(w), [...near, ...r.filter(x => x[0] !== w[0])].slice(0, 2).map(icon)),
      };
    });
  if (l === 1)
    return dealFresh(
      'syllables',
      W.filter(w => WORT[w][1].includes('|')),
      ROUND_LENGTH,
    )
      .sort((a, b) => WORT[a][1].split('|').length - WORT[b][1].split('|').length)
      .map(w => {
        const p = WORT[w][1].split('|'),
          x = randomItem(
            ['mo', 'lu', 'fi', 'ro', 'sa', 'be'].filter(s => !p.some(q => q.toLowerCase() === s)),
          );
        return {
          typ: 'teile',
          frage: 'Tippe die Silben an. Eine bleibt übrig.',
          icon: icon(w),
          teile: p,
          opts: shuffled([...p, x]),
          art: WORT[w][0],
          sep: '',
        };
      });
  if (l === 2)
    return [...Array(ROUND_LENGTH).keys()].map(i => ({
      typ: 'bild',
      frage: 'Welches Bild passt zum Satz?',
      ...freshScene(i),
    }));
  if (l === 3)
    return dealFresh('facts', STIMMT, ROUND_LENGTH, s => s[0]).map(s => ({
      typ: 'jn',
      frage: 'Stimmt das?',
      text: s[0],
      opts: ['Ja', 'Nein'],
      right: s[1] ? 0 : 1,
    }));
  if (l === 4)
    return dealFresh('sentences', SATZ, ROUND_LENGTH)
      .sort((a, b) => a.split(' ').length - b.split(' ').length)
      .map(s => {
        const p = s.split(' ');
        let o;
        do o = shuffled(p);
        while (o.join() === p.join());
        return {
          typ: 'teile',
          frage: 'Tippe die Wörter in der richtigen Reihenfolge an.',
          teile: p,
          opts: o,
          sep: ' ',
        };
      });
  if (l === 6 || l === 7) {
    const pairs = l === 6 ? REIM : GEGENTEIL;
    return dealFresh(l === 6 ? 'rhymes' : 'opposites', pairs, ROUND_LENGTH, p => p[0]).map(p => {
      const [asked, right] = shuffled(p),
        wrong = shuffled(pairs.filter(q => q !== p)).slice(0, 2);
      return {
        typ: 'wahl',
        frage: l === 6 ? 'Welches Wort reimt sich?' : 'Was ist das Gegenteil?',
        text: asked,
        ...withOptions(right, wrong.map(randomItem)),
      };
    });
  }
  if (l === 8) {
    const articles = ['der', 'die', 'das'];
    return shuffled(
      articles.flatMap((art, i) =>
        dealFresh(
          'articles-' + art,
          W.filter(w => WORT[w][0] === art),
          [3, 3, 2][i],
        ),
      ),
    ).map(w => ({
      typ: 'wahl',
      frage: 'der, die oder das?',
      pic: icon(w) + silben(WORT[w][1]),
      opts: articles,
      right: articles.indexOf(WORT[w][0]),
    }));
  }
  const a = [save.story % STORY.length, (save.story + 1) % STORY.length];
  save.story = (save.story + 2) % STORY.length;
  saveProfile();
  return a.flatMap(i =>
    STORY[i].q.map(q => ({
      typ: 'frag',
      story: i,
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
  const german = game.exercise === 'r';
  $('readP').lang = german ? 'de-AT' : save.lang;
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
      ? `<h2>${esc(STORY[task.story].t)}</h2>${silben(STORY[task.story].x)}`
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

/* the four cases: after the right answer the task stays, with the reason, until the kid goes on */
function drawCase(done) {
  const task = game.task;
  $('readP').lang = 'de-AT';
  $('frageL').className = '';
  $('sayB').hidden = true;
  $('frage').hidden = $('text').hidden = $('foot').hidden = false;
  $('frage').innerHTML = GRAM.question(task);
  $('text').className = 'fall';
  $('text').innerHTML = GRAM.text(task, done, speech);
  $('tippB').hidden = !!done;
  $('weiter').hidden = !done;
  if (done) {
    $('tipp').innerHTML = GRAM.why(task);
    $('tipp').hidden = false;
    $('opts')
      .querySelectorAll('button')
      .forEach(b => (b.disabled = true));
    $('weiter').focus();
    return;
  }
  $('opts').hidden = task.m === 2;
  $('opts').className = task.opts ? 'wort' : 'fall';
  $('opts').innerHTML = GRAM.options(task);
  $('panel').scrollTop = 0;
  $('frage').focus({ preventScroll: true });
}

function showCaseHint(deep) {
  game.helped = true;
  $('tipp').innerHTML = GRAM.hint(game.task, deep);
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
  if (GRAM.right(task, b.dataset)) {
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
        : t()[game.exercise === 'r' ? 'rno' : 'pno'][game.misses > 1 ? 1 : 0],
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
