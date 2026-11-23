export interface PlanetData {
  name: string;
  nameRu: string;
  radius: number; // km
  displayRadius: number; // pixels for rendering
  distanceFromSun: number; // million km
  displayDistance: number; // pixels for rendering
  orbitalPeriod: number; // Earth days
  color: string;
  gradient: [string, string];
  description: string;
  moons: number;
  type: string;
  temperature: string;
}

export const PLANETS: PlanetData[] = [
  {
    name: "Mercury",
    nameRu: "Меркурий",
    radius: 2439,
    displayRadius: 4,
    distanceFromSun: 57.9,
    displayDistance: 60,
    orbitalPeriod: 88,
    color: "#b5b5b5",
    gradient: ["#b5b5b5", "#8a8a8a"],
    description: "Самая маленькая планета и ближайшая к Солнцу. Поверхность покрыта кратерами.",
    moons: 0,
    type: "Скалистая планета",
    temperature: "-180°C до 430°C",
  },
  {
    name: "Venus",
    nameRu: "Венера",
    radius: 6052,
    displayRadius: 7,
    distanceFromSun: 108.2,
    displayDistance: 90,
    orbitalPeriod: 225,
    color: "#e8cda0",
    gradient: ["#e8cda0", "#c4a265"],
    description: "Самая горячая планета из-за парникового эффекта. Вращается в обратном направлении.",
    moons: 0,
    type: "Скалистая планета",
    temperature: "462°C (средняя)",
  },
  {
    name: "Earth",
    nameRu: "Земля",
    radius: 6371,
    displayRadius: 8,
    distanceFromSun: 149.6,
    displayDistance: 125,
    orbitalPeriod: 365,
    color: "#4da6ff",
    gradient: ["#4da6ff", "#2d7abf"],
    description: "Наш дом. Единственная известная планета с жизнью. 71% поверхности покрыт водой.",
    moons: 1,
    type: "Скалистая планета",
    temperature: "15°C (средняя)",
  },
  {
    name: "Mars",
    nameRu: "Марс",
    radius: 3390,
    displayRadius: 5,
    distanceFromSun: 227.9,
    displayDistance: 160,
    orbitalPeriod: 687,
    color: "#e07040",
    gradient: ["#e07040", "#b84520"],
    description: "Красная планета. Имеет самую высокую гору в Солнечной системе — Олимп (21.9 км).",
    moons: 2,
    type: "Скалистая планета",
    temperature: "-63°C (средняя)",
  },
  {
    name: "Jupiter",
    nameRu: "Юпитер",
    radius: 69911,
    displayRadius: 18,
    distanceFromSun: 778.5,
    displayDistance: 210,
    orbitalPeriod: 4333,
    color: "#c8a060",
    gradient: ["#c8a060", "#a07838"],
    description: "Крупнейшая планета. Большое Красное Пятно — шторм, бушующий более 350 лет.",
    moons: 95,
    type: "Газовый гигант",
    temperature: "-110°C (средняя)",
  },
  {
    name: "Saturn",
    nameRu: "Сатурн",
    radius: 58232,
    displayRadius: 15,
    distanceFromSun: 1434,
    displayDistance: 270,
    orbitalPeriod: 10759,
    color: "#e8d088",
    gradient: ["#e8d088", "#c4a850"],
    description: "Знаменита кольцами из льда и камней. Плотность меньше воды — мог бы плавать!",
    moons: 146,
    type: "Газовый гигант",
    temperature: "-140°C (средняя)",
  },
  {
    name: "Uranus",
    nameRu: "Уран",
    radius: 25362,
    displayRadius: 11,
    distanceFromSun: 2871,
    displayDistance: 330,
    orbitalPeriod: 30687,
    color: "#7de8e8",
    gradient: ["#7de8e8", "#40b0b0"],
    description: "Вращается «на боку» — ось наклонена на 98°. Ледяной гигант с метановой атмосферой.",
    moons: 28,
    type: "Ледяной гигант",
    temperature: "-195°C (средняя)",
  },
  {
    name: "Neptune",
    nameRu: "Нептун",
    radius: 24622,
    displayRadius: 10,
    distanceFromSun: 4495,
    displayDistance: 380,
    orbitalPeriod: 60190,
    color: "#4060e0",
    gradient: ["#4060e0", "#2840a0"],
    description: "Самая далёкая планета. Ветры достигают 2100 км/ч — самые сильные в Солнечной системе.",
    moons: 16,
    type: "Ледяной гигант",
    temperature: "-200°C (средняя)",
  },
];

export const SUN_DATA = {
  name: "Солнце",
  nameEn: "Sun",
  radius: 696340,
  color: "#FDB813",
  gradient: ["#FDB813", "#FF8C00"],
  description: "Звезда в центре нашей системы. Содержит 99.86% всей массы Солнечной системы.",
  temperature: "5500°C (поверхность)",
  type: "Жёлтый карлик (G2V)",
};
