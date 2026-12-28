/* Inhalte der Leseübung. "|" trennt Silben. */
const WORT = {
  // Artikel, Wort mit Silben, Zeichnung (100 x 100)
  Sonne: [
    'die',
    'Son|ne',
    '<g stroke="#f2a51d" stroke-width="7" stroke-linecap="round"><path d="M50 6v11M50 83v11M6 50h11M83 50h11M19 19l8 8M73 73l8 8M81 19l-8 8M27 73l-8 8"/></g><circle cx="50" cy="50" r="25" fill="#ffd04a"/>',
  ],
  Mond: [
    'der',
    'Mond',
    '<path d="M62 8A43 43 0 1 0 90 66 36 36 0 0 1 62 8Z" fill="#f5c93c" stroke="#c9961a" stroke-width="3"/>',
  ],
  Stern: [
    'der',
    'Stern',
    '<path d="M50 6 63 37 96 40 71 62 79 95 50 77 21 95 29 62 4 40 37 37Z" fill="#ffd04a" stroke="#d99a12" stroke-width="3" stroke-linejoin="round"/>',
  ],
  Wolke: [
    'die',
    'Wol|ke',
    '<path d="M26 76a19 19 0 0 1-2-38 25 25 0 0 1 47-6 22 22 0 0 1 4 44Z" fill="#e4eff6" stroke="#7fa3b8" stroke-width="4"/>',
  ],
  Baum: [
    'der',
    'Baum',
    '<path d="M43 58h14l4 38H39Z" fill="#8a5524"/><circle cx="32" cy="48" r="21" fill="#3f9a4b"/><circle cx="68" cy="48" r="21" fill="#2f8440"/><circle cx="50" cy="28" r="24" fill="#4fae59"/>',
  ],
  Blume: [
    'die',
    'Blu|me',
    '<path d="M50 50v46M50 82q-20 0-24-18 20 0 24 18M50 88q18-2 22-18-18 2-22 18" stroke="#3f9a4b" stroke-width="5" fill="#5bb866"/><g fill="#e9559b"><circle cx="50" cy="17" r="13"/><circle cx="70" cy="31" r="13"/><circle cx="62" cy="53" r="13"/><circle cx="38" cy="53" r="13"/><circle cx="30" cy="31" r="13"/></g><circle cx="50" cy="37" r="11" fill="#ffd04a"/>',
  ],
  Pilz: [
    'der',
    'Pilz',
    '<path d="M38 50h24l5 42H33Z" fill="#fff0d0" stroke="#c9a96a" stroke-width="3"/><path d="M6 56C8 22 30 8 50 8s42 14 44 48Z" fill="#d93a2b"/><circle cx="34" cy="32" r="7" fill="#fff"/><circle cx="60" cy="24" r="6" fill="#fff"/><circle cx="72" cy="44" r="7" fill="#fff"/><circle cx="48" cy="46" r="5" fill="#fff"/>',
  ],
  Blatt: [
    'das',
    'Blatt',
    '<path d="M14 88C2 40 40 6 90 10 94 60 62 98 22 80Z" fill="#4fae59"/><path d="M10 94 72 28M36 66l-4-26M36 66l28 0M54 47l-2-20M54 47l22-1" stroke="#26703a" stroke-width="4" fill="none" stroke-linecap="round"/>',
  ],
  Haus: [
    'das',
    'Haus',
    '<path d="M18 46h64v48H18Z" fill="#ffe3a6" stroke="#b98a35" stroke-width="3"/><path d="M6 50 50 10 94 50Z" fill="#d93a2b"/><path d="M28 94V66h18v28Z" fill="#8a5524"/><path d="M56 60h18v16H56Z" fill="#8fd0f0" stroke="#b98a35" stroke-width="3"/>',
  ],
  Hut: [
    'der',
    'Hut',
    '<ellipse cx="50" cy="74" rx="46" ry="11" fill="#5a3a1c"/><path d="M24 74 30 24q20-10 40 0l6 50Q50 84 24 74Z" fill="#86572a"/><path d="M25 60q25 9 50 0l1 13q-26 9-52 0Z" fill="#ffd04a"/>',
  ],
  Ball: [
    'der',
    'Ball',
    '<circle cx="50" cy="50" r="42" fill="#3f7fe0"/><path d="M50 8a42 42 0 0 1 0 84Q84 50 50 8M50 8a42 42 0 0 0 0 84Q16 50 50 8" fill="#ffd04a"/><circle cx="50" cy="50" r="42" fill="none" stroke="#28539a" stroke-width="3"/>',
  ],
  Boot: [
    'das',
    'Boot',
    '<path d="M48 8v60" stroke="#8a5524" stroke-width="5"/><path d="M52 10 84 60H52Z" fill="#fff" stroke="#9bb" stroke-width="3"/><path d="M44 22V60H18Z" fill="#ffd04a"/><path d="M8 66h84L78 88H24Z" fill="#d93a2b"/><path d="M2 92q12-8 24 0t24 0 24 0 24 0" stroke="#3f7fe0" stroke-width="5" fill="none"/>',
  ],
  Buch: [
    'das',
    'Buch',
    '<path d="M8 22q24-8 42 4 18-12 42-4v60q-24-8-42 4-18-12-42-4Z" fill="#fff" stroke="#2c63b8" stroke-width="6" stroke-linejoin="round"/><path d="M50 26v58M18 38q12-3 22 2M18 52q12-3 22 2M18 66q12-3 22 2M82 38q-12-3-22 2M82 52q-12-3-22 2M82 66q-12-3-22 2" stroke="#2c63b8" stroke-width="3" fill="none"/>',
  ],
  Vulkan: [
    'der',
    'Vul|kan',
    '<circle cx="46" cy="14" r="10" fill="#c9c2bd"/><circle cx="60" cy="10" r="8" fill="#ded8d3"/><path d="M4 94 36 32H64L96 94Z" fill="#8a4a35"/><path d="M36 32H64L70 46 62 62 56 46 48 72 42 48 33 54 30 44Z" fill="#ff8a1f"/>',
  ],
  Apfel: [
    'der',
    'Ap|fel',
    '<path d="M50 30C20 12 6 40 14 64 22 92 40 98 50 90 60 98 78 92 86 64 94 40 80 12 50 30Z" fill="#d93a2b"/><path d="M50 32Q48 16 56 6" stroke="#6b3f18" stroke-width="5" fill="none"/><path d="M56 18Q68 2 86 10 76 26 56 18" fill="#4fae59"/>',
  ],
  Auto: [
    'das',
    'Au|to',
    '<path d="M4 72V54q2-6 12-8l14-20q4-4 10-4h24q6 0 10 5l12 19q10 2 11 10v16Z" fill="#3f7fe0"/><path d="M28 46 37 31H49V46ZM55 46V31h11l9 15Z" fill="#d9f0fb"/><circle cx="26" cy="74" r="12" fill="#222"/><circle cx="26" cy="74" r="5" fill="#ccc"/><circle cx="75" cy="74" r="12" fill="#222"/><circle cx="75" cy="74" r="5" fill="#ccc"/>',
  ],
  Banane: [
    'die',
    'Ba|na|ne',
    '<path d="M18 10C16 60 44 88 90 80 96 78 96 70 90 68 58 66 36 46 30 10Z" fill="#ffd93b" stroke="#c99a12" stroke-width="4" stroke-linejoin="round"/><path d="M17 10h14l-1-7H19Z" fill="#6b3f18"/>',
  ],
  Birne: [
    'die',
    'Bir|ne',
    '<path d="M50 14C36 14 36 34 30 46 12 62 20 94 50 94S88 62 70 46C64 34 64 14 50 14Z" fill="#b9cf3a"/><path d="M50 16 55 3" stroke="#6b3f18" stroke-width="5"/><path d="M54 12Q68-2 82 8 70 20 54 12" fill="#4fae59"/>',
  ],
  Tomate: [
    'die',
    'To|ma|te',
    '<circle cx="50" cy="56" r="39" fill="#e2402c"/><path d="M50 22 56 8 60 22 78 18 66 32 72 46 52 36 34 46 38 32 22 22 42 22Z" fill="#3f9a4b"/>',
  ],
  Karotte: [
    'die',
    'Ka|rot|te',
    '<path d="M34 34Q50 24 66 34 66 66 50 97 34 66 34 34Z" fill="#f0873a"/><path d="M38 50h12M50 64h10M43 76h8" stroke="#b85a14" stroke-width="3"/><path d="M50 30Q30 18 34 4 48 10 50 30 48 6 56 1 62 12 50 30 62 8 74 10 70 26 50 30" fill="#3f9a4b"/>',
  ],
  Rakete: [
    'die',
    'Ra|ke|te',
    '<path d="M40 76 50 99 60 76Z" fill="#ff9a1f"/><path d="M30 54 14 80 34 74ZM70 54 86 80 66 74Z" fill="#d93a2b"/><path d="M50 2C28 22 28 54 34 78H66C72 54 72 22 50 2Z" fill="#eef2f6" stroke="#8796a5" stroke-width="3"/><circle cx="50" cy="38" r="10" fill="#3f7fe0" stroke="#8796a5" stroke-width="4"/>',
  ],
  Schnecke: [
    'die',
    'Schne|cke',
    '<path d="M4 86H74Q92 84 92 56" stroke="#e0b070" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M88 48 82 30M95 48 98 31" stroke="#b98a4a" stroke-width="3" stroke-linecap="round"/><circle cx="42" cy="52" r="31" fill="#a8632a"/><path d="M42 52q8-8 10 3 0 14-14 12-16-4-13-20 6-18 26-13 16 6 14 24" stroke="#5f3410" stroke-width="5" fill="none"/>',
  ],
  Schlange: [
    'die',
    'Schlan|ge',
    '<path d="M8 88H60Q84 86 80 70 76 58 48 58 22 56 26 38 32 24 66 26" stroke="#4fae59" stroke-width="15" fill="none" stroke-linecap="round"/><ellipse cx="72" cy="24" rx="17" ry="12" fill="#4fae59"/><circle cx="77" cy="20" r="3" fill="#111"/><path d="M88 27h9l3-4M97 27l3 4" stroke="#d93a2b" stroke-width="2.5" fill="none"/>',
  ],
  Regenschirm: [
    'der',
    'Re|gen|schirm',
    '<path d="M50 46V84q0 10-9 10t-9-9" stroke="#6b3f18" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M4 52C8 20 30 8 50 8s42 12 46 44q-12-9-23 0-11-9-23 0-11-9-23 0-11-9-23 0Z" fill="#8d5fe0"/><path d="M27 52Q30 18 50 8 70 18 73 52" stroke="#5f39ad" stroke-width="3" fill="none"/>',
  ],
  Fisch: [
    'der',
    'Fisch',
    '<path d="M66 50 96 26V74Z" fill="#e0702a"/><path d="M4 50Q34 12 76 50 34 88 4 50Z" fill="#f79a3e"/><circle cx="22" cy="45" r="5" fill="#fff"/><circle cx="21" cy="45" r="2.6" fill="#111"/><path d="M38 34q10 16 0 32M50 36q9 14 0 28" stroke="#fff" stroke-width="4" fill="none"/>',
  ],
  Leiter: [
    'die',
    'Lei|ter',
    '<path d="M30 4 24 96M70 4l6 92M30 20h41M28 38h44M27 56h46M26 74h48" stroke="#a8692c" stroke-width="7" stroke-linecap="round"/>',
  ],
  Kerze: [
    'die',
    'Ker|ze',
    '<path d="M34 40h32v50H34Z" fill="#e8574a"/><path d="M34 40h32v8q-5 8-9 0-5 12-10 0-6 7-13 0Z" fill="#ffb3a8"/><path d="M50 40V28" stroke="#333" stroke-width="3"/><path d="M50 2Q64 18 50 32 36 18 50 2Z" fill="#ffb21f"/><path d="M20 88h60v7H20Z" fill="#c9961a"/>',
  ],
  Schlüssel: [
    'der',
    'Schlüs|sel',
    '<circle cx="26" cy="50" r="18" fill="none" stroke="#d9a21b" stroke-width="10"/><path d="M44 50H94M76 50V68M90 50V66" stroke="#d9a21b" stroke-width="10"/>',
  ],
  Knochen: [
    'der',
    'Kno|chen',
    '<path d="M24 40a13 13 0 1 1 14-16L78 60a13 13 0 1 1 0 18 13 13 0 1 1-18 0L22 60a13 13 0 1 1 2-20Z" fill="#fff6dc" stroke="#b79b58" stroke-width="4" transform="translate(0 2)"/>',
  ],
  Trommel: [
    'die',
    'Trom|mel',
    '<path d="M12 38v40q38 24 76 0V38Z" fill="#d93a2b"/><path d="M12 42 26 84 40 50 50 90 60 50 74 84 88 42" stroke="#ffd04a" stroke-width="4" fill="none"/><ellipse cx="50" cy="38" rx="38" ry="14" fill="#fff6dc" stroke="#b79b58" stroke-width="4"/><path d="M40 36 14 8M60 36 86 8" stroke="#8a5524" stroke-width="5" stroke-linecap="round"/>',
  ],
  Tasse: [
    'die',
    'Tas|se',
    '<path d="M72 40q22-2 20 16-2 16-24 16" stroke="#12796e" stroke-width="8" fill="none"/><path d="M14 32H76L70 82Q45 94 20 82Z" fill="#23b5a5"/><path d="M34 24q-6-8 0-18M52 24q-6-8 0-18" stroke="#999" stroke-width="4" fill="none" stroke-linecap="round"/>',
  ],
  Brille: [
    'die',
    'Bril|le',
    '<path d="M6 46 14 34M94 46 86 34M42 50q8-8 16 0" stroke="#333" stroke-width="6" fill="none"/><circle cx="25" cy="54" r="18" fill="#d9f0fb" stroke="#333" stroke-width="6"/><circle cx="75" cy="54" r="18" fill="#d9f0fb" stroke="#333" stroke-width="6"/>',
  ],
  Krone: [
    'die',
    'Kro|ne',
    '<path d="M14 80 6 26 30 48 50 14 70 48 94 26 86 80Z" fill="#ffc929" stroke="#c9901a" stroke-width="4" stroke-linejoin="round"/><circle cx="50" cy="64" r="7" fill="#d92c2c"/><circle cx="28" cy="66" r="5" fill="#3f7fe0"/><circle cx="72" cy="66" r="5" fill="#3f7fe0"/>',
  ],
  Dino: [
    'der',
    'Di|no',
    '<g transform="translate(50 92) scale(.95)">' + LITTLE_DINOS[2](...BABY_COLOURS[4]) + '</g>',
  ],
};
const icon = w => `<svg viewBox="0 0 100 100" aria-hidden="true">${WORT[w][2]}</svg>`;

