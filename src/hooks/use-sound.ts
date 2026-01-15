import { useCallback, useRef, useEffect } from 'react';

type SoundType = 
  | 'place' 
  | 'aiPlace' 
  | 'victory' 
  | 'defeat' 
  | 'skill' 
  | 'undo' 
  | 'crush' 
  | 'laser' 
  | 'glitch' 
  | 'swap' 
  | 'dumb'
  | 'curse'
  | 'levelUp'
  | 'menuSelect'
  | 'error'
  | 'energyGain'
  | 'hpLoss';

// Audio context singleton
let audioContext: AudioContext | null = null;

const getAudioContext = (): AudioContext | null => {
  try {
    if (!audioContext) {
      audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    return audioContext;
  } catch (e) {
    return null;
  }
};

// 8-bit style oscillator types
type OscillatorType = 'square' | 'triangle' | 'sawtooth' | 'sine';

interface NoteConfig {
  freq: number;
  duration: number;
  delay?: number;
  type?: OscillatorType;
  volume?: number;
  slide?: number; // Target frequency for slide
}

const playNotes = (notes: NoteConfig[]) => {
  const ctx = getAudioContext();
  if (!ctx) return;

  notes.forEach(({ freq, duration, delay = 0, type = 'square', volume = 0.15, slide }) => {
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(freq, ctx.currentTime + delay);
    
    if (slide) {
      oscillator.frequency.exponentialRampToValueAtTime(slide, ctx.currentTime + delay + duration);
    }
    
    gainNode.gain.setValueAtTime(volume, ctx.currentTime + delay);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
    
    oscillator.start(ctx.currentTime + delay);
    oscillator.stop(ctx.currentTime + delay + duration);
  });
};

// Play noise (for glitch/static effects)
const playNoise = (duration: number, volume: number = 0.1) => {
  const ctx = getAudioContext();
  if (!ctx) return;

  const bufferSize = ctx.sampleRate * duration;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = buffer.getChannelData(0);
  
  for (let i = 0; i < bufferSize; i++) {
    output[i] = Math.random() * 2 - 1;
  }
  
  const whiteNoise = ctx.createBufferSource();
  whiteNoise.buffer = buffer;
  
  const gainNode = ctx.createGain();
  whiteNoise.connect(gainNode);
  gainNode.connect(ctx.destination);
  
  gainNode.gain.setValueAtTime(volume, ctx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  
  whiteNoise.start(ctx.currentTime);
  whiteNoise.stop(ctx.currentTime + duration);
};

// Sound definitions - 8-bit style
const SOUNDS: Record<SoundType, () => void> = {
  place: () => {
    playNotes([
      { freq: 440, duration: 0.05, type: 'square', volume: 0.12 },
      { freq: 660, duration: 0.08, delay: 0.02, type: 'square', volume: 0.1 },
    ]);
  },
  
  aiPlace: () => {
    playNotes([
      { freq: 330, duration: 0.06, type: 'triangle', volume: 0.1 },
      { freq: 220, duration: 0.08, delay: 0.03, type: 'triangle', volume: 0.08 },
    ]);
  },
  
  victory: () => {
    // Classic victory fanfare
    const melody: NoteConfig[] = [
      { freq: 523.25, duration: 0.15, delay: 0, type: 'square', volume: 0.15 },      // C5
      { freq: 659.25, duration: 0.15, delay: 0.15, type: 'square', volume: 0.15 },   // E5
      { freq: 783.99, duration: 0.15, delay: 0.30, type: 'square', volume: 0.15 },   // G5
      { freq: 1046.50, duration: 0.4, delay: 0.45, type: 'square', volume: 0.18 },   // C6
    ];
    // Harmony
    const harmony: NoteConfig[] = [
      { freq: 261.63, duration: 0.15, delay: 0, type: 'triangle', volume: 0.1 },     // C4
      { freq: 329.63, duration: 0.15, delay: 0.15, type: 'triangle', volume: 0.1 },  // E4
      { freq: 392.00, duration: 0.15, delay: 0.30, type: 'triangle', volume: 0.1 },  // G4
      { freq: 523.25, duration: 0.4, delay: 0.45, type: 'triangle', volume: 0.12 },  // C5
    ];
    playNotes([...melody, ...harmony]);
  },
  
  defeat: () => {
    // Sad descending tones
    playNotes([
      { freq: 440, duration: 0.2, type: 'sawtooth', volume: 0.15, slide: 220 },
      { freq: 330, duration: 0.2, delay: 0.2, type: 'sawtooth', volume: 0.12, slide: 165 },
      { freq: 220, duration: 0.4, delay: 0.4, type: 'sawtooth', volume: 0.1, slide: 110 },
    ]);
  },
  
  skill: () => {
    // Magic/power-up sound
    playNotes([
      { freq: 220, duration: 0.1, type: 'square', volume: 0.1 },
      { freq: 440, duration: 0.1, delay: 0.05, type: 'square', volume: 0.12 },
      { freq: 880, duration: 0.15, delay: 0.1, type: 'square', volume: 0.1 },
    ]);
  },
  
  undo: () => {
    // Rewind sound
    playNotes([
      { freq: 880, duration: 0.08, type: 'square', volume: 0.1, slide: 440 },
      { freq: 660, duration: 0.08, delay: 0.06, type: 'square', volume: 0.1, slide: 330 },
      { freq: 440, duration: 0.1, delay: 0.12, type: 'square', volume: 0.08, slide: 220 },
    ]);
  },
  
  crush: () => {
    // Explosion/impact
    playNoise(0.15, 0.2);
    playNotes([
      { freq: 150, duration: 0.2, type: 'sawtooth', volume: 0.2, slide: 50 },
      { freq: 100, duration: 0.15, delay: 0.1, type: 'sawtooth', volume: 0.15, slide: 30 },
    ]);
  },
  
  laser: () => {
    // Pew pew laser
    playNotes([
      { freq: 1200, duration: 0.15, type: 'square', volume: 0.12, slide: 200 },
      { freq: 1000, duration: 0.15, delay: 0.08, type: 'square', volume: 0.1, slide: 150 },
      { freq: 800, duration: 0.15, delay: 0.16, type: 'square', volume: 0.08, slide: 100 },
    ]);
  },
  
  glitch: () => {
    // Digital glitch
    playNoise(0.3, 0.15);
    playNotes([
      { freq: 100, duration: 0.05, type: 'square', volume: 0.1 },
      { freq: 2000, duration: 0.03, delay: 0.05, type: 'square', volume: 0.08 },
      { freq: 50, duration: 0.05, delay: 0.08, type: 'square', volume: 0.1 },
      { freq: 1500, duration: 0.03, delay: 0.13, type: 'square', volume: 0.08 },
    ]);
  },
  
  swap: () => {
    // Swap/teleport
    playNotes([
      { freq: 440, duration: 0.1, type: 'triangle', volume: 0.12, slide: 880 },
      { freq: 880, duration: 0.1, delay: 0.1, type: 'triangle', volume: 0.1, slide: 440 },
    ]);
  },
  
  dumb: () => {
    // Silly/dizzy sound
    playNotes([
      { freq: 300, duration: 0.1, type: 'sine', volume: 0.1 },
      { freq: 350, duration: 0.1, delay: 0.1, type: 'sine', volume: 0.1 },
      { freq: 280, duration: 0.1, delay: 0.2, type: 'sine', volume: 0.1 },
      { freq: 320, duration: 0.1, delay: 0.3, type: 'sine', volume: 0.08 },
    ]);
  },
  
  curse: () => {
    // Ominous curse activation
    playNotes([
      { freq: 150, duration: 0.3, type: 'sawtooth', volume: 0.12 },
      { freq: 140, duration: 0.3, delay: 0.1, type: 'sawtooth', volume: 0.1 },
      { freq: 130, duration: 0.3, delay: 0.2, type: 'sawtooth', volume: 0.08 },
    ]);
    playNoise(0.2, 0.05);
  },
  
  levelUp: () => {
    // Level up jingle
    playNotes([
      { freq: 523.25, duration: 0.1, type: 'square', volume: 0.12 },  // C5
      { freq: 659.25, duration: 0.1, delay: 0.1, type: 'square', volume: 0.12 }, // E5
      { freq: 783.99, duration: 0.1, delay: 0.2, type: 'square', volume: 0.12 }, // G5
      { freq: 1046.50, duration: 0.2, delay: 0.3, type: 'square', volume: 0.15 }, // C6
      { freq: 1318.51, duration: 0.3, delay: 0.45, type: 'square', volume: 0.15 }, // E6
    ]);
  },
  
  menuSelect: () => {
    playNotes([
      { freq: 660, duration: 0.08, type: 'square', volume: 0.1 },
      { freq: 880, duration: 0.1, delay: 0.05, type: 'square', volume: 0.08 },
    ]);
  },
  
  error: () => {
    playNotes([
      { freq: 200, duration: 0.1, type: 'square', volume: 0.15 },
      { freq: 150, duration: 0.15, delay: 0.1, type: 'square', volume: 0.12 },
    ]);
  },
  
  energyGain: () => {
    playNotes([
      { freq: 880, duration: 0.08, type: 'triangle', volume: 0.08 },
      { freq: 1100, duration: 0.1, delay: 0.05, type: 'triangle', volume: 0.06 },
    ]);
  },
  
  hpLoss: () => {
    playNotes([
      { freq: 200, duration: 0.15, type: 'sawtooth', volume: 0.15, slide: 100 },
    ]);
    playNoise(0.1, 0.08);
  },
};

export const useSound = () => {
  const enabledRef = useRef(true);

  const play = useCallback((sound: SoundType) => {
    if (!enabledRef.current) return;
    
    try {
      SOUNDS[sound]();
    } catch (e) {
      // Silently fail if audio not available
    }
  }, []);

  const setEnabled = useCallback((enabled: boolean) => {
    enabledRef.current = enabled;
  }, []);

  return { play, setEnabled, isEnabled: enabledRef.current };
};

// Direct play function for use outside of React components
export const playSound = (sound: SoundType) => {
  try {
    SOUNDS[sound]();
  } catch (e) {
    // Silently fail
  }
};
