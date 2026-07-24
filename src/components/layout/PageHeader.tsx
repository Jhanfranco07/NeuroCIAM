import { Users, Zap } from "lucide-react"

import type { NavigateHandler, Page, PageMeta } from "@/types/navigation"

interface PageHeaderProps {
  currentPage: PageMeta
  page: Page
  onNavigate: NavigateHandler
}

export default function PageHeader({ currentPage, onNavigate, page }: PageHeaderProps) {
  return (
    <div className="page-header">
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
        <div>
          <h1 className="page-title">{currentPage.title}</h1>
          <p className="page-subtitle">{currentPage.subtitle}</p>
        </div>
        {page === "home" && (
          <button className="btn-primary" onClick={() => onNavigate("assessment")}>
            <Zap size={18} />
            Iniciar Evaluación Rápida
          </button>
        )}
        {page === "staff" && (
          <button className="btn-primary">
            <Users size={18} />
            Agregar Paciente
          </button>
        )}
      </div>
    </div>
  )
}
