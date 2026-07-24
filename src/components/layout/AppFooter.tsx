export default function AppFooter() {
  return (
    <footer className="app-footer">
      <p style={{ fontSize: 13, color: "var(--muted-foreground)", margin: 0 }}>
        © 2026 NeuroCIAM - Centro Integral de Atención al Adulto Mayor
      </p>
      <div style={{ display: "flex", gap: 16 }}>
        {["Privacidad", "Ayuda", "Accesibilidad"].map((label) => (
          <span key={label} style={{ fontSize: 13, color: "var(--muted-foreground)", cursor: "pointer" }}>
            {label}
          </span>
        ))}
      </div>
    </footer>
  )
}
