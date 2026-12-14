import { addDays, allDays, allMonths, capitalize, dayName, monthName, season } from "@/lib/dates"
import { imageCount, type GameConfig, type GameId } from "@/lib/gameConfig"

export interface Option {
  id: string
  label: string
  image?: string
  flipped?: boolean
}

export interface Challenge {
  prompt: string
  hint: string
  options: Option[]
  answer: string
  /** Objetos que se muestran antes de preguntar. */
  memorize?: Option[]
  /** Serie que se completa. */
  sequence?: string[]
}

export const objects: Option[] = [
  "Casa", "Flor", "Llave", "Sol", "Manzana", "Zapato", "Reloj", "Gato",
  "Libro", "Taza", "Luna", "Avión", "Pez", "Silla", "Sombrero", "Carta",
].map((label) => ({ id: label, label, image: `obj-${label === "Avión" ? "avion" : label.toLowerCase()}` }))

const object = (label: string) => objects.find((item) => item.label === label)!

export function shuffle<T>(items: T[]): T[] {
  const result = [...items]
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1))
    ;[result[index], result[other]] = [result[other], result[index]]
  }
  return result
}

const text = (labels: (string | number)[]): Option[] => labels.map((label) => ({ id: String(label), label: String(label) }))

function memory(config: GameConfig): Challenge[] {
  return config.memory.map((level) => {
    const mixed = shuffle(objects)
    const shown = mixed.slice(0, imageCount(level))
    const answer = shuffle(shown)[0]
    // Solo una opción estaba en la mesa: así hay una única respuesta correcta.
    return {
      prompt: "¿Cuál de estos objetos estaba en la mesa?",
      hint: `Su nombre termina en «${answer.label.slice(-1)}».`,
      memorize: shown,
      options: shuffle([answer, ...mixed.slice(shown.length, shown.length + 3)]),
      answer: answer.id,
    }
  })
}

const sequence = (): Challenge[] => [
  { prompt: "¿Qué número sigue?", sequence: ["2", "4", "6", "8"], options: text([9, 10, 11, 12]), answer: "10", hint: "Los números avanzan de dos en dos." },
  { prompt: "¿Qué número sigue?", sequence: ["1", "3", "9", "27"], options: text([54, 72, 81, 90]), answer: "81", hint: "Cada número es tres veces el anterior." },
  { prompt: "¿Qué número sigue?", sequence: ["5", "8", "11", "14"], options: text([16, 17, 18, 19]), answer: "17", hint: "Los números avanzan de tres en tres." },
  { prompt: "¿Qué número sigue?", sequence: ["3", "6", "12", "24"], options: text([30, 36, 48, 54]), answer: "48", hint: "Cada número es el doble del anterior." },
]

function temporal(): Challenge[] {
  const today = new Date()
  const around = (list: string[], answer: string) => {
    const start = list.indexOf(answer) - 1 - Math.floor(Math.random() * 2)
    return text(Array.from({ length: 4 }, (_, index) => capitalize(list[(start + index + list.length) % list.length])))
  }
  const tomorrow = dayName(addDays(1))
  const afterTomorrow = dayName(addDays(2))
  return [
    { prompt: "¿En qué mes estamos?", options: around(allMonths, monthName(today)), answer: capitalize(monthName(today)), hint: "Piense en la última fiesta o feriado que pasó." },
    { prompt: "¿Qué día de la semana será mañana?", options: around(allDays, tomorrow), answer: capitalize(tomorrow), hint: "Primero recuerde qué día es hoy." },
    { prompt: "¿En qué estación del año estamos en Cusco?", options: text(["Primavera", "Verano", "Otoño", "Invierno"]), answer: season(today), hint: "El invierno en el Perú empieza en junio." },
    { prompt: `Si hoy es ${dayName(today)}, ¿qué día será pasado mañana?`, options: around(allDays, afterTomorrow), answer: capitalize(afterTomorrow), hint: "Cuente dos días hacia adelante." },
  ]
}

function attention(): Challenge[] {
  const board = (common: Option, odd: Option, total: number, hint: string): Challenge => {
    const position = Math.floor(Math.random() * total)
    return {
      prompt: "Toque el objeto que es diferente",
      hint,
      options: Array.from({ length: total }, (_, index) => ({ ...(index === position ? odd : common), id: String(index) })),
      answer: String(position),
    }
  }
  const flipped = (label: string): Option => ({ ...object(label), label: `${label} al revés`, flipped: true })
  return [
    board(object("Manzana"), object("Taza"), 12, "Uno de los objetos no es una fruta."),
    board(object("Sol"), object("Flor"), 12, "Uno de ellos crece en una maceta."),
    board(object("Pez"), flipped("Pez"), 12, "Todos nadan hacia el mismo lado, menos uno."),
    board(object("Zapato"), flipped("Zapato"), 12, "Uno de los zapatos apunta hacia el otro lado."),
  ]
}

export function createChallenges(game: GameId, config: GameConfig): Challenge[] {
  if (game === "memory") return memory(config)
  if (game === "sequence") return sequence()
  return game === "temporal" ? temporal() : attention()
}
