export interface MoonInfo {
  name: string;
  nameEn: string;
  radiusKm: number;
  periodDays: number;
  distanceKm: number;
  note: string;
  color: string;
}

export interface ProbeInfo {
  name: string;
  agency: string;
  launched: string;
  target: string;
  status: string;
  facts: string[];
}

export const PLANET_MOONS: Record<string, MoonInfo[]> = {
  Mercury: [],
  Venus: [],
  Earth: [
    {
      name: "Луна",
      nameEn: "Moon",
      radiusKm: 1737,
      periodDays: 27.32,
      distanceKm: 384400,
      note: "Единственный крупный спутник Земли. Всегда повёрнута к нам одной стороной.",
      color: "#d8d8cc",
    },
  ],
  Mars: [
    {
      name: "Фобос",
      nameEn: "Phobos",
      radiusKm: 11,
      periodDays: 0.319,
      distanceKm: 9376,
      note: "Маленький «картофельный» спутник. Восходит дважды в сутки и падает на Марс по спирали.",
      color: "#b9a898",
    },
    {
      name: "Деймос",
      nameEn: "Deimos",
      radiusKm: 6,
      periodDays: 1.263,
      distanceKm: 23463,
      note: "Крошечный спутник, похожий на серую картофелину. Возможно, захваченный астероид.",
      color: "#a89b90",
    },
  ],
  Jupiter: [
    {
      name: "Ио",
      nameEn: "Io",
      radiusKm: 1822,
      periodDays: 1.769,
      distanceKm: 421700,
      note: "Самый вулканически активный мир: более 400 действующих вулканов.",
      color: "#f5e171",
    },
    {
      name: "Европа",
      nameEn: "Europa",
      radiusKm: 1561,
      periodDays: 3.551,
      distanceKm: 671034,
      note: "Под ледяной коркой спрятан солёный океан — главный кандидат на поиск жизни.",
      color: "#e8e2cf",
    },
    {
      name: "Ганимед",
      nameEn: "Ganymede",
      radiusKm: 2634,
      periodDays: 7.155,
      distanceKm: 1070412,
      note: "Крупнейший спутник Солнечной системы, больше Меркурия.",
      color: "#c9b8a4",
    },
    {
      name: "Каллисто",
      nameEn: "Callisto",
      radiusKm: 2410,
      periodDays: 16.689,
      distanceKm: 1882709,
      note: "Один из самых кратерных объектов — его поверхность почти не менялась миллиарды лет.",
      color: "#9b9384",
    },
  ],
  Saturn: [
    {
      name: "Титан",
      nameEn: "Titan",
      radiusKm: 2575,
      periodDays: 15.945,
      distanceKm: 1221870,
      note: "Единственный спутник с плотной атмосферой и озёрами из жидкого метана.",
      color: "#e0b96a",
    },
    {
      name: "Энцелад",
      nameEn: "Enceladus",
      radiusKm: 252,
      periodDays: 1.37,
      distanceKm: 238020,
      note: "Выбрасывает водяные гейзеры из-под льда — из них состоит одно из колец Сатурна.",
      color: "#f0f6ff",
    },
    {
      name: "Мимас",
      nameEn: "Mimas",
      radiusKm: 198,
      periodDays: 0.942,
      distanceKm: 185539,
      note: "Знаменит гигантским кратером Гершель — похож на «Звезду смерти».",
      color: "#cfd2d4",
    },
  ],
  Uranus: [
    {
      name: "Титания",
      nameEn: "Titania",
      radiusKm: 789,
      periodDays: 8.706,
      distanceKm: 435910,
      note: "Крупнейший спутник Урана, покрытый каньонами и льдом.",
      color: "#cfd8dc",
    },
    {
      name: "Оберон",
      nameEn: "Oberon",
      radiusKm: 761,
      periodDays: 13.46,
      distanceKm: 583520,
      note: "Тёмный, древний, покрыт кратерами; на полюсе — яркая «шапка».",
      color: "#b9c2c6",
    },
    {
      name: "Миранда",
      nameEn: "Miranda",
      radiusKm: 236,
      periodDays: 1.413,
      distanceKm: 129390,
      note: "Обрыв Верона-Рупис высотой около 20 км — в 10 раз выше Эвереста.",
      color: "#dfe6ea",
    },
  ],
  Neptune: [
    {
      name: "Тритон",
      nameEn: "Triton",
      radiusKm: 1353,
      periodDays: 5.877,
      distanceKm: 354759,
      note: "Летит против вращения планеты и извергает азотные гейзеры. Вероятно, захваченный объект.",
      color: "#e6e8e0",
    },
    {
      name: "Протей",
      nameEn: "Proteus",
      radiusKm: 210,
      periodDays: 1.122,
      distanceKm: 117647,
      note: "Неправильной формы тёмный спутник, едва удерживающийся от разрушения.",
      color: "#9fa4a6",
    },
  ],
};

