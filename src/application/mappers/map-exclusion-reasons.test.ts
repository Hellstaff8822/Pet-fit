import { describe, expect, it } from "vitest";
import { mapExclusionReasons } from "./map-exclusion-reasons";

describe("mapExclusionReasons", () => {
  it("maps daily absence to a clear Ukrainian explanation", () => {
    expect(mapExclusionReasons(["daily_absence"])).toEqual([
      "Твій графік відсутності не відповідає потребам цієї тварини.",
    ]);
  });

  it("maps a mandatory companion requirement to a clear Ukrainian explanation", () => {
    expect(mapExclusionReasons(["mandatory_companion"])).toEqual([
      "Цій тварині обов’язково потрібен партнер для комфортного утримання.",
    ]);
  });

  it("maps all exclusion reasons without exposing enum names", () => {
    const explanations = mapExclusionReasons([
      "daily_absence",
      "mandatory_companion",
    ]);

    expect(explanations).toEqual([
      "Твій графік відсутності не відповідає потребам цієї тварини.",
      "Цій тварині обов’язково потрібен партнер для комфортного утримання.",
    ]);
    expect(explanations.join(" ")).not.toMatch(/daily_absence|mandatory_companion/);
  });

  it("returns no explanation when there are no exclusion reasons", () => {
    expect(mapExclusionReasons([])).toEqual([]);
  });
});
