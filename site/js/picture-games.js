/* Picture games for children who cannot read yet: 'a' for the youngest, 'b' for preschool. Questions are read aloud. */
const SIX_COLOURS = [
  [6, 'red', 'rot'],
  [1, 'blue', 'blau'],
  [4, 'green', 'grün'],
  [7, 'yellow', 'gelb'],
  [2, 'purple', 'lila'],
  [0, 'pink', 'rosa'],
];
const SHAPES = [
  ['circle', 'Kreis', c => `<circle r="38" fill="${c}"/>`],
  ['square', 'Quadrat', c => `<rect x="-34" y="-34" width="68" height="68" rx="4" fill="${c}"/>`],
  ['triangle', 'Dreieck', c => `<path d="M0-40 43 34H-43Z" fill="${c}"/>`],
  [
    'star',
    'Stern',
    c =>
      `<path transform="scale(3.8)" d="M0-11 3.500-4 11-3 5.500 2.500 7 10 0 6.500-7 10-5.500 2.500-11-3-3.500-4Z" fill="${c}"/>`,
  ],
  [
    'heart',
    'Herz',
    c =>
      `<path d="M0 38C-66-6-38-48-12-36-4-32 0-26 0-20 0-26 4-32 12-36 38-48 66-6 0 38Z" fill="${c}"/>`,
  ],
  ['moon', 'Mond', c => `<path d="M14-40A40 40 0 1 0 14 40 44 44 0 0 1 14-40Z" fill="${c}"/>`],
];
const THINGS = [
  [
    'apples',
    'Äpfel',
    '<path d="M0-12C-8-20-21-14-20 0-19 14-9 21 0 17 9 21 19 14 20 0 21-14 8-20 0-12Z" fill="#e8483f"/><path d="M0-12Q0-19 4-23" stroke="#6b4a2a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M4-17Q11-27 18-21 14-12 4-17Z" fill="#5aa83a"/>',
  ],
  ['eggs', 'Eier', '<g transform="translate(0 20) scale(.52)">' + eggPic('#4b8df0') + '</g>'],
  [
    'stars',
    'Sterne',
    '<path transform="scale(1.9)" d="M0-11 3.500-4 11-3 5.500 2.500 7 10 0 6.500-7 10-5.500 2.500-11-3-3.500-4Z" fill="#f2b51d"/>',
  ],
  [
    'flowers',
    'Blumen',
    [0, 72, 144, 216, 288]
      .map(a => `<circle transform="rotate(${a})" cy="-12" r="9" fill="#e9559b"/>`)
      .join('') + '<circle r="7" fill="#ffd04a"/>',
  ],
  [
    'fish',
    'Fische',
    '<path d="M-8 0-22-12V12Z" fill="#275fb8"/><ellipse cx="4" rx="17" ry="12" fill="#4b8df0"/><circle cx="12" cy="-3" r="2.500" fill="#173b34"/>',
  ],
];
const QUESTIONS = {
  en: {
    color: 'Which egg has the same colour?',
    hatch: 'Which dino hatches from this egg?',
    what: c => `What is ${c}?`,
    balloon: c => `Find the ${c} balloon.`,
    form: 'Find the same shape.',
    hole: 'Which shape fits the outline?',
    where: f => `Where is the ${f}?`,
    big: o => `Which ${['dino', 'egg', 'apple'][o]} is the biggest?`,
    middle: o => `Which ${['dino', 'egg', 'apple'][o]} is middle-sized?`,
    small: o => `Which ${['dino', 'egg', 'apple'][o]} is the smallest?`,
    shade: 'Which shadow belongs to the dino?',
    whose: 'Whose shadow is this?',
    same: 'Where are just as many?',
    some: (n, w) => `Where are ${n} ${w}?`,
    after: 'Which number comes next?',
    more: (a, b, w) => `${a} ${w} and ${b} more. How many are there together?`,
    count: w => `How many ${w} are there?`,
    most: w => `Where are the most ${w}?`,
    least: w => `Where are the fewest ${w}?`,
    next: 'What comes next?',
    num: 'Which number is missing?',
    odd: 'Which one is different?',
    sum: 'How many are there together?',
    sumIs: (a, b) => `${a} plus ${b} is ${a + b}`,
  },
  de: {
    color: 'Welches Ei hat dieselbe Farbe?',
    hatch: 'Welcher Dino schlüpft aus diesem Ei?',
    what: c => `Was ist ${c}?`,
    balloon: c => `Finde den ${/a$/.test(c) ? c : c + 'en'} Ballon.`,
    form: 'Finde die gleiche Form.',
    hole: 'Welche Form passt in den Umriss?',
    where: f => `Wo ist ${/^(Quadrat|Dreieck|Herz)$/.test(f) ? 'das' : 'der'} ${f}?`,
    big: o => `${['Welcher Dino', 'Welches Ei', 'Welcher Apfel'][o]} ist am größten?`,
    middle: o => `${['Welcher Dino', 'Welches Ei', 'Welcher Apfel'][o]} ist mittelgroß?`,
    small: o => `${['Welcher Dino', 'Welches Ei', 'Welcher Apfel'][o]} ist am kleinsten?`,
    shade: 'Welcher Schatten gehört zum Dino?',
    whose: 'Wem gehört dieser Schatten?',
    same: 'Wo sind es gleich viele?',
    some: (n, w) => `Wo sind ${n} ${w}?`,
    after: 'Welche Zahl kommt als Nächstes?',
    more: (a, b, w) => `${a} ${w} und noch ${b} dazu. Wie viele sind es zusammen?`,
    count: w => `Wie viele ${w} sind das?`,
    most: w => `Wo sind die meisten ${w}?`,
    least: w => `Wo sind die wenigsten ${w}?`,
    next: 'Was kommt als Nächstes?',
    num: 'Welche Zahl fehlt?',
    odd: 'Was passt nicht dazu?',
    sum: 'Wie viele sind es zusammen?',
    sumIs: (a, b) => `${a} plus ${b} ist ${a + b}`,
  },
};
const drawing = (s, v = '-50 -50 100 100', c = '') =>
  `<svg viewBox="${v}" class="${c}" aria-hidden="true">${s}</svg>`;
