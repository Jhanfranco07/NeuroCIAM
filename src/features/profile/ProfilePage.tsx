import { Check, MapPin, Users } from "lucide-react"
import { useState } from "react"

import { useDemo } from "@/app/DemoContext"
import Panel from "@/components/ui/Panel"
import Portrait from "@/components/ui/Portrait"
import Tag, { riskTone } from "@/components/ui/Tag"
import { ScoreArea } from "@/components/ui/charts"
import { currentScore, trend, type Person } from "@/data/demo"
import { image } from "@/lib/assets"
import { addDays, lastMonths, shortDate } from "@/lib/dates"
import type { NavigateHandler } from "@/types/navigation"

const plan = [
  { name: "Juegos de memoria", when: "Todos los días", image: "obj-llave" },
  { name: "Caminata de la mañana", when: "Todos los días", image: "obj-zapato" },
  { name: "Leer las noticias", when: "Tres veces por semana", image: "obj-libro" },
  { name: "Taller de tejido", when: "Martes y jueves", image: "obj-silla" },
  { name: "Música y recuerdos", when: "Viernes", image: "obj-sol" },
]

const moods = ["", "Bajo", "Regular", "Estable", "Bueno", "Muy bueno"]
const week = [["Lun", 4], ["Mar", 3], ["Mié", 5], ["Jue", 4], ["Vie", 5], ["Sáb", 4], ["Dom", 5]] as const

interface ProfileProps {
  personId?: string
  onNavigate: NavigateHandler
}

export default function ProfilePage({ personId = "rosa", onNavigate }: ProfileProps) {
  const { people } = useDemo()
  const person = people.find((item) => item.id === personId)

  if (!person) {
    return (
      <div className="empty">
        <img src={image("obj-carta")} alt="" width={440} height={440} />
        <div>
          <h2>No encontramos a esa persona</h2>
          <p>Puede que el registro se haya borrado al recargar la página.</p>
          <button className="button" onClick={() => onNavigate("staff")}>Volver a la lista</button>
        </div>
      </div>
    )
  }

  const score = currentScore(person)
  const change = trend(person)

  return (
    <>
      <section className="profile-head">
        <Portrait person={person} size="large" />
        <div>
          <h2>{person.name}</h2>
          <ul>
            <li>{person.age} años</li>
            <li><MapPin aria-hidden="true" />{person.district}, Cusco</li>
            <li><Users aria-hidden="true" />Contacto: {person.contact}</li>
          </ul>
          <Tag tone={riskTone[person.risk]}>Nivel de alerta: {person.risk.toLowerCase()}</Tag>
        </div>
        {score === undefined ? <p className="profile-score">Todavía no tiene evaluaciones</p> : (
          <p className="profile-score">
            <strong>{score}</strong>de 100
            <small>{Math.abs(change)} {Math.abs(change) === 1 ? "punto" : "puntos"} {change < 0 ? "menos" : "más"} que el mes anterior</small>
          </p>
        )}
      </section>

      {score !== undefined && <History person={person} />}

      <div className="split">
        <Plan key={person.id} />
        {score !== undefined && (
          <Panel title="Ánimo de la semana" note="Lo registra la persona al terminar el día">
            <ul className="moods">
              {week.map(([day, value]) => (
                <li key={day}>
                  <span>{day}</span>
                  <span className="mood-dots" aria-hidden="true">{[1, 2, 3, 4, 5].map((item) => <i key={item} className={item <= value ? "on" : ""} />)}</span>
                  <b>{moods[value]}</b>
                </li>
              ))}
            </ul>
          </Panel>
        )}
      </div>
    </>
  )
}

function History({ person }: { person: Person }) {
  const months = lastMonths(person.history.length)
  const latest = [...person.history].reverse()

  return (
    <div className="split">
      <Panel title="Evolución" note={`${person.evaluations} evaluaciones este año`}>
        <ScoreArea data={person.history.map((puntaje, index) => ({ month: months[index], puntaje }))} x="month" domain={[20, 100]} series={[{ key: "puntaje", name: "Puntaje" }]} summary={`Puntaje mensual de ${person.name}`} />
      </Panel>
      <Panel title="Últimas evaluaciones">
        <ol className="evaluations">
          {latest.slice(0, 4).map((value, index) => {
            const difference = value - latest[index + 1]
            return (
              <li key={index}>
                <b>{value}</b>
                <span>
                  {index === 0 ? person.lastEvaluation : shortDate(addDays(-index * 30 - 1))}
                  <small>{difference === 0 ? "Igual que la anterior" : `${difference > 0 ? "Subió" : "Bajó"} ${Math.abs(difference)}`}</small>
                </span>
              </li>
            )
          })}
        </ol>
      </Panel>
    </div>
  )
}

function Plan() {
  const [done, setDone] = useState<string[]>([plan[0].name, plan[1].name])
  const toggle = (name: string) => setDone((current) => (current.includes(name) ? current.filter((item) => item !== name) : [...current, name]))

  return (
    <Panel title="Plan de actividades" note={`${done.length} de ${plan.length} hechas esta semana`}>
      <ul className="plan">
        {plan.map((item) => (
          <li key={item.name}>
            <label>
              <img src={image(item.image)} alt="" width={440} height={440} loading="lazy" />
              <span><strong>{item.name}</strong>{item.when}</span>
              <input type="checkbox" checked={done.includes(item.name)} onChange={() => toggle(item.name)} />
              <i aria-hidden="true"><Check /></i>
            </label>
          </li>
        ))}
      </ul>
    </Panel>
  )
}
