class SoundManager {
  private ctx: AudioContext | null = null;
  private bgmOsc: OscillatorNode | null = null;
  private bgmGain: GainNode | null = null;
  
  private masterVolume = 0.8;
  private sfxVolume = 0.9;
  private musicVolume = 0.6;

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  setVolumes(master: number, music: number, sfx: number) {
    this.masterVolume = master;
    this.musicVolume = music;
    this.sfxVolume = sfx;
    if (this.bgmGain && this.ctx) {
      this.bgmGain.gain.setTargetAtTime(this.musicVolume * this.masterVolume * 0.1, this.ctx.currentTime, 0.5);
    }
  }

  private playTone(freq: number, type: OscillatorType, duration: number, volFactor = 1, slideToFreq?: number) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    if (slideToFreq) {
      osc.frequency.exponentialRampToValueAtTime(slideToFreq, this.ctx.currentTime + duration);
    }

    const maxGain = this.sfxVolume * this.masterVolume * volFactor;
    gain.gain.setValueAtTime(0, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(maxGain, this.ctx.currentTime + duration * 0.1);
    gain.gain.setValueAtTime(maxGain, this.ctx.currentTime + duration * 0.8);
    gain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }

  playUIHover() {
    this.playTone(440, 'sine', 0.05, 0.1);
  }

  playUIClick() {
    this.playTone(880, 'sine', 0.1, 0.15);
  }

  playSwordSwing() {
    this.playTone(200, 'sawtooth', 0.2, 0.2, 50);
  }

  playMagicSpell() {
    this.playTone(600, 'sine', 0.5, 0.3, 1200);
  }

  playHeal() {
    this.playTone(400, 'triangle', 0.6, 0.3, 800);
    setTimeout(() => this.playTone(600, 'sine', 0.4, 0.2, 1000), 200);
  }

  playBuff() {
    this.playTone(300, 'square', 0.4, 0.2, 600);
  }

  playError() {
    this.playTone(150, 'square', 0.3, 0.2);
  }

  startBGM() {
    this.init();
    if (!this.ctx || this.bgmOsc) return;

    this.bgmOsc = this.ctx.createOscillator();
    this.bgmGain = this.ctx.createGain();

    this.bgmOsc.type = 'triangle';
    this.bgmOsc.frequency.setValueAtTime(110, this.ctx.currentTime); // A2 drone

    // slow frequency modulation for an eerie/ambient feel
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.1;
    lfoGain.gain.value = 2; // frequency variation
    lfo.connect(lfoGain);
    lfoGain.connect(this.bgmOsc.frequency);
    lfo.start();

    this.bgmGain.gain.setValueAtTime(0, this.ctx.currentTime);
    this.bgmGain.gain.linearRampToValueAtTime(this.musicVolume * this.masterVolume * 0.1, this.ctx.currentTime + 2);

    this.bgmOsc.connect(this.bgmGain);
    this.bgmGain.connect(this.ctx.destination);
    
    this.bgmOsc.start();
  }

  stopBGM() {
    if (this.bgmOsc && this.bgmGain && this.ctx) {
      this.bgmGain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 1);
      setTimeout(() => {
        if (this.bgmOsc) {
          this.bgmOsc.stop();
          this.bgmOsc.disconnect();
          this.bgmOsc = null;
        }
      }, 1000);
    }
  }
}

export const soundManager = new SoundManager();
