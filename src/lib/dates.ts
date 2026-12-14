/** Fechas en español calculadas a partir de hoy, para que la demostración nunca se vea vencida. */
const MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "setiembre", "octubre", "noviembre", "diciembre"]
const DAYS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"]

export const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)
export const monthName = (date: Date) => MONTHS[date.getMonth()]
export const dayName = (date: Date) => DAYS[date.getDay()]
export const allMonths = MONTHS
export const allDays = DAYS

export function addDays(days: number, from = new Date()) {
  const date = new Date(from)
  date.setDate(date.getDate() + days)
  return date
}

/** «24 jul 2026» */
export const shortDate = (date: Date) => `${date.getDate()} ${monthName(date).slice(0, 3)} ${date.getFullYear()}`
/** «viernes 24 de julio» */
export const longDate = (date: Date) => `${dayName(date)} ${date.getDate()} de ${monthName(date)}`

/** Etiquetas de los últimos `count` meses; el último es el mes actual. */
export function lastMonths(count: number) {
  const now = new Date()
  return Array.from({ length: count }, (_, index) =>
    capitalize(MONTHS[(now.getMonth() - (count - 1 - index) + 12) % 12].slice(0, 3)),
  )
}

export function greeting(hour = new Date().getHours()) {
  if (hour < 12) return "Buenos días"
  return hour < 19 ? "Buenas tardes" : "Buenas noches"
}

/** Estación en el hemisferio sur (el CIAM está en Cusco). */
export function season(date = new Date()) {
  const key = (date.getMonth() + 1) * 100 + date.getDate()
  if (key >= 1221 || key < 321) return "Verano"
  if (key < 621) return "Otoño"
  return key < 923 ? "Invierno" : "Primavera"
}
