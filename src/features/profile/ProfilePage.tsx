import { Brain, Heart, Calendar, MapPin, Phone, Edit2, Star, Activity } from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area
} from 'recharts'

const evalHistory = [
  { date: 'Ene', score: 68 }, { date: 'Feb', score: 71 }, { date: 'Mar', score: 74 },
  { date: 'Abr', score: 70 }, { date: 'May', score: 76 }, { date: 'Jun', score: 80 }, { date: 'Jul', score: 85 },
]

const evaluations = [
  { date: '24 Jul 2026', score: 85, level: 'Normal', time: '12:34', domains: ['Memoria: 85', 'Atención: 78', 'Lenguaje: 90'] },
  { date: '24 Jun 2026', score: 80, level: 'Normal', time: '11:20', domains: ['Memoria: 78', 'Atención: 82', 'Lenguaje: 87'] },
  { date: '24 May 2026', score: 76, level: 'Normal', time: '13:45', domains: ['Memoria: 72', 'Atención: 75', 'Lenguaje: 84'] },
  { date: '24 Abr 2026', score: 70, level: 'Leve', time: '10:05', domains: ['Memoria: 68', 'Atención: 70', 'Lenguaje: 79'] },
]

const moodHistory = [
  { day: 'Lun', mood: 4 }, { day: 'Mar', mood: 3 }, { day: 'Mié', mood: 5 },
  { day: 'Jue', mood: 4 }, { day: 'Vie', mood: 5 }, { day: 'Sáb', mood: 4 }, { day: 'Dom', mood: 5 },
]

const activities = [
  { name: 'Ejercicios de memoria', freq: 'Diario', done: true, code: 'EM' },
  { name: 'Caminata matutina', freq: 'Diario', done: true, code: 'CM' },
  { name: 'Lectura de noticias', freq: '3x semana', done: false, code: 'LN' },
  { name: 'Taller de tejido CIAM', freq: 'Martes y Jueves', done: false, code: 'TT' },
  { name: 'Sesión de musicoterapia', freq: 'Viernes', done: true, code: 'SM' },
]

const moodLabel = (v: number) => ['Bajo', 'Regular', 'Estable', 'Bueno', 'Muy bueno'][v - 1]

