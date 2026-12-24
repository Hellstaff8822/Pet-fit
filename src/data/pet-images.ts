import type { ImageSourcePropType } from "react-native";

export const petImages = {
  cat: require("../../assets/images/pets/cat.jpg"),
  barsyk: require("../../assets/images/pets/barsyk.jpg"),

  dog: require("../../assets/images/pets/dog.jpg"),

  hamster: require("../../assets/images/pets/hamster.jpg"),

  fish: require("../../assets/images/pets/fish.webp"),

  parrot: require("../../assets/images/pets/parrot.webp"),

  rabbit: require("../../assets/images/pets/rabbit.jpg"),

  home: require("../../assets/images/pets/home-pets.png"),

  sadPets: require("../../assets/images/pets/sadPets.png"),
} satisfies Record<string, ImageSourcePropType | ImageSourcePropType[]>;
