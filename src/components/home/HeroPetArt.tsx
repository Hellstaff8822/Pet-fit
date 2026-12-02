import Svg, { ClipPath, Defs, Image as SvgImage, Path } from "react-native-svg";
import type { StyleProp, ViewStyle } from "react-native";

import { petImages } from "../../data/pet-images";
import { theme } from "../../constants/theme";

type HeroPetArtProps = {
  width: number;
  style?: StyleProp<ViewStyle>;
};

export function HeroPetArt({ width, style }: HeroPetArtProps) {
  const imageWidth = Math.min(width * theme.layout.heroImageWidthRatio, theme.layout.heroImageMaxWidth);
  const imageHeight = imageWidth * theme.layout.heroImageAspectRatio;
  const mask = theme.layout.heroMask;

  const maskPath = [
    `M ${width * mask.leftStartX} 0`,
    `C ${width * mask.leftControlX1} ${imageHeight * mask.leftControlY1}, ${width * mask.leftControlX2} ${imageHeight * mask.leftControlY2}, ${width * mask.firstEndX} ${imageHeight * mask.firstEndY}`,
    `C ${width * mask.secondControlX1} ${imageHeight * mask.secondControlY1}, ${width * mask.secondControlX2} ${imageHeight * mask.secondControlY2}, ${width * mask.leftStartX} ${imageHeight * mask.leftStartY}`,
    `C ${width * mask.lowerLeftControlX1} ${imageHeight * mask.lowerLeftControlY1}, ${width * mask.lowerLeftControlX2} ${imageHeight * mask.lowerLeftControlY2}, ${width * mask.lowerLeftEndX} ${imageHeight * mask.lowerLeftEndY}`,
    `C ${width * mask.lowerRightControlX1} ${imageHeight * mask.lowerRightControlY1}, ${width * mask.lowerRightControlX2} ${imageHeight * mask.lowerRightControlY2}, ${width * mask.lowerRightEndX} ${imageHeight * mask.lowerRightEndY}`,
    `C ${width * mask.upperRightControlX1} ${imageHeight * mask.upperRightControlY1}, ${width * mask.upperRightControlX2} ${imageHeight * mask.upperRightControlY2}, ${width} ${imageHeight * mask.rightStartY}`,
    `L ${width} 0 Z`,
  ].join(" ");

  return (
    <Svg
      pointerEvents="none"
      width={width}
      height={imageHeight}
      viewBox={`0 0 ${width} ${imageHeight}`}
      style={style}
    >
      <Defs>
        <ClipPath id="petfit-home-pets-mask">
          <Path d={maskPath} />
        </ClipPath>
      </Defs>
      <SvgImage
        href={petImages.home}
        x={width - imageWidth}
        y={0}
        width={imageWidth}
        height={imageHeight}
        preserveAspectRatio="xMidYMid meet"
        clipPath="url(#petfit-home-pets-mask)"
      />
    </Svg>
  );
}
