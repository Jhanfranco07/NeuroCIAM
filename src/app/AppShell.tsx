import { lazy, Suspense } from "react"

import AssessmentToast from "@/components/feedback/AssessmentToast"
import LoadingState from "@/components/feedback/LoadingState"
import AppFooter from "@/components/layout/AppFooter"
import PageHeader from "@/components/layout/PageHeader"
import Sidebar from "@/components/layout/Sidebar"
import TopNavbar from "@/components/layout/TopNavbar"
import { useAppNavigation } from "@/hooks/useAppNavigation"
import { pageTitles } from "@/lib/navigation"

const HomePage = lazy(() => import("@/features/dashboard/HomePage"))
const AssessmentPage = lazy(() => import("@/features/assessments/AssessmentPage"))
const ResultsPage = lazy(() => import("@/features/results/ResultsPage"))
const StaffDashboardPage = lazy(() => import("@/features/staff/StaffDashboardPage"))
const ProfilePage = lazy(() => import("@/features/profile/ProfilePage"))
const AlertsPage = lazy(() => import("@/features/alerts/AlertsPage"))
const ReportsPage = lazy(() => import("@/features/reports/ReportsPage"))
const AccessibilityPage = lazy(() => import("@/features/accessibility/AccessibilityPage"))
const SettingsPage = lazy(() => import("@/features/settings/SettingsPage"))

export default function AppShell() {
  const {
    navigate,
    page,
    setSidebarOpen,
    showAssessmentToast,
    sidebarOpen,
    largeText,
    highContrast,
    voiceGuide,
    toggleLargeText,
    toggleHighContrast,
    toggleVoiceGuide,
  } = useAppNavigation()
  const currentPage = pageTitles[page]

  return (
    <div className={`app-shell ${sidebarOpen ? "sidebar-open" : ""} ${largeText ? "large-text" : ""} ${highContrast ? "high-contrast" : ""}`} style={{ display: "flex", minHeight: "100vh", background: "var(--background)" }}>
      <Sidebar
        activePage={page}
        onClose={() => setSidebarOpen(false)}
        onNavigate={navigate}
        open={sidebarOpen}
      />

      <div className={`main-content ${sidebarOpen ? "sidebar-open" : ""}`}>
        <TopNavbar
          currentPage={currentPage}
          onNavigate={navigate}
          onToggleSidebar={() => setSidebarOpen((open) => !open)}
          sidebarOpen={sidebarOpen}
        />

        <PageHeader currentPage={currentPage} onNavigate={navigate} page={page} />

        <main style={{ flex: 1 }}>
          <Suspense fallback={<LoadingState />}>{renderPage(page, navigate, largeText, highContrast, voiceGuide, toggleLargeText, toggleHighContrast, toggleVoiceGuide)}</Suspense>
        </main>

        <AppFooter onNavigate={navigate} />
      </div>

      {showAssessmentToast && <AssessmentToast />}
    </div>
  )
}

function renderPage(
  page: string,
  navigate: (page: string) => void,
  largeText: boolean,
  highContrast: boolean,
  voiceGuide: boolean,
  toggleLargeText: () => void,
  toggleHighContrast: () => void,
  toggleVoiceGuide: () => void,
) {
  switch (page) {
    case "home":
      return <HomePage onNavigate={navigate} />
    case "assessment":
      return <AssessmentPage onNavigate={navigate} />
    case "results":
      return <ResultsPage onNavigate={navigate} />
    case "staff":
      return <StaffDashboardPage onNavigate={navigate} />
    case "profile":
      return <ProfilePage />
    case "alerts":
      return <AlertsPage />
    case "reports":
      return <ReportsPage />
    case "accessibility":
      return (
        <AccessibilityPage
          onNavigate={navigate}
          largeText={largeText}
          highContrast={highContrast}
          voiceGuide={voiceGuide}
          onToggleLargeText={toggleLargeText}
          onToggleHighContrast={toggleHighContrast}
          onToggleVoiceGuide={toggleVoiceGuide}
        />
      )
    case "settings":
      return <SettingsPage />
    default:
      return <HomePage onNavigate={navigate} />
  }
}
