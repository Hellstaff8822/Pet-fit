import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  Text,
  View,
  useWindowDimensions,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import {
  ArrowLeft,
  CalendarDays,
  Cat,
  ChevronRight,
  ClipboardList,
  Heart,
  Layers,
  Lightbulb,
  Mars,
  Moon,
  PawPrint,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react-native";
import Svg, { Path } from "react-native-svg";
import type { ReactNode } from "react";

import { theme } from "../../constants/theme";
import { myPetPassport } from "../../data/my-pet";
import { petImages } from "../../data/pet-images";

const traitIcons = [Heart, Sparkles, PawPrint, Moon] as const;
const healthIcons = {
  vaccination: ShieldCheck,
  checkup: Stethoscope,
  records: ClipboardList,
} as const;

const careVisuals = {
  feeding: {
    image: require("../../../assets/images/pets/care-feeding.jpg"),
    description: "Збалансований раціон за віком",
  },
  activity: {
    image: require("../../../assets/images/pets/care-activity.jpg"),
    description: "Ігри та щоденна рухливість",
  },
  hygiene: {
    image: require("../../../assets/images/pets/care-hygiene.jpg"),
    description: "Чистота, шерсть і комфорт",
  },
} as const;

export default function MyPetPassportScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const compact = width < 360;
  const horizontalPadding = compact ? 18 : theme.layout.screenPadding;
  const heroHeight = Math.min(Math.max(height * 0.63, 420), 560);

  return (
    <View className="flex-1" style={{ backgroundColor: theme.colors.cream }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + 8,
          paddingBottom: insets.bottom + 32,
        }}
      >
        <View style={{ paddingHorizontal: horizontalPadding }}>
          <ImageBackground
            source={petImages.barsyk}
            resizeMode="cover"
            imageStyle={{ borderTopLeftRadius: 32, borderTopRightRadius: 32 }}
            style={{ height: heroHeight }}
            className="overflow-hidden rounded-t-[32px]"
            accessibilityLabel="Рудий кіт Барсик біля вікна"
          >
            <View className="flex-row items-center justify-between px-4 pt-4">
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Назад на головний екран"
                onPress={() => router.back()}
                className="h-11 w-11 items-center justify-center rounded-full"
                style={{ backgroundColor: "rgba(255,253,249,0.94)" }}
              >
                <ArrowLeft size={20} color={theme.colors.primaryDark} />
              </Pressable>

              <View
                className="flex-row items-center gap-2 rounded-full px-3.5 py-2.5"
                style={{ backgroundColor: "rgba(255,253,249,0.9)" }}
              >
                <PawPrint size={16} color={theme.colors.primaryDark} />
                <Text
                  className="font-bodySemibold text-[11px]"
                  style={{ color: theme.colors.ink }}
                >
                  PetFit
                </Text>
              </View>

              <View
                accessible={false}
                className="h-11 w-11 items-center justify-center rounded-full"
                style={{ backgroundColor: "rgba(255,253,249,0.34)" }}
              >
                <Heart size={22} color={theme.colors.white} strokeWidth={1.8} />
              </View>
            </View>

            <View
              pointerEvents="none"
              className="absolute right-5 top-[27%] rotate-6 rounded-full p-2"
              style={{ backgroundColor: "rgba(255,253,249,0.82)" }}
            >
              <Sparkles size={17} color={theme.colors.primaryDark} />
            </View>

            <Svg
              pointerEvents="none"
              width="100%"
              height={210}
              viewBox="0 0 400 210"
              preserveAspectRatio="none"
              style={{ position: "absolute", bottom: 0 }}
            >
              <Path
                d="M0 72 C53 18 119 13 180 48 C251 89 316 51 400 24 L400 210 L0 210 Z"
                fill={theme.colors.cream}
              />
            </Svg>

            <DecorativePaw
              size={28}
              color={theme.colors.heart}
              style={{ position: "absolute", right: 34, bottom: 58, transform: [{ rotate: "13deg" }] }}
            />

            <View className="absolute bottom-7 left-5" style={{ width: "78%" }}>
              <View className="mb-0.5 flex-row items-center gap-2">
                <PawPrint size={16} color={theme.colors.primaryDark} />
                <Text
                  className="font-bodySemibold text-[11px] uppercase tracking-[1.3px]"
                  style={{ color: theme.colors.primaryDark }}
                >
                  Pet Passport
                </Text>
              </View>
              <View className="flex-row items-center gap-2">
                <Text
                  accessibilityRole="header"
                  className="font-display text-[54px] leading-[60px]"
                  style={{ color: theme.colors.ink }}
                >
                  {myPetPassport.name}
                </Text>
                <Heart
                  size={34}
                  color="#E7A35F"
                  strokeWidth={1.7}
                  style={{ marginTop: 6 }}
                />
              </View>
              <Text
                className="mt-0.5 w-[73%] font-body text-[13px] leading-[18px]"
                style={{ color: theme.colors.body }}
              >
                Маленький дослідник{"\n"}з великим серцем
              </Text>
            </View>
          </ImageBackground>

          <View className="relative mt-1.5 gap-2">
            <View className="flex-row gap-2">
              <IdentityPill icon={<Cat size={18} color={theme.colors.primaryDark} />} value={myPetPassport.species} tone="sage" />
              <IdentityPill icon={<Layers size={18} color={theme.colors.primaryDark} />} value={myPetPassport.breed} tone="peach" />
            </View>
            <View className="flex-row gap-2">
              <IdentityPill icon={<CalendarDays size={18} color={theme.colors.primaryDark} />} value={myPetPassport.age} tone="surface" />
              <IdentityPill icon={<Mars size={18} color={theme.colors.primaryDark} />} value={myPetPassport.sex} tone="surface" />
            </View>
            <DecorativePaw
              size={17}
              color={theme.colors.paw}
              style={{ position: "absolute", right: 34, bottom: -22, transform: [{ rotate: "-16deg" }] }}
            />
          </View>

          <SectionIntro
            icon={<Heart size={36} color={theme.colors.primaryDark} strokeWidth={1.5} />}
            title="Характер"
            subtitle="Який він у повсякденному житті"
            reservedRight={58}
          />
          <View className="relative mt-3 gap-2">
            {[0, 1].map((row) => (
              <View key={row} className="flex-row gap-2">
                {myPetPassport.traits.slice(row * 2, row * 2 + 2).map((trait, offset) => {
                  const index = row * 2 + offset;
                  const Icon = traitIcons[index];
                  return (
                    <View
                      key={trait}
                      className="min-h-[44px] flex-1 flex-row items-center gap-2 rounded-full px-3"
                      style={{
                        backgroundColor:
                          index === 0 || index === 3
                            ? theme.colors.peachSoft
                            : theme.colors.sageSoft,
                      }}
                    >
                      <Icon size={16} color={theme.colors.primaryDark} strokeWidth={2} />
                      <Text
                        className="font-bodyMedium text-[13px]"
                        style={{ color: theme.colors.ink }}
                      >
                        {trait}
                      </Text>
                    </View>
                  );
                })}
              </View>
            ))}
            <DecorativePaw
              size={20}
              color={theme.colors.heart}
              style={{ position: "absolute", left: 20, bottom: -23, transform: [{ rotate: "17deg" }] }}
            />
          </View>

          <SectionIntro
            icon={<PawPrint size={35} color={theme.colors.primaryDark} strokeWidth={1.5} />}
            title="Догляд"
            subtitle="Турбота, яка робить його щасливим"
            reservedRight={58}
          />
          <View className="relative mt-4 flex-row gap-2">
            {myPetPassport.careSections.map((section, index) => (
              <CareTile
                key={section.id}
                section={section}
                visual={careVisuals[section.id]}
                index={index}
                compact={compact}
              />
            ))}
            <DecorativePaw
              size={18}
              color="#E7A35F"
              style={{ position: "absolute", left: 58, bottom: -22, transform: [{ rotate: "-11deg" }] }}
            />
          </View>

          <View className="mb-3 mt-7 flex-row items-center">
            <SectionIntro
              icon={<Stethoscope size={35} color={theme.colors.primaryDark} strokeWidth={1.5} />}
              title="Здоров’я"
              subtitle="Важливі записи та спостереження"
              compact
            />
          </View>
          <View className="relative">
            <View
              className="overflow-hidden rounded-[22px] px-4"
              style={{
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.border,
                borderWidth: 1,
              }}
            >
              {myPetPassport.healthSections.map((section, index) => {
                const Icon = healthIcons[section.icon];
                return (
                  <Pressable
                    key={section.id}
                    accessibilityRole="button"
                    accessibilityLabel={`${section.title}, записи не внесені`}
                    className="flex-row items-center gap-3 py-3.5"
                    style={({ pressed }) => [
                      {
                        borderBottomWidth:
                          index < myPetPassport.healthSections.length - 1 ? 1 : 0,
                        borderColor: theme.colors.border,
                        opacity: pressed ? 0.72 : 1,
                      },
                    ]}
                  >
                    <View
                      className="h-9 w-9 items-center justify-center rounded-full"
                      style={{ backgroundColor: theme.colors.sageSoft }}
                    >
                      <Icon size={17} color={theme.colors.primaryDark} />
                    </View>
                    <View className="min-w-0 flex-1">
                      <Text
                        className="font-bodySemibold text-[13px]"
                        style={{ color: theme.colors.ink }}
                      >
                        {section.title}
                      </Text>
                      <Text
                        className="mt-0.5 font-body text-[11px]"
                        style={{ color: theme.colors.body }}
                      >
                        Записи не внесені
                      </Text>
                    </View>
                    <ChevronRight size={18} color={theme.colors.primaryDark} />
                  </Pressable>
                );
              })}
            </View>
            <DecorativePaw
              size={18}
              color={theme.colors.heart}
              style={{ position: "absolute", left: 34, bottom: -22, transform: [{ rotate: "12deg" }] }}
            />
          </View>

          <View className="relative mt-6">
            <View
              className="overflow-hidden rounded-[26px] p-5"
              style={{ backgroundColor: theme.colors.peachSoft }}
            >
              <View className="mb-2 flex-row items-center gap-2">
                <View
                  className="h-9 w-9 items-center justify-center rounded-full"
                  style={{ backgroundColor: "rgba(255,253,249,0.72)" }}
                >
                  <Lightbulb size={18} color={theme.colors.primaryDark} />
                </View>
                <Text
                  className="font-bodySemibold text-[10px] uppercase tracking-[1.5px]"
                  style={{ color: theme.colors.primaryDark }}
                >
                  Для затишку вдома
                </Text>
              </View>
              <Text
                accessibilityRole="header"
                className="font-display text-[28px] leading-[33px]"
                style={{ color: theme.colors.ink }}
              >
                Рекомендації
              </Text>
              <View className="mt-3 gap-3 pr-14">
                {myPetPassport.recommendations.map((recommendation) => (
                  <View
                    key={recommendation}
                    className="flex-row items-start gap-2.5"
                  >
                    <PawPrint
                      size={15}
                      color={theme.colors.primaryDark}
                      style={{ marginTop: 2 }}
                    />
                    <Text
                      className="flex-1 font-body text-[13px] leading-[19px]"
                      style={{ color: theme.colors.body }}
                    >
                      {recommendation}
                    </Text>
                  </View>
                ))}
              </View>
              <DecorativePaw
                size={26}
                color={theme.colors.paw}
                style={{ position: "absolute", right: 18, top: 17, transform: [{ rotate: "-15deg" }] }}
              />
            </View>
            <DecorativePaw
              size={17}
              color={theme.colors.heart}
              style={{ position: "absolute", right: 52, bottom: -22, transform: [{ rotate: "21deg" }] }}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function IdentityPill({
  icon,
  value,
  tone,
}: {
  icon: ReactNode;
  value: string;
  tone: "sage" | "peach" | "surface";
}) {
  const backgroundColor = {
    sage: theme.colors.sageSoft,
    peach: theme.colors.peachSoft,
    surface: theme.colors.surface,
  }[tone];

  return (
    <View
      className="h-[50px] flex-1 items-center justify-center rounded-full px-2.5 py-1"
      style={{ backgroundColor }}
    >
      <View className="w-full flex-row items-center justify-center gap-2 px-1">
        <View className="shrink-0">{icon}</View>
        <Text
          className="min-w-0 shrink font-bodyMedium text-[13px] leading-[17px]"
          style={{ color: theme.colors.ink }}
        >
          {value}
        </Text>
      </View>
    </View>
  );
}

function SectionIntro({
  icon,
  title,
  subtitle,
  compact = false,
  reservedRight = 0,
}: {
  icon: ReactNode;
  title: string;
  subtitle: string;
  compact?: boolean;
  reservedRight?: number;
}) {
  return (
    <View
      className={`flex-row items-center ${compact ? "flex-1" : "mt-7"}`}
      style={{ paddingRight: reservedRight }}
    >
      <View className="mr-4 w-12 items-center justify-center">
        {icon}
      </View>
      <View className="min-w-0 flex-1">
        <Text
          accessibilityRole="header"
          className="font-display text-[30px] leading-[35px]"
          style={{ color: theme.colors.ink }}
        >
          {title}
        </Text>
        <Text
          className="mt-0.5 font-body text-[12px] leading-[16px]"
          style={{ color: theme.colors.body }}
        >
          {subtitle}
        </Text>
      </View>
    </View>
  );
}

function CareTile({
  section,
  visual,
  index,
  compact,
}: {
  section: (typeof myPetPassport.careSections)[number];
  visual: (typeof careVisuals)[keyof typeof careVisuals];
  index: number;
  compact: boolean;
}) {
  const cardHeight = compact ? 132 : 140;

  return (
    <View
      className="min-w-0 flex-1 overflow-hidden rounded-[20px] p-2"
      style={{
        height: cardHeight,
        backgroundColor:
          index === 0
            ? theme.colors.sageSoft
            : index === 1
              ? theme.colors.peachSoft
              : theme.colors.surface,
        borderColor: theme.colors.border,
        borderWidth: index === 2 ? 1 : 0,
      }}
    >
      <Image
        source={visual.image}
        resizeMode="cover"
        style={{ height: compact ? 54 : 62, width: "100%", borderRadius: 14 }}
        accessibilityLabel={section.title}
      />
      <Text
        className="mt-1.5 font-bodySemibold"
        style={{
          color: theme.colors.ink,
          fontSize: compact ? 11 : 12,
          lineHeight: compact ? 14 : 16,
        }}
        numberOfLines={2}
      >
        {section.title}
      </Text>
      <Text
        className="mt-0.5 font-body"
        style={{
          color: theme.colors.body,
          fontSize: compact ? 9 : 10,
          lineHeight: compact ? 11 : 13,
        }}
        numberOfLines={compact ? 3 : 2}
      >
        {visual.description}
      </Text>
    </View>
  );
}

function DecorativePaw({
  size,
  color,
  style,
}: {
  size: number;
  color: string;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <PawPrint
      accessible={false}
      pointerEvents="none"
      size={size}
      color={color}
      fill={color}
      strokeWidth={1.5}
      style={[{ opacity: 0.58 }, style]}
    />
  );
}


