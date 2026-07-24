interface AppFooterProps {
  onNavigate: (page: string) => void
}

export default function AppFooter({ onNavigate }: AppFooterProps) {
  return (
    <footer className="app-footer">
      <p style={{ fontSize: 13, color: "var(--muted-foreground)", margin: 0 }}>
        © 2026 NeuroCIAM - Centro Integral de Atención al Adulto Mayor
      </p>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
        {["Privacidad", "Ayuda", "Accesibilidad"].map((label) => (
          label === "Accesibilidad" ? (
            <button
              key={label}
              onClick={() => onNavigate("accessibility")}
              style={{
                fontSize: 13,
                color: "var(--primary)",
                cursor: "pointer",
                border: "none",
                background: "transparent",
                padding: 0,
              }}
            >
              {label}
            </button>
          ) : (
            <span key={label} style={{ fontSize: 13, color: "var(--muted-foreground)", cursor: "pointer" }}>
              {label}
            </span>
          )
        ))}
      </div>
    </footer>
  )
}
