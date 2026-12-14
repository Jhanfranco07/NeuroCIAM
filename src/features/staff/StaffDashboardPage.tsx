import { ArrowDownRight, ArrowUpRight, Download, Plus, Search } from "lucide-react"
import { useRef, useState, type FormEvent } from "react"

import { useDemo } from "@/app/DemoContext"
import Figures from "@/components/ui/Figures"
import Panel from "@/components/ui/Panel"
import Portrait from "@/components/ui/Portrait"
import Tag, { riskTone } from "@/components/ui/Tag"
import { MonthBars } from "@/components/ui/charts"
import { currentScore, monthlyActivity, riskDistribution, trend, type RiskLabel } from "@/data/demo"
import { image } from "@/lib/assets"
import { downloadCsv } from "@/lib/csv"
import { matches } from "@/lib/text"
import type { NavigateHandler } from "@/types/navigation"

const riskOptions = ["Todos", "Ninguno", "Leve", "Moderado", "Alto"] as const

export default function StaffDashboardPage({ onNavigate }: { onNavigate: NavigateHandler }) {
  const { people, addPerson, openAlerts } = useDemo()
  const [search, setSearch] = useState("")
  const [risk, setRisk] = useState<RiskLabel | "Todos">("Todos")
  const [message, setMessage] = useState("")
  const dialog = useRef<HTMLDialogElement>(null)

  const visible = people.filter((person) => matches(person.name, search) && (risk === "Todos" || person.risk === risk))
  const added = people.filter((person) => person.evaluations === 0).length
  const clearFilters = () => {
    setSearch("")
    setRisk("Todos")
  }

  const exportList = () => {
    downloadCsv("personas-neurociam.csv", [
      ["Nombre", "Edad", "Distrito", "Última evaluación", "Puntaje", "Cambio", "Nivel de alerta"],
      ...visible.map((person) => [person.name, person.age, person.district, person.lastEvaluation ?? "Pendiente", currentScore(person) ?? "", trend(person), person.risk]),
    ])
    setMessage(`Se descargó la lista con ${visible.length} ${visible.length === 1 ? "persona" : "personas"}.`)
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get("name")).trim()
    if (!name) return
    addPerson(name, Number(data.get("age")), String(data.get("contact")).trim() || "sin registrar")
    setMessage(`${name} ya está en la lista.`)
    clearFilters()
    form.reset()
    dialog.current?.close()
  }

  return (
    <>
      <Figures
        items={[
          { label: "Personas registradas", value: 128 + added, note: "8 nuevas este mes" },
          { label: "Evaluaciones", value: 387, note: "en los últimos siete meses" },
          { label: "Alertas abiertas", value: openAlerts, note: "revise primero las altas" },
          { label: "Mejora promedio", value: "4,2", note: "puntos este mes" },
        ]}
      />

      <Panel
        title="Evaluadas recientemente"
        note={`${visible.length} ${visible.length === 1 ? "persona" : "personas"} en la lista`}
        action={<button className="button" onClick={() => dialog.current?.showModal()}><Plus aria-hidden="true" />Agregar persona</button>}
      >
        <div className="filters">
          <label className="field field-search">
            <span>Buscar por nombre</span>
            <Search aria-hidden="true" />
            <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} />
          </label>
          <label className="field">
            <span>Nivel de alerta</span>
            <select value={risk} onChange={(event) => setRisk(event.target.value as RiskLabel | "Todos")}>
              {riskOptions.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <button className="button button-quiet" onClick={exportList} disabled={!visible.length}><Download aria-hidden="true" />Descargar lista</button>
        </div>
        <p className="form-message" role="status">{message}</p>

        {visible.length ? (
          <table className="people">
            <thead>
              <tr>
                <th scope="col">Persona</th>
                <th scope="col">Última evaluación</th>
                <th scope="col">Puntaje</th>
                <th scope="col">Cambio</th>
                <th scope="col">Nivel de alerta</th>
                <th scope="col"><span className="sr-only">Acción</span></th>
              </tr>
            </thead>
            <tbody>
              {visible.map((person) => {
                const score = currentScore(person)
                const change = trend(person)
                return (
                  <tr key={person.id}>
                    <th scope="row"><Portrait person={person} /><span>{person.name}<small>{person.age} años, {person.district}</small></span></th>
                    <td data-label="Última evaluación">{person.lastEvaluation ?? "Pendiente"}</td>
                    <td data-label="Puntaje">
                      {score === undefined ? "Sin puntaje" : <span className="score-cell"><b>{score}</b><span className="bar-track" aria-hidden="true"><i style={{ width: `${score}%` }} /></span></span>}
                    </td>
                    <td data-label="Cambio">
                      {score === undefined ? "Sin datos" : (
                        <span className={`change ${change < 0 ? "down" : "up"}`}>
                          {change < 0 ? <ArrowDownRight aria-hidden="true" /> : <ArrowUpRight aria-hidden="true" />}
                          {change > 0 ? `+${change}` : change}
                        </span>
                      )}
                    </td>
                    <td data-label="Nivel de alerta"><Tag tone={riskTone[person.risk]}>{person.risk}</Tag></td>
                    <td><button className="button button-quiet button-small" onClick={() => onNavigate("profile", person.id)}>Ver perfil<span className="sr-only"> de {person.name}</span></button></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        ) : (
          <div className="empty">
            <img src={image("obj-carta")} alt="" width={440} height={440} />
            <div>
              <h3>Nadie coincide con esa búsqueda</h3>
              <p>Revise el nombre o quite el filtro de nivel.</p>
              <button className="button button-quiet" onClick={clearFilters}>Quitar filtros</button>
            </div>
          </div>
        )}
      </Panel>

      <div className="split">
        <Panel title="Evaluaciones y alertas por mes">
          <MonthBars data={monthlyActivity} x="month" summary="Evaluaciones y alertas de los últimos siete meses" series={[{ key: "evaluaciones", name: "Evaluaciones" }, { key: "alertas", name: "Alertas", color: "var(--chart-2)" }]} />
        </Panel>
        <Panel title="Nivel de alerta del grupo" note="Porcentaje de las personas registradas">
          <div className="stack" aria-hidden="true">
            {riskDistribution.map((item) => <i key={item.label} className={`fill-${riskTone[item.label]}`} style={{ flexGrow: item.value }} />)}
          </div>
          <ul className="stack-legend">
            {riskDistribution.map((item) => <li key={item.label}><i className={`fill-${riskTone[item.label]}`} aria-hidden="true" />{item.text}<b>{item.value} %</b></li>)}
          </ul>
        </Panel>
      </div>

      <dialog ref={dialog} className="dialog" aria-labelledby="agregar">
        <form onSubmit={submit}>
          <h2 id="agregar">Agregar persona</h2>
          <p>En esta demostración el registro se borra al recargar la página.</p>
          <label className="field"><span>Nombre completo</span><input name="name" required maxLength={60} autoComplete="off" /></label>
          <label className="field"><span>Edad</span><input name="age" type="number" inputMode="numeric" min={60} max={110} required /></label>
          <label className="field"><span>Familiar de contacto (opcional)</span><input name="contact" maxLength={60} autoComplete="off" /></label>
          <div className="actions">
            <button className="button">Agregar persona</button>
            <button type="button" className="button button-quiet" onClick={() => dialog.current?.close()}>Cancelar</button>
          </div>
        </form>
      </dialog>
    </>
  )
}
