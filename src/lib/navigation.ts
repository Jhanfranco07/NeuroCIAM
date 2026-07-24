import {
  Bell,
  Brain,
  ClipboardList,
  FileText,
  Home,
  Settings,
  User,
  Users,
  Accessibility,
} from "lucide-react"

import type { NavigationItem, Page, PageMeta } from "@/types/navigation"

export const navItems: NavigationItem[] = [
  { id: "home", label: "Inicio", icon: Home },
  { id: "assessment", label: "Evaluación Cognitiva", icon: Brain },
  { id: "results", label: "Mis Resultados", icon: ClipboardList },
  { id: "staff", label: "Panel del Personal", icon: Users },
  { id: "profile", label: "Mi Perfil", icon: User },
  { id: "alerts", label: "Alertas", icon: Bell, badge: 4 },
  { id: "reports", label: "Reportes", icon: FileText },
  { id: "accessibility", label: "Accesibilidad", icon: Accessibility },
  { id: "settings", label: "Configuración de juegos", icon: Settings },
]

export const pageTitles: Record<Page, PageMeta> = {
  home: {
    title: "¡Buenos días, Rosa!",
    subtitle: "Centro Integral de Atención al Adulto Mayor - CIAM Cusco",
  },
  assessment: {
    title: "Evaluación Cognitiva",
    subtitle: "Seleccione una actividad para comenzar su evaluación",
  },
  results: {
    title: "Mis Resultados",
    subtitle: "Historial de evaluaciones y evolución cognitiva",
  },
  staff: {
    title: "Panel del Personal",
    subtitle: "Gestión y monitoreo de adultos mayores registrados",
  },
  profile: {
    title: "Mi Perfil",
    subtitle: "Rosa Elena Mamani Quispe - Adulto Mayor",
  },
  alerts: {
    title: "Sistema de Alertas",
    subtitle: "Detección automática de cambios en rendimiento cognitivo",
  },
  reports: {
    title: "Reportes",
    subtitle: "Dashboard ejecutivo y exportación de datos",
  },
  accessibility: {
    title: "Accesibilidad",
    subtitle: "Opciones grandes y claras para adultos mayores",
  },
  settings: {
    title: "Configuración de juegos",
    subtitle: "Duración y parámetros de cada nivel de evaluación",
  },
}
