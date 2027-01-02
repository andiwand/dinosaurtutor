/* Tones, music and reading aloud. */

let audioContext;

const tone = (f, at = 0, d = 0.14, type = 'triangle', v = 0.16, f2) => {
  if (!save.snd) return;
  try {
    startAudio();
    const o = audioContext.createOscillator(),
      q = audioContext.createGain(),
      s = audioContext.currentTime + at;
    o.type = type;
    o.frequency.setValueAtTime(f, s);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, s + d);
    q.gain.setValueAtTime(v, s);
    q.gain.exponentialRampToValueAtTime(0.001, s + d);
    o.connect(q).connect(audioContext.destination);
    o.start(s);
    o.stop(s + d);
  } catch (e) {}
};

/* A small tune per place, made on the fly: bass, plucked chords and a pentatonic melody, 8 bars of 8 notes. */
const MAJOR = {
  ch: [
    [0, 4, 7],
    [-3, 0, 4],
    [-7, -3, 0],
    [-5, -1, 2],
  ],
  sc: [0, 2, 4, 7, 9, 12, 14, 16],
};

const MINOR = {
  ch: [
    [0, 3, 7],
    [-4, 0, 3],
    [-9, -5, -2],
    [-2, 2, 5],
  ],
  sc: [0, 3, 5, 7, 10, 12, 15, 17],
};

const DINO_TUNES = [
  {
    bpm: 104,
    root: 60,
    k: MAJOR,
    wave: 'triangle',
    mel: '2.3.4.3.5...4...4.3.2.0.1.......2.3.4.3.5.6.5...4.3.1.2.0.......',
  },
  {
    bpm: 92,
    root: 65,
    k: MAJOR,
    wave: 'sine',
    mel: '4..3..2.3...2...0..2..3.1.......4..3..5.4...3...2..1..2.0.......',
  },
  {
    bpm: 84,
    root: 67,
    k: MAJOR,
    wave: 'sine',
    mel: '5...4...5.6.5...3...2...3.......5...6...7.6.5...4...3...2.......',
  },
  {
    bpm: 98,
    root: 62,
    k: MINOR,
    wave: 'triangle',
    mel: '0.2.3...4.3.2...3.2.1...0.......0.2.3...5.4.3...2.3.1...0.......',
  },
  {
    bpm: 76,
    root: 57,
    k: MINOR,
    wave: 'sine',
    mel: '3...5...4...3...2...3...........5...7...6...5...4...3...........',
  },
];

let musicVolume;
let musicTime = 0;
let musicStep = 0;
let currentTune = null;
const isMusicOn = () => save.snd && save.music && !document.hidden;

function pluck(m, at, d, v, type) {
  const o = audioContext.createOscillator(),
    q = audioContext.createGain();
  o.type = type;
  o.frequency.value = 440 * 2 ** ((m - 69) / 12);
  q.gain.setValueAtTime(0.0001, at);
  q.gain.linearRampToValueAtTime(v, at + 0.015);
  q.gain.exponentialRampToValueAtTime(0.0008, at + d);
  o.connect(q).connect(musicVolume);
  o.start(at);
  o.stop(at + d + 0.02);
}

function playMusic() {
  if (!audioContext) return;
  if (!musicVolume) {
    musicVolume = audioContext.createGain();
    musicVolume.gain.value = 0;
    musicVolume.connect(audioContext.destination);
  }
  const on = isMusicOn();
  /* softer during a task, almost silent while a story is read aloud */
  musicVolume.gain.setTargetAtTime(
    !on ? 0 : isTalking() ? 0.08 : game.view === 'play' ? 0.45 : 0.8,
    audioContext.currentTime,
    on ? 0.3 : 0.05,
  );
  if (!on || audioContext.state !== 'running') {
    musicTime = 0;
    return;
  }
  if (musicTime < audioContext.currentTime) musicTime = audioContext.currentTime + 0.08;
  const u = currentTheme().tunes[save.world];
  if (currentTune !== u) {
    currentTune = u;
    musicStep = 0;
  }
  const e = 30 / u.bpm;
  while (musicTime < audioContext.currentTime + 0.35) {
    const i = musicStep++ % 64,
      b = i % 8,
      c = u.k.ch[(i >> 3) % 4],
      r = u.root,
      x = u.mel[i];
    if (b === 0 || b === 4) pluck(r + c[b ? 2 : 0] - 24, musicTime, e * 3.5, 0.13, 'triangle');
    if (b % 2) pluck(r + c[(b >> 1) % 3], musicTime, e * 1.6, 0.035, 'sine');
    if (x !== '.') pluck(r + 12 + u.k.sc[+x], musicTime, e * 3, 0.06, u.wave);
    musicTime += e;
  }
}

/* browsers allow sound only after the first touch or key */
const startAudio = () => {
  audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
  if (audioContext.state !== 'running') audioContext.resume().catch(() => {});
};

/* after a call, a screen lock or a switch of apps the sound can stay stuck, on iPhones above all:
   if its clock has not moved since the touch before, start over with a new one */
let stuckAudio = null;

function wakeAudio() {
  if (!save.snd) return;
  try {
    if (
      audioContext &&
      (audioContext.state === 'closed' ||
        (stuckAudio &&
          stuckAudio.ac === audioContext &&
          stuckAudio.at === audioContext.currentTime))
    ) {
      if (audioContext.state !== 'closed') audioContext.close().catch(() => {});
      audioContext = musicVolume = null;
      musicTime = 0;
    }
    startAudio();
    const a = audioContext,
      at = a.currentTime;
    stuckAudio = null;
    setTimeout(() => {
      if (a === audioContext && a.currentTime === at) stuckAudio = { ac: a, at };
    }, 600);
  } catch (e) {}
}

