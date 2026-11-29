// Web Audio API Festive Christmas Train Sound Synthesizer
// Zero external audio assets needed, instant playback on iPad & desktop!

class SoundEffects {
  constructor() {
    this.ctx = null
    this.enabled = true
  }

  initContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume()
    }
  }

  isMuted() {
    return localStorage.getItem('christmas-trains-muted') === 'true'
  }

  // Classic cheerful steam train whistle ("Choo-Choo!")
  playWhistle() {
    if (this.isMuted()) return
    try {
      this.initContext()
      if (!this.ctx) return

      const now = this.ctx.currentTime
      this.triggerWhistleNote(now, 0.28)
      this.triggerWhistleNote(now + 0.36, 0.55)
    } catch (e) {
      console.warn('Audio playback error:', e)
    }
  }

  triggerWhistleNote(startTime, duration) {
    const freqs = [587.33, 739.99, 880.0] // D5, F#5, A5 warm steam chord
    freqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()

      osc.type = idx === 0 ? 'triangle' : 'sine'
      osc.frequency.setValueAtTime(f, startTime)
      osc.frequency.exponentialRampToValueAtTime(f * 1.02, startTime + 0.05)
      osc.frequency.exponentialRampToValueAtTime(f, startTime + duration)

      gain.gain.setValueAtTime(0.001, startTime)
      gain.gain.linearRampToValueAtTime(0.12 / freqs.length, startTime + 0.04)
      gain.gain.setValueAtTime(0.12 / freqs.length, startTime + duration - 0.08)
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration)

      osc.connect(gain)
      gain.connect(this.ctx.destination)

      osc.start(startTime)
      osc.stop(startTime + duration)
    })
  }

  // Festive Jingle Bells melody burst!
  playJingleBells() {
    if (this.isMuted()) return
    try {
      this.initContext()
      if (!this.ctx) return

      const now = this.ctx.currentTime
      // E5, E5, E5 - E5, E5, E5 - E5, G5, C5, D5, E5!
      const melody = [
        { f: 659.25, t: 0.00, d: 0.14 },
        { f: 659.25, t: 0.16, d: 0.14 },
        { f: 659.25, t: 0.32, d: 0.26 },
        { f: 659.25, t: 0.62, d: 0.14 },
        { f: 783.99, t: 0.78, d: 0.14 },
        { f: 523.25, t: 0.94, d: 0.14 },
        { f: 587.33, t: 1.10, d: 0.14 },
        { f: 659.25, t: 1.26, d: 0.35 },
      ]

      melody.forEach(({ f, t, d }) => {
        // Bell fundamental + bright harmonic overtone
        [1, 2.01].forEach((mult, i) => {
          const osc = this.ctx.createOscillator()
          const gain = this.ctx.createGain()
          osc.type = 'sine'
          osc.frequency.setValueAtTime(f * mult, now + t)

          const peak = i === 0 ? 0.12 : 0.04
          gain.gain.setValueAtTime(0.001, now + t)
          gain.gain.linearRampToValueAtTime(peak, now + t + 0.015)
          gain.gain.exponentialRampToValueAtTime(0.0001, now + t + d + 0.12)

          osc.connect(gain)
          gain.connect(this.ctx.destination)
          osc.start(now + t)
          osc.stop(now + t + d + 0.14)
        })
      })
    } catch (e) {
      console.warn('Jingle audio error:', e)
    }
  }

  // Sparkling Polar Express silver sleigh bell chime!
  playSleighBell() {
    if (this.isMuted()) return
    try {
      this.initContext()
      if (!this.ctx) return

      const now = this.ctx.currentTime
      const notes = [1046.5, 1318.5, 1567.98, 2093.0] // C6, E6, G6, C7
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator()
        const gain = this.ctx.createGain()

        osc.type = 'sine'
        osc.frequency.setValueAtTime(freq, now + idx * 0.07)

        gain.gain.setValueAtTime(0.001, now + idx * 0.07)
        gain.gain.linearRampToValueAtTime(0.11, now + idx * 0.07 + 0.015)
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.07 + 0.45)

        osc.connect(gain)
        gain.connect(this.ctx.destination)
        osc.start(now + idx * 0.07)
        osc.stop(now + idx * 0.07 + 0.48)
      })
    } catch (e) {
      console.warn('Sleigh bell audio error:', e)
    }
  }

  // Happy discovery / celebration chime
  playSuccessChime() {
    if (this.isMuted()) return
    try {
      this.initContext()
      if (!this.ctx) return

      const now = this.ctx.currentTime
      const notes = [523.25, 659.25, 783.99, 1046.5] // C5, E5, G5, C6
      notes.forEach((freq, index) => {
        const osc = this.ctx.createOscillator()
        const gain = this.ctx.createGain()

        osc.type = 'sine'
        osc.frequency.setValueAtTime(freq, now + index * 0.08)

        gain.gain.setValueAtTime(0.001, now + index * 0.08)
        gain.gain.linearRampToValueAtTime(0.14, now + index * 0.08 + 0.02)
        gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.08 + 0.35)

        osc.connect(gain)
        gain.connect(this.ctx.destination)

        osc.start(now + index * 0.08)
        osc.stop(now + index * 0.08 + 0.35)
      })
    } catch (e) {
      console.warn('Audio error:', e)
    }
  }

  // Soft tactile click for buttons
  playClick() {
    if (this.isMuted()) return
    try {
      this.initContext()
      if (!this.ctx) return

      const now = this.ctx.currentTime
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(880, now)
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.045)

      gain.gain.setValueAtTime(0.09, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045)

      osc.connect(gain)
      gain.connect(this.ctx.destination)

      osc.start(now)
      osc.stop(now + 0.045)
    } catch (e) {
      console.warn('Audio error:', e)
    }
  }
}

export const soundFX = new SoundEffects()
