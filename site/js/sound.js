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
    !on ? 0 : speech?.speaking ? 0.08 : game.view === 'play' ? 0.45 : 0.8,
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
const stopSpeech = () => speech?.cancel();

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
    .filter(v => v.lang.slice(0, 2) === lang && (v.localService || navigator.onLine))
    .sort((a, b) => rateVoice(b, to) - rateVoice(a, to))[0] || null;

/* browsers load the list late; asking early has it ready for the first task */
speech?.getVoices();

function readAloud(s, lang = save.lang) {
  stopSpeech();
  const u = new SpeechSynthesisUtterance(s),
    to = lang === 'de' ? 'de-DE' : 'en-GB';
  u.voice = bestVoice(lang, to);
  u.lang = u.voice ? u.voice.lang : to;
  u.rate = 0.9;
  speech.speak(u);
}

/* what the game says by itself; the speaker buttons always read */
const speakIfOn = s => {
  if (speech && save.snd && save.voice) readAloud(s);
};
