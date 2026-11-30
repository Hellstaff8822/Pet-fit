import type { ImageSourcePropType } from "react-native";

export const petImages = {
  cat: require("../../assets/images/pets/cat.jpg"),

  dog: [require("../../assets/images/pets/dog.jpg")],

  fish: require("../../assets/images/pets/fish.webp"),

  hamster: [require("../../assets/images/pets/hamster.jpg")],

  parrot: require("../../assets/images/pets/parrot.webp"),

  rabbit: require("../../assets/images/pets/rabbit.jpg"),

  main: require("../../assets/images/pets/main.png"),
} satisfies Record<string, ImageSourcePropType | ImageSourcePropType[]>;
