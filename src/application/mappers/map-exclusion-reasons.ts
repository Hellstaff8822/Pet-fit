import type { ExclusionReason } from "@/domain/matching/recommendation";

const exclusionReasonMessages: Record<ExclusionReason, string> = {
  daily_absence:
    "Твій графік відсутності не відповідає потребам цієї тварини.",
  mandatory_companion:
    "Цій тварині обов’язково потрібен партнер для комфортного утримання.",
};

export const mapExclusionReasons = (
  reasons: ExclusionReason[],
): string[] => reasons.map((reason) => exclusionReasonMessages[reason]);
