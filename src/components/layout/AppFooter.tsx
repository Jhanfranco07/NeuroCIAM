import type { NavigateHandler } from "@/types/navigation"

export default function AppFooter({ onNavigate }: { onNavigate: NavigateHandler }) {
  return (
    <footer className="app-footer">
      <p>Demostración con personas y datos ficticios. Los puntajes son un apoyo para el equipo, no un diagnóstico.</p>
      <button className="link" onClick={() => onNavigate("accessibility")}>Accesibilidad</button>
    </footer>
  )
}