/* Bild mit einem oder mehreren Dinos */
const SKY = {
  sonne: [
    '#bfe7fa',
    '#8fce7a',
    `<circle cx="28" cy="28" r="15" fill="#ffc929" stroke="#f2a51d" stroke-width="4" stroke-dasharray="4 4"/>`,
  ],
  regen: [
    '#b4c3cd',
    '#6fa870',
    `<path d="M60 34a11 11 0 0 1 0-22 16 16 0 0 1 30-3 13 13 0 0 1 6 25Z" fill="#6f8491"/><path d="${[20, 48, 74, 104, 130, 158, 184].map((x, i) => `M${x} ${44 + (i % 2) * 14}l-5 16M${x + 10} ${84 + (i % 3) * 8}l-5 16`).join('')}" stroke="#2c6fc0" stroke-width="3.5" stroke-linecap="round"/>`,
  ],
  nacht: [
    '#1c2a55',
    '#2c5a4d',
    `<g transform="translate(18 8) scale(.34)">${WORT.Mond[2]}</g><g fill="#fff3b0"><circle cx="80" cy="20" r="3"/><circle cx="118" cy="32" r="2.5"/><circle cx="160" cy="16" r="3"/><circle cx="184" cy="42" r="2.5"/></g>`,
  ],
};
function bild(o) {
  const s = SKY[o.sky || 'sonne'],
    n = o.n || 1,
    obs = o.obj || [];
  const one = (x, y, z, k, c) =>
    `<g transform="translate(${x} ${y}) scale(${z})">${LITTLE_DINOS[k](...BABY_COLOURS[c])}${o.hat != null ? `<g transform="translate(${HAT_SPOTS[k][0]} ${HAT_SPOTS[k][1]}) rotate(-4) scale(${HAT_SPOTS[k][2] * 1.25})">${HATS[o.hat]}</g>` : ''}</g>`;
  const xs =
    n === 1
      ? [[obs.length ? 68 : 100, 126, 1]]
      : n === 2
        ? [
            [60, 126, 0.8],
            [146, 126, 0.8],
          ]
        : n === 3
          ? [
              [42, 126, 0.62],
              [104, 126, 0.62],
              [164, 126, 0.62],
            ]
          : [
              [52, 84, 0.5],
              [142, 84, 0.5],
              [52, 130, 0.5],
              [142, 130, 0.5],
            ];
  const it = obs
    .map(
      (w, i) =>
        `<g transform="translate(${obs.length > 1 ? [122, 160][i] : 124} ${obs.length > 1 ? [88, 46][i] : 60}) scale(${obs.length > 1 ? [0.42, 0.36][i] : 0.7})">${WORT[w][2]}</g>`,
    )
    .join('');
  return `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="${s[0]}"/><path d="M0 ${n === 4 ? 72 : 104}Q60 ${n === 4 ? 64 : 94} 120 ${n === 4 ? 72 : 103}T200 ${n === 4 ? 70 : 100}V140H0Z" fill="${s[1]}"/>${s[2]}${it}${xs.map((p, i) => one(...p, n === 1 ? (o.k ?? 1) : (i + (o.k || 0)) % 4, n === 1 ? (o.c ?? 4) : [1, 7, 6, 4][i])).join('')}</svg>`;
}
const FARBE = [
  ['blau|e', 1],
  ['ro|te', 6],
  ['grü|ne', 4],
  ['gel|be', 7],
];
const NEBEN = [
  ['dem Baum', 'Baum'],
  ['dem Haus', 'Haus'],
  ['der Blu|me', 'Blume'],
  ['dem Au|to', 'Auto'],
  ['dem Pilz', 'Pilz'],
];
const KOPF = [
  ['ei|ne Kro|ne', 3],
  ['ei|ne ro|te Hau|be', 1],
  ['ei|nen brau|nen Hut', 2],
  ['ei|nen blau|en Spitz|hut', 0],
];
const HAT = [
  ['ei|nen Ball', 'Ball'],
  ['ein Buch', 'Buch'],
  ['ei|nen Ap|fel', 'Apfel'],
  ['ei|ne Ker|ze', 'Kerze'],
  ['ei|ne Ka|rot|te', 'Karotte'],
  ['ei|nen Schlüs|sel', 'Schlüssel'],
];
const ZAHL = [
    ['Zwei', 2],
    ['Drei', 3],
    ['Vier', 4],
  ],
  WETTER = [
    ['in der Son|ne', 'sonne'],
    ['im Re|gen', 'regen'],
    ['in der Nacht', 'nacht'],
  ];

