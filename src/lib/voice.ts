/** Lee un texto en voz alta con la voz en español del dispositivo, si existe. */
export const voiceAvailable = () => typeof window !== "undefined" && "speechSynthesis" in window

export function speak(text: string) {
  if (!voiceAvailable()) return
  window.speechSynthesis.cancel()
  const message = new SpeechSynthesisUtterance(text)
  message.lang = "es-PE"
  message.rate = 0.92
  const voice = window.speechSynthesis.getVoices().find((item) => item.lang.toLowerCase().startsWith("es"))
  if (voice) message.voice = voice
  window.speechSynthesis.speak(message)
}

export const stopSpeaking = () => {
  if (voiceAvailable()) window.speechSynthesis.cancel()
}
