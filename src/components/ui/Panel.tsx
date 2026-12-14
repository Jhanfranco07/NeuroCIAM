import type { ReactNode } from "react"

interface PanelProps {
  title?: string
  note?: string
  action?: ReactNode
  className?: string
  children: ReactNode
}

export default function Panel({ title, note, action, className = "", children }: PanelProps) {
  return (
    <section className={`panel ${className}`}>
      {(title || action) && (
        <header className="panel-head">
          <div>
            {title && <h2>{title}</h2>}
            {note && <p>{note}</p>}
          </div>
          {action}
        </header>
      )}
      {children}
    </section>
  )
}
