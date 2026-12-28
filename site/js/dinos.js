/* The drawings of the dinosaur theme: hats, dinosaurs, eggs. The picture games use some of them in both themes. */
const HATS = [
  '<path d="M-19 0 0-46 19 0Z" fill="#3f7fe0"/><path d="M-12-16 8-27 13-14-16-6Z" fill="#ffd04a"/><circle cy="-47" r="7" fill="#fff"/>',
  '<path d="M-22-2C-20-34 4-48 30-24 18-28 20-14 22-2Z" fill="#d92c2c"/><circle cx="32" cy="-21" r="8" fill="#fff"/><rect x="-27" y="-8" width="54" height="13" rx="6.5" fill="#fff"/>',
  '<ellipse rx="42" ry="8" fill="#7a4a22"/><path d="M-23-1C-25-34-12-36 0-29 12-36 25-34 23-1Z" fill="#96602f"/><path d="M-23-9H23V-1H-23Z" fill="#ffd04a"/>',
  '<path d="M-24 2-28-28-12-14 0-36 12-14 28-28 24 2Z" fill="#ffc929"/><circle cy="-8" r="5" fill="#d92c2c"/><circle cx="-14" cy="-6" r="3.5" fill="#3f7fe0"/><circle cx="14" cy="-6" r="3.5" fill="#3f7fe0"/>',
  '<path d="M-27 2A27 29 0 0 1 27 2Z" fill="#e8d6a0"/><path d="M0 2A27 29 0 0 0 10-25 27 29 0 0 1 27 2Z" fill="#cbb57a"/><rect x="-36" y="-2" width="74" height="9" rx="4.5" fill="#b79b58"/>',
  '<path d="M-20 2-34-40-8-20 0-50 10-20 36-38 20 2Z" fill="#8a3fd1"/><circle cx="-34" cy="-40" r="6" fill="#ffd04a"/><circle cy="-51" r="6" fill="#ffd04a"/><circle cx="36" cy="-38" r="6" fill="#ffd04a"/><rect x="-24" y="-5" width="48" height="10" rx="5" fill="#ffd04a"/>',
  '<path d="M-38 3C-36-26-14-42 0-42S36-26 38 3C20-8-20-8-38 3Z" fill="#26262e"/><circle cy="-25" r="7" fill="#fff"/><path d="M-12-12 12-18M-12-18 12-12" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/>',
  '<path d="M-22 0C-14-24-10-46 10-57 6-40 16-20 22 0Z" fill="#4a3ac0"/><ellipse rx="37" ry="7" fill="#3a2ca0"/><circle cx="-4" cy="-18" r="4" fill="#ffd04a"/><circle cx="7" cy="-30" r="3" fill="#ffd04a"/><circle cx="10" cy="-14" r="2.500" fill="#ffd04a"/>',
  '<path d="M-20 3V-18C-38-22-32-46-14-42-6-56 14-54 16-42 34-44 38-22 20-18V3Z" fill="#fff"/><path d="M-20 3V-7H20V3Z" fill="#cfdde2"/>',
  '<path d="M-24 3C-24-26-10-34 0-34S24-26 24 3Z" fill="#23b5a5"/><path d="M16-7C34-9 44-2 44 5H8Z" fill="#12796e"/><circle cy="-34" r="4" fill="#12796e"/>',
  '<path d="M-20 0-23-46Q0-53 23-46L20 0Z" fill="#33334a"/><path d="M-20-3-21-15H21L20-3Z" fill="#e8483f"/><ellipse rx="36" ry="7" fill="#26263a"/>',
  '<path d="M-30-1Q0-14 30-1" stroke="#39751f" stroke-width="6" fill="none"/>' +
    [
      [-28, -3, '#ff7aa8'],
      [-14, -11, '#fff'],
      [2, -13, '#ffd04a'],
      [17, -10, '#fff'],
      [30, -2, '#ff7aa8'],
    ]
      .map(
        ([x, y, c]) =>
          [0, 72, 144, 216, 288]
            .map(
              a =>
                `<circle transform="translate(${x} ${y}) rotate(${a})" cy="-6" r="5" fill="${c}"/>`,
            )
            .join('') + `<circle cx="${x}" cy="${y}" r="3.500" fill="#f0873a"/>`,
      )
      .join(''),
];
const BODY =
  'M-128-58C-90-62-72-96-30-113-5-122 6-140 10-162 14-190 40-201 66-197 96-193 110-178 108-160 106-146 90-142 72-141 58-140 52-132 50-118 50-95 54-68 36-50 16-32-25-30-46-42-70-54-98-46-128-58Z';
