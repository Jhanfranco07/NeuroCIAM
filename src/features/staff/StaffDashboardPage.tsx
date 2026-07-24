import { useState } from 'react'
import {
  Users, Brain, AlertTriangle, TrendingUp, Search, Filter,
  Eye, Download, ChevronDown, MoreHorizontal
} from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend
} from 'recharts'

const monthlyData = [
  { month: 'Ene', evaluaciones: 42, alertas: 5 },
  { month: 'Feb', evaluaciones: 48, alertas: 4 },
  { month: 'Mar', evaluaciones: 55, alertas: 7 },
  { month: 'Abr', evaluaciones: 51, alertas: 3 },
  { month: 'May', evaluaciones: 63, alertas: 6 },
  { month: 'Jun', evaluaciones: 70, alertas: 8 },
  { month: 'Jul', evaluaciones: 58, alertas: 4 },
]

const riskData = [
  { name: 'Sin riesgo', value: 58, color: '#16A97A' },
  { name: 'Riesgo leve', value: 27, color: '#F59E0B' },
  { name: 'Riesgo moderado', value: 11, color: '#F97316' },
  { name: 'Riesgo alto', value: 4, color: '#E53935' },
]

const patients = [
  { id: 1, name: 'Rosa Elena Mamani', age: 72, lastEval: '24 Jul 2026', score: 85, trend: '+7', risk: 'Ninguno', status: 'Activo' },
  { id: 2, name: 'Juan Carlos Quispe', age: 68, lastEval: '22 Jul 2026', score: 62, trend: '-5', risk: 'Moderado', status: 'Activo' },
  { id: 3, name: 'María Luisa Vargas', age: 75, lastEval: '20 Jul 2026', score: 45, trend: '-12', risk: 'Alto', status: 'Alerta' },
  { id: 4, name: 'Pedro Antonio Cruz', age: 70, lastEval: '18 Jul 2026', score: 78, trend: '+3', risk: 'Leve', status: 'Activo' },
  { id: 5, name: 'Carmen Rosa Torres', age: 66, lastEval: '15 Jul 2026', score: 91, trend: '+9', risk: 'Ninguno', status: 'Activo' },
  { id: 6, name: 'Luis Alberto Flores', age: 79, lastEval: '10 Jul 2026', score: 38, trend: '-18', risk: 'Alto', status: 'Crítico' },
  { id: 7, name: 'Ana María Paredes', age: 71, lastEval: '8 Jul 2026', score: 70, trend: '+1', risk: 'Leve', status: 'Activo' },
]

const topStats = [
  { label: 'Adultos registrados', value: '128', change: '+8 este mes', icon: Users, color: '#1A6EE3' },
  { label: 'Evaluaciones realizadas', value: '387', change: '+58 este mes', icon: Brain, color: '#16A97A' },
  { label: 'Alertas activas', value: '12', change: '3 críticas', icon: AlertTriangle, color: '#E53935' },
  { label: 'Mejora promedio', value: '+4.2', change: 'puntos este mes', icon: TrendingUp, color: '#8B5CF6' },
]

const riskBadge = (risk: string) => {
  const map: Record<string, string> = {
    'Ninguno': 'badge-success',
    'Leve': 'badge-warning',
    'Moderado': 'badge badge-warning',
    'Alto': 'badge-danger',
  }
  return map[risk] || 'badge-neutral'
}

const statusBadge = (status: string) => {
  const map: Record<string, { cls: string; dot: string }> = {
    'Activo': { cls: 'badge-success', dot: '#16A97A' },
    'Alerta': { cls: 'badge-warning', dot: '#F59E0B' },
    'Crítico': { cls: 'badge-danger', dot: '#E53935' },
  }
  return map[status] || { cls: 'badge-neutral', dot: '#5A7089' }
}

interface StaffProps {
  onNavigate: (page: string) => void
}

