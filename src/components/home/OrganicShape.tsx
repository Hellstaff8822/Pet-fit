import Svg, { Path } from "react-native-svg";
import { theme } from "../../constants/theme";

type OrganicShapeProps = {
  width: number;
  height: number;
  fill?: string;
};

export function OrganicShape({ width, height, fill = theme.colors.sage }: OrganicShapeProps) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox="0 0 400 500"
      preserveAspectRatio="none"
    >
      <Path
        d="
          M400 0
          C350 20 332 65 287 72
          C240 80 218 38 171 57
          C119 78 93 120 108 171
          C121 216 87 257 105 309
          C122 360 163 382 207 359
          C247 338 277 366 316 344
          C354 323 375 341 400 316
          Z
        "
        fill={fill}
      />
    </Svg>
  );
}