/* things to match with a colour, in the order of SIX_COLOURS */
const COLOURED_THINGS = [
  THINGS[0][2],
  THINGS[4][2],
  '<path d="M-18 18C-24-8-4-22 20-20 22 6 8 24-18 18Z" fill="#5aa83a"/><path d="M-20 22 8-8" stroke="#39751f" stroke-width="3" stroke-linecap="round"/>',
  [0, 45, 90, 135, 180, 225, 270, 315]
    .map(a => `<path transform="rotate(${a})" d="M-4-15 0-24 4-15Z" fill="#f2b51d"/>`)
    .join('') + '<circle r="13" fill="#f2b51d"/>',
  [
    [-11, -6],
    [0, -6],
    [11, -6],
    [-6, 4],
    [6, 4],
    [0, 14],
  ]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#8d5fe0"/>`)
    .join('') + '<path d="M0-12V-22" stroke="#6b4a2a" stroke-width="3" stroke-linecap="round"/>',
  THINGS[3][2],
];
const balloon = c =>
  drawing(
    `<path d="M0 22Q-8 34 2 46" stroke="#8a7a55" stroke-width="3" fill="none"/><path d="M0 20-6 27H6Z" fill="${c}"/><ellipse cy="-13" rx="27" ry="33" fill="${c}"/><path d="M-14-26Q-17-18-16-10" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>`,
  );
const splash = c =>
  drawing(
    `<path d="M-8-36C8-46 14-28 26-28 44-28 34-10 40 2 46 18 28 18 20 28 10 42-4 30-16 32-34 36-32 18-40 8-48-6-30-12-28-22-24-34-18-30-8-36Z" fill="${c}"/><circle cx="38" cy="-36" r="6" fill="${c}"/><circle cx="-40" cy="34" r="5" fill="${c}"/>`,
  );
const HOLE_LINE =
  'none" stroke="#8a7a55" stroke-width="4" stroke-dasharray="9 7" vector-effect="non-scaling-stroke';
const shifted = (x, y, s) => `<g transform="translate(${x} ${y})">${s}</g>`;
const figure = n =>
  `<text y="27" text-anchor="middle" font-size="78" font-weight="800" fill="#173b34">${n}</text>`;
