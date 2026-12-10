import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import { ArrowLeft, ArrowRight, Check, PawPrint } from "lucide-react-native";
import { QuizDecorations } from "@/components/quiz/QuizDecorations";
import { quizQuestions } from "@/data/quiz-questions";
import { useQuizState } from "@/features/quiz/hooks/quiz-state";
import { theme } from "@/constants/theme";
import OptionIllustration, {
  getIllustrationType,
} from "@/components/quiz/OptionIllustration";
import { OrganicShape } from "@/components/home/OrganicShape";

const colors = theme.colors;

const questionCopy: Record<string, { title: string; hint: string }> = {
  housing: {
    title: "Де ти живеш?",
    hint: "Розкажи трохи про своє житло — це допоможе знайти улюбленця, якому буде комфортно поруч із тобою.",
  },
  daily_care: {
    title: "Скільки часу маєш на догляд?",
    hint: "Кожна тварина потребує уваги. Оберімо варіант, який відповідає твоєму ритму життя.",
  },
  social_interaction: {
    title: "Скільки спілкування ти хочеш?",
    hint: "Подумай, наскільки близького контакту зі своїм майбутнім улюбленцем ти очікуєш.",
  },
  finance: {
    title: "Який бюджет маєш на місяць?",
    hint: "Врахуй регулярні витрати на їжу, наповнювач, засоби догляду та інші потреби.",
  },
  absence_care: {
    title: "Як часто тебе не буває вдома?",
    hint: "Це допоможе врахувати, скільки часу тварина може залишатися сама.",
  },
  preparation: {
    title: "Чи готовий підготувати житло?",
    hint: "Деяким улюбленцям потрібні особливі умови. Тут немає неправильних відповідей.",
  },
  activity: {
    title: "Наскільки активний твій день?",
    hint: "Знайдемо тварину, чий рівень активності збігатиметься з твоїм.",
  },
  companion: {
    title: "Чи готовий ти до двох улюбленців?",
    hint: "Для деяких тварин спілкування з представником свого виду особливо важливе.",
  },
};

const questionCategory: Record<string, string> = {
  housing: "Житло",
  daily_care: "Час на догляд",
  social_interaction: "Спілкування",
  finance: "Бюджет",
  absence_care: "Твій розклад",
  preparation: "Підготовка",
  activity: "Активність",
  companion: "Турбота про добробут",
};

