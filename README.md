<img src="site/icons/icon.svg" alt="Dinosaur logo: a spotted egg" width="128"> <img src="site/icons/unicorn.svg" alt="Unicorn logo: a unicorn with a rainbow mane" width="128">

# Dino tutor

A learning game for children with dinosaurs or unicorns. Every solved task hatches
an egg or opens a bud.

- **First games** and **preschool** (English and German, read aloud): colours,
  shapes, sizes, shadows, places, counting, patterns and a first plus and minus
- **Math** (English and German): plus, minus, times, divide, missing numbers,
  comparing and short word problems
- **Reading** (German): words, syllables, sentences, short stories, rhymes, opposites
  and articles
- **Grammar** (German): the four cases, with hints, a reason after every answer and
  a cheat sheet

Stars on a level show how well it went, a medal with a number how often it was
played to the end: bronze, silver from 3 times, gold from 5 and diamond from 10.

The first start asks for the name, the age and the theme of a kid. The age
decides which games appear; the next age opens once the main ones are solved.
Each kid picks a theme, dinosaurs or unicorns, then an animal, its colour and
what it wears. Finished rounds bring new animals, hats and colours that move; silver,
gold and diamond medals bring a second thing to wear. The tasks are the same in both themes; the logo in the browser
tab and of a newly installed app follows the theme. The parents' page holds a
profile per kid with progress and statistics, and the printable worksheets. With
two or more profiles the game opens by asking who is playing. All of it stays in
the browser's local storage. The parents' page can save one kid or all of them
to a file and load it again, as a new kid, in place of one, or merged with one.

Play it at <https://andiwand.github.io/dinosaurtutor/>. It is a PWA: add it to the
home screen and it also works offline.

## Development

The game is plain HTML, CSS and JavaScript with no build step:

- `site/index.html` and `site/style.css`: the page and its styles
- `site/js/`: plain scripts that share their names, loaded in the order they need
  each other
  - basics: `state.js` (profiles and saving), `texts.js` (English and German),
    `ages.js` (topics and levels per age), `backup.js` (checking and merging files)
  - what a kid plays with: `themes.js`, with the drawings in `dinos.js`,
    `unicorn.js` and `scenery.js`
  - tasks: `sums.js`, `reading.js`, `grammar.js`, `picture-games.js`, and `tasks.js`,
    which shows the last three
  - the game: `scene.js` (animation), `sound.js`, `round.js`, `screens.js`,
    `parents.js` and `input.js`, which starts it

A new file also has to go into the list in `site/sw.js`. The code is formatted with
[Prettier](https://prettier.io): `npx prettier --write site`.

```sh
python3 -m http.server 8000 --directory site
```

Then open <http://localhost:8000>. The service worker (`site/sw.js`) answers from
its cache first, so a change shows up on the second reload. The deploy gives that
cache a version, so all files of a release change together.

Each theme has its own logo and manifest. The PNG icons are rendered from
`site/icons/icon.svg` and `site/icons/unicorn.svg`:

```sh
cd site/icons
rsvg-convert -w 192 icon.svg -o icon-192.png
rsvg-convert -w 512 icon.svg -o icon-512.png
rsvg-convert -w 180 icon.svg -o apple-touch-icon.png
rsvg-convert -w 192 unicorn.svg -o unicorn-192.png
rsvg-convert -w 512 unicorn.svg -o unicorn-512.png
rsvg-convert -w 180 unicorn.svg -o unicorn-touch-icon.png
```

Every push to `main` deploys `site/` to GitHub Pages.
