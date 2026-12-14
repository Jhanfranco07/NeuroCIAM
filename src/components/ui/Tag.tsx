import { Check, Info, TriangleAlert, type LucideIcon } from "lucide-react"
import type { ReactNode } from "react"

import type { Priority, RiskLabel } from "@/data/demo"

type Tone = "good" | "watch" | "warn" | "high"

const icons: Record<Tone, LucideIcon> = { good: Check, watch: Info, warn: Info, high: TriangleAlert }

export const riskTone: Record<RiskLabel, Tone> = { Ninguno: "good", Leve: "watch", Moderado: "warn", Alto: "high" }
export const priorityTone: Record<Priority, Tone> = { Alta: "high", Media: "warn", Baja: "watch" }

/** Estado con ícono y palabra: nunca depende solo del color. */
export default function Tag({ tone, children }: { tone: Tone; children: ReactNode }) {
  const Icon = icons[tone]
  return (
    <span className={`tag tag-${tone}`}>
      <Icon aria-hidden="true" />
      {children}
    </span>
  )
}