const Quiz = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { width } = useWindowDimensions();

  const {
    answers,
    updateAnswer,
    updateCustomNumberAnswer,
    markAnswerUnknown,
    clearAnswer,
    nextQuestion,
    previousQuestion,
    currentQuestionIndex,
    currentQuestion,
    isLastQuestion,
    hasAnsweredCurrentQuestion,
    allQuestionsAnswered,
  } = useQuizState();

  const [customBudgetText, setCustomBudgetText] = useState(() => {
    const savedBudget = answers.finance;
    return savedBudget?.type === "custom_number"
      ? String(savedBudget.value)
      : "";
  });

  const [customBudgetSelected, setCustomBudgetSelected] = useState(
    () => answers.finance?.type === "custom_number",
  );

  const questionCount = quizQuestions.length;
  const savedAnswer = answers[currentQuestion.id];
  const customInput = currentQuestion.customInput;

  const canContinue =
    hasAnsweredCurrentQuestion && (!isLastQuestion || allQuestionsAnswered);

  const isHousingQuestion = currentQuestion.id === "housing";
  const compact = width < 380;

  const currentCopy = questionCopy[currentQuestion.id] ?? {
    title: currentQuestion.question,
    hint: "Твоя відповідь допоможе підібрати відповідного улюбленця.",
  };

  const isUnknownSelected = savedAnswer?.type === "unknown";

  const handleOptionPress = (optionValue: string) => {
    if (optionValue === "custom_amount" && customInput?.type === "number") {
      setCustomBudgetSelected(true);

      if (savedAnswer?.type === "custom_number") {
        setCustomBudgetText(String(savedAnswer.value));
      } else {
        setCustomBudgetText("");
        clearAnswer(currentQuestion.id);
      }

      return;
    }

    if (currentQuestion.criterionId === "monthlyBudget") {
      setCustomBudgetSelected(false);
      setCustomBudgetText("");
    }

    updateAnswer(currentQuestion.id, optionValue);
  };

  const handleCustomBudgetChange = (text: string) => {
    setCustomBudgetText(text);

    const normalizedText = text.trim();

    if (!/^\d+$/.test(normalizedText)) {
      clearAnswer(currentQuestion.id);
      return;
    }

    const value = Number(normalizedText);

    if (!Number.isSafeInteger(value) || value < (customInput?.min ?? 0)) {
      clearAnswer(currentQuestion.id);
      return;
    }

    updateCustomNumberAnswer(currentQuestion.id, value);
  };

  const handleSkip = () => {
    if (currentQuestion.criterionId === "monthlyBudget") {
      setCustomBudgetSelected(false);
      setCustomBudgetText("");
    }

    markAnswerUnknown(currentQuestion.id);
  };

  const handleContinue = () => {
    if (!canContinue) return;

    if (isLastQuestion) {
      router.replace("/quiz/results");
      return;
    }

    nextQuestion();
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
      <KeyboardAvoidingView
        className="relative flex-1"
        style={{
          zIndex: 1,
          elevation: 1,
        }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={insets.top}
      >
        <QuizDecorations />

        <ScrollView
          className="flex-1"
          style={{
            zIndex: 2,
            elevation: 2,
          }}
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View
            className="relative flex-1"
            style={{
              paddingHorizontal: compact ? 20 : 24,
              paddingTop: 14,
              paddingBottom: 22,
            }}
          >
            {/* Decorative paw trail */}
            <View
              pointerEvents="none"
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
              style={{
                position: "absolute",
                right: 4,
                top: 350,
                width: 64,
                height: 100,
                opacity: 0.18,
                zIndex: -1,
              }}
            >
              <PawPrint
                size={22}
                color={colors.bottomSage}
                fill={colors.bottomSage}
                style={{
                  position: "absolute",
                  right: 30,
                  top: 0,
                  transform: [{ rotate: "-25deg" }],
                }}
              />
              <PawPrint
                size={17}
                color={colors.bottomSage}
                fill={colors.bottomSage}
                style={{
                  position: "absolute",
                  right: 5,
                  top: 32,
                  transform: [{ rotate: "18deg" }],
                }}
              />
              <PawPrint
                size={24}
                color={colors.bottomSage}
                fill={colors.bottomSage}
                style={{
                  position: "absolute",
                  right: 28,
                  top: 65,
                  transform: [{ rotate: "-12deg" }],
                }}
              />
            </View>
            <View className="mb-5 flex-row items-center justify-between">
              <View className="flex-row items-center gap-2">
                <Text
                  className="tracking-[-1.2px]"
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

              <View
                className="rounded-full px-4 py-2"
                style={{ backgroundColor: colors.sand }}
              >
                <Text
                  className="font-bodySemibold text-[13px]"
                  style={{ color: colors.ink }}
                >
                  {String(currentQuestionIndex + 1).padStart(2, "0")} /{" "}
                  {String(questionCount).padStart(2, "0")}
                </Text>
              </View>
            </View>
            <View
              className="mb-6 flex-row gap-2"
              accessibilityRole="progressbar"
              accessibilityLabel="Прогрес квізу"
              accessibilityValue={{
                min: 0,
                max: questionCount,
                now: currentQuestionIndex + 1,
              }}
            >
              {quizQuestions.map((question, index) => {
                const isCompleted = index < currentQuestionIndex;
                const isCurrent = index === currentQuestionIndex;

                return (
                  <View
                    key={question.id}
                    className="h-[5px] flex-1 overflow-hidden rounded-full"
                    style={{ backgroundColor: colors.sand }}
                  >
                    <View
                      className="h-full w-full rounded-full"
                      style={{
                        backgroundColor: isCurrent
                          ? colors.primaryDark
                          : isCompleted
                            ? colors.primary
                            : "transparent",
                      }}
                    />
                  </View>
                );
              })}
            </View>

            <View className="mb-6">
              <View className="mb-3 flex-row items-center gap-2">
                <View
                  className="h-[3px] w-6 rounded-full"
                  style={{ backgroundColor: colors.primary }}
                />

                <Text
                  className="font-bodySemibold text-[11px] uppercase tracking-[1.5px]"
                  style={{ color: colors.primaryDark }}
                >
                  {questionCategory[currentQuestion.id] ?? "Твої вподобання"}
                </Text>
              </View>

              <Text
                className="mb-2 max-w-[95%] font-display"
                style={{
                  color: colors.ink,
                  fontSize: compact ? 28 : 32,
                  lineHeight: compact ? 35 : 39,
                  letterSpacing: -0.5,
                }}
              >
                {currentCopy.title}
              </Text>

              <Text
                className="max-w-[96%] font-body text-[14px] leading-[22px]"
                style={{ color: colors.body }}
              >
                {currentCopy.hint}
              </Text>
            </View>

            <View className="gap-3">
              {currentQuestion.options.map((option, index) => {
                const isSelected =
                  option.value === "custom_amount"
                    ? customBudgetSelected
                    : savedAnswer?.type === "option" &&
                      savedAnswer.value === option.value;

                const iconBackgrounds = [
                  colors.peachSoft,
                  colors.sageAlt,
                  colors.sand,
                  colors.sageSoft,
                ];

                return (
                  <Pressable
                    key={option.value}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: isSelected }}
                    onPress={() => handleOptionPress(option.value)}
                    className="flex-row items-center rounded-[18px] border px-4"
                    style={{
                      minHeight: isHousingQuestion ? 94 : 72,
                      paddingVertical: 12,
                      backgroundColor: isSelected
                        ? colors.sageSoft
                        : colors.surface,
                      borderColor: isSelected
                        ? colors.primaryDark
                        : colors.border,
                      borderWidth: isSelected ? 1.5 : 1,
                    }}
                  >
                    <View
                      className="items-center justify-center rounded-[14px]"
                      style={{
                        width: 46,
                        height: 46,
                        backgroundColor: isSelected
                          ? colors.sage
                          : iconBackgrounds[index % iconBackgrounds.length],
                      }}
                    >
                      <OptionIllustration
                        type={getIllustrationType(
                          currentQuestion.id,
                          option.value,
                        )}
                        size={29}
                      />
                    </View>

                    <View className="ml-3 flex-1 justify-center py-1">
                      <Text
                        className="font-bodySemibold text-[14px] leading-[20px]"
                        style={{ color: colors.ink }}
                      >
                        {option.label}
                      </Text>

                      {isHousingQuestion && (
                        <Text
                          className="mt-1 font-body text-[12px] leading-[17px]"
                          style={{ color: colors.body }}
                        >
                          {option.value === "apartment"
                            ? "Компактний простір у багатоквартирному будинку"
                            : "Більше простору та можливостей"}
                        </Text>
                      )}
                    </View>

                    <View
                      className="ml-3 h-[22px] w-[22px] items-center justify-center rounded-full border"
                      style={{
                        backgroundColor: isSelected
                          ? colors.primaryDark
                          : "transparent",
                        borderColor: isSelected
                          ? colors.primaryDark
                          : colors.border,
                      }}
                    >
                      {isSelected && (
                        <Check size={13} color={colors.white} strokeWidth={3} />
                      )}
                    </View>
                  </Pressable>
                );
              })}
            </View>

            {customBudgetSelected && customInput?.type === "number" && (
              <View
                className="mt-4 rounded-[22px] border p-4"
                style={{
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                }}
              >
                <Text
                  className="mb-3 font-bodySemibold text-[14px]"
                  style={{ color: colors.ink }}
                >
                  Твій бюджет на місяць ({customInput.unit})
                </Text>

                <TextInput
                  accessibilityLabel={`Твій бюджет на місяць у ${customInput.unit}`}
                  keyboardType="number-pad"
                  value={customBudgetText}
                  onChangeText={handleCustomBudgetChange}
                  placeholder={`Введи суму від ${customInput.min}`}
                  placeholderTextColor="#9A9488"
                  returnKeyType="done"
                  className="rounded-2xl px-4 font-body text-[16px]"
                  style={{
                    minHeight: 54,
                    backgroundColor: colors.cream,
                    borderWidth: 1,
                    borderColor: colors.border,
                    color: colors.ink,
                  }}
                />

                {!hasAnsweredCurrentQuestion && (
                  <Text
                    accessibilityRole="alert"
                    className="mt-2 font-body text-[12px]"
                    style={{ color: "#C86D62" }}
                  >
                    Введи ціле невід’ємне число, щоб продовжити.
                  </Text>
                )}
              </View>
            )}

            {currentQuestion.allowUnknown && (
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ selected: isUnknownSelected }}
                onPress={handleSkip}
                className="mt-3 self-center py-2"
              >
                <Text
                  className="font-bodyMedium text-[13px] underline"
                  style={{
                    color: isUnknownSelected
                      ? colors.primaryDark
                      : colors.primary,
                  }}
                >
                  Не знаю — пропустити питання
                </Text>
              </Pressable>
            )}

            <View className="mt-auto flex-row gap-3 pt-7">
              <Pressable
                accessibilityRole="button"
                accessibilityState={{
                  disabled: currentQuestionIndex === 0,
                }}
                onPress={previousQuestion}
                disabled={currentQuestionIndex === 0}
                className="h-[56px] flex-1 flex-row items-center justify-center gap-2 rounded-full border"
                style={{
                  borderColor: colors.primary,
                  borderWidth: 1.5,
                  backgroundColor: "transparent",
                  opacity: currentQuestionIndex === 0 ? 0.4 : 1,
                }}
              >
                <ArrowLeft size={18} color={colors.primaryDark} />

                <Text
                  className="font-bodySemibold text-[14px]"
                  style={{ color: colors.primaryDark }}
                >
                  Назад
                </Text>
              </Pressable>

              <Pressable
                accessibilityRole="button"
                accessibilityState={{ disabled: !canContinue }}
                onPress={handleContinue}
                disabled={!canContinue}
                className="h-[56px] flex-[1.4] flex-row items-center justify-center gap-2 rounded-full"
                style={{
                  backgroundColor: canContinue
                    ? colors.primaryDark
                    : colors.sage,
                  opacity: canContinue ? 1 : 0.7,
                }}
              >
                <Text
                  className="font-bodySemibold text-[15px]"
                  style={{ color: colors.white }}
                >
                  {isLastQuestion ? "Завершити" : "Далі"}
                </Text>

                <ArrowRight size={19} color={colors.white} />
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default Quiz;
