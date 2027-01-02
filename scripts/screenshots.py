#!/usr/bin/env python3
"""Takes the store screenshots of both apps (screenshots/README.md).

The apps show the web page of web/, so a browser takes the pictures: the same scenes in the size of
every store device. storeframe then draws the background and the headline, without a phone around
the picture.

Usage: screenshots.py [--locale de-DE] [--device iphone]

Writes screenshots/raw/<locale>/<device>-<screen>.png and the finished pictures in the folders
that fastlane uploads, with the icon and the feature graphic of Google Play: screenshots/store/android/<locale>/images/... (supply) and
screenshots/store/ios/<locale>/... (deliver).
"""

import argparse
import shutil
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright
from storeframe import words
from storeframe.design import Design
from storeframe.video import overlay

ROOT = Path(__file__).resolve().parents[1]
PAGE = (ROOT / "web" / "index.html").as_uri()
ICON = ROOT / "ios/Funkelei/Assets.xcassets/AppIcon.appiconset/icon.png"
RAW = ROOT / "screenshots" / "raw"
STORE = ROOT / "screenshots" / "store"

LOCALES = {"de-DE": "de", "en-US": "en"}

# device -> store, size of the picture, width of the page in CSS pixels, where supply wants it.
# Google Play refuses a side that is more than two times the other one.
DEVICES = {
    "phone": ("android", (1440, 2560), 412, ["phoneScreenshots"]),
    "tablet": ("android", (1600, 2560), 800, ["sevenInchScreenshots", "tenInchScreenshots"]),
    "iphone": ("ios", (1320, 2868), 440, []),
    "ipad": ("ios", (2064, 2752), 820, []),
}

# The same tasks in every run.
SAME_CHANCE = """
  let seed = 7;
  Math.random = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
"""

# A kid that has played for a while.
PLAYED = """
  currentKid().name = '';
  Object.assign(save, {
    lang: LANG, asked: true, snd: true, music: true, age: 4, dinos: 9, hats: 14, extras: 5,
    worlds: 5, open: true, total: 212, hat: 3,
    done: { '0-0': 3, '0-1': 3, '0-2': 2, '1-0': 3, '2-0': 3, 'r-0': 3, 'r-1': 2, 'e-0': 3,
            'e-1': 2, 'c1-0': 3, 'g1-0': 3 },
  });
  setPlace(0); setHero();
"""

# Shows a few solved eggs, so the round is under way.
SOLVED = "() => game.mode === 'ask' && game.solved === %d"
SOLVE = """() => {
  const q = game.task;
  if (!isChoiceTask()) { game.typed = String(q.r); return checkSum(); }
  const buttons = [...document.querySelectorAll('#opts button')];
  if (q.typ === 'fall') {
    buttons.find(b => grammarOf(game.exercise).right(q, b.dataset)).click();
    return document.getElementById('weiter').click();
  }
  if (q.typ === 'teile')
    for (const part of q.teile)
      buttons.find(b => !b.disabled && q.opts[b.dataset.i] === part).click();
  else buttons[q.right].click();
}"""


def round_of(exercise, level, place, solved=3, then="", **changes):
    """A scene in the middle of a round. exercise can differ by language."""
    return {
        "start": f"Object.assign(save, {changes!r}); setPlace({place}); setHero();"
        f"startRound(({exercise!r})[LANG] ?? {exercise!r}, {level});".replace("True", "true"),
        "solved": solved,
        "then": then,
    }


SCENES = {
    "01-menu": {"start": "showMenu();"},
    "02-math": round_of(0, 4, place=3, dino=1, hat=2, then="game.typed = ''; drawSum();"),
    "03-reading": round_of({"de": "r", "en": "e"}, 2, place=1, dino=3, hat=0),
    "04-first-games": round_of("b", 5, place=0, theme="uni", dino=0, hat=5),
    "05-grammar": round_of(
        {"de": "c1", "en": "g1"}, 1, place=4, dino=2, hat=7, then="showCaseHint(false);"
    ),
    "06-dress": {
        "start": "Object.assign(save, { dino: 0, hat: 7, extra: 3 }); setPlace(2); setHero();"
        "game.dressPart = 2; showScreen('dress');"
    },
}


