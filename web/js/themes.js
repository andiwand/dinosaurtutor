/* What a kid plays with. The tasks are the same in all themes. */

/* the dinosaur a kid plays as, in the colour the kid gave it */
const paintedDino = (s = save, i = s.dino) => painted(HERO[i] || HERO[0], s.paint[i]);
const themeOf = s => THEMES[s.theme] || THEMES.dino;
const currentTheme = () => themeOf(save);
/* the app is called Funkelei in German and Sparklegg in English, so there is a manifest per language too */
const logoOf = ({ logo }) => ({
  ...logo,
  manifest: `${logo.manifest}-${save.lang}.webmanifest`,
});
const dressedHero = s => themeOf(s).hero(s, s.hat, s.dino, s.extra);

const accessory = i => UNI.ACC[i < 0 ? -1 : i % UNI.ACC.length];
const maneOf = (s, i = s.dino) => s.mane?.[i] ?? UNI.HERO[i][3];

const centerOf = a => {
  const [x, y, w, h] = a.v.split(' ').map(Number);
  return [x + w / 2, y + h / 2];
};

const accessoryPic = a => (a.body || '') + (a.head || '');

/*
 * What every theme provides. s is the save of a kid, i the number of an egg in the round,
 * h the number of an animal to win.
 *
 *   logo                   the files for the <link>s in index.html: tab, home screen, install
 *   deep, rim, crumbs      colours: page, outline of the title, confetti
 *   worlds, tunes          five places with a tune each
 *   sky, fly               what crosses the sky, and how it moves
 *   call                   the sound of the animal
 *   name, hero             the animal of a kid, wearing a hat and one of the EXTRAS
 *   hats, hat              how many there are; one as [viewBox, picture]
 *   loose, spot            a hat by itself, centred; where it ends up on the animal
 *   egg, open, mark        an egg, what is left of it, its mark in the progress bar
 *   baby, babyName, color  who hatches from it
 *   bit                    one piece of confetti
 *   dyes, dye              the colours to choose from as [name, chosen, background, moving], null for a
 *                          locked one; choosing one
 *   still                  how many colours do not move; these are never locked
 *   differ                 changes s if it looks the same as o, for two players
 */
