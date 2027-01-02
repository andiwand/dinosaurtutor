/* The drawings of the dinosaur theme: hats, dinosaurs, eggs. The picture games use some of them in both themes. */

/* Colours that move: they flow along the animal, or change all over (blink). Each is a gradient in
   the scene, in the size of the T. rex and, with a q, in that of the smaller ones. */
const FLOWS = {
  rb: { colours: ['#8d5fe0', '#3f8df0', '#35b56a', '#ffc929', '#f2603c'], seconds: 7 },
  lava: { colours: ['#b8240e', '#ff6a1f', '#ffc93c', '#ff6a1f'], seconds: 6 },
  ocean: { colours: ['#1457b8', '#1f9fd6', '#8be8df', '#1f9fd6'], seconds: 8 },
  galaxy: { colours: ['#2b1b6b', '#7b3fd0', '#ea70c4', '#4a5fe0'], seconds: 9 },
  chameleon: {
    colours: ['#5aa83a', '#23b5a5', '#4b8df0', '#8d5fe0', '#e9559b', '#f0873a', '#f2b51d'],
    seconds: 14,
    blink: true,
  },
};
const flowColour = id => `url(#${id})`;
const isFlow = c => c.startsWith('url(');
const smallFlow = c => (isFlow(c) ? c.replace(')', 'q)') : c);
/* for a button */
const flowSwatch = c => {
  const { colours } = FLOWS[c.slice(5, -1)];
  return `linear-gradient(90deg,${[...colours, colours[0]].join()})`;
};
const flowGradients = () =>
  Object.entries(FLOWS)
    .flatMap(([id, { colours, seconds, blink }]) =>
      [
        [id, -128, 108],
        [id + 'q', -60, 56],
      ].map(([name, from, to]) => {
        const round = [...colours, colours[0]],
          forever = `dur="${seconds}s" repeatCount="indefinite"`,
          stops = blink
            ? `<stop stop-color="${colours[0]}">${reducedMotion ? '' : `<animate attributeName="stop-color" values="${round.join(';')}" ${forever}/>`}</stop>`
            : round
                .map((c, i) => `<stop offset="${i / colours.length}" stop-color="${c}"/>`)
                .join(''),
          move =
            blink || reducedMotion
              ? ''
              : `<animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="${to - from} 0" ${forever}/>`;
        return `<linearGradient id="${name}" gradientUnits="userSpaceOnUse" x1="${from}" x2="${to}" y2="0" spreadMethod="repeat">${stops}${move}</linearGradient>`;
      }),
    )
    .join('');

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
  /* viking, propeller, fire brigade, bunny ears, graduate, magic horn */
  '<path d="M-24-10C-40-12-46-28-40-44-36-32-28-28-18-24ZM24-10C40-12 46-28 40-44 36-32 28-28 18-24Z" fill="#fff6dc"/><path d="M-27 2C-27-26-12-34 0-34S27-26 27 2Z" fill="#8f9fae"/><path d="M-5-34H5V2H-5Z" fill="#d9a21b"/><rect x="-30" y="-5" width="60" height="10" rx="4" fill="#d9a21b"/>',
  '<path d="M-26 3C-26-24-12-32 0-32S26-24 26 3Z" fill="#3f7fe0"/><path d="M-9 3C-10-20-5-30 0-32 5-30 10-20 9 3Z" fill="#ffd04a"/><path d="M-26 3C-26-24-12-32 0-32-8-26-14-14-13 3Z" fill="#e8483f"/><path d="M0-32V-42" stroke="#33334a" stroke-width="4"/><g transform="translate(0 -43)"><g>' +
    (reducedMotion
      ? ''
      : '<animateTransform attributeName="transform" type="scale" values="1 1;.08 1;1 1" dur=".5s" repeatCount="indefinite"/>') +
    '<ellipse cx="-14" rx="15" ry="5" fill="#35b56a"/><ellipse cx="14" rx="15" ry="5" fill="#ffc929"/></g><circle r="4" fill="#33334a"/></g>',
  '<path d="M-26 0C-28-28-12-38 0-38S28-28 26 0Z" fill="#d92c2c"/><path d="M-5-40Q0-46 5-40L6-2H-6Z" fill="#a81f1f"/><path d="M-40 4C-30-8 30-8 44 4 30 8-28 8-40 4Z" fill="#a81f1f"/><path d="M0-28 11-23V-13Q9-5 0-2-9-5-11-13V-23Z" fill="#ffd04a"/>',
  '<path d="M-12 0C-34-22-34-58-20-62-6-60-4-26-2 0ZM8 0C8-28 16-60 30-58 42-50 34-20 18 0Z" fill="#fff"/><path d="M-13-8C-26-26-26-48-20-52-12-48-10-24-9-8ZM12-8C14-28 20-48 28-49 34-42 26-20 17-8Z" fill="#ff9dba"/><rect x="-22" y="-5" width="46" height="9" rx="4.500" fill="#e9559b"/>',
  '<path d="M-20-20V0Q0 8 20 0V-20Z" fill="#26263a"/><path d="M0-42 44-24 0-6-44-24Z" fill="#3a3a58"/><path d="M0-24 34-18V2" stroke="#ffd04a" stroke-width="3" fill="none"/><path d="M29 0H39L41 14H27Z" fill="#ffd04a"/>',
  '<path d="M-12 2 4-58 14 2Z" fill="url(#rbq)"/><path d="M-9-10 12-16M-5-25 9-30M-1-40 6-43" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/><ellipse cy="2" rx="17" ry="5" fill="#ffd04a"/>',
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
  /* Spinosaurus */
  (c, d, b) =>
    fourLegged(
      c,
      d,
      b,
      [-26, -11, 6, 18],
      `<path d="M-36-36C-36-66-16-90 6-86 22-80 20-58 18-42Z" fill="${b}" stroke="${d}" stroke-width="2.500"/><path d="M-24-44Q-26-60-18-72M-9-46Q-11-68-4-80M7-46Q7-66 10-76" stroke="${d}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-60-18C-42-20-36-44-8-45 8-46 14-50 22-55 30-59 40-57 46-50L58-46C64-43 63-36 58-35L42-34C34-33 31-28 27-20 22-12 14-10 4-10H-18C-34-10-46-14-60-18Z" fill="${c}"/><path d="M-10-10C4-22 20-22 28-31 28-18 18-10 4-10Z" fill="${b}"/><circle cx="-20" cy="-32" r="4" fill="${d}"/><circle cx="-7" cy="-36" r="3" fill="${d}"/><circle cx="-33" cy="-25" r="3" fill="${d}"/><path d="M53-37l2 5 3-5ZM45-36l2 5 3-5Z" fill="#fff"/>${littleEye(35, -47)}<circle cx="57" cy="-42" r="1.300" fill="#2a1512"/><path d="M59-37Q50-34 42-38" stroke="#2a1512" stroke-width="2" fill="none"/>`,
    ),
  /* Velociraptor, with feathers */
  (c, d, b) =>
    littleLeg(d, b, 6, 1) +
    `<path d="M-50-40-70-54-63-43-74-42-62-36-68-27-48-33Z" fill="${d}"/><path class="crest" d="M22-72 10-84 25-81 22-94 38-79Z" fill="${d}"/><path d="M-62-42C-46-34-36-42-20-46-6-50 8-48 14-58 17-72 28-81 42-77 56-74 62-66 58-61 53-57 44-58 38-55 30-50 30-34 18-25 6-17-16-19-26-27-38-33-50-34-62-42Z" fill="${c}"/><path d="M-12-21C4-28 20-32 28-46 30-34 24-27 18-24 8-18-4-19-12-21Z" fill="${b}"/><circle cx="-24" cy="-37" r="3" fill="${d}"/><circle cx="-12" cy="-41" r="3.500" fill="${d}"/><circle cx="0" cy="-42" r="3" fill="${d}"/><path d="M6-40C12-34 22-32 32-35L25-25 20-28 15-19 11-26 3-21 4-32Z" fill="${d}"/>${littleEye(38, -68)}<path d="M57-62Q48-60 41-63" stroke="#2a1512" stroke-width="2" fill="none"/>` +
    littleLeg(c, b, -8, -1),
  /* Pteranodon */
  (c, d, b) =>
    littleLeg(d, b, 8, 1) +
    `<g class="wing" data-p="12 -54" data-r="-50"><path d="M12-54C32-54 44-40 50-14 40-24 32-22 24-12Z" fill="${d}"/></g><path d="M22-82C6-90-10-96-28-92-12-84 2-76 14-68Z" fill="${b}"/><path d="M-14-20C-20-44-4-56 6-62 6-78 14-88 28-86 38-84 44-78 62-69 48-66 38-65 31-62 28-54 30-36 20-20 10-10-6-10-14-20Z" fill="${c}"/><path d="M4-14C8-28 18-36 25-46 26-36 25-28 20-20 16-14 10-12 4-14Z" fill="${b}"/>${littleEye(27, -75)}<path d="M59-69Q46-70 38-69" stroke="#2a1512" stroke-width="2" fill="none"/>` +
    littleLeg(c, b, -4, -1) +
    `<g class="wing" data-p="4 -54" data-r="60"><path d="M4-54C-24-64-50-48-62-12-50-20-42-16-37-7-28-17-18-16-10-8-2-22 10-38 4-54Z" fill="${d}"/><path d="M4-54C-24-64-50-48-62-12" stroke="${c}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-10-50C-24-40-32-26-37-9M0-48C-6-34-8-22-10-11" stroke="${c}" stroke-width="2.500" fill="none"/></g>`,
  /* Pachycephalosaurus */
  (c, d, b) =>
    littleLeg(d, b, 8, 1) +
    `<path d="M-60-30C-46-26-36-42-18-50-4-55 4-58 8-68 14-82 44-84 51-68 54-57 45-51 34-51 28-44 32-28 17-20 4-14-20-15-30-21-40-26-50-26-60-30Z" fill="${c}"/><path d="M-10-18C6-22 20-28 28-46 32-32 26-24 17-20 8-16-2-16-10-18Z" fill="${b}"/><path d="M8-67C4-94 44-98 48-72 36-79 22-77 8-67Z" fill="${b}"/><g fill="${d}"><circle cx="9" cy="-66" r="3.500"/><circle cx="17" cy="-71" r="3.500"/><circle cx="26" cy="-74.500" r="3.500"/><circle cx="36" cy="-75.500" r="3.500"/><circle cx="46" cy="-72.500" r="3.500"/><circle cx="-22" cy="-37" r="4"/><circle cx="-9" cy="-43" r="3.500"/><circle cx="-34" cy="-30" r="3"/></g>${littleEye(33, -64)}<path d="M50-60Q43-55 37-58" stroke="#2a1512" stroke-width="2" fill="none"/><path d="M22-38C28-38 32-35 34-31L39-33" stroke="${d}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
    littleLeg(c, b, -8, -1),
  /* Plesiosaurus: fins instead of legs */
  (c, d, b) => {
    const fin = (x, s, f) =>
      `<g class="lg" data-x="${x}" data-s="${s}" data-p="14" transform="translate(${x} 0)"><path d="M-8-18C-14-8-22-2-32 0-20 5 2 4 9-14Z" fill="${f}"/></g>`;
    return (
      fin(-14, 1, d) +
      fin(20, -1, d) +
      `<path d="M-46-16-66-28-60-14-68-4-46-9Z" fill="${d}"/><path d="M-58-14C-46-18-36-37-10-37 8-37 12-44 15-58 17-78 28-90 43-86 56-83 60-73 50-70 40-68 35-66 33-54 32-28 26-5 0-5H-20C-36-5-48-8-58-14Z" fill="${c}"/><path d="M-16-5C0-14 20-20 32-40 31-20 22-5 0-5Z" fill="${b}"/><circle cx="-20" cy="-26" r="4" fill="${d}"/><circle cx="-7" cy="-29" r="3.500" fill="${d}"/><circle cx="-31" cy="-19" r="3" fill="${d}"/><circle cx="6" cy="-29" r="2.500" fill="${d}"/>${littleEye(37, -78)}<path d="M53-73Q46-70 41-73" stroke="#2a1512" stroke-width="2" fill="none"/>` +
      fin(-24, -1, d) +
      fin(10, 1, d)
    );
  },
  /* a little dragon */
  (c, d, b) =>
    fourLegged(
      c,
      d,
      b,
      [-26, -11, 4, 17],
      `<path d="M-50-10-68-16-62-25-67-36-48-22Z" fill="${d}"/><path class="crest" d="M19-74 12-92 29-79ZM30-78 31-94 39-76Z" fill="${b}"/><path d="M11-62 0-68 12-72ZM9-49-2-53 9-59ZM0-39-10-46 5-47Z" fill="${d}"/><path d="M-58-16C-42-16-36-42-10-42 4-42 8-50 10-62 12-78 26-84 38-78 52-76 59-67 55-60 49-54 37-55 31-52 28-40 36-11 8-11H-20C-36-11-46-12-58-16Z" fill="${c}"/><path d="M-12-11C-4-22 16-24 25-42 28-24 24-11 8-11Z" fill="${b}"/>${littleEye(35, -68)}<circle cx="53" cy="-66" r="1.400" fill="#2a1512"/><path d="M55-60Q46-57 39-61" stroke="#2a1512" stroke-width="2" fill="none"/><g class="wing" data-p="-6 -34" data-r="-60"><path d="M-6-34C-14-64-34-82-58-86-50-76-52-66-50-57-42-60-35-55-33-46-25-50-14-46-6-34Z" fill="${d}"/><path d="M-8-36C-18-58-34-74-54-82M-12-42C-20-48-34-54-48-57" stroke="${b}" stroke-width="2.500" fill="none" stroke-linecap="round"/></g>`,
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
  [31, -64, 0.38, 3],
  [35, -75, 0.42, -3],
  [25, -83, 0.44, 0],
  [28, -80, 0.58, 0],
  [34, -84, 0.42, -3],
  [28, -87, 0.44, 0],
];
/* where the eye is, for glasses, and the neck: x, y, size, turn */
const EYE_SPOTS = [
  [21.6, -63.4, 0.36, 0],
  [28, -48, 0.44, 0],
  [39, -38, 0.44, 0],
  [28, -82, 0.42, 0],
  [39, -39, 0.44, 0],
  [32, -77, 0.42, 0],
  [36, -56, 0.42, 0],
  [39, -68, 0.42, 0],
  [28, -75, 0.42, 0],
  [34, -64, 0.42, 0],
  [38, -78, 0.42, 0],
  [36, -77, 0.42, 0],
];
const NECK_SPOTS = [
  [12, -47, 0.46, 8],
  [23, -29, 0.4, 0],
  [19, -25, 0.4, -10],
  [18, -58, 0.34, 0],
  [25, -28, 0.4, -10],
  [20, -58, 0.4, 0],
  [25, -40, 0.44, -25],
  [24, -52, 0.44, 0],
  [19, -58, 0.42, 0],
  [21, -50, 0.46, 0],
  [24, -56, 0.36, 0],
  [20, -58, 0.38, 0],
];
/* a second thing to wear, drawn around the eye or the middle of the neck; both themes share them */
const STAR_LENS = (x, s) =>
  `<path transform="translate(${x} 0) scale(${s})" d="M0-11 3.500-4 11-3 5.500 2.500 7 10 0 6.500-7 10-5.500 2.500-11-3-3.500-4Z" fill="#7fd0ff" fill-opacity=".45" stroke="#ffb31f" stroke-width="2.600" stroke-linejoin="round"/>`;
const HEART_LENS = (x, s) =>
  `<path transform="translate(${x} 0) scale(${s})" d="M0 11C-19-2-11-14-4-11-1-9 0-7 0-6 0-7 1-9 4-11 11-14 19-2 0 11Z" fill="#ff9dc0" fill-opacity=".5" stroke="#e0246a" stroke-width="2.800" stroke-linejoin="round"/>`;
const EXTRAS = [
  {
    eye: true,
    pic: '<path d="M-44-7-14-6M12-5H22" stroke="#1d1d28" stroke-width="5" stroke-linecap="round"/><path d="M-18-11H17Q20 14 2 15-16 15-18-11ZM21-10H42Q43 11 32 11 21 11 21-10Z" fill="#1d1d28"/><path d="M-10-5-4-5-9 6ZM26-5H30L27 3Z" fill="#fff" opacity=".6"/>',
  },
  {
    pic: '<path d="M0 0C-14-20-34-20-34-12V12C-34 20-14 20 0 0 14-20 34-20 34-12V12C34 20 14 20 0 0Z" fill="#e8483f"/><g fill="#fff"><circle cx="-23" cy="-6" r="3.500"/><circle cx="-20" cy="7" r="3.500"/><circle cx="23" cy="-6" r="3.500"/><circle cx="20" cy="7" r="3.500"/></g><rect x="-8" y="-9" width="16" height="18" rx="6" fill="#a52620"/>',
  },
  {
    pic: '<path d="M6 6 24 2 32 50 14 54Z" fill="#275fb8"/><path d="M9 18 27 14M12 34 30 30M14 48 32 44" stroke="#ffd04a" stroke-width="6"/><path d="M-34-14C-16 0 16 0 34-12Q39 0 33 10C14 20-16 18-34 6Q-39-4-34-14Z" fill="#4b8df0"/><path d="M-20-7-22 12M-3-3-4 16M15-5 17 15" stroke="#ffd04a" stroke-width="6"/>',
  },
  {
    eye: true,
    pic:
      '<path d="M-44-6-16-4M14-3H22" stroke="#ffb31f" stroke-width="5" stroke-linecap="round"/>' +
      STAR_LENS(0, 1.9) +
      STAR_LENS(33, 1.25),
  },
  {
    pic: '<path d="M-32-14C-22 6-8 18 2 26 12 18 26 4 33-12" stroke="#d92c2c" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="2" cy="36" r="17" fill="#ffc929" stroke="#c9780a" stroke-width="4"/><path transform="translate(2 36)" d="M0-11 3.500-4 11-3 5.500 2.500 7 10 0 6.500-7 10-5.500 2.500-11-3-3.500-4Z" fill="#fff6dc"/>',
  },
  {
    eye: true,
    pic:
      '<path d="M-44-6-16-5M14-4H22" stroke="#e0246a" stroke-width="5" stroke-linecap="round"/>' +
      HEART_LENS(0, 1.7) +
      HEART_LENS(33, 1.1),
  },
];
/* size: of the animal compared to the small drawings */
const extraAt = (extra, eye, neck, size = 1) => {
  if (!EXTRAS[extra]) return '';
  const [x, y, z, r] = EXTRAS[extra].eye ? eye : neck;
  return `<g transform="translate(${(x * size).toFixed(1)} ${(y * size).toFixed(1)}) rotate(${r}) scale(${(z * size).toFixed(2)})">${EXTRAS[extra].pic}</g>`;
};
/* the dinosaurs the child can play as; each finished trail unlocks the next */
const HERO = [
  { k: 0, name: 0, c: ['#f2603c', '#b8330f', '#ffe6ae'] },
  { k: 1, name: 1, c: ['#5aa83a', '#39751f', '#f2f7b5'] },
  { k: 3, name: 3, c: ['#4b8df0', '#275fb8', '#ffe08a'] },
  { k: 6, name: 6, c: ['#1fa79b', '#0f6a63', '#ffd98a'] },
  { k: 2, name: 2, c: ['#8d5fe0', '#6239b0', '#ffd04a'] },
  { k: 4, name: 4, c: ['#d98a3a', '#9a5417', '#fff0b8'] },
  { k: 5, name: 5, c: ['#e9559b', '#a82766', '#ffe1ee'] },
  { k: 7, name: 7, c: ['#f2b51d', '#b8330f', '#fff6dc'] },
  { k: 8, name: 8, c: ['#6f8fd8', '#3d559c', '#ffcf7a'] },
  { k: 9, name: 9, c: ['#7fb23a', '#4c7420', '#f6e3a0'] },
  { k: 10, name: 10, c: ['#2aa5c4', '#166c8c', '#dff6ea'] },
  { k: 11, name: 11, c: ['#d8433f', '#8c1f2c', '#ffd04a'] },
];
/* the colours to paint a dinosaur in; the ones that move open one by one, from FLOWS_FROM animals on */
const DINO_COLOURS = [
  ...[0, 1, 2, 3, 4, 5, 6].map(i => HERO[i].c),
  ['#f2b51d', '#b57d06', '#fff6dc'],
  ['#6f8296', '#475668', '#e6eef5'],
  [flowColour('rb'), '#5a35a8', '#fff6dc'],
  [flowColour('lava'), '#7d1508', '#ffe08a'],
  [flowColour('ocean'), '#0d3f8a', '#e2fbf4'],
  [flowColour('galaxy'), '#1b1149', '#ffe3f6'],
  [flowColour('chameleon'), '#3b4a5c', '#fff6dc'],
];
const RAINBOW = 9;
const FLOWS_FROM = 8;
/* still colours are open from the start; number counts the moving ones */
const isColourOpen = (s, colour, number) => !isFlow(colour) || s.dinos >= FLOWS_FROM + number;
const painted = (h, p) => ({ ...h, c: DINO_COLOURS[p] || h.c });
/* how much larger the animal of a kid is than the small drawing */
const HERO_SIZE = [1 / 0.36, 2.1, 2.1, 1.95, 2.1, 1.95, 1.95, 1.95, 1.95, 2, 1.95, 1.95];
const babyPic = h => LITTLE_DINOS[h.k](h.k ? smallFlow(h.c[0]) : h.c[0], h.c[1], h.c[2]);
/* feathers and horns on top of the head make room for a hat */
const underHat = picture => picture.replace(/<path class="crest"[^>]*>/, '');
const heroPic = h => `<g transform="scale(${HERO_SIZE[h.k]})">${babyPic(h)}</g>`;
const heroExtra = (h, extra) => extraAt(extra, EYE_SPOTS[h.k], NECK_SPOTS[h.k], HERO_SIZE[h.k]);
const heroHat = h => {
  const f = HERO_SIZE[h.k],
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