def capture(browser, locale, width, height, scale, screen, path):
    lang = LOCALES[locale]
    scene = SCENES[screen]
    context = browser.new_context(
        viewport={"width": width, "height": height},
        device_scale_factor=scale,
        locale=locale,
        reduced_motion="reduce",
    )
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.add_init_script(SAME_CHANCE)
    page.goto(PAGE)
    # In the app there is no button for the full screen.
    page.add_style_tag(content="#full { display: none }")
    page.evaluate("document.fonts.ready")
    page.evaluate(f"() => {{ const LANG = {lang!r}; {PLAYED} {scene['start']} }}")
    for number in range(scene.get("solved", -1) + 1):
        page.wait_for_function(SOLVED % number, timeout=20_000)
        if number < scene["solved"]:
            page.evaluate(SOLVE)
    page.evaluate(f"() => {{ say(''); {scene.get('then', '')} document.activeElement?.blur(); }}")
    page.wait_for_timeout(300)
    path.parent.mkdir(parents=True, exist_ok=True)
    page.screenshot(path=path)
    context.close()
    if errors:
        raise SystemExit(f"{path.name}: {errors}")


def draw_banner(browser, locale, path):
    """The feature graphic of Google Play: a wide scene with the name of the game."""
    page = browser.new_page(
        viewport={"width": 1024, "height": 500}, locale=locale, reduced_motion="reduce"
    )
    page.goto(PAGE)
    page.add_style_tag(
        content="#top, #world, #panel, #peek { display: none !important }"
        "#title { top: 48px !important; font-size: 104px !important }"
    )
    page.evaluate("document.fonts.ready")
    page.evaluate(
        f"() => {{ const LANG = {LOCALES[locale]!r}; {PLAYED} showMenu();"
        " document.getElementById('title').textContent = t().app; }"
    )
    page.wait_for_timeout(500)
    path.parent.mkdir(parents=True, exist_ok=True)
    page.screenshot(path=path)
    page.close()


def targets(device, locale, number, screen):
    store, _, _, folders = DEVICES[device]
    if store == "ios":
        return [STORE / store / locale / f"{device}-{number}_{screen}.png"]
    images = STORE / store / locale / "images"
    return [images / folder / f"{number}_{screen}.png" for folder in folders]


def main():
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--locale", choices=LOCALES, action="append")
    parser.add_argument("--device", choices=DEVICES, action="append")
    args = parser.parse_args()

    design = Design.load(ROOT / "screenshots" / "design.json")
    if {screen.name for screen in design.screens} != set(SCENES):
        raise SystemExit("design.json and SCENES do not have the same screens")
    if found := words.check(design):
        raise SystemExit(f"words that the stores turn down: {found}")

    for folder in (RAW, STORE):
        shutil.rmtree(folder, ignore_errors=True)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        for locale in args.locale or LOCALES:
            images = STORE / "android" / locale / "images"
            draw_banner(browser, locale, images / "featureGraphic.png")
            # Google Play rounds the corners itself, so it gets the square icon of iOS.
            Image.open(ICON).convert("RGB").resize((512, 512), Image.Resampling.LANCZOS).save(
                images / "icon.png"
            )
            for device in args.device or DEVICES:
                _, size, width, _ = DEVICES[device]
                # The headline grows with the width, so a wide picture starts lower.
                layout = design.layouts["video"]
                layout["screen_top"] = layout["headline_top"] + 0.24 * size[0] / size[1]
                for number, screen in enumerate(design.screens, 1):
                    draw = lambda recording: overlay(
                        design, screen, size=size, kind=device, device=None, locale=locale,
                        recording_size=recording,
                    )
                    # The page takes the shape of the free area, so nothing is cut or stretched.
                    wide = layout["screen_width"] * size[0]
                    high = (1 - layout["foot"] - layout["screen_top"]) * size[1]
                    height = round(width * high / wide)
                    raw = RAW / locale / f"{device}-{screen.name}.png"
                    capture(browser, locale, width, height, wide / width, screen.name, raw)

                    picture = Image.open(raw).convert("RGBA")
                    frame = draw(picture.size)
                    x, y, w, h = frame.screen
                    canvas = Image.new("RGBA", size)
                    canvas.paste(picture.resize((w, h), Image.Resampling.LANCZOS), (x, y))
                    canvas.alpha_composite(frame.image)
                    for path in targets(device, locale, number, screen.name):
                        path.parent.mkdir(parents=True, exist_ok=True)
                        canvas.convert("RGB").save(path)
                print(f"{locale} {device}: {len(design.screens)} pictures")
        browser.close()


if __name__ == "__main__":
    main()
