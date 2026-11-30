import { useMemo } from "react";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Pressable, ScrollView, Text, View } from "react-native";

import { animals } from "@/data/animals";
import { mapQuizAnswers } from "@/application/mappers/map-quiz-answers";
import { mapCompatibilityExplanations } from "@/application/mappers/map-compatibility-explanations";
import { matchPets } from "@/domain/matching/match-pets";
import { useQuizSession } from "@/features/quiz/context/quiz-session-context";

const speciesNames: Record<string, string> = {
  cat: "Кіт",
  dog: "Собака",
  rabbit: "Кролик",
  hamster: "Сирійський хом'як",
  freshwater_fish: "Прісноводні акваріумні рибки",
  budgerigar: "Хвилястий папуга",
};

const statusLabels = {
  recommended: "Рекомендовано",
  conditional: "Потребує уваги",
  excluded: "Не рекомендується",
};
export default function QuizResultsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { answers, resetAnswers } = useQuizSession();

  const result = useMemo(() => {
    const mappingResult = mapQuizAnswers(answers);

    if (!mappingResult.success) {
      return {
        success: false as const,
        recommendations: [],
      };
    }

    const recommendations = matchPets(animals, mappingResult.input)
      .filter(
        (item) =>
          item.status !== "excluded" && item.score !== null && item.score >= 50,
      )
      .map((item) => ({
        ...item,
        explanations: mapCompatibilityExplanations(item.criteria),
      }));

    return {
      success: true as const,
      recommendations,
    };
  }, [answers]);

  const mainRecommendation = result.success
    ? result.recommendations[0]
    : undefined;

  const alternativeRecommendations = result.success
    ? result.recommendations.slice(1)
    : [];

  const restartQuiz = () => {
    resetAnswers();
    router.replace("/quiz");
  };

  return (
    <View
      className="flex-1 bg-cream"
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        <Text className="mb-8 mt-6 font-bodyBold text-xl text-primaryDark">
          petfit.
        </Text>

        <Text className="mb-2 font-bodyMedium text-sm text-primary">
          ВІКТОРИНУ ЗАВЕРШЕНО
        </Text>

        <Text className="mb-3 font-display text-[32px] leading-[40px] text-text">
          {mainRecommendation
            ? "Твій потенційний компаньйон"
            : "Поки не знайшли відповідного компаньйона"}
        </Text>

        <Text className="mb-8 font-body text-base leading-6 text-textSecondary">
          {mainRecommendation
            ? "Ми проаналізували твої відповіді та підібрали тварин, які можуть пасувати твоєму способу життя."
            : "За твоїми відповідями ми не знайшли тварин, яких можемо впевнено рекомендувати. Спробуй змінити відповіді та пройти вікторину ще раз."}
        </Text>

        {!result.success && (
          <View className="rounded-2xl border border-border bg-surface p-5">
            <Text className="font-bodyMedium text-base text-text">
              Не вдалося обробити відповіді
            </Text>
            <Text className="mt-2 font-body text-sm leading-5 text-textSecondary">
              Деякі відповіді мають некоректний формат. Спробуй пройти вікторину
              ще раз.
            </Text>
          </View>
        )}

        {mainRecommendation && (
          <>
            <View className="rounded-3xl border border-border bg-surface p-6">
              <View className="mb-4 self-start rounded-full bg-[#E6EEE5] px-3 py-1">
                <Text className="font-bodySemibold text-xs text-primaryDark">
                  {statusLabels[mainRecommendation.status]}
                </Text>
              </View>

              <Text className="font-display text-3xl text-text">
                {speciesNames[mainRecommendation.pet.species]}
              </Text>

              <Text className="mt-2 font-body text-sm text-textSecondary">
                {mainRecommendation.status === "recommended"
                  ? "Цей улюбленець добре відповідає твоїм відповідям."
                  : "Є кілька моментів, які варто врахувати перед вибором."}
              </Text>

              <View className="my-6 rounded-2xl bg-cream p-4">
                <Text className="font-bodyMedium text-sm text-textSecondary">
                  Сумісність
                </Text>
                <Text className="mt-1 font-display text-4xl text-primaryDark">
                  {mainRecommendation.score === null
                    ? "—"
                    : `${mainRecommendation.score}%`}
                </Text>
              </View>

              <Text className="mb-4 font-bodySemibold text-lg text-text">
                Чому цей улюбленець?
              </Text>

              {Object.entries(mainRecommendation.explanations).map(
                ([key, explanation]) => (
                  <View
                    key={key}
                    className="mb-4 border-b border-border pb-4 last:mb-0 last:border-b-0 last:pb-0"
                  >
                    <View className="mb-1 flex-row items-center justify-between">
                      <Text className="font-bodySemibold text-sm text-text">
                        {explanation.label}
                      </Text>
                      <Text className="font-bodyMedium text-xs text-primary">
                        {explanation.status === "full"
                          ? "Підходить"
                          : explanation.status === "partial"
                            ? "Частково"
                            : explanation.status === "insufficient"
                              ? "Не підходить"
                              : "Невідомо"}
                      </Text>
                    </View>

                    <Text className="font-body text-sm leading-5 text-textSecondary">
                      {explanation.message}
                    </Text>
                  </View>
                ),
              )}
            </View>
          </>
        )}

        {alternativeRecommendations.length > 0 && (
          <View className="mt-8">
            <Text className="mb-2 font-display text-2xl text-text">
              Інші варіанти
            </Text>

            <Text className="mb-5 font-body text-sm text-textSecondary">
              Ці тварини також можуть тобі підійти.
            </Text>

            {alternativeRecommendations.map((recommendation) => (
              <View
                key={recommendation.pet.id}
                className="mb-3 rounded-2xl border border-border bg-surface p-5"
              >
                <View className="flex-row items-center justify-between">
                  <Text className="flex-1 font-bodySemibold text-base text-text">
                    {speciesNames[recommendation.pet.species]}
                  </Text>

                  <Text className="font-bodySemibold text-sm text-primary">
                    {recommendation.score === null
                      ? "—"
                      : `${recommendation.score}%`}
                  </Text>
                </View>

                <Text className="mt-2 font-body text-sm text-textSecondary">
                  {statusLabels[recommendation.status]}
                </Text>
              </View>
            ))}
          </View>
        )}

        <View className="mt-8">
          <Pressable
            accessibilityRole="button"
            onPress={restartQuiz}
            className="h-14 items-center justify-center rounded-2xl bg-primary"
          >
            <Text className="font-bodySemibold text-base text-white">
              Пройти вікторину ще раз
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={() => router.replace("/")}
            className="mt-3 h-12 items-center justify-center"
          >
            <Text className="font-bodySemibold text-base text-primaryDark">
              На головну
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}
