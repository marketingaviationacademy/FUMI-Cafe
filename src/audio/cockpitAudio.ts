/**
 * Cockpit-inspired Web Audio soundscape and interaction confirmations.
 *
 * - Attempts subtle cabin + distant engine ambience and soft startup tone on load.
 * - If browser autoplay policies block audio before a gesture, unlocks seamlessly
 *   on the first user interaction without displaying any messages or delaying navigation.
 * - Prevents simultaneous overlapping interaction sounds.
 * - Exposes no UI controls (as required).
 */

class CockpitAudioEngine {
  private ctx: AudioContext | null = null;
  private ambienceStarted = false;
  private startupPlayed = false;
  private activeTransientGain: GainNode | null = null;
  private ambienceMasterGain: GainNode | null = null;
  private isDisposed = false;

  private getAudioContext(): AudioContext | null {
    if (this.isDisposed || typeof window === 'undefined') {
      return null;
    }

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) {
        return null;
      }
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
    }

    return this.ctx;
  }

  /**
   * Attempts to start soft aircraft cabin ambience and opening startup tone.
   * Silently defers if browser autoplay policy requires a user gesture.
   */
  public async tryStartOnLoad(): Promise<void> {
    const ctx = this.getAudioContext();
    if (!ctx) return;

    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      if (ctx.state === 'running') {
        this.startAmbience(ctx);
        if (!this.startupPlayed) {
          this.startupPlayed = true;
          this.playGentleAvionicsStartup(ctx);
        }
      }
    } catch {
      // Autoplay blocked; will activate gracefully on first interaction.
    }
  }

  /**
   * Called on first user gesture to unlock audio and start subtle ambience
   * without blocking navigation or playing overlapping sounds.
   */
  public unlockFromGesture(skipStartup = false): AudioContext | null {
    const ctx = this.getAudioContext();
    if (!ctx) return null;

    try {
      if (ctx.state === 'suspended') {
        void ctx.resume().then(() => {
          if (!this.isDisposed && ctx.state === 'running') {
            this.startAmbience(ctx);
            if (!skipStartup && !this.startupPlayed) {
              this.startupPlayed = true;
              this.playGentleAvionicsStartup(ctx);
            }
          }
        }).catch(() => {
          // Audio remains unavailable; navigation proceeds unaffected.
        });
      } else if (ctx.state === 'running') {
        this.startAmbience(ctx);
        if (!skipStartup && !this.startupPlayed) {
          this.startupPlayed = true;
          this.playGentleAvionicsStartup(ctx);
        }
      }
    } catch {
      return null;
    }

    return ctx;
  }

  /**
   * Soft, continuous pressurized cabin air & distant aircraft hum.
   * Kept extremely quiet so it feels atmospheric rather than intrusive.
   */
  private startAmbience(ctx: AudioContext): void {
    if (this.ambienceStarted || this.isDisposed) return;
    this.ambienceStarted = true;

    try {
      const now = ctx.currentTime;

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, now);
      master.gain.exponentialRampToValueAtTime(0.022, now + 2.8);
      master.connect(ctx.destination);
      this.ambienceMasterGain = master;

      // 1. Soft filtered brown-like cabin air noise
      const bufferSize = ctx.sampleRate * 4;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = output[i];
        output[i] *= 2.8;
      }

      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = noiseBuffer;
      noiseSource.loop = true;

      const lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.setValueAtTime(175, now);
      lowpass.Q.setValueAtTime(0.7, now);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.55, now);

      noiseSource.connect(lowpass);
      lowpass.connect(noiseGain);
      noiseGain.connect(master);
      noiseSource.start(now);

      // 2. Very distant, smooth low-frequency propeller/engine drone
      const drone1 = ctx.createOscillator();
      drone1.type = 'sine';
      drone1.frequency.setValueAtTime(78, now);

      const drone2 = ctx.createOscillator();
      drone2.type = 'sine';
      drone2.frequency.setValueAtTime(156.3, now);

      const droneGain = ctx.createGain();
      droneGain.gain.setValueAtTime(0.18, now);

      const droneFilter = ctx.createBiquadFilter();
      droneFilter.type = 'lowpass';
      droneFilter.frequency.setValueAtTime(190, now);

      drone1.connect(droneFilter);
      drone2.connect(droneFilter);
      droneFilter.connect(droneGain);
      droneGain.connect(master);

      drone1.start(now);
      drone2.start(now);
    } catch {
      // Ignore audio synthesis issues gracefully.
    }
  }

  /**
   * Stops any currently ringing transient sound so two tones never overlap.
   */
  private silenceActiveTransient(ctx: AudioContext): void {
    if (this.activeTransientGain) {
      try {
        const now = ctx.currentTime;
        this.activeTransientGain.gain.cancelScheduledValues(now);
        this.activeTransientGain.gain.setValueAtTime(
          Math.max(this.activeTransientGain.gain.value, 0.0001),
          now
        );
        this.activeTransientGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.015);
      } catch {
        // Ignore cleanup errors
      }
      this.activeTransientGain = null;
    }
  }

  /**
   * Subtle aviation avionics power-up shimmer played once on opening.
   */
  private playGentleAvionicsStartup(ctx: AudioContext): void {
    try {
      this.silenceActiveTransient(ctx);
      const now = ctx.currentTime + 0.05;

      const bus = ctx.createGain();
      bus.gain.setValueAtTime(0.0001, now);
      bus.gain.exponentialRampToValueAtTime(0.032, now + 0.25);
      bus.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);
      bus.connect(ctx.destination);
      this.activeTransientGain = bus;

      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(523.25, now); // C5

      const osc2 = ctx.createOscillator();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(783.99, now); // G5

      osc1.connect(bus);
      osc2.connect(bus);

      osc1.start(now);
      osc2.start(now + 0.09);
      osc1.stop(now + 1.2);
      osc2.stop(now + 1.2);
    } catch {
      // Ignore gracefully
    }
  }

  /**
   * Step 01 Click — Short, crisp, soft cockpit confirmation beep.
   */
  public playStep1Confirm(): void {
    const ctx = this.unlockFromGesture(true);
    if (!ctx) return;

    this.startupPlayed = true;

    const trigger = () => {
      try {
        this.silenceActiveTransient(ctx);
        const now = ctx.currentTime;

        const bus = ctx.createGain();
        bus.gain.setValueAtTime(0.0001, now);
        bus.gain.linearRampToValueAtTime(0.065, now + 0.008);
        bus.gain.exponentialRampToValueAtTime(0.0001, now + 0.19);
        bus.connect(ctx.destination);
        this.activeTransientGain = bus;

        // Clean dual-step cockpit acknowledgment beep (C6 -> E6)
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1046.5, now);
        osc.frequency.setValueAtTime(1318.5, now + 0.065);

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(2600, now);

        osc.connect(filter);
        filter.connect(bus);

        osc.start(now);
        osc.stop(now + 0.21);
      } catch {
        // Never block navigation
      }
    };

    if (ctx.state === 'running') {
      trigger();
    } else {
      void ctx.resume().then(trigger).catch(() => {});
    }
  }

  /**
   * Step 02 Click — Distinct, subtle cockpit navigation waypoint confirmation tone.
   */
  public playStep2Confirm(): void {
    const ctx = this.unlockFromGesture(true);
    if (!ctx) return;

    this.startupPlayed = true;

    const trigger = () => {
      try {
        this.silenceActiveTransient(ctx);
        const now = ctx.currentTime;

        const bus = ctx.createGain();
        bus.gain.setValueAtTime(0.0001, now);
        bus.gain.linearRampToValueAtTime(0.062, now + 0.01);
        bus.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
        bus.connect(ctx.destination);
        this.activeTransientGain = bus;

        // Warm ascending navigation confirmation chime (A5 -> D6)
        const osc1 = ctx.createOscillator();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(880, now);
        osc1.frequency.setValueAtTime(1174.66, now + 0.075);

        const harmonic = ctx.createOscillator();
        harmonic.type = 'triangle';
        harmonic.frequency.setValueAtTime(1760, now + 0.075);

        const harmonicGain = ctx.createGain();
        harmonicGain.gain.setValueAtTime(0.14, now);

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(2400, now);

        osc1.connect(filter);
        harmonic.connect(harmonicGain);
        harmonicGain.connect(filter);
        filter.connect(bus);

        osc1.start(now);
        harmonic.start(now + 0.075);
        osc1.stop(now + 0.3);
        harmonic.stop(now + 0.3);
      } catch {
        // Never block navigation
      }
    };

    if (ctx.state === 'running') {
      trigger();
    } else {
      void ctx.resume().then(trigger).catch(() => {});
    }
  }

  public dispose(): void {
    this.isDisposed = true;
    if (this.ambienceMasterGain && this.ctx) {
      try {
        this.ambienceMasterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      } catch {
        // Ignore
      }
    }
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}

export const cockpitAudio = new CockpitAudioEngine();
