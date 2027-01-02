/* Math: making the sums, showing them, checking the answer and explaining them with hints. */

const SUM_EXAMPLES = [
  [
    [4, 3],
    [8, 5],
    [34, 5],
    [23, 14],
    [27, 15],
    [68, 57],
  ],
  [
    [8, 3],
    [14, 6],
    [38, 5],
    [47, 23],
    [42, 18],
    [125, 48],
  ],
  [
    [6, 2],
    [7, 5],
    [6, 4],
    [8, 7],
    [6, 9],
    [14, 3],
  ],
  [
    [12, 2],
    [35, 5],
    [24, 4],
    [56, 7],
    [54, 9],
    [42, 3],
  ],
];

/* which [operation, level] pairs each mixed level draws from */
const MIXED_SUMS = [
  [
    [0, 0],
    [1, 0],
  ],
  [
    [0, 1],
    [1, 1],
  ],
  [
    [0, 2],
    [1, 2],
    [2, 0],
    [3, 0],
  ],
  [
    [0, 3],
    [1, 3],
    [2, 1],
    [3, 1],
  ],
  [
    [0, 4],
    [1, 4],
    [2, 2],
    [3, 2],
  ],
  [
    [0, 5],
    [1, 5],
    [2, 3],
    [3, 3],
    [2, 4],
    [3, 4],
  ],
];

/* the same for missing numbers (7 + ? = 12) and for stories */
const GAP_SUMS = [
  [[0, 0]],
  [[0, 1]],
  [
    [1, 0],
    [1, 1],
  ],
  [
    [0, 0],
    [0, 1],
    [1, 0],
    [1, 1],
  ],
  [
    [0, 2],
    [0, 3],
    [1, 2],
    [1, 3],
  ],
  [
    [2, 0],
    [2, 1],
    [2, 2],
  ],
];

const STORY_SUMS = [
  [
    [0, 0],
    [1, 0],
  ],
  [
    [0, 1],
    [1, 1],
  ],
  [
    [0, 3],
    [1, 3],
  ],
  [
    [0, 4],
    [1, 4],
  ],
  [
    [2, 0],
    [2, 1],
    [3, 0],
    [3, 1],
  ],
  [
    [2, 2],
    [3, 2],
  ],
];

const GAP_EXAMPLES = [
  [7, 0],
  [8, 0],
  [14, 1],
  [0, 0, 5],
  [34, 0],
  [4, 2],
];

const twoDigits = (x, y) => 10 * x + y;
const TIMES_TABLES = [[2], [5, 10], [3, 4], [6, 7], [8, 9]];

const timesPair = l =>
  l < 5 ? [randomInt(2, 10), randomItem(TIMES_TABLES[l])] : [randomInt(11, 19), randomInt(2, 5)];

const SUM_MAKERS = [
  [
    () => {
      const a = randomInt(1, 8);
      return [a, randomInt(1, 10 - a)];
    },
    () => {
      const a = randomInt(3, 9);
      return [a, randomInt(11 - a, 9)];
    },
    () => [twoDigits(randomInt(1, 8), randomInt(1, 9)), randomInt(2, 9)],
    () => {
      const x = randomInt(1, 7),
        y = randomInt(1, 8);
      return [twoDigits(x, y), twoDigits(randomInt(1, 9 - x), randomInt(1, 9 - y))];
    },
    () => {
      const x = randomInt(1, 7),
        y = randomInt(2, 9);
      return [twoDigits(x, y), twoDigits(randomInt(1, 8 - x), randomInt(10 - y, 9))];
    },
    () => {
      const x = randomInt(3, 9);
      return [twoDigits(x, randomInt(1, 9)), twoDigits(randomInt(10 - x, 9), randomInt(1, 9))];
    },
  ],
  [
    () => {
      const a = randomInt(3, 10);
      return [a, randomInt(1, a - 1)];
    },
    () => {
      const a = randomInt(11, 18);
      return [a, randomInt(a - 9, 9)];
    },
    () => [twoDigits(randomInt(2, 9), randomInt(1, 9)), randomInt(2, 9)],
    () => {
      const x = randomInt(3, 9),
        y = randomInt(2, 9);
      return [twoDigits(x, y), twoDigits(randomInt(1, x - 1), randomInt(1, y))];
    },
    () => {
      const x = randomInt(3, 9),
        y = randomInt(0, 8);
      return [twoDigits(x, y), twoDigits(randomInt(1, x - 1), randomInt(y + 1, 9))];
    },
    () => {
      const a = 100 + randomInt(5, 80),
        b = randomInt(Math.max(21, a - 99), 89);
      return [a, b % 10 ? b : b + 1];
    },
  ],
  [0, 1, 2, 3, 4, 5].map(l => () => timesPair(l)),
  [0, 1, 2, 3, 4, 5].map(l => () => {
    const [n, b] = timesPair(l);
    return [n * b, b];
  }),
];