const STIMMT = [
  ['Ein Fisch lebt im Was|ser.', 1],
  ['Die Son|ne scheint in der Nacht.', 0],
  ['Ei|ne Schne|cke ist schnel|ler als ein Au|to.', 0],
  ['Ein Ku|chen schmeckt süß.', 1],
  ['Im Win|ter kann es schnei|en.', 1],
  ['Ein Baum hat Schu|he an.', 0],
  ['Der T-Rex hat|te gro|ße Zäh|ne.', 1],
  ['Ei|ne Wo|che hat sie|ben Ta|ge.', 1],
  ['Ba|na|nen wach|sen un|ter dem Bett.', 0],
  ['Ein Hund kann bel|len.', 1],
  ['Mit den Oh|ren kann man hö|ren.', 1],
  ['Ein Schiff fährt auf der Wie|se.', 0],
  ['Di|nos le|gen Ei|er.', 1],
  ['Ei|ne Kat|ze hat sechs Bei|ne.', 0],
  ['Eis ist heiß.', 0],
  ['Aus ei|nem Vul|kan kann La|va kom|men.', 1],
  ['Ein E|le|fant passt in ei|ne Ta|sche.', 0],
  ['Ein Fahr|rad hat zwei Rä|der.', 1],
  ['Der Mond ist ein Stück Kä|se.', 0],
  ['Vö|gel kön|nen Nes|ter bau|en.', 1],
  ['Man putzt die Zäh|ne mit ei|nem Be|sen.', 0],
  ['Nach dem Mon|tag kommt der Diens|tag.', 1],
  ['Ei|ne Lei|ter hat Spros|sen.', 1],
  ['Im Som|mer tra|gen wir di|cke Hand|schu|he.', 0],
];

