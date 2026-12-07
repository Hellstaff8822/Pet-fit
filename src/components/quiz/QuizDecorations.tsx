
import { useWindowDimensions, View } from "react-native";
import { PawPrint } from "lucide-react-native";
import Svg, { Path } from "react-native-svg";
import { theme } from "@/constants/theme";

export function QuizDecorations() {
  const { width } = useWindowDimensions();

  return (
    <View
      pointerEvents="none"
      className="absolute bottom-0 left-0 right-0"
      style={{
        height: 64,
        zIndex: 0,
        elevation: 0,
      }}
    >
      <Svg
        width={width}
        height={64}
        viewBox={`0 0 ${width} 64`}
        preserveAspectRatio="none"
      >
        <Path
          d={`
            M0 64
            L0 48
            C${width * 0.1} 30, ${width * 0.19} 34, ${width * 0.29} 51
            C${width * 0.33} 58, ${width * 0.36} 62, ${width * 0.4} 64
            Z
          `}
          fill={theme.colors.bottomSage}
        />

        <Path
          d={`
            M${width} 64
            L${width} 26
            C${width * 0.88} 5, ${width * 0.79} 12, ${width * 0.72} 37
            C${width * 0.68} 52, ${width * 0.65} 59, ${width * 0.61} 64
            Z
          `}
          fill={theme.colors.sand}
        />
      </Svg>

      <PawPrint
        size={19}
        color={theme.colors.primaryDark}
        strokeWidth={1.5}
        style={{
          position: "absolute",
          bottom: 17,
          left: width * 0.13,
          opacity: 0.2,
          transform: [{ rotate: "-18deg" }],
        }}
      />

      <PawPrint
        size={17}
        color={theme.colors.primaryDark}
        strokeWidth={1.5}
        style={{
          position: "absolute",
          bottom: 15,
          right: width * 0.16,
          opacity: 0.2,
          transform: [{ rotate: "18deg" }],
        }}
      />
    </View>
  );
}