export default function Profile() {
  return (
    <div style={{ padding: '0 40px 40px' }}>
      {/* Profile header */}
      <div className="card" style={{ padding: 36, marginBottom: 24, display: 'flex', alignItems: 'flex-start', gap: 28, flexWrap: 'wrap' }}>
        <div style={{
          width: 96, height: 96, borderRadius: 24,
          background: 'linear-gradient(135deg, #1A6EE3, #16A97A)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 36, color: 'white', fontWeight: 800, flexShrink: 0,
        }}>
          RE
        </div>
        <div style={{ flex: 1, minWidth: 240 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
            <h2 style={{ fontSize: 26, fontWeight: 800, margin: 0 }}>Rosa Elena Mamani Quispe</h2>
            <button className="btn-ghost" style={{ padding: '6px 12px', fontSize: 13 }}>
              <Edit2 size={14} /> Editar
            </button>
          </div>
          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', marginBottom: 16 }}>
            {[
              { icon: Calendar, text: '72 años - Nac. 15 Mar 1953' },
              { icon: MapPin, text: 'Av. Los Álamos 248, Cusco' },
              { icon: Phone, text: '+51 984 231 456' },
            ].map((item) => (
              <span key={item.text} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: 'var(--muted-foreground)' }}>
                <item.icon size={14} />
                {item.text}
              </span>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <span className="badge badge-success"><Activity size={12} /> Activa</span>
            <span className="badge badge-info"><Brain size={12} /> Nivel: Normal</span>
            <span className="badge badge-neutral"><Star size={12} /> 24 evaluaciones</span>
            <span className="badge" style={{ background: '#F3E8FF', color: '#6D28D9' }}>
              <Heart size={12} /> Familiar: Luis Mamani - 984 100 200
            </span>
          </div>
        </div>
        {/* Mini score */}
        <div style={{
          textAlign: 'center', padding: '20px 24px', borderRadius: 16,
          background: 'linear-gradient(135deg, #EBF3FF, #E0F5EE)',
          border: '1px solid var(--border)', flexShrink: 0,
        }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--muted-foreground)', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 4px' }}>
            Último puntaje
          </p>
          <div className="score-number" style={{ fontSize: 48 }}>85</div>
          <p style={{ fontSize: 13, color: 'var(--muted-foreground)', margin: '4px 0 0' }}>24 Jul 2026</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
        {/* Score evolution */}
        <div className="card" style={{ padding: 28 }}>
          <p className="section-label">Evolución cognitiva</p>
          <h3 style={{ fontSize: 19, fontWeight: 700, margin: '0 0 20px' }}>Puntajes históricos 2026</h3>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={evalHistory}>
              <defs>
                <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1A6EE3" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#1A6EE3" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#D4E4F4" />
              <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#5A7089' }} axisLine={false} tickLine={false} />
              <YAxis domain={[50, 100]} tick={{ fontSize: 12, fill: '#5A7089' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #D4E4F4', borderRadius: 10, fontSize: 13 }} />
              <Area type="monotone" dataKey="score" stroke="#1A6EE3" strokeWidth={3} fill="url(#scoreGrad)" dot={{ r: 4, fill: '#1A6EE3' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Mood tracking */}
        <div className="card" style={{ padding: 28 }}>
          <p className="section-label">Estado emocional</p>
          <h3 style={{ fontSize: 19, fontWeight: 700, margin: '0 0 20px' }}>Esta semana</h3>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'space-between', marginBottom: 20 }}>
            {moodHistory.map((d) => (
              <div key={d.day} style={{ textAlign: 'center', flex: 1 }}>
                <div style={{
                  fontSize: 13, marginBottom: 6, fontWeight: 800,
                  filter: `opacity(${0.5 + d.mood * 0.1})`,
                }}>{moodLabel(d.mood)}</div>
                <p style={{ fontSize: 12, color: 'var(--muted-foreground)', margin: 0, fontWeight: 600 }}>{d.day}</p>
                <div style={{
                  height: `${d.mood * 8}px`, width: 8, borderRadius: 99,
                  background: d.mood >= 4 ? '#16A97A' : d.mood === 3 ? '#F59E0B' : '#E53935',
                  margin: '6px auto 0',
                }} />
              </div>
            ))}
          </div>
          <div style={{ padding: '12px 16px', borderRadius: 10, background: '#ECFDF5', border: '1px solid #A7F3D0' }}>
            <p style={{ fontSize: 14, color: '#0D5A45', margin: 0, fontWeight: 500 }}>
              Estado emocional promedio: <strong>Muy bueno</strong>. Favorable para actividades cognitivas.
            </p>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24 }}>
        {/* Evaluation history timeline */}
        <div className="card" style={{ padding: 28 }}>
          <p className="section-label">Historial de evaluaciones</p>
          <h3 style={{ fontSize: 19, fontWeight: 700, margin: '0 0 24px' }}>Últimas 4 evaluaciones</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {evaluations.map((ev, i) => {
              const isUp = i < evaluations.length - 1 && ev.score > evaluations[i + 1].score
              return (
                <div key={i} className="timeline-item" style={{ paddingBottom: i < evaluations.length - 1 ? 20 : 0 }}>
                  <div className="timeline-dot" style={{
                    background: ev.level === 'Normal' ? '#16A97A' : '#F59E0B',
                  }}>
                    {ev.score}
                  </div>
                  <div style={{ flex: 1, paddingTop: 4 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                      <span style={{ fontWeight: 700, fontSize: 15 }}>{ev.date}</span>
                      <span className={`badge ${ev.level === 'Normal' ? 'badge-success' : 'badge-warning'}`}>{ev.level}</span>
                      <span style={{ fontSize: 13, color: 'var(--muted-foreground)', marginLeft: 'auto' }}>
                        ⏱ {ev.time}
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {ev.domains.map((d) => (
                        <span key={d} className="badge badge-neutral" style={{ fontSize: 12 }}>{d}</span>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Suggested activities */}
        <div className="card" style={{ padding: 28 }}>
          <p className="section-label">Plan de actividades</p>
          <h3 style={{ fontSize: 19, fontWeight: 700, margin: '0 0 20px' }}>Actividades sugeridas</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {activities.map((act) => (
              <div key={act.name} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
                borderRadius: 10,
                background: act.done ? '#ECFDF5' : 'var(--muted)',
                border: `1px solid ${act.done ? '#A7F3D0' : 'var(--border)'}`,
              }}>
                <span style={{ width: 34, height: 34, borderRadius: 10, background: act.done ? '#D1FAE5' : '#E5E7EB', color: act.done ? '#0D5A45' : '#5A7089', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 800, flexShrink: 0 }}>{act.code}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontWeight: 600, fontSize: 14, margin: 0, color: 'var(--foreground)' }}>{act.name}</p>
                  <p style={{ fontSize: 12, color: 'var(--muted-foreground)', margin: '2px 0 0' }}>{act.freq}</p>
                </div>
                <div style={{
                  width: 24, height: 24, borderRadius: '50%',
                  background: act.done ? '#16A97A' : 'var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  {act.done && <span style={{ color: 'white', fontSize: 14 }}>✓</span>}
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16, padding: '10px 14px', borderRadius: 10, background: '#EBF3FF', border: '1px solid #BFDBFE' }}>
            <p style={{ fontSize: 13, color: '#1E40AF', margin: 0 }}>
              <strong>3/5</strong> actividades completadas hoy · ¡Siga así!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}


