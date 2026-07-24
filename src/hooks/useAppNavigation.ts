import { useCallback, useState } from "react"

import type { Page } from "@/types/navigation"

const isPage = (page: string): page is Page =>
  ["home", "assessment", "results", "staff", "profile", "alerts", "reports"].includes(page)

export function useAppNavigation(initialPage: Page = "home") {
  const [page, setPage] = useState<Page>(initialPage)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showAssessmentToast, setShowAssessmentToast] = useState(false)

  const navigate = useCallback((nextPage: string) => {
    if (!isPage(nextPage)) return

    setPage(nextPage)
    setSidebarOpen(false)

    if (nextPage === "assessment") {
      setShowAssessmentToast(true)
      window.setTimeout(() => setShowAssessmentToast(false), 3000)
    }
  }, [])

  return {
    navigate,
    page,
    setSidebarOpen,
    showAssessmentToast,
    sidebarOpen,
  }
}
