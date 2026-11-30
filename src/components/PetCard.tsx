import {
  Image,
  Pressable,
  Text,
  View,
  type ImageSourcePropType,
} from "react-native";

import { petImages } from "../data/pet-images";

type PetCardProps = {
  title: string;
  subtitle: string;
  imageSource: ImageSourcePropType;
  compatibility?: number;
  onPress?: () => void;
};

export function PetCard({
  title,
  subtitle,
  imageSource,
  compatibility,
  onPress,
}: PetCardProps) {
  return (
    <Pressable
      accessibilityRole={onPress ? "button" : undefined}
      onPress={onPress}
      disabled={!onPress}
      className="overflow-hidden rounded-[28px] border border-border bg-surface"
    >
      <View className="relative h-52 w-full bg-surfaceSecondary">
        <Image
          source={imageSource}
          resizeMode="cover"
          className="h-full w-full"
        />

        {compatibility !== undefined && (
          <View className="absolute right-3 top-3 rounded-full bg-primary px-3 py-2">
            <Text className="font-bodySemibold text-sm text-white">
              {compatibility}% збігу
            </Text>
          </View>
        )}
      </View>

      <View className="p-5">
        <Text className="font-display text-2xl text-text">{title}</Text>

        <Text className="mt-1 font-body text-sm leading-5 text-textSecondary">
          {subtitle}
        </Text>
      </View>
    </Pressable>
  );
}
