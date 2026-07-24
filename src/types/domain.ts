export type RoleName = "ADMIN" | "CIAM_STAFF" | "OLDER_ADULT"
export type RiskLevel = "LOW" | "MEDIUM" | "HIGH"
export type AlertStatus = "OPEN" | "IN_REVIEW" | "RESOLVED"

export interface CognitiveResult {
  errors: number
  level: number
  score: number
  timeSeconds: number
}

export interface CognitiveAnalysis {
  observations: string[]
  recommendation: string
  riskLevel: RiskLevel
  summary: string
}
