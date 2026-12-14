import { addDays, lastMonths, shortDate } from "@/lib/dates"

/** Datos ficticios de la demostración. Ninguna persona de esta lista es real. */
export type RiskLabel = "Ninguno" | "Leve" | "Moderado" | "Alto"

export interface Person {
  id: string
  name: string
  age: number
  portrait?: string
  risk: RiskLabel
  district: string
  contact: string
  evaluations: number
  lastEvaluation?: string
  /** Puntajes de los últimos siete meses. */
  history: number[]
}

const ago = (days: number) => shortDate(addDays(-days))

export const people: Person[] = [
  { id: "rosa", name: "Rosa Elena Mamani", age: 72, portrait: "rosa", risk: "Ninguno", district: "Wanchaq", contact: "Luis, hijo", evaluations: 24, lastEvaluation: ago(1), history: [68, 71, 74, 70, 76, 78, 85] },
  { id: "juan", name: "Juan Carlos Quispe", age: 68, portrait: "juan", risk: "Moderado", district: "San Sebastián", contact: "Elsa, esposa", evaluations: 17, lastEvaluation: ago(3), history: [74, 73, 75, 72, 70, 67, 62] },
  { id: "maria", name: "María Luisa Vargas", age: 75, portrait: "maria", risk: "Alto", district: "Santiago", contact: "Nélida, hija", evaluations: 19, lastEvaluation: ago(5), history: [69, 68, 66, 64, 61, 57, 45] },
  { id: "pedro", name: "Pedro Antonio Cruz", age: 70, portrait: "pedro", risk: "Leve", district: "Cusco", contact: "Raúl, hermano", evaluations: 21, lastEvaluation: ago(7), history: [71, 77, 69, 80, 72, 75, 78] },
  { id: "carmen", name: "Carmen Rosa Torres", age: 66, portrait: "carmen", risk: "Ninguno", district: "Wanchaq", contact: "Julia, sobrina", evaluations: 15, lastEvaluation: ago(16), history: [79, 80, 83, 81, 85, 82, 91] },
  { id: "luis", name: "Luis Alberto Flores", age: 79, portrait: "luis", risk: "Alto", district: "San Jerónimo", contact: "Martha, hija", evaluations: 22, lastEvaluation: ago(15), history: [66, 65, 63, 60, 58, 56, 38] },
  { id: "ana", name: "Ana María Paredes", age: 71, portrait: "ana", risk: "Leve", district: "Cusco", contact: "Óscar, esposo", evaluations: 18, lastEvaluation: ago(17), history: [72, 70, 73, 71, 70, 69, 70] },
]

export const currentScore = (person: Person) => person.history.at(-1)
export const trend = (person: Person) =>
  person.history.length > 1 ? person.history[person.history.length - 1] - person.history[person.history.length - 2] : 0

export type Priority = "Alta" | "Media" | "Baja"

export interface Alert {
  id: number
  personId: string
  title: string
  detail: string
  priority: Priority
  time: string
  unread: boolean
  suggestion: string
}

export const alerts: Alert[] = [
  { id: 1, personId: "maria", title: "Bajó 12 puntos en un mes", detail: "Su puntaje actual es 45 de 100. Memoria, atención y cálculo bajaron a la vez.", priority: "Alta", time: "Hace 2 horas", unread: true, suggestion: "Conversar con María Luisa en persona esta semana, avisar a su hija y valorar una consulta con un profesional de salud." },
  { id: 2, personId: "juan", title: "Menor puntaje en memoria", detail: "Memoria pasó de 78 a 55 en dos evaluaciones seguidas.", priority: "Alta", time: "Hace 5 horas", unread: true, suggestion: "Repetir la actividad con acompañamiento y consultar si cambió su descanso, su ánimo o su medicación." },
  { id: 3, personId: "pedro", title: "Resultados variables en atención", detail: "Entre una sesión y otra cambia hasta 15 puntos desde hace tres semanas.", priority: "Media", time: "Ayer, 14:30", unread: true, suggestion: "Revisar en qué condiciones hace las actividades: ruido, luz, hora del día o lentes." },
  { id: 4, personId: "carmen", title: "Más de 15 días sin actividades", detail: `La última vez que participó fue el ${ago(16)}.`, priority: "Media", time: "Hace 2 días", unread: false, suggestion: "Llamar a Carmen Rosa para saber cómo está e invitarla al próximo taller." },
  { id: 5, personId: "ana", title: "Leve baja en orientación temporal", detail: "Bajó 8 puntos. Las demás áreas se mantienen.", priority: "Baja", time: "Hace 3 días", unread: false, suggestion: "Incluir actividades con calendario en su plan semanal y observar la próxima evaluación." },
  { id: 6, personId: "luis", title: "Bajó 18 puntos en un mes", detail: "Su puntaje actual es 38 de 100, con cambios en todas las áreas.", priority: "Alta", time: "Hace 4 días", unread: false, suggestion: "Visitarlo con prioridad, coordinar con su hija y gestionar una evaluación con un profesional de salud." },
]

const months = lastMonths(7)

export const monthlyActivity = [42, 48, 55, 51, 63, 70, 58].map((evaluaciones, index) => ({
  month: months[index],
  evaluaciones,
  alertas: [5, 4, 7, 3, 6, 8, 4][index],
}))

export const monthlyAverage = [68, 70, 72, 71, 74, 77, 79].map((promedio, index) => ({
  month: months[index],
  promedio,
  nuevos: [8, 5, 12, 7, 9, 6, 11][index],
}))

export const yearComparison = people[0].history.map((actual, index) => ({
  month: months[index],
  actual,
  anterior: [61, 65, 68, 70, 72, 75, 78][index],
}))

export const weekScores = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map((day, index) => ({
  day,
  puntaje: [72, 78, 75, 82, 79, 85, 88][index],
}))

export const domains = [
  { name: "Lenguaje", score: 90 },
  { name: "Praxis", score: 88 },
  { name: "Memoria", score: 85 },
  { name: "Orientación", score: 82 },
  { name: "Atención", score: 78 },
  { name: "Cálculo", score: 72 },
]

export const riskDistribution: { label: RiskLabel; text: string; value: number }[] = [
  { label: "Ninguno", text: "Sin señales", value: 58 },
  { label: "Leve", text: "Leve", value: 27 },
  { label: "Moderado", text: "Moderado", value: 11 },
  { label: "Alto", text: "Alto", value: 4 },
]

export const ageGroups = [
  { group: "60 a 65", count: 24, average: 82 },
  { group: "66 a 70", count: 38, average: 76 },
  { group: "71 a 75", count: 42, average: 70 },
  { group: "76 a 80", count: 18, average: 62 },
  { group: "81 o más", count: 6, average: 54 },
]

/** Promedio de las sesiones por semana (filas) y mes (columnas). */
export const weeklyHeatmap = [
  [64, 67, 73, 68, 71, 76, 77],
  [69, 72, 70, 74, 73, 75, 80],
  [66, 70, 74, 69, 77, 79, 78],
  [71, 71, 71, 73, 75, 78, 82],
]

export const heatmapMonths = months