/* 3 + 5 and 5 + 3 count as the same sum */
const sumKey = (a, m, b) => (m % 2 ? [a, b] : [a, b].sort((x, y) => x - y)).join('+-x:'[m]);

/* Draws many sums and takes the one that is least like the last ones: no sum twice in a
   round, no answer of the last sums, and rather a sum that has not come up for long. */
function makeSum(op, l) {
  const draw = () => (op > 3 ? randomItem([MIXED_SUMS, GAP_SUMS, STORY_SUMS][op - 4][l]) : [op, l]),
    kind = draw();
  let best,
    least = Infinity;
  for (let i = 0; i < 40 || !best; i++) {
    /* in ? · 2 = 14 and 7 · ? = 14 the gap makes the answer, so every draw has its own;
       elsewhere the kind is fixed first, or plus and times with their many answers would win */
    const [m, k] = op === 5 ? draw() : kind,
      h = op === 5 ? (l < 3 ? 1 : l === 3 ? 0 : randomInt(0, 1)) : undefined,
      [a, b] = SUM_MAKERS[m][k]();
    if (op === 6 && (a < 2 || b < 2)) continue;
    const c = [a + b, a - b, a * b, a / b][m],
      r = h === undefined ? c : h ? b : a,
      key = sumKey(a, m, b),
      score =
        (game.usedSums.includes(key) ? 5 : 0) +
        3 * howRecent('answers', r, 5) +
        howRecent('sums', key, 60) +
        Math.random() / 2;
    if (score >= least) continue;
    least = score;
    best = { a, b, m, c, r, h, k: op === 4 ? m + '-' + k : op + '-' + l };
  }
  const { m } = best,
    key = sumKey(best.a, m, best.b);
  game.usedSums.push(key);
  remember('sums', [key], 60);
  remember('answers', [best.r], 5);
  if (op === 6)
    do best.s = randomInt(0, TEXTS.en.tale[m].length - 1);
    while (game.task && game.task.m === m && game.task.s === best.s);
  return best;
}

function levelExample(i, op = currentSumKind()) {
  const texts = t(),
    signs = l => [...new Set(l.map(p => texts.op[p[0]]))].join(' ');
  if (op === 4) return signs(MIXED_SUMS[i]);
  if (op === 6) return signs(STORY_SUMS[i]);
  if (op === COMPARE) return COMPARE_EXAMPLES[i].replace('×', texts.op[2]);
  if (op === 5) {
    const [a, m, b] = GAP_EXAMPLES[i];
    return `${a || '?'} ${texts.op[m]} ${b || '?'}`;
  }
  return SUM_EXAMPLES[op][i].join(` ${texts.op[op]} `);
}

/* ---------- comparing: which sign goes between the two sides? ---------- */

const COMPARE_SIGNS = ['<', '=', '>'];
const COMPARE_EXAMPLES = [
  '3 &lt; 5',
  '18 &gt; 12',
  '47 &lt; 74',
  '3+4 &lt; 8',
  '2+3 = 4+1',
  '3×4 &gt; 9',
];
/* per level: the smallest and the largest number, and how far the two sides are apart at most */
const COMPARE_RANGE = [
  [1, 10, 5],
  [5, 20, 5],
  [12, 98, 20],
  [3, 12, 2],
  [4, 18, 2],
  [4, 50, 5],
];

