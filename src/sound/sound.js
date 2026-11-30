// Tiny UI sound engine. Every sound is synthesized live with the Web Audio
// API (no audio files), so they're original sounds that just share the
// console's snappy "tick / click / pop" feel.
//
//   play("press")            -> confirm click
//   play("unlockStep", 2)    -> some sounds take an extra number
//
// Volume and on/off come from the console settings (see SystemContext).

let ctx = null;
let master = null;
let settings = { enabled: true, volume: 0.7 };

export const setSoundSettings = (next) => {
  settings = { ...settings, ...next };
  if (master) master.gain.value = settings.volume * 0.9;
};

// Browsers only allow audio after the user has interacted with the page, so
// the audio system is created lazily on the first click or key press.
const getContext = () => {
  if (!ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
    master = ctx.createGain();
    master.gain.value = settings.volume * 0.9;
    master.connect(ctx.destination);
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
};

// One short tone. `from`/`to` let the pitch slide, which is what makes a
// sound feel like a "pop" or a "swoosh" instead of a beep.
const tone = ({ type = "sine", from, to = from, start = 0, length = 0.08, gain = 0.2, attack = 0.004 }) => {
  const c = ctx;
  const t = c.currentTime + start;
  const osc = c.createOscillator();
  const amp = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, t);
  osc.frequency.exponentialRampToValueAtTime(to, t + length);
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(gain, t + attack);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(amp).connect(master);
  osc.start(t);
  osc.stop(t + length + 0.02);
};

// A very short burst of filtered noise: the "tactile" part of a click.
const click = ({ start = 0, gain = 0.12, freq = 3500, length = 0.025 }) => {
  const c = ctx;
  const t = c.currentTime + start;
  const buffer = c.createBuffer(1, Math.ceil(c.sampleRate * length), c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3;
  const src = c.createBufferSource();
  const filter = c.createBiquadFilter();
  const amp = c.createGain();
  src.buffer = buffer;
  filter.type = "bandpass";
  filter.frequency.value = freq;
  filter.Q.value = 1.2;
  amp.gain.value = gain;
  src.connect(filter).connect(amp).connect(master);
  src.start(t);
};

const sounds = {
  // Cursor moves onto something.
  select: () => {
    tone({ type: "sine", from: 2100, to: 1900, length: 0.03, gain: 0.04 });
    click({ gain: 0.025, freq: 5000, length: 0.01 });
  },
  // A button is pressed / confirmed.
  press: () => {
    click({ gain: 0.16, freq: 3000 });
    tone({ type: "triangle", from: 1150, to: 620, length: 0.07, gain: 0.2 });
  },
  // Going back / closing with B.
  back: () => {
    click({ gain: 0.12, freq: 2200 });
    tone({ type: "triangle", from: 700, to: 380, length: 0.09, gain: 0.18 });
  },
  // A popup or panel opens / closes.
  open: () => {
    tone({ type: "sine", from: 420, to: 980, length: 0.14, gain: 0.1, attack: 0.02 });
  },
  close: () => {
    tone({ type: "sine", from: 900, to: 380, length: 0.13, gain: 0.08, attack: 0.015 });
  },
  toggleOn: () => {
    tone({ type: "triangle", from: 880, length: 0.05, gain: 0.16 });
    tone({ type: "triangle", from: 1320, start: 0.055, length: 0.07, gain: 0.16 });
  },
  toggleOff: () => {
    tone({ type: "triangle", from: 1320, length: 0.05, gain: 0.14 });
    tone({ type: "triangle", from: 880, start: 0.055, length: 0.07, gain: 0.14 });
  },
  // Slider moved a notch; pitch follows the value (0-1).
  tick: (amount = 0.5) => {
    tone({ type: "sine", from: 700 + amount * 900, length: 0.03, gain: 0.09 });
  },
  // A notification pops up.
  notify: () => {
    tone({ type: "sine", from: 1046, length: 0.09, gain: 0.1 });
    tone({ type: "sine", from: 1568, start: 0.08, length: 0.16, gain: 0.1 });
  },
  // Each A press on the lock screen climbs in pitch...
  unlockStep: (step = 1) => {
    click({ gain: 0.15, freq: 2600 });
    tone({ type: "triangle", from: 600 + step * 180, to: 500 + step * 150, length: 0.08, gain: 0.2 });
  },
  // ...and the last one unlocks with a bright little arpeggio.
  unlock: () => {
    [1046.5, 1318.5, 1568, 2093].forEach((f, i) =>
      tone({ type: "sine", from: f, start: i * 0.045, length: 0.25, gain: 0.09 })
    );
  },
  sleep: () => {
    [880, 660, 440].forEach((f, i) =>
      tone({ type: "sine", from: f, start: i * 0.09, length: 0.18, gain: 0.1 })
    );
  },
  // Something that can't be done right now.
  bump: () => {
    tone({ type: "square", from: 160, to: 120, length: 0.07, gain: 0.06 });
  },
};

export const play = (name, arg) => {
  if (!settings.enabled || settings.volume <= 0 || !sounds[name]) return;
  try {
    if (!getContext()) return;
    sounds[name](arg);
  } catch {
    // Audio is a nice extra; never let it break the UI.
  }
};
