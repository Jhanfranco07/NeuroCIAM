import { Check, ChevronDown, RotateCcw } from "lucide-react"
import { useState } from "react"

import { useDemo } from "@/app/DemoContext"
import Portrait from "@/components/ui/Portrait"
import Tag, { priorityTone } from "@/components/ui/Tag"
import { alerts, type Priority } from "@/data/demo"
import { image } from "@/lib/assets"
import type { NavigateHandler } from "@/types/navigation"

type Filter = "Abiertas" | Priority | "Atendidas"

export default function AlertsPage({ onNavigate }: { onNavigate: NavigateHandler }) {
  const { people, attended, toggleAttended } = useDemo()
  const [filter, setFilter] = useState<Filter>("Abiertas")
  const [openId, setOpenId] = useState<number | null>(alerts[0].id)

  const isDone = (id: number) => attended.includes(id)
  const select = (value: Filter) =>
    alerts.filter((alert) => (value === "Atendidas" ? isDone(alert.id) : !isDone(alert.id) && (value === "Abiertas" || alert.priority === value)))
  const visible = select(filter)

  return (
    <>
      <div className="segments" role="group" aria-label="Filtrar alertas">
        {(["Abiertas", "Alta", "Media", "Baja", "Atendidas"] as const).map((item) => (
          <button key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}<b>{select(item).length}</b></button>
        ))}
      </div>

      {visible.length === 0 && (
        <div className="empty">
          <img src={image("obj-sol")} alt="" width={440} height={440} />
          <div>
            <h2>{filter === "Atendidas" ? "Aún no marcó ninguna como atendida" : "No quedan alertas aquí"}</h2>
            <p>{filter === "Atendidas" ? "Cuando atienda una alerta aparecerá en esta lista." : "Puede revisar las atendidas o volver más tarde."}</p>
          </div>
        </div>
      )}

      <ul className="alerts">
        {visible.map((alert) => {
          const person = people.find((item) => item.id === alert.personId)!
          const open = openId === alert.id
          return (
            <li key={alert.id} className={`alert alert-${priorityTone[alert.priority]}`}>
              <button className="alert-head" aria-expanded={open} aria-controls={`alerta-${alert.id}`} onClick={() => setOpenId(open ? null : alert.id)}>
                <Portrait person={person} size="medium" />
                <span className="alert-text">
                  <strong>{alert.title}</strong>
                  <span>{person.name}, {person.age} años</span>
                  <small>{alert.time}{alert.unread && !isDone(alert.id) && <em>Nueva</em>}</small>
                </span>
                <Tag tone={priorityTone[alert.priority]}>{alert.priority}</Tag>
                <ChevronDown className="chevron" aria-hidden="true" />
              </button>
              <div id={`alerta-${alert.id}`} className="alert-body" hidden={!open}>
                <p>{alert.detail}</p>
                <h3>Qué puede hacer</h3>
                <p>{alert.suggestion}</p>
                <div className="actions">
                  <button className="button" onClick={() => toggleAttended(alert.id)}>
                    {isDone(alert.id) ? <><RotateCcw aria-hidden="true" />Volver a abrir</> : <><Check aria-hidden="true" />Marcar atendida</>}
                  </button>
                  <button className="button button-quiet" onClick={() => onNavigate("profile", person.id)}>Ver perfil</button>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </>
  )
}
