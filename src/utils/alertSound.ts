let audio: HTMLAudioElement | null = null

export function playAlertSound() {
  if (!audio) {
    audio = new Audio("/alert.mp3") // public/alert.mp3
    audio.loop = true
  }
  audio.play().catch(() => {})
}

export function stopAlertSound() {
  if (audio) {
    audio.pause()
    audio.currentTime = 0
  }
}
