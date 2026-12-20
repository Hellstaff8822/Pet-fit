import type { RankedRecommendation } from "@/domain/matching/rank-recommendations";
import type { RecommendationStatus } from "@/domain/matching/recommendation";

type RecommendationWithStatus<Status extends RecommendationStatus> = Omit<
  RankedRecommendation,
  "status"
> & { status: Status };

const isExcludedRecommendation = (
  recommendation: RankedRecommendation,
): recommendation is RecommendationWithStatus<"excluded"> =>
  recommendation.status === "excluded";

const isPrimaryRecommendation = (
  recommendation: RankedRecommendation,
): recommendation is RecommendationWithStatus<"recommended" | "conditional"> =>
  recommendation.status !== "excluded";

export const groupRecommendations = (
  recommendations: RankedRecommendation[],
) => ({
  primaryRecommendations: recommendations.filter(isPrimaryRecommendation),
  excludedRecommendations: recommendations.filter(isExcludedRecommendation),
});
