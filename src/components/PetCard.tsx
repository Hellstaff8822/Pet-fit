import {
  Image,
  Pressable,
  Text,
  View,
  type ImageSourcePropType,
} from "react-native";
import { AlarmClock, Footprints, Heart, PiggyBank } from "lucide-react-native";
import Svg, { Circle } from "react-native-svg";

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

const explanationStatuses = {
  full: "Підходить",
  partial: "Частково",
  insufficient: "Потребує уваги",
  unknown: "Ще невідомо",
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
  if (variant === "compact") {
    return (
      <Pressable
        accessibilityRole={onPress ? "button" : undefined}
        onPress={onPress}
        disabled={!onPress}
        className="mb-3 flex-row items-center gap-3 rounded-[22px] border p-3"
        style={{
          backgroundColor: colors.surface,
          borderColor: colors.border,
        }}
      >
        <Image
          source={imageSource}
          resizeMode="cover"
          className="h-[72px] w-[72px] rounded-[16px]"
        />

        <View className="min-w-0 flex-1">
          <Text
            className="font-bodySemibold text-[16px] leading-5"
            style={{ color: colors.ink }}
          >
            {title}
          </Text>

          <Text
            className="mt-1 font-body text-[12px]"
            style={{ color: colors.body }}
          >
            {subtitle}
          </Text>
        </View>

        {compatibility !== undefined && (
          <View
            className="items-center justify-center rounded-xl px-3 py-2"
            style={{ backgroundColor: colors.sageSoft }}
          >
            <Text
              className="font-display text-[19px] leading-6"
              style={{ color: colors.primaryDark }}
            >
              {Math.round(compatibility)}%
            </Text>
            <Text
              className="font-bodyMedium text-[9px]"
              style={{ color: colors.primaryDark }}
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
      className="overflow-hidden rounded-[28px] border"
      style={{
        backgroundColor: colors.surface,
        borderColor: colors.border,
      }}
    >
      <View className="relative">
        <Image
          source={imageSource}
          resizeMode="cover"
          className="h-[260px] w-full"
        />

        {statusLabel && (
          <View
            className="absolute bottom-3 left-3 rounded-full px-3 py-2"
            style={{ backgroundColor: colors.surface }}
          >
            <Text
              className="font-bodySemibold text-[12px]"
              style={{ color: colors.primaryDark }}
            >
              {statusLabel}
            </Text>
          </View>
        )}

        {compatibility !== undefined && (
          <View className="absolute bottom-3 right-3">
            <MatchScore value={compatibility} />
          </View>
        )}
      </View>

      <View className="p-4">
        <View className="mb-4">
          <Text
            className="font-display text-[30px] leading-[36px]"
            style={{ color: colors.ink }}
          >
            {title}
          </Text>

          <Text
            className="mt-1 font-body text-[14px] leading-5"
            style={{ color: colors.body }}
          >
            {subtitle}
          </Text>
        </View>

        {explanations.length > 0 && (
          <View
            className="border-t pt-3"
            style={{ borderColor: colors.border }}
          >
            <Text
              className="mb-3 font-bodySemibold text-[15px]"
              style={{ color: colors.ink }}
            >
              Чому цей збіг
            </Text>

            {explanations.map((explanation, index) => {
              const Icon =
                explanationIcons[
                  explanation.id as keyof typeof explanationIcons
                ] ?? Heart;

              const isFull = explanation.status === "full";

              return (
                <View
                  key={explanation.id}
                  className="flex-row items-start gap-3 py-2.5"
                  style={{
                    borderBottomWidth: index < explanations.length - 1 ? 1 : 0,
                    borderColor: colors.border,
                  }}
                >
                  <View
                    className="mt-0.5 h-8 w-8 items-center justify-center rounded-xl"
                    style={{ backgroundColor: colors.sageSoft }}
                  >
                    <Icon
                      size={17}
                      color={colors.primaryDark}
                      strokeWidth={1.8}
                    />
                  </View>

                  <View className="min-w-0 flex-1">
                    <View className="mb-1 flex-row flex-wrap items-center justify-between gap-2">
                      <Text
                        className="flex-1 font-bodySemibold text-[13px]"
                        style={{ color: colors.ink }}
                      >
                        {explanation.label}
                      </Text>

                      <View
                        className="rounded-full px-2 py-1"
                        style={{
                          backgroundColor: isFull
                            ? colors.sageSoft
                            : colors.peachSoft,
                        }}
                      >
                        <Text
                          className="font-bodySemibold text-[10px]"
                          style={{
                            color: isFull ? colors.primaryDark : colors.body,
                          }}
                        >
                          {explanationStatuses[explanation.status]}
                        </Text>
                      </View>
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
        )}
      </View>
    </Pressable>
  );
}

function MatchScore({ value, size = 82 }: { value: number; size?: number }) {
  const center = size / 2;
  const radius = size * 0.39;
  const strokeWidth = size < 64 ? 3.5 : 5;
  const scoreFontSize = size < 64 ? 14 : 20;
  const circumference = 2 * Math.PI * radius;
  const score = Math.max(0, Math.min(100, value));

  return (
    <View
      style={{
        width: size,
        height: size,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: size / 2,
        borderWidth: 1,
        backgroundColor: colors.sageSoft,
        borderColor: colors.sage,
      }}
    >
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={colors.sage}
          strokeWidth={strokeWidth}
        />

        <Circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={colors.primaryDark}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={circumference * (1 - score / 100)}
          transform={`rotate(-90 ${center} ${center})`}
        />
      </Svg>

      <Text
        className="absolute font-display"
        style={{
          color: colors.primaryDark,
          fontSize: scoreFontSize,
          lineHeight: scoreFontSize + 4,
        }}
      >
        {Math.round(score)}%
      </Text>
    </View>
  );
}
