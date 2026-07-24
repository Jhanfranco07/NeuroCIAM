import { Accessibility, Bell, Menu, Search, X } from "lucide-react"

import type { NavigateHandler, PageMeta } from "@/types/navigation"

interface TopNavbarProps {
  currentPage: PageMeta
  sidebarOpen: boolean
  onNavigate: NavigateHandler
  onToggleSidebar: () => void
}

export default function TopNavbar({
  currentPage,
  onNavigate,
  onToggleSidebar,
  sidebarOpen,
}: TopNavbarProps) {
  return (
    <header className="top-navbar">
      <button onClick={onToggleSidebar} className="mobile-menu-btn nav-icon-button">
        {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1, minWidth: 0 }}>
        <span style={{ fontSize: 13, color: "var(--muted-foreground)", fontWeight: 500 }}>NeuroCIAM</span>
        <span style={{ color: "var(--border)", fontSize: 16 }}>/</span>
        <span className="breadcrumb-current">{currentPage.title}</span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
        <div className="top-search">
          <Search size={16} color="var(--muted-foreground)" className="top-search-icon" />
          <input className="input-field top-search-input" placeholder="Buscar..." />
        </div>
        <button className="btn-ghost nav-icon-button" onClick={() => onNavigate("alerts")}>
          <Bell size={18} />
          <span className="notification-dot" />
        </button>
        <div className="avatar-chip">RE</div>
      </div>
    </header>
  )
}
