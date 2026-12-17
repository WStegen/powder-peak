export class AudioManager {
  constructor() {
    this.enabled = true;
    this.ctx = null;
    this.master = null;
    this.windGain = null;
    this.noiseBuffer = null;
    this.initialized = false;
  }

  ensure() {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      this.ctx = new Ctx();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.enabled ? 0.4 : 0;
      this.master.connect(this.ctx.destination);

      const len = this.ctx.sampleRate * 2;
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuffer = buf;

      // ambient wind bed
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 380;
      filter.Q.value = 0.55;
      this.windGain = this.ctx.createGain();
      this.windGain.gain.value = 0.012;
      src.connect(filter).connect(this.windGain).connect(this.master);
      src.start();
      this.initialized = true;
    } catch {
      this.initialized = false;
    }
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
  }

  setEnabled(v) {
    this.enabled = !!v;
    if (this.master) this.master.gain.value = this.enabled ? 0.4 : 0;
  }

  setWind(level) {
    if (!this.initialized || !this.windGain) return;
    const t = this.ctx.currentTime;
    this.windGain.gain.setTargetAtTime(0.01 + level * 0.14, t, 0.25);
  }

  tone(freq, dur, type = 'sine', gain = 0.15, delay = 0) {
    if (!this.initialized || !this.enabled) return;
    try {
      const t0 = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g).connect(this.master);
      osc.start(t0);
      osc.stop(t0 + dur + 0.05);
    } catch {}
  }

  noiseBurst(dur = 0.25, freq = 700, gain = 0.12, q = 0.8) {
    if (!this.initialized || !this.enabled) return;
    try {
      const t0 = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(freq, t0);
      filter.Q.value = q;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(gain, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.connect(filter).connect(g).connect(this.master);
      src.start(t0, Math.random());
      src.stop(t0 + dur + 0.05);
    } catch {}
  }

  click() {
    this.tone(660, 0.07, 'sine', 0.06);
  }

  coin() {
    this.tone(880, 0.16, 'sine', 0.09);
    this.tone(1320, 0.22, 'sine', 0.06, 0.06);
  }

  build() {
    this.tone(196, 0.2, 'triangle', 0.16);
    this.tone(392, 0.18, 'sine', 0.1, 0.05);
    this.tone(587, 0.25, 'sine', 0.08, 0.12);
  }

  success() {
    this.tone(523, 0.18, 'sine', 0.1);
    this.tone(659, 0.18, 'sine', 0.1, 0.1);
    this.tone(784, 0.32, 'sine', 0.11, 0.2);
  }

  jump() {
    this.noiseBurst(0.2, 900, 0.08, 0.6);
  }

  land() {
    this.tone(110, 0.18, 'sine', 0.18);
    this.noiseBurst(0.2, 500, 0.1, 0.5);
  }

  error() {
    this.tone(180, 0.16, 'triangle', 0.12);
  }

  alarm() {
    this.tone(220, 0.34, 'sawtooth', 0.07);
    this.tone(165, 0.46, 'sawtooth', 0.06, 0.18);
  }

  rumble() {
    this.noiseBurst(1.1, 170, 0.16, 0.4);
    this.tone(68, 0.9, 'sine', 0.14);
  }
}