const digit = n => drawing(figure(n));
const littleDino = (k, c, z = 1, cls = '') =>
  drawing(`<g transform="scale(${z})">${babyPic({ k, c })}</g>`, '-76 -104 140 110', cls);
const plainEgg = c =>
  drawing(
    `<path d="${EGG_SHAPE}" fill="${c}"/><path d="M-16-58Q-22-46-22-34" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>`,
    '-40 -84 80 90',
  );
/* a thing that can be tapped while counting */
const countable = (x, y, s) =>
  `<g class="ct" transform="translate(${x} ${y})"><rect x="-24" y="-24" width="48" height="48" opacity="0"/>${s}</g>`;
/* n things in rows of w, centred on 0,0 */
const arrange = (n, s, w, at = countable) => {
  const h = Math.ceil(n / w);
  return [...Array(n).keys()]
    .map(i => {
      const r = Math.floor(i / w),
        m = r < h - 1 ? w : n - w * (h - 1);
      return at(((i % w) - (m - 1) / 2) * 48, (r - (h - 1) / 2) * 48, s);
    })
    .join('');
};
const heap = (n, s) =>
  n > 4
    ? drawing(arrange(n, s, 3, shifted), '-76 -76 152 152')
    : drawing(arrange(n, s, 2, shifted), '-52 -52 104 104');
const inRows = (n, s, w = 5) => {
  const c = Math.min(n, w),
    h = Math.ceil(n / w);
  return drawing(arrange(n, s, w), `${-c * 24} ${-h * 24} ${c * 48} ${h * 48}`);
};
const inLine = (l, w = 100) =>
  drawing(l.map((s, i) => shifted(i * w + w / 2, 0, s)).join(''), `0 -50 ${l.length * w} 100`);
const GAP_BOX =
  '<rect x="-40" y="-42" width="80" height="84" rx="14" fill="none" stroke="#c9b98c" stroke-width="5" stroke-dasharray="10 8"/>' +
  `<text y="22" text-anchor="middle" font-size="62" font-weight="800" fill="#b8330f">?</text>`;
/* shows without words what is asked for: the marked one of three */
const whichOfThree = (i, bars) =>
  drawing(
    [0, 1, 2]
      .map(k => {
        const c = k === i ? '#f2603c' : '#dcd3ba';
        return bars
          ? `<rect x="${k * 44 + 4}" y="${50 - (k * 18 + 14)}" width="32" height="${k * 18 + 14}" rx="5" fill="${c}"/>`
          : `<circle cx="${[14, 50, 102][k]}" cy="${50 - (k * 8 + 9)}" r="${k * 8 + 9}" fill="${c}"/>`;
      })
      .join(''),
    '0 -2 134 54',
  );

/* what the picture games show in each theme: pet for colours and sizes, shape for shadows and the odd one out (six kinds k that differ in outline), egg for what a pet comes from */
const BUTTERFLY = (c, d) =>
  `<path d="M0 0C-8-34-44-40-46-18-47-4-24 2 0 0ZM0 0C8-34 44-40 46-18 47-4 24 2 0 0Z" fill="${c}"/><path d="M0 0C-12 30-38 30-36 12-34 2-16-2 0 0ZM0 0C12 30 38 30 36 12 34 2 16-2 0 0Z" fill="${d}"/><ellipse rx="4" ry="18" fill="${d}"/>`;
const littleUni = (k, c, z = 1, cls = '') =>
  drawing(
    `<g transform="scale(${z})">${UNI.uni(['', c[0], c[1]], ['#cfc6dd', '#e0d8ec', '#f0ebf6'], -1, true)}</g>`,
    '-140 -264 290 270',
    cls,
  );
