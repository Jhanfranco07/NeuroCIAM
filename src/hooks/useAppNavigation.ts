import { useCallback, useState } from "react"

import type { Page } from "@/types/navigation"

const isPage = (page: string): page is Page =>
  ["home", "assessment", "results", "staff", "profile", "alerts", "reports", "accessibility", "settings"].includes(page)

export function useAppNavigation(initialPage: Page = "home") {
  const [page, setPage] = useState<Page>(initialPage)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showAssessmentToast, setShowAssessmentToast] = useState(false)
  const [largeText, setLargeText] = useState(false)
  const [highContrast, setHighContrast] = useState(false)
  const [voiceGuide, setVoiceGuide] = useState(false)

  const navigate = useCallback((nextPage: string) => {
    if (!isPage(nextPage)) return

    setPage(nextPage)
    setSidebarOpen(false)

    if (nextPage === "assessment") {
      setShowAssessmentToast(true)
      window.setTimeout(() => setShowAssessmentToast(false), 3000)
    }
  }, [])

  const toggleLargeText = useCallback(() => {
    setLargeText((value) => !value)
  }, [])

  const toggleHighContrast = useCallback(() => {
    setHighContrast((value) => !value)
  }, [])

  const toggleVoiceGuide = useCallback(() => {
    setVoiceGuide((value) => !value)
  }, [])

  return {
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
  }
}
