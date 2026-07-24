import { Download, FileText, TrendingUp, Users, Brain, BarChart2, Calendar } from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend, PieChart, Pie, Cell
} from 'recharts'

const monthlyTrend = [
  { month: 'Ene', promedio: 68, nuevos: 8 },
  { month: 'Feb', promedio: 70, nuevos: 5 },
  { month: 'Mar', promedio: 72, nuevos: 12 },
  { month: 'Abr', promedio: 71, nuevos: 7 },
  { month: 'May', promedio: 74, nuevos: 9 },
  { month: 'Jun', promedio: 77, nuevos: 6 },
  { month: 'Jul', promedio: 79, nuevos: 11 },
]

const ageGroups = [
  { grupo: '60-65', cantidad: 24, promedio: 82 },
  { grupo: '66-70', cantidad: 38, promedio: 76 },
  { grupo: '71-75', cantidad: 42, promedio: 70 },
  { grupo: '76-80', cantidad: 18, promedio: 62 },
  { grupo: '80+', cantidad: 6, promedio: 54 },
]

const genderData = [
  { name: 'Mujeres', value: 74, color: '#1A6EE3' },
  { name: 'Hombres', value: 54, color: '#16A97A' },
]

const kpis = [
  { label: 'Adultos evaluados', value: '128', change: '+8.3%', up: true },
  { label: 'Puntaje promedio', value: '79.2', change: '+4.1 pts', up: true },
  { label: 'Alertas generadas', value: '12', change: '-2 vs mes ant.', up: true },
  { label: 'Tasa de adhesión', value: '87%', change: '+5.2%', up: true },
  { label: 'Casos críticos', value: '3', change: '+1 vs mes ant.', up: false },
  { label: 'Tiempo prom./eval.', value: '11:24', change: '-1:12', up: true },
]

const savedReports = [
  { name: 'Reporte Mensual - Junio 2026', date: '1 Jul 2026', size: '2.4 MB', type: 'PDF' },
  { name: 'Reporte Mensual - Mayo 2026', date: '1 Jun 2026', size: '2.1 MB', type: 'PDF' },
  { name: 'Análisis Trimestral Q2 2026', date: '15 Jul 2026', size: '3.8 MB', type: 'PDF' },
  { name: 'Exportación de datos - Jul 2026', date: '24 Jul 2026', size: '1.2 MB', type: 'CSV' },
]

const heatmapData = Array.from({ length: 7 }, (_, row) =>
  Array.from({ length: 12 }, (_, col) => ({
    value: Math.floor(Math.random() * 100),
    week: row + 1,
    month: col + 1,
  }))
)

const heatColor = (v: number) => {
  if (v >= 80) return '#16A97A'
  if (v >= 65) return '#1A6EE3'
  if (v >= 50) return '#F59E0B'
  return '#E53935'
}

