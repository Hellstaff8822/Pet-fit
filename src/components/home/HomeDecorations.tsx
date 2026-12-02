import type { StyleProp, ViewStyle } from "react-native";
import { View } from "react-native";

type OrganicBlobProps = {
  size: number;
  color: string;
  style?: StyleProp<ViewStyle>;
};

export function OrganicBlob({ size, color, style }: OrganicBlobProps) {
  return (
    <View
      pointerEvents="none"
      style={[
        {
          width: size,
          height: size,
          backgroundColor: color,
          borderTopLeftRadius: size * 0.46,
          borderTopRightRadius: size * 0.54,
          borderBottomRightRadius: size * 0.42,
          borderBottomLeftRadius: size * 0.58,
        },
        style,
      ]}
    />
  );
}

