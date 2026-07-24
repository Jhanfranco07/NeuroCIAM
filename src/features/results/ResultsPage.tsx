import {
  TrendingUp, Brain, Clock, Award, ChevronRight, Star,
  Lightbulb, Heart, CheckCircle2, Footprints, Music, Users
} from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, Radar, Legend
} from 'recharts'

const evolutionData = [
  { date: 'Ene', score: 68, prev: 61 },
  { date: 'Feb', score: 71, prev: 65 },
  { date: 'Mar', score: 74, prev: 68 },
  { date: 'Abr', score: 70, prev: 70 },
  { date: 'May', score: 76, prev: 72 },
  { date: 'Jun', score: 80, prev: 75 },
  { date: 'Jul', score: 85, prev: 78 },
]

const radarData = [
  { subject: 'Memoria', A: 85, fullMark: 100 },
  { subject: 'Atención', A: 78, fullMark: 100 },
  { subject: 'Lenguaje', A: 90, fullMark: 100 },
  { subject: 'Orientación', A: 82, fullMark: 100 },
  { subject: 'Cálculo', A: 72, fullMark: 100 },
  { subject: 'Praxis', A: 88, fullMark: 100 },
]

const domainScores = [
  { domain: 'Memoria', score: 85, color: '#1A6EE3' },
  { domain: 'Atención', score: 78, color: '#16A97A' },
  { domain: 'Lenguaje', score: 90, color: '#8B5CF6' },
  { domain: 'Orientación', score: 82, color: '#F59E0B' },
  { domain: 'Cálculo', score: 72, color: '#E53935' },
  { domain: 'Praxis', score: 88, color: '#06B6D4' },
]

const recommendations = [
  { icon: Brain, title: 'Ejercicios de memoria', desc: 'Practique actividades de recordatorio como leer y recitar poemas cortos diariamente.', priority: 'Alta' },
  { icon: Footprints, title: 'Actividad física suave', desc: 'Caminatas de 20 minutos al día mejoran la circulación cerebral significativamente.', priority: 'Alta' },
  { icon: Music, title: 'Musicoterapia', desc: 'Escuchar música familiar estimula áreas cognitivas asociadas a la memoria emocional.', priority: 'Media' },
  { icon: Users, title: 'Interacción social', desc: 'Participar en actividades grupales en el CIAM fortalece la cognición social.', priority: 'Media' },
]

const positiveMessages = [
  '¡Rosa, usted es increíble! Ha mejorado 7 puntos este mes.',
  'Su dedicación y constancia están dando resultados muy positivos.',
  'El equipo del CIAM está muy orgulloso de su progreso.',
]

interface ResultsProps {
  onNavigate: (page: string) => void
}