const THEMES = {
  dino: {
    logo: {
      icon: 'icons/icon.svg',
      'apple-touch-icon': 'icons/apple-touch-icon.png',
      manifest: 'manifest',
    },
    deep: '#0f4038',
    worlds: DINO_PLACES,
    tunes: DINO_TUNES,
    hats: HATS.length,
    still: RAINBOW,
    call: growl,
    rim: w => DINO_PLACES[w].sky[w === 4 ? 0 : 1],
    sky: '<path class="wg" d="M-4-4C6-40 40-56 74-52 50-40 34-20 16 0Z"/><path d="M-34-6 8-10C22-14 30-8 44 6 26 4 18 8 4 8L-30 4-62-2-36-2Z"/>',
    fly(e, pt, x) {
      moveTo(e, x, 150 + Math.sin(pt * 0.9) * 14, 'scale(-.62 .62)');
      e.firstChild.setAttribute(
        'transform',
        `scale(1 ${(reducedMotion ? 1 : 0.25 + 0.75 * Math.cos(pt * 3.5)).toFixed(2)})`,
      );
    },
    name: h => t().name[HERO[h].name],
    hero: (s, hat, i = s.dino, extra = -1) => {
      const h = paintedDino(s, i);
      return (
        (HATS[hat] ? underHat(heroPic(h)) : heroPic(h)) +
        heroExtra(h, extra) +
        (HATS[hat] ? `<g transform="${heroHat(h)}">${HATS[hat]}</g>` : '')
      );
    },
    hat: i => ['-46 -62 92 74', HATS[i]],
    loose: i => HATS[i],
    spot: s =>
      heroHat(paintedDino(s))
        .match(/-?[\d.]+/g)
        .slice(0, 2)
        .map(Number),
    color: i => DINO_BABIES[i].c[0],
    crumbs: ['#fff6dc', '#ead9ac'],
    bit: c => `<rect x="-5" y="-4" width="10" height="8" rx="2" fill="${c}"/>`,
    baby(i, h, hat) {
      const b = h === undefined ? DINO_BABIES[i] : HERO[h],
        [x, y, z, r] = HAT_SPOTS[b.k];
      return (
        (hat < 0 ? babyPic(b) : underHat(babyPic(b))) +
        (hat < 0
          ? ''
          : `<g transform="translate(${x} ${y}) rotate(${r}) scale(${z})">${HATS[hat]}</g>`)
      );
    },
    babyName: (i, h) => t().name[h === undefined ? DINO_BABIES[i].k : HERO[h].name],
    egg: i =>
      `<ellipse cy="4" rx="58" ry="10" fill="#a56c1f" opacity=".5"/><g class="egg">${i === ROUND_LENGTH - 1 ? GOLDEN_EGG : eggPic(DINO_BABIES[i].c[0])}</g><path d="M-52-20Q0 2 52-20 48 8 28 8H-28Q-48 8-52-20Z" fill="#8a5524"/><path d="M-50-14 30 4M-30-9 46-8M-40 2 48-16M-10 6 50-6" stroke="#c28a45" stroke-width="4" stroke-linecap="round"/>`,
    open: () => '',
    mark: (on, c) =>
      `<svg viewBox="-32 -80 64 82"><g opacity="${on ? 1 : 0.45}">${on ? `<path d="${EGG_SHAPE}" fill="${c}"/><path d="M-14-38l10 12 20-26" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : `<path d="${EGG_SHAPE}" fill="#fff"/>`}</g></svg>`,
    dyes(s) {
      const now = DINO_COLOURS.findIndex(c => c[0] === paintedDino(s).c[0]);
      return DINO_COLOURS.map((c, i) =>
        isColourOpen(s, c[0], i - RAINBOW)
          ? [t().cols[i], now === i, isFlow(c[0]) ? flowSwatch(c[0]) : c[0], isFlow(c[0])]
          : null,
      );
    },
    dye: (s, i) => (s.paint[s.dino] = i),
    /* never two on stage that look the same */
    differ(s, o) {
      const a = paintedDino(o),
        b = paintedDino(s);
      return a.k === b.k && a.c[0] === b.c[0]
        ? { ...s, paint: { ...s.paint, [s.dino]: b.c[0] === DINO_COLOURS[2][0] ? 1 : 2 } }
        : s;
    },
  },
  uni: {
    logo: {
      icon: 'icons/unicorn.svg',
      'apple-touch-icon': 'icons/unicorn-touch-icon.png',
      manifest: 'manifest-unicorn',
    },
    deep: '#5a1846',
    worlds: UNI.WORLDS,
    tunes: UNI.TUNES.map(u => ({
      bpm: u.b,
      root: u.r,
      k: u.k ? MINOR : MAJOR,
      wave: u.w,
      mel: u.m,
    })),
    hats: UNI.ACC.length,
    still: UNI.STILL_MANES,
    call: neigh,
    rim: w => (w > 2 ? '#3d0d2f' : '#fff'),
    sky: UNI.FLY,
    fly(e, pt, x) {
      moveTo(e, x, 130 + Math.sin(pt * 1.3) * 26, 'rotate(-14) scale(.55)');
      const w = (reducedMotion ? 1 : 0.35 + 0.65 * Math.abs(Math.cos(pt * 5))).toFixed(2);
      for (const g of e.querySelectorAll('.wg')) g.setAttribute('transform', `scale(${w} 1)`);
    },
    name: h => t().name[h],
    hero: (s, hat, i = s.dino, extra = -1) =>
      UNI.uni(i, maneOf(s, i), hat < 0 ? -1 : hat % UNI.ACC.length, false, extra),
    hat: i => [accessory(i).v, accessoryPic(accessory(i))],
    loose: i => {
      const [x, y] = centerOf(accessory(i));
      return `<g transform="translate(${-x} ${-y})">${accessoryPic(accessory(i))}</g>`;
    },
    spot: (s, i) => centerOf(accessory(i)),
    color: i => UNI.COL[i],
    crumbs: ['#fff', '#ffd04a'],
    bit: c =>
      c === '#ffd04a'
        ? UNI.sta(0, 0, 0.7, c)
        : `<path d="M0-8C8-6 8 6 0 9-8 6-8-6 0-8Z" fill="${c}"/>`,
    baby(i, h, hat) {
      const [c, m] = h === undefined ? UNI.BAB[i] : [h, UNI.HERO[h][3]];
      return `<g transform="scale(.4)">${UNI.uni(c, m, hat, true)}</g>`;
    },
    babyName: (i, h) => t().name[h ?? UNI.BAB[i][0]],
    egg: i =>
      `<ellipse cy="4" rx="46" ry="8" fill="#2b1c40" opacity=".2"/><g class="egg">${i === ROUND_LENGTH - 1 ? `<g transform="scale(1.2)">${UNI.bud('#ffbe1f')}</g>` : UNI.bud(UNI.COL[i])}</g>`,
    open: i => UNI.bloom(i === ROUND_LENGTH - 1 ? '#ffbe1f' : UNI.COL[i]),
    mark: (on, c) =>
      `<svg viewBox="-20 -20 40 40"><g opacity="${on ? 1 : 0.75}">${on ? [0, 72, 144, 216, 288].map(a => `<circle transform="rotate(${a})" cy="-10" r="8.500" fill="${c}" stroke="#fff" stroke-width="2"/>`).join('') + '<circle r="6.500" fill="#fff3b0"/>' : '<circle r="10" fill="#fff"/>'}</g></svg>`,
    dyes: s =>
      UNI.MANE.map((c, i) => {
        const moving = isFlow(c[0]);
        if (!isColourOpen(s, c[0], i - UNI.STILL_MANES)) return null;
        return [
          t().mane(i + 1),
          maneOf(s) === i,
          moving
            ? flowSwatch(c[0])
            : `linear-gradient(135deg,${c[0]} 36%,${c[1]} 36% 66%,${c[2]} 66%)`,
          moving,
        ];
      }),
    dye: (s, i) => (s.mane[s.dino] = i),
    differ: (s, o) => (s.dino === o.dino ? { ...s, dino: (s.dino + 3) % HERO.length } : s),
  },
};

const themeButtons = () =>
  Object.keys(THEMES)
    .map(
      k =>
        `<button data-th="${k}" aria-pressed="${save.asked && save.theme === k}"><svg viewBox="-135 -250 260 255" aria-hidden="true">${THEMES[k].hero(save, -1)}</svg>${t().themes[k]}</button>`,
    )
    .join('');

function setTheme(k) {
  if (k !== save.theme) {
    save.theme = k;
    saveProfile();
    setPlace(save.world);
    setHero();
  }
  jump = 1;
  roar();
}
