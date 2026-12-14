import { RotateCcw } from "lucide-react"
import { useEffect, useState } from "react"

import { image } from "@/lib/assets"
import { defaultConfig, games, loadConfig, saveConfig, type GameConfig, type GameId, type LevelConfig } from "@/lib/gameConfig"

export default function SettingsPage() {
  const [config, setConfig] = useState<GameConfig>(loadConfig)
  const [active, setActive] = useState<GameId>("memory")
  const [message, setMessage] = useState("")
  const game = games.find((item) => item.id === active)!

  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(""), 5000)
    return () => clearTimeout(timer)
  }, [message])

  const update = (index: number, change: Partial<LevelConfig>) =>
    setConfig((current) => ({
      ...current,
      [active]: current[active].map((level, position) => (position === index ? { ...level, ...change } : level)),
    }))

  const store = (next: GameConfig, text: string) => {
    const saved = saveConfig(next)
    setConfig(saved ? loadConfig() : next)
    setMessage(saved ? text : "Este navegador no permite guardar. Los cambios se perderán al salir.")
  }

  return (
    <form className="settings" onSubmit={(event) => { event.preventDefault(); store(config, "Cambios guardados en este dispositivo.") }}>
      <div className="settings-games" role="group" aria-label="Juego">
        {games.map((item) => (
          <button key={item.id} type="button" aria-pressed={item.id === active} onClick={() => setActive(item.id)}>
            <img src={image(item.image)} alt="" width={440} height={440} />
            {item.title}
          </button>
        ))}
      </div>

      <section className="panel" aria-labelledby="juego">
        <header className="panel-head">
          <div>
            <h2 id="juego">{game.title}</h2>
            <p>{active === "memory" ? "El tiempo y la cantidad de imágenes cambian el juego desde la próxima partida." : "El tiempo es una referencia para el equipo: el juego no apura a la persona."}</p>
          </div>
        </header>
        <ol className="levels">
          {config[active].map((level, index) => (
            <li key={index}>
              <h3>Nivel {index + 1}</h3>
              <label className="field"><span>Segundos</span><input type="number" inputMode="numeric" min={1} max={120} required value={Number.isNaN(level.seconds) ? "" : level.seconds} onChange={(event) => update(index, { seconds: event.target.valueAsNumber })} /></label>
              <label className="field"><span>{active === "memory" ? "Imágenes (de 3 a 6)" : "Desafío"}</span><input value={level.challenge} maxLength={60} onChange={(event) => update(index, { challenge: event.target.value })} /></label>
              <label className="field"><span>Notas para el equipo</span><input value={level.notes} maxLength={120} onChange={(event) => update(index, { notes: event.target.value })} /></label>
            </li>
          ))}
        </ol>
        <div className="actions">
          <button className="button">Guardar cambios</button>
          <button type="button" className="button button-quiet" onClick={() => store(defaultConfig(), "Se restauraron los valores originales de los cuatro juegos.")}><RotateCcw aria-hidden="true" />Restaurar valores</button>
        </div>
        <p className="form-message" role="status">{message}</p>
      </section>
    </form>
  )
}
