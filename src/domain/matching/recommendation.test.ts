import { describe, it, expect } from "vitest";
import { getRecommendationStatus } from "./recommendation";

describe("getRecommendationStatus", () => {
  const fullScore = {
    score: 90,
    completeness: 100,
    evaluatedCriteria: 4,
    totalCriteria: 4,
  };

  const fullCriteria = {
    careTime: "full" as const,
    budget: "full" as const,
  };

  it("returns excluded when critical requirements are incompatible", () => {
    expect(
      getRecommendationStatus("incompatible", fullScore, fullCriteria),
    ).toBe("excluded");
  });

  it("returns conditional when critical requirements are unknown", () => {
    expect(getRecommendationStatus("unknown", fullScore, fullCriteria)).toBe(
      "conditional",
    );
  });

  it("returns recommended when score, completeness, care time and budget meet requirements", () => {
    expect(
      getRecommendationStatus("compatible", fullScore, fullCriteria, "ready"),
    ).toBe("recommended");
  });

  it("returns conditional when preparation readiness is omitted", () => {
    expect(getRecommendationStatus("compatible", fullScore, fullCriteria)).toBe(
      "conditional",
    );
  });

  it("returns conditional when score is below 70", () => {
    expect(
      getRecommendationStatus(
        "compatible",
        { ...fullScore, score: 69 },
        fullCriteria,
      ),
    ).toBe("conditional");
  });

  it("returns conditional when completeness is below 75", () => {
    expect(
      getRecommendationStatus(
        "compatible",
        { ...fullScore, completeness: 50 },
        fullCriteria,
      ),
    ).toBe("conditional");
  });

  it("returns conditional when score is null", () => {
    expect(
      getRecommendationStatus(
        "compatible",
        { ...fullScore, score: null },
        fullCriteria,
      ),
    ).toBe("conditional");
  });

  it("returns recommended when score is exactly 70", () => {
    expect(
      getRecommendationStatus(
        "compatible",
        { ...fullScore, score: 70 },
        fullCriteria,
        "ready",
      ),
    ).toBe("recommended");
  });

  it("returns conditional when completeness is exactly 75 but score is below 70", () => {
    expect(
      getRecommendationStatus(
        "compatible",
        { ...fullScore, score: 60, completeness: 75 },
        fullCriteria,
      ),
    ).toBe("conditional");
  });

  it("returns recommended when completeness is exactly 75", () => {
    expect(
      getRecommendationStatus(
        "compatible",
        { ...fullScore, completeness: 75 },
        fullCriteria,
        "ready",
      ),
    ).toBe("recommended");
  });

  it("returns conditional when care time is partial, even with a high score", () => {
    expect(
      getRecommendationStatus("compatible", fullScore, {
        ...fullCriteria,
        careTime: "partial",
      }),
    ).toBe("conditional");
  });

  it("returns conditional when care time is insufficient", () => {
    expect(
      getRecommendationStatus("compatible", fullScore, {
        ...fullCriteria,
        careTime: "insufficient",
      }),
    ).toBe("conditional");
  });

  it("returns conditional when budget is partial, even with a high score", () => {
    expect(
      getRecommendationStatus("compatible", fullScore, {
        ...fullCriteria,
        budget: "partial",
      }),
    ).toBe("conditional");
  });

  it("returns conditional when budget is insufficient", () => {
    expect(
      getRecommendationStatus("compatible", fullScore, {
        ...fullCriteria,
        budget: "insufficient",
      }),
    ).toBe("conditional");
  });

  it("returns conditional when care time is unknown", () => {
    expect(
      getRecommendationStatus("compatible", fullScore, {
        ...fullCriteria,
        careTime: "unknown",
      }),
    ).toBe("conditional");
  });

  it("returns conditional when budget is unknown", () => {
    expect(
      getRecommendationStatus("compatible", fullScore, {
        ...fullCriteria,
        budget: "unknown",
      }),
    ).toBe("conditional");
  });
});
