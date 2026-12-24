/* The four German cases: sentences, stories and the tasks made from them. The topic is German, whatever language the menus use. */
const GRAM = (() => {
  /* ---------- Inhalte ----------
   Satzteile sind mit | getrennt. Erstes Zeichen: 1 bis 4 = Fall, v = Verb (nach / die Einzahl für "Wer oder was ..."), o = anderes.
   Ein ! am Ende: hier keine Lücke machen. Ein Satzteil im 2. Fall gehört zum Satzteil davor. */
  const SATZ = [
    [
      '1das Einhorn|vfrisst|4den Apfel',
      '1die Fee|vputzt|4die Krone',
      '1der Zwerg|vfindet|4einen Schatz',
      '1das Kind|vstreichelt|4das Einhorn',
      '1die Hexe|vkocht|4eine Suppe',
      '1der Drache|vbewacht|4das Schloss',
      '1ein Stern|verhellt|4den Wald',
      '1das Einhorn|vtrinkt|4das Wasser',
      '1der Igel|vsucht|4eine Höhle',
      '1eine Elfe|vpflückt|4die Blume',
      '1der Frosch|vfängt|4den Ball',
      '1die Eule|vliest|4ein Buch',
      '1das Mädchen|vmalt|4einen Regenbogen',
      '1der Wind|vträgt|4die Wolke',
      '1die Prinzessin|vöffnet|4den Brief',
      '1ein Vogel|vbaut|4das Nest',
    ],
    [
      '1das Einhorn|vhilft|3dem Kind',
      '1die Fee|vschenkt|3dem Einhorn|4einen Stern',
      '1der Zwerg|vdankt|3der Königin',
      '1das Kind|vgibt|3dem Pferd|4eine Karotte',
      '1der Zauberstab|vgehört|3der Fee',
      '1die Hexe|vzeigt|3dem Frosch|4den Weg',
      '1das Einhorn|vfolgt|3einem Stern',
      '1die Mutter|vliest|3dem Kind|4ein Märchen',
      '1der Drache|vgratuliert|3der Prinzessin',
      '1die Elfe|vbringt|3einer Eule|4den Brief',
      '1der Kuchen|vschmeckt|3dem Zwerg',
      '1der Bub|verzählt|3der Oma|4eine Geschichte',
      '1die Krone|vpasst|3der Königin',
      '1das Einhorn|vleiht|3der Fee|4die Decke',
      '1der Wald|vgefällt|3dem Einhorn',
      '1ein Zwerg|vbaut|3dem Vogel|4ein Haus',
    ],
    [
      '1die Mähne|2des Einhorns|vglänzt',
      '1der Zauberstab|2der Fee|vleuchtet',
      '1das Kind|vstreichelt|4die Nase|2des Pferdes',
      '1die Krone|2der Königin|vfunkelt',
      '1der Zwerg|vsucht|4den Hut|2des Zauberers',
      '1das Horn|2des Einhorns|vheilt|4den Vogel',
      '1die Tür|2des Schlosses|vknarrt',
      '1der Drache|vbewacht|4den Schatz|2des Königs',
      '1der Schweif|2eines Einhorns|vschimmert',
      '1die Elfe|vhört|4das Lied|2der Nachtigall',
      '1das Haus|2der Hexe|vgefällt|3dem Frosch',
      '1das Licht|2des Mondes|vzeigt|3dem Kind|4den Weg',
      '1der Bub|vfindet|4den Ball|2seiner Schwester',
      '1der Duft|2einer Blume|vlockt|4die Biene',
      '1die Fee|vliest|4den Brief|2eines Kindes',
      '1die Stimme|2der Eule|verschreckt|4den Zwerg',
    ],
    [
      '3dem kleinen Zwerg|vhilft|1das Einhorn',
      'oheute|vschenkt|1die Fee|3ihrer Freundin|4einen Ring',
      '4den goldenen Apfel|vfrisst|1das Einhorn|osofort',
      '1die Einhörner|vfolgen/folgt|3dem Regenbogen!',
      '1die Kinder|vfüttern/füttert|4die Pferde',
      '3den Elfen!|vgefällt|1der Tanz|2der Einhörner',
      '4einen silbernen Stern|vschenkt|1der Mond|3seiner Tochter',
      '1ich!|vhelfe/hilft|3dir!|ogerne',
      'oleise|verzählt|1die Eule|3ihren Kindern|4ein Geheimnis',
      '1das Fell|2der jungen Einhörner|vglitzert|osilbern',
      '4ihn!|vsieht|1die Hexe|onicht',
      'oabends|vputzt|1der Zwerg|4die Hufe|2seines Einhorns',
      '3mir!|vgefällt|1dein Einhorn',
      '3dem Bruder|2der Prinzessin|vgehört|1ein weißes Pferd',
      '1der Drache|vverrät|3den Zwergen|4das Geheimnis|2des Waldes',
      '4die Kutsche|2der Königin|vziehen/zieht|1vier Einhörner!',
    ],
  ];
  /* Geschichten: je 8 Schritte, vorne der gefragte Fall */
  const STORY = [
    [
      'Der blasse Regenbogen',
      [
        '1:ohoch über dem Wald|vsteht|1der Regenbogen',
        '4:oplötzlich|vverliert|1der Regenbogen|4seine Farben',
        '4:1das kleine Einhorn|vfragt|4die alte Eule',
        '3:1die Eule|vzeigt|3dem Einhorn|4einen geheimen Weg',
        '2:1das Haus|2der Hexe|vist|oganz bunt',
        '4:1die Hexe|vhat|4die Farben|oin einem Glas',
        '3:1die Hexe|vgibt|3dem tapferen Einhorn|4das Glas',
        '1:1alle Tiere|vfeiern/feiert|4das Wunder',
      ],
    ],
    [
      'Der Kuchendieb',
      [
        '4:oheute|vfeiert|1die Elfe|4ihren Geburtstag',
        '3:1das Einhorn|vbackt|3der Elfe|4einen Kuchen',
        '2:1der Duft|2des Kuchens|vweckt|4den Drachen',
        '4:1der Drache|vfrisst|4den ganzen Kuchen',
        '3:3der Elfe|vlaufen/läuft|1Tränen|oüber die Wangen',
        '1:ojetzt|vtut|3dem Drachen|1die Elfe|oleid',
        '3:1er|vholt|3allen Gästen|4ein riesiges Eis',
        '2:1das Lachen|2der Freunde|vklingt|odurch den Wald',
      ],
    ],
    [
      'Ein Einhorn in der Schule',
      [
        '1:oam Montag|vsteht|1ein Einhorn|ovor der Klasse',
        '3:1die Lehrerin|vgibt|3dem Einhorn|4einen Stuhl',
        '1:oleider|vist|1der Stuhl|3dem Einhorn|oviel zu klein',
        '4:1die Kinder|vbewundern/bewundert|4das glitzernde Horn',
        '2:oin der Pause|vfrisst|1es|4die Jause|2des Direktors',
        '4:1der Direktor|vruft|4die Feuerwehr',
        '3:3den Kindern|vfällt|1eine gute Idee|oein',
        '2:ojetzt|vmäht|1das Einhorn|4den Rasen|2der Schule',
      ],
    ],
    [
      'Der verlorene Stern',
      [
        '1:oin dieser Nacht|vfallen/fällt|1viele Sterne|ovom Himmel',
        '4:4einen kleinen Stern|vfindet|1das Einhorn|oim Gras',
        '3:3dem Stern|vfehlt|1seine Familie',
        '2:1das Leuchten|2des Sterns|vwird|oimmer schwächer',
        '4:oschnell|vruft|1der Mond|4die Eulen',
        '2:1die Flügel|2der Eulen|vtragen/trägt|4den Stern|onach oben',
        '1:3seiner Mutter|vfällt|1der kleine Stern|oum den Hals',
        '3:ozum Dank|vschenken/schenkt|1die Sterne|3dem Einhorn|4einen silbernen Schweif',
      ],
    ],
  ];
  const WORT = {
    m: [
      ['Stern', 'Sterns'],
      ['Zwerg', 'Zwergs'],
      ['Baum', 'Baumes'],
      ['Ring', 'Rings'],
      ['Frosch', 'Frosches'],
      ['Wald', 'Waldes'],
      ['Apfel', 'Apfels'],
      ['Drache', 'Drachen', 'Drachen'],
      ['Bär', 'Bären', 'Bären'],
    ],
    n: [
      ['Einhorn', 'Einhorns'],
      ['Kind', 'Kindes'],
      ['Pferd', 'Pferdes'],
      ['Schloss', 'Schlosses'],
      ['Haus', 'Hauses'],
      ['Buch', 'Buches'],
    ],
    f: ['Fee', 'Hexe', 'Krone', 'Blume', 'Königin', 'Wolke'].map(w => [w, w]),
    p: [
      ['Sterne', 'Sternen'],
      ['Einhörner', 'Einhörnern'],
      ['Feen', 'Feen'],
      ['Kinder', 'Kindern'],
      ['Zwerge', 'Zwergen'],
      ['Pferde', 'Pferden'],
      ['Bäume', 'Bäumen'],
      ['Kronen', 'Kronen'],
    ],
  };
  const ART = {
    der: {
      m: ['der', 'des', 'dem', 'den'],
      n: ['das', 'des', 'dem', 'das'],
      f: ['die', 'der', 'der', 'die'],
      p: ['die', 'der', 'den', 'die'],
    },
    ein: {
      m: ['ein', 'eines', 'einem', 'einen'],
      n: ['ein', 'eines', 'einem', 'ein'],
      f: ['eine', 'einer', 'einer', 'eine'],
    },
  };
  const FALL = [
    ,
    { q: 'Wer oder was?', n: 'Werfall', l: 'Nominativ', z: 'der Zwerg' },
    { q: 'Wessen?', n: 'Wesfall', l: 'Genitiv', z: 'des Zwergs' },
    { q: 'Wem?', n: 'Wemfall', l: 'Dativ', z: 'dem Zwerg' },
    { q: 'Wen oder was?', n: 'Wenfall', l: 'Akkusativ', z: 'den Zwerg' },
  ];
  const L = ['Alle 4 Fälle', 'Mehr 3. Fall', 'Mehr 2. Fall', 'Knifflig'],
    L2 = ['Einfache Sätze', 'Oft „Wem?“', 'Oft „Wessen?“', 'Schwere Sätze'];
  const MODES = [
    { n: 'Fragen', w: 'Welche Frage passt zum Satzteil?' },
    { n: 'Fälle', w: 'In welchem Fall steht der Satzteil?' },
    { n: 'Finden', w: 'Suche den richtigen Satzteil.' },
    { n: 'Einsetzen', w: 'Welcher Artikel gehört in die Lücke?' },
    {
      n: 'Zaubern',
      w: 'Verwandle ein Wort in einen anderen Fall.',
      lv: [
        ['der …', 'des, dem, den'],
        ['das … und die …', 'auch die Fee'],
        ['ein und eine', 'ein Stern'],
        ['Mehrzahl', 'die Einhörner'],
      ],
    },
    {
      n: 'Geschichten',
      w: 'Finde die Fälle in einer Geschichte.',
      lv: STORY.map((s, i) => [s[0], 'Geschichte ' + (i + 1)]),
    },
  ];
  const cap = s => s[0].toUpperCase() + s.slice(1);
  /* Satz zerlegen: Teile, und Gruppen (Satzteil samt 2. Fall) */
  function parse(str) {
    const seg = str.split('|').map((s, i) => {
      let t = s.slice(1),
        nogap = t.endsWith('!');
      if (nogap) t = t.slice(0, -1);
      const k = s[0],
        [x, sg] = t.split('/');
      return { k: k === 'v' || k === 'o' ? k : +k, x, sg: sg || x, nogap, i };
    });
    const grp = [];
    for (const s of seg)
      if (s.k === 2) grp.at(-1).g = s;
      else grp.push({ h: s });
    return { seg, grp };
  }
  const gt = g => g.h.x + (g.g ? ' ' + g.g.x : '');
  /* die passende Frage bauen, zum Beispiel: Wem hilft das Einhorn? */
  function ask4(p, k) {
    const v = p.grp.find(g => g.h.k === 'v').h,
      sub = p.grp.find(g => g.h.k === 1),
      X = p.grp.find(g => (k === 2 ? g.g : g.h.k === k)),
      rest = p.grp
        .filter(g => g !== X && g !== sub && g.h.k !== 'v')
        .sort((a, b) => (a.h.k === 4 && b.h.k === 3 ? 1 : a.h.k === 3 && b.h.k === 4 ? -1 : 0))
        .map(gt);
    const q = k === 2 ? 'Wessen ' + X.h.x.replace(/^\S+ /, '') : FALL[k].q.slice(0, -1);
    return (
      [q, X === sub && k === 1 ? v.sg : v.x, ...(X === sub ? [] : [gt(sub)]), ...rest].join(' ') +
      '?'
    );
  }
  const ansOf = (p, k) =>
    k === 2 ? p.seg.find(s => s.k === 2).x : gt(p.grp.find(g => g.h.k === k));
  /* der Zwergen-Trick: den Satzteil gegen "Zwerg" tauschen */
  function dwarf(p, k) {
    let out = [],
      skip = false;
    for (const s of p.seg) {
      if (s.k === 2 && skip) {
        skip = false;
        continue;
      }
      if (s.k === k) {
        out.push('<b class="f f' + k + '">' + FALL[k].z + '</b>');
        skip = k !== 2;
      } else {
        out.push(s.k === 'v' && k === 1 ? s.sg : s.x);
        skip = false;
      }
    }
    let r = out.join(' ') + '.';
    return r.replace(/^(<b[^>]*>)?(.)/, (m, a, b) => (a || '') + b.toUpperCase());
  }
  const cases = p => p.seg.filter(s => typeof s.k === 'number').map(s => s.k);

  /* ---------- tasks: f is the case asked for, m the kind of task ---------- */
  /* je Level: welche Fälle vorkommen; immer alle vier, in der Mitte einer öfter */
  const PLAN = [
    [1, 2, 3, 4, 1, 2, 3, 4],
    [3, 1, 3, 4, 3, 2, 3, 4],
    [2, 1, 2, 4, 2, 3, 2, 1],
    [1, 2, 3, 4, 1, 2, 3, 4],
  ];
  /* die einfachen Sätze gelten für die ersten drei Level, die schweren für das letzte */
  const EASY = SATZ.slice(0, 3).flat(),
    HARD = SATZ[3];
  const FORMS = [
    ['der', 'die', 'das', 'den', 'dem', 'des'],
    ['ein', 'eine', 'einen', 'einem', 'einer', 'eines'],
  ];
  const forms = w =>
    FORMS.find(f => f.includes(w)) ||
    (r => ['', 'e', 'en', 'em', 'er', 'es'].map(x => r + x))(
      w.replace(/(ihr|sein|dein)(e[nmrs]?)?$/, '$1'),
    );
  function tasks(m, l) {
    if (m === 5)
      return STORY[l][1].map((s, i, a) => ({
        p: parse(s.slice(2)),
        f: +s[0],
        before: i ? a[i - 1].slice(2) : '',
        title: STORY[l][0],
      }));
    if (m === 4) {
      const kind = l === 2 ? 'ein' : 'der',
        pool = [['m'], ['n', 'f'], ['m', 'n', 'f'], ['p']][l].flatMap(x =>
          WORT[x].map(w => [x, w]),
        ),
        words = dealFresh('words' + l, pool, ROUND_LENGTH, ([, w]) => w[0]),
        ks = shuffled([2, 3, 4, 2, 3, 4, ...shuffled([2, 3, 4]).slice(1)]),
        out = [];
      for (let i = 0; i < ROUND_LENGTH; i++) {
        const [x, w] = words[i],
          k = ks[i],
          A = ART[kind][x];
        const nf = j =>
            x === 'p'
              ? j === 2
                ? w[1]
                : w[0]
              : x === 'f'
                ? w[0]
                : j === 1
                  ? w[1]
                  : j
                    ? w[2] || w[0]
                    : w[0],
          all = [0, 1, 2, 3].map(j => A[j] + ' ' + nf(j)),
          o = new Set(all);
        for (const e of kind === 'ein' ? ['einen', 'einem', 'eines'] : ['den', 'dem', 'des'])
          if (o.size < 4) o.add(e + ' ' + w[0]);
        out.push({
          verb: true,
          start: all[0],
          f: k,
          ans: all[k - 1],
          opts: shuffled([...o].slice(0, 4)),
        });
      }
      return out;
    }
    const pool = l < 3 ? EASY : HARD,
      list = l < 3 ? 'easyCases' : 'hardCases';
    let ks = shuffled(PLAN[l]),
      bag = shuffledByAge(list, pool).map(s => ({ ...parse(s), s })),
      out = [];
    const ok = (p, k) => cases(p).includes(k) && (m !== 3 || !p.seg.find(s => s.k === k).nogap);
    /* seltene Fälle zuerst verteilen, dann mischen */
    ks.sort((a, b) => bag.filter(p => ok(p, a)).length - bag.filter(p => ok(p, b)).length);
    for (const k of ks) {
      const i = bag.findIndex(p => ok(p, k));
      out.push({ p: bag.splice(i, 1)[0], f: k });
    }
    remember(
      list,
      out.map(q => q.p.s),
      pool.length / 2,
    );
    out = shuffled(out);
    if (m === 3)
      for (const q of out) {
        const w = q.p.seg.find(s => s.k === q.f).x.split(' ')[0];
        q.ans = w;
        q.opts = shuffled([w, ...shuffled(forms(w).filter(x => x !== w)).slice(0, 3)]);
      }
    return out;
  }
  const FRAME = { 2: 'Das ist der Name …', 3: 'Ich helfe …', 4: 'Ich sehe …' };
  const plainS = p => cap(p.seg.map(s => s.x).join(' ')) + '.';
  /* auf dem Satzzeichen klebt kein Leerzeichen; done = gelöst */
  function sentence(q, done) {
    let first = true;
    return (
      q.p.seg
        .map(s => {
          let x = first ? cap(s.x) : s.x;
          const w = first;
          first = false;
          if (s.k !== q.f) return x;
          if (q.m === 3) {
            const [a, ...r] = s.x.split(' ');
            return `<span class="gap ${done ? 'done f' + q.f : ''}">${done ? (w ? cap(a) : a) : '&nbsp;'}</span> ${r.join(' ')}`;
          }
          return `<mark class="${done ? 'done f' + q.f : ''}">${x}</mark>`;
        })
        .join(' ') + '.'
    );
  }
  const fallB = f => `<b>${f}. Fall</b>`;
  const EAR =
    '<button id="earB" aria-label="Vorlesen"><svg width="24" height="22" viewBox="0 0 26 24"><path d="M3 9h5l6-5v16l-6-5H3z" fill="currentColor"/><path d="M18 8q3 4 0 8M21 5q5 7 0 14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg></button>';
  const question = q =>
    q.m === 0
      ? 'Welche Frage passt zum markierten Satzteil?'
      : q.m === 1 || q.m === 5
        ? 'In welchem Fall steht der markierte Satzteil?'
        : q.m === 2
          ? `Tippe an, was im ${fallB(q.f)} steht. ${FALL[q.f].q}`
          : q.m === 3
            ? `Setze den ${fallB(q.f)} ein. ${FALL[q.f].q}`
            : `Zaubere das Wort in den ${fallB(q.f)}. ${FALL[q.f].q}`;
  /* no reading aloud where it would give the answer away */
  const loud = q =>
    q.verb || q.m === 3 ? '' : (q.before ? plainS(parse(q.before)) + ' ' : '') + plainS(q.p);
  function text(q, done, talk) {
    if (q.verb)
      return done
        ? `${FRAME[q.f].replace('…', '')}<mark class="done f${q.f}">${q.ans}</mark>.`
        : `<mark>${q.start}</mark>`;
    const ear = talk && loud(q) ? EAR : '';
    if (q.m === 2)
      return (
        ear +
        `<div class="chips">${q.p.seg.map((s, i) => `<button data-i="${i}" ${done ? `disabled${s.k === q.f ? ` class="ok f${q.f}"` : ''}` : ''}>${i ? s.x : cap(s.x)}</button>`).join('')}</div>`
      );
    return (
      ear +
      (q.title && !q.before ? `<h2>${q.title}</h2>` : '') +
      (q.before ? `<span class="alt">${plainS(parse(q.before))}</span>` : '') +
      sentence(q, done)
    );
  }
  const options = q =>
    q.m === 2
      ? ''
      : q.opts
        ? q.opts
            .map(
              o =>
                `<button data-o="${o}">${q.m === 3 && q.p.seg[0].k === q.f ? cap(o) : o}</button>`,
            )
            .join('')
        : [1, 2, 3, 4]
            .map(
              k =>
                `<button class="f${k}" data-o="${k}">${q.m === 0 ? FALL[k].q : `${k}. Fall<small>${FALL[k].n} · ${FALL[k].l}</small>`}</button>`,
            )
            .join('');
  const right = (q, d) =>
    q.m === 2 ? q.p.seg[+d.i].k === q.f : q.opts ? d.o === q.ans : +d.o === q.f;
  /* what the right answer teaches */
  const why = q =>
    q.verb
      ? `<p>${FALL[q.f].q} <b class="f f${q.f}">${q.ans}</b> · ${q.f}. Fall (${FALL[q.f].n})</p>`
      : `<p>${ask4(q.p, q.f)} <b class="f f${q.f}">${cap(ansOf(q.p, q.f))}.</b> ${q.f}. Fall (${FALL[q.f].n})</p>`;
  function hint(q, deep) {
    const ask = () => `<p>Frag so: <b>${ask4(q.p, q.f)}</b></p>`,
      zwerg = s =>
        `<p>${s} ${q.verb ? FRAME[q.f].replace('…', '') + `<b class="f f${q.f}">${FALL[q.f].z}</b>.` : dwarf(q.p, q.f)}</p>`;
    if (q.verb)
      return deep
        ? zwerg('Beim Zwerg heißt es:')
        : `<p>Sprich den Satz fertig: <b>${FRAME[q.f]}</b></p>`;
    if (q.m === 0)
      return (
        zwerg('Zwergen-Trick:') +
        (deep ? '<p>der → Wer? des → Wessen? dem → Wem? den → Wen?</p>' : '')
      );
    if (q.m === 3) return deep ? zwerg('Beim Zwerg heißt es:') : ask();
    if (q.m === 2) return ask() + (deep ? zwerg('Zwergen-Trick:') : '');
    return deep
      ? ask() + '<p>Wer? 1. · Wessen? 2. · Wem? 3. · Wen? 4.</p>'
      : zwerg('Zwergen-Trick:');
  }
  const EN = [
    ['All 4 cases', 'Easy sentences'],
    ['More 3rd case', 'Often „Wem?“'],
    ['More 2nd case', 'Often „Wessen?“'],
    ['Tricky', 'Hard sentences'],
  ];
  const levels = (m, lang) => MODES[m].lv || (lang === 'de' ? L.map((x, i) => [x, L2[i]]) : EN);
  return {
    MODES,
    levels,
    tasks: (m, l) => tasks(m, l).map(q => ({ ...q, m, typ: 'fall' })),
    question,
    text,
    options,
    right,
    why,
    hint,
    loud,
  };
})();