export default function Reports() {
  return (
    <div style={{ padding: '0 40px 40px' }}>
      {/* Executive KPIs */}
      <div className="card" style={{ padding: 28, marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <p className="section-label">Dashboard Ejecutivo</p>
            <h3 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Indicadores - Julio 2026</h3>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn-secondary">
              <Calendar size={16} /> Cambiar período
            </button>
            <button className="btn-primary">
              <Download size={16} /> Generar PDF
            </button>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {kpis.map((k) => (
            <div key={k.label} style={{ padding: '18px 20px', borderRadius: 12, background: 'var(--muted)', border: '1px solid var(--border)' }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.06em', margin: '0 0 8px' }}>
                {k.label}
              </p>
              <p style={{ fontSize: 30, fontWeight: 800, margin: 0, letterSpacing: '-0.03em' }}>{k.value}</p>
              <p style={{ fontSize: 13, margin: '4px 0 0', color: k.up ? '#16A97A' : '#E53935', fontWeight: 600 }}>
                {k.up ? '↑' : '↓'} {k.change}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Charts row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
        <div className="card" style={{ padding: 28 }}>
          <p className="section-label">Tendencia mensual</p>
          <h3 style={{ fontSize: 19, fontWeight: 700, margin: '0 0 20px' }}>Evolución del puntaje promedio</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#D4E4F4" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#5A7089' }} axisLine={false} tickLine={false} />
              <YAxis domain={[60, 90]} tick={{ fontSize: 12, fill: '#5A7089' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #D4E4F4', borderRadius: 10, fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 13 }} />
              <Line type="monotone" dataKey="promedio" name="Puntaje prom." stroke="#1A6EE3" strokeWidth={3} dot={{ r: 4, fill: '#1A6EE3' }} />
              <Line type="monotone" dataKey="nuevos" name="Nuevos pacientes" stroke="#16A97A" strokeWidth={2} dot={{ r: 3 }} strokeDasharray="4 4" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card" style={{ padding: 28 }}>
          <p className="section-label">Por grupo de edad</p>
          <h3 style={{ fontSize: 19, fontWeight: 700, margin: '0 0 20px' }}>Puntaje promedio vs cantidad</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={ageGroups}>
              <CartesianGrid strokeDasharray="3 3" stroke="#D4E4F4" vertical={false} />
              <XAxis dataKey="grupo" tick={{ fontSize: 12, fill: '#5A7089' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#5A7089' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #D4E4F4', borderRadius: 10, fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 13 }} />
              <Bar dataKey="promedio" name="Puntaje prom." fill="#1A6EE3" radius={[6, 6, 0, 0]} />
              <Bar dataKey="cantidad" name="Pacientes" fill="#E0F5EE" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 24, marginBottom: 24 }}>
        {/* Heatmap */}
        <div className="card" style={{ padding: 28 }}>
          <p className="section-label">Mapa de calor</p>
          <h3 style={{ fontSize: 19, fontWeight: 700, margin: '0 0 6px' }}>Actividad de evaluaciones por semana/mes</h3>
          <p style={{ fontSize: 13, color: 'var(--muted-foreground)', marginBottom: 20 }}>Color indica nivel de rendimiento promedio de sesiones realizadas</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {heatmapData.map((row, ri) => (
              <div key={ri} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <span style={{ fontSize: 11, color: 'var(--muted-foreground)', width: 36, flexShrink: 0 }}>Sem {ri + 1}</span>
                {row.map((cell, ci) => (
                  <div
                    key={ci}
                    className="heatmap-cell"
                    title={`Mes ${cell.month}, Sem ${cell.week}: ${cell.value} pts`}
                    style={{ flex: 1, minWidth: 0, background: heatColor(cell.value), opacity: 0.6 + cell.value * 0.004 }}
                  />
                ))}
              </div>
            ))}
            <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginTop: 8, paddingLeft: 42 }}>
              {['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'].map((m) => (
                <span key={m} style={{ flex: 1, fontSize: 10, color: 'var(--muted-foreground)', textAlign: 'center' }}>{m}</span>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 16, marginTop: 12 }}>
            {[['#16A97A', '>=80 pts'], ['#1A6EE3', '65-79 pts'], ['#F59E0B', '50-64 pts'], ['#E53935', '<50 pts']].map(([color, label]) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <div style={{ width: 12, height: 12, borderRadius: 3, background: color as string }} />
                <span style={{ fontSize: 11, color: 'var(--muted-foreground)' }}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Gender + saved reports */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ padding: 24 }}>
            <p className="section-label">Por género</p>
            <ResponsiveContainer width="100%" height={140}>
              <PieChart>
                <Pie data={genderData} cx="50%" cy="50%" outerRadius={60} dataKey="value">
                  {genderData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              {genderData.map((d) => (
                <div key={d.name} style={{ textAlign: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, justifyContent: 'center', marginBottom: 2 }}>
                    <div style={{ width: 10, height: 10, borderRadius: 3, background: d.color }} />
                    <span style={{ fontSize: 12, color: 'var(--muted-foreground)' }}>{d.name}</span>
                  </div>
                  <span style={{ fontWeight: 700, fontSize: 18 }}>{d.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ padding: 24, flex: 1 }}>
            <p className="section-label">Reportes guardados</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {savedReports.map((rep) => (
                <div key={rep.name} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 8, background: 'var(--muted)', cursor: 'pointer', transition: 'background 0.15s' }}>
                  <FileText size={18} color={rep.type === 'PDF' ? '#E53935' : '#16A97A'} style={{ flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 13, fontWeight: 600, margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{rep.name}</p>
                    <p style={{ fontSize: 11, color: 'var(--muted-foreground)', margin: '2px 0 0' }}>{rep.date} · {rep.size}</p>
                  </div>
                  <Download size={14} color="var(--muted-foreground)" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