export default function Results({ onNavigate }: ResultsProps) {
  return (
    <div style={{ padding: '0 40px 40px' }}>
      {/* Score hero */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 24, marginBottom: 32 }}>
        <div className="card" style={{ padding: 36 }}>
          <p className="section-label">Última Evaluación - 24 Julio 2026</p>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 24, marginBottom: 24 }}>
            <div>
              <div className="score-number">85</div>
              <p style={{ fontSize: 18, color: 'var(--muted-foreground)', margin: '4px 0 0' }}>puntos de 100</p>
            </div>
            <div style={{ marginBottom: 12 }}>
              <span className="badge badge-success" style={{ fontSize: 16, padding: '8px 16px', marginBottom: 8, display: 'inline-flex' }}>
                <TrendingUp size={16} />
                +7 pts vs anterior
              </span>
              <p style={{ fontSize: 14, color: 'var(--muted-foreground)', margin: 0 }}>Mejor resultado del año</p>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {[
              { label: 'Tiempo total', value: '12:34', icon: Clock },
              { label: 'Nivel cognitivo', value: 'Normal', icon: Brain },
              { label: 'Evaluación', value: '#24', icon: Award },
            ].map((item) => (
              <div key={item.label} style={{ padding: '14px', borderRadius: 10, background: 'var(--muted)', textAlign: 'center' }}>
                <item.icon size={18} color="var(--muted-foreground)" style={{ margin: '0 auto 8px' }} />
                <p style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>{item.value}</p>
                <p style={{ fontSize: 12, color: 'var(--muted-foreground)', margin: '3px 0 0' }}>{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Radar */}
        <div className="card" style={{ padding: 24 }}>
          <p className="section-label">Perfil Cognitivo</p>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#D4E4F4" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#5A7089' }} />
              <Radar name="Puntaje" dataKey="A" stroke="#1A6EE3" fill="#1A6EE3" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Domain breakdown */}
      <div className="card" style={{ padding: 28, marginBottom: 24 }}>
        <p className="section-label">Puntaje por Dominio</p>
        <h3 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 24px' }}>Desglose cognitivo detallado</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
          {domainScores.map((d) => (
            <div key={d.domain}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontSize: 15, fontWeight: 600 }}>{d.domain}</span>
                <span style={{ fontSize: 15, fontWeight: 700, color: d.color }}>{d.score}</span>
              </div>
              <div className="progress-bar" style={{ height: 12 }}>
                <div style={{ height: '100%', width: `${d.score}%`, background: d.color, borderRadius: 99, transition: 'width 1s ease' }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24, marginBottom: 24 }}>
        {/* Evolution chart */}
        <div className="card" style={{ padding: 28 }}>
          <p className="section-label">Evolución Histórica</p>
          <h3 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 24px' }}>Comparativa con año anterior</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={evolutionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#D4E4F4" />
              <XAxis dataKey="date" tick={{ fontSize: 13, fill: '#5A7089' }} axisLine={false} tickLine={false} />
              <YAxis domain={[50, 100]} tick={{ fontSize: 13, fill: '#5A7089' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: '#fff', border: '1px solid #D4E4F4', borderRadius: 10, fontSize: 13 }}
              />
              <Legend wrapperStyle={{ fontSize: 13, paddingTop: 12 }} />
              <Line type="monotone" dataKey="score" name="2026" stroke="#1A6EE3" strokeWidth={3} dot={{ r: 4, fill: '#1A6EE3' }} />
              <Line type="monotone" dataKey="prev" name="2025" stroke="#D4E4F4" strokeWidth={2} strokeDasharray="4 4" dot={{ r: 3, fill: '#D4E4F4' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Motivational message */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ padding: 24, background: 'linear-gradient(135deg, #ECFDF5, #E0F5EE)', border: '1px solid #A7F3D0', flex: 1 }}>
            <CheckCircle2 size={36} color="#16A97A" style={{ marginBottom: 12 }} />
            <p className="section-label" style={{ color: '#0D5A45' }}>Mensaje de su equipo</p>
            {positiveMessages.map((msg, i) => (
              <p key={i} style={{ fontSize: 15, color: '#0D5A45', fontWeight: i === 0 ? 700 : 400, margin: '0 0 8px', lineHeight: 1.5 }}>{msg}</p>
            ))}
          </div>
          <div className="card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <Star size={18} color="#F59E0B" />
              <span style={{ fontWeight: 700, fontSize: 15 }}>Logro desbloqueado</span>
            </div>
            <span className="badge badge-warning" style={{ fontSize: 14, padding: '8px 14px' }}>7 días de racha</span>
            <p style={{ fontSize: 13, color: 'var(--muted-foreground)', margin: '12px 0 0' }}>Ha completado evaluaciones 7 días seguidos</p>
          </div>
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="card" style={{ padding: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: '#EBF3FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Lightbulb size={18} color="#1A6EE3" />
          </div>
          <div>
            <p className="section-label" style={{ margin: 0 }}>IA NeuroCIAM</p>
            <h3 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Recomendaciones personalizadas</h3>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
          {recommendations.map((rec) => (
            <div key={rec.title} className="card" style={{ padding: 20, border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                <rec.icon size={30} color="#1A6EE3" style={{ flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <p style={{ fontWeight: 700, fontSize: 15, margin: 0 }}>{rec.title}</p>
                    <span className={`badge ${rec.priority === 'Alta' ? 'badge-danger' : 'badge-warning'}`} style={{ fontSize: 11 }}>
                      {rec.priority}
                    </span>
                  </div>
                  <p style={{ fontSize: 14, color: 'var(--muted-foreground)', margin: 0, lineHeight: 1.5 }}>{rec.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <button className="btn-secondary" style={{ marginTop: 20 }} onClick={() => onNavigate('profile')}>
          <Heart size={16} />
          Ver plan completo de actividades
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  )
}


