import { lazy, Suspense } from "react"

import { DemoProvider } from "@/app/DemoContext"
import { PreferencesProvider } from "@/app/PreferencesContext"
import LoadingState from "@/components/feedback/LoadingState"
import { useAppNavigation } from "@/hooks/useAppNavigation"

const AppShell = lazy(() => import("@/app/AppShell"))
const LandingPage = lazy(() => import("@/features/landing/LandingPage"))

export default function App() {
  const { page, detail, navigate } = useAppNavigation()

  return (
    <PreferencesProvider>
      <DemoProvider>
        <Suspense fallback={<LoadingState />}>
          {page === "landing" ? <LandingPage onNavigate={navigate} /> : <AppShell page={page} detail={detail} onNavigate={navigate} />}
        </Suspense>
      </DemoProvider>
    </PreferencesProvider>
  )
}
