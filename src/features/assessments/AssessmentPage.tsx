import { Check, Lightbulb, X } from "lucide-react"
import { useEffect, useRef, useState, type CSSProperties } from "react"

import { usePreferences } from "@/app/PreferencesContext"
import { createChallenges, type Challenge, type Option } from "@/features/assessments/challenges"
import { image } from "@/lib/assets"
import { games, loadConfig, type GameInfo } from "@/lib/gameConfig"
import type { NavigateHandler } from "@/types/navigation"

interface AssessmentProps {
  gameId?: string
  onNavigate: NavigateHandler
}

export default function AssessmentPage({ gameId, onNavigate }: AssessmentProps) {
  const game = games.find((item) => item.id === gameId)
  const [round, setRound] = useState(0)

  if (game) return <GamePlay key={round} game={game} onNavigate={onNavigate} onRepeat={() => setRound((value) => value + 1)} />

  return (
    <>
      <div className="game-list">
        {games.map((item) => (
          <button key={item.id} onClick={() => onNavigate("assessment", item.id)}>
            <img src={image(item.image)} alt="" width={440} height={440} />
            <span>
              <strong>{item.title}</strong>
              {item.description}
              <em>Empezar</em>
            </span>
          </button>
        ))}
      </div>
      <p className="advice">
        <Lightbulb aria-hidden="true" />
        Cada actividad tiene cuatro preguntas y toma unos dos minutos. Póngase los lentes si los usa y busque un lugar tranquilo.
      </p>
    </>
  )
}

const formatTime = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`
const labelOf = (challenge: Challenge) => challenge.options.find((item) => item.id === challenge.answer)?.label.toLowerCase() ?? ""

interface GamePlayProps {
  game: GameInfo
  onNavigate: NavigateHandler
  onRepeat: () => void
}

function GamePlay({ game, onNavigate, onRepeat }: GamePlayProps) {
  const { say } = usePreferences()
  const [config] = useState(loadConfig)
  const [challenges] = useState(() => createChallenges(game.id, config))
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<boolean[]>([])
  const [selected, setSelected] = useState<string | null>(null)
  const [memorizing, setMemorizing] = useState(game.id === "memory")
  const [hint, setHint] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const heading = useRef<HTMLHeadingElement>(null)

  const finished = step >= challenges.length
  const challenge = challenges[Math.min(step, challenges.length - 1)]
  const level = config[game.id][Math.min(step, challenges.length - 1)]

  useEffect(() => {
    if (finished) return
    const timer = setInterval(() => setSeconds((value) => value + 1), 1000)
    return () => clearInterval(timer)
  }, [finished])

  useEffect(() => {
    if (!memorizing) return
    const timer = setTimeout(() => setMemorizing(false), level.seconds * 1000)
    return () => clearTimeout(timer)
  }, [memorizing, level.seconds])

  const correct = answers.filter(Boolean).length
  const title = finished ? "Actividad terminada" : memorizing ? "Mire bien estos objetos" : challenge.prompt

  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
    say(title)
  }, [title, step, say])

  const answer = (option: Option) => {
    if (selected !== null) return
    const isCorrect = option.id === challenge.answer
    setSelected(option.id)
    setAnswers((current) => [...current, isCorrect])
    say(isCorrect ? "Correcto" : `La respuesta era ${labelOf(challenge)}`)
  }

  const next = () => {
    setSelected(null)
    setHint(false)
    setMemorizing(game.id === "memory" && step + 1 < challenges.length)
    setStep(step + 1)
  }

  if (finished) {
    return (
      <section className="game-end">
        <img src={image(correct >= 3 ? "obj-sol" : "obj-flor")} alt="" width={440} height={440} />
        <div>
          <h2 ref={heading} tabIndex={-1}>{correct === 4 ? "Las cuatro, muy bien" : correct >= 2 ? "Buen trabajo" : "Gracias por participar"}</h2>
          <p>Acertó {correct} de 4 en {game.title.toLowerCase()}. Tiempo: {formatTime(seconds)}.</p>
          <p>{correct >= 2 ? "Puede repetirla o probar otra." : "Un mal día lo tiene cualquiera. Descanse un momento y, si quiere, inténtelo de nuevo."}</p>
          <div className="actions">
            <button className="button" onClick={() => onNavigate("assessment")}>Elegir otra actividad</button>
            <button className="button button-quiet" onClick={onRepeat}>Repetir</button>
            <button className="button button-quiet" onClick={() => onNavigate("results")}>Ver mis resultados</button>
          </div>
        </div>
      </section>
    )
  }

  const isBoard = game.id === "attention"
  const optionsClass = isBoard ? "options-board" : challenge.options[0].image ? "options-pictures" : ""

  return (
    <section className="game" aria-label={game.title}>
      <header className="game-bar">
        <p><strong>{game.title}</strong>Pregunta {step + 1} de {challenges.length}</p>
        <ol aria-hidden="true">
          {challenges.map((_, index) => (
            <li key={index} className={index < answers.length ? (answers[index] ? "right" : "wrong") : index === step ? "now" : ""} />
          ))}
        </ol>
        <p className="game-time"><span className="sr-only">Tiempo transcurrido: </span>{formatTime(seconds)}</p>
      </header>

      <div className="game-table">
        <h2 ref={heading} tabIndex={-1}>{title}</h2>

        {memorizing && challenge.memorize ? (
          <>
            <ul className="objects" style={{ "--columns": challenge.memorize.length } as CSSProperties}>
              {challenge.memorize.map((item) => <li key={item.id}><Picture option={item} /><span>{item.label}</span></li>)}
            </ul>
            <div className="countdown" aria-hidden="true"><i style={{ animationDuration: `${level.seconds}s` }} /></div>
          </>
        ) : (
          <>
            {challenge.sequence && <p className="sequence">{challenge.sequence.join(", ")}, <span>?</span></p>}
            <div className={`options ${optionsClass}`}>
              {challenge.options.map((option, index) => {
                const state = selected === null ? "" : option.id === challenge.answer ? "right" : option.id === selected ? "wrong" : "off"
                return (
                  <button key={option.id} className={state} aria-disabled={selected !== null} onClick={() => answer(option)} aria-label={isBoard ? `${option.label}, posición ${index + 1}` : undefined}>
                    {option.image && <Picture option={option} />}
                    {!isBoard && <span>{option.label}</span>}
                    {state === "right" && <Check className="mark" aria-hidden="true" />}
                    {state === "wrong" && <X className="mark" aria-hidden="true" />}
                  </button>
                )
              })}
            </div>
          </>
        )}
      </div>

      <footer className="game-foot">
        <p role="status">
          {selected !== null && (selected === challenge.answer ? <b className="text-good">Correcto</b> : <>La respuesta era <b>{labelOf(challenge)}</b></>)}
          {selected === null && hint && !memorizing && challenge.hint}
        </p>
        {selected !== null ? (
          <button className="button" autoFocus onClick={next}>{step + 1 < challenges.length ? "Siguiente" : "Terminar"}</button>
        ) : (
          <div className="actions">
            {!memorizing && !hint && <button className="button button-quiet" onClick={() => setHint(true)}>Ver una pista</button>}
            <button className="button button-quiet" onClick={() => onNavigate("assessment")}>Salir</button>
          </div>
        )}
      </footer>
    </section>
  )
}

function Picture({ option }: { option: Option }) {
  return <img src={image(option.image!)} alt="" width={440} height={440} className={option.flipped ? "flipped" : undefined} />
}
