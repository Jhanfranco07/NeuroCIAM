import { useRef, useState } from "react"

import { usePreferences } from "@/app/PreferencesContext"
import { objects, shuffle, type Option } from "@/features/assessments/challenges"
import { image } from "@/lib/assets"

const starter = ["Llave", "Taza", "Gato", "Reloj", "Manzana"].map((label) => objects.find((item) => item.label === label)!)

/** Juego de la mesa: se esconde un objeto y hay que decir cuál falta. */
export default function TableGame({ onMore }: { onMore: () => void }) {
  const { say } = usePreferences()
  const [table, setTable] = useState<Option[]>(starter)
  const [missing, setMissing] = useState<Option | null>(null)
  const [options, setOptions] = useState<Option[]>([])
  const [answer, setAnswer] = useState<Option | null>(null)
  const status = useRef<HTMLHeadingElement>(null)

  const found = missing !== null && answer?.id === missing.id
  const title = !missing
    ? "Mire la mesa con calma"
    : !answer
      ? "¿Qué falta?"
      : found
        ? `Sí, faltaba: ${missing.label.toLowerCase()}`
        : `Esta vez faltaba: ${missing.label.toLowerCase()}`

  const focusTitle = () => requestAnimationFrame(() => status.current?.focus({ preventScroll: true }))

  const hide = () => {
    const target = shuffle(table)[0]
    const others = shuffle(objects.filter((item) => !table.includes(item))).slice(0, 2)
    setMissing(target)
    setOptions(shuffle([target, ...others]))
    say("¿Qué falta?")
    focusTitle()
  }

  const choose = (option: Option) => {
    setAnswer(option)
    say(option.id === missing?.id ? "Correcto" : `Faltaba: ${missing?.label}`)
    focusTitle()
  }

  const restart = () => {
    setTable(shuffle(objects).slice(0, 5))
    setMissing(null)
    setAnswer(null)
    focusTitle()
  }

  return (
    <div className="table-game">
      <ul className="table-objects">
        {table.map((item) => {
          const hidden = missing?.id === item.id && !answer
          return (
            <li key={item.id} className={hidden ? "gone" : missing?.id === item.id ? "found" : ""}>
              <img src={image(item.image!)} alt={hidden ? "Lugar vacío" : item.label} width={440} height={440} />
            </li>
          )
        })}
      </ul>
      <div className="table-controls">
        <h3 ref={status} tabIndex={-1}>{title}</h3>
        {!missing && <button className="button button-sun" onClick={hide}>Esconder uno</button>}
        {missing && !answer && options.map((option) => <button key={option.id} className="button button-light" onClick={() => choose(option)}>{option.label}</button>)}
        {answer && <><button className="button button-sun" onClick={restart}>Jugar otra vez</button><button className="button button-light" onClick={onMore}>Ver las cuatro actividades</button></>}
      </div>
    </div>
  )
}