/* two sides [text, value]; way: -1 the left one is smaller, 0 equal, 1 larger */
function comparePair(l, way) {
  const [low, high, apart] = COMPARE_RANGE[l],
    asSum = v => {
      const a = randomInt(1, v - 1);
      return [`${a} + ${v - a}`, v];
    };
  for (;;) {
    const a = randomInt(2, 10),
      b = randomInt(2, 5),
      x = l === 5 ? a * b : randomInt(low, high),
      y = x - way * randomInt(1, apart);
    if (y < low || y > high) continue;
    const left = l === 5 ? [`${a} ${t().op[2]} ${b}`, x] : l > 2 ? asSum(x) : [String(x), x],
      right = l === 4 ? asSum(y) : [String(y), y];
    if (l > 2 && left[0] === right[0]) continue;
    return [left, right];
  }
}

function compareTasks(l) {
  const texts = t(),
    used = [];
  return shuffled([-1, -1, -1, 0, 0, 1, 1, 1]).map(way => {
    let sides, key;
    /* the number stands on the left now and then */
    do {
      const swap = (l === 3 || l === 5) && randomInt(0, 1);
      sides = comparePair(l, swap ? -way : way);
      if (swap) sides.reverse();
      key = sides.map(s => s[0]).join();
    } while (used.includes(key));
    used.push(key);
    const [[left, x], [right, y]] = sides,
      row = middle => `${left} <span class="slot">${middle}</span> ${right}`,
      results = sides
        .filter(([text, v]) => text !== String(v))
        .map(([text, v]) => `${text} = ${v}`);
    return {
      typ: 'zeichen',
      frage: texts.compareQ,
      pic: row('?'),
      solution: row(esc(COMPARE_SIGNS[way + 1])),
      opts: COMPARE_SIGNS,
      right: way + 1,
      tipp: `<p>${[...results, x === y ? texts.compareSame : texts.compareTip].join(' · ')}</p>`,
    };
  });
}

/* the sum with its gap: what stands before and after the answer box */
const sumSides = q => {
  const o = t().op[q.m];
  return q.h === 0
    ? ['', `${o} ${q.b} = ${q.c}`]
    : q.h === 1
      ? [`${q.a} ${o}`, `= ${q.c}`]
      : [`${q.a} ${o} ${q.b} =`, ''];
};

function drawSum() {
  const task = game.task,
    on = game.mode === 'ask';
  if (isChoiceTask()) {
    $('opts').style.opacity = game.mode === 'walk' ? 0.45 : 1;
    /* the answers hop once when it is time to pick one */
    $('opts').classList.toggle('ready', game.mode !== 'walk');
    return;
  }
  const tale = task.s !== undefined,
    [pre, post] =
      tale && !game.helped ? ['', ''] : sumSides(task); /* a story shows its sum only as a hint */
  $('story').hidden = !tale;
  $('readB').hidden = !speech;
  if (tale) $('tale').textContent = t().tale[task.m][task.s](task.a, task.b);
  $('q').textContent = pre;
  $('q2').textContent = post;
  $('q2').hidden = !post;
  $('q').hidden = !pre;
  $('sum').className = post ? 'long' : '';
  $('ans').textContent = game.typed || '?';
  $('sum').style.opacity = game.mode === 'walk' ? 0.35 : 1;
  $('hintB').disabled = !on;
}

function dotGroups(n, size) {
  /* n boxes with size dots each */
  const c = size > 5 ? 2 : 1,
    w = c * 14 + 10,
    h = Math.min(5, size) * 14 + 10;
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = i * (w + 6) + 2;
    s += `<rect x="${x}" y="2" width="${w}" height="${h}" rx="8" fill="${i % 2 ? '#cfe0fb' : '#ffd9c9'}"/>`;
    for (let k = 0; k < size; k++)
      s += `<circle cx="${x + 12 + Math.floor(k / 5) * 14}" cy="${14 + (k % 5) * 14}" r="5.5" fill="${i % 2 ? '#2f74d8' : '#f2603c'}"/>`;
  }
  const W = n * (w + 6) - 2;
  return `<svg width="${W}" height="${h + 4}" viewBox="0 0 ${W} ${h + 4}">${s}</svg>`;
}

