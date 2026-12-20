import type { CriterionResult, PreparationReadiness } from "../types/matching";
import type { CompatibilityScore } from "./calculate-compatibility";

export type RecommendationStatus = "recommended" | "conditional" | "excluded";
export type ExclusionReason = "daily_absence" | "mandatory_companion";

interface RecommendationCriteria {
  careTime: CriterionResult;
  budget: CriterionResult;
}

export const getRecommendationStatus = (
  criticalResult: "compatible" | "incompatible" | "unknown",
  compatibilityScore: CompatibilityScore,
  criteria: RecommendationCriteria,
  preparationReadiness: PreparationReadiness | "unknown" = "unknown",
): RecommendationStatus => {
  if (criticalResult === "incompatible") {
    return "excluded";
  }

  if (criticalResult === "unknown") {
    return "conditional";
  }

  if (
    compatibilityScore.score === null ||
    compatibilityScore.completeness < 75
  ) {
    return "conditional";
  }

  if (criteria.careTime !== "full" || criteria.budget !== "full") {
    return "conditional";
  }

  if (preparationReadiness !== "ready") {
    return "conditional";
  }

  if (compatibilityScore.score >= 70) {
    return "recommended";
  }

  return "conditional";
};
