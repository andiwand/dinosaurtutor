# Dino egg math

A dinosaur math game for children around age 7, in English and German. Every
solved sum hatches an egg.

Play it at <https://andiwand.github.io/dinosaurmath/>. It is a PWA: add it to the
home screen and it also works offline.

## Development

The game is plain HTML, CSS and JavaScript in `site/index.html`, with no build step.

```sh
python3 -m http.server 8000 --directory site
```

Then open <http://localhost:8000>. The service worker (`site/sw.js`) answers from
its cache first, so a change shows up on the second reload.

The PNG icons are rendered from `site/icons/icon.svg`:

```sh
cd site/icons
rsvg-convert -w 192 icon.svg -o icon-192.png
rsvg-convert -w 512 icon.svg -o icon-512.png
rsvg-convert -w 180 icon.svg -o apple-touch-icon.png
```

Every push to `main` deploys `site/` to GitHub Pages.
