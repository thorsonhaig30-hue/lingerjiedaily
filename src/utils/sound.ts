// Cute Web Audio API Sound Synthesizer for Linger's Little Routine
// No external assets required, perfectly reliable and safe browser synthesis

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

// Play a cute cat meow synthesized with sound waves
export function playMeow() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc1.connect(gainNode);
    osc2.connect(gainNode);
    gainNode.connect(ctx.destination);

    // Cute high-pitch meow frequency sweep
    const now = ctx.currentTime;
    
    // Frequency curve for pitch meow "M-i-a-o-o-w~"
    osc1.type = "triangle";
    osc1.frequency.setValueAtTime(400, now);
    osc1.frequency.exponentialRampToValueAtTime(750, now + 0.1);
    osc1.frequency.exponentialRampToValueAtTime(500, now + 0.25);
    osc1.frequency.linearRampToValueAtTime(450, now + 0.4);

    osc2.type = "sine";
    osc2.frequency.setValueAtTime(800, now);
    osc2.frequency.exponentialRampToValueAtTime(1550, now + 0.11);
    osc2.frequency.exponentialRampToValueAtTime(1050, now + 0.26);
    osc2.frequency.linearRampToValueAtTime(900, now + 0.45);

    // Volume envelope
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.2, now + 0.05);
    gainNode.gain.exponentialRampToValueAtTime(0.15, now + 0.15);
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.4);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.45);
    osc2.stop(now + 0.45);
  } catch (error) {
    console.warn("Could not play synthesized meow sound:", error);
  }
}

// Purr/Chime sound for achievement or clicking the kitty
export function playPurr() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    const now = ctx.currentTime;
    osc.type = "sine";
    osc.frequency.setValueAtTime(60, now);
    // Rapid small modulation simulating purring
    for (let i = 0; i < 15; i++) {
      osc.frequency.setValueAtTime(60 + (i % 2 === 0 ? 15 : -15), now + i * 0.04);
    }

    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.15, now + 0.05);
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.6);

    osc.start(now);
    osc.stop(now + 0.61);
  } catch (err) {
    console.warn("Could not play synthesized purr:", err);
  }
}

// A glowing happy bell sound when getting rewards
export function playSuccessChime() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    
    // Play multiple sine waves for a physical bell sound
    const freqs = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.05);

      gainNode.gain.setValueAtTime(0, now + idx * 0.05);
      gainNode.gain.linearRampToValueAtTime(0.1, now + idx * 0.05 + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + 0.6);

      osc.start(now + idx * 0.05);
      osc.stop(now + idx * 0.05 + 0.65);
    });
  } catch (err) {
    console.warn("Could not play chime:", err);
  }
}
