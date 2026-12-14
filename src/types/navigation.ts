import type { LucideIcon } from "lucide-react"

export type Page =
  | "home"
  | "assessment"
  | "results"
  | "staff"
  | "profile"
  | "alerts"
  | "reports"
  | "accessibility"
  | "settings"

/** `detail` abre algo concreto dentro de la página: un juego o una persona. */
export type NavigateHandler = (page: Page | "landing", detail?: string) => void

export interface NavigationItem {
  id: Page
  label: string
  icon: LucideIcon
}

export interface PageMeta {
  title: string
  subtitle: string
}
