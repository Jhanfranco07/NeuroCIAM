import { Brain, ChevronDown, LogOut, Settings } from "lucide-react"

import { navItems } from "@/lib/navigation"
import type { NavigateHandler, Page } from "@/types/navigation"

interface SidebarProps {
  activePage: Page
  open: boolean
  onClose: () => void
  onNavigate: NavigateHandler
}

export default function Sidebar({ activePage, open, onClose, onNavigate }: SidebarProps) {
  return (
    <>
      {open && <div onClick={onClose} className="mobile-overlay sidebar-overlay" />}

      <nav className={`sidebar ${open ? "open" : ""}`}>
        <div style={{ padding: "28px 24px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div className="brand-mark">
              <Brain size={24} color="white" />
            </div>
            <div>
              <p style={{ fontWeight: 800, fontSize: 18, color: "#FFFFFF", margin: 0 }}>
                NeuroCIAM
              </p>
              <p style={{ fontSize: 11, color: "#5A7089", margin: 0, fontWeight: 500 }}>
                Detección cognitiva
              </p>
            </div>
          </div>
        </div>

        <div className="sidebar-user-card">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div className="avatar-chip">RE</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p className="sidebar-user-name">Rosa E. Mamani</p>
              <p style={{ fontSize: 11, color: "#5A7089", margin: 0 }}>Adulto Mayor · CIAM</p>
            </div>
            <ChevronDown size={14} color="#5A7089" />
          </div>
        </div>

        <div style={{ flex: 1, padding: "8px 0", overflowY: "auto" }}>
          <SidebarSection title="Principal" items={navItems.slice(0, 3)} activePage={activePage} onNavigate={onNavigate} />
          <SidebarSection title="Gestión" items={navItems.slice(3)} activePage={activePage} onNavigate={onNavigate} />
        </div>

        <div style={{ padding: 12, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <button className="sidebar-nav-item" style={{ color: "#5A7089", gap: 10 }} onClick={() => onNavigate('settings')}>
            <Settings size={16} /> Preferencias
          </button>
          <button className="sidebar-nav-item" style={{ color: "#5A7089" }}>
            <LogOut size={16} /> Cerrar sesión
          </button>
        </div>
      </nav>
    </>
  )
}

function SidebarSection({
  activePage,
  items,
  onNavigate,
  title,
}: {
  activePage: Page
  items: typeof navItems
  onNavigate: NavigateHandler
  title: string
}) {
  return (
    <>
      <p className="sidebar-section-label">{title}</p>
      {items.map((item) => (
        <button
          key={item.id}
          className={`sidebar-nav-item ${activePage === item.id ? "active" : ""}`}
          onClick={() => onNavigate(item.id)}
        >
          <item.icon size={18} />
          <span>{item.label}</span>
          {item.badge && <span className="nav-badge">{item.badge}</span>}
        </button>
      ))}
    </>
  )
}
