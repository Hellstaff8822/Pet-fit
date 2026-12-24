import { Image, Pressable, Text, View } from "react-native";
import { ArrowUpRight, PawPrint } from "lucide-react-native";

import { theme } from "../../constants/theme";
import { petImages } from "../../data/pet-images";

type MyPetCardProps = {
  onPress: () => void;
};

export function MyPetCard({ onPress }: MyPetCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Відкрити паспорт мого улюбленця"
      onPress={onPress}
      className="mt-3 flex-row items-center overflow-hidden rounded-[24px] border p-3"
      style={{
        minHeight: 112,
        backgroundColor: theme.colors.surface,
        borderColor: theme.colors.border,
      }}
    >
      <Image
        source={petImages.cat}
        resizeMode="cover"
        className="h-[84px] w-[84px] rounded-[18px]"
        accessibilityLabel="Кіт на фото паспорта улюбленця"
      />

      <View className="min-w-0 flex-1 px-3">
        <View className="mb-1 flex-row items-center gap-1.5">
          <PawPrint size={13} color={theme.colors.primary} strokeWidth={2} />
          <Text
            className="font-bodySemibold text-[10px] uppercase tracking-[1.2px]"
            style={{ color: theme.colors.primary }}
          >
            Pet Passport
          </Text>
        </View>
        <Text
          className="font-display text-[23px] leading-[27px]"
          style={{ color: theme.colors.ink }}
        >
          Мій улюбленець
        </Text>
        <Text
          className="mt-1 font-body text-[12px] leading-[17px]"
          style={{ color: theme.colors.body }}
        >
          Твій особистий паспорт у PetFit
        </Text>
      </View>

      <View
        className="h-9 w-9 items-center justify-center rounded-full"
        style={{ backgroundColor: theme.colors.sageSoft }}
      >
        <ArrowUpRight
          size={18}
          color={theme.colors.primaryDark}
          strokeWidth={2}
        />
      </View>
    </Pressable>
  );
}
