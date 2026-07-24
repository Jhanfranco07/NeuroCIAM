import { Brain } from "lucide-react"

export default function AssessmentToast() {
  return (
    <div className="toast">
      <div className="toast-icon">
        <Brain size={18} color="#1A6EE3" />
      </div>
      <div>
        <p style={{ fontWeight: 700, fontSize: 15, margin: 0 }}>Evaluación iniciada</p>
        <p style={{ fontSize: 13, color: "var(--muted-foreground)", margin: "2px 0 0" }}>
          Sesión iniciada. ¡Mucho éxito, Rosa!
        </p>
      </div>
    </div>
  )
}
