import { ALargeSmall, Contrast, Volume2 } from "lucide-react"

import { usePreferences } from "@/app/PreferencesContext"
import { voiceAvailable } from "@/lib/voice"

const options = [
  { key: "largeText", icon: ALargeSmall, title: "Texto grande", text: "Agranda las letras y los botones." },
  { key: "highContrast", icon: Contrast, title: "Alto contraste", text: "Fondo negro, letras claras y bordes marcados." },
  { key: "voiceGuide", icon: Volume2, title: "Guía de voz", text: "Lee en voz alta cada pantalla y cada pregunta." },
] as const

/** Los mismos interruptores en la portada y en el panel: el cambio se ve al instante. */
export default function Switches() {
  const preferences = usePreferences()
  return (
    <div className="switches">
      {options.map(({ key, icon: Icon, title, text }) => {
        const unavailable = key === "voiceGuide" && !voiceAvailable()
        return (
          <button key={key} role="switch" aria-checked={preferences[key]} disabled={unavailable} onClick={() => preferences.toggle(key)}>
            <Icon aria-hidden="true" />
            <span><strong>{title}</strong>{unavailable ? "Este navegador no tiene voz." : text}</span>
            <i aria-hidden="true" />
          </button>
        )
      })}
    </div>
  )
}
