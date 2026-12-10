
import { useMemo } from "react";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  ImageSourcePropType,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { PawPrint, Sparkles } from "lucide-react-native";

import { animals } from "@/data/animals";
import { mapQuizAnswers } from "@/application/mappers/map-quiz-answers";
import { mapCompatibilityExplanations } from "@/application/mappers/map-compatibility-explanations";
import { matchPets } from "@/domain/matching/match-pets";
import { useQuizSession } from "@/features/quiz/context/quiz-session-context";

import { PetCard } from "@/components/PetCard";
import { petImages } from "@/data/pet-images";
import { theme } from "@/constants/theme";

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

const petImagesBySpecies = {
  cat: petImages.cat,
  dog: petImages.dog,
  rabbit: petImages.rabbit,
  hamster: petImages.hamster,
  freshwater_fish: petImages.fish,
  budgerigar: petImages.parrot,
} satisfies Record<(typeof animals)[number]["species"], ImageSourcePropType>;

const colors = theme.colors;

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
      className="flex-1"
      style={{
        backgroundColor: colors.cream,
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
      }}
    >
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: theme.layout.screenPadding,
          paddingTop: 14,
          paddingBottom: 40,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View
          className="mb-8 flex-row items-center"
          style={{ height: theme.layout.logoHeight }}
        >
          <Text
            style={{
              color: colors.primaryDark,
              fontFamily: "Lora_600SemiBold",
              fontSize: theme.type.logo,
              lineHeight: theme.layout.logoLineHeight,
            }}
          >
            PetFit
          </Text>

          <PawPrint
            size={theme.layout.logoPawSize}
            color={colors.paw}
            fill={colors.paw}
            style={{
              marginLeft: theme.layout.logoPawGap,
              transform: [
                { translateY: theme.layout.logoPawTopOffset },
                { rotate: theme.layout.logoPawRotation },
              ],
            }}
          />
        </View>

        <View className="mb-7">
          <View className="mb-3 flex-row items-center">
            <View
              className="mr-2 h-[3px] w-6 rounded-full"
              style={{ backgroundColor: colors.primary }}
            />
            <Text
              className="font-bodySemibold text-[11px] tracking-[1.5px]"
              style={{ color: colors.primaryDark }}
            >
              ВІКТОРИНУ ЗАВЕРШЕНО
            </Text>
          </View>

          <Text
            className="mb-3 font-display text-[32px] leading-[40px]"
            style={{ color: colors.ink }}
          >
            {mainRecommendation
              ? "Знайомся зі своїм майбутнім другом!"
              : "Поки не знайшли відповідного компаньйона"}
          </Text>

          <Text
            className="font-body text-[14px] leading-[22px]"
            style={{ color: colors.body }}
          >
            {mainRecommendation
              ? "Ми проаналізували твої відповіді та знайшли тварину, яка може пасувати твоєму способу життя."
              : "За твоїми відповідями ми не знайшли тварин, яких можемо впевнено рекомендувати. Спробуй змінити відповіді та пройти вікторину ще раз."}
          </Text>
        </View>

        {!result.success && (
          <View
            className="border-y py-5"
            style={{ borderColor: colors.border }}
          >
            <Text
              className="font-bodySemibold text-base"
              style={{ color: colors.ink }}
            >
              Не вдалося обробити відповіді
            </Text>
            <Text
              className="mt-2 font-body text-sm leading-5"
              style={{ color: colors.body }}
            >
              Деякі відповіді мають некоректний формат. Спробуй пройти вікторину
              ще раз.
            </Text>
          </View>
        )}

        {mainRecommendation && (
          <PetCard
            title={speciesNames[mainRecommendation.pet.species]}
            subtitle={
              mainRecommendation.status === "recommended"
                ? "Можливо, це саме той друг, якого ти шукаєш."
                : "Є кілька моментів, які варто врахувати перед вибором."
            }
            imageSource={petImagesBySpecies[mainRecommendation.pet.species]}
            compatibility={mainRecommendation.score ?? undefined}
            statusLabel={statusLabels[mainRecommendation.status]}
            explanations={Object.entries(mainRecommendation.explanations).map(
              ([id, explanation]) => ({
                id,
                ...explanation,
              }),
            )}
            variant="featured"
          />
        )}

        {alternativeRecommendations.length > 0 && (
          <View className="mt-10">
            <View className="mb-1 flex-row items-center justify-between">
              <Text
                className="font-display text-[25px] leading-8"
                style={{ color: colors.ink }}
              >
                Інші можливі друзі
              </Text>
              <PawPrint
                size={21}
                color={colors.paw}
                fill={colors.paw}
                style={{ transform: [{ rotate: "-8deg" }] }}
              />
            </View>

            <Text
              className="mb-4 font-body text-sm leading-5"
              style={{ color: colors.body }}
            >
              Ці тварини також можуть добре вписатися у твоє життя.
            </Text>

            <View
              className="overflow-hidden rounded-[24px] border px-2"
              style={{ backgroundColor: colors.surface, borderColor: colors.border }}
            >
              {alternativeRecommendations.map((recommendation, index) => (
                <PetCard
                  key={recommendation.pet.id}
                  title={speciesNames[recommendation.pet.species]}
                  subtitle={statusLabels[recommendation.status]}
                  imageSource={petImagesBySpecies[recommendation.pet.species]}
                  compatibility={recommendation.score ?? undefined}
                  variant="compact"
                  isLast={index === alternativeRecommendations.length - 1}
                />
              ))}
            </View>
          </View>
        )}

        <View className="mt-10">
          <Pressable
            accessibilityRole="button"
            onPress={restartQuiz}
            className="h-14 flex-row items-center justify-center rounded-full"
            style={{ backgroundColor: colors.primaryDark }}
          >
            <Text className="font-bodySemibold text-[15px] text-white">
              Пройти вікторину ще раз
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={() => router.replace("/")}
            className="mt-3 h-12 items-center justify-center"
          >
            <Text
              className="font-bodySemibold text-sm"
              style={{ color: colors.primaryDark }}
            >
              На головну
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}



