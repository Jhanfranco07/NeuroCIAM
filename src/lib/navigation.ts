import { Accessibility, Bell, ChartNoAxesColumn, ClipboardList, Home, Puzzle, SlidersHorizontal, User, Users } from "lucide-react"

import type { NavigationItem, Page, PageMeta } from "@/types/navigation"

export const personItems: NavigationItem[] = [
  { id: "home", label: "Inicio", icon: Home },
  { id: "assessment", label: "Actividades", icon: Puzzle },
  { id: "results", label: "Mis resultados", icon: ClipboardList },
  { id: "profile", label: "Mi perfil", icon: User },
  { id: "accessibility", label: "Accesibilidad", icon: Accessibility },
]

export const staffItems: NavigationItem[] = [
  { id: "staff", label: "Personas a cargo", icon: Users },
  { id: "alerts", label: "Alertas", icon: Bell },
  { id: "reports", label: "Reportes", icon: ChartNoAxesColumn },
  { id: "settings", label: "Ajustes de juegos", icon: SlidersHorizontal },
]

export const navItems = [...personItems, ...staffItems]

export const pageTitles: Record<Page, PageMeta> = {
  home: { title: "Inicio", subtitle: "Su día en el CIAM Cusco" },
  assessment: { title: "Actividades", subtitle: "Elija una para empezar. No hay apuro." },
  results: { title: "Mis resultados", subtitle: "Cómo le ha ido en sus evaluaciones" },
  staff: { title: "Personas a cargo", subtitle: "Seguimiento de las personas mayores registradas en el CIAM" },
  profile: { title: "Perfil", subtitle: "Datos, evaluaciones y plan de actividades" },
  alerts: { title: "Alertas", subtitle: "Cambios en los puntajes que conviene revisar en persona" },
  reports: { title: "Reportes", subtitle: "Resumen del centro para descargar o imprimir" },
  accessibility: { title: "Accesibilidad", subtitle: "Ajuste la pantalla para verla y usarla con comodidad" },
  settings: { title: "Ajustes de juegos", subtitle: "Tiempo y contenido de cada nivel" },
}
