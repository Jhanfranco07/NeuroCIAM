import { useState } from 'react'
import { AlertTriangle, AlertCircle, Info, CheckCircle2, Clock, User, Brain, ChevronRight, X } from 'lucide-react'

type Priority = 'Alta' | 'Media' | 'Baja'

interface Alert {
  id: number
  title: string
  patient: string
  age: number
  detail: string
  priority: Priority
  time: string
  read: boolean
  recommendation: string
}

const alertsData: Alert[] = [
  {
    id: 1,
    title: 'Deterioro cognitivo acelerado detectado',
    patient: 'María Luisa Vargas',
    age: 75,
    detail: 'Disminución de 12 puntos en 30 días. Puntaje actual: 45/100. Tres dominios por debajo del umbral crítico.',
    priority: 'Alta',
    time: 'Hace 2 horas',
    read: false,
    recommendation: 'Evaluación presencial urgente con neuropsicólogo. Notificar a familiar de contacto. Considerar derivación a especialista.',
  },
  {
    id: 2,
    title: 'Baja en rendimiento de memoria',
    patient: 'Juan Carlos Quispe',
    age: 68,
    detail: 'Puntaje de memoria cayó de 78 a 55 en dos evaluaciones consecutivas. Posible inicio de deterioro leve.',
    priority: 'Alta',
    time: 'Hace 5 horas',
    read: false,
    recommendation: 'Programar evaluación neuropsicológica. Incrementar actividades de memoria. Revisión de medicación.',
  },
  {
    id: 3,
    title: 'Tendencia irregular en atención visual',
    patient: 'Pedro Antonio Cruz',
    age: 70,
    detail: 'Variabilidad alta entre sesiones (±15 puntos). Patrón inconsistente en las últimas 3 semanas.',
    priority: 'Media',
    time: 'Ayer, 14:30',
    read: false,
    recommendation: 'Monitoreo más frecuente. Verificar condiciones en que se realizan las evaluaciones. Descartar factores externos.',
  },
  {
    id: 4,
    title: 'Evaluación no completada',
    patient: 'Carmen Rosa Torres',
    age: 66,
    detail: 'No ha completado ninguna evaluación en los últimos 15 días. Última vez activa: 8 Jul 2026.',
    priority: 'Media',
    time: 'Hace 2 días',
    read: true,
    recommendation: 'Contactar a la paciente para motivar retorno. Verificar estado de salud. Revisar si hay barreras tecnológicas.',
  },
  {
    id: 5,
    title: 'Leve disminución en orientación temporal',
    patient: 'Ana María Paredes',
    age: 71,
    detail: 'Dominio de orientación temporal bajó 8 puntos. Resto de dominios estables.',
    priority: 'Baja',
    time: 'Hace 3 días',
    read: true,
    recommendation: 'Incluir ejercicios de orientación en el plan semanal. Monitorear en próxima evaluación.',
  },
  {
    id: 6,
    title: 'Deterioro severo - caso crítico',
    patient: 'Luis Alberto Flores',
    age: 79,
    detail: 'Puntaje actual 38/100. Caída de 18 puntos. Todos los dominios en nivel crítico. Posible demencia incipiente.',
    priority: 'Alta',
    time: 'Hace 4 días',
    read: true,
    recommendation: 'Derivación urgente a neurología. Evaluación de capacidad para actividades diarias. Coordinación con familia y servicios sociales.',
  },
]

const priorityConfig = {
  Alta: {
    cls: 'alert-high',
    badge: 'badge-danger',
    icon: AlertTriangle,
    color: '#E53935',
    dot: '#E53935',
  },
  Media: {
    cls: 'alert-medium',
    badge: 'badge-warning',
    icon: AlertCircle,
    color: '#F59E0B',
    dot: '#F59E0B',
  },
  Baja: {
    cls: 'alert-low',
    badge: 'badge-success',
    icon: Info,
    color: '#16A97A',
    dot: '#16A97A',
  },
}

