import { LogOut } from "lucide-react"
import { useEffect } from "react"

import { useDemo } from "@/app/DemoContext"
import Logo from "@/components/ui/Logo"
import Portrait from "@/components/ui/Portrait"
import { people } from "@/data/demo"
import { personItems, staffItems } from "@/lib/navigation"
import type { NavigateHandler, NavigationItem, Page } from "@/types/navigation"

interface SidebarProps {
  activePage: Page
  open: boolean
  onClose: () => void
  onNavigate: NavigateHandler
}

export default function Sidebar({ activePage, open, onClose, onNavigate }: SidebarProps) {
  const { openAlerts } = useDemo()

  useEffect(() => {
    if (!open) return
    const close = (event: KeyboardEvent) => event.key === "Escape" && onClose()
    window.addEventListener("keydown", close)
    return () => window.removeEventListener("keydown", close)
  }, [open, onClose])

  const link = (item: NavigationItem) => (
    <li key={item.id}>
      <button aria-current={activePage === item.id ? "page" : undefined} onClick={() => { onNavigate(item.id); onClose() }}>
        <item.icon aria-hidden="true" />
        {item.label}
        {item.id === "alerts" && openAlerts > 0 && <span className="count">{openAlerts}<span className="sr-only"> abiertas</span></span>}
      </button>
    </li>
  )

  return (
    <>
      {open && <div className="scrim" onClick={onClose} />}
      <aside id="menu" className={`sidebar ${open ? "open" : ""}`}>
        <button className="sidebar-brand" onClick={() => onNavigate("landing")} aria-label="NeuroCIAM, ir a la portada">
          <Logo />
        </button>
        <nav aria-label="Principal">
          <div className="sidebar-person">
            <Portrait person={people[0]} />
            <p>Rosa Mamani<small>Participante</small></p>
          </div>
          <ul>{personItems.map(link)}</ul>
          <p className="sidebar-group">Equipo del CIAM</p>
          <ul>{staffItems.map(link)}</ul>
        </nav>
        <button className="sidebar-exit" onClick={() => onNavigate("landing")}>
          <LogOut aria-hidden="true" />
          Salir a la portada
        </button>
      </aside>
    </>
  )
}
