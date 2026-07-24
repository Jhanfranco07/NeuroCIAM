import { analyzeCognitiveResults } from "@/services/cognitiveAnalysisService"
import type { CognitiveAnalysis, CognitiveResult } from "@/types/domain"

export async function generateAssessmentSupportIndicator(
  results: CognitiveResult[],
): Promise<CognitiveAnalysis> {
  return analyzeCognitiveResults(results)
}
