import { useEffect, useRef, useState } from "react"

import Logo from "@/components/ui/Logo"
import Switches from "@/features/accessibility/Switches"
import TableGame from "@/features/landing/TableGame"
import { image, video } from "@/lib/assets"
import { dayName, monthName } from "@/lib/dates"
import type { NavigateHandler } from "@/types/navigation"

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView()

export default function LandingPage({ onNavigate }: { onNavigate: NavigateHandler }) {
  const today = new Date()

  useEffect(() => {
    document.title = "NeuroCIAM | Actividades de memoria para personas mayores"
  }, [])

  return (
    <div className="landing">
      <header className="site-head">
        <Logo />
        <nav aria-label="Secciones">
          <button className="link" onClick={() => scrollTo("juego")}>Juego</button>
          <button className="link" onClick={() => scrollTo("actividades")}>Actividades</button>
          <button className="link" onClick={() => scrollTo("equipo")}>Para el equipo</button>
        </nav>
        <button className="button button-small" onClick={() => onNavigate("home")}>Entrar<span className="wide-only">a la demo</span></button>
      </header>

      <main id="contenido" tabIndex={-1}>
        <section className="hero">
          <HeroVideo />
          <div className="hero-text">
            <h1>Cuidar la memoria, un juego a la vez</h1>
            <p>NeuroCIAM reúne actividades cortas para personas mayores y ayuda al equipo del CIAM a notar a tiempo quién necesita compañía.</p>
            <div className="actions">
              <button className="button" onClick={() => scrollTo("juego")}>Probar un juego</button>
              <button className="button button-quiet" onClick={() => onNavigate("home")}>Ver el panel</button>
            </div>
          </div>
        </section>

        <section id="juego" className="play">
          <div className="wrap">
            <h2>Hay cinco objetos en la mesa. Escondemos uno.</h2>
            <p>Es el juego de siempre, el de las reuniones familiares. Aquí también sirve para ejercitar la memoria visual.</p>
            <TableGame onMore={() => scrollTo("actividades")} />
          </div>
        </section>

        <section id="actividades" className="activities wrap">
          <h2>Cuatro actividades de dos minutos</h2>
          <div className="activity-grid">
            <button className="activity activity-memory" onClick={() => onNavigate("assessment", "memory")}>
              <span className="activity-scene">{["obj-casa", "obj-sombrero", "obj-luna"].map((name) => <img key={name} src={image(name)} alt="" width={440} height={440} loading="lazy" />)}</span>
              <strong>Memoria visual</strong>
              <span>Mire unos objetos por unos segundos y diga cuál estaba.</span>
            </button>
            <button className="activity activity-time" onClick={() => onNavigate("assessment", "temporal")}>
              <span className="activity-scene calendar" aria-hidden="true"><i>{monthName(today)}</i><b>{today.getDate()}</b><em>{dayName(today)}</em></span>
              <strong>Orientación temporal</strong>
              <span>Preguntas sobre el día, el mes y la estación.</span>
            </button>
            <button className="activity activity-sequence" onClick={() => onNavigate("assessment", "sequence")}>
              <span className="activity-scene numbers" aria-hidden="true"><b>2</b><b>4</b><b>6</b><b>8</b><b className="gap">?</b></span>
              <strong>Secuencias lógicas</strong>
              <span>Descubra qué número sigue en la fila.</span>
            </button>
            <button className="activity activity-attention" onClick={() => onNavigate("assessment", "attention")}>
              <span className="activity-scene fishes">{Array.from({ length: 8 }, (_, index) => <img key={index} src={image("obj-pez")} alt="" width={440} height={440} loading="lazy" className={index === 5 ? "flipped" : undefined} />)}</span>
              <strong>Atención visual</strong>
              <span>Encuentre el que es diferente. Arriba hay uno.</span>
            </button>
          </div>
        </section>

        <section className="comfort">
          <div className="wrap">
            <div>
              <h2>Se adapta a sus ojos y a sus oídos</h2>
              <p>Pruébelo aquí mismo: los cambios se aplican a toda la página y quedan guardados.</p>
            </div>
            <Switches />
          </div>
          <img src={image("grupo")} alt="Cuatro personas mayores, dibujadas en 3D, sentadas detrás de una mesa con un mantel andino" width={2400} height={1200} loading="lazy" />
        </section>

        <section id="equipo" className="team wrap">
          <div className="team-text">
            <h2>El equipo ve a la persona, no solo el puntaje</h2>
            <p>Cada evaluación actualiza la historia de quien participa. Si algo cambia, el panel avisa y sugiere un primer paso.</p>
            <ul>
              <li><strong>Alertas con prioridad</strong>Qué cambió, desde cuándo y qué puede hacer el equipo.</li>
              <li><strong>Perfil de cada persona</strong>Evolución, ánimo de la semana y plan de actividades.</li>
              <li><strong>Reportes del centro</strong>Para imprimir o descargar por periodo.</li>
            </ul>
            <button className="button" onClick={() => onNavigate("staff")}>Ver el panel del equipo</button>
          </div>
          <img className="team-screen" src={image("panel")} alt="Panel del equipo con la lista de personas, sus puntajes y su nivel de alerta" width={1600} height={1111} loading="lazy" />
        </section>

        <section className="honest wrap">
          <img src={image("equipo")} alt="" width={1920} height={1200} loading="lazy" />
          <div>
            <h2>Es una señal para conversar, no un diagnóstico</h2>
            <p>Un puntaje bajo puede deberse al cansancio, a la luz o a un mal día. NeuroCIAM nunca nombra enfermedades: sugiere acercarse a la persona y, si hace falta, consultar con un profesional de salud.</p>
          </div>
        </section>
      </main>

      <footer className="site-foot">
        <div className="wrap">
          <Logo />
          <p>Proyecto de demostración pensado para un CIAM de Cusco. Las personas, los nombres y los datos son ficticios.</p>
          <button className="button button-sun" onClick={() => onNavigate("home")}>Entrar a la demo</button>
        </div>
      </footer>
    </div>
  )
}

/** Los objetos caen sobre el mantel una sola vez. Con movimiento reducido se muestra la escena final. */
function HeroVideo() {
  const [still] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  const [tall] = useState(() => window.matchMedia("(max-width: 760px)").matches)
  const [failed, setFailed] = useState(false)
  const element = useRef<HTMLVideoElement>(null)
  const name = tall ? "portada-celular" : "portada"

  useEffect(() => {
    // Si el navegador bloquea la reproducción (ahorro de batería), queda la escena completa.
    element.current?.play().catch((error: DOMException) => error.name !== "AbortError" && setFailed(true))
  }, [])

  if (still || failed) return <img className="hero-media" src={image(name)} alt="" />

  return (
    <video ref={element} className="hero-media" muted playsInline preload="auto" poster={image(`${name}-inicio`)} aria-hidden="true" onError={() => setFailed(true)}>
      {!tall && <source src={video("portada-2k")} type="video/mp4" media="(min-width: 1600px)" />}
      <source src={video(name)} type="video/mp4" />
    </video>
  )
}
