import { Download, Printer } from "lucide-react"
import { useState } from "react"

import { useDemo } from "@/app/DemoContext"
import Bars from "@/components/ui/Bars"
import Figures from "@/components/ui/Figures"
import Panel from "@/components/ui/Panel"
import { ScoreLines } from "@/components/ui/charts"
import { ageGroups, heatmapMonths, monthlyActivity, monthlyAverage, weeklyHeatmap } from "@/data/demo"
import { downloadCsv } from "@/lib/csv"

const average = (values: number[]) => values.reduce((total, value) => total + value, 0) / values.length
const decimal = (value: number) => value.toLocaleString("es-PE", { maximumFractionDigits: 1 }).replace(".", ",")
const heat = (value: number) => Math.min(4, Math.max(0, Math.floor((value - 64) / 4)))

function download(months: typeof monthlyActivity, fileName: string) {
  downloadCsv(fileName, [
    ["Mes", "Evaluaciones", "Alertas", "Puntaje promedio", "Personas nuevas"],
    ...months.map((item) => {
      const extra = monthlyAverage.find((other) => other.month === item.month)!
      return [item.month, item.evaluaciones, item.alertas, extra.promedio, extra.nuevos]
    }),
  ])
}

export default function ReportsPage() {
  const { openAlerts } = useDemo()
  const [count, setCount] = useState(7)

  const averages = monthlyAverage.slice(-count)
  const activity = monthlyActivity.slice(-count)
  const growth = averages[averages.length - 1].promedio - averages[0].promedio

  return (
    <>
      <div className="filters report-filters">
        <label className="field">
          <span>Periodo</span>
          <select value={count} onChange={(event) => setCount(Number(event.target.value))}>
            <option value={3}>Últimos 3 meses</option>
            <option value={6}>Últimos 6 meses</option>
            <option value={7}>Últimos 7 meses</option>
          </select>
        </label>
        <button className="button" onClick={() => window.print()}><Printer aria-hidden="true" />Imprimir o guardar PDF</button>
        <button className="button button-quiet" onClick={() => download(activity, `reporte-${count}-meses.csv`)}><Download aria-hidden="true" />Descargar datos</button>
      </div>

      <Figures
        items={[
          { label: "Evaluaciones", value: activity.reduce((total, item) => total + item.evaluaciones, 0), note: "en el periodo" },
          { label: "Puntaje promedio", value: decimal(average(averages.map((item) => item.promedio))), note: "de 100" },
          { label: "Cambio del promedio", value: growth > 0 ? `+${growth}` : growth, note: "puntos en el periodo" },
          { label: "Alertas abiertas", value: openAlerts, note: "en este momento" },
        ]}
      />

      <div className="split split-even">
        <Panel title="Puntaje promedio del centro">
          <ScoreLines data={averages} x="month" domain={[60, 90]} series={[{ key: "promedio", name: "Promedio" }]} summary="Puntaje promedio por mes" />
        </Panel>
        <Panel title="Promedio por edad" note="Entre paréntesis, cuántas personas hay en cada grupo">
          <Bars items={ageGroups.map((item) => ({ label: item.group, note: `(${item.count})`, value: item.average }))} />
        </Panel>
      </div>

      <div className="split">
        <Panel title="Promedio semana a semana" note="Más oscuro es un puntaje más alto">
          <div className="scroll" tabIndex={0} role="region" aria-label="Tabla de promedios por semana">
            <table className="heatmap">
              <thead>
                <tr>
                  <th scope="col"><span className="sr-only">Semana</span></th>
                  {heatmapMonths.slice(-count).map((month) => <th key={month} scope="col">{month}</th>)}
                </tr>
              </thead>
              <tbody>
                {weeklyHeatmap.map((row, index) => (
                  <tr key={index}>
                    <th scope="row">Sem. {index + 1}</th>
                    {row.slice(-count).map((value, column) => <td key={column} className={`heat-${heat(value)}`}>{value}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
        <Panel title="Quiénes participan" note="128 personas">
          <div className="stack" aria-hidden="true">
            <i className="fill-1" style={{ flexGrow: 74 }} />
            <i className="fill-2" style={{ flexGrow: 54 }} />
          </div>
          <ul className="stack-legend">
            <li><i className="fill-1" aria-hidden="true" />Mujeres<b>74</b></li>
            <li><i className="fill-2" aria-hidden="true" />Hombres<b>54</b></li>
          </ul>
        </Panel>
      </div>

      <Panel title="Datos por mes" className="no-print">
        <ul className="downloads">
          {[...monthlyActivity].reverse().slice(0, 4).map((item) => (
            <li key={item.month}>
              <span><strong>{item.month}</strong>{item.evaluaciones} evaluaciones, {item.alertas} alertas</span>
              <button className="button button-quiet button-small" onClick={() => download([item], `reporte-${item.month.toLowerCase()}.csv`)}>
                <Download aria-hidden="true" />Descargar<span className="sr-only"> {item.month}</span>
              </button>
            </li>
          ))}
        </ul>
      </Panel>
    </>
  )
}