export const PLANET_PROBES: Record<string, ProbeInfo[]> = {
  Mercury: [
    {
      name: "MESSENGER",
      agency: "NASA",
      launched: "2004",
      target: "Меркурий",
      status: "Завершена (2015)",
      facts: [
        "Первый аппарат на орбите Меркурия — летел к нему 6.5 лет.",
        "Нашёл лёд в полярных кратерах, куда никогда не попадает солнце.",
      ],
    },
    {
      name: "BepiColombo",
      agency: "ESA / JAXA",
      launched: "2018",
      target: "Меркурий",
      status: "В пути, выход на орбиту в 2026",
      facts: ["Совместная миссия Европы и Японии из двух аппаратов.", "Использует гравитацию Земли, Венеры и Меркурия для торможения."],
    },
  ],
  Venus: [
    {
      name: "Венера-7",
      agency: "СССР",
      launched: "1970",
      target: "Венера",
      status: "Завершена",
      facts: ["Первый аппарат, передавший данные с поверхности другой планеты.", "Выдержал давление в 92 земных атмосферы 23 минуты."],
    },
    {
      name: "Magellan",
      agency: "NASA",
      launched: "1989",
      target: "Венера",
      status: "Завершена (1994)",
      facts: ["Радаром составил карту 98% поверхности сквозь облака.", "Обнаружил тысячи вулканов."],
    },
  ],
  Earth: [
    {
      name: "МКС",
      agency: "Международная",
      launched: "1998",
      target: "Орбита Земли",
      status: "Работает",
      facts: ["Летает на высоте около 400 км и делает оборот за 90 минут.", "На борту побывали более 250 человек из 20 стран."],
    },
    {
      name: "Hubble",
      agency: "NASA / ESA",
      launched: "1990",
      target: "Орбита Земли",
      status: "Работает",
      facts: ["Сделал более 1.5 миллиона снимков.", "Помог определить возраст Вселенной — 13.8 млрд лет."],
    },
  ],
  Mars: [
    {
      name: "Curiosity",
      agency: "NASA",
      launched: "2011",
      target: "Марс, кратер Гейл",
      status: "Работает",
      facts: ["Размером с небольшой автомобиль, вес 899 кг.", "Нашёл следы древних озёр и органические молекулы."],
    },
    {
      name: "Perseverance",
      agency: "NASA",
      launched: "2020",
      target: "Марс, кратер Езеро",
      status: "Работает",
      facts: ["Собирает образцы породы для будущей доставки на Землю.", "Впервые запустил вертолёт на другой планете — Ingenuity."],
    },
  ],
  Jupiter: [
    {
      name: "Galileo",
      agency: "NASA",
      launched: "1989",
      target: "Юпитер",
      status: "Завершена (2003)",
      facts: ["Первый аппарат на орбите Юпитера.", "Сбросил зонд в атмосферу и измерил её состав."],
    },
    {
      name: "Juno",
      agency: "NASA",
      launched: "2011",
      target: "Юпитер",
      status: "Работает",
      facts: ["Изучает магнитное поле и полярные сияния.", "Его камера сняла облака Юпитера крупным планом."],
    },
    {
      name: "JUICE",
      agency: "ESA",
      launched: "2023",
      target: "Юпитер и Ганимед",
      status: "В пути, прибытие 2031",
      facts: ["Главная цель — подлёдный океан Европы и Ганимеда.", "Совершит серию гравитационных манёвров у Земли и Венеры."],
    },
  ],
  Saturn: [
    {
      name: "Cassini",
      agency: "NASA / ESA / ASI",
      launched: "1997",
      target: "Сатурн",
      status: "Завершена (2017)",
      facts: ["13 лет изучал Сатурн и его спутники.", "Сбросил зонд Huygens на Титан — первую посадку во внешней Солнечной системе."],
    },
  ],
  Uranus: [
    {
      name: "Voyager 2",
      agency: "NASA",
      launched: "1977",
      target: "Уран (пролёт 1986)",
      status: "В межзвёздном пространстве",
      facts: ["Единственный аппарат, посетивший Уран.", "Открыл 10 новых спутников и подтвердил кольца."],
    },
  ],
  Neptune: [
    {
      name: "Voyager 2",
      agency: "NASA",
      launched: "1977",
      target: "Нептун (пролёт 1989)",
      status: "В межзвёздном пространстве",
      facts: ["Единственный визит к Нептуну в истории.", "Снял Большое Тёмное Пятно и гейзеры Тритона."],
    },
  ],
};

export const SUN_PROBES: ProbeInfo[] = [
  {
    name: "Parker Solar Probe",
    agency: "NASA",
    launched: "2018",
    target: "Солнце",
    status: "Работает",
    facts: ["Самый быстрый рукотворный объект — до 690 000 км/ч.", "Подлетает к Солнцу ближе, чем любая другая миссия, и выдерживает 1400 °C."],
  },
  {
    name: "Solar Orbiter",
    agency: "ESA / NASA",
    launched: "2020",
    target: "Солнце",
    status: "Работает",
    facts: ["Впервые снял полярные области Солнца.", "Изучает солнечный ветер и вспышки."],
  },
];
