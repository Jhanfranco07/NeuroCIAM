import Switches from "@/features/accessibility/Switches"
import { image } from "@/lib/assets"

const tips = [
  { image: "obj-sol", title: "Busque buena luz", text: "Siéntese de espaldas a la lámpara para que la pantalla no brille." },
  { image: "obj-silla", title: "Póngase cómodo", text: "Apoye la espalda y deje la pantalla a un brazo de distancia." },
  { image: "obj-taza", title: "Haga pausas", text: "Puede salir de una actividad cuando quiera y volver más tarde." },
]

export default function AccessibilityPage() {
  return (
    <>
      <Switches />
      <p className="form-message">Sus cambios quedan guardados en este dispositivo.</p>
      <section aria-labelledby="consejos">
        <h2 id="consejos" className="block-title">Antes de empezar</h2>
        <ul className="ideas ideas-three">
          {tips.map((tip) => (
            <li key={tip.title}>
              <img src={image(tip.image)} alt="" width={440} height={440} />
              <div><h3>{tip.title}</h3><p>{tip.text}</p></div>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
