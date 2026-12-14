export type GameId = "memory" | "sequence" | "temporal" | "attention"

export interface LevelConfig {
  seconds: number
  challenge: string
  notes: string
}

export interface GameInfo {
  id: GameId
  title: string
  description: string
  image: string
  levels: LevelConfig[]
}

const level = (seconds: number, challenge: string, notes: string): LevelConfig => ({ seconds, challenge, notes })

export const games: GameInfo[] = [
  {
    id: "memory",
    title: "Memoria visual",
    description: "Mire unos objetos por unos segundos y diga cuál estaba.",
    image: "obj-llave",
    levels: [
      level(3, "4 imágenes", "Vista breve para memoria inmediata"),
      level(4, "4 imágenes", "Aumento ligero de complejidad"),
      level(4, "5 imágenes", "Más imágenes para retener"),
      level(5, "5 imágenes", "Desafío de memoria visual avanzado"),
    ],
  },
  {
    id: "sequence",
    title: "Secuencias lógicas",
    description: "Descubra qué número sigue en la fila.",
    image: "obj-libro",
    levels: [
      level(20, "Secuencias simples", "Patrones aritméticos básicos"),
      level(25, "Patrones crecientes", "Secuencias con multiplicación"),
      level(25, "Secuencias mixtas", "Incrementos y repeticiones"),
      level(30, "Patrones complejos", "Números que se duplican"),
    ],
  },
  {
    id: "temporal",
    title: "Orientación temporal",
    description: "Responda sobre el día, el mes y la estación.",
    image: "obj-reloj",
    levels: [
      level(15, "Mes actual", "Fácil y directo"),
      level(18, "Día de la semana", "Orientación de calendario"),
      level(20, "Estación del año", "Contexto estacional"),
      level(22, "Cálculo de días", "Razonamiento temporal"),
    ],
  },
  {
    id: "attention",
    title: "Atención visual",
    description: "Encuentre el objeto que es diferente a los demás.",
    image: "obj-pez",
    levels: [
      level(20, "Un objeto distinto", "Búsqueda visual simple"),
      level(22, "Objetos parecidos", "Mayor atención a detalles"),
      level(25, "Mismo objeto al revés", "Detalles de posición"),
      level(28, "Más objetos al revés", "Desafío de concentración"),
    ],
  },
]

export type GameConfig = Record<GameId, LevelConfig[]>

const STORAGE_KEY = "neurociam-game-config"

export const defaultConfig = (): GameConfig =>
  Object.fromEntries(games.map((game) => [game.id, game.levels.map((item) => ({ ...item }))])) as GameConfig

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

/** Lee lo guardado y completa con los valores originales lo que falte o no sea válido. */
export function loadConfig(): GameConfig {
  const config = defaultConfig()
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null")
    if (!stored || typeof stored !== "object") return config
    for (const game of games) {
      // Las versiones anteriores guardaban una lista de juegos con «duration: "3 segundos"».
      const saved = Array.isArray(stored)
        ? stored.find((item) => item?.id === game.id)?.levels
        : (stored as Record<string, unknown>)[game.id]
      if (!Array.isArray(saved)) continue
      config[game.id] = config[game.id].map((base, index) => {
        const item = saved[index] ?? {}
        const seconds = Number.parseInt(String(item.seconds ?? item.duration), 10)
        return {
          seconds: Number.isFinite(seconds) ? clamp(seconds, 1, 120) : base.seconds,
          challenge: typeof item.challenge === "string" ? item.challenge : base.challenge,
          notes: typeof item.notes === "string" ? item.notes : base.notes,
        }
      })
    }
  } catch {
    // Almacenamiento bloqueado o dañado: se usan los valores originales.
  }
  return config
}

export function saveConfig(config: GameConfig) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config))
    return true
  } catch {
    return false
  }
}

/** Cantidad de imágenes escrita en el desafío («5 imágenes»), entre 3 y 6. */
export const imageCount = (item: LevelConfig) => clamp(Number.parseInt(item.challenge, 10) || 4, 3, 6)
