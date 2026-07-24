import { useState, useEffect, useRef } from 'react'
import { Brain, Clock, ChevronRight, CheckCircle2, X, Zap, Eye, Timer } from 'lucide-react'

type GameType = 'memory' | 'sequence' | 'temporal' | 'attention' | null

interface AssessmentProps {
  onNavigate: (page: string) => void
}

const gameList = [
  { id: 'memory', label: 'Memoria Visual', desc: 'Recuerde y seleccione las imágenes mostradas', icon: Brain, color: '#1A6EE3', code: 'MV' },
  { id: 'sequence', label: 'Secuencias Lógicas', desc: 'Complete el patrón numérico o visual', icon: Zap, color: '#8B5CF6', code: 'SL' },
  { id: 'temporal', label: 'Orientación Temporal', desc: 'Preguntas sobre fecha, mes y estación', icon: Clock, color: '#16A97A', code: 'OT' },
  { id: 'attention', label: 'Atención Visual', desc: 'Encuentre el elemento diferente en la grilla', icon: Eye, color: '#F59E0B', code: 'AV' },
]

type Challenge = {
  prompt: string
  options: string[]
  answer: string
  display?: string[]
  grid?: string[]
  questionText?: string
  detail?: string
}

const memoryChallenges: Challenge[] = [
  {
    prompt: 'Memorice estas 4 imágenes por 3 segundos',
    display: ['Casa', 'Flor', 'Llave', 'Sol'],
    options: ['Casa', 'Flor', 'Llave', 'Sol', 'Luna', 'Libro'],
    answer: 'Sol',
    detail: 'Observe bien los cuatro elementos antes de responder',
  },
  {
    prompt: '¿Cuál de estas imágenes estaba en la tarjeta?',
    display: ['Manzana', 'Zapato', 'Reloj', 'Gato'],
    options: ['Manzana', 'Zapato', 'Reloj', 'Gato', 'Silla', 'Sombrero'],
    answer: 'Reloj',
    detail: 'Recuerde la orientación y el color de cada figura',
  },
  {
    prompt: 'Memorice estas 4 imágenes por 3 segundos',
    display: ['Libro', 'Taza', 'Luna', 'Avión'],
    options: ['Libro', 'Taza', 'Luna', 'Avión', 'Carta', 'Manzana'],
    answer: 'Luna',
    detail: 'Concéntrese en los objetos que aparecen juntos',
  },
  {
    prompt: '¿Cuál imagen vio hace un momento?',
    display: ['Reloj', 'Sol', 'Llave', 'Pez'],
    options: ['Reloj', 'Sol', 'Llave', 'Pez', 'Flor', 'Casa'],
    answer: 'Pez',
    detail: 'Use su memoria visual para seleccionar la respuesta correcta',
  },
]

const sequenceQuestions: Challenge[] = [
  { prompt: 'Complete la secuencia', questionText: '2, 4, 6, 8, ___', options: ['9', '10', '11', '12'], answer: '10', detail: 'Siga el patrón lógico de números pares.' },
  { prompt: 'Complete la secuencia', questionText: '1, 3, 9, 27, ___', options: ['54', '72', '81', '90'], answer: '81', detail: 'Cada número se multiplica por el siguiente.' },
  { prompt: 'Complete la secuencia', questionText: '5, 8, 11, 14, ___', options: ['16', '17', '18', '19'], answer: '17', detail: 'Los números aumentan de tres en tres.' },
  { prompt: 'Complete la secuencia', questionText: '3, 6, 12, 24, ___', options: ['30', '36', '48', '54'], answer: '48', detail: 'Cada número se duplica.' },
]

const temporalQuestions: Challenge[] = [
  { prompt: '¿En qué estación del año estamos?', options: ['Primavera', 'Verano', 'Otoño', 'Invierno'], answer: 'Invierno', detail: 'Revise la fecha actual y el clima.', },
  { prompt: '¿Cuál es el mes actual?', options: ['Mayo', 'Junio', 'Julio', 'Agosto'], answer: 'Julio', detail: 'Recuerde el mes en curso.', },
  { prompt: '¿Qué día de la semana viene después de hoy?', options: ['Lunes', 'Martes', 'Miércoles', 'Domingo'], answer: 'Martes', detail: 'Use la secuencia del calendario.', },
  { prompt: 'Si hoy es jueves, ¿qué día será pasado mañana?', options: ['Viernes', 'Sábado', 'Domingo', 'Lunes'], answer: 'Sábado', detail: 'Cuente dos días hacia adelante.', },
]

const attentionChallenges: (Challenge & { grid: string[] })[] = [
  {
    prompt: 'Encuentre el elemento diferente',
    grid: ['Azul', 'Azul', 'Azul', 'Azul', 'Azul', 'Azul', 'Verde', 'Azul', 'Azul', 'Azul', 'Azul', 'Azul'],
    options: ['Azul', 'Verde'],
    answer: 'Verde',
    detail: 'Sólo uno de los elementos cambia de color.',
  },
  {
    prompt: '¿Cuál figura es distinta?',
    grid: ['○', '○', '○', '○', '○', '○', '●', '○', '○', '○', '○', '○'],
    options: ['○', '●'],
    answer: '●',
    detail: 'Solo una figura tiene una forma diferente.',
  },
  {
    prompt: 'Encuentre el objeto único',
    grid: ['⭐', '⭐', '⭐', '⭐', '⭐', '⭐', '☀️', '⭐', '⭐', '⭐', '⭐', '⭐'],
    options: ['⭐', '☀️'],
    answer: '☀️',
    detail: 'Busque el elemento que se destaca.',
  },
  {
    prompt: 'Seleccione el color que no pertenece',
    grid: ['Rojo', 'Rojo', 'Rojo', 'Rojo', 'Naranja', 'Rojo', 'Rojo', 'Rojo', 'Rojo', 'Rojo', 'Rojo', 'Rojo'],
    options: ['Rojo', 'Naranja'],
    answer: 'Naranja',
    detail: 'Identifique el color diferente.',
  },
]