export default function StaffDashboard({ onNavigate }: StaffProps) {
  const [search, setSearch] = useState('')
  const [riskFilter, setRiskFilter] = useState('Todos')

  const filtered = patients.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
    const matchRisk = riskFilter === 'Todos' || p.risk === riskFilter
    return matchSearch && matchRisk
  })

  return (
    <div style={{ padding: '0 40px 40px' }}>
      {/* Top stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
        {topStats.map((stat) => (
          <div key={stat.label} className="stat-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.06em', margin: 0 }}>
                {stat.label}
              </p>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: stat.color + '18', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <stat.icon size={18} color={stat.color} />
              </div>
            </div>
            <p style={{ fontSize: 34, fontWeight: 800, color: 'var(--foreground)', margin: 0, letterSpacing: '-0.03em' }}>
              {stat.value}
            </p>
            <p style={{ fontSize: 13, color: 'var(--muted-foreground)', margin: '4px 0 0' }}>{stat.change}</p>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24, marginBottom: 24 }}>
        <div className="card" style={{ padding: 28 }}>
          <p className="section-label">Actividad mensual</p>
          <h3 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 24px' }}>Evaluaciones y alertas por mes</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyData} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#D4E4F4" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 13, fill: '#5A7089' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 13, fill: '#5A7089' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #D4E4F4', borderRadius: 10, fontSize: 13 }} />
              <Legend wrapperStyle={{ fontSize: 13, paddingTop: 12 }} />
              <Bar dataKey="evaluaciones" name="Evaluaciones" fill="#1A6EE3" radius={[6, 6, 0, 0]} />
              <Bar dataKey="alertas" name="Alertas" fill="#FECACA" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card" style={{ padding: 28 }}>
          <p className="section-label">Distribución de riesgo</p>
          <h3 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 16px' }}>Pacientes por nivel</h3>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={riskData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                {riskData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #D4E4F4', borderRadius: 10, fontSize: 13 }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {riskData.map((d) => (
              <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 10, height: 10, borderRadius: 3, background: d.color, flexShrink: 0 }} />
                <span style={{ fontSize: 12, color: 'var(--muted-foreground)' }}>{d.name} ({d.value}%)</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Patient table */}
      <div className="card" style={{ padding: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
          <div>
            <p className="section-label">Registro de pacientes</p>
            <h3 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Adultos registrados - {filtered.length} resultados</h3>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <div style={{ position: 'relative' }}>
              <Search size={16} color="var(--muted-foreground)" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
              <input
                className="input-field"
                placeholder="Buscar paciente..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ paddingLeft: 38, width: 240 }}
              />
            </div>
            <select
              className="input-field"
              style={{ width: 160 }}
              value={riskFilter}
              onChange={e => setRiskFilter(e.target.value)}
            >
              <option>Todos</option>
              <option>Ninguno</option>
              <option>Leve</option>
              <option>Moderado</option>
              <option>Alto</option>
            </select>
            <button className="btn-ghost">
              <Download size={16} />
              Exportar
            </button>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Paciente</th>
                <th>Edad</th>
                <th>Última Eval.</th>
                <th>Puntaje</th>
                <th>Tendencia</th>
                <th>Riesgo</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => {
                const st = statusBadge(p.status)
                const isUp = p.trend.startsWith('+')
                return (
                  <tr key={p.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{
                          width: 36, height: 36, borderRadius: 10,
                          background: `hsl(${(p.id * 67) % 360}, 60%, 88%)`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: 14, fontWeight: 700,
                          color: `hsl(${(p.id * 67) % 360}, 60%, 30%)`,
                          flexShrink: 0,
                        }}>
                          {p.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                        </div>
                        <span style={{ fontWeight: 600 }}>{p.name}</span>
                      </div>
                    </td>
                    <td style={{ color: 'var(--muted-foreground)' }}>{p.age} años</td>
                    <td style={{ color: 'var(--muted-foreground)', fontSize: 14 }}>{p.lastEval}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{
                          width: 60, height: 8, borderRadius: 99, background: 'var(--muted)', overflow: 'hidden',
                        }}>
                          <div style={{
                            height: '100%', width: `${p.score}%`,
                            background: p.score >= 75 ? '#16A97A' : p.score >= 50 ? '#F59E0B' : '#E53935',
                            borderRadius: 99,
                          }} />
                        </div>
                        <span style={{ fontWeight: 700, fontSize: 15 }}>{p.score}</span>
                      </div>
                    </td>
                    <td>
                      <span style={{ fontWeight: 700, fontSize: 15, color: isUp ? '#16A97A' : '#E53935' }}>
                        {p.trend}
                      </span>
                    </td>
                    <td><span className={`badge ${riskBadge(p.risk)}`}>{p.risk}</span></td>
                    <td>
                      <span className={`badge ${st.cls}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ width: 6, height: 6, borderRadius: '50%', background: st.dot, flexShrink: 0 }} />
                        {p.status}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn-ghost" style={{ padding: '6px 12px', fontSize: 13 }} onClick={() => onNavigate('profile')}>
                          <Eye size={14} /> Ver
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}


