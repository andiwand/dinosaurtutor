/* The places of the dinosaur theme and the shapes they are built from. */

const wavePath = (y, a, b, f, s) => {
  let d = `M0 ${SCENE_HEIGHT}`;
  for (let x = 0; x <= PLACE_WIDTH; x += 20) {
    const r = (x / PLACE_WIDTH) * Math.PI * 2;
    d += `L${x} ${(y + a * Math.sin(r * f + s) + b * Math.sin(r * (f + 3) + s * 2)).toFixed(1)}`;
  }
  return d + `h3V${SCENE_HEIGHT}Z`;
};

const palm = (x, y, s, c, c2) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 0C-2-50-10-90 4-130L12-130C4-90 10-50 9 0Z" fill="${c2}"/>${[-165, -135, -95, -50, -15, 12].map(a => `<path transform="translate(8 -130) rotate(${a})" d="M0 0C25-20 60-16 80 12 55 0 25 6 0 0Z" fill="${c}"/>`).join('')}</g>`;

const fern = (x, y, s, c) =>
  `<g transform="translate(${x} ${y}) scale(${s})">${[-60, -35, -10, 15, 40, 62].map(a => `<path transform="rotate(${a})" d="M0 0C-12-20-10-50 0-74 10-50 12-20 0 0Z" fill="${c}"/>`).join('')}</g>`;

const TURN = Math.PI * 2;
const drawEach = (a, f) => a.map(f).join('');
const hillHeight = (w, x) => w.amp * Math.sin((x / PLACE_WIDTH) * TURN * w.f);

const hillSlope = (w, x) =>
  ((w.amp * w.f * TURN) / PLACE_WIDTH) * Math.cos((x / PLACE_WIDTH) * TURN * w.f);

/* the walking ground follows the same hills as the dinosaurs */
const landPath = (w, y, k, c) => {
  let d = `M0 ${SCENE_HEIGHT + 160}`;
  for (let x = 0; x <= PLACE_WIDTH; x += 20) d += `L${x} ${(y + hillHeight(w, x) * k).toFixed(1)}`;
  return `<path d="${d}h3V${SCENE_HEIGHT + 160}Z" fill="${c}"/>`;
};

const onHill = (w, x, y, s, g) =>
  `<g transform="translate(${x} ${(y + hillHeight(w, x)).toFixed(1)}) scale(${s})">${g}</g>`;

const stones = (w, c) =>
  drawEach([70, 300, 600, 880, 1040, 1330], (x, i) =>
    onHill(w, x, 386 + (i % 3) * 18, 1, `<ellipse rx="${10 + (i % 3) * 5}" ry="5" fill="${c}"/>`),
  );

const mountain = (x, y, w, h, c, d, cap) =>
  `<g transform="translate(${x} ${y})"><path d="M${-w} 0C${-w * 0.5}-${h * 0.35} ${-w * 0.25}-${h} 0-${h}S${w * 0.5}-${h * 0.35} ${w} 0Z" fill="${c}"/><path d="M0-${h}C${w * 0.25}-${h} ${w * 0.5}-${h * 0.35} ${w} 0H${w * 0.15}C${w * 0.3}-${h * 0.3} ${-w * 0.05}-${h * 0.6} 0-${h}Z" fill="${d}"/>${cap ? `<path d="M0-${h}C${w * 0.14}-${h} ${w * 0.22}-${h * 0.82} ${w * 0.3}-${h * 0.64}L${w * 0.12}-${h * 0.74} 0-${h * 0.58} ${-w * 0.13}-${h * 0.74} ${-w * 0.3}-${h * 0.64}C${-w * 0.22}-${h * 0.82} ${-w * 0.14}-${h} 0-${h}Z" fill="${cap}"/>` : ''}</g>`;

