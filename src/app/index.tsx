import { useRouter } from "expo-router";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ArrowRight, PawPrint } from "lucide-react-native";

import { theme } from "../constants/theme";
import { BenefitsRow } from "../components/home/BenefitsRow";
import { HomeHero } from "../components/home/HomeHero";
import { OrganicBlob } from "../components/home/HomeDecorations";

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1" style={{ backgroundColor: theme.colors.cream }}>
      <View pointerEvents="none" className="absolute inset-0 overflow-hidden">
        <OrganicBlob
          size={theme.layout.bottomBlobLeftSize}
          color={theme.colors.bottomSage}
          style={{
            position: "absolute",
            left: theme.layout.bottomBlobLeftOffset,
            bottom: theme.layout.bottomBlobLeftBottom,
            transform: [{ rotate: "-16deg" }],
          }}
        />
        <OrganicBlob
          size={theme.layout.bottomBlobRightSize}
          color={theme.colors.sand}
          style={{
            position: "absolute",
            right: theme.layout.bottomBlobRightOffset,
            bottom: theme.layout.bottomBlobRightBottom,
            transform: [{ rotate: "18deg" }],
          }}
        />
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + theme.layout.safeAreaTopGap,
          paddingBottom: insets.bottom + theme.layout.screenBottomPadding,
        }}
      >
        <View style={{ paddingHorizontal: theme.layout.screenPadding }}>
          <View
            className="flex-row items-center"
            style={{ height: theme.layout.logoHeight }}
          >
            <Text
              style={{
                color: theme.colors.primaryDark,
                fontFamily: "Lora_600SemiBold",
                fontSize: theme.type.logo,
                lineHeight: theme.layout.logoLineHeight,
              }}
            >
              PetFit
            </Text>
            <PawPrint
              size={theme.layout.logoPawSize}
              color={theme.colors.paw}
              fill={theme.colors.paw}
              style={{
                marginLeft: theme.layout.logoPawGap,
                transform: [
                  { translateY: theme.layout.logoPawTopOffset },
                  { rotate: theme.layout.logoPawRotation },
                ],
              }}
            />
          </View>

          <HomeHero />

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Пройти вікторину"
            onPress={() => router.push("/quiz")}
            style={{
              height: theme.layout.buttonHeight,
              backgroundColor: theme.colors.primaryDark,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: theme.layout.buttonHeight / 2,
            }}
          >
            <Text
              style={{
                color: theme.colors.white,
                fontFamily: "Inter_600SemiBold",
                fontSize: theme.type.button,
              }}
            >
              Пройти вікторину
            </Text>

            <ArrowRight
              size={theme.layout.buttonArrowSize}
              color={theme.colors.white}
              style={{ marginLeft: theme.layout.buttonArrowGap }}
            />
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="У мене вже є улюбленець"
            onPress={() =>
              Alert.alert(
                "Незабаром",
                "Можливість додати свого улюбленця з'явиться в майбутніх оновленнях.",
              )
            }
            style={{
              height: theme.layout.buttonHeight,
              marginTop: theme.layout.buttonGap,
              borderWidth: theme.layout.buttonBorderWidth,
              borderColor: theme.colors.primaryDark,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: theme.layout.buttonHeight / 2,
            }}
          >
            <PawPrint
              size={theme.layout.secondaryPawSize}
              color={theme.colors.primaryDark}
              style={{ marginRight: theme.layout.secondaryPawGap }}
            />

            <Text
              style={{
                color: theme.colors.primaryDark,
                fontFamily: "Inter_600SemiBold",
                fontSize: theme.type.buttonSecondary,
              }}
            >
              У мене вже є улюбленець
            </Text>
          </Pressable>

          <BenefitsRow />
        </View>
      </ScrollView>
    </View>
  );
}