/* a round thigh, so the leg flows into the belly also while it swings */
const LEG =
  'M-28-60C-30-92 24-94 24-62 24-42 10-34 8-14 12-13 25-10 23 0H-14L-13-10C-14-28-26-38-28-60Z';
let clipCount = 0;
const tRex = (c, d, b) => {
  const i = 'c' + clipCount++;
  return `<clipPath id="${i}"><path d="${BODY}"/></clipPath>
<g class="lg" data-x="-26" data-s="-1" data-p="50" transform="translate(-26 0)"><path d="${LEG}" fill="${d}"/></g>
<path d="M-66-88-60-112-44-104-34-128-18-116-6-142 4-134 8-166 18-178 12-110-40-96Z" fill="${d}"/>
<path d="${BODY}" fill="${c}"/>
<g clip-path="url(#${i})"><path d="M60-140C34-118 34-66-60-34L60-20Z" fill="${b}"/><path d="M-128-58C-80-40-40-30 40-46L30-20-130-20Z" fill="${d}" opacity=".35"/>
<circle cx="-24" cy="-98" r="8" fill="${d}"/><circle cx="-48" cy="-82" r="6" fill="${d}"/><circle cx="-2" cy="-112" r="6" fill="${d}"/></g>
<g class="lg" data-x="6" data-s="1" data-p="50" transform="translate(6 0)"><path d="${LEG}" fill="${c}"/><path d="M-14 0q1-7 6-7t6 7M0 0q1-7 6-7t6 7" fill="${b}"/></g>
<path d="M38-104C50-104 60-98 66-90L74-92M66-90 72-83" stroke="${d}" stroke-width="8" stroke-linecap="round" fill="none"/>
<path d="M106-163C94-153 76-153 64-161" stroke="#5c1a10" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M96-157 92-148 87-154ZM84-154 80-146 75-154Z" fill="#fff"/>
<circle cx="58" cy="-176" r="12" fill="#fff"/><circle cx="62" cy="-175" r="6.5" fill="#2a1512"/><circle cx="64" cy="-178" r="2.3" fill="#fff"/><circle cx="97" cy="-174" r="2.8" fill="#5c1a10"/>
`;
};
const littleEye = (x, y) =>
  `<circle cx="${x}" cy="${y}" r="6" fill="#fff"/><circle cx="${x + 1.5}" cy="${y}" r="3.4" fill="#2a1512"/>`;
/* four-legged babies: far legs (dark) behind the body, near legs in front; diagonal legs swing together */
/* the top ends in a round shoulder, hidden in the body; the path keeps the body's x, so a colour gradient runs on */
const littleLeg = (c, nail, x, s) =>
  `<g class="lg" data-x="${x}" data-s="${s}" data-p="24" transform="translate(${x} 0)"><path transform="translate(${-x} 0)" d="M${x - 7}-22C${x - 7}-36 ${x + 7}-36 ${x + 7}-22L${x + 5}-3Q${x + 5} 0 ${x + 2} 0H${x - 4}Q${x - 6} 0 ${x - 6}-3Z" fill="${c}"/><path d="M-4 0q1.5-4 3.500 0M0 0q1.500-4 3.500 0" fill="${nail}"/></g>`;
const fourLegged = (c, d, b, x, body) =>
  littleLeg(d, b, x[1], 1) +
  littleLeg(d, b, x[3], -1) +
  `<g transform="translate(0 -9)">${body}</g>` +
  littleLeg(c, b, x[0], -1) +
  littleLeg(c, b, x[2], 1);