const pine = (x, y, s) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-24" width="12" height="26" fill="#6b4a3a"/>${drawEach(
    [
      [-20, 46, 60],
      [-52, 38, 54],
      [-84, 28, 48],
    ],
    ([b, w, h]) =>
      `<path d="M${-w} ${b}Q0 ${b + 9} ${w} ${b}Q${w * 0.35} ${b - h * 0.5} 0 ${b - h}Q${-w * 0.35} ${b - h * 0.5} ${-w} ${b}Z" fill="#2c7a78"/><path d="M${-w * 0.52} ${b - h * 0.36}Q${-w * 0.2} ${b - h * 0.62} 0 ${b - h}Q${w * 0.2} ${b - h * 0.62} ${w * 0.52} ${b - h * 0.36}Q${w * 0.25} ${b - h * 0.22} 0 ${b - h * 0.38}Q${-w * 0.25} ${b - h * 0.22} ${-w * 0.52} ${b - h * 0.36}Z" fill="#fff"/>`,
  )}</g>`;

const mesa = (x, y, w, h) =>
  `<g transform="translate(${x} ${y})"><path d="M${-w - 40} 0 ${-w} ${-h * 0.45} ${-w + 8} ${-h}Q0 ${-h - 10} ${w - 8} ${-h}L${w} ${-h * 0.45} ${w + 40} 0Z" fill="#c9553a"/><path d="M${w * 0.35} ${-h - 4} ${w - 8} ${-h} ${w} ${-h * 0.45} ${w + 40} 0H${w * 0.5}Z" fill="#a03d2c"/><path d="M${-w + 5} ${-h * 0.82}Q0 ${-h * 0.9} ${w - 5} ${-h * 0.82}L${w - 3} ${-h * 0.68}Q0 ${-h * 0.76} ${-w + 3} ${-h * 0.68}Z" fill="#f0a05a"/><path d="M${-w - 1} ${-h * 0.42}Q0 ${-h * 0.5} ${w + 1} ${-h * 0.42}L${w + 9} ${-h * 0.32}Q0 ${-h * 0.4} ${-w - 9} ${-h * 0.32}Z" fill="#e58a4c"/></g>`;

const cactus = (x, y, s) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M0 0V-104M0-38H-30V-70M0-54H28V-88" stroke="#3f8a4c" stroke-width="24"/><path d="M5-6V-102M-26-44V-68M32-58V-86" stroke="#2c6b3c" stroke-width="5"/><circle cy="-116" r="7" fill="#ff7aa8"/></g>`;

const mushroom = (x, y, s, c, d) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-13 0C-6-40-9-70-11-92H11C9-70 6-40 13 0Z" fill="#cdbff0"/><path d="M3 0C6-40 4-70 3-92H11C9-70 6-40 13 0Z" fill="#a391d6"/><path d="M-62-84C-58-138-26-154 0-154S58-138 62-84Q0-66-62-84Z" fill="${c}"/><path d="M10-153C40-148 58-130 62-84Q42-78 22-76C36-104 30-134 10-153Z" fill="${d}"/><g fill="#fff6b0"><circle cx="-28" cy="-108" r="9"/><circle cx="2" cy="-130" r="8"/><circle cx="8" cy="-96" r="6"/><circle cx="38" cy="-104" r="8"/></g></g>`;

const crystal = (c, d) =>
  `<path d="M-26 0-34-34-22-52-10-34-8 0Z" fill="${c}"/><path d="M-12 0-14-62 2-88 16-62 14 0Z" fill="${c}"/><path d="M2-88 16-62 14 0H2Z" fill="${d}"/><path d="M12 0 20-36 34-44 38-26 28 0Z" fill="${d}"/>`;

