import type { ReactNode } from "react"
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const axis = { axisLine: false, tickLine: false, tick: { fill: "var(--ink-soft)", fontSize: "0.9rem" } } as const
const grid = <CartesianGrid vertical={false} stroke="var(--line)" />
const tooltip = (
  <Tooltip
    cursor={{ stroke: "var(--ink-soft)", strokeWidth: 1, fill: "var(--tint)" }}
    contentStyle={{ background: "var(--surface)", border: "1px solid var(--line-strong)", borderRadius: 10, color: "var(--ink)", fontSize: "1rem" }}
    itemStyle={{ color: "var(--ink)" }}
  />
)

interface Series {
  key: string
  name: string
  color?: string
  dashed?: boolean
}

interface ChartProps {
  data: Record<string, string | number>[]
  x: string
  series: Series[]
  /** Resumen del gráfico para quien no lo ve. */
  summary: string
  height?: number
  domain?: [number, number]
}

/** El gráfico va acompañado de una tabla con los mismos datos para lectores de pantalla. */
function Frame({ data, x, series, summary, height = 240, children }: ChartProps & { children: ReactNode }) {
  return (
    <figure className="chart">
      <div style={{ height }} aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%">{children as never}</ResponsiveContainer>
      </div>
      <div className="sr-only">
      <table>
        <caption>{summary}</caption>
        <thead>
          <tr>
            <th scope="col">Periodo</th>
            {series.map((item) => <th key={item.key} scope="col">{item.name}</th>)}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={String(row[x])}>
              <th scope="row">{row[x]}</th>
              {series.map((item) => <td key={item.key}>{row[item.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </figure>
  )
}

/** Marcas parejas: cada 10, 25 o 20 puntos según el rango. */
function scale([min, max]: [number, number] = [40, 100]) {
  const range = max - min
  const step = range <= 40 ? 10 : range === 50 ? 25 : 20
  return { domain: [min, max], ticks: Array.from({ length: range / step + 1 }, (_, index) => min + index * step) }
}

const margin = { top: 10, right: 12, bottom: 0, left: -18 }
const legend = <Legend iconType="plainline" itemSorter={null} wrapperStyle={{ paddingTop: 8 }} formatter={(value) => <span className="legend-text">{value}</span>} />

export function ScoreArea(props: ChartProps) {
  const [serie] = props.series
  return (
    <Frame {...props}>
      <AreaChart data={props.data} margin={margin} accessibilityLayer={false}>
        {grid}
        <XAxis dataKey={props.x} {...axis} padding={{ left: 12, right: 12 }} />
        <YAxis {...scale(props.domain)} {...axis} />
        {tooltip}
        <Area type="monotone" dataKey={serie.key} name={serie.name} stroke="var(--chart-1)" strokeWidth={3} fill="var(--chart-1)" fillOpacity={0.1} dot={{ r: 4.5, fill: "var(--chart-1)", stroke: "var(--surface)", strokeWidth: 2 }} activeDot={{ r: 7 }} isAnimationActive={false} />
      </AreaChart>
    </Frame>
  )
}

export function ScoreLines(props: ChartProps) {
  return (
    <Frame {...props}>
      <LineChart data={props.data} margin={margin} accessibilityLayer={false}>
        {grid}
        <XAxis dataKey={props.x} {...axis} padding={{ left: 12, right: 12 }} />
        <YAxis {...scale(props.domain)} {...axis} />
        {tooltip}
        {props.series.length > 1 && legend}
        {props.series.map((item) => (
          <Line key={item.key} type="monotone" dataKey={item.key} name={item.name} stroke={item.color ?? "var(--chart-1)"} strokeWidth={item.dashed ? 2 : 3} strokeDasharray={item.dashed ? "6 5" : undefined} dot={item.dashed ? false : { r: 4.5, fill: item.color ?? "var(--chart-1)", stroke: "var(--surface)", strokeWidth: 2 }} activeDot={{ r: 7 }} isAnimationActive={false} />
        ))}
      </LineChart>
    </Frame>
  )
}

export function MonthBars(props: ChartProps) {
  return (
    <Frame {...props}>
      <BarChart data={props.data} margin={margin} barGap={2} barCategoryGap="28%" accessibilityLayer={false}>
        {grid}
        <XAxis dataKey={props.x} {...axis} />
        <YAxis {...axis} tickCount={4} />
        {tooltip}
        {props.series.length > 1 && <Legend iconType="circle" itemSorter={null} wrapperStyle={{ paddingTop: 8 }} formatter={(value) => <span className="legend-text">{value}</span>} />}
        {props.series.map((item) => (
          <Bar key={item.key} dataKey={item.key} name={item.name} fill={item.color ?? "var(--chart-1)"} radius={[4, 4, 0, 0]} maxBarSize={30} isAnimationActive={false} />
        ))}
      </BarChart>
    </Frame>
  )
}
