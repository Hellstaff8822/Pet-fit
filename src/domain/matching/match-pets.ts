import type { MatchingInput, PetProfile } from "../types/matching";
import {
  isDailyAbsenceCompatible,
  isCareTimeCompatible,
  isInteractionCompatible,
  isActivityCompatible,
  isBudgetCompatible,
  calculateCompatibilityScore,
  checkCompanionRequirement,
} from "./calculate-compatibility";
import { getRecommendationStatus } from "./recommendation";
import type { ExclusionReason } from "./recommendation";
import {
  rankRecommendations,
  type RankedRecommendation,
} from "./rank-recommendations";

export const matchPets = (
  pets: PetProfile[],
  matchingInput: MatchingInput,
): RankedRecommendation[] => {
  const result = pets.map((pet): RankedRecommendation => {
    const criticalResult = isDailyAbsenceCompatible(
      pet.requirements.maximumDailyAbsence,
      matchingInput.dailyAbsence,
    );

    const companionResult = checkCompanionRequirement(
      pet.requirements.companion?.required ?? false,
      matchingInput.companionReadiness,
    );

    const combinedCriticalResult =
      criticalResult === "incompatible" || companionResult === "incompatible"
        ? "incompatible"
        : criticalResult === "unknown" || companionResult === "unknown"
          ? "unknown"
          : "compatible";

    const exclusionReasons: ExclusionReason[] = [];
    if (criticalResult === "incompatible") {
      exclusionReasons.push("daily_absence");
    }
    if (companionResult === "incompatible") {
      exclusionReasons.push("mandatory_companion");
    }

    const careTimeResult = isCareTimeCompatible(
      pet.needs.dailyCareTime,
      matchingInput.availableCareTime,
    );

    const interactionResult = isInteractionCompatible(
      pet.needs.interaction,
      matchingInput.desiredInteraction,
    );

    const activityResult = isActivityCompatible(
      pet.needs.activity,
      matchingInput.desiredActivity,
    );

    const budgetResult = isBudgetCompatible(
      pet.costs.monthly,
      matchingInput.monthlyBudget,
    );

    const criteria = {
      careTime: careTimeResult,
      budget: budgetResult,
      interaction: interactionResult,
      activity: activityResult,
    };

    const compatibilityScore = calculateCompatibilityScore(criteria);

    const status = getRecommendationStatus(
      combinedCriticalResult,
      compatibilityScore,
      {
        careTime: careTimeResult,
        budget: budgetResult,
      },
      matchingInput.preparationReadiness.status === "known"
        ? matchingInput.preparationReadiness.value
        : "unknown",
    );

    return {
      pet,
      status,
      score: compatibilityScore.score,
      criticalCompatibility: combinedCriticalResult,
      preparationReadiness:
        matchingInput.preparationReadiness.status === "known"
          ? matchingInput.preparationReadiness.value
          : "unknown",
      exclusionReasons,
      criteria,
    };
  });

  return rankRecommendations(result);
};