const SATZ = [
  'Der Di|no frisst ein Blatt.',
  'Das Ei liegt im Nest.',
  'Heu|te scheint die Son|ne.',
  'Der T-Rex brüllt sehr laut.',
  'Im Wald wach|sen vie|le Pil|ze.',
  'Der klei|ne Di|no sucht sei|ne Ma|ma.',
  'Am A|bend wird es dun|kel.',
  'Mei|ne O|ma bäckt ei|nen Ku|chen.',
  'Der Vul|kan spuckt hei|ße La|va.',
  'Wir bau|en ei|ne ho|he Burg.',
  'Auf dem Baum sitzt ein Vo|gel.',
  'Das Ba|by schläft in der Höh|le.',
  'Mein Hund hat ein wei|ches Fell.',
  'Im Fluss schwimmt ein gro|ßer Fisch.',
];

/* was sich reimt; kein Wort reimt sich auf eines aus einem anderen Paar */
const REIM = [
  ['Haus', 'Maus'],
  ['Ho|se', 'Do|se'],
  ['Hand', 'Sand'],
  ['Tisch', 'Fisch'],
  ['Ha|se', 'Na|se'],
  ['Kopf', 'Topf'],
  ['Hund', 'Mund'],
  ['Baum', 'Traum'],
  ['Kat|ze', 'Tat|ze'],
  ['Bein', 'Stein'],
  ['Wol|le', 'Rol|le'],
  ['Buch', 'Tuch'],
  ['Ton|ne', 'Son|ne'],
  ['Fla|sche', 'Ta|sche'],
  ['Schlan|ge', 'Zan|ge'],
  ['Wut', 'Hut'],
];

