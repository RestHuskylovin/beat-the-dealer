import { Rarity } from '../types';

class SoundFX {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private distCurveCache: Record<number, Float32Array<ArrayBuffer>> = {};
  private sharedNoiseBuf: AudioBuffer | null = null;
  private lastStepSemitones = 0;
  public muted = false;

  /** Unlock & resume AudioContext reliably on Safari & Chrome user gestures */
  warmUp() {
    if (this.muted || typeof window === 'undefined') return;
    const audio = this.getAudio();
    if (!audio) return;
    const { ctx } = audio;
    if (ctx.state !== 'running') {
      ctx.resume().catch(() => {});
    }
    try {
      const silent = ctx.createBuffer(1, 1, ctx.sampleRate);
      const src = ctx.createBufferSource();
      src.buffer = silent;
      src.connect(ctx.destination);
      src.start(0);
    } catch {
      // ignore
    }
  }

  private getAudio(): { ctx: AudioContext; out: AudioNode } | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (this.ctx && this.ctx.state === 'closed') {
      this.ctx = null;
      this.master = null;
      this.sharedNoiseBuf = null;
    }
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      // Use a clean GainNode master (avoids Safari DynamicsCompressorNode silence bug!)
      const masterGain = this.ctx.createGain();
      masterGain.gain.value = 0.85;
      masterGain.connect(this.ctx.destination);
      this.master = masterGain;

