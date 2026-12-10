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
  unknown: "Ще невідомо",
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
  if (variant === "compact") {
    return (
      <Pressable
        accessibilityRole={onPress ? "button" : undefined}
        onPress={onPress}
        disabled={!onPress}
        className="flex-row items-center gap-3 py-3"
        style={{
          borderBottomWidth: isLast ? 0 : 1,
          borderColor: colors.border,
        }}
      >
        <Image
          source={imageSource}
          resizeMode="cover"
          className="h-[68px] w-[68px] rounded-[16px]"
        />

        <View className="flex-1">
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
          <View className="min-w-[54px] items-end">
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
      className="overflow-hidden rounded-[28px] border"
      style={{ backgroundColor: colors.surface, borderColor: colors.border }}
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
        <View className="mb-4 flex-row items-start justify-between gap-3">
          <View className="flex-1">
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
        </View>

        {explanations.length > 0 && (
          <View
            className="border-t pt-4"
            style={{ borderColor: colors.border }}
          >
            <Text
              className="mb-1 font-bodySemibold text-[14px]"
              style={{ color: colors.ink }}
            >
              Чому цей збіг
            </Text>
            <Text
              className="mb-2 font-body text-[12px]"
              style={{ color: colors.body }}
            >
              Що у твоїх відповідях підійшло цій тварині
            </Text>

            {explanations.map((explanation, index) => {
              const Icon =
                explanationIcons[
                  explanation.id as keyof typeof explanationIcons
                ] ?? Heart;

              return (
                <View
                  key={explanation.id}
                  className="flex-row items-start gap-3 py-3"
                  style={{
                    borderBottomWidth: index < explanations.length - 1 ? 1 : 0,
                    borderColor: colors.border,
                  }}
                >
                  <Icon
                    size={19}
                    color={colors.primary}
                    strokeWidth={1.8}
                  />
                  <View className="flex-1">
                    <View className="flex-row items-baseline justify-between gap-2">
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
                      className="mt-1 font-body text-[12px] leading-[17px]"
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

function MatchScore({ value }: { value: number }) {
  const size = 82;
  const center = size / 2;
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const score = Math.max(0, Math.min(100, value));

  return (
    <View
      className="h-[82px] w-[82px] items-center justify-center rounded-full border"
      style={{ backgroundColor: colors.surface, borderColor: colors.border }}
    >
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={colors.sageSoft}
          strokeWidth={5}
        />
        <Circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={colors.primaryDark}
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={circumference * (1 - score / 100)}
          transform={`rotate(-90 ${center} ${center})`}
        />
      </Svg>
      <Text
        className="absolute font-display text-[20px] leading-6"
        style={{ color: colors.primaryDark }}
      >
        {Math.round(score)}%
      </Text>
    </View>
  );
}

