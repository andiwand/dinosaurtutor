/*
 * What changes inside the Android and iOS apps, which show this same page. In a browser NATIVE is
 * null and nothing here runs. Comes first, because it brings back the saved progress.
 *
 * The apps offer: saved() the copy of the progress, store(json) writes it, saveFile(name, text),
 * openWorksheets(), topColor(css) and theme(name). Android also reads aloud, which its web view cannot do.
 */
const NATIVE = (() => {
  const android = window.FunkeleiAndroid,
    ios = window.webkit?.messageHandlers?.funkelei;
  if (!android && !ios) return null;

  const call = (name, ...args) =>
    android ? android[name](...args) : ios.postMessage({ name, args });

  /* ---------- the copy of the progress ----------
     The app keeps one outside the web view. Local storage belongs to an address and the system may
     clear it; so the newer of both counts, also after a change between files and the loader. Every
     change raises the number in dinoCount: if the app could not write, its copy stays behind. */
  const ours = key => key.startsWith('dino');
  const keys = () => Object.keys(localStorage).filter(ours);
  try {
    const saved = JSON.parse((android ? android.saved() : window.funkeleiSaved) || 'null');
    const count = state => Number(state?.dinoCount) || 0;
    if (saved && count(saved) >= count(localStorage)) {
      for (const key of keys()) if (!(key in saved)) localStorage.removeItem(key);
      for (const key in saved) localStorage.setItem(key, saved[key]);
    }
  } catch (e) {}

  const setItem = Storage.prototype.setItem;
  let waiting = false;
  const copySoon = () => {
    if (waiting) return;
    waiting = true;
    queueMicrotask(() => {
      waiting = false;
      setItem.call(localStorage, 'dinoCount', (Number(localStorage.dinoCount) || 0) + 1);
      call(
        'store',
        JSON.stringify(Object.fromEntries(keys().map(k => [k, localStorage.getItem(k)]))),
      );
    });
  };
  for (const name of ['setItem', 'removeItem']) {
    const original = Storage.prototype[name];
    Storage.prototype[name] = function (...args) {
      original.apply(this, args);
      if (ours(String(args[0]))) copySoon();
    };
  }

  /* ---------- reading aloud on Android, in the shape of the browser's own speech ---------- */
  if (android && !window.speechSynthesis) {
    let current = null,
      count = 0;
    const end = name => {
      const u = current;
      current = null;
      speech.speaking = false;
      u?.[name]?.({ error: 'synthesis-failed' });
    };
    const speech = {
      speaking: false,
      pending: false,
      paused: false,
      getVoices: () => JSON.parse(android.voices()),
      resume() {},
      cancel() {
        current = null;
        speech.speaking = false;
        android.stopSpeaking();
      },
      speak(u) {
        current = u;
        speech.speaking = true;
        android.speak(String(++count), u.text, u.lang, u.voice?.voiceURI || '', u.rate);
      },
    };
    window.speechSynthesis = speech;
    window.SpeechSynthesisUtterance = function (text) {
      this.text = text;
    };
    /* the app tells how it goes; what belongs to an older text no longer matters */
    window.funkeleiSpeech = (event, id) => {
      if (!current || id !== String(count)) return;
      if (event === 'start') current.onstart?.();
      else end(event === 'end' ? 'onend' : 'onerror');
    };
  }

  /* Android tells how much the notch, the bars and the keyboard cover, in CSS pixels; iOS has env() */
  window.funkeleiInsets = (...sizes) =>
    ['top', 'right', 'bottom', 'left'].forEach((side, i) =>
      document.documentElement.style.setProperty(`--safe-${side}`, `${sizes[i]}px`),
    );
  if (android) android.askForInsets();

  /* the back button of Android: one step back in the game, or false to leave the app */
  window.funkeleiBack = () => {
    const back = [
      'home',
      'parOk',
      'dressOk',
      'sheetOk',
      'toAge',
      'toName',
      'cancelKid',
      'backToGame',
    ]
      .map(id => document.getElementById(id))
      .find(button => button?.offsetParent);
    back?.click();
    return !!back;
  };

  return {
    saveFile: (name, text) => call('saveFile', name, text),
    openWorksheets: () => call('openWorksheets'),
    /* what is behind the clock, so that the system can write on it in black or white */
    topColor: css => call('topColor', css),
    /* the app gets the icon of the theme, on Android also its name; the same theme again does nothing */
    theme: name => call('theme', name),
  };
})();
