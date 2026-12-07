import {
  Text,
  View,
  useWindowDimensions,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { Heart } from "lucide-react-native";
import Svg, { Path } from "react-native-svg";

import { theme } from "../../constants/theme";
import { HeroPetArt } from "./HeroPetArt";
import { OrganicShape } from "./OrganicShape";

export function HomeHero() {
  const { width } = useWindowDimensions();
  const compact = width < theme.layout.compactWidth;
  const contentWidth = width - theme.layout.screenPadding * 2;

  const shapeWidth = Math.min(
    width * theme.layout.heroBlobWidthRatio,
    theme.layout.heroBlobMaxWidth,
  );

  return (
    <View
      className="relative overflow-visible"
      style={{
        height: compact
          ? theme.layout.heroHeightCompact
          : theme.layout.heroHeight,
        marginTop: theme.layout.heroTopGap,
      }}
    >
      <View
        pointerEvents="none"
        className="absolute z-0"
        style={{
          right: theme.layout.heroBlobRight,
          top: theme.layout.heroBlobTop,
          width: shapeWidth,
          height: shapeWidth * theme.layout.heroBlobAspectRatio,
        }}
      >
        <OrganicShape
          width={shapeWidth}
          height={shapeWidth * theme.layout.heroBlobAspectRatio}
          fill={theme.colors.sage}
        />
      </View>

      <HeroPetArt
        width={width}
        style={{
          position: "absolute",
          right: -theme.layout.heroArtRightOffset,
          top: theme.layout.heroImageTop,
          zIndex: 1,
        }}
      />

      <View
        className="absolute left-0 z-[3] bg-transparent"
        style={{
          top: compact ? theme.layout.copyTopCompact : theme.layout.copyTop,
          width: contentWidth * 0.76,
        }}
      >
        <Text
          accessibilityRole="header"
          className="font-display"
          style={{
            color: theme.colors.ink,
            fontSize:
              width < theme.layout.compactWidth
                ? theme.type.heroTitleTiny
                : width < theme.layout.titleScaleWidth
                  ? theme.type.heroTitleSmall
                  : theme.type.heroTitle,
            lineHeight:
              width < theme.layout.compactWidth
                ? theme.type.heroTitleLineTiny
                : width < theme.layout.titleScaleWidth
                  ? theme.type.heroTitleLineSmall
                  : theme.type.heroTitleLine,
            letterSpacing: theme.type.heroTitleTracking,
          }}
        >
          Знайди свого{"\n"}ідеального{"\n"}компаньйона
        </Text>

        <HeroUnderline style={{ marginTop: theme.layout.underlineTopGap }} />

        <Text
          className="font-body"
          style={{
            color: theme.colors.body,
            fontSize: compact
              ? theme.type.bodySmall
              : width < theme.layout.titleScaleWidth
                ? theme.type.bodyMediumSmall
                : theme.type.body,
            lineHeight: compact
              ? theme.type.bodyLineSmall
              : width < theme.layout.titleScaleWidth
                ? theme.type.bodyLineMediumSmall
                : theme.type.bodyLine,
            width: contentWidth * theme.layout.descriptionColumnRatio,
            marginTop: theme.layout.descriptionTopGap,
          }}
        >
          Пройди коротку вікторину{"\n"}та дізнайся, який улюбленець{"\n"}
          найкраще пасує саме тобі.
        </Text>
      </View>

      <Heart
        accessible={false}
        size={theme.layout.heartSize}
        color={theme.colors.heart}
        strokeWidth={1.8}
        style={{
          position: "absolute",
          right: theme.layout.heartRight,
          top: theme.layout.heartTop,
          transform: [{ rotate: "12deg" }],
        }}
      />
    </View>
  );
}

function HeroUnderline({ style }: { style?: StyleProp<ViewStyle> }) {
  return (
    <Svg
      width={theme.layout.underlineWidth}
      height={theme.layout.underlineHeight}
      style={style}
    >
      <Path
        d={`M2 ${theme.layout.underlineHeight - 2} C 34 2, 72 1, ${theme.layout.underlineWidth - 2} 5`}
        fill="none"
        stroke={theme.colors.primaryDark}
        strokeWidth={theme.layout.underlineStroke}
        strokeLinecap="round"
      />
    </Svg>
  );
}
