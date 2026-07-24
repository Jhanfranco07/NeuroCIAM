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

export type NavigateHandler = (page: string) => void

export interface NavigationItem {
  id: Page
  label: string
  icon: LucideIcon
  badge?: number
}

export interface PageMeta {
  title: string
  subtitle: string
}
