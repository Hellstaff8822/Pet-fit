import {
  Image,
  Pressable,
  Text,
  View,
  type ImageSourcePropType,
} from "react-native";

type PetCardProps = {
  title: string;
  subtitle: string;
  imageSource: ImageSourcePropType;
  compatibility?: number;
  statusLabel?: string;
  onPress?: () => void;
  variant?: "featured" | "compact";
};

export function PetCard({
  title,
  subtitle,
  imageSource,
  compatibility,
  statusLabel,
  onPress,
  variant = "featured",
}: PetCardProps) {
  const isFeatured = variant === "featured";

  return (
    <Pressable
      accessibilityRole={onPress ? "button" : undefined}
      onPress={onPress}
      disabled={!onPress}
      className="overflow-hidden rounded-[28px] border border-border bg-surface"
    >
      <View
        className={`relative w-full bg-surfaceSecondary ${
          isFeatured ? "h-[230px]" : "h-40"
        }`}
      >
        <Image
          source={imageSource}
          resizeMode="cover"
          className="h-full w-full"
        />

        {compatibility !== undefined && (
          <View className="absolute right-4 top-4 rounded-full bg-primary px-4 py-2">
            <Text className="font-bodySemibold text-sm text-white">
              {compatibility}% збігу
            </Text>
          </View>
        )}
      </View>

      <View className={isFeatured ? "p-6" : "p-4"}>
        <Text
          className={`font-display text-text ${
            isFeatured ? "text-3xl" : "text-xl"
          }`}
        >
          {title}
        </Text>

        {statusLabel && (
          <View className="mt-3 self-start rounded-full bg-primarySoft px-3 py-1.5">
            <Text className="font-bodySemibold text-xs text-primaryDark">
              {statusLabel}
            </Text>
          </View>
        )}

        <Text
          className={`font-body leading-5 text-textSecondary ${
            statusLabel ? "mt-3" : "mt-2"
          }`}
        >
          {subtitle}
        </Text>
      </View>
    </Pressable>
  );
}
