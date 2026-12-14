import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react"

import { usePreferences } from "@/app/PreferencesContext"
import LoadingState from "@/components/feedback/LoadingState"
import AppFooter from "@/components/layout/AppFooter"
import BottomNav from "@/components/layout/BottomNav"
import Sidebar from "@/components/layout/Sidebar"
import TopNavbar from "@/components/layout/TopNavbar"
import { pageTitles } from "@/lib/navigation"
import type { NavigateHandler, Page } from "@/types/navigation"

const HomePage = lazy(() => import("@/features/dashboard/HomePage"))
const AssessmentPage = lazy(() => import("@/features/assessments/AssessmentPage"))
const ResultsPage = lazy(() => import("@/features/results/ResultsPage"))
const StaffDashboardPage = lazy(() => import("@/features/staff/StaffDashboardPage"))
const ProfilePage = lazy(() => import("@/features/profile/ProfilePage"))
const AlertsPage = lazy(() => import("@/features/alerts/AlertsPage"))
const ReportsPage = lazy(() => import("@/features/reports/ReportsPage"))
const AccessibilityPage = lazy(() => import("@/features/accessibility/AccessibilityPage"))
const SettingsPage = lazy(() => import("@/features/settings/SettingsPage"))

interface AppShellProps {
  page: Page
  detail?: string
  onNavigate: NavigateHandler
}

export default function AppShell({ page, detail, onNavigate }: AppShellProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { say } = usePreferences()
  const main = useRef<HTMLElement>(null)
  const firstRender = useRef(true)
  // El perfil de otra persona pertenece a la sección del equipo.
  const section: Page = page === "profile" && detail && detail !== "rosa" ? "staff" : page
  const meta = pageTitles[page]

  useEffect(() => {
    document.title = `${meta.title} | NeuroCIAM`
    setMenuOpen(false)
    // Al cambiar de pantalla, el teclado y el lector continúan desde el contenido nuevo.
    if (firstRender.current) firstRender.current = false
    else main.current?.focus({ preventScroll: true })
  }, [page, detail, meta.title])

  useEffect(() => {
    say(`${meta.title}. ${meta.subtitle}`)
  }, [meta, say])

  return (
    <div className="app">
      <Sidebar activePage={section} open={menuOpen} onClose={() => setMenuOpen(false)} onNavigate={onNavigate} />
      <div className="app-main">
        <TopNavbar title={meta.title} onNavigate={onNavigate} />
        <main id="contenido" ref={main} tabIndex={-1}>
          {page !== "home" && (
            <header className="page-head">
              <h1>{meta.title}</h1>
              <p>{meta.subtitle}</p>
            </header>
          )}
          <Suspense fallback={<LoadingState />}>{pages[page](onNavigate, detail)}</Suspense>
        </main>
        <AppFooter onNavigate={onNavigate} />
      </div>
      <BottomNav activePage={section} menuOpen={menuOpen} onMenu={() => setMenuOpen((open) => !open)} onNavigate={onNavigate} />
    </div>
  )
}

const pages: Record<Page, (navigate: NavigateHandler, detail?: string) => ReactNode> = {
  home: (navigate) => <HomePage onNavigate={navigate} />,
  assessment: (navigate, detail) => <AssessmentPage key={detail ?? "lista"} gameId={detail} onNavigate={navigate} />,
  results: (navigate) => <ResultsPage onNavigate={navigate} />,
  staff: (navigate) => <StaffDashboardPage onNavigate={navigate} />,
  profile: (navigate, detail) => <ProfilePage personId={detail} onNavigate={navigate} />,
  alerts: (navigate) => <AlertsPage onNavigate={navigate} />,
  reports: () => <ReportsPage />,
  accessibility: () => <AccessibilityPage />,
  settings: () => <SettingsPage />,
}
