# Store screenshots

Both stores get the same pictures: a headline on a colour, and the game below it without a phone
around it. The apps show the web page of `web/`, so one browser takes all of them, with no emulator
and no simulator. [storeframe](https://github.com/andiwand/storeframe) draws the rest.

```sh
python3 -m venv .venv
.venv/bin/pip install -r scripts/requirements.txt
.venv/bin/playwright install --only-shell chromium
.venv/bin/python scripts/screenshots.py                                  # all
.venv/bin/python scripts/screenshots.py --locale de-DE --device iphone   # some
```

- `design.json`: headlines and colours, in the order of the stores
- `scripts/screenshots.py`: the scenes, under the same names, and the sizes
- `store/android/<locale>/images/` and `store/ios/<locale>/`: the finished pictures, laid out for
  fastlane's `supply` and `deliver` (not in git)
- `raw/`: the same without headline (not in git)

Each run starts from an empty set and gets the same tasks. The workflow `screenshots` takes them on
GitHub and keeps them as `framed-android` and `framed-ios`.

| Device  | Size      |
| ------- | --------- |
| phone   | 1440×2560 |
| tablet  | 1600×2560 |
| iPhone  | 1320×2868 |
| iPad    | 2064×2752 |

The headline font is Baloo 2, like in the game (SIL Open Font License, `OFL.txt`).
