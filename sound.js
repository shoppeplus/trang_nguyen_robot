// =========================================================================
// ÂM THANH ARCADE ROBOT & XE ĐUA (WEB AUDIO API - KHÔNG CẦN FILE NGOÀI)
// =========================================================================

window.SoundFX = (function () {
  let ctx = null;
  let enabled = true;

  function ensureContext() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume();
    }
    return ctx;
  }

  function playTone(freq, duration, type = 'sine', volume = 0.14, slideTo = null) {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  function click() {
    playTone(620, 0.06, 'triangle', 0.1, 880);
  }

  function engineStart() {
    const audio = ensureContext();
    if (!audio) return;
    playTone(95, 0.25, 'sawtooth', 0.12, 220);
    setTimeout(() => playTone(180, 0.28, 'sawtooth', 0.11, 340), 160);
  }

  function correct(streak = 1) {
    const base = 523.25 + Math.min(streak, 5) * 45;
    playTone(base, 0.12, 'triangle', 0.16);
    setTimeout(() => playTone(base * 1.25, 0.15, 'triangle', 0.16), 90);
    if (streak >= 2) {
      // Turbo whoosh
      setTimeout(() => playTone(320, 0.22, 'sawtooth', 0.08, 920), 140);
    }
  }

  function wrong() {
    playTone(260, 0.16, 'sawtooth', 0.12, 170);
    setTimeout(() => playTone(180, 0.22, 'sawtooth', 0.12, 120), 120);
  }

  function victory() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      setTimeout(() => playTone(n, 0.24, 'triangle', 0.18), idx * 120);
    });
  }

  function unlock() {
    playTone(440, 0.12, 'sine', 0.15, 880);
    setTimeout(() => playTone(660, 0.18, 'sine', 0.16, 1320), 110);
  }

  function setEnabled(val) {
    enabled = Boolean(val);
  }

  function isEnabled() {
    return enabled;
  }

  return { click, engineStart, correct, wrong, victory, unlock, setEnabled, isEnabled };
})();
