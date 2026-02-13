// lib/sound-manager.ts
import { Howl } from 'howler'

class SoundManager {
  private sounds: Map<string, Howl> = new Map()
  private enabled: boolean = true

  constructor() {
    this.loadSounds()
  }

  private loadSounds() {
    // Typing sounds
    this.sounds.set('keypress', new Howl({
      src: ['/sounds/keypress.mp3'],
      volume: 0.3,
      sprite: {
        key: [0, 100]
      }
    }))

    this.sounds.set('correct', new Howl({
      src: ['/sounds/correct.mp3'],
      volume: 0.5,
    }))

    this.sounds.set('wrong', new Howl({
      src: ['/sounds/wrong.mp3'],
      volume: 0.4,
    }))

    this.sounds.set('finish', new Howl({
      src: ['/sounds/finish.mp3'],
      volume: 0.6,
    }))

    this.sounds.set('countdown', new Howl({
      src: ['/sounds/countdown.mp3'],
      volume: 0.5,
    }))

    this.sounds.set('engine', new Howl({
      src: ['/sounds/engine.mp3'],
      volume: 0.3,
      loop: true,
    }))
  }

  play(soundName: string) {
    if (!this.enabled) return
    const sound = this.sounds.get(soundName)
    sound?.play()
  }

  stop(soundName: string) {
    const sound = this.sounds.get(soundName)
    sound?.stop()
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled
    if (!enabled) {
      this.sounds.forEach(sound => sound.stop())
    }
  }

  playEngine() {
    if (this.enabled) {
      this.sounds.get('engine')?.play()
    }
  }

  stopEngine() {
    this.sounds.get('engine')?.stop()
  }
}

export const soundManager = new SoundManager()