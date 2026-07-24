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

const memoryImages = ['Casa', 'Flor', 'Llave', 'Sol', 'Libro', 'Taza', 'Luna', 'Manzana']
const sequenceQuestions = [
  { question: '2, 4, 6, 8, ___', options: ['9', '10', '11', '12'], answer: '10' },
  { question: '1, 3, 9, 27, ___', options: ['54', '72', '81', '90'], answer: '81' },
]
const temporalQuestions = [
  {
    question: '¿En qué estación del año estamos?',
    options: ['Primavera', 'Verano', 'Otoño', 'Invierno'],
    answer: 'Invierno',
  },
  {
    question: '¿Cuál es el mes actual?',
    options: ['Mayo', 'Junio', 'Julio', 'Agosto'],
    answer: 'Julio',
  },
]
const attentionGrid = ['Azul', 'Azul', 'Azul', 'Azul', 'Azul', 'Azul', 'Verde', 'Azul', 'Azul', 'Azul', 'Azul', 'Azul']

export default function Assessment({ onNavigate }: AssessmentProps) {
  const [phase, setPhase] = useState<'select' | 'game' | 'done'>('select')
  const [activeGame, setActiveGame] = useState<GameType>(null)
  const [step, setStep] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null)
  const [seconds, setSeconds] = useState(0)
  const [showMemory, setShowMemory] = useState(true)
  const [memShown, setMemShown] = useState<string[]>([])
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const totalSteps = 4

  useEffect(() => {
    if (phase === 'game') {
      timerRef.current = setInterval(() => setSeconds(s => s + 1), 1000)
      return () => { if (timerRef.current) clearInterval(timerRef.current) }
    }
  }, [phase])

  const formatTime = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

  const startGame = (id: GameType) => {
    setActiveGame(id)
    setPhase('game')
    setStep(0)
    setScore(0)
    setSeconds(0)
    setSelected(null)
    setFeedback(null)
    if (id === 'memory') {
      const shown = memoryImages.slice(0, 4)
      setMemShown(shown)
      setShowMemory(true)
      setTimeout(() => setShowMemory(false), 3000)
    }
  }

  const handleAnswer = (option: string, correct: string) => {
    if (selected) return
    setSelected(option)
    const isCorrect = option === correct
    setFeedback(isCorrect ? 'correct' : 'incorrect')
    if (isCorrect) setScore(s => s + 25)
    setTimeout(() => {
      if (step + 1 >= totalSteps) {
        setPhase('done')
        if (timerRef.current) clearInterval(timerRef.current)
      } else {
        setStep(s => s + 1)
        setSelected(null)
        setFeedback(null)
      }
    }, 1200)
  }

  const progress = ((step) / totalSteps) * 100

  if (phase === 'select') {
    return (
      <div style={{ padding: '0 40px 40px' }}>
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
          <div className="card" style={{ padding: '16px 24px', marginBottom: 28, display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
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

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {gameList.map((game) => (
              <button
                key={game.id}
                className="game-option"
                style={{ minHeight: 160, cursor: 'pointer' }}
                onClick={() => startGame(game.id as GameType)}
              >
                <div style={{ width: 48, height: 48, borderRadius: 14, background: game.color + '18', color: game.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>{game.code}</div>
                <div>
                  <p style={{ fontSize: 18, fontWeight: 700, color: 'var(--foreground)', margin: '0 0 4px' }}>{game.label}</p>
                  <p style={{ fontSize: 14, color: 'var(--muted-foreground)', margin: 0, lineHeight: 1.4 }}>{game.desc}</p>
                </div>
                <span className="badge" style={{ background: game.color + '18', color: game.color }}>Iniciar</span>
              </button>
            ))}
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
      <div style={{ padding: '0 40px 40px' }}>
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
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 24 }}>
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

  // Game phase
  const renderGame = () => {
    if (activeGame === 'memory') {
      if (showMemory) {
        return (
          <div style={{ textAlign: 'center' }}>
            <p style={{ fontSize: 20, fontWeight: 700, marginBottom: 24 }}>Memorice estas imágenes (3 segundos)</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, maxWidth: 400, margin: '0 auto' }}>
              {memShown.map((img, i) => (
                <div key={i} style={{ fontSize: 20, fontWeight: 800, textAlign: 'center', padding: 18, borderRadius: 16, background: 'var(--secondary)', border: '2px solid var(--border)' }}>
                  {img}
                </div>
              ))}
            </div>
          </div>
        )
      }
      const distractors = memoryImages.filter(x => !memShown.includes(x))
      const allOptions = [...memShown, distractors[0], distractors[1]].sort(() => Math.random() - 0.5).slice(0, 6)
      return (
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>¿Cuáles imágenes vio antes?</p>
          <p style={{ color: 'var(--muted-foreground)', marginBottom: 24 }}>Seleccione las 4 imágenes que memorizo</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, maxWidth: 480, margin: '0 auto' }}>
            {allOptions.map((img, i) => {
              const isCorrect = memShown.includes(img)
              const cls = selected && img === selected
                ? (isCorrect ? 'game-option correct' : 'game-option incorrect')
                : 'game-option'
              return (
                <button key={i} className={cls} onClick={() => handleAnswer(img, memShown[0])}>
                  <span style={{ fontSize: 18, fontWeight: 800 }}>{img}</span>
                </button>
              )
            })}
          </div>
        </div>
      )
    }

    if (activeGame === 'sequence') {
      const q = sequenceQuestions[step % sequenceQuestions.length]
      return (
        <div style={{ textAlign: 'center', maxWidth: 500, margin: '0 auto' }}>
          <p style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Complete la secuencia</p>
          <div style={{ fontSize: 36, fontWeight: 800, letterSpacing: 4, margin: '24px 0', color: 'var(--primary)' }}>{q.question}</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
            {q.options.map((opt) => {
              const cls = selected
                ? opt === q.answer ? 'game-option correct' : (opt === selected ? 'game-option incorrect' : 'game-option')
                : 'game-option'
              return (
                <button key={opt} className={cls} onClick={() => handleAnswer(opt, q.answer)}>
                  <span style={{ fontSize: 28, fontWeight: 700 }}>{opt}</span>
                </button>
              )
            })}
          </div>
        </div>
      )
    }

    if (activeGame === 'temporal') {
      const q = temporalQuestions[step % temporalQuestions.length]
      return (
        <div style={{ textAlign: 'center', maxWidth: 500, margin: '0 auto' }}>
          <p style={{ fontSize: 22, fontWeight: 700, marginBottom: 28 }}>{q.question}</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
            {q.options.map((opt) => {
              const cls = selected
                ? opt === q.answer ? 'game-option correct' : (opt === selected ? 'game-option incorrect' : 'game-option')
                : 'game-option'
              return (
                <button key={opt} className={cls} style={{ fontSize: 18, fontWeight: 600 }} onClick={() => handleAnswer(opt, q.answer)}>
                  {opt}
                </button>
              )
            })}
          </div>
        </div>
      )
    }

    if (activeGame === 'attention') {
      const targetIndex = 6
      return (
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Encuentre el elemento diferente</p>
          <p style={{ color: 'var(--muted-foreground)', marginBottom: 24 }}>Toque el emoji que es distinto a los demás</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, maxWidth: 320, margin: '0 auto' }}>
            {attentionGrid.map((cell, i) => {
              const isTarget = i === targetIndex
              const cls = selected
                ? isTarget ? 'game-option correct' : (selected === String(i) ? 'game-option incorrect' : 'game-option')
                : 'game-option'
              return (
                <button key={i} className={cls} style={{ minHeight: 60, padding: 8 }}
                  onClick={() => handleAnswer(String(i), String(targetIndex))}>
                  <span style={{ fontSize: 16, fontWeight: 800, color: isTarget ? '#16A97A' : '#1A6EE3' }}>{cell}</span>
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
    <div style={{ padding: '0 40px 40px' }}>
      <div style={{ maxWidth: 700, margin: '0 auto' }}>
        {/* Header bar */}
        <div className="card" style={{ padding: '16px 24px', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: (currentGame?.color || '#1A6EE3') + '18', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: 16, fontWeight: 800, color: currentGame?.color || '#1A6EE3' }}>{currentGame?.code}</span>
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontWeight: 700, fontSize: 17, margin: 0 }}>{currentGame?.label}</p>
            <p style={{ fontSize: 13, color: 'var(--muted-foreground)', margin: '2px 0 0' }}>
              Pregunta {step + 1} de {totalSteps}
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'var(--muted)', borderRadius: 8, padding: '8px 14px' }}>
            <Clock size={15} color="#5A7089" />
            <span style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: 18, color: 'var(--foreground)' }}>
              {formatTime(seconds)}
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
        <div className="glass-card" style={{ padding: 40 }}>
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