export default function Assessment({ onNavigate }: AssessmentProps) {
  const [phase, setPhase] = useState<'select' | 'game' | 'done'>('select')
  const [activeGame, setActiveGame] = useState<GameType>(null)
  const [step, setStep] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null)
  const [seconds, setSeconds] = useState(0)
  const [showMemory, setShowMemory] = useState(false)
  const [currentChallenge, setCurrentChallenge] = useState<Challenge | null>(null)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const totalSteps = 4

  useEffect(() => {
    if (phase === 'game') {
      timerRef.current = setInterval(() => setSeconds(s => s + 1), 1000)
      return () => { if (timerRef.current) clearInterval(timerRef.current) }
    }
  }, [phase])

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const formatTime = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

  const getChallenge = (game: GameType, index: number) => {
    if (game === 'memory') return memoryChallenges[index]
    if (game === 'sequence') return sequenceQuestions[index]
    if (game === 'temporal') return temporalQuestions[index]
    if (game === 'attention') return attentionChallenges[index]
    return sequenceQuestions[index]
  }

  const startGame = (id: GameType) => {
    const nextChallenge = getChallenge(id, 0)
    setActiveGame(id)
    setPhase('game')
    setStep(0)
    setScore(0)
    setSeconds(0)
    setSelected(null)
    setFeedback(null)
    setCurrentChallenge(nextChallenge)
    setShowMemory(id === 'memory')
    if (id === 'memory') {
      timeoutRef.current = setTimeout(() => setShowMemory(false), 2800)
    }
  }

  const advanceStep = (nextStep: number) => {
    const nextChallenge = getChallenge(activeGame, nextStep)
    setCurrentChallenge(nextChallenge)
    setSelected(null)
    setFeedback(null)
    setStep(nextStep)
    setShowMemory(activeGame === 'memory')
    if (activeGame === 'memory') {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => setShowMemory(false), 2800)
    }
  }

  const handleAnswer = (option: string) => {
    if (selected || !currentChallenge) return
    setSelected(option)
    const isCorrect = option === currentChallenge.answer
    setFeedback(isCorrect ? 'correct' : 'incorrect')
    if (isCorrect) setScore(s => s + 25)

    timeoutRef.current = setTimeout(() => {
      if (step + 1 >= totalSteps) {
        setPhase('done')
        if (timerRef.current) clearInterval(timerRef.current)
      } else {
        advanceStep(step + 1)
      }
    }, 1200)
  }

  const progress = ((step) / totalSteps) * 100

  if (phase === 'select') {
    return (
      <div className="page-shell">
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <div style={{ width: 72, height: 72, borderRadius: 20, background: 'linear-gradient(135deg, #1A6EE3, #16A97A)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
              <Brain size={36} color="white" />
            </div>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: 'var(--foreground)', margin: 0 }}>Evaluación Cognitiva</h2>
            <p style={{ fontSize: 17, color: 'var(--muted-foreground)', marginTop: 8 }}>
              Elija una actividad para comenzar su evaluación de hoy
            </p>
          </div>

          {/* Difficulty & info bar */}
          <div className="card assessment-info-bar">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Zap size={16} color="#F59E0B" />
              <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--foreground)' }}>Dificultad adaptativa</span>
              <div style={{ display: 'flex', gap: 4 }}>
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} style={{ width: 10, height: 10, borderRadius: 3, background: i <= 3 ? '#1A6EE3' : 'var(--border)' }} />
                ))}
              </div>
            </div>
            <div style={{ width: 1, height: 20, background: 'var(--border)' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Timer size={16} color="#5A7089" />
              <span style={{ fontSize: 14, color: 'var(--muted-foreground)' }}>Duración estimada: ~8 minutos</span>
            </div>
            <div style={{ width: 1, height: 20, background: 'var(--border)' }} />
            <span className="badge badge-info">Nivel: Intermedio</span>
          </div>

          <div className="assessment-grid">
            {gameList.map((game) => {
              const Icon = game.icon
              return (
                <button
                  key={game.id}
                  className="game-option"
                  style={{ minHeight: 160, cursor: 'pointer' }}
                  onClick={() => startGame(game.id as GameType)}
                >
                  <div style={{ width: 56, height: 56, borderRadius: 18, background: game.color + '12', color: game.color, display: 'grid', placeItems: 'center' }}>
                    <Icon size={24} />
                  </div>
                  <div>
                    <p style={{ fontSize: 18, fontWeight: 700, color: 'var(--foreground)', margin: '0 0 4px' }}>{game.label}</p>
                    <p style={{ fontSize: 14, color: 'var(--muted-foreground)', margin: 0, lineHeight: 1.5 }}>{game.desc}</p>
                  </div>
                  <span className="badge" style={{ background: game.color + '18', color: game.color }}>Iniciar</span>
                </button>
              )
            })}
          </div>

          <div className="card" style={{ padding: '20px 24px', marginTop: 24, background: '#EBF3FF', border: '1px solid #BFDBFE' }}>
            <p style={{ fontSize: 15, color: '#1E40AF', margin: 0, display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <Brain size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <span><strong>Consejo:</strong> Tómese el tiempo necesario. No hay prisa. Estas actividades están diseñadas para evaluarle con calma y precisión.</span>
            </p>
          </div>
        </div>
      </div>
    )
  }

  if (phase === 'done') {
    const finalScore = score
    const level = finalScore >= 75 ? 'Normal' : finalScore >= 50 ? 'Leve' : 'Bajo'
    const levelColor = finalScore >= 75 ? '#16A97A' : finalScore >= 50 ? '#F59E0B' : '#E53935'
    return (
      <div className="page-shell">
        <div style={{ maxWidth: 560, margin: '0 auto', textAlign: 'center' }}>
          <CheckCircle2 size={72} color="#16A97A" style={{ margin: '0 auto 16px' }} />
          <h2 style={{ fontSize: 30, fontWeight: 800, margin: '0 0 8px' }}>¡Evaluación Completada!</h2>
          <p style={{ color: 'var(--muted-foreground)', fontSize: 17, marginBottom: 32 }}>
            Ha terminado con éxito. Aquí están sus resultados.
          </p>
          <div className="card" style={{ padding: 36, marginBottom: 24 }}>
            <p className="section-label" style={{ textAlign: 'center' }}>Puntaje Final</p>
            <div className="score-number" style={{ textAlign: 'center', marginBottom: 8 }}>{finalScore}</div>
            <p style={{ fontSize: 16, color: 'var(--muted-foreground)', margin: '0 0 20px' }}>de 100 puntos posibles</p>
            <span className="badge" style={{ background: levelColor + '18', color: levelColor, fontSize: 16, padding: '8px 20px', margin: '0 auto', display: 'inline-flex' }}>
              Nivel Cognitivo: {level}
            </span>
            <div className="assessment-options-grid assessment-options-grid-2" style={{ marginTop: 24, maxWidth: '100%' }}>
              <div style={{ padding: '14px', borderRadius: 10, background: 'var(--muted)', textAlign: 'center' }}>
                <p style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>{formatTime(seconds)}</p>
                <p style={{ fontSize: 13, color: 'var(--muted-foreground)', margin: '4px 0 0' }}>Tiempo total</p>
              </div>
              <div style={{ padding: '14px', borderRadius: 10, background: 'var(--muted)', textAlign: 'center' }}>
                <p style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>{score / 25}/4</p>
                <p style={{ fontSize: 13, color: 'var(--muted-foreground)', margin: '4px 0 0' }}>Respuestas correctas</p>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <button className="btn-primary" onClick={() => onNavigate('results')}>
              Ver resultados completos <ChevronRight size={18} />
            </button>
            <button className="btn-ghost" onClick={() => setPhase('select')}>
              Nueva actividad
            </button>
          </div>
        </div>
      </div>
    )
  }

  const renderGame = () => {
    if (!currentChallenge) return null
    const detail = currentChallenge.detail ?? ''

    if (activeGame === 'memory') {
      const options = currentChallenge.options
      return (
        <div style={{ textAlign: 'center' }}>
          {showMemory ? (
            <>
              <p style={{ fontSize: 20, fontWeight: 700, marginBottom: 24 }}>{currentChallenge.prompt}</p>
              <div className="assessment-options-grid" style={{ maxWidth: 460, margin: '0 auto' }}>
                {currentChallenge.display?.map((item, index) => (
                  <div
                    key={index}
                    style={{ fontSize: 20, fontWeight: 800, textAlign: 'center', padding: 18, borderRadius: 18, background: 'var(--secondary)', border: '1px solid var(--border)' }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <p style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>¿Cuál imagen vio antes?</p>
              <p style={{ color: 'var(--muted-foreground)', marginBottom: 20 }}>{detail}</p>
              <div className="assessment-options-grid" style={{ maxWidth: 520, margin: '0 auto' }}>
                {options.map((option) => {
                  const cls = selected
                    ? option === currentChallenge.answer
                      ? 'game-option correct'
                      : option === selected
                        ? 'game-option incorrect'
                        : 'game-option'
                    : 'game-option'
                  return (
                    <button key={option} className={cls} onClick={() => handleAnswer(option)}>
                      <span style={{ fontSize: 18, fontWeight: 800 }}>{option}</span>
                    </button>
                  )
                })}
              </div>
            </>
          )}
        </div>
      )
    }

    if (activeGame === 'sequence') {
      return (
        <div style={{ textAlign: 'center', maxWidth: 540, margin: '0 auto' }}>
          <p style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>{currentChallenge.prompt}</p>
          <p style={{ color: 'var(--muted-foreground)', marginBottom: 20 }}>{detail}</p>
          <div style={{ fontSize: 36, fontWeight: 800, letterSpacing: 4, margin: '0 auto 24px', maxWidth: 420, color: 'var(--primary)' }}>
            {currentChallenge.questionText}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 14 }}>
            {currentChallenge.options.map((opt) => {
              const cls = selected
                ? opt === currentChallenge.answer
                  ? 'game-option correct'
                  : opt === selected
                    ? 'game-option incorrect'
                    : 'game-option'
                : 'game-option'
              return (
                <button key={opt} className={cls} onClick={() => handleAnswer(opt)}>
                  <span style={{ fontSize: 28, fontWeight: 700 }}>{opt}</span>
                </button>
              )
            })}
          </div>
        </div>
      )
    }

    if (activeGame === 'temporal') {
      return (
        <div style={{ textAlign: 'center', maxWidth: 540, margin: '0 auto' }}>
          <p style={{ fontSize: 22, fontWeight: 700, marginBottom: 16 }}>{currentChallenge.prompt}</p>
          <p style={{ color: 'var(--muted-foreground)', marginBottom: 22 }}>{detail}</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 14 }}>
            {currentChallenge.options.map((opt) => {
              const cls = selected
                ? opt === currentChallenge.answer
                  ? 'game-option correct'
                  : opt === selected
                    ? 'game-option incorrect'
                    : 'game-option'
                : 'game-option'
              return (
                <button key={opt} className={cls} onClick={() => handleAnswer(opt)}>
                  <span style={{ fontSize: 18, fontWeight: 600 }}>{opt}</span>
                </button>
              )
            })}
          </div>
        </div>
      )
    }

    if (activeGame === 'attention' && 'grid' in currentChallenge) {
      return (
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>{currentChallenge.prompt}</p>
          <p style={{ color: 'var(--muted-foreground)', marginBottom: 20 }}>{detail}</p>
          <div className="assessment-options-grid" style={{ marginBottom: 24 }}>
            {currentChallenge.grid.map((cell, index) => {
              const cls = selected
                ? cell === currentChallenge.answer
                  ? 'game-option correct'
                  : cell === selected
                    ? 'game-option incorrect'
                    : 'game-option'
                : 'game-option'
              return (
                <button key={`${cell}-${index}`} className={cls} style={{ minHeight: 72, padding: 12 }} onClick={() => handleAnswer(cell)}>
                  <span style={{ fontSize: 22, fontWeight: 800 }}>{cell}</span>
                </button>
              )
            })}
          </div>
        </div>
      )
    }

    return null
  }

  const currentGame = gameList.find(g => g.id === activeGame)

  return (
    <div className="page-shell">
      <div style={{ maxWidth: 700, margin: '0 auto' }}>
        {/* Header bar */}
        <div className="card assessment-game-header">
          <div style={{ width: 52, height: 52, borderRadius: 18, background: (currentGame?.color || '#1A6EE3') + '15', display: 'grid', placeItems: 'center' }}>
            <span style={{ fontSize: 16, fontWeight: 800, color: currentGame?.color || '#1A6EE3' }}>{currentGame?.code}</span>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontWeight: 800, fontSize: 18, margin: 0 }}>{currentGame?.label}</p>
            <p style={{ fontSize: 13, color: 'var(--muted-foreground)', margin: '4px 0 0', lineHeight: 1.5 }}>
              Pregunta {step + 1} de {totalSteps}
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(236,239,245,0.8)', borderRadius: 12, padding: '10px 16px' }}>
            <Clock size={16} color="#5A7089" />
            <span style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: 16, color: 'var(--foreground)' }}>
            </span>
          </div>
        </div>

        {/* Progress */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--muted-foreground)' }}>Progreso</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--primary)' }}>{Math.round(progress)}%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div key={i} style={{
                flex: 1, height: 6, borderRadius: 99,
                background: i < step ? '#16A97A' : i === step ? '#1A6EE3' : 'var(--border)',
                transition: 'background 0.3s',
              }} />
            ))}
          </div>
        </div>

        {/* Feedback indicator */}
        {feedback && (
          <div style={{
            padding: '14px 20px', borderRadius: 10, marginBottom: 20,
            background: feedback === 'correct' ? '#ECFDF5' : '#FEF2F2',
            border: `1px solid ${feedback === 'correct' ? '#A7F3D0' : '#FECACA'}`,
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            {feedback === 'correct'
              ? <CheckCircle2 size={20} color="#16A97A" />
              : <X size={20} color="#E53935" />
            }
            <span style={{ fontWeight: 600, fontSize: 15, color: feedback === 'correct' ? '#0D5A45' : '#991B1B' }}>
              {feedback === 'correct' ? '¡Correcto! Excelente.' : 'Respuesta incorrecta. ¡Siga adelante!'}
            </span>
          </div>
        )}

        {/* Game area */}
        <div className="glass-card question-transition" key={`${activeGame}-${step}`} style={{ padding: 40 }}>
          {renderGame()}
        </div>

        <div style={{ textAlign: 'center', marginTop: 20 }}>
          <button className="btn-ghost" onClick={() => setPhase('select')}>
            Volver a selección
          </button>
        </div>
      </div>
    </div>
  )
}

