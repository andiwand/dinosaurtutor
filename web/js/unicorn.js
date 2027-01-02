/* The unicorn theme: unicorns, what they wear, the buds they come from and their places. Sizes match dinos.js; the shapes of the ground come from scenery.js. */
const UNI = (() => {
  const MANE = [
    ['#ff6f9f', '#ffb13d', '#35b8b0'],
    ['#e8447e', '#ff86ad', '#ffc2d5'],
    ['#2f7fe0', '#5db4f5', '#a9dcfb'],
    ['#1c9c86', '#4ecbae', '#b1ecd3'],
    ['#f0851c', '#ffb52e', '#ffe07a'],
    ['#7a4bd0', '#a57bea', '#d6bdfa'],
    ['#6b3a22', '#96592f', '#c98a4b'],
    ['#e8443c', '#ffc22e', '#3aa0e8'],
  ];
  /* the ones that move; the two strands differ in size, so they flow apart */
  const STILL_MANES = MANE.length;
  for (const [id, light] of [
    ['rb', '#fff3b0'],
    ['lava', '#ffe08a'],
    ['ocean', '#d5fbf4'],
    ['galaxy', '#ffd9f4'],
    ['chameleon', '#fff6dc'],
  ])
    MANE.push([
      flowColour(id),
      id === 'chameleon' ? '#ffffff88' : smallFlow(flowColour(id)),
      light,
    ]);
  const HERO = [
    ['Schneeweiß', '#ffffff', '#e2d8ea', 0],
    ['Rosenblatt', '#ffc9d8', '#f09db6', 1],
    ['Karamell', '#e6a765', '#c17f3c', 4],
    ['Himmelblau', '#bfe6fa', '#8cc4e4', 2],
    ['Minze', '#c4f0dc', '#8ed3b4', 3],
    ['Flieder', '#dccbf8', '#b59be2', 5],
    ['Mitternacht', '#3a3a78', '#26265a', 2],
    ['Goldstern', '#ffd966', '#e0a92c', 7],
    ['Pfirsich', '#ffd0b0', '#f0a47c', 0],
    ['Kakao', '#8a5a44', '#66402f', 4],
    ['Seerose', '#9fe3e6', '#62bcc6', 1],
    ['Galaxie', flowColour('galaxy'), '#1b1149', 2],
  ];
  /* data-p: the leg turns around the middle of its round top, so the thigh stays inside the body */
  const leg = (x, s, c, h) =>
    `<g class="lg" data-x="${x}" data-s="${s}" data-p="74" transform="translate(${x} 0)"><path d="M-17-72C-18-96 18-96 17-72 17-46 8-36 8.500-10H-8.500C-9-36-17-46-17-72Z" fill="${c}"/><path d="M-10-13H10L13-2Q13 0 11 0H-11Q-13 0-13-2Z" fill="${h}"/></g>`;
  /* h and m: numbers in HERO and MANE, or colours of their own; baby: bigger head, shorter legs */
  function uni(h, m, acc, baby, extra) {
    const [, c, d] = HERO[h] || h,
      [a, b, e] = MANE[m] || m,
      night = h === 6 || h === 11,
      line = night ? '#15153a' : '#43122f',
      hoof = night ? '#ffd04a' : '#c98aa6',
      A = ACC[acc] || {};
    return `<g>${leg(-46, 1, d, hoof)}${leg(22, -1, d, hoof)}
<g ${baby ? 'transform="translate(0 8)"' : ''}><g class="tail"><path d="M-70-104C-104-128-128-96-116-66-110-46-124-34-134-30-112-16-86-32-88-58-88-76-82-84-68-84Z" fill="${a}"/><path d="M-72-100C-98-114-114-90-106-66-100-46-108-30-116-24-98-24-86-40-90-60-90-78-82-86-70-88Z" fill="${b}"/><path d="M-74-96C-90-100-100-84-97-68-93-50-96-38-100-30-88-40-86-52-88-66-88-80-82-86-72-90Z" fill="${e}"/></g>
<path d="M-78-86C-80-116-50-120-26-114-6-110 4-120 10-134 16-150 20-168 40-172 62-172 66-150 62-132 58-112 56-100 52-84 46-54 18-50-14-52-50-50-76-54-78-86Z" fill="${c}"/>
<path d="M-77-80C-50-62 10-62 53-88 46-54 18-50-14-52-50-50-74-54-77-80Z" fill="${d}" opacity=".55"/>
<g fill="${d}"><path transform="translate(-52 -96) scale(.62)" d="M0-11 3.500-4 11-3 5.500 2.500 7 10 0 6.500-7 10-5.500 2.500-11-3-3.500-4Z"/><circle cx="-36" cy="-84" r="3.500"/><circle cx="-60" cy="-78" r="3"/></g>
${A.body || ''}</g>
${leg(-60, -1, c, hoof)}${leg(37, 1, c, hoof)}
<g ${baby ? 'transform="translate(40 -128) scale(1.28) translate(-40 142)"' : ''}>
<path d="M34-186C10-186-2-164 0-144 2-126-14-122-20-116-6-104 16-112 22-130 26-146 36-150 46-160Z" fill="${a}"/><path d="M38-182C18-180 8-162 10-146 12-130 2-122-6-116 10-112 24-124 27-140 30-154 40-156 48-166Z" fill="${b}"/><path d="M42-180C28-174 20-160 22-146 22-134 16-126 10-122 24-124 32-138 34-150 38-160 46-162 52-170Z" fill="${e}"/>
<path d="M34-184 32-210Q48-206 54-190Z" fill="${c}"/><path d="M39-188 38-202Q46-198 49-190Z" fill="#ff9dba"/>
<path d="M34-164C34-188 58-198 76-186 90-177 98-164 108-152 120-138 112-122 96-122 82-121 74-126 62-126 42-126 34-144 34-164Z" fill="${c}"/>
<path d="M90-124C84-136 94-152 107-153 120-138 112-122 96-122Z" fill="${d}" opacity=".7"/>
<path d="M108-134Q100-128 91-133" stroke="${line}" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="104" cy="-143" rx="2.500" ry="3.200" fill="${line}"/>
<circle cx="72" cy="-138" r="7" fill="#ff7ba3" opacity=".45"/>
<ellipse cx="74" cy="-159" rx="9.500" ry="11.500" fill="${night ? '#fff' : line}"/><ellipse cx="75" cy="-158" rx="7.500" ry="9.500" fill="#2a1026"/><circle cx="78" cy="-163" r="3.600" fill="#fff"/><circle cx="72.500" cy="-153" r="1.900" fill="#fff"/><path d="M67-168 60-173M65-162 57-164" stroke="${night ? '#fff' : line}" stroke-width="2.800" stroke-linecap="round"/>
<path d="M62-190 88-244 80-184Q70-182 62-190Z" fill="#ffd04a"/><path d="M81-230 86-227M75-217 84-212M69-204 82-197" stroke="#d08d12" stroke-width="3.500" stroke-linecap="round"/>
<path d="M40-188C54-202 72-194 74-184 66-186 60-180 58-168 54-178 46-182 40-178Z" fill="${a}"/><path d="M42-184C54-194 66-190 70-186 60-184 56-178 54-172 52-180 48-182 42-180Z" fill="${b}"/>
${extraAt(extra, [75, -159, 1.02, 0], [36, -118, 0.95, -8])}${A.head || ''}</g></g>`;
  }
  const flo = (x, y, s, c) =>
    `<g transform="translate(${x} ${y}) scale(${s})">${[0, 72, 144, 216, 288].map(a => `<circle transform="rotate(${a})" cy="-7" r="6" fill="${c}"/>`).join('')}<circle r="4.500" fill="#ffd04a"/></g>`;
  const sta = (x, y, s, c) =>
    `<path transform="translate(${x} ${y}) scale(${s})" d="M0-11 3.500-4 11-3 5.500 2.500 7 10 0 6.500-7 10-5.500 2.500-11-3-3.500-4Z" fill="${c}"/>`;
  const ACC = [
    {
      n: 'Blumenkranz',
      v: '24 -214 72 60',
      head:
        flo(36, -190, 0.95, '#ff7ba3') +
        flo(52, -197, 0.95, '#fff') +
        flo(68, -192, 0.95, '#7fd0ff') +
        flo(82, -182, 0.85, '#ff7ba3'),
    },
    {
      n: 'Schleife',
      v: '2 -214 66 54',
      head: '<path d="M34-188C14-212 2-196 8-180 12-168 26-172 34-184 42-168 58-168 62-180 66-198 50-212 34-188Z" fill="#e8447e"/><path d="M34-187Q22-196 14-190M36-187Q48-198 56-192" stroke="#a81f55" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="35" cy="-186" r="7" fill="#a81f55"/>',
    },
    {
      n: 'Halstuch',
      v: '2 -140 66 62',
      head: '<path d="M12-134C28-118 48-116 64-124L62-110C46-102 24-106 8-120Z" fill="#19a7a0"/><path d="M32-114 54-108 40-82Z" fill="#19a7a0"/><g fill="#fff"><circle cx="26" cy="-118" r="2.500"/><circle cx="42" cy="-112" r="2.500"/><circle cx="41" cy="-98" r="2.500"/><circle cx="56" cy="-115" r="2.500"/></g>',
    },
    {
      n: 'Krone',
      v: '8 -232 60 54',
      head: '<g transform="translate(40 -188) rotate(-20) scale(.95)"><path d="M-22 2-26-26-11-13 0-34 11-13 26-26 22 2Z" fill="#ffc929" stroke="#c9780a" stroke-width="2.500" stroke-linejoin="round"/><circle cy="-7" r="4.500" fill="#e8447e"/><circle cx="-13" cy="-5" r="3" fill="#2f7fe0"/><circle cx="13" cy="-5" r="3" fill="#2f7fe0"/></g>',
    },
    {
      n: 'Flügel',
      v: '-96 -196 100 100',
      body: '<path d="M-2-96C-14-120-20-160-62-188-64-172-62-164-56-154-72-160-80-160-90-158-84-146-76-140-66-134-78-134-84-132-92-126-70-108-40-92-2-96Z" fill="#fff" stroke="#9fd3ee" stroke-width="4" stroke-linejoin="round"/><path d="M-14-104C-26-122-34-138-48-150M-22-102C-36-114-46-120-60-128" stroke="#9fd3ee" stroke-width="4" fill="none" stroke-linecap="round"/>',
    },
    {
      n: 'Brille',
      v: '40 -184 80 52',
      head: '<path d="M44-164H58" stroke="#e8447e" stroke-width="4"/><path d="M92-160Q95-164 98-160" stroke="#e8447e" stroke-width="4" fill="none"/><circle cx="75" cy="-158" r="16" fill="#fff" fill-opacity=".18" stroke="#e8447e" stroke-width="4.500"/><circle cx="104" cy="-160" r="8" fill="#fff" fill-opacity=".35" stroke="#e8447e" stroke-width="4"/>',
    },
    {
      n: 'Sternendecke',
      v: '-64 -126 78 76',
      body:
        '<path d="M-54-120C-36-120-20-118-4-112L2-68C-18-62-42-62-58-66Z" fill="#5a3ab8"/><path d="M-58-72C-40-66-18-66 1-74L2-66C-18-59-42-59-59-63Z" fill="#ffd04a"/>' +
        sta(-38, -98, 0.8, '#ffd04a') +
        sta(-16, -88, 0.9, '#fff') +
        sta(-42, -79, 0.45, '#fff') +
        sta(-14, -106, 0.45, '#ffd04a'),
    },
    {
      n: 'Sternenkette',
      v: '4 -138 64 54',
      head:
        '<path d="M14-130Q30-106 62-118" stroke="#c9780a" stroke-width="3.500" fill="none"/>' +
        sta(38, -106, 1.35, '#ffc929') +
        sta(22, -117, 0.6, '#ff7ba3') +
        sta(54, -114, 0.6, '#5db4f5'),
    },
    {
      n: 'Zauberhut',
      v: '-14 -252 80 78',
      head:
        '<g transform="translate(34 -186) rotate(-24)"><path d="M-22 0C-14-26-10-46-16-62 8-50 18-22 22 0Z" fill="#2f4bb8"/><ellipse rx="34" ry="7" fill="#22368c"/>' +
        sta(-3, -18, 0.6, '#ffd04a') +
        sta(-6, -38, 0.45, '#fff') +
        '</g>',
    },
    {
      n: 'Regenbogenschal',
      v: '-6 -140 74 88',
      head: '<path d="M10-136C28-120 48-118 65-126L63-119C46-111 24-113 8-127Z" fill="#e8443c"/><path d="M8-128C24-114 46-112 63-120L62-112C44-104 22-106 5-119Z" fill="#ffc22e"/><path d="M5-120C22-106 44-104 62-113L60-104C42-97 20-99 2-111Z" fill="#3aa0e8"/><path d="M8-116 17-112 10-62-2-65Z" fill="#e8443c"/><path d="M15-113 23-109 18-60 8-62Z" fill="#ffc22e"/><path d="M22-110 30-107 28-60 17-60Z" fill="#3aa0e8"/>',
    },
    {
      n: 'Hasenohren',
      v: '4 -258 66 78',
      head: '<g transform="translate(38 -186) rotate(-14)">' + HATS[15] + '</g>',
    },
    {
      n: 'Schmetterlingsflügel',
      v: '-108 -196 112 128',
      body: '<path d="M-4-98C-30-150-66-194-94-184-114-170-92-128-60-114-88-112-98-92-82-78-58-68-24-80-4-98Z" fill="url(#rbq)" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><circle cx="-78" cy="-160" r="9" fill="#fff" opacity=".8"/><circle cx="-56" cy="-136" r="6" fill="#fff" opacity=".8"/><circle cx="-70" cy="-92" r="7" fill="#fff" opacity=".8"/>',
    },
  ];
  const BAB = [
      [1, 1],
      [3, 2],
      [4, 3],
      [2, 4],
      [5, 5],
      [0, 0],
      [6, 2],
      [7, 7],
    ],
    COL = ['#ff7ba3', '#4aa8ee', '#2fb79a', '#ff9d2e', '#9a6be0', '#ff6f61', '#4d6ad6', '#ffc929'];
  const bud = c =>
    `<path d="M0 0C-44-4-50-44-26-70-22-40-12-30 0-26 12-30 22-40 26-70 50-44 44-4 0 0Z" fill="${c}"/><path d="M0-2C-32-20-28-62 0-88 28-62 32-20 0-2Z" fill="${c}"/><path d="M0-2C-20-22-18-60 0-84 18-60 20-22 0-2Z" fill="#fff" opacity=".32"/><path d="M0-6C-8-24-8-48 0-66" stroke="#fff" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/><path d="M0 2C-20 2-38-8-42-26-22-26-8-16 0-4 8-16 22-26 42-26 38-8 20 2 0 2Z" fill="#2f9a5f"/>`;
  /* a bud that has opened */
  const bloom = c =>
    '<path d="M0 2C-20 2-46-4-52-20-26-24-8-14 0-4 8-14 26-24 52-20 46-4 20 2 0 2Z" fill="#2f9a5f"/>' +
    [-62, -30, 30, 62]
      .map(
        a =>
          `<path transform="rotate(${a})" d="M0 0C-14-12-14-34 0-46 14-34 14-12 0 0Z" fill="${c}"/>`,
      )
      .join('');
  const FLY =
    '<g class="wg"><path d="M0 0C-8-34-44-40-46-18-47-4-24 2 0 0Z" fill="#ff8fb0"/><path d="M0 0C-12 30-38 30-36 12-34 2-16-2 0 0Z" fill="#ffc46b"/></g><g class="wg"><path d="M0 0C8-34 44-40 46-18 47-4 24 2 0 0Z" fill="#ff8fb0"/><path d="M0 0C12 30 38 30 36 12 34 2 16-2 0 0Z" fill="#ffc46b"/></g><path d="M0-14V18" stroke="#5a1846" stroke-width="6" stroke-linecap="round"/>';

  /* ---------- places ---------- */
  const at = (x, y, s, g) => `<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`;
  const cloud = c =>
    `<path d="M-70 0a24 24 0 0 1 4-46 34 34 0 0 1 62-14 30 30 0 0 1 48 14 24 24 0 0 1 10 46Z" fill="${c}"/>`;
  const bow = (x, y, r) =>
    drawEach(
      ['#ff7b8f', '#ffb35c', '#ffe27a', '#86d99a', '#6fc0ee', '#a994e8'],
      (c, i) =>
        `<path d="M${x - r + i * 13} ${y}A${r - i * 13} ${r - i * 13} 0 0 1 ${x + r - i * 13} ${y}" fill="none" stroke="${c}" stroke-width="13.500"/>`,
    );
  const tree = (a, b) =>
    `<path d="M-8 0C-5-30-6-50-9-70H9C6-50 5-30 9 0Z" fill="#8a5a3c"/><circle cx="-24" cy="-84" r="28" fill="${b}"/><circle cx="25" cy="-86" r="27" fill="${b}"/><circle cy="-112" r="34" fill="${a}"/><circle cx="-8" cy="-84" r="24" fill="${a}"/>`;
  const pine = (a, b) =>
    `<rect x="-6" y="-20" width="12" height="22" fill="#5d4a5e"/>${drawEach(
      [
        [-16, 50, 62],
        [-54, 40, 54],
        [-88, 28, 46],
      ],
      ([y, w, h]) =>
        `<path d="M${-w} ${y}Q0 ${y + 10} ${w} ${y}Q${w * 0.3} ${y - h * 0.5} 0 ${y - h}Q${-w * 0.3} ${y - h * 0.5} ${-w} ${y}Z" fill="${a}"/><path d="M${-w * 0.45} ${y - h * 0.45}Q0 ${y - h * 0.25} ${w * 0.45} ${y - h * 0.45}Q${w * 0.15} ${y - h * 0.7} 0 ${y - h}Q${-w * 0.15} ${y - h * 0.7} ${-w * 0.45} ${y - h * 0.45}Z" fill="${b}"/>`,
    )}`;
  const shroom = (c, d) =>
    `<path d="M-13 0C-6-40-9-70-11-92H11C9-70 6-40 13 0Z" fill="#e6d8f5"/><path d="M-62-84C-58-138-26-154 0-154S58-138 62-84Q0-66-62-84Z" fill="${c}"/><path d="M10-153C40-148 58-130 62-84Q42-78 22-76C36-104 30-134 10-153Z" fill="${d}"/><g fill="#fff6c8"><circle cx="-28" cy="-108" r="9"/><circle cx="2" cy="-130" r="8"/><circle cx="8" cy="-96" r="6"/><circle cx="38" cy="-104" r="8"/></g>`;
  const mount = (x, w, h, c, d, s) =>
    `<g transform="translate(${x} 345)"><path d="M${-w} 0 0 ${-h} ${w} 0Z" fill="${c}"/><path d="M0 ${-h} ${w} 0H${w * 0.2}Z" fill="${d}"/><path d="M0 ${-h} ${w * 0.3} ${-h * 0.7} ${w * 0.12} ${-h * 0.76} 0 ${-h * 0.62} ${-w * 0.14} ${-h * 0.76} ${-w * 0.3} ${-h * 0.7}Z" fill="${s}"/></g>`;
  const castle = (a, b, r) =>
    `<path d="M-70 0V-70H70V0Z" fill="${a}"/><path d="M-86 0V-110H-54V0ZM54 0V-110H86V0ZM-22 0V-140H22V0Z" fill="${a}"/><path d="M4 0V-140H22V0ZM74 0V-110H86V0ZM-62 0V-110H-54V0Z" fill="${b}"/><path d="M-92-108-70-160-48-108ZM48-108 70-160 92-108ZM-30-138 0-204 30-138Z" fill="${r}"/><path d="M-12 0V-26a12 12 0 0 1 24 0V0Z" fill="#7a3a5e"/><path d="M-6-92a6 8 0 0 1 12 0v12H-6ZM-75-74a5 7 0 0 1 10 0v10h-10ZM65-74a5 7 0 0 1 10 0v10H65Z" fill="#7a3a5e"/><path d="M0-204v-22l20 7-20 7" fill="#ffd04a" stroke="#c9780a" stroke-width="2"/>`;
  const flower = (c, s = 1) =>
    `<path d="M0 0V-26" stroke="#2f8a52" stroke-width="4"/><path d="M0-6Q-12-8-14-18-2-18 0-6" fill="#2f8a52"/>${flo(0, -34, s, c)}`;
  const stars = n =>
    drawEach(
      Array(n).fill(0),
      (_, i) =>
        `<circle cx="${(i * 367) % PLACE_WIDTH}" cy="${((i * 97) % 430) - 200}" r="${1.5 + (i % 3)}" fill="#fff6d0"/>`,
    );
  const tufts = (w, c) =>
    drawEach([40, 260, 470, 690, 930, 1130, 1390, 1530], (x, i) =>
      onHill(
        w,
        x,
        366 + (i % 3) * 26,
        1,
        `<path d="M-12 0Q-10-14-16-20-4-14-2 0 0-18 4-24 6-12 6 0 10-12 18-16 12-6 12 0Z" fill="${c}"/>`,
      ),
    );
  const FC = ['#ff7ba3', '#fff', '#ffb13d', '#ff6f61', '#b793f0'];
  const WORLDS = [
    {
      n: 'Blumenwiese',
      sky: ['#7ed4d2', '#fff0d6'],
      sun: '#fff6c2',
      h1: '#a11a55',
      amp: 9,
      f: 2,
      far: () =>
        bow(520, 335, 250) +
        at(130, 100, 0.9, cloud('#fff')) +
        at(980, 70, 1.1, cloud('#fff')) +
        at(1370, 130, 0.8, cloud('#fff')) +
        `<path d="${wavePath(296, 20, 8, 2, 1)}" fill="#a8dcae"/>` +
        at(1130, 300, 0.95, castle('#fbe3ea', '#eec2d0', '#e8648c')),
      mid: () =>
        `<path d="${wavePath(316, 14, 6, 2, 0)}" fill="#74c58a"/>` +
        drawEach([90, 330, 620, 870, 1180, 1450], (x, i) =>
          at(
            x,
            334,
            0.75 + (i % 3) * 0.2,
            i % 2 ? tree('#ffa9c3', '#f284a6') : tree('#4fae72', '#3b935c'),
          ),
        ) +
        `<path d="${wavePath(340, 6, 4, 4, 2)}" fill="#57b277"/>`,
      gnd: w =>
        landPath(w, 352, 1, '#8bd37e') +
        landPath(w, 404, 0.6, '#62b866') +
        tufts(w, '#3f9a55') +
        drawEach(Array(15).fill(0), (_, i) =>
          onHill(w, 30 + i * 107, 372 + ((i * 37) % 62), 0.6 + (i % 3) * 0.2, flower(FC[i % 5])),
        ),
      front: () =>
        drawEach(
          [60, 420, 800, 1220],
          (x, i) =>
            at(x, SCENE_HEIGHT + 12, 1.7, flower(FC[i], 1.1)) +
            at(x + 42, SCENE_HEIGHT + 16, 1.4, flower(FC[i + 1], 1.1)),
        ),
    },
    {
      n: 'Regenbogenstrand',
      sky: ['#59bdea', '#d8f6ee'],
      sun: '#fff3b0',
      h1: '#8c1a5b',
      amp: 4,
      f: 3,
      far: () =>
        bow(900, 300, 210) +
        at(300, 80, 1, cloud('#fff')) +
        at(1340, 110, 1.1, cloud('#fff')) +
        `<rect y="262" width="${PLACE_WIDTH + 3}" height="120" fill="#2aa5c4"/><rect y="262" width="${PLACE_WIDTH + 3}" height="12" fill="#79d3e2"/>` +
        at(420, 276, 0.6, castle('#fff', '#d5e4ef', '#ff8a5c')) +
        `<path d="M100 298h70M600 310h90M1060 300h60M1260 316h100" stroke="#9be3ea" stroke-width="5" stroke-linecap="round"/>`,
      mid: () =>
        `<path d="${wavePath(326, 7, 3, 3, 0)}" fill="#e8fbf7"/><path d="${wavePath(333, 7, 3, 3, 0)}" fill="#ffe7bd"/>` +
        drawEach([150, 560, 1010, 1420], (x, i) =>
          at(
            x,
            346,
            0.9 + (i % 2) * 0.2,
            `<path d="M-7 0C-2-50-10-90 4-130L12-130C4-90 10-50 9 0Z" fill="#a8743c"/>${drawEach([-165, -135, -95, -50, -15, 12], a => `<path transform="translate(8 -130) rotate(${a})" d="M0 0C25-20 60-16 80 12 55 0 25 6 0 0Z" fill="#2fa56b"/>`)}`,
          ),
        ),
      gnd: w =>
        landPath(w, 352, 1, '#ffdf9e') +
        landPath(w, 404, 0.6, '#f5c878') +
        drawEach([160, 640, 1190], (x, i) =>
          onHill(
            w,
            x,
            402,
            1,
            `<path d="M0-22 6-7 22-6 10 5 14 20 0 12-14 20-10 5-22-6-6-7Z" fill="#ff7f7c" stroke="#ff7f7c" stroke-width="6" stroke-linejoin="round"/>`,
          ),
        ) +
        drawEach([400, 900, 1440], x =>
          onHill(
            w,
            x,
            396,
            1,
            '<path d="M0 0C-26-2-26-28 0-30 26-28 26-2 0 0Z" fill="#fff"/><path d="M0-1V-28M-4-2-14-24M4-2 14-24" stroke="#f3a6b8" stroke-width="3" stroke-linecap="round"/>',
          ),
        ),
      front: () =>
        drawEach([80, 700, 1260], (x, i) =>
          at(
            x,
            SCENE_HEIGHT + 8,
            1.1,
            crystal(i % 2 ? '#ff9dba' : '#ffb98a', i % 2 ? '#ee7499' : '#f0935c'),
          ),
        ),
    },
    {
      n: 'Glitzerschnee',
      sky: ['#63aee6', '#fbe4ee'],
      sun: '#fffbe6',
      h1: '#1d3a78',
      amp: 13,
      f: 2,
      wx: 'snow',
      far: () =>
        mount(180, 220, 200, '#a5cdea', '#84b3da', '#fff') +
        mount(640, 250, 170, '#b9d9ef', '#98c1e2', '#fff') +
        mount(1190, 270, 230, '#a5cdea', '#84b3da', '#fff') +
        at(820, 322, 0.8, castle('#e9f4fb', '#c5dcee', '#7a8fe0')) +
        `<path d="${wavePath(318, 10, 5, 3, 1)}" fill="#cfe6f4"/>`,
      mid: () =>
        `<path d="${wavePath(322, 12, 6, 2, 2)}" fill="#e2f1fa"/>` +
        drawEach([80, 310, 420, 700, 1000, 1100, 1430], (x, i) =>
          at(x, 338, 0.8 + (i % 3) * 0.22, pine('#3a8a94', '#fff')),
        ) +
        `<path d="${wavePath(342, 6, 4, 4, 1)}" fill="#c6e0f1"/>`,
      gnd: w =>
        landPath(w, 352, 1, '#fbfeff') +
        landPath(w, 404, 0.6, '#dbe9f7') +
        drawEach([370, 1160], x =>
          onHill(
            w,
            x,
            394,
            1,
            '<ellipse rx="110" ry="15" fill="#9bd5ec"/><path d="M-60-3-26 4M4-7 46-2" stroke="#e6f8ff" stroke-width="5" stroke-linecap="round"/>',
          ),
        ) +
        drawEach([110, 600, 960, 1500], (x, i) =>
          onHill(w, x, 364, 0.35 + (i % 2) * 0.12, crystal('#ffb7d2', '#ee8cb3')),
        ),
      front: () =>
        drawEach(
          [90, 650, 1210],
          x =>
            `<ellipse cx="${x + 40}" cy="${SCENE_HEIGHT + 14}" rx="130" ry="34" fill="#fff"/>` +
            at(x, SCENE_HEIGHT - 8, 0.9, crystal('#8fd2ee', '#5fb0da')),
        ),
    },
    {
      n: 'Pilzwald',
      sky: ['#1d2a63', '#a35a95'],
      sun: '#fdf0c4',
      h1: '#ffe08a',
      amp: 12,
      f: 3,
      wx: 'fly',
      far: () =>
        stars(40) +
        mount(300, 300, 180, '#4a3f86', '#3b3272', '#6f5fb0') +
        mount(860, 260, 140, '#54478f', '#43387c', '#7b69ba') +
        mount(1340, 250, 200, '#4a3f86', '#3b3272', '#6f5fb0'),
      mid: () =>
        `<path d="${wavePath(316, 12, 6, 2, 1)}" fill="#2f4a78"/>` +
        drawEach([120, 430, 690, 990, 1260, 1480], (x, i) =>
          at(
            x,
            340,
            0.8 + (i % 3) * 0.32,
            shroom(
              ['#ff7eb0', '#43cfc4', '#ffb14a'][i % 3],
              ['#d4548a', '#2aa39c', '#dd8526'][i % 3],
            ),
          ),
        ) +
        `<path d="${wavePath(340, 7, 4, 4, 0)}" fill="#23605f"/>`,
      gnd: w =>
        landPath(w, 352, 1, '#3d9484') +
        landPath(w, 404, 0.6, '#2c7570') +
        tufts(w, '#1f5a5c') +
        drawEach([80, 520, 760, 1120, 1400], (x, i) =>
          onHill(
            w,
            x,
            364,
            0.24 + (i % 2) * 0.08,
            shroom(i % 2 ? '#ffb14a' : '#ff7eb0', i % 2 ? '#dd8526' : '#d4548a'),
          ),
        ),
      front: () =>
        drawEach([0, 430, 900, 1300], (x, i) =>
          at(x + 60, SCENE_HEIGHT + 52, 0.75, shroom('#5b4aa8', '#453789')),
        ),
    },
    {
      n: 'Sternenreich',
      sky: ['#14205a', '#e8748c'],
      sun: '#fff3c4',
      h1: '#ffe08a',
      amp: 14,
      f: 2,
      wx: 'fly',
      far: () =>
        stars(60) +
        bow(480, 330, 220) +
        at(1120, 300, 1.1, castle('#ffe6c9', '#efbf9e', '#5a4ac0')) +
        drawEach(
          [
            [180, 60],
            [820, 20],
            [1420, 90],
          ],
          ([x, y]) => sta(x, y, 2.4, '#ffe27a'),
        ),
      mid: () =>
        drawEach([40, 230, 430, 640, 850, 1060, 1270, 1480], (x, i) =>
          at(x, 345, 1.3 + (i % 3) * 0.25, cloud(i % 2 ? '#f7a9b8' : '#fbc1c4')),
        ),
      gnd: w =>
        landPath(w, 352, 1, '#fff1ea') +
        landPath(w, 404, 0.6, '#ffd6d6') +
        drawEach([120, 380, 650, 930, 1210, 1480], (x, i) =>
          onHill(
            w,
            x,
            384 + (i % 3) * 18,
            1 + (i % 2) * 0.4,
            sta(0, 0, 1, i % 2 ? '#ffc93c' : '#ff8fae'),
          ),
        ),
      front: () =>
        drawEach([60, 520, 980, 1400], (x, i) => at(x, SCENE_HEIGHT + 30, 1.2, cloud('#fff'))),
    },
  ];
  /* k: 0 major, 1 minor */
  const TUNES = [
    {
      b: 100,
      r: 65,
      k: 0,
      w: 'triangle',
      m: '4.5.6...5.4.2...3.4.5...4.......4.5.6...7.6.5...4.2.3...2.......',
    },
    {
      b: 92,
      r: 62,
      k: 0,
      w: 'sine',
      m: '4..3..2.3...2...0..2..3.1.......4..3..5.4...3...2..1..2.0.......',
    },
    {
      b: 84,
      r: 67,
      k: 0,
      w: 'sine',
      m: '5...4...5.6.5...3...2...3.......5...6...7.6.5...4...3...2.......',
    },
    {
      b: 80,
      r: 57,
      k: 1,
      w: 'sine',
      m: '3...5...4...3...2...3...........5...7...6...5...4...3...........',
    },
    {
      b: 88,
      r: 60,
      k: 0,
      w: 'sine',
      m: '2...4...6...5...4...5...........7...6...4...5...2...4...........',
    },
  ];
  return {
    MANE,
    STILL_MANES,
    HERO,
    ACC,
    BAB,
    COL,
    uni,
    bud,
    bloom,
    sta,
    castle,
    shroom,
    tree,
    FLY,
    WORLDS,
    TUNES,
  };
})();
