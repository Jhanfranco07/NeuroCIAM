import type { CognitiveAnalysis, CognitiveResult } from "@/types/domain"

export function analyzeCognitiveResults(results: CognitiveResult[]): CognitiveAnalysis {
  const averageScore = getAverage(results.map((result) => result.score))
  const averageErrors = getAverage(results.map((result) => result.errors))
  const averageTime = getAverage(results.map((result) => result.timeSeconds))

  const riskLevel = averageScore < 55 || averageErrors >= 5 ? "HIGH" : averageScore < 72 ? "MEDIUM" : "LOW"

  return {
    observations: [
      `Promedio cognitivo: ${Math.round(averageScore)} puntos.`,
      `Errores promedio por actividad: ${averageErrors.toFixed(1)}.`,
      `Tiempo promedio de respuesta: ${Math.round(averageTime)} segundos.`,
    ],
    recommendation: buildRecommendation(riskLevel),
    riskLevel,
    summary:
      "Indicador de apoyo generado a partir de puntajes, errores y tiempos. No constituye diagnóstico clínico.",
  }
}

function getAverage(values: number[]) {
  if (values.length === 0) return 0
  return values.reduce((total, value) => total + value, 0) / values.length
}

function buildRecommendation(riskLevel: CognitiveAnalysis["riskLevel"]) {
  if (riskLevel === "HIGH") {
    return "Priorizar revisión presencial, contactar al familiar responsable y aumentar el monitoreo semanal."
  }

  if (riskLevel === "MEDIUM") {
    return "Programar actividades de refuerzo y revisar evolución en la siguiente sesión."
  }

  return "Mantener rutina de estimulación cognitiva y seguimiento mensual."
}
