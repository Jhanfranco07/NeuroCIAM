import { useCallback, useEffect, useState } from "react"

import { pageTitles } from "@/lib/navigation"
import type { NavigateHandler, Page } from "@/types/navigation"

interface Route {
  page: Page | "landing"
  detail?: string
}

const isPage = (value: string): value is Page => Object.keys(pageTitles).includes(value)

/** Rutas en el hash: `#/` es la portada y `#/panel/<página>/<detalle>` el panel. */
function readRoute(): Route {
  const [area, page = "home", detail] = window.location.hash.replace(/^#\/?/, "").split("/")
  if (area !== "panel") return { page: "landing" }
  return isPage(page) ? { page, detail: detail || undefined } : { page: "home" }
}

export function useAppNavigation() {
  const [route, setRoute] = useState<Route>(readRoute)

  useEffect(() => {
    const update = () => {
      // Las anclas propias de una página («#contenido») no cambian de ruta.
      if (window.location.hash && !window.location.hash.startsWith("#/")) return
      setRoute(readRoute())
      window.scrollTo({ top: 0, behavior: "instant" })
    }
    window.addEventListener("hashchange", update)
    return () => window.removeEventListener("hashchange", update)
  }, [])

  const navigate = useCallback<NavigateHandler>((page, detail) => {
    window.location.hash = page === "landing" ? "/" : `/panel/${page}${detail ? `/${detail}` : ""}`
  }, [])

  return { ...route, navigate }
}
