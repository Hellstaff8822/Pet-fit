import { Heart, Leaf, Zap } from "lucide-react-native";
import { Text, View } from "react-native";

import { theme } from "../../constants/theme";

const benefits = [
  {
    Icon: Leaf,
    text: "Враховує твій спосіб життя",
    color: theme.colors.sageSoft,
  },
  {
    Icon: Heart,
    text: "Підбирає сумісних тварин",
    color: theme.colors.peachSoft,
  },
  {
    Icon: Zap,
    text: "Допомагає зробити  вибір",
    color: theme.colors.sageAlt,
  },
];

export function BenefitsRow() {
  return (
    <View
      accessibilityRole="summary"
      className="flex-row"
      style={{ marginTop: theme.layout.benefitGap }}
    >
      {benefits.map(({ Icon, text, color }, index) => (
        <View
          key={text}
          className="flex-1 items-center"
          style={{ paddingHorizontal: theme.layout.benefitHorizontalPadding }}
        >
          <View
            pointerEvents="none"
            style={{
              width: theme.layout.benefitIconSize,
              height: theme.layout.benefitIconSize,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: color,
              borderTopLeftRadius: theme.layout.benefitRadiusTopLeft,
              borderTopRightRadius: theme.layout.benefitRadiusTopRight,
              borderBottomRightRadius: theme.layout.benefitRadiusBottomRight,
              borderBottomLeftRadius: theme.layout.benefitRadiusBottomLeft,
              transform: [{ rotate: index === 1 ? "-5deg" : "4deg" }],
            }}
          >
            <Icon
              size={theme.layout.benefitGlyphSize}
              color={theme.colors.primaryDark}
              strokeWidth={1.75}
              style={{ transform: [{ rotate: index === 1 ? "5deg" : "-4deg" }] }}
            />
          </View>
          <Text
            className="text-center"
            style={{
              color: theme.colors.body,
              fontFamily: "Inter_400Regular",
              fontSize: theme.type.benefit,
              lineHeight: theme.type.benefitLine,
              marginTop: theme.layout.benefitLabelGap,
            }}
          >
            {text}
          </Text>
        </View>
      ))}

      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          left: "33.333%",
          top: theme.layout.benefitDividerTop,
          height: theme.layout.benefitDividerHeight,
          width: theme.layout.benefitDividerWidth,
          backgroundColor: theme.colors.border,
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          left: "66.666%",
          top: theme.layout.benefitDividerTop,
          height: theme.layout.benefitDividerHeight,
          width: theme.layout.benefitDividerWidth,
          backgroundColor: theme.colors.border,
        }}
      />
    </View>
  );
}
