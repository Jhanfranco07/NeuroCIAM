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

export default function AppShell() {
  const { navigate, page, setSidebarOpen, showAssessmentToast, sidebarOpen } = useAppNavigation()
  const currentPage = pageTitles[page]

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--background)" }}>
      <Sidebar
        activePage={page}
        onClose={() => setSidebarOpen(false)}
        onNavigate={navigate}
        open={sidebarOpen}
      />

      <div className="main-content">
        <TopNavbar
          currentPage={currentPage}
          onNavigate={navigate}
          onToggleSidebar={() => setSidebarOpen((open) => !open)}
          sidebarOpen={sidebarOpen}
        />

        <PageHeader currentPage={currentPage} onNavigate={navigate} page={page} />

        <main style={{ flex: 1 }}>
          <Suspense fallback={<LoadingState />}>{renderPage(page, navigate)}</Suspense>
        </main>

        <AppFooter />
      </div>

      {showAssessmentToast && <AssessmentToast />}
    </div>
  )
}

function renderPage(page: string, navigate: (page: string) => void) {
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
    default:
      return <HomePage onNavigate={navigate} />
  }
}
