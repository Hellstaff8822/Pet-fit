import { useRouter } from "expo-router";
import { PawPrint } from "lucide-react-native";
import { useMemo } from "react";
import {
  Image,
  ImageSourcePropType,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { groupRecommendations } from "@/application/mappers/group-recommendations";
import { mapCompatibilityExplanations } from "@/application/mappers/map-compatibility-explanations";
import { mapExclusionReasons } from "@/application/mappers/map-exclusion-reasons";
import { mapQuizAnswers } from "@/application/mappers/map-quiz-answers";
import { animals } from "@/data/animals";
import { matchPets } from "@/domain/matching/match-pets";
import { useQuizSession } from "@/features/quiz/context/quiz-session-context";

import { PetCard } from "@/components/PetCard";
import { theme } from "@/constants/theme";
import { petImages } from "@/data/pet-images";

const sadImage = petImages.sadPets;

const speciesNames: Record<string, string> = {
  cat: "Кіт",
  dog: "Собака",
  rabbit: "Кролик",
  hamster: "Хом'як",
  freshwater_fish: "Рибки",
  budgerigar: "Хвилястий папуга",
};

const statusLabels = {
  recommended: "Рекомендовано",
  conditional: "Потребує уваги",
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
        excludedAnimals: [],
      };
    }

    const groupedRecommendations = groupRecommendations(
      matchPets(animals, mappingResult.input),
    );

    const recommendations = groupedRecommendations.primaryRecommendations
      .map((item) => ({
        ...item,
        explanations: mapCompatibilityExplanations(item.criteria, {
          criticalCompatibility: item.criticalCompatibility,
          preparationReadiness: item.preparationReadiness,
        }),
      }));

    const excludedAnimals = groupedRecommendations.excludedRecommendations.map(
      (item) => ({
        ...item,
        explanations: mapExclusionReasons(item.exclusionReasons),
      }),
    );

    return {
      success: true as const,
      recommendations,
      excludedAnimals,
    };
  }, [answers]);

  const mainRecommendation = result.success
    ? result.recommendations[0]
    : undefined;

  const alternativeRecommendations = result.success
    ? result.recommendations.slice(1)
    : [];

  const excludedAnimals = result.success ? result.excludedAnimals : [];

  const hasRecommendations =
    result.success && result.recommendations.length > 0;

  const hasRecommendedMatch =
    result.success &&
    result.recommendations.some((item) => item.status === "recommended");

  const hasNoRecommendations =
    result.success && result.recommendations.length === 0;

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
          flexGrow: 1,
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
            className="mb-3 font-display text-[30px] leading-[38px]"
            style={{ color: colors.ink }}
          >
            {hasRecommendedMatch
              ? "Твій найкращий збіг"
              : hasRecommendations
                ? "Можливі варіанти"
                : "Поки що без вдалого збігу"}
          </Text>

          <Text
            className="font-body text-[14px] leading-[22px]"
            style={{ color: colors.body }}
          >
            {hasRecommendedMatch
              ? "Ось тварина, яка найбільше відповідає твоїм відповідям і ритму життя."
              : hasRecommendations
                ? "Є тварини, які можуть тобі підійти, але перед вибором варто врахувати кілька важливих моментів."
                : "Схоже, поки що серед наших варіантів немає тварини, яка добре підходить до твого способу життя. Спробуй змінити відповіді - можливо, знайдемо твого компаньйона."}
          </Text>
        </View>

        {!result.success && (
          <View
            className="rounded-[24px] border p-5"
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.border,
            }}
          >
            <Text
              className="font-display text-[22px]"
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
              Ось інші варіанти, які варто розглянути.
            </Text>

            {alternativeRecommendations.map((recommendation) => (
              <PetCard
                key={recommendation.pet.id}
                title={speciesNames[recommendation.pet.species]}
                subtitle={statusLabels[recommendation.status]}
                imageSource={petImagesBySpecies[recommendation.pet.species]}
                compatibility={recommendation.score ?? undefined}
                variant="compact"
              />
            ))}
          </View>
        )}

        {excludedAnimals.length > 0 && (
          <View className="mt-10">
            <Text
              className="mb-4 font-display text-[25px] leading-8"
              style={{ color: colors.ink }}
            >
              Не підходять за твоїми умовами
            </Text>

            {excludedAnimals.map((animal) => (
              <PetCard
                key={animal.pet.id}
                title={speciesNames[animal.pet.species]}
                subtitle={animal.explanations.join("\n")}
                imageSource={petImagesBySpecies[animal.pet.species]}
                variant="compact"
              />
            ))}
          </View>
        )}

        {hasNoRecommendations && (
          <View className="flex-1 items-center justify-center">
            <Image
              source={sadImage}
              resizeMode="contain"
              style={{
                width: 400,
                height: 210,
              }}
            />
          </View>
        )}

        <View
          className="mt-7"
          style={
            hasNoRecommendations
              ? { marginTop: "auto", paddingTop: 28 }
              : undefined
          }
        >
          <Pressable
            accessibilityRole="button"
            onPress={restartQuiz}
            className="h-14 flex-row items-center justify-center rounded-full"
            style={{ backgroundColor: colors.primaryDark }}
          >
            <Text className="font-bodySemibold text-[15px] text-white">
              {hasRecommendations
                ? "Пройти вікторину ще раз"
                : "Спробувати ще раз"}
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