const hintLine = l => '<div>' + l.map(x => `<span>${x}</span>`).join(' ') + '</div>';

/* a missing number: show the parts, then turn the sum around */
function gapHint(deep) {
  const { a, b, m, c, h } = game.task,
    o = t().op;
  if (m === 2) return dotGroups(a, b) + (deep ? hintLine([`${c} ${o[3]} ${h ? a : b} = ?`]) : '');
  const add = m === 1 && h === 0,
    all = m ? a : c,
    part = add ? c : m ? c : h ? a : b,
    flip = hintLine([add ? `${c} + ${b} = ?` : `${all} − ${part} = ?`]);
  if (all > 20)
    return flip + (deep ? plainHint(add ? c : all, add ? b : part, add ? 0 : 1, true) : '');
  let s = '';
  for (let i = 0; i < all; i++)
    s += `<circle cx="${12 + Math.floor(i / 5) * 20 + (i > 9 ? 10 : 0)}" cy="${12 + (i % 5) * 18}" r="7" ${i < part ? 'fill="#f2603c"' : add ? 'fill="#2f74d8"' : 'fill="none" stroke="#2f74d8" stroke-width="2.500" stroke-dasharray="4 3"'}/>`;
  return `<svg width="96" height="96" viewBox="0 0 96 96">${s}</svg>` + (deep ? flip : '');
}

/* times and divide: equal groups, then a step from a sum that is easier */
function timesHint(deep) {
  const { a, b, m, r } = game.task,
    o = t().op[2],
    n = m === 2 ? a : r,
    ten = `10 ${o} ${b} = ${10 * b}`;
  return (
    dotGroups(n, b) +
    (deep
      ? hintLine(
          m === 3
            ? [...(n > 10 ? [ten] : []), `? ${o} ${b} = ${a}`]
            : a > 10
              ? [ten, `${a - 10} ${o} ${b} = ${(a - 10) * b}`, `${10 * b} + ${(a - 10) * b} = ?`]
              : a === 2
                ? [`${b} + ${b} = ?`]
                : [`${a - 1} ${o} ${b} = ${r - b}`, `${r - b} + ${b} = ?`],
        )
      : '')
  );
}

function showSumHint(deep) {
  game.helped = true;
  drawSum();
  const { a, b, m, h } = game.task;
  $('hint').innerHTML =
    h !== undefined ? gapHint(deep) : m > 1 ? timesHint(deep) : plainHint(a, b, m, deep);
  $('hint').hidden = false;
}

/* The way to the result in small steps, the last one without its result.
   Tens and ones of a number are split: 47 is 40 and 7. */
const splitTens = n => [n - (n % 10), n % 10];

function plusSteps(a, b) {
  const [tensA, onesA] = splitTens(a),
    [tensB, onesB] = splitTens(b),
    tens = tensA + tensB,
    ones = onesA + onesB;
  if (!a || !b) return [];
  if (a < 10 && b < 10)
    return a + b > 10 ? [`${a} + ${10 - a} = 10`, `10 + ${a + b - 10} = ?`] : [];
  if (!ones) return [`${a / 10} + ${b / 10} = ${tens / 10}`, `${a} + ${b} = ?`];
  const steps = [];
  if (tensA && tensB) steps.push(`${tensA} + ${tensB} = ${tens}`);
  if (onesA && onesB) steps.push(`${onesA} + ${onesB} = ${ones}`);
  return steps.length ? [...steps, `${tens} + ${ones} = ?`] : [];
}

