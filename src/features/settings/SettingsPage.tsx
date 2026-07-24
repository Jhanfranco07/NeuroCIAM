import { useEffect, useMemo, useState } from 'react'
import { Settings, Clock, Zap, Eye, Brain } from 'lucide-react'

const defaultGameConfig = [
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

const STORAGE_KEY = 'neurociam-game-config'

type LevelConfig = {
  label: string
  duration: string
  challenge: string
  notes: string
}

type GameConfig = {
  id: string
  title: string
  description: string
  icon: typeof Brain
  levels: LevelConfig[]
}

export default function SettingsPage() {
  const [gameConfig, setGameConfig] = useState<GameConfig[]>([])
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        setGameConfig(JSON.parse(stored))
        return
      } catch {
        // fallback to default config
      }
    }
    setGameConfig(defaultGameConfig)
  }, [])

  useEffect(() => {
    if (!gameConfig.length) return
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(gameConfig))
  }, [gameConfig])

  const handleLevelChange = (gameId: string, levelLabel: string, field: keyof LevelConfig, value: string) => {
    setGameConfig((current) =>
      current.map((game) => {
        if (game.id !== gameId) return game
        return {
          ...game,
          levels: game.levels.map((level) =>
            level.label !== levelLabel ? level : { ...level, [field]: value },
          ),
        }
      }),
    )
    setSaved(false)
  }

  const resetDefaults = () => {
    setGameConfig(defaultGameConfig)
    setSaved(false)
  }

  const saveConfig = () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(gameConfig))
    setSaved(true)
  }

  const gameConfigReady = useMemo(() => gameConfig.length > 0, [gameConfig])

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
              <h1 style={{ fontSize: 32, margin: 0 }}>Editar parámetros de cada nivel</h1>
            </div>
          </div>
          <p style={{ color: 'var(--muted-foreground)', fontSize: 16, lineHeight: 1.8, margin: 0 }}>
            Cambia la duración, el desafío y las notas de cada nivel. Los cambios se guardan en el navegador para que puedas revisar la configuración personalizada en cada sesión.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 22 }}>
            <button className="btn-primary" onClick={saveConfig} style={{ minWidth: 160 }}>
              Guardar cambios
            </button>
            <button className="btn-secondary" onClick={resetDefaults} style={{ minWidth: 160 }}>
              Restaurar valores por defecto
            </button>
            {saved && <span style={{ alignSelf: 'center', color: '#16A97A', fontWeight: 600 }}>Guardado</span>}
          </div>
        </div>

        <div className="settings-grid">
          {gameConfigReady && gameConfig.map((game) => {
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
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                          <p style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>{level.label}</p>
                          <input
                            type="text"
                            value={level.duration}
                            onChange={(event) => handleLevelChange(game.id, level.label, 'duration', event.target.value)}
                            style={{ width: 160, padding: '8px 12px', borderRadius: 12, border: '1px solid var(--border)', background: 'white' }}
                            aria-label={`Duración de ${level.label} en ${game.title}`}
                          />
                        </div>
                        <label style={{ display: 'grid', gap: 8 }}>
                          <span style={{ color: 'var(--muted-foreground)', fontSize: 13 }}>Descripción del desafío</span>
                          <input
                            type="text"
                            value={level.challenge}
                            onChange={(event) => handleLevelChange(game.id, level.label, 'challenge', event.target.value)}
                            style={{ width: '100%', padding: '10px 12px', borderRadius: 12, border: '1px solid var(--border)', background: 'white' }}
                          />
                        </label>
                        <label style={{ display: 'grid', gap: 8 }}>
                          <span style={{ color: 'var(--muted-foreground)', fontSize: 13 }}>Notas</span>
                          <textarea
                            value={level.notes}
                            onChange={(event) => handleLevelChange(game.id, level.label, 'notes', event.target.value)}
                            rows={2}
                            style={{ width: '100%', padding: '10px 12px', borderRadius: 12, border: '1px solid var(--border)', background: 'white', resize: 'vertical' }}
                          />
                        </label>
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
