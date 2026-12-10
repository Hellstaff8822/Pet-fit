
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
  HeartHandshake,
  PawPrint,
  PiggyBank,
  Sparkles,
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
  onPress?: () => void;
  variant?: "featured" | "compact";
};

const explanationIcons = {
  careTime: AlarmClock,
  budget: PiggyBank,
  interaction: Heart,
  activity: Footprints,
};

const explanationIconBackgrounds = {
  careTime: colors.peachSoft,
  budget: colors.sageAlt,
  interaction: colors.sand,
  activity: colors.sage,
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
        className="mb-3 min-h-[98px] flex-row items-center rounded-[22px] border p-2.5"
        style={{ backgroundColor: colors.surface, borderColor: colors.border }}
      >
        <View
          className="overflow-hidden rounded-2xl"
          style={{
            width: 74,
            height: 74,
            borderWidth: 1,
            borderColor: colors.sage,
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
            className="font-display text-[20px] leading-6"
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
          <View
            className="ml-2 h-[62px] w-[62px] items-center justify-center rounded-[18px]"
            style={{ backgroundColor: colors.sageSoft }}
          >
            <Text
              className="font-display text-[20px] leading-6"
              style={{ color: colors.primaryDark }}
            >
              {compatibility}%
            </Text>
            <Text
              className="font-body text-[10px]"
              style={{ color: colors.primaryDark }}
            >
              збігу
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
      className="overflow-hidden rounded-[28px] border p-3"
      style={{ backgroundColor: colors.surface, borderColor: colors.border }}
    >
      <View className="mb-4 flex-row items-center">
        <Sparkles
          size={15}
          color={colors.primary}
          style={{ marginRight: 7 }}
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
          className="overflow-hidden rounded-[25px] border-[5px] p-1"
          style={{
            height: 238,
            borderColor: colors.surface,
            backgroundColor: colors.sage,
          }}
        >
          <Image
            source={imageSource}
            resizeMode="cover"
            className="h-full w-full rounded-[19px]"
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
          <View
            className="items-center justify-center rounded-[20px] px-4 py-3"
            style={{ backgroundColor: colors.sageSoft }}
          >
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
              Чому ви підходите одне одному?
            </Text>
            <Sparkles size={19} color={colors.paw} />
          </View>

          <View className="flex-row flex-wrap justify-between">
            {explanations.map((explanation, index) => {
              const Icon =
                explanationIcons[
                  explanation.id as keyof typeof explanationIcons
                ] ?? HeartHandshake;

              const tileColors = [
                colors.sageSoft,
                colors.peachSoft,
                colors.sageAlt,
                colors.sand,
              ];

              return (
                <View
                  key={explanation.id}
                  className="mb-3 rounded-[18px] p-3"
                  style={{
                    width: explanations.length > 1 ? "48.2%" : "100%",
                    minHeight: 142,
                    backgroundColor: tileColors[index % tileColors.length],
                  }}
                >
                  <View
                    className="relative mb-3 h-11 w-11 items-center justify-center rounded-[16px]"
                    style={{
                      backgroundColor:
                        explanationIconBackgrounds[
                          explanation.id as keyof typeof explanationIconBackgrounds
                        ] ?? colors.surface,
                    }}
                  >
                    <Icon
                      size={22}
                      color={colors.primaryDark}
                      strokeWidth={1.9}
                    />
                    {explanation.id === "interaction" && (
                      <PawPrint
                        size={13}
                        color={colors.primaryDark}
                        fill={colors.paw}
                        style={{ position: "absolute", right: -3, bottom: -3 }}
                      />
                    )}
                  </View>

                  <Text
                    className="mb-1 font-bodySemibold text-[13px]"
                    style={{ color: colors.ink }}
                  >
                    {explanation.label}
                  </Text>

                  <Text
                    className="mb-2 font-body text-[11px] leading-[16px]"
                    style={{ color: colors.body }}
                  >
                    {explanation.message}
                  </Text>

                  <Text
                    className="mt-auto font-bodySemibold text-[10px]"
                    style={{ color: colors.primaryDark }}
                  >
                    {explanationStatuses[explanation.status]}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>
      )}
    </Pressable>
  );
}





