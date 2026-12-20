import { describe, expect, it } from "vitest";
import type { PetProfile } from "@/domain/types/matching";
import type { RankedRecommendation } from "@/domain/matching/rank-recommendations";
import { groupRecommendations } from "./group-recommendations";

const createRecommendation = (
  id: string,
  status: RankedRecommendation["status"],
): RankedRecommendation => ({
  pet: { id } as PetProfile,
  status,
  score: 80,
  criticalCompatibility: status === "excluded" ? "incompatible" : "compatible",
  preparationReadiness: "ready",
  exclusionReasons: status === "excluded" ? ["daily_absence"] : [],
  criteria: {
    careTime: "full",
    budget: "full",
    interaction: "full",
    activity: "full",
  },
});

describe("groupRecommendations", () => {
  it("keeps excluded animals separate from recommended and conditional results", () => {
    const grouped = groupRecommendations([
      createRecommendation("cat", "recommended"),
      createRecommendation("dog", "excluded"),
      createRecommendation("fish", "conditional"),
    ]);

    expect(grouped.primaryRecommendations.map(({ pet }) => pet.id)).toEqual([
      "cat",
      "fish",
    ]);
    expect(grouped.excludedRecommendations.map(({ pet }) => pet.id)).toEqual([
      "dog",
    ]);
  });

  it("preserves the existing order inside both groups", () => {
    const grouped = groupRecommendations([
      createRecommendation("cat", "conditional"),
      createRecommendation("dog", "excluded"),
      createRecommendation("fish", "recommended"),
      createRecommendation("rabbit", "excluded"),
    ]);

    expect(grouped.primaryRecommendations.map(({ pet }) => pet.id)).toEqual([
      "cat",
      "fish",
    ]);
    expect(grouped.excludedRecommendations.map(({ pet }) => pet.id)).toEqual([
      "dog",
      "rabbit",
    ]);
  });
});
