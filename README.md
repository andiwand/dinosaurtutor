<img src="site/icons/icon.svg" alt="Dino tutor icon" width="128">

# Dino tutor

A dinosaur game for children. Every solved task hatches an egg.

- **First games** and **preschool** (English and German, read aloud): colours,
  shapes, sizes, shadows, counting, patterns and a first plus
- **Math** (English and German): plus, minus, times, divide, missing numbers and
  short word problems
- **Reading** (German): words, syllables, sentences and short stories

The age of a kid, set at the first start or on the parents' page, decides which
games appear; the next age opens once the main ones are solved. Each kid picks a
dinosaur, its colour and a hat. The parents' page holds a profile per kid with
progress and statistics, and the printable worksheets. With two or more profiles
the game opens by asking who is playing. All of it stays in the browser's local
storage.

Play it at <https://andiwand.github.io/dinosaurtutor/>. It is a PWA: add it to the
home screen and it also works offline.

## Development

The game is plain HTML, CSS and JavaScript with no build step:

- `site/index.html`: the game and all math tasks
- `site/reading.js`: words, sentences and stories for the reading topic
- `site/little.js`: the picture games for children who cannot read yet
- `site/dinos.js`: the dinosaur, hat and egg drawings

```sh
python3 -m http.server 8000 --directory site
```

Then open <http://localhost:8000>. The service worker (`site/sw.js`) answers from
its cache first, so a change shows up on the second reload. The deploy gives that
cache a version, so all files of a release change together.

The PNG icons are rendered from `site/icons/icon.svg`:

```sh
cd site/icons
rsvg-convert -w 192 icon.svg -o icon-192.png
rsvg-convert -w 512 icon.svg -o icon-512.png
rsvg-convert -w 180 icon.svg -o apple-touch-icon.png
```

Every push to `main` deploys `site/` to GitHub Pages.
