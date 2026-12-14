import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"

import { speak, stopSpeaking } from "@/lib/voice"

export interface Preferences {
  largeText: boolean
  highContrast: boolean
  voiceGuide: boolean
}

interface PreferencesValue extends Preferences {
  toggle: (key: keyof Preferences) => void
  /** Lee el texto en voz alta solo si la guía de voz está activa. */
  say: (text: string) => void
}

const STORAGE_KEY = "neurociam-preferencias"
const initial: Preferences = { largeText: false, highContrast: false, voiceGuide: false }

function load(): Preferences {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}")
    return {
      largeText: stored?.largeText === true,
      highContrast: stored?.highContrast === true,
      voiceGuide: stored?.voiceGuide === true,
    }
  } catch {
    return initial
  }
}

const PreferencesContext = createContext<PreferencesValue | null>(null)

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState(load)

  useEffect(() => {
    const { classList } = document.documentElement
    classList.toggle("large-text", preferences.largeText)
    classList.toggle("high-contrast", preferences.highContrast)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences))
    } catch {
      // Sin almacenamiento, la preferencia dura lo que dure la visita.
    }
  }, [preferences])

  const toggle = useCallback((key: keyof Preferences) => {
    setPreferences((current) => ({ ...current, [key]: !current[key] }))
  }, [])

  const { voiceGuide } = preferences
  useEffect(() => {
    if (!voiceGuide) return
    speak("Guía de voz activada. Le leeré las instrucciones de cada pantalla.")
    return stopSpeaking
  }, [voiceGuide])

  const say = useCallback((text: string) => {
    if (voiceGuide) speak(text)
  }, [voiceGuide])

  const value = useMemo(() => ({ ...preferences, toggle, say }), [preferences, toggle, say])
  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>
}

export function usePreferences() {
  const value = useContext(PreferencesContext)
  if (!value) throw new Error("usePreferences necesita PreferencesProvider")
  return value
}