const LITTLE_DINOS = [
  (c, d, b) => `<g transform="scale(.36)">${tRex(c, d, b)}</g>`,
  (c, d, b) =>
    fourLegged(
      c,
      d,
      b,
      [-25, -11, 3, 16],
      `<path d="M-46-20C-34-24-30-44-4-44 28-44 34-11 4-11H-18C-30-11-34-16-46-20Z" fill="${c}"/><path d="M1-57Q-7-39 7-20L24-24 27-59Q14-69 1-57Z" fill="${d}"/><circle cx="6" cy="-54" r="4" fill="${b}"/><circle cx="3" cy="-41" r="4" fill="${b}"/><circle cx="7" cy="-28" r="4" fill="${b}"/><path d="M12-50C30-58 48-42 50-30 48-20 24-18 14-24Z" fill="${c}"/><path d="M28-50 40-68 37-46ZM42-40 52-50 49-33Z" fill="#fff6dc"/>${littleEye(27, -39)}<path d="M46-27Q38-23 32-27" stroke="#2a1512" stroke-width="2" fill="none"/>`,
    ),
  (c, d, b) =>
    fourLegged(
      c,
      d,
      b,
      [-26, -11, 6, 20],
      `<path d="M-40-30-38-52-25-43-18-66-4-50 8-64 14-44 24-50 22-30Z" fill="${b}"/><path d="M-56-16C-40-20-36-46-6-46 18-46 20-41 31-42 47-44 56-31 52-22 48-14 34-18 24-13 10-9-20-9-30-12-42-15-48-14-56-16Z" fill="${c}"/><circle cx="-14" cy="-32" r="4" fill="${d}"/><circle cx="0" cy="-26" r="4" fill="${d}"/><circle cx="-27" cy="-31" r="3" fill="${d}"/>${littleEye(38, -29)}<path d="M50-21Q44-18 39-20" stroke="#2a1512" stroke-width="2" fill="none"/>`,
    ),
  (c, d, b) =>
    fourLegged(
      c,
      d,
      b,
      [-28, -12, 4, 18],
      `<path d="M-54-14C-38-18-36-40-12-40 6-40 10-52 10-68 10-88 42-88 46-74 46-64 34-64 28-63 24-46 38-11 8-11H-20C-34-11-40-12-54-14Z" fill="${c}"/><path d="M-14-11C-8-24 14-20 20-30 20-18 16-11 8-11Z" fill="${b}"/><circle cx="-18" cy="-30" r="4" fill="${d}"/><circle cx="-6" cy="-33" r="3" fill="${d}"/>${littleEye(27, -73)}<path d="M44-71Q38-67 33-69" stroke="#2a1512" stroke-width="2" fill="none"/>`,
    ),
  (c, d, b) =>
    fourLegged(
      c,
      d,
      b,
      [-27, -12, 9, 21],
      `<path d="M-32-24Q-46-12-60-16L-58-26Q-46-24-32-38Z" fill="${c}"/><ellipse cx="-62" cy="-21" rx="10" ry="9" fill="${d}"/><path d="M-32-42-34-57-18-49ZM-14-51-9-66 3-53ZM8-52 18-63 23-45Z" fill="${b}"/><path d="M-40-20C-40-46-16-54 2-52 22-50 30-36 28-20 26-9-34-9-40-20Z" fill="${c}"/><path d="M-40-23C-40-48-16-56 2-54 20-52 29-40 28-28 10-36-20-36-40-23Z" fill="${d}"/><circle cx="-20" cy="-41" r="4" fill="${b}"/><circle cx="-4" cy="-44" r="4" fill="${b}"/><circle cx="12" cy="-41" r="4" fill="${b}"/><path d="M27-38 24-51 36-41Z" fill="${b}"/><path d="M22-38C34-46 50-38 53-26 50-14 30-11 22-18Z" fill="${c}"/>${littleEye(38, -30)}<path d="M51-22Q44-17 38-20" stroke="#2a1512" stroke-width="2" fill="none"/>`,
    ),
  (c, d, b) =>
    fourLegged(
      c,
      d,
      b,
      [-22, -9, 5, 16],
      `<path d="M32-79C20-92 2-98-14-92-4-85 8-78 18-66Z" fill="${d}"/><path d="M-58-24C-40-24-34-46-8-46 4-46 10-56 14-66 18-80 34-82 44-73 56-69 58-58 48-56 40-54 34-56 30-48 30-32 34-10 6-10H-18C-32-10-42-18-58-24Z" fill="${c}"/><path d="M-8-10C2-26 18-28 25-42 26-22 20-10 6-10Z" fill="${b}"/><circle cx="-20" cy="-33" r="4" fill="${d}"/><circle cx="-8" cy="-37" r="3" fill="${d}"/><circle cx="-31" cy="-27" r="3" fill="${d}"/>${littleEye(31, -68)}<path d="M52-61Q44-57 38-60" stroke="#2a1512" stroke-width="2" fill="none"/>`,
    ),
];
/* where a hat sits on each kind: x, y, size, turn */
const HAT_SPOTS = [
  [18.7, -68.8, 0.36, -4],
  [14, -69, 0.4, -4],
  [35, -49, 0.38, 3],
  [27, -91, 0.4, 3],
  [37, -46.5, 0.38, 5],
  [31, -84, 0.4, -3],
];
const sailPic = (d, b) =>
  `<path d="M-104-66C-104-150-58-206-4-198 16-184 14-140 6-106Z" fill="${b}"/><path d="M-84-76Q-88-130-68-160M-56-92Q-60-150-38-186M-26-104Q-30-160-8-190" stroke="${d}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
/* the dinosaurs the child can play as; each finished trail unlocks the next */
const HERO = [
  { k: 0, name: 0, c: ['#f2603c', '#b8330f', '#ffe6ae'] },
  { k: 1, name: 1, c: ['#5aa83a', '#39751f', '#f2f7b5'] },
  { k: 3, name: 3, c: ['#4b8df0', '#275fb8', '#ffe08a'] },
  { k: 0, name: 6, c: ['#1fa79b', '#0f6a63', '#ffe6ae'], sail: '#f2603c' },
  { k: 2, name: 2, c: ['#8d5fe0', '#6239b0', '#ffd04a'] },
  { k: 4, name: 4, c: ['#d98a3a', '#9a5417', '#fff0b8'] },
  { k: 5, name: 5, c: ['#e9559b', '#a82766', '#ffe1ee'] },
  { k: 0, name: 7, c: ['url(#rb)', '#5a35a8', '#fff6dc'] },
];
/* the colours to paint a dinosaur in; the rainbow comes last, it opens with the rainbow rex */
const DINO_COLOURS = [
  ...[0, 1, 2, 3, 4, 5, 6].map(i => HERO[i].c),
  ['#f2b51d', '#b57d06', '#fff6dc'],
  ['#6f8296', '#475668', '#e6eef5'],
  HERO[7].c,
];
const painted = (h, p) => {
  const c = DINO_COLOURS[p] || h.c;
  return { ...h, c, sail: h.sail === c[0] ? '#ffd04a' : h.sail };
};
const babyPic = h =>
  h.k
    ? LITTLE_DINOS[h.k](h.c[0] === 'url(#rb)' ? 'url(#rbq)' : h.c[0], h.c[1], h.c[2])
    : `<g transform="scale(.36)">${h.sail ? sailPic(h.c[1], h.sail) : ''}${tRex(...h.c)}</g>`;
const heroPic = h =>
  h.k
    ? `<g transform="scale(${h.k === 3 || h.k === 5 ? 1.95 : 2.1})">${babyPic(h)}</g>`
    : (h.sail ? sailPic(h.c[1], h.sail) : '') + tRex(...h.c);
const heroHat = h => {
  const f = !h.k ? 1 / 0.36 : h.k === 3 || h.k === 5 ? 1.95 : 2.1,
    [x, y, z, r] = HAT_SPOTS[h.k];
  return `translate(${(x * f).toFixed(1)} ${(y * f).toFixed(1)}) rotate(${r}) scale(${(z * f).toFixed(2)})`;
};
const BABY_COLOURS = [
  ['#e9559b', '#b32d6f', '#ffe1ee'],
  ['#4b8df0', '#275fb8', '#ffe08a'],
  ['#8d5fe0', '#6239b0', '#ffd04a'],
  ['#23b5a5', '#12796e', '#fff0b8'],
  ['#5aa83a', '#39751f', '#f2f7b5'],
  ['#f0873a', '#b85a14', '#fff0b8'],
  ['#e8483f', '#a52620', '#ffc929'],
  ['#f2b51d', '#b57d06', '#fff6dc'],
];
const DINO_BABIES = [1, 3, 2, 0, 4, 5, 2, 1].map((k, i) => ({ k, c: BABY_COLOURS[i] }));
const GOLDEN_EGG = `<g transform="scale(1.22)"><path d="${'M-30-30C-30-56-14-78 0-78S30-56 30-30C30-10 18 0 0 0S-30-10-30-30Z'}" fill="#ffcb32"/><path d="M6-77C24-60 28-18 4 0 20 0 30-12 30-30 30-54 18-76 6-77Z" fill="#e09a12"/><path d="M-16-58Q-22-46-22-34" stroke="#fff6d0" stroke-width="5" fill="none" stroke-linecap="round"/><path transform="translate(0 -34) scale(1.5)" d="M0-11 3.500-4 11-3 5.500 2.500 7 10 0 6.500-7 10-5.500 2.500-11-3-3.500-4Z" fill="#fff"/></g>`;
const STAR_ICON =
  '<svg viewBox="-14 -14 28 28" role="img" aria-label="★"><path d="M0-11 3.500-4 11-3 5.500 2.500 7 10 0 6.500-7 10-5.500 2.500-11-3-3.500-4Z" fill="#ffd04a" stroke="#b8330f" stroke-width="2.500" stroke-linejoin="round"/></svg>';
/* Medals show how often a level was played to the end: from this many times on, with more
   points each, so they differ without colours too */
const MEDALS = [
  { from: 1, points: 0, fill: '#dc9560', edge: '#8a4a1c' },
  { from: 3, points: 8, fill: '#dfe5ea', edge: '#66747f' },
  { from: 5, points: 12, fill: '#ffd04a', edge: '#a8700a' },
  { from: 10, points: 16, fill: '#8fe3ff', edge: '#1c6fa8' },
];
const medalOf = times => MEDALS.filter(m => times >= m.from).length - 1;
const medalPic = (times, label) => {
  const { points, fill, edge } = MEDALS[medalOf(times)],
    corners = [...Array(points * 2).keys()].map(i => {
      const a = (i * Math.PI) / points,
        r = i % 2 ? 11 : 14;
      return `${(r * Math.sin(a)).toFixed(1)} ${(-r * Math.cos(a)).toFixed(1)}`;
    }),
    look = `fill="${fill}" stroke="${edge}" stroke-width="2" stroke-linejoin="round"`,
    shape = points ? `<path d="M${corners.join('L')}Z" ${look}/>` : `<circle r="12" ${look}/>`;
  return `<svg viewBox="-16 -16 32 39" role="img" aria-label="${label}"><path d="M-9 6-11 21-5 17-1 21V8ZM9 6 11 21 5 17 1 21V8Z" fill="#d9305c"/>${shape}<text y="5" text-anchor="middle" font-size="${times > 9 ? 12 : 15}" font-weight="800" fill="#173b34">${Math.min(times, 99)}</text></svg>`;
};
const EGG_SHAPE = 'M-30-30C-30-56-14-78 0-78S30-56 30-30C30-10 18 0 0 0S-30-10-30-30Z';
const eggPic = c =>
  `<path d="${EGG_SHAPE}" fill="#fff6dc"/><path d="M6-77C24-60 28-18 4 0 20 0 30-12 30-30 30-54 18-76 6-77Z" fill="#ead9ac"/><circle cx="-12" cy="-46" r="8" fill="${c}"/><circle cx="11" cy="-28" r="9" fill="${c}"/><circle cx="8" cy="-58" r="5" fill="${c}"/><circle cx="-14" cy="-18" r="5" fill="${c}"/>`;
