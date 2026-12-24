export const myPetPassport = {
  name: "Барсик",
  tagline: "Маленький дослідник з великим серцем",
  species: "Кіт",
  breed: "Домашній короткошерстий",
  age: "2 роки",
  sex: "Хлопчик",
  traits: ["Лагідний", "Грайливий", "Допитливий", "Любить сон"],
  careSections: [
    {
      id: "feeding",
      title: "Харчування",
      description:
        "Добирай раціон відповідно до віку та потреб Барсика. Свіжа вода завжди має бути поруч.",
      icon: "feeding",
    },
    {
      id: "activity",
      title: "Активність",
      description:
        "Ігри та короткі активні перерви допомагають урізноманітнити його щоденну рутину.",
      icon: "activity",
    },
    {
      id: "hygiene",
      title: "Гігієна",
      description:
        "Підтримуй чистоту лотка та доглядай за шерстю відповідно до її стану.",
      icon: "hygiene",
    },
  ],
  healthSections: [
    { id: "vaccination", title: "Вакцинація", icon: "vaccination" },
    { id: "checkups", title: "Ветеринарні огляди", icon: "checkup" },
    { id: "records", title: "Медичні записи", icon: "records" },
  ],
  recommendations: [
    "Облаштуй тихе місце, де Барсик зможе спокійно відпочивати.",
    "Додай до простору місце для дряпання та безпечні іграшки.",
    "Тримай миски й лоток у зручних для нього місцях.",
  ],
} as const;