const THEME_ART = {
  dino: {
    pet: littleDino,
    shape: littleDino,
    egg: plainEgg,
    sized: (z, c) =>
      drawing(
        `<g transform="scale(${z})"><path d="${EGG_SHAPE}" fill="${c}"/></g>`,
        '-52 -84 104 90',
      ),
    ask: {},
  },
  uni: {
    pet: littleUni,
    egg: c => drawing(UNI.bud(c), '-54 -92 108 98'),
    sized: (z, c) => drawing(`<g transform="scale(${z})">${UNI.bud(c)}</g>`, '-54 -92 108 98'),
    shape: (k, c, z = 1, cls = '') =>
      k === 0
        ? littleUni(0, c, z, cls)
        : drawing(
            ...[
              ,
              () => [UNI.castle(c[0], c[1], c[1]), '-100 -232 200 238'],
              () => [UNI.shroom(c[0], c[1]), '-70 -160 140 166'],
              () => [BUTTERFLY(c[0], c[1]), '-52 -44 104 84'],
              () => [
                `<path d="M-22 2-26-26-11-13 0-34 11-13 26-26 22 2Z" fill="${c[0]}"/><circle cy="-7" r="4.500" fill="${c[1]}"/><circle cx="-13" cy="-5" r="3" fill="${c[1]}"/><circle cx="13" cy="-5" r="3" fill="${c[1]}"/>`,
                '-32 -38 64 44',
              ],
              () => [UNI.tree(c[0], c[1]), '-60 -150 120 154'],
            ][k](),
            cls,
          ),
    ask: {
      en: {
        color: 'Which bud has the same colour?',
        hatch: 'Which unicorn comes from this bud?',
        big: o => `Which ${['unicorn', 'bud', 'apple'][o]} is the biggest?`,
        middle: o => `Which ${['unicorn', 'bud', 'apple'][o]} is middle-sized?`,
        small: o => `Which ${['unicorn', 'bud', 'apple'][o]} is the smallest?`,
        shade: 'Which shadow belongs to the picture?',
        whose: 'Which picture makes this shadow?',
      },
      de: {
        color: 'Welche Knospe hat dieselbe Farbe?',
        hatch: 'Welches Einhorn kommt aus dieser Knospe?',
        big: o => `${['Welches Einhorn', 'Welche Knospe', 'Welcher Apfel'][o]} ist am größten?`,
        middle: o => `${['Welches Einhorn', 'Welche Knospe', 'Welcher Apfel'][o]} ist mittelgroß?`,
        small: o => `${['Welches Einhorn', 'Welche Knospe', 'Welcher Apfel'][o]} ist am kleinsten?`,
        shade: 'Welcher Schatten gehört zum Bild?',
        whose: 'Welches Bild passt zu diesem Schatten?',
      },
    },
  },
};

