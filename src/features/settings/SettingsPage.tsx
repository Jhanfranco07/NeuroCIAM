import { Settings, Clock, Zap, Eye, Brain } from 'lucide-react'

const gameConfig = [
  {
    id: 'memory',
    title: 'Memoria Visual',
    description: 'Cada nivel muestra un conjunto de imágenes por unos segundos y luego pregunta cuál apareció.',
    icon: Brain,
    levels: [
      { label: 'Nivel 1', duration: '3 segundos', challenge: '4 imágenes', notes: 'Vista breve para memoria inmediata' },
      { label: 'Nivel 2', duration: '4 segundos', challenge: '4 imágenes', notes: 'Aumento ligero de complejidad' },
      { label: 'Nivel 3', duration: '4 segundos', challenge: '5 imágenes', notes: 'Más imágenes para retener' },
      { label: 'Nivel 4', duration: '5 segundos', challenge: '5 imágenes', notes: 'Desafío de memoria visual avanzado' },
    ],
  },
  {
    id: 'sequence',
    title: 'Secuencias Lógicas',
    description: 'Encuentra el siguiente número o símbolo en la secuencia propuesta.',
    icon: Zap,
    levels: [
      { label: 'Nivel 1', duration: '20 segundos', challenge: 'Secuencias simples', notes: 'Patrones aritméticos básicos' },
      { label: 'Nivel 2', duration: '25 segundos', challenge: 'Patrones crecientes', notes: 'Secuencias con multiplicación' },
      { label: 'Nivel 3', duration: '25 segundos', challenge: 'Secuencias mixtas', notes: 'Incrementos y repeticiones' },
      { label: 'Nivel 4', duration: '30 segundos', challenge: 'Patrones complejos', notes: 'Pensamiento lógico rápido' },
    ],
  },
  {
    id: 'temporal',
    title: 'Orientación Temporal',
    description: 'Responde sobre la fecha, el día y la estación actual.',
    icon: Clock,
    levels: [
      { label: 'Nivel 1', duration: '15 segundos', challenge: 'Mes actual', notes: 'Fácil y directo' },
      { label: 'Nivel 2', duration: '18 segundos', challenge: 'Día de la semana', notes: 'Orientación de calendario' },
      { label: 'Nivel 3', duration: '20 segundos', challenge: 'Estación del año', notes: 'Contexto estacional' },
      { label: 'Nivel 4', duration: '22 segundos', challenge: 'Cálculos de días', notes: 'Razonamiento temporal' },
    ],
  },
  {
    id: 'attention',
    title: 'Atención Visual',
    description: 'Encuentra el objeto que es diferente en la grilla.',
    icon: Eye,
    levels: [
      { label: 'Nivel 1', duration: '20 segundos', challenge: 'Un objeto distinto', notes: 'Búsqueda visual simple' },
      { label: 'Nivel 2', duration: '22 segundos', challenge: 'Dos tonos similares', notes: 'Mayor atención a detalles' },
      { label: 'Nivel 3', duration: '25 segundos', challenge: 'Formas y colores', notes: 'Patrones visuales complejos' },
      { label: 'Nivel 4', duration: '28 segundos', challenge: 'Distractores múltiples', notes: 'Desafío de concentración' },
    ],
  },
]

export default function SettingsPage() {
  return (
    <div className="page-shell">
      <div style={{ maxWidth: 980, margin: '0 auto' }}>
        <div className="card" style={{ padding: 28, marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
            <div style={{ width: 58, height: 58, borderRadius: 18, background: 'rgba(26,46,89,0.12)', display: 'grid', placeItems: 'center' }}>
              <Settings size={28} color="#1A6EE3" />
            </div>
            <div>
              <p className="section-label" style={{ marginBottom: 6 }}>Configuración de juegos</p>
              <h1 style={{ fontSize: 32, margin: 0 }}>Duración y niveles por actividad</h1>
            </div>
          </div>
          <p style={{ color: 'var(--muted-foreground)', fontSize: 16, lineHeight: 1.8, margin: 0 }}>
            Aquí puedes revisar la configuración de cada modo de evaluación. Cada nivel muestra la duración estimada y el tipo de desafío para que los supervisores conozcan cómo se estructura la evaluación.
          </p>
        </div>

        <div className="settings-grid">
          {gameConfig.map((game) => {
            const Icon = game.icon
            return (
              <div key={game.id} className="card" style={{ padding: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                  <div style={{ width: 46, height: 46, borderRadius: 14, background: '#EAF4FF', display: 'grid', placeItems: 'center' }}>
                    <Icon size={24} color='#1A6EE3' />
                  </div>
                  <div>
                    <h2 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>{game.title}</h2>
                    <p style={{ fontSize: 14, color: 'var(--muted-foreground)', margin: 0 }}>{game.description}</p>
                  </div>
                </div>

                <div style={{ display: 'grid', gap: 14 }}>
                  {game.levels.map((level) => (
                    <div key={level.label} className="card" style={{ padding: 18, borderRadius: 18, background: 'var(--muted)', border: '1px solid var(--border)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                        <div>
                          <p style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>{level.label}</p>
                          <p style={{ margin: '4px 0 0', color: 'var(--muted-foreground)', fontSize: 13 }}>{level.challenge}</p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: 'var(--primary)' }}>{level.duration}</p>
                          <p style={{ margin: '4px 0 0', color: 'var(--muted-foreground)', fontSize: 13 }}>{level.notes}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
