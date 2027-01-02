<img src="web/icons/icon.svg" alt="Dinosaur logo: a spotted egg" width="128"> <img src="web/icons/unicorn.svg" alt="Unicorn logo: a unicorn with a rainbow mane" width="128">

# Funkelei

**Funkelei** in German, **Sparklegg** in English (**Funkelhorn** and **Sparklehorn** for
kids who play with unicorns): a learning game for children with
dinosaurs or unicorns, for the browser, Android and iOS. Every solved task hatches
an egg or opens a bud.

- **First games** and **preschool** (English and German, read aloud): colours,
  shapes, sizes, shadows, places, counting, patterns and a first plus and minus
- **Math** (English and German): plus, minus, times, divide, missing numbers,
  comparing and short word problems
- **Reading** (English and German, each with its own exercises): words, syllables,
  sentences, short stories, rhymes and opposites
- **Grammar**, with hints, a reason after every answer and a cheat sheet: the four
  cases in German; questions, word types and word forms in English

One button switches the language of the whole game, and with it which reading and
grammar is practised. Each language keeps its own progress.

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
the browser's local storage, or in the app. The parents' page can save one kid or all of them
to a file and load it again, as a new kid, in place of one, or merged with one.

Play it at <https://andiwand.github.io/funkelei/>. It is a PWA: add it to the
home screen and it also works offline.

The stores link to this address, also for the privacy policy, so renaming the repository breaks
those links: GitHub does not forward its pages. The repository was called `dinosaurtutor` before.
The saved progress in a browser belongs to `andiwand.github.io` and survived that.

## Layout

- `web/`: the game, which is also the website
- `android/` and `ios/`: the apps, a web view each with the files of `web/` in it
- `screenshots/` and `scripts/`: the pictures for the stores, see
  [screenshots/README.md](screenshots/README.md)

## The game

Plain HTML, CSS and JavaScript with no build step:

- `web/index.html` and `web/style.css`: the page and its styles
- `web/js/`: plain scripts that share their names, loaded in the order they need
  each other
  - basics: `state.js` (profiles and saving), `texts.js` (English and German),
    `ages.js` (topics and levels per age), `backup.js` (checking and merging files)
  - what a kid plays with: `themes.js`, with the drawings in `dinos.js`,
    `unicorn.js` and `scenery.js`
  - tasks: `sums.js`, `picture-games.js`, `reading.js` with `reading-de.js` and
    `reading-en.js`, `grammar-de.js`, `grammar-en.js`, and `tasks.js`, which shows
    all but the sums
  - the game: `scene.js` (animation), `sound.js`, `round.js`, `screens.js`,
    `parents.js`, `store.js` and `input.js`, which starts it
  - the apps: `native.js`, which does nothing in a browser
- `web/fonts/`: the fonts, with their licences

What exists per language has `-de` and `-en` in its name.

A new file also has to go into the list in `web/sw.js`. The code is formatted with
[Prettier](https://prettier.io): `npx prettier --write web`.

```sh
python3 -m http.server 8000 --directory web
```

Then open <http://localhost:8000>. The service worker (`web/sw.js`) answers from
its cache first, so a change shows up on the second reload. The deploy gives that
cache a version, so all files of a release change together.

Each theme has its own logo, and a manifest per language. The PNG icons are rendered from
`web/icons/icon.svg` and `web/icons/unicorn.svg`:

```sh
cd web/icons
rsvg-convert -w 192 icon.svg -o icon-192.png
rsvg-convert -w 512 icon.svg -o icon-512.png
rsvg-convert -w 180 icon.svg -o apple-touch-icon.png
rsvg-convert -w 192 unicorn.svg -o unicorn-192.png
rsvg-convert -w 512 unicorn.svg -o unicorn-512.png
rsvg-convert -w 180 unicorn.svg -o unicorn-touch-icon.png
```

The apps follow the theme of the kid who played last. Android changes icon and name when the
game goes out of sight (`showTheme` in `MainActivity.kt`; its icons are vectors drawn after the
same SVGs). iOS changes only the icon and tells the user each time (`showIcon` in
`GameController.swift`). An installed web app may keep the name and icon it was installed with. The
stores and the system settings always say Funkelei or Sparklegg.

Every push to `main` that changes `web/` deploys it to GitHub Pages.

The stores link to the privacy pages `web/privacy-de.html` and `web/privacy-en.html`; the
parents' page does too. Change them together with what the game stores or sends.

Once an app is published, put its link into `STORES` in `web/js/store.js`: the web page
then offers it on phones of that kind. Without a link nothing shows.

## The apps

Both are called `at.stefl.funkelei`, need no permission and no network, and add what a
web view lacks: speech on Android, saving a backup, opening the worksheets, and a copy
of the progress outside the web view, which the system may clear. The bridge is in
`web/js/native.js` and in `Bridge.kt` or `GameController.swift`.

The page covers the whole screen, also behind the notch. It keeps its buttons clear
with `--safe-top`, `--safe-right`, `--safe-bottom` and `--safe-left` in `web/style.css`.

```sh
cd android && ./gradlew assembleDebug          # needs JDK 21 and the Android SDK
cd ios && xcodegen generate && open Funkelei.xcodeproj
```

The apps open the bundled files directly. They can also serve them through a loader
inside the app, under an address of its own, if a system ever gets stricter about files:
`-Pfunkelei.open=loader` for Gradle, `FUNKELEI_OPEN=loader` for xcodebuild. The progress
survives a change between the two.

Before a push: `./gradlew spotlessApply lintDebug` in `android/`.

## Releasing the apps

Each app has its own version and tag, `android-vX.Y.Z` and `ios-vX.Y.Z`. The version comes from
the tag; on Android the version code is major·10000 + minor·100 + patch.

1. Write what is new, in German and English: for Android in
   `android/fastlane/metadata/android/<locale>/changelogs/<version code>.txt`, for iOS in
   `ios/fastlane/metadata/<locale>/release_notes.txt`.
2. Publish a GitHub release with the tag, for example
   `gh release create android-v0.1.0 --title "Android 0.1.0" --notes "..."`. The workflow
   `android-release` uploads to the internal test of Google Play, `ios-release` to TestFlight.
   Both then fill the store listing from `fastlane/metadata` and fresh screenshots.
3. Promote the build in the Play Console, or submit it for review in App Store Connect, by hand.

Both workflows name their secrets at the top. Without the secrets they upload nothing. Once the app is public on
Google Play, set the repository variable `PLAY_RELEASE_STATUS` to `completed`, and put the links of
the stores into `STORES` in `web/js/store.js`.