export default function Alerts() {
  const [filter, setFilter] = useState<'Todos' | Priority>('Todos')
  const [expandedId, setExpandedId] = useState<number | null>(null)

  const filtered = alertsData.filter(a => filter === 'Todos' || a.priority === filter)
  const unread = alertsData.filter(a => !a.read).length
  const high = alertsData.filter(a => a.priority === 'Alta').length
  const medium = alertsData.filter(a => a.priority === 'Media').length
  const low = alertsData.filter(a => a.priority === 'Baja').length

  return (
    <div style={{ padding: '0 40px 40px' }}>
      {/* Summary strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
        {[
          { label: 'Sin leer', value: unread, color: '#1A6EE3', bg: '#EBF3FF' },
          { label: 'Prioridad Alta', value: high, color: '#E53935', bg: '#FEF2F2' },
          { label: 'Prioridad Media', value: medium, color: '#F59E0B', bg: '#FFFBEB' },
          { label: 'Prioridad Baja', value: low, color: '#16A97A', bg: '#ECFDF5' },
        ].map((s) => (
          <div key={s.label} className="stat-card" style={{ background: s.bg, border: `1px solid ${s.color}22` }}>
            <p style={{ fontSize: 13, fontWeight: 600, color: s.color, opacity: 0.8, textTransform: 'uppercase', letterSpacing: '0.06em', margin: '0 0 8px' }}>
              {s.label}
            </p>
            <p style={{ fontSize: 40, fontWeight: 800, color: s.color, margin: 0, letterSpacing: '-0.03em' }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
        {(['Todos', 'Alta', 'Media', 'Baja'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '10px 20px',
              borderRadius: 10,
              border: filter === f ? '1.5px solid var(--primary)' : '1.5px solid var(--border)',
              background: filter === f ? '#EBF3FF' : 'var(--card)',
              color: filter === f ? 'var(--primary)' : 'var(--muted-foreground)',
              fontWeight: 600,
              fontSize: 14,
              cursor: 'pointer',
              transition: 'all 0.15s',
            }}
          >
            {f}
            {f !== 'Todos' && (
              <span style={{
                marginLeft: 8, padding: '2px 8px', borderRadius: 99, fontSize: 12,
                background: f === 'Alta' ? '#FEE2E2' : f === 'Media' ? '#FEF3C7' : '#D1FAE5',
                color: f === 'Alta' ? '#E53935' : f === 'Media' ? '#D97706' : '#16A97A',
              }}>
                {f === 'Alta' ? high : f === 'Media' ? medium : low}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Alert cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {filtered.map((alert) => {
          const cfg = priorityConfig[alert.priority]
          const Icon = cfg.icon
          const expanded = expandedId === alert.id
          return (
            <div
              key={alert.id}
              className={`alert-card ${cfg.cls}`}
              style={{ cursor: 'pointer', opacity: alert.read ? 0.8 : 1 }}
              onClick={() => setExpandedId(expanded ? null : alert.id)}
            >
              <div style={{
                width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                background: cfg.color + '18',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon size={22} color={cfg.color} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, flexWrap: 'wrap' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
                      {!alert.read && (
                        <span style={{ width: 8, height: 8, borderRadius: '50%', background: cfg.dot, flexShrink: 0 }} />
                      )}
                      <p style={{ fontWeight: 700, fontSize: 16, margin: 0, color: 'var(--foreground)' }}>{alert.title}</p>
                      <span className={`badge ${cfg.badge}`}>{alert.priority}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6, flexWrap: 'wrap' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 14, fontWeight: 600, color: 'var(--foreground)' }}>
                        <User size={13} /> {alert.patient}, {alert.age} años
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: 'var(--muted-foreground)' }}>
                        <Clock size={12} /> {alert.time}
                      </span>
                    </div>
                    <p style={{ fontSize: 14, color: 'var(--muted-foreground)', margin: 0, lineHeight: 1.5 }}>{alert.detail}</p>
                  </div>
                  <ChevronRight size={18} color="var(--muted-foreground)" style={{ transform: expanded ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s', flexShrink: 0, marginTop: 2 }} />
                </div>

                {expanded && (
                  <div style={{
                    marginTop: 16, padding: '16px', borderRadius: 10,
                    background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(255,255,255,0.5)',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                      <Brain size={16} color="#1A6EE3" style={{ marginTop: 2, flexShrink: 0 }} />
                      <div>
                        <p style={{ fontWeight: 700, fontSize: 14, margin: '0 0 4px', color: '#1E40AF' }}>
                          Recomendación IA NeuroCIAM
                        </p>
                        <p style={{ fontSize: 14, color: 'var(--foreground)', margin: 0, lineHeight: 1.6 }}>
                          {alert.recommendation}
                        </p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                      <button className="btn-primary" style={{ padding: '10px 20px', fontSize: 14 }}>
                        <CheckCircle2 size={15} /> Marcar atendida
                      </button>
                      <button className="btn-ghost" style={{ padding: '10px 18px', fontSize: 14 }}>
                        Ver perfil del paciente
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <CheckCircle2 size={56} color="#16A97A" style={{ margin: '0 auto 16px' }} />
          <h3 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 8px' }}>Sin alertas en esta categoría</h3>
          <p style={{ color: 'var(--muted-foreground)' }}>Todos los pacientes de esta prioridad están bien monitoreados.</p>
        </div>
      )}
    </div>
  )
}