const GEGENTEIL = [
  ['groß', 'klein'],
  ['heiß', 'kalt'],
  ['hell', 'dun|kel'],
  ['laut', 'lei|se'],
  ['schnell', 'lang|sam'],
  ['alt', 'jung'],
  ['lang', 'kurz'],
  ['schwer', 'leicht'],
  ['nass', 'tro|cken'],
  ['voll', 'leer'],
  ['dick', 'dünn'],
  ['o|ben', 'un|ten'],
  ['auf', 'zu'],
  ['fröh|lich', 'trau|rig'],
  ['Tag', 'Nacht'],
  ['sau|ber', 'schmut|zig'],
];

const STORY = [
  {
    t: 'Das Ei im Sand',
    x: 'Tim spielt am See. Er gräbt ein tie|fes Loch. Da fin|det er ein gro|ßes, grü|nes Ei. Tim legt sei|ne Ja|cke um das Ei. Es soll warm blei|ben. Am A|bend macht es knack! Ein klei|ner Di|no schaut her|aus und niest.',
    q: [
      ['Wo spielt Tim?', ['am See', 'im Wald', 'in der Schu|le']],
      ['Wel|che Far|be hat das Ei?', ['grün', 'blau', 'gelb']],
      [
        'Wo|mit wärmt Tim das Ei?',
        ['mit sei|ner Ja|cke', 'mit ei|nem Feu|er', 'mit hei|ßem Was|ser'],
      ],
      ['Was macht der klei|ne Di|no?', ['Er niest.', 'Er weint.', 'Er schläft.']],
    ],
  },
  {
    t: 'Rudi und der Vulkan',
    x: 'Ru|di ist ein T-Rex. Er wohnt ne|ben ei|nem Vul|kan. Je|den Mor|gen legt er ein Ei auf ei|nen hei|ßen Stein. Nach drei Mi|nu|ten ist das Früh|stück fer|tig. Heu|te ist der Stein kalt. Der Vul|kan schläft noch. Da|rum isst Ru|di ei|nen Ap|fel.',
    q: [
      ['Wo wohnt Ru|di?', ['ne|ben ei|nem Vul|kan', 'ne|ben ei|nem See', 'auf ei|nem Baum']],
      ['Wo|rauf legt Ru|di das Ei?', ['auf ei|nen Stein', 'auf ein Blatt', 'auf ei|nen Tel|ler']],
      [
        'Wa|rum ist der Stein kalt?',
        ['Der Vul|kan schläft.', 'Es hat ge|schneit.', 'Ru|di hat ihn ge|wa|schen.'],
      ],
      ['Was isst Ru|di heu|te?', ['ei|nen Ap|fel', 'ein Ei', 'ei|nen Fisch']],
    ],
  },
  {
    t: 'Der lange Hals',
    x: 'Lo|la ist ein Lang|hals. Sie ist trau|rig. Beim Ver|ste|cken wird sie im|mer zu|erst ge|fun|den. Ihr Hals schaut über je|den Busch! Dann fliegt der Ball auf ei|nen ho|hen Baum. Nie|mand kommt hin|auf. Nur Lo|la holt ihn ganz leicht her|un|ter. Al|le ju|beln.',
    q: [
      ['Wie ist Lo|la am An|fang?', ['trau|rig', 'mü|de', 'wü|tend']],
      ['Was spie|len die Di|nos zu|erst?', ['Ver|ste|cken', 'Fan|gen', 'Kar|ten']],
      ['Wo liegt der Ball dann?', ['auf ei|nem Baum', 'im Fluss', 'hin|ter ei|nem Busch']],
      [
        'Wa|rum kann Lo|la hel|fen?',
        ['Ihr Hals ist lang.', 'Sie kann flie|gen.', 'Sie hat ei|ne Lei|ter.'],
      ],
    ],
  },
  {
    t: 'Ein Geräusch in der Nacht',
    x: 'Es ist Nacht. Ben liegt im Zelt. Drau|ßen macht es: Schmatz, schmatz! Ist das ein Di|no? Ben nimmt sei|ne Ta|schen|lam|pe und schaut hin|aus. Da sitzt ein I|gel. Er frisst Bens Keks. Ben lacht und schenkt ihm ein Stück Bir|ne.',
    q: [
      ['Wo liegt Ben?', ['im Zelt', 'im Bett', 'im Au|to']],
      ['Was nimmt Ben in die Hand?', ['ei|ne Ta|schen|lam|pe', 'ei|nen Stock', 'ein Buch']],
      ['Wer sitzt drau|ßen?', ['ein I|gel', 'ein Di|no', 'ei|ne Kat|ze']],
      ['Was schenkt Ben dem Tier?', ['ein Stück Bir|ne', 'ei|nen Keks', 'ein Glas Milch']],
    ],
  },
  {
    t: 'Der wackelige Zahn',
    x: 'Der T-Rex Max hat ei|nen Wa|ckel|zahn. Er zieht am Zahn. Nichts pas|siert. Sei|ne Freun|din Stef|fi kit|zelt ihn am Bauch. Max muss laut la|chen. Plopp! Der Zahn fliegt in den Fluss. Ein Fisch bringt ihn zu|rück. Jetzt hat Max ei|ne Zahn|lü|cke.',
    q: [
      ['Was hat Max?', ['ei|nen Wa|ckel|zahn', 'Bauch|weh', 'ei|nen Ball']],
      ['Wo wird Max ge|kit|zelt?', ['am Bauch', 'am Fuß', 'am Hals']],
      ['Wo|hin fliegt der Zahn?', ['in den Fluss', 'in den Sand', 'in ein Nest']],
      ['Wer bringt den Zahn zu|rück?', ['ein Fisch', 'ein Vo|gel', 'die Ma|ma']],
    ],
  },
  {
    t: 'Im Museum',
    x: 'Am Sams|tag geht Emil mit O|pa ins Mu|se|um. Dort steht ein rie|si|ger Di|no aus Kno|chen. Emil zählt die Ze|hen. Es sind sechs. O|pa setzt sich auf ei|ne Bank und schläft ein. Er schnarcht laut. „Hör mal“, sagt ein Mäd|chen, „der Di|no schnarcht!“',
    q: [
      ['An wel|chem Tag ge|hen sie ins Mu|se|um?', ['am Sams|tag', 'am Mon|tag', 'am Sonn|tag']],
      ['Was zählt Emil?', ['die Ze|hen', 'die Zäh|ne', 'die Bän|ke']],
      ['Was macht O|pa auf der Bank?', ['Er schläft.', 'Er liest.', 'Er isst.']],
      ['Wer schnarcht wirk|lich?', ['O|pa', 'der Di|no', 'das Mäd|chen']],
    ],
  },
];

const esc = s =>
  s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const plain = s => s.replaceAll('|', '');
/* Silben abwechselnd blau und rot */
const silben = s =>
  esc(s)
    .split(' ')
    .map(
      w =>
        `<span class="w">${w
          .split('|')
          .map((p, i) => `<i class="s${i % 2}">${p}</i>`)
          .join('')}</span>`,
    )
    .join(' ');
