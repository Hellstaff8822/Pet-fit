
import {
  Image,
  Pressable,
  Text,
  View,
  type ImageSourcePropType,
} from "react-native";
import {
  AlarmClock,
  Footprints,
  Heart,
  PiggyBank,
} from "lucide-react-native";

import { theme } from "@/constants/theme";

const colors = theme.colors;

type Explanation = {
  id: string;
  label: string;
  message: string;
  status: "full" | "partial" | "insufficient" | "unknown";
};

type PetCardProps = {
  title: string;
  subtitle: string;
  imageSource: ImageSourcePropType;
  compatibility?: number;
  statusLabel?: string;
  explanations?: Explanation[];
  isLast?: boolean;
  onPress?: () => void;
  variant?: "featured" | "compact";
};

const explanationIcons = {
  careTime: AlarmClock,
  budget: PiggyBank,
  interaction: Heart,
  activity: Footprints,
};

const explanationStatuses = {
  full: "Підходить",
  partial: "Частково",
  insufficient: "Потребує уваги",
  unknown: "Не визначено",
};

export function PetCard({
  title,
  subtitle,
  imageSource,
  compatibility,
  statusLabel,
  explanations = [],
  isLast = false,
  onPress,
  variant = "featured",
}: PetCardProps) {
  const isFeatured = variant === "featured";

  if (!isFeatured) {
    return (
      <Pressable
        accessibilityRole={onPress ? "button" : undefined}
        onPress={onPress}
        disabled={!onPress}
        className="flex-row items-center px-3 py-3"
        style={{
          borderBottomWidth: isLast ? 0 : 1,
          borderColor: colors.border,
        }}
      >
        <View
          className="overflow-hidden rounded-2xl"
          style={{
            width: 68,
            height: 68,
          }}
        >
          <Image
            source={imageSource}
            resizeMode="cover"
            className="h-full w-full"
          />
        </View>

        <View className="ml-3 flex-1 justify-center">
          <Text
            className="font-bodySemibold text-[16px] leading-5"
            style={{ color: colors.ink }}
          >
            {title}
          </Text>
          <Text
            className="mt-1 font-body text-xs"
            style={{ color: colors.body }}
          >
            {subtitle}
          </Text>
        </View>

        {compatibility !== undefined && (
          <View className="ml-3 w-[58px] items-end">
            <Text
              className="font-display text-[20px] leading-6"
              style={{ color: colors.primaryDark }}
            >
              {compatibility}%
            </Text>
            <Text
              className="font-body text-[10px]"
              style={{ color: colors.body }}
            >
              збіг
            </Text>
          </View>
        )}
      </Pressable>
    );
  }

  return (
    <Pressable
      accessibilityRole={onPress ? "button" : undefined}
      onPress={onPress}
      disabled={!onPress}
      className="overflow-hidden rounded-[28px] border p-4"
      style={{ backgroundColor: colors.surface, borderColor: colors.border }}
    >
      <View className="mb-4 flex-row items-center">
        <View
          className="mr-2 h-[2px] w-5 rounded-full"
          style={{ backgroundColor: colors.primary }}
        />
        <Text
          className="font-bodySemibold text-[11px] tracking-[1.5px]"
          style={{ color: colors.primaryDark }}
        >
          ТВОЄ МОЖЛИВЕ ЗНАЙОМСТВО
        </Text>
      </View>

      <View className="mb-4">
        <View
          className="overflow-hidden rounded-[22px]"
          style={{
            height: 248,
            borderColor: colors.surface,
            backgroundColor: colors.sage,
          }}
        >
          <Image
            source={imageSource}
            resizeMode="cover"
            className="h-full w-full rounded-[22px]"
          />
        </View>

        {statusLabel && (
          <View
            className="absolute bottom-3 left-3 flex-row items-center rounded-full px-3 py-2"
            style={{ backgroundColor: colors.surface, borderColor: colors.border }}
          >
            <View
              className="mr-2 h-2 w-2 rounded-full"
              style={{ backgroundColor: colors.primary }}
            />
            <Text
              className="font-bodySemibold text-xs"
              style={{ color: colors.primaryDark }}
            >
              {statusLabel}
            </Text>
          </View>
        )}
      </View>

      <View className="mb-5 flex-row items-center justify-between">
        <View className="mr-2 flex-1">
          <Text
            className="font-display text-[34px] leading-[42px]"
            style={{ color: colors.ink }}
          >
            {title}
          </Text>
          <Text
            className="mt-1 font-body text-sm leading-5"
            style={{ color: colors.body }}
          >
            {subtitle}
          </Text>
        </View>

        {compatibility !== undefined && (
          <View className="items-end border-l pl-3" style={{ borderColor: colors.border }}>
            <Text
              className="font-display text-[30px] leading-[34px]"
              style={{ color: colors.primaryDark }}
            >
              {compatibility}%
            </Text>
            <Text
              className="mt-1 font-bodyMedium text-[11px]"
              style={{ color: colors.primaryDark }}
            >
              сумісність
            </Text>
          </View>
        )}
      </View>

      {/* Compatibility explanations */}
      {explanations.length > 0 && (
        <View>
          <View className="mb-4 flex-row items-center justify-between">
            <Text
              className="flex-1 font-display text-[24px] leading-8"
              style={{ color: colors.ink }}
            >
              Чому цей збіг?
            </Text>
          </View>

          <View>
            {explanations.map((explanation, index) => {
              const Icon =
                explanationIcons[
                  explanation.id as keyof typeof explanationIcons
                ] ?? Heart;

              return (
                <View
                  key={explanation.id}
                  className="flex-row items-start py-3"
                  style={{
                    borderBottomWidth: index < explanations.length - 1 ? 1 : 0,
                    borderColor: colors.border,
                  }}
                >
                  <Icon
                    size={20}
                    color={colors.primaryDark}
                    strokeWidth={1.8}
                  />
                  <View className="ml-3 flex-1">
                    <View className="mb-1 flex-row items-baseline justify-between gap-2">
                      <Text
                        className="flex-1 font-bodySemibold text-[13px]"
                        style={{ color: colors.ink }}
                      >
                        {explanation.label}
                      </Text>
                      <Text
                        className="font-bodySemibold text-[10px]"
                        style={{
                          color:
                            explanation.status === "full"
                              ? colors.primaryDark
                              : colors.body,
                        }}
                      >
                        {explanationStatuses[explanation.status]}
                      </Text>
                    </View>
                    <Text
                      className="font-body text-[12px] leading-[17px]"
                      style={{ color: colors.body }}
                    >
                      {explanation.message}
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      )}
    </Pressable>
  );
}