      const len = Math.max(1, Math.floor(this.ctx.sampleRate * 0.6));
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      this.sharedNoiseBuf = buf;
    }
    if (this.ctx.state !== 'running') {
      this.ctx.resume().catch(() => {});
    }
    return { ctx: this.ctx, out: this.master ?? this.ctx.destination };
  }

  private getDistortionCurve(amount = 28): Float32Array<ArrayBuffer> {
    if (this.distCurveCache[amount]) return this.distCurveCache[amount];
    const samples = 1024;
    const curve = new Float32Array(new ArrayBuffer(samples * 4));
    const deg = Math.PI / 180;
    for (let i = 0; i < samples; i++) {
      const x = (i * 2) / samples - 1;
      curve[i] = ((3 + amount) * x * 20 * deg) / (Math.PI + amount * Math.abs(x));
    }
    this.distCurveCache[amount] = curve;
    return curve;
  }

  private makeNoiseBuffer(ctx: AudioContext, _durationSec: number): AudioBuffer {
    if (this.sharedNoiseBuf) return this.sharedNoiseBuf;
    const len = Math.max(1, Math.floor(ctx.sampleRate * 0.5));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    this.sharedNoiseBuf = buf;
    return buf;
  }

  /**
   * Punchy "DONG!" that climbs along an exponential (e^x-like) curve based on
   * actual combo step count: restrained & weighty during short early-game 2~4 hit
   * cascades, then accelerating smoothly into high-pitch hype on long combos!
   */
  private computeStepSemitones(
    stepIdx: number,
    _totalSteps: number,
    overdriveTier: 0 | 1 | 2 | 3 | 4
  ): number {
    // Exponential curve (e^(k*t) - 1) / (e^k - 1) with k=1.35 over 16 core steps:
    // Step 0..3 -> 0 / +0.52 / +1.09 / +1.71 st (never spikes abruptly on 3-card boards)
    // Step 8 -> +5.7 st, Step 12 -> +10.4 st, Step 16 -> +17.0 st, then continues climbing to cap.
    const k = 1.35;
    const coreSteps = 16;
    const t = Math.min(1, Math.max(0, stepIdx) / coreSteps);
    const expNorm = (Math.exp(k * t) - 1) / (Math.exp(k) - 1);
    const coreClimb = expNorm * 17;
    const overflowClimb = stepIdx > coreSteps ? (stepIdx - coreSteps) * 0.45 : 0;
    const tierBoost = overdriveTier * 1.2 * Math.min(1, stepIdx / 6);
    return Number(Math.min(24, coreClimb + overflowClimb + tierBoost).toFixed(2));
  }

  playStep(
    stepIdx: number,
    totalSteps: number,
    kind: 'base' | 'mult' | 'engine' | 'mythic' | 'synergy',
    overdriveTier: 0 | 1 | 2 | 3 | 4 = 0
  ) {
    const audio = this.getAudio();
    if (!audio) return;
    const { ctx, out } = audio;
    const now = ctx.currentTime;

    // Climbs continuously along the e^x curve; stored so playPunch resolves seamlessly!
    const semitones = this.computeStepSemitones(stepIdx, totalSteps, overdriveTier);
    const intensity = Math.min(1, semitones / 18);
    this.lastStepSemitones = semitones;
    const pitchRatio = Math.pow(2, semitones / 12);

    // 1. Thick punchy "DONG!" drum body (stays weighty while pitch climbs)
    const osc = ctx.createOscillator();
    const shaper = ctx.createWaveShaper();
    shaper.curve = this.getDistortionCurve(kind === 'mythic' ? 40 : 24 + overdriveTier * 4);
    const gain = ctx.createGain();

    osc.type = 'sine';
    const baseStart = 110 * pitchRatio;
    const baseEnd = Math.max(42, 46 * Math.pow(pitchRatio, 0.72));
    const dur = kind === 'mythic' || kind === 'synergy' ? 0.22 : 0.14;

    osc.frequency.setValueAtTime(baseStart * 1.45, now);
    osc.frequency.exponentialRampToValueAtTime(baseEnd, now + dur * 0.75);

    gain.gain.setValueAtTime(kind === 'mythic' ? 0.48 : 0.36, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    osc.connect(shaper);
    shaper.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + dur + 0.02);

    // 2. Rising brassy power-tone (makes the low -> high progression super clear & hype!)
    const toneRoot = 130.81 * pitchRatio; // C3 climbing up to ~G4
    const harmonics = kind === 'mythic' || kind === 'synergy' ? [1, 1.5, 2] : kind === 'mult' ? [1, 1.5] : [1];
    harmonics.forEach((h, hi) => {
      const hOsc = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      const hg = ctx.createGain();
      hOsc.type = hi === 0 ? 'sawtooth' : 'triangle';
      hOsc.frequency.setValueAtTime(toneRoot * h, now);

      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(600 + intensity * 2400 + overdriveTier * 350, now);
      lp.frequency.exponentialRampToValueAtTime(240 + intensity * 650, now + 0.18);

      hg.gain.setValueAtTime((kind === 'mythic' ? 0.14 : 0.1) / (hi + 1), now);
      hg.gain.exponentialRampToValueAtTime(0.001, now + 0.19);

      hOsc.connect(lp);
      lp.connect(hg);
      hg.connect(out);
      hOsc.start(now);
      hOsc.stop(now + 0.21);
    });

    // 2b. High-combo / Overdrive crystalline chime ping (Balatro-like rising sparkle!)
    if (overdriveTier >= 1 || stepIdx >= 5 || kind === 'mult' || kind === 'mythic' || kind === 'synergy') {
      const chime = ctx.createOscillator();
      const cg = ctx.createGain();
      chime.type = overdriveTier >= 3 ? 'triangle' : 'sine';
      const chimeFreq = 523.25 * Math.pow(2, (semitones + 5) / 12);
      chime.frequency.setValueAtTime(chimeFreq, now);
      chime.frequency.exponentialRampToValueAtTime(chimeFreq * 1.02, now + 0.09);
      const chimeVol = Math.min(0.16, 0.055 + overdriveTier * 0.025);
      cg.gain.setValueAtTime(chimeVol, now);
      cg.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      chime.connect(cg);
      cg.connect(out);
      chime.start(now);
      chime.stop(now + 0.16);
    }

    // 3. Crisp card-snap transient
    const snap = ctx.createBufferSource();
    snap.buffer = this.makeNoiseBuffer(ctx, 0.04);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1200 + intensity * 2200, now);
    bp.Q.setValueAtTime(1.4, now);
    const snapGain = ctx.createGain();
    snapGain.gain.setValueAtTime(kind === 'engine' ? 0.24 : 0.15, now);
    snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.038);
    snap.connect(bp);
    bp.connect(snapGain);
    snapGain.connect(out);
    snap.start(now);
    snap.stop(now + 0.045);
  }

  /** Heavy arcade stamp slam for 「碾压 ×N」 overkill badge */
  playStamp() {
    const audio = this.getAudio();
    if (!audio) return;
    const { ctx, out } = audio;
    const now = ctx.currentTime;

    const thud = ctx.createOscillator();
    const thudGain = ctx.createGain();
    thud.type = 'triangle';
    thud.frequency.setValueAtTime(185, now);
    thud.frequency.exponentialRampToValueAtTime(48, now + 0.13);
    thudGain.gain.setValueAtTime(0.46, now);
    thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    thud.connect(thudGain);
    thudGain.connect(out);
    thud.start(now);
    thud.stop(now + 0.16);

    const clack = ctx.createBufferSource();
    clack.buffer = this.makeNoiseBuffer(ctx, 0.05);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1650, now);
    bp.Q.setValueAtTime(1.8, now);
    const cg = ctx.createGain();
    cg.gain.setValueAtTime(0.28, now);
    cg.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    clack.connect(bp);
    bp.connect(cg);
    cg.connect(out);
    clack.start(now);
    clack.stop(now + 0.06);
  }

  /**
   * 5-TIER PITCH-LINKED ONE-PUNCH SOUND + SLOT-MACHINE JACKPOT FANFARE:
   * Resolves seamlessly from the exact peak semitone reached by playStep()!
   * Higher cascade pitch & overdrive -> deeper sub-bass, brighter resolved chord,
   * and at T3/T4 overdrive -> exuberant casino slot-machine jackpot bell-shower!
   */
  playPunch(
    tierOrMega: boolean | 1 | 2 | 3 | 4 | 5,
    opts?: { overdriveTier?: 0 | 1 | 2 | 3 | 4; isCrit?: boolean }
  ) {
    const audio = this.getAudio();
    if (!audio) return;
    const { ctx, out } = audio;
    const tier: 1 | 2 | 3 | 4 | 5 =
      typeof tierOrMega === 'number' ? tierOrMega : tierOrMega ? 3 : 2;
    const overdriveTier: 0 | 1 | 2 | 3 | 4 =
      opts?.overdriveTier ?? (Math.max(0, Math.min(4, tier - 1)) as 0 | 1 | 2 | 3 | 4);
    const peakSemi = this.lastStepSemitones;
    const peakStepRoot = 130.81 * Math.pow(2, peakSemi / 12); // exact root of last cascade step
    // Resolve upward into a bright tonic directly continuing the cascade's pitch!
    const resolvedRoot = Math.min(1046.5, Math.max(246.94, peakStepRoot * Math.pow(2, 14 / 12)));
    const pitchBoost = Math.min(1, peakSemi / 20);

    // Pitch-linked inhale sweep for high overdrive / T4-T5 (bridges last tick into the boom!)
    const hasInhale = overdriveTier >= 2 || tier >= 4;
    const offset = hasInhale ? (overdriveTier >= 4 ? 0.072 : 0.055) : 0;
    const now = ctx.currentTime + offset;

    if (hasInhale) {
      const inh = ctx.createOscillator();
      const inhGain = ctx.createGain();
      inh.type = overdriveTier >= 3 ? 'sawtooth' : 'sine';
      const lpInh = ctx.createBiquadFilter();
      lpInh.type = 'lowpass';
      lpInh.frequency.setValueAtTime(1400 + overdriveTier * 700, ctx.currentTime);
      inh.frequency.setValueAtTime(Math.max(180, peakStepRoot * 1.5), ctx.currentTime);
      inh.frequency.exponentialRampToValueAtTime(resolvedRoot * 1.25, ctx.currentTime + offset - 0.005);
      inhGain.gain.setValueAtTime(0.015, ctx.currentTime);
      inhGain.gain.exponentialRampToValueAtTime(0.18 + overdriveTier * 0.03, ctx.currentTime + offset - 0.006);
      inhGain.gain.setValueAtTime(0.001, ctx.currentTime + offset);
      inh.connect(lpInh);
      lpInh.connect(inhGain);
      inhGain.connect(out);
      inh.start(ctx.currentTime);
      inh.stop(ctx.currentTime + offset + 0.005);
    }

    // 1. Sub-bass 808 body (heavier & deeper as cascade pitch + overdrive climb)
    const sub = ctx.createOscillator();
    const subShaper = ctx.createWaveShaper();
    const distAmt = Math.min(82, 14 + tier * 11 + Math.round(pitchBoost * 16));
    subShaper.curve = this.getDistortionCurve(distAmt);
    const subGain = ctx.createGain();

    sub.type = 'sine';
    const startFreq = 135 + tier * 24 + peakSemi * 2.4;
    const endFreq = Math.max(22, 54 - tier * 6 - Math.round(overdriveTier * 1.5));
    const subDur = 0.16 + tier * 0.11 + overdriveTier * 0.04;
    const subVol = Math.min(0.98, 0.44 + tier * 0.11 + pitchBoost * 0.06);

    sub.frequency.setValueAtTime(startFreq, now);
    sub.frequency.exponentialRampToValueAtTime(endFreq, now + subDur * 0.88);
    subGain.gain.setValueAtTime(subVol, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + subDur);

    sub.connect(subShaper);
    subShaper.connect(subGain);
    subGain.connect(out);
    sub.start(now);
    sub.stop(now + subDur + 0.03);

    // 2. Pitch-linked Climax Resolution Chord (rooted directly on cascade's peak pitch!)
    const chordRatios =
      overdriveTier === 0 && tier <= 1
        ? [0.5, 1]
        : overdriveTier === 1
          ? [0.5, 1, 1.5]
          : overdriveTier === 2
            ? [0.5, 1, 1.25, 1.5, 2]
            : overdriveTier === 3
              ? [0.5, 1, 1.25, 1.5, 2, 2.5]
              : [0.5, 1, 1.25, 1.5, 2, 2.5, 3];
    const chordDur = 0.20 + tier * 0.09 + overdriveTier * 0.06;
    chordRatios.forEach((ratio, idx) => {
      const freq = Math.min(2637, resolvedRoot * ratio);
      const o = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      const g = ctx.createGain();
      o.type = idx % 2 === 0 ? 'sawtooth' : 'triangle';
      o.frequency.setValueAtTime(freq, now);
      o.frequency.exponentialRampToValueAtTime(freq * 1.015, now + 0.055);
      o.frequency.exponentialRampToValueAtTime(freq, now + 0.22);

      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(3400 + overdriveTier * 1200 + pitchBoost * 1200, now);
      lp.frequency.exponentialRampToValueAtTime(950, now + chordDur);

      const vol = (0.075 + overdriveTier * 0.016) * (idx < 3 ? 1 : 0.68);
      g.gain.setValueAtTime(vol, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + chordDur);

      o.connect(lp);
      lp.connect(g);
      g.connect(out);
      o.start(now);
      o.stop(now + chordDur + 0.03);
    });

    // 3. Impact crunch / explosion crash noise
    const crash = ctx.createBufferSource();
    const crashDur = 0.1 + tier * 0.08 + overdriveTier * 0.03;
    crash.buffer = this.makeNoiseBuffer(ctx, crashDur);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1800 + tier * 520 + peakSemi * 45, now);
    bp.Q.setValueAtTime(0.75, now);

    const crashGain = ctx.createGain();
    crashGain.gain.setValueAtTime(0.14 + tier * 0.07 + pitchBoost * 0.05, now);
    crashGain.gain.exponentialRampToValueAtTime(0.001, now + crashDur);

    crash.connect(bp);
    bp.connect(crashGain);
    crashGain.connect(out);
    crash.start(now);
    crash.stop(now + crashDur + 0.03);

    // 4. Casino Slot-Machine Jackpot Mini-Jingle for Huge Overdrive Hits (odTier 3 & 4!)
    if (overdriveTier >= 3) {
      const isMega = overdriveTier >= 4;
      // Keep jackpot melody sparkling in bright upper-mid casino bell register (C5..C7)
      const baseBell = Math.min(784, Math.max(523.25, resolvedRoot));
      // Major-9th celebratory slot-machine arpeggio (ratios: 1, 5/4, 3/2, 15/8, 2, 5/2, 3, 4)
      const melodyRatios = isMega
        ? [1, 1.25, 1.5, 2, 1.5, 2, 2.5, 3, 2.5, 4]
        : [1, 1.25, 1.5, 2, 2.5, 3];
      const stepGap = isMega ? 0.062 : 0.058;
      const jingleStart = now + 0.105;

      melodyRatios.forEach((r, idx) => {
        const t0 = jingleStart + idx * stepGap;
        const isLast = idx === melodyRatios.length - 1;
        const noteDur = isLast ? (isMega ? 0.44 : 0.28) : 0.13;
        const f = Math.min(3520, baseBell * r);

        // Bright arcade bell (triangle + subtle square overtone)
        const bell = ctx.createOscillator();
        const bellGain = ctx.createGain();
        bell.type = 'triangle';
        bell.frequency.setValueAtTime(f, t0);
        bellGain.gain.setValueAtTime(isLast ? 0.16 : 0.125, t0);
        bellGain.gain.exponentialRampToValueAtTime(0.001, t0 + noteDur);
        bell.connect(bellGain);
        bellGain.connect(out);
        bell.start(t0);
        bell.stop(t0 + noteDur + 0.02);

        const sparkle = ctx.createOscillator();
        const spGain = ctx.createGain();
        sparkle.type = 'square';
        sparkle.frequency.setValueAtTime(f * 2, t0);
        const spLp = ctx.createBiquadFilter();
        spLp.type = 'lowpass';
        spLp.frequency.setValueAtTime(5200, t0);
        spGain.gain.setValueAtTime(isLast ? 0.055 : 0.04, t0);
        spGain.gain.exponentialRampToValueAtTime(0.001, t0 + noteDur * 0.75);
        sparkle.connect(spLp);
        spLp.connect(spGain);
        spGain.connect(out);
        sparkle.start(t0);
        sparkle.stop(t0 + noteDur + 0.02);

        // Extra triumphant final chord shimmer on Mega Jackpot (odTier 4)
        if (isMega && isLast) {
          [1, 1.25, 1.5].forEach((cr) => {
            const co = ctx.createOscillator();
            const cg = ctx.createGain();
            co.type = 'triangle';
            co.frequency.setValueAtTime(Math.min(3520, baseBell * 2 * cr), t0);
            cg.gain.setValueAtTime(0.08, t0);
            cg.gain.exponentialRampToValueAtTime(0.001, t0 + 0.46);
            co.connect(cg);
            cg.connect(out);
            co.start(t0);
            co.stop(t0 + 0.48);
          });
        }
      });

      // Rapid sparkling metallic coin-payout clinks underneath the jackpot bells!
      const coinCount = isMega ? 11 : 6;
      for (let c = 0; c < coinCount; c++) {
        const ct = jingleStart + 0.03 + c * 0.068;
        const coin = ctx.createOscillator();
        const cg = ctx.createGain();
        coin.type = 'sine';
        const cf = 2400 + ((c * 370) % 1300);
        coin.frequency.setValueAtTime(cf, ct);
        coin.frequency.setValueAtTime(cf * 1.32, ct + 0.018);
        cg.gain.setValueAtTime(0.05, ct);
        cg.gain.exponentialRampToValueAtTime(0.001, ct + 0.065);
        coin.connect(cg);
        cg.connect(out);
        coin.start(ct);
        coin.stop(ct + 0.07);
      }
    }

    // Reset cascade pitch memory after punch resolves
    this.lastStepSemitones = 0;
  }

  /** Foil pack rip "TSHHH—" only (for sequential card-by-card reveal) */
  playPackTear() {
    const audio = this.getAudio();
    if (!audio) return;
    const { ctx, out } = audio;
    const now = ctx.currentTime;

    const tear = ctx.createBufferSource();
    tear.buffer = this.makeNoiseBuffer(ctx, 0.22);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1400, now);
    bp.frequency.exponentialRampToValueAtTime(5600, now + 0.19);
    bp.Q.setValueAtTime(1.1, now);

    const tearGain = ctx.createGain();
    tearGain.gain.setValueAtTime(0.3, now);
    tearGain.gain.exponentialRampToValueAtTime(0.001, now + 0.21);

    tear.connect(bp);
    bp.connect(tearGain);
    tearGain.connect(out);
    tear.start(now);
    tear.stop(now + 0.22);
  }

  /**
   * Escalating rarity-upgrade hit while a face-down card levels up:
   * tierIdx: 1=绿, 2=蓝, 3=紫, 4=金, 5=彩
   */
  playRarityUpgrade(tierIdx: number) {
    const audio = this.getAudio();
    if (!audio) return;
    const { ctx, out } = audio;
    const now = ctx.currentTime;

    // Semitone climb: 1->+2, 2->+5, 3->+8, 4->+12, 5->+16 (dramatic hype!)
    const semitoneSteps = [0, 2, 5, 8, 12, 16];
    const semi = semitoneSteps[Math.min(tierIdx, 5)] ?? 0;
    const ratio = Math.pow(2, semi / 12);

    // 1. Punchy rising "DONG!" body
    const osc = ctx.createOscillator();
    const shaper = ctx.createWaveShaper();
    shaper.curve = this.getDistortionCurve(tierIdx >= 4 ? 48 : 26);
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(135 * ratio, now);
    osc.frequency.exponentialRampToValueAtTime(52 * Math.pow(ratio, 0.7), now + 0.17);
    g.gain.setValueAtTime(tierIdx >= 4 ? 0.52 : 0.38, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.connect(shaper);
    shaper.connect(g);
    g.connect(out);
    osc.start(now);
    osc.stop(now + 0.22);

    // 2. Energy charge power-tone (gets richer for purple/gold/mythic)
    const root = 164.81 * ratio;
    const mults = tierIdx >= 5 ? [1, 1.5, 2, 2.5] : tierIdx >= 4 ? [1, 1.5, 2] : tierIdx >= 3 ? [1, 1.5] : [1];
    mults.forEach((m, i) => {
      const o = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      const og = ctx.createGain();
      o.type = i === 0 ? 'sawtooth' : 'triangle';
      o.frequency.setValueAtTime(root * m, now);
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(900 + tierIdx * 750, now);
      lp.frequency.exponentialRampToValueAtTime(300 + tierIdx * 220, now + 0.22);
      og.gain.setValueAtTime((0.11 + tierIdx * 0.012) / (i + 1), now);
      og.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      o.connect(lp);
      lp.connect(og);
      og.connect(out);
      o.start(now);
      o.stop(now + 0.26);
    });
  }

  /** Crisp 3D card flip snap + final reveal accent */
  playCardFlip(rarity: Rarity) {
    const audio = this.getAudio();
    if (!audio) return;
    const { ctx, out } = audio;
    const now = ctx.currentTime;

    // 1. Crisp card flip "whoosh-snap"
    const snap = ctx.createBufferSource();
    snap.buffer = this.makeNoiseBuffer(ctx, 0.08);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2200, now);
    bp.frequency.exponentialRampToValueAtTime(900, now + 0.07);
    bp.Q.setValueAtTime(1.4, now);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.24, now);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
    snap.connect(bp);
    bp.connect(sg);
    sg.connect(out);
    snap.start(now);
    snap.stop(now + 0.085);

    // 2. Final reveal boom for Gold / Mythic
    if (rarity === 'legendary' || rarity === 'mythic') {
      const isMythic = rarity === 'mythic';
      const notes = isMythic ? [523.25, 783.99, 1046.5, 1318.51, 1567.98] : [392, 587.33, 783.99, 987.77];
      notes.forEach((f, idx) => {
        const o = ctx.createOscillator();
        const lp = ctx.createBiquadFilter();
        const g = ctx.createGain();
        o.type = idx % 2 === 0 ? 'sawtooth' : 'triangle';
        o.frequency.setValueAtTime(f, now);
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(5200, now);
        lp.frequency.exponentialRampToValueAtTime(900, now + 0.45);
        g.gain.setValueAtTime(isMythic ? 0.13 : 0.1, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
        o.connect(lp);
        lp.connect(g);
        g.connect(out);
        o.start(now);
        o.stop(now + 0.5);
      });

      const sub = ctx.createOscillator();
      const subG = ctx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(175, now);
      sub.frequency.exponentialRampToValueAtTime(32, now + 0.36);
      subG.gain.setValueAtTime(isMythic ? 0.65 : 0.45, now);
      subG.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      sub.connect(subG);
      subG.connect(out);
      sub.start(now);
      sub.stop(now + 0.42);
    }
  }

  /** Foil pack rip "TSHHH—" followed by a solid bass drop "DONG!" */
  playPackRip(bestRarity: Rarity) {
    const audio = this.getAudio();
    if (!audio) return;
    const { ctx, out } = audio;
    const now = ctx.currentTime;

    const tear = ctx.createBufferSource();
    tear.buffer = this.makeNoiseBuffer(ctx, 0.16);
    const hp = ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.setValueAtTime(1800, now);
    hp.frequency.exponentialRampToValueAtTime(5200, now + 0.14);
    hp.Q.setValueAtTime(1.2, now);

    const tearGain = ctx.createGain();
    tearGain.gain.setValueAtTime(0.24, now);
    tearGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    tear.connect(hp);
    hp.connect(tearGain);
    tearGain.connect(out);
    tear.start(now);
    tear.stop(now + 0.16);

    const isHigh = bestRarity === 'epic' || bestRarity === 'legendary' || bestRarity === 'mythic';
    const dropTime = now + 0.09;
    const sub = ctx.createOscillator();
    const g = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(isHigh ? 160 : 120, dropTime);
    sub.frequency.exponentialRampToValueAtTime(36, dropTime + (isHigh ? 0.3 : 0.16));
    g.gain.setValueAtTime(isHigh ? 0.55 : 0.35, dropTime);
    g.gain.exponentialRampToValueAtTime(0.001, dropTime + (isHigh ? 0.34 : 0.18));
    sub.connect(g);
    g.connect(out);
    sub.start(dropTime);
    sub.stop(dropTime + 0.36);

    if (isHigh) {
      const chord =
        bestRarity === 'mythic'
          ? [261.63, 392, 523.25, 659.25, 783.99]
          : bestRarity === 'legendary'
            ? [261.63, 392, 523.25, 659.25]
            : [261.63, 392, 523.25];
      chord.forEach((f) => {
        const o = ctx.createOscillator();
        const lp = ctx.createBiquadFilter();
        const og = ctx.createGain();
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(f, dropTime);
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(2800, dropTime);
        lp.frequency.exponentialRampToValueAtTime(450, dropTime + 0.42);
        og.gain.setValueAtTime(0.11, dropTime);
        og.gain.exponentialRampToValueAtTime(0.001, dropTime + 0.45);
        o.connect(lp);
        lp.connect(og);
        og.connect(out);
        o.start(dropTime);
        o.stop(dropTime + 0.46);
      });
    }
  }

  playUpgrade() {
    const audio = this.getAudio();
    if (!audio) return;
    const { ctx, out } = audio;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(360, now + 0.08);
    g.gain.setValueAtTime(0.28, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.connect(g);
    g.connect(out);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  /** Crisp cascading "clatter/pop" shower when packs burst out of the Boss! */
  playPackBurst(count: number, hasHighTier: boolean) {
    const audio = this.getAudio();
    if (!audio) return;
    const { ctx, out } = audio;
    const now = ctx.currentTime;
    const pops = Math.min(8, Math.max(2, count));
    for (let i = 0; i < pops; i++) {
      const t = now + i * 0.055;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      const base = hasHighTier ? 520 : 380;
      osc.frequency.setValueAtTime(base + i * 55, t);
      osc.frequency.exponentialRampToValueAtTime((base + i * 55) * 1.35, t + 0.06);
      g.gain.setValueAtTime(0.14, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
      osc.connect(g);
      g.connect(out);
      osc.start(t);
      osc.stop(t + 0.1);
    }
  }

  /** Heavy descending "womp-womp / slam" defeat sound when kicked out of the table */
  playDefeat() {
    const audio = this.getAudio();
    if (!audio) return;
    const { ctx, out } = audio;
    const now = ctx.currentTime;
    [220, 196, 164.81, 110].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      const g = ctx.createGain();
      const t = now + i * 0.14;
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.88, t + 0.22);
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(900, t);
      lp.frequency.exponentialRampToValueAtTime(180, t + 0.24);
      g.gain.setValueAtTime(0.18, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
      osc.connect(lp);
      lp.connect(g);
      g.connect(out);
      osc.start(t);
      osc.stop(t + 0.28);
    });
  }

  playBossBreak() {
    const audio = this.getAudio();
    if (!audio) return;
    const { ctx, out } = audio;
    const now = ctx.currentTime;
    const shatter = ctx.createBufferSource();
    shatter.buffer = this.makeNoiseBuffer(ctx, 0.35);
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(1600, now);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.32, now);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
    shatter.connect(hp);
    hp.connect(sg);
    sg.connect(out);
    shatter.start(now);
    shatter.stop(now + 0.36);

    [261.63, 392, 523.25, 783.99, 1046.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      const g = ctx.createGain();
      const t = now + i * 0.04;
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t);
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(3600, t);
      lp.frequency.exponentialRampToValueAtTime(600, t + 0.55);
      g.gain.setValueAtTime(0.13, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
      osc.connect(lp);
      lp.connect(g);
      g.connect(out);
      osc.start(t);
      osc.stop(t + 0.62);
    });
  }
}

export const soundFX = new SoundFX();