for (const n of ['pointerup', 'keydown']) addEventListener(n, wakeAudio);

const playRight = () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.2));
const playWrong = () => tone(260, 0, 0.25, 'sine', 0.14, 190);

const neigh = () =>
  [880, 1050, 930, 1100, 860, 700].forEach((f, i) => tone(f, i * 0.07, 0.1, 'sine', 0.09, f * 0.9));

const growl = () => {
  tone(150, 0, 0.45, 'sawtooth', 0.09, 60);
  tone(95, 0.05, 0.4, 'square', 0.04, 50);
};

const roar = () => currentTheme().call();

/* reading aloud: prefer a voice that is on the device, so it works offline */
const speech = window.speechSynthesis;

/* Browsers drop speech silently: when it starts right after a cancel, when a voice from the net
   does not answer, or when the engine is stuck. So a text waits a moment after a cancel, and one
   that does not start is tried again with another voice. */
const SPEECH_PAUSE = 150,
  SPEECH_PATIENCE = 2500,
  SPEECH_TRIES = 3;

let utterance = null; /* also keeps it from being cleaned up while it is read */
let speechStarted = false;
let speechRun = 0;
let speechTimer;
let quietUntil = 0;
let toldNoVoice = false;
const brokenVoices = new Set();

const isTalking = () => !!utterance && (!speechStarted || speech.speaking);

function setUtterance(u) {
  utterance = u;
  speechStarted = false;
  document.documentElement.classList.toggle('talking', !!u);
}

function stopSpeech() {
  speechRun++;
  clearTimeout(speechTimer);
  setUtterance(null);
  if (!speech || !(speech.speaking || speech.pending)) return;
  speech.cancel();
  quietUntil = performance.now() + SPEECH_PAUSE;
}

/* devices bring several voices of very different quality: take the natural ones first, never the joke voices of Apple;
   a voice from the net only while online */
const GOOD_VOICES = [/natural|neural|premium/i, /enhanced|erweitert|siri/i, /google/i];

const JOKE_VOICES =
  /^(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|kathy|ralph|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i;

const rateVoice = (v, to) => {
  const k = GOOD_VOICES.findIndex(r => r.test(v.name + ' ' + v.voiceURI));
  return (
    (k < 0 ? 0 : 30 - k * 10) -
    (JOKE_VOICES.test(v.name) ? 50 : 0) +
    (v.lang.replace('_', '-') === to ? 3 : 0) +
    (v.localService ? 2 : 0) +
    (v.default ? 1 : 0)
  );
};

const bestVoice = (lang, to) =>
  speech
    .getVoices()
    .filter(
      v =>
        v.lang.slice(0, 2) === lang &&
        (v.localService || navigator.onLine) &&
        !brokenVoices.has(v.voiceURI),
    )
    .sort((a, b) => rateVoice(b, to) - rateVoice(a, to))[0] || null;

/* browsers load the list late; asking early has it ready for the first task */
speech?.getVoices();

/* asked: by a tap on a speaker button, not by the game itself */
function readAloud(text, lang = save.lang, asked = true) {
  if (!speech) return;
  stopSpeech();
  tryToRead({ text, lang, asked, run: speechRun }, 1);
}

function tryToRead(job, attempt) {
  if (job.run !== speechRun) return;
  const wait = quietUntil - performance.now();
  if (wait > 0) {
    speechTimer = setTimeout(() => tryToRead(job, attempt), wait);
    return;
  }
  const u = new SpeechSynthesisUtterance(job.text),
    to = job.lang === 'de' ? 'de-DE' : 'en-GB';
  /* the last try leaves the choice of the voice to the browser */
  u.voice = attempt < SPEECH_TRIES ? bestVoice(job.lang, to) : null;
  const lang = (u.voice?.lang || to).replace('_', '-');
  u.lang = /^[a-z]{2}(-|$)/i.test(lang) ? lang : to;
  u.rate = 0.9;

  const fail = () => {
    if (utterance !== u) return;
    clearTimeout(speechTimer);
    if (u.voice) brokenVoices.add(u.voice.voiceURI);
    setUtterance(null);
    speech.cancel();
    quietUntil = performance.now() + SPEECH_PAUSE;
    if (attempt < SPEECH_TRIES) return tryToRead(job, attempt + 1);
    if (job.asked || !toldNoVoice) say(t().noVoice, 4);
    toldNoVoice = true;
  };
  u.onstart = () => {
    if (utterance !== u) return;
    clearTimeout(speechTimer);
    speechStarted = true;
  };
  u.onend = () => {
    if (utterance !== u) return;
    clearTimeout(speechTimer);
    setUtterance(null);
  };
  u.onerror = event => {
    /* before the first touch no page may speak; that is not the fault of the voice */
    if (event.error !== 'not-allowed') fail();
    else u.onend();
  };
  setUtterance(u);
  if (speech.paused) speech.resume();
  speech.speak(u);
  speechTimer = setTimeout(fail, SPEECH_PATIENCE);
}

/* what the game says by itself; the speaker buttons always read */
const speakIfOn = s => {
  if (save.snd && save.voice) readAloud(s, save.lang, false);
};
