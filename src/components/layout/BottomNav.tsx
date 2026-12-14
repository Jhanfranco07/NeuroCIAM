import { Menu, X } from "lucide-react"

import { personItems } from "@/lib/navigation"
import type { NavigateHandler, Page } from "@/types/navigation"

interface BottomNavProps {
  activePage: Page
  menuOpen: boolean
  onMenu: () => void
  onNavigate: NavigateHandler
}

/** En el celular, lo más usado queda siempre a la mano. */
export default function BottomNav({ activePage, menuOpen, onMenu, onNavigate }: BottomNavProps) {
  return (
    <nav className="bottom-nav" aria-label="Accesos rápidos">
      {personItems.slice(0, 3).map((item) => (
        <button key={item.id} aria-current={activePage === item.id ? "page" : undefined} onClick={() => onNavigate(item.id)}>
          <item.icon aria-hidden="true" />
          {item.id === "results" ? "Resultados" : item.label}
        </button>
      ))}
      <button aria-expanded={menuOpen} aria-controls="menu" onClick={onMenu}>
        {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        {menuOpen ? "Cerrar" : "Menú"}
      </button>
    </nav>
  )
}
