// Kleine, zachte geluidjes, zelf gemaakt met Web Audio (geen bestanden nodig).

let ac;
function ctx() {
  if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
  if (ac.state === 'suspended') ac.resume();
  return ac;
}

function tone(freq, start, dur, type = 'sine', vol = 0.18) {
  const a = ctx();
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, a.currentTime + start);
  g.gain.setValueAtTime(0, a.currentTime + start);
  g.gain.linearRampToValueAtTime(vol, a.currentTime + start + 0.01);
  g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + start + dur);
  o.connect(g).connect(a.destination);
  o.start(a.currentTime + start);
  o.stop(a.currentTime + start + dur + 0.05);
}

export const sounds = {
  /** Vrolijke "bloop" bij het vullen, toonhoogte varieert een beetje */
  fill() {
    const base = 520 + Math.random() * 260;
    tone(base, 0, 0.12, 'triangle');
    tone(base * 1.5, 0.07, 0.18, 'triangle', 0.14);
  },
  tap() { tone(880, 0, 0.06, 'sine', 0.1); },
  undo() { tone(600, 0, 0.08, 'sine', 0.12); tone(420, 0.06, 0.1, 'sine', 0.1); },
  clear() { [700, 560, 440, 330].forEach((f, i) => tone(f, i * 0.06, 0.12, 'triangle', 0.12)); },
  /** Feestmuziekje bij een (bijna) afgemaakte kleurplaat */
  fanfare() {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.25, 'triangle', 0.16));
    [784, 1047].forEach((f) => tone(f, 0.55, 0.6, 'triangle', 0.12));
    tone(1319, 0.55, 0.6, 'sine', 0.08);
  },
  open() { [523, 659, 784].forEach((f, i) => tone(f, i * 0.07, 0.16, 'triangle', 0.13)); },
};
