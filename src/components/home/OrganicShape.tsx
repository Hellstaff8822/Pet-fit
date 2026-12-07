
import Svg, { Path } from "react-native-svg";
import { theme } from "../../constants/theme";

type OrganicShapeProps = {
  width: number;
  height: number;
  fill?: string;
  variant?: "default" | "quiz";
};

export function OrganicShape({
  width,
  height,
  fill = theme.colors.sage,
  variant = "default",
}: OrganicShapeProps) {
  const quizPath = `
    M82 5
    C108 0 137 12 148 35
    C162 62 148 91 130 112
    C111 134 82 140 55 129
    C27 118 8 96 8 69
    C7 43 24 19 49 10
    C60 6 71 5 82 5
    Z
  `;

  const defaultPath = `
    M400 0
    C350 20 332 65 287 72
    C240 80 218 38 171 57
    C119 78 93 120 108 171
    C121 216 87 257 105 309
    C122 360 163 382 207 359
    C247 338 277 366 316 344
    C354 323 375 341 400 316
    Z
  `;

  return (
    <Svg
      width={width}
      height={height}
      viewBox={variant === "quiz" ? "0 0 160 145" : "0 0 400 500"}
      preserveAspectRatio="xMidYMid meet"
    >
      <Path
        d={variant === "quiz" ? quizPath : defaultPath}
        fill={fill}
      />
    </Svg>
  );
}
