import Bars from "@/components/ui/Bars"
import Panel from "@/components/ui/Panel"
import { ScoreLines } from "@/components/ui/charts"
import { domains, yearComparison } from "@/data/demo"
import { image } from "@/lib/assets"
import { addDays, longDate } from "@/lib/dates"
import type { NavigateHandler } from "@/types/navigation"

const ideas = [
  { image: "obj-libro", title: "Leer en voz alta", text: "Un poema o una noticia corta al día. Después, cuéntelo con sus palabras." },
  { image: "obj-zapato", title: "Caminar un rato", text: "Veinte minutos a paso cómodo, mejor si va acompañada." },
  { image: "obj-sol", title: "Escuchar su música", text: "Ponga canciones de su juventud y recuerde dónde las oía." },
  { image: "obj-taza", title: "Conversar con alguien", text: "Comparta un mate con una amiga o venga al taller del CIAM." },
]

export default function ResultsPage({ onNavigate }: { onNavigate: NavigateHandler }) {
  return (
    <>
      <section className="result-hero">
        <div className="result-score">
          <p>Su última evaluación, {longDate(addDays(-1))}</p>
          <strong>85<small>de 100</small></strong>
          <p className="result-lead">Son 7 puntos más que la vez anterior y su segundo mejor resultado del año.</p>
          <dl>
            <div><dt>Tiempo total</dt><dd>12 min 34 s</dd></div>
            <div><dt>Evaluación</dt><dd>N.º 24</dd></div>
            <div><dt>Días seguidos</dt><dd>7</dd></div>
          </dl>
        </div>
        <div className="result-domains">
          <h2>Puntaje por área</h2>
          <Bars items={domains.map((item) => ({ label: item.name, value: item.score }))} />
        </div>
      </section>

      <div className="split">
        <Panel title="Este año y el anterior" note="En los últimos siete meses va por encima del año pasado">
          <ScoreLines data={yearComparison} x="month" domain={[50, 100]} summary="Puntaje mensual de este año comparado con el anterior" series={[{ key: "actual", name: "Este año" }, { key: "anterior", name: "Año anterior", color: "var(--ink-soft)", dashed: true }]} />
        </Panel>
        <section className="team-note">
          <img src={image("equipo")} alt="" width={1920} height={1200} loading="lazy" />
          <div>
            <h2>Mensaje de su equipo</h2>
            <p>Rosa, su constancia se nota. Siga a su ritmo: la esperamos mañana para la evaluación del mes.</p>
          </div>
        </section>
      </div>

      <section aria-labelledby="ideas">
        <h2 id="ideas" className="block-title">Ideas para esta semana</h2>
        <ul className="ideas">
          {ideas.map((idea) => (
            <li key={idea.title}>
              <img src={image(idea.image)} alt="" width={440} height={440} loading="lazy" />
              <div><h3>{idea.title}</h3><p>{idea.text}</p></div>
            </li>
          ))}
        </ul>
        <button className="button" onClick={() => onNavigate("profile")}>Ver mi plan de actividades</button>
      </section>
    </>
  )
}