function littleTasks(op, l, lang, N, theme = 'dino') {
  const art = THEME_ART[theme] || THEME_ART.dino,
    x = { ...QUESTIONS[lang], ...art.ask[lang] },
    w = lang === 'de' ? 1 : 0;
  const span = (a, b) => [...Array(b - a + 1).keys()].map(i => i + a);
  /* N entries of the list, all used before one returns and never twice in a row */
  const deal = a => {
    const o = [];
    while (o.length < N) {
      const m = shuffled(a);
      if (a.length > 1 && m[0] === o.at(-1)) m.reverse();
      o.push(...m);
    }
    return o.slice(0, N);
  };
  const task = (frage, pic, right, wrong, draw, tell, lab) => {
    const o = shuffled([right, ...wrong]);
    return {
      typ: 'bild',
      frage,
      pic,
      opts: o.map(draw),
      lab: lab && o.map(lab),
      right: o.indexOf(right),
      tell,
    };
  };
  const others = (a, r, n = 2) => shuffled(a.filter(v => v !== r)).slice(0, n);
  /* wrong numbers close to the right one */
  const near = (r, a, b) =>
    shuffled(span(a, b).filter(v => v !== r && Math.abs(v - r) < 4)).slice(0, 2);
  const col = s => BABY_COLOURS[s[0]],
    num = (f, pic, r, a, b, tell) =>
      task(f, pic, r, near(r, a, b), digit, tell || String(r), String);
  const things = deal(THINGS),
    sizes = deal([0, 1, 2]);
  const make = {
    a: [
      () =>
        deal(SIX_COLOURS).map((s, i) => {
          const c = s[1 + w],
            k = randomInt(0, 5),
            [ask, pic, draw] = [
              [x.color, () => art.pet(k, col(s)), o => art.egg(col(o)[0])],
              [
                x.what(c),
                () => splash(col(s)[0]),
                o => drawing(COLOURED_THINGS[SIX_COLOURS.indexOf(o)], '-28 -28 56 56'),
              ],
              [x.hatch, () => art.egg(col(s)[0]), o => art.pet(k, col(o))],
              [x.balloon(c), () => splash(col(s)[0]), o => balloon(col(o)[0])],
            ][i % 4];
          return task(ask, pic(), s, others(SIX_COLOURS, s), draw, c, o => o[1 + w]);
        }),
      () =>
        deal(SHAPES).map((f, i) => {
          const c = shuffled(SIX_COLOURS).map(s => col(s)[0]);
          return task(
            [x.form, x.where(f[w]), x.hole][i % 3],
            drawing(f[2](i % 3 === 2 ? HOLE_LINE : c[3])),
            f,
            others(SHAPES, f),
            o => drawing(o[2](i % 3 === 1 ? c[SHAPES.indexOf(o)] : c[0])),
            f[w],
            o => o[w],
          );
        }),
      () =>
        deal([0, 1, 2, 3, 4, 5]).map((k, i) => {
          const c = col(SIX_COLOURS[randomInt(0, 5)]),
            size = sizes[i],
            scales = [0.4, 0.68, 1],
            o = (i + Math.floor(i / 3)) % 3;
          return task(
            [x.small, x.middle, x.big][size](o),
            whichOfThree(size),
            scales[size],
            others(scales, scales[size]),
            z =>
              o === 0
                ? art.pet(k, c, z)
                : o === 1
                  ? art.sized(z, c[0])
                  : drawing(
                      `<g transform="translate(0 22) scale(${z}) translate(0 -20)">${THINGS[0][2]}</g>`,
                      '-32 -26 64 52',
                    ),
          );
        }),
      () =>
        deal([0, 1, 2, 3, 4, 5]).map((k, i) => {
          const c = col(SIX_COLOURS[randomInt(0, 5)]),
            dino = o => art.shape(o, c),
            dark = o => art.shape(o, c, 1, 'shade');
          return task(
            i % 2 ? x.whose : x.shade,
            (i % 2 ? dark : dino)(k),
            k,
            others([0, 1, 2, 3, 4, 5], k),
            i % 2 ? dino : dark,
          );
        }),
      () =>
        deal([1, 2, 3, 4]).map((n, i) => {
          const t = things[i],
            u = others(THINGS, t, 1)[0];
          return task(
            n > 1 && i % 2 ? x.some(n, u[w]) : x.same,
            inRows(n, t[2]),
            n,
            others([1, 2, 3, 4], n),
            o => heap(o, u[2]),
            String(n),
          );
        }),
      () =>
        deal([1, 2, 3, 4, 5]).map((n, i) =>
          num(x.count(things[i][w]), inRows(n, things[i][2]), n, 1, 5),
        ),
    ],
    b: [
      () =>
        deal(span(4, 10)).map((n, i) =>
          num(x.count(things[i][w]), inRows(n, things[i][2]), n, 3, 10),
        ),
      () =>
        things.map((t, i) => {
          const o = shuffled(span(2, 9))
              .slice(0, 3)
              .sort((a, b) => a - b),
            most = i % 2 === 0,
            r = o[most ? 2 : 0];
          return task(
            (most ? x.most : x.least)(t[w]),
            whichOfThree(most ? 2 : 0, true),
            r,
            o.filter(v => v !== r),
            n => heap(n, t[2]),
            String(r),
          );
        }),
      () =>
        deal(['ab', 'aab', 'abb', 'abc']).map((p, i) => {
          const f = shuffled(SHAPES),
            c = shuffled(SIX_COLOURS),
            d = 'abc'.split('').map((_, j) => f[j][2](col(c[j])[0])),
            n = p.length === 2 ? randomInt(4, 5) : randomInt(5, 6),
            q = j => 'abc'.indexOf(p[j % p.length]);
          return task(
            x.next,
            inLine([...span(0, n - 1).map(j => d[q(j)]), GAP_BOX]),
            q(n),
            [0, 1, 2].filter(j => j !== q(n)),
            j => drawing(d[j]),
          );
        }),
      () => {
        const used = [];
        return deal(span(1, 7)).map((a, i) => {
          /* the gap goes where the answer is a new one, if there is such a place */
          const free = [0, 1, 2, 3].filter(j => !used.includes(a + j)),
            g = i < 4 ? 3 : randomItem(free.length ? free : [0, 1, 2, 3]);
          used.push(a + g);
          return num(
            g === 3 ? x.after : x.num,
            inLine(
              [0, 1, 2, 3].map(j => (j === g ? GAP_BOX : figure(a + j))),
              84,
            ),
            a + g,
            1,
            10,
          );
        });
      },
      () =>
        deal([0, 1, 2, 3, 4, 5]).map((k, i) => {
          const c = shuffled(SIX_COLOURS).map(col),
            o = others([0, 1, 2, 3, 4, 5], k, 1)[0];
          return task(x.odd, '', 0, [1, 2, 3], j => art.shape(j ? k : o, c[i < 4 ? 0 : j]));
        }),
      () =>
        /* every result from 2 to 8 once, the small ones first; one comes a second time */
        [...shuffled(span(2, 5)), ...shuffled([randomInt(2, 4), 6, 7, 8])].map((s, i) => {
          const a = randomInt(Math.max(1, s - 5), Math.min(5, s - 1)),
            b = s - a,
            t = things[i][2],
            W = (s + 1) * 48;
          return num(
            a > 1 && i % 2 ? x.more(a, b, things[i][w]) : x.sum,
            drawing(
              span(0, s)
                .map(j =>
                  j === a
                    ? shifted(
                        j * 48 + 24,
                        0,
                        '<path d="M-13 0H13M0-13V13" stroke="#173b34" stroke-width="7" stroke-linecap="round"/>',
                      )
                    : countable(j * 48 + 24, 0, t),
                )
                .join(''),
              `0 -26 ${W} 52`,
            ),
            s,
            1,
            9,
            x.sumIs(a, b),
          );
        }),
    ],
  };
  return make[op][l]();
}
/* pictures for the level buttons */
const LITTLE_ICON = {
  a: [
    drawing(
      shifted(-24, 0, '<circle r="20" fill="#e8483f"/>') +
        shifted(24, 0, '<circle r="20" fill="#3f7fe0"/>'),
      '-50 -24 100 48',
    ),
    drawing(
      shifted(-26, 0, `<g transform="scale(.5)">${SHAPES[2][2]('#8a4fd8')}</g>`) +
        shifted(26, 0, `<g transform="scale(.5)">${SHAPES[3][2]('#f2b51d')}</g>`),
      '-50 -24 100 48',
    ),
    whichOfThree(2),
    littleDino(3, BABY_COLOURS[0], 1, 'shade'),
    drawing(arrange(2, THINGS[0][2], 3), '-60 -26 120 52'),
    drawing(
      `<g transform="scale(.52)">${shifted(-62, 0, figure(1))}${figure(2)}${shifted(62, 0, figure(3))}</g>`,
      '-54 -24 108 48',
    ),
  ],
  b: [
    drawing(
      `<g transform="scale(.52)">${shifted(-45, 0, figure(5))}${shifted(35, 0, figure(10))}</g>`,
      '-54 -24 108 48',
    ),
    whichOfThree(2, true),
    drawing(
      [0, 1, 2]
        .map(i =>
          shifted(
            i * 34 - 34,
            0,
            `<g transform="scale(.36)">${SHAPES[i % 2][2](i % 2 ? '#3f7fe0' : '#e8483f')}</g>`,
          ),
        )
        .join(''),
      '-54 -20 108 40',
    ),
    drawing(
      `<g transform="scale(.48)">${shifted(-90, 0, figure(3))}${GAP_BOX}${shifted(90, 0, figure(5))}</g>`,
      '-66 -24 132 48',
    ),
    drawing(
      [0, 1, 2]
        .map(i =>
          shifted(i * 34 - 34, 0, `<circle r="13" fill="${i === 1 ? '#f2603c' : '#8fbdb0'}"/>`),
        )
        .join(''),
      '-54 -20 108 40',
    ),
    drawing(
      shifted(-34, 0, THINGS[0][2]) +
        '<path d="M-9 0H9M0-9V9" stroke="#173b34" stroke-width="6" stroke-linecap="round"/>' +
        shifted(34, 0, THINGS[0][2]),
      '-60 -26 120 52',
    ),
  ],
};
const littleIcon = (op, i, theme) =>
  theme === 'uni' && op === 'a' && i === 3
    ? littleUni(0, BABY_COLOURS[0], 1, 'shade')
    : LITTLE_ICON[op][i];
