import {
  Brain, Calendar, TrendingUp, Star, Clock, ChevronRight,
  Activity, CheckCircle2, AlertCircle, Zap
} from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts'

const weekData = [
  { day: 'Lun', score: 72 },
  { day: 'Mar', score: 78 },
  { day: 'Mié', score: 75 },
  { day: 'Jue', score: 82 },
  { day: 'Vie', score: 79 },
  { day: 'Sáb', score: 85 },
  { day: 'Dom', score: 88 },
]

const quickStats = [
  { label: 'Evaluaciones', value: '24', sub: 'este año', icon: Brain, color: '#1A6EE3' },
  { label: 'Racha actual', value: '7 días', sub: 'seguidos', icon: Zap, color: '#F59E0B' },
  { label: 'Mejor puntaje', value: '91', sub: 'puntos', icon: Star, color: '#16A97A' },
  { label: 'Promedio', value: '79', sub: 'puntos', icon: TrendingUp, color: '#8B5CF6' },
]

const upcomingActivities = [
  { name: 'Evaluación Cognitiva Mensual', date: 'Mañana, 10:00 AM', type: 'evaluation', urgent: true },
  { name: 'Sesión de Memoria Visual', date: 'Jue 24 Jul, 11:00 AM', type: 'activity', urgent: false },
  { name: 'Revisión con Dr. Ramírez', date: 'Vie 25 Jul, 3:00 PM', type: 'medical', urgent: false },
]

interface HomeProps {
  onNavigate: (page: string) => void
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div style={{ padding: '0 40px 40px' }}>
      {/* Welcome banner */}
      <div
        className="glass-card"
        style={{
          background: 'linear-gradient(135deg, #0F1C2E 0%, #1A3A5C 60%, #1A6EE3 100%)',
          border: 'none',
          padding: '36px 40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 24,
          flexWrap: 'wrap',
          marginBottom: 32,
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <span className="badge" style={{ background: 'rgba(22,169,122,0.2)', color: '#6EE7B7', fontSize: 13 }}>
              <CheckCircle2 size={14} />
              Estado: Bueno
            </span>
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 800, color: '#FFFFFF', margin: 0, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
            ¡Buenos días, Rosa!
          </h1>
          <p style={{ fontSize: 17, color: '#9DB8D4', marginTop: 8, maxWidth: 480 }}>
            Hoy es jueves 24 de julio. Su próxima evaluación cognitiva está programada para mañana.
          </p>
          <div style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button className="btn-primary" onClick={() => onNavigate('assessment')} style={{ fontSize: 18, padding: '16px 36px' }}>
              <Brain size={22} />
              Iniciar Evaluación
            </button>
            <button className="btn-ghost" style={{ color: '#9DB8D4', borderColor: 'rgba(157,184,212,0.3)' }} onClick={() => onNavigate('profile')}>
              Ver mi perfil
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
        {/* Cognitive score ring */}
        <div style={{ textAlign: 'center', flexShrink: 0 }}>
          <div style={{
            width: 150, height: 150,
            borderRadius: '50%',
            background: 'conic-gradient(#16A97A 0% 78%, rgba(255,255,255,0.1) 78% 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            position: 'relative',
            boxShadow: '0 0 40px rgba(22,169,122,0.3)',
          }}>
            <div style={{
              width: 120, height: 120, borderRadius: '50%',
              background: 'linear-gradient(135deg, #1A2E45, #0F1C2E)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ fontSize: 36, fontWeight: 800, color: '#FFFFFF', lineHeight: 1 }}>78</span>
              <span style={{ fontSize: 12, color: '#9DB8D4', fontWeight: 600 }}>/ 100</span>
            </div>
          </div>
          <p style={{ color: '#9DB8D4', fontSize: 14, marginTop: 10, fontWeight: 500 }}>Nivel cognitivo actual</p>
        </div>
      </div>

      {/* Quick stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
        {quickStats.map((stat) => (
          <div key={stat.label} className="stat-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.06em', margin: 0 }}>
                {stat.label}
              </p>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: stat.color + '18', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <stat.icon size={18} color={stat.color} />
              </div>
            </div>
            <p style={{ fontSize: 32, fontWeight: 800, color: 'var(--foreground)', margin: 0, letterSpacing: '-0.03em' }}>
              {stat.value}
            </p>
            <p style={{ fontSize: 13, color: 'var(--muted-foreground)', margin: '4px 0 0' }}>{stat.sub}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 24 }}>
        {/* Weekly trend chart */}
        <div className="card" style={{ padding: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
            <div>
              <p className="section-label">Evolución Semanal</p>
              <h3 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Puntajes de esta semana</h3>
            </div>
            <span className="badge badge-success">
              <TrendingUp size={13} />
              +12% esta semana
            </span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={weekData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#D4E4F4" />
              <XAxis dataKey="day" tick={{ fontSize: 13, fill: '#5A7089' }} axisLine={false} tickLine={false} />
              <YAxis domain={[50, 100]} tick={{ fontSize: 13, fill: '#5A7089' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: '#fff', border: '1px solid #D4E4F4', borderRadius: 10, fontSize: 14, boxShadow: '0 4px 16px rgba(0,0,0,0.08)' }}
                formatter={(v: number) => [`${v} pts`, 'Puntaje']}
              />
              <Line
                type="monotone" dataKey="score" stroke="#1A6EE3" strokeWidth={3}
                dot={{ fill: '#1A6EE3', strokeWidth: 2, r: 5 }}
                activeDot={{ r: 7, stroke: '#fff', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Upcoming activities */}
        <div className="card" style={{ padding: 28 }}>
          <p className="section-label">Próximas Actividades</p>
          <h3 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 20px' }}>Agenda</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {upcomingActivities.map((act, i) => (
              <div key={i} style={{
                display: 'flex', gap: 14, alignItems: 'flex-start',
                padding: '14px 16px',
                borderRadius: 10,
                background: act.urgent ? '#EBF3FF' : 'var(--muted)',
                border: act.urgent ? '1px solid #BFDBFE' : '1px solid var(--border)',
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                  background: act.urgent ? '#1A6EE3' : act.type === 'activity' ? '#16A97A' : '#8B5CF6',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {act.type === 'evaluation' && <Brain size={18} color="white" />}
                  {act.type === 'activity' && <Activity size={18} color="white" />}
                  {act.type === 'medical' && <Calendar size={18} color="white" />}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--foreground)', margin: 0, lineHeight: 1.3 }}>{act.name}</p>
                  <p style={{ fontSize: 13, color: 'var(--muted-foreground)', margin: '4px 0 0', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Clock size={12} /> {act.date}
                  </p>
                </div>
                {act.urgent && <AlertCircle size={16} color="#1A6EE3" style={{ flexShrink: 0, marginTop: 2 }} />}
              </div>
            ))}
          </div>
          <button className="btn-ghost" style={{ width: '100%', marginTop: 16, justifyContent: 'center' }}>
            Ver agenda completa <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}

