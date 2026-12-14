import { useState } from "react"

import Figures from "@/components/ui/Figures"
import Panel from "@/components/ui/Panel"
import { ScoreArea } from "@/components/ui/charts"
import { weekScores } from "@/data/demo"
import { image } from "@/lib/assets"
import { addDays, capitalize, dayName, greeting, longDate, monthName } from "@/lib/dates"
import { games } from "@/lib/gameConfig"
import type { NavigateHandler } from "@/types/navigation"

const agenda = [
  { days: 1, time: "10:00", name: "Evaluación del mes", place: "Sala 2, con la licenciada Vera" },
  { days: 2, time: "11:00", name: "Taller de memoria", place: "Salón principal" },
  { days: 5, time: "15:00", name: "Control de salud", place: "Consultorio del CIAM" },
  { days: 7, time: "09:30", name: "Caminata en grupo", place: "Punto de encuentro: puerta principal" },
  { days: 9, time: "16:00", name: "Música y recuerdos", place: "Salón principal" },
]

export default function HomePage({ onNavigate }: { onNavigate: NavigateHandler }) {
  const [fullAgenda, setFullAgenda] = useState(false)

  return (
    <>
      <section className="welcome">
        <img src={image("saludo")} alt="" width={2400} height={900} fetchPriority="high" />
        <div>
          <h1>{greeting()}, Rosa</h1>
          <p>Hoy es {longDate(new Date())}. Su próxima evaluación es mañana a las 10:00.</p>
          <button className="button button-sun" onClick={() => onNavigate("assessment")}>Empezar una actividad</button>
        </div>
      </section>

      <section aria-labelledby="actividades">
        <h2 id="actividades" className="block-title">¿Con cuál empezamos?</h2>
        <div className="game-tiles">
          {games.map((game) => (
            <button key={game.id} onClick={() => onNavigate("assessment", game.id)}>
              <img src={image(game.image)} alt="" width={440} height={440} />
              <span>{game.title}</span>
            </button>
          ))}
        </div>
      </section>

      <div className="split">
        <Panel title="Sus puntajes de esta semana" note="Subió 16 puntos entre el lunes y el domingo">
          <ScoreArea height={330} data={weekScores} x="day" domain={[60, 100]} series={[{ key: "puntaje", name: "Puntaje" }]} summary="Puntaje de cada día de la semana" />
        </Panel>
        <Panel title="Su agenda">
          <ol className="agenda">
            {agenda.slice(0, fullAgenda ? undefined : 3).map((item) => {
              const date = addDays(item.days)
              return (
                <li key={item.name}>
                  <time dateTime={date.toISOString().slice(0, 10)}>
                    <b>{date.getDate()}</b>
                    {monthName(date).slice(0, 3)}
                  </time>
                  <div>
                    <strong>{item.name}</strong>
                    <p>{item.days === 1 ? "Mañana" : capitalize(dayName(date))} a las {item.time}</p>
                    <p>{item.place}</p>
                  </div>
                </li>
              )
            })}
          </ol>
          <button className="button button-quiet" aria-expanded={fullAgenda} onClick={() => setFullAgenda((open) => !open)}>
            {fullAgenda ? "Ver menos" : "Ver toda la agenda"}
          </button>
        </Panel>
      </div>

      <Figures
        items={[
          { label: "Evaluaciones este año", value: 24 },
          { label: "Días seguidos", value: 7 },
          { label: "Mejor puntaje", value: 91, note: "de 100" },
          { label: "Promedio", value: 79, note: "de 100" },
        ]}
      />
    </>
  )
}