const DINO_PLACES = [
  {
    sky: ['#ffc94d', '#ffefb5'],
    sun: '#fff8dc',
    h1: '#8c2413',
    amp: 7,
    f: 2,
    far: () =>
      `<path d="${wavePath(285, 16, 8, 2, 1)}" fill="#f4a65e"/><path d="M400 330C520 290 570 190 610 120L690 120C730 190 790 290 920 330Z" fill="#b9503a"/><path d="M660 120H690C730 190 790 290 920 330H740C700 250 690 180 660 120Z" fill="#8f3527"/><path d="M606 126 614 114H686L694 126C684 150 676 132 668 156 660 180 652 138 642 148 630 166 622 134 606 126Z" fill="#ffcf3f"/><g fill="#fff3cf"><circle cx="640" cy="88" r="20"/><circle cx="668" cy="66" r="26"/><circle cx="704" cy="46" r="20"/></g>`,
    mid: () =>
      `<path d="${wavePath(312, 12, 7, 3, 0)}" fill="#3c9a7c"/>${drawEach([60, 250, 420, 700, 930, 1130, 1390], (x, i) => palm(x, 325, 0.8 + (i % 3) * 0.22, '#2c8068', '#2a6b55'))}<path d="${wavePath(336, 7, 5, 5, 2)}" fill="#1f6f5a"/>`,
    gnd: w =>
      landPath(w, 352, 1, '#e8b45c') +
      landPath(w, 398, 0.6, '#d0943d') +
      drawEach([120, 480, 1180, 1500], (x, i) =>
        onHill(w, x, 360, 0.55 + (i % 2) * 0.2, fern(0, 0, 1, '#2f8f4e')),
      ) +
      stones(w, '#b97e2c') +
      onHill(
        w,
        820,
        352,
        1,
        `<path d="M-90-2C-60 30-110 60-120 260H110C120 70 70 40 92-2Z" fill="#3fa9c9"/><path d="M-40 60q20-8 40 0M10 84q20-8 40 0" stroke="#bfeaf2" stroke-width="5" fill="none" stroke-linecap="round"/>${drawEach([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], i => `<rect x="${-112 + i * 22.5}" y="${4 + Math.abs(i - 4.5) * 0.8}" width="20" height="30" rx="4" fill="${i % 2 ? '#9c6430' : '#8a5524'}"/>`)}<path d="M-116 34Q0 26 116 34" stroke="#5f3816" stroke-width="7" fill="none" stroke-linecap="round"/>`,
      ),
    front: () =>
      drawEach([0, 370, 820, 1240], (x, i) =>
        fern(x + 60, SCENE_HEIGHT + 14, 0.95 + (i % 2) * 0.25, i % 2 ? '#14594a' : '#1b6b50'),
      ),
  },
  {
    sky: ['#58c4ea', '#d9f5f2'],
    sun: '#fff3b0',
    h1: '#0e4766',
    amp: 4,
    f: 3,
    far: () => `<rect y="250" width="${PLACE_WIDTH + 3}" height="130" fill="#1f94bd"/><rect y="250" width="${PLACE_WIDTH + 3}" height="14" fill="#5fc3dc"/>${mountain(330, 254, 120, 70, '#5fae7c', '#418c66')}${mountain(440, 254, 80, 42, '#5fae7c', '#418c66')}${mountain(1290, 254, 150, 96, '#5fae7c', '#418c66')}<g fill="#fff"><ellipse cx="620" cy="96" rx="70" ry="20"/><circle cx="600" cy="82" r="28"/><circle cx="640" cy="76" r="34"/><ellipse cx="1120" cy="60" rx="60" ry="17"/><circle cx="1110" cy="46" r="26"/></g>
   ${drawEach([760, 1540], x => `<g transform="translate(${x} 292)"><path d="M-6 6C4-30-14-54-2-78 8-96 40-92 44-78 42-68 26-72 20-66 12-50 30-24 26 6Z" fill="#7a5bd0"/><path d="M-96 6C-84-22-44-22-32 6Z" fill="#7a5bd0"/><circle cx="20" cy="-80" r="4.500" fill="#fff"/><circle cx="21.500" cy="-80" r="2.500" fill="#2a1512"/><path d="M-110 7H46" stroke="#bfeaf2" stroke-width="6" stroke-linecap="round"/></g>`)}
   <path d="M60 286h70M240 312h90M520 300h60M960 284h80M1130 314h100M1400 296h70" stroke="#8fdbe8" stroke-width="5" stroke-linecap="round"/>`,
    mid: () =>
      `<path d="${wavePath(326, 7, 3, 3, 0)}" fill="#e8fbf7"/><path d="${wavePath(332, 7, 3, 3, 0)}" fill="#fbe6ad"/>${drawEach([130, 560, 640, 1080, 1420], (x, i) => palm(x, 345, 1 + (i % 3) * 0.2, '#2fa56b', '#a8743c'))}`,
    gnd: w =>
      landPath(w, 352, 1, '#f7d993') +
      landPath(w, 398, 0.6, '#ecc271') +
      stones(w, '#dcae5a') +
      drawEach([190, 700, 1240], (x, i) =>
        onHill(
          w,
          x,
          404,
          0.8 + i * 0.1,
          `<path d="M0-22 6-7 22-6 10 5 14 20 0 12-14 20-10 5-22-6-6-7Z" fill="#ff7f5c" stroke="#ff7f5c" stroke-width="6" stroke-linejoin="round"/><circle r="3" fill="#ffd0b8"/>`,
        ),
      ) +
      drawEach([430, 980, 1460], x =>
        onHill(
          w,
          x,
          392,
          0.9,
          '<path d="M0 0C-26-2-26-28 0-30 26-28 26-2 0 0Z" fill="#fff"/><path d="M0-1V-28M-4-2-14-24M4-2 14-24" stroke="#f3a6b8" stroke-width="3" stroke-linecap="round"/>',
        ),
      ) +
      drawEach([60, 860, 1340], x => onHill(w, x, 362, 0.42, fern(0, 0, 1, '#5fae5c'))),
    front: () =>
      drawEach([0, 520, 1080], (x, i) =>
        fern(x + 90, SCENE_HEIGHT + 18, 0.9 + (i % 2) * 0.2, '#2b8a5e'),
      ),
  },
  {
    sky: ['#5fb2e6', '#e3f4fb'],
    sun: '#fffbe6',
    h1: '#123c66',
    amp: 15,
    f: 2,
    wx: 'snow',
    far: () =>
      mountain(180, 345, 230, 200, '#9cc7e6', '#78aad2', '#fff') +
      mountain(1180, 345, 280, 240, '#9cc7e6', '#78aad2', '#fff') +
      mountain(620, 345, 260, 170, '#b1d5ed', '#8bb9dc', '#fff') +
      mountain(1490, 345, 109, 130, '#b1d5ed', '#8bb9dc', '#fff') +
      `<path d="${wavePath(318, 10, 5, 3, 1)}" fill="#c6e2f2"/>`,
    mid: () =>
      `<path d="${wavePath(322, 12, 6, 2, 2)}" fill="#dceffa"/>${drawEach([90, 300, 390, 690, 980, 1080, 1420], (x, i) => pine(x, 338, 0.85 + (i % 3) * 0.25))}<path d="${wavePath(342, 6, 4, 4, 1)}" fill="#bcdcf0"/>`,
    gnd: w =>
      landPath(w, 352, 1, '#fbfeff') +
      landPath(w, 398, 0.6, '#d6e9f5') +
      drawEach([360, 1160], x =>
        onHill(
          w,
          x,
          390,
          1,
          '<ellipse rx="120" ry="17" fill="#8fd0ea"/><path d="M-70-3 -30 5M0-8 46-2M30 8 74 4" stroke="#e6f8ff" stroke-width="5" stroke-linecap="round"/>',
        ),
      ) +
      onHill(
        w,
        770,
        360,
        1,
        '<circle cy="-20" r="25" fill="#fff" stroke="#c3dcec" stroke-width="3"/><circle cy="-58" r="18" fill="#fff" stroke="#c3dcec" stroke-width="3"/><circle cx="-6" cy="-62" r="2.500" fill="#173b34"/><circle cx="6" cy="-62" r="2.500" fill="#173b34"/><path d="M0-57 18-53 0-51Z" fill="#f0873a"/><path d="M-22-28-44-46M22-28 44-44" stroke="#7a4a22" stroke-width="4" stroke-linecap="round"/><path d="M-16-43H16" stroke="#e8483f" stroke-width="8" stroke-linecap="round"/>',
      ) +
      drawEach([110, 560, 1000, 1500], (x, i) =>
        onHill(w, x, 362, 0.35 + (i % 2) * 0.12, crystal('#a9e2f5', '#6fbfe0')),
      ),
    front: () =>
      drawEach(
        [80, 640, 1200],
        (x, i) =>
          `<ellipse cx="${x + 40}" cy="${SCENE_HEIGHT + 14}" rx="130" ry="36" fill="#fff"/><g transform="translate(${x} ${SCENE_HEIGHT - 10}) scale(${0.8 + (i % 2) * 0.2})">${crystal('#7fcbe8', '#4fa5cf')}</g>`,
      ),
  },
  {
    sky: ['#ff9d6b', '#ffe3b0'],
    sun: '#fff0c4',
    h1: '#6b1b10',
    amp: 19,
    f: 2,
    far: () =>
      `<path d="${wavePath(300, 8, 5, 2, 0)}" fill="#f0a266"/>` +
      mesa(260, 330, 120, 170) +
      mesa(560, 330, 60, 110) +
      mesa(980, 330, 150, 200) +
      mesa(1330, 330, 80, 130),
    mid: () =>
      `<path d="${wavePath(318, 12, 6, 2, 1)}" fill="#e07a45"/>${drawEach([110, 470, 800, 1210, 1480], (x, i) => cactus(x, 340, 0.8 + (i % 3) * 0.2))}<path d="${wavePath(340, 7, 4, 4, 0)}" fill="#cf6538"/>`,
    gnd: w =>
      landPath(w, 352, 1, '#f3b069') +
      landPath(w, 398, 0.6, '#dd8a45') +
      stones(w, '#c06f30') +
      drawEach([300, 1240], x =>
        onHill(
          w,
          x,
          378,
          1,
          `<g fill="none" stroke="#fff3d6" stroke-width="8" stroke-linecap="round"><path d="M-70 2Q0-14 78 0"/>${drawEach([-44, -20, 4, 28, 52], k => `<path d="M${k}-4q-16-26 6-40"/>`)}</g><path d="M-74 6C-104 10-122-2-116-16-108-32-76-28-70-6Z" fill="#fff3d6"/><circle cx="-94" cy="-13" r="5" fill="#8f3527"/>`,
        ),
      ) +
      drawEach([600, 1000, 1530], (x, i) => onHill(w, x, 360, 0.5, cactus(0, 0, 1))),
    front: () =>
      drawEach(
        [40, 560, 1120],
        (x, i) =>
          `<g transform="translate(${x} ${SCENE_HEIGHT + 6})"><path d="M-80 10C-84-26-40-50-6-40 30-60 84-34 86 10Z" fill="#9c3f26"/><path d="M10 10C30-10 24-34-6-40 30-60 84-34 86 10Z" fill="#7d2f1d"/></g>`,
      ),
  },
  {
    sky: ['#1b1c52', '#5b4a9e'],
    sun: '#fdf3c4',
    h1: '#ffe9a0',
    amp: 12,
    f: 3,
    wx: 'fly',
    far: () =>
      drawEach(
        Array(44).fill(0),
        (_, i) =>
          `<circle cx="${(i * 367) % PLACE_WIDTH}" cy="${((i * 97) % 430) - 200}" r="${1.5 + (i % 3)}" fill="#fff6d0"/>`,
      ) +
      mountain(300, 345, 300, 190, '#3d3585', '#312a70') +
      mountain(860, 345, 260, 140, '#463c93', '#383079') +
      mountain(1340, 345, 250, 210, '#3d3585', '#312a70'),
    mid: () =>
      `<path d="${wavePath(316, 12, 6, 2, 1)}" fill="#33307a"/>${drawEach([120, 430, 690, 990, 1260, 1480], (x, i) => mushroom(x, 340, 0.8 + (i % 3) * 0.32, ['#ff7eb6', '#43cfc4', '#ffb14a'][i % 3], ['#d4548f', '#2aa39c', '#dd8526'][i % 3]))}<path d="${wavePath(340, 7, 4, 4, 0)}" fill="#272563"/>`,
    gnd: w =>
      landPath(w, 352, 1, '#8a77cf') +
      landPath(w, 398, 0.6, '#6f5cb5') +
      stones(w, '#5b499e') +
      drawEach([240, 900, 1380], (x, i) =>
        onHill(w, x, 362, 0.5 + (i % 2) * 0.15, crystal('#7ff0e4', '#3fc4bd')),
      ) +
      drawEach([80, 560, 720, 1120], (x, i) =>
        onHill(
          w,
          x,
          362,
          0.24 + (i % 2) * 0.08,
          mushroom(0, 0, 1, i % 2 ? '#ffb14a' : '#ff7eb6', i % 2 ? '#dd8526' : '#d4548f'),
        ),
      ),
    front: () =>
      drawEach([0, 420, 900, 1300], (x, i) =>
        fern(x + 60, SCENE_HEIGHT + 14, 0.95 + (i % 2) * 0.25, i % 2 ? '#1c1a4e' : '#252260'),
      ),
  },
];

const repeated = s =>
  [0, 1, 2].map(i => `<g transform="translate(${i * PLACE_WIDTH} 0)">${s}</g>`).join('');