function minusSteps(a, b) {
  const [tensA, onesA] = splitTens(a),
    [tensB, onesB] = splitTens(b);
  if (!b) return [];
  if (a <= 20)
    return a > 10 && onesA && onesA < b ? [`${a} − ${onesA} = 10`, `10 − ${b - onesA} = ?`] : [];
  if (!onesA && !onesB) return [`${a / 10} − ${b / 10} = ${(a - b) / 10}`, `${a} − ${b} = ?`];
  if (!onesB) return [`${tensA} − ${tensB} = ${tensA - tensB}`, `${tensA - tensB} + ${onesA} = ?`];
  if (tensB) return [`${a} − ${tensB} = ${a - tensB}`, `${a - tensB} − ${onesB} = ?`];
  if (!onesA)
    return [`${a} = ${a - 10} + 10`, `10 − ${b} = ${10 - b}`, `${a - 10} + ${10 - b} = ?`];
  if (onesA < b) return [`${a} − ${onesA} = ${tensA}`, `${tensA} − ${b - onesA} = ?`];
  if (onesA === b) return [`${a} = ${tensA} + ${onesA}`, `${a} − ${b} = ?`];
  return [`${onesA} − ${b} = ${onesA - b}`, `${tensA} + ${onesA - b} = ?`];
}

function plainHint(a, b, m, deep) {
  let h = '';
  if (!m) {
    let x = 4,
      s = '';
    const put = (n, c) => {
      for (let i = 0; i < Math.floor(n / 10); i++) {
        for (let k = 0; k < 10; k++)
          s += `<rect x="${x}" y="${4 + k * 9}" width="10" height="8" rx="2" fill="${c}"/>`;
        x += 14;
      }
      x += 5;
      for (let i = 0; i < n % 10; i++)
        s += `<circle cx="${x + 6 + Math.floor(i / 5) * 15}" cy="${86 - (i % 5) * 15}" r="6" fill="${c}"/>`;
      x += n % 10 > 5 ? 30 : n % 10 ? 15 : 0;
    };
    put(a, '#f2603c');
    x += 10;
    s += `<path d="M${x} 49h18M${x + 9} 40v18" stroke="#173b34" stroke-width="5" stroke-linecap="round"/>`;
    x += 30;
    put(b, '#2f74d8');
    h = `<svg width="${x + 4}" height="96" viewBox="0 0 ${x + 4} 96">${s}</svg>`;
  }
  if (m && a <= 20) {
    let s = '';
    for (let i = 0; i < a; i++) {
      const x = 12 + Math.floor(i / 5) * 20 + (i > 9 ? 10 : 0),
        y = 12 + (i % 5) * 18,
        off = i >= a - b;
      s +=
        `<circle cx="${x}" cy="${y}" r="7.500" fill="${off ? '#e3c98a' : '#f2603c'}"/>` +
        (off
          ? `<path d="M${x - 6} ${y - 6}l12 12m0-12-12 12" stroke="#173b34" stroke-width="2.500"/>`
          : '');
    }
    h = `<svg width="96" height="96" viewBox="0 0 96 96">${s}</svg>`;
  }
  const steps = m ? minusSteps(a, b) : plusSteps(a, b);
  if (steps.length && (deep || (m && a > 20))) h += hintLine(steps);
  return h;
}

function pressKey(k) {
  if (game.mode !== 'ask') return;
  if (k === 'del') game.typed = game.typed.slice(0, -1);
  else if (k === 'ok') return checkSum();
  else if (game.typed.length < 3) game.typed += k;
  tone(k === 'del' ? 300 : 420 + 20 * k, 0, 0.06, 'sine', 0.1);
  drawSum();
}

function checkSum() {
  if (!game.typed) return;
  if (+game.typed === game.task.r) hatchEgg();
  else {
    if (!game.misses && !game.twoPlayers)
      game.missedSums.push({
        ...game.task,
        due: game.solved + 2,
      }); /* a missed sum comes back two eggs later */
    game.misses++;
    game.typed = '';
    wobble = 1;
    playWrong();
    drawSum();
    const e = $('ans');
    e.classList.remove('no');
    void e.offsetWidth;
    e.classList.add('no');
    if (game.twoPlayers) {
      game.turn = 1 - game.turn;
      showTurn();
    }
    say(game.twoPlayers ? t().steal(playerName(game.turn)) : t().no[game.misses > 1 ? 1 : 0], 3);
    showSumHint(game.misses > 1);
  }
}
