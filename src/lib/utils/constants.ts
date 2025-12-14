// Константы для расчетов энергоэффективности КГТУ

// Тарифы на электроэнергию (сом/кВт⋅ч)
export const ELECTRICITY_TARIFF = 2.5;

// Коэффициент эмиссии CO₂ (кг CO₂ на кВт⋅ч)
export const CO2_EMISSION_FACTOR = 0.4;

// Типы освещения и их характеристики
export const LIGHTING_TYPES = {
  incandescent: {
    name: "Лампы накаливания",
    power: 100, // Вт на лампу
    efficiency: 1,
    lifetime: 1000, // часов
    cost: 50, // сом за лампу
  },
  cfl: {
    name: "Энергосберегающие (CFL)",
    power: 20,
    efficiency: 5,
    lifetime: 8000,
    cost: 150,
  },
  led: {
    name: "LED светодиодные",
    power: 10,
    efficiency: 10,
    lifetime: 50000,
    cost: 300,
  },
  smart_led: {
    name: "Умные LED с датчиками",
    power: 10,
    efficiency: 15, // С учетом датчиков движения
    lifetime: 50000,
    cost: 500,
  },
};

// Типы помещений и рекомендации
export const ROOM_TYPES = {
  classroom: {
    name: "Учебная аудитория",
    recommendedIlluminance: 500, // люкс
    avgHoursPerDay: 8,
    occupancyRate: 0.7,
  },
  office: {
    name: "Административный кабинет",
    recommendedIlluminance: 400,
    avgHoursPerDay: 9,
    occupancyRate: 0.8,
  },
  corridor: {
    name: "Коридор",
    recommendedIlluminance: 150,
    avgHoursPerDay: 12,
    occupancyRate: 0.3,
  },
  library: {
    name: "Библиотека",
    recommendedIlluminance: 500,
    avgHoursPerDay: 10,
    occupancyRate: 0.5,
  },
  lab: {
    name: "Лаборатория",
    recommendedIlluminance: 750,
    avgHoursPerDay: 6,
    occupancyRate: 0.6,
  },
};

// Данные корпусов КГТУ
export const BUILDINGS = [
  {
    id: "main",
    name: "Главный корпус",
    floors: 5,
    totalArea: 8000, // м²
    currentConsumption: 1500000, // кВт⋅ч/год
    students: 2500,
  },
  {
    id: "building_2",
    name: "Учебный корпус №2",
    floors: 4,
    totalArea: 4500,
    currentConsumption: 800000,
    students: 1200,
  },
  {
    id: "building_3",
    name: "Учебный корпус №3",
    floors: 3,
    totalArea: 3000,
    currentConsumption: 500000,
    students: 800,
  },
  {
    id: "building_4",
    name: "ОКУ корпус №4",
    floors: 5,
    totalArea: 5000,
    currentConsumption: 900000,
    students: 1500,
  },
  {
    id: "building_5",
    name: "ОКУ корпус №5",
    floors: 5,
    totalArea: 5000,
    currentConsumption: 900000,
    students: 1500,
  },
];

// Решения для энергоэффективности
export const SOLUTIONS = {
  led_upgrade: {
    name: "Замена на LED освещение",
    savingsPercent: 60,
    costPerM2: 500, // сом/м²
    paybackYears: 1.5,
    co2Reduction: 0.6,
  },
  smart_led: {
    name: "Умное LED с датчиками",
    savingsPercent: 75,
    costPerM2: 800,
    paybackYears: 2,
    co2Reduction: 0.75,
  },
  hvac_optimization: {
    name: "Оптимизация отопления/вентиляции",
    savingsPercent: 30,
    costPerM2: 1200,
    paybackYears: 3,
    co2Reduction: 0.3,
  },
  solar_panels: {
    name: "Солнечные панели",
    savingsPercent: 25,
    costPerM2: 3000,
    paybackYears: 5,
    co2Reduction: 0.9,
  },
  window_insulation: {
    name: "Улучшенная изоляция окон",
    savingsPercent: 15,
    costPerM2: 600,
    paybackYears: 2.5,
    co2Reduction: 0.15,
  },
};

// Целевые показатели КГТУ
export const TARGETS = {
  energySavingsGoal: 45, // % сокращения потребления
  co2ReductionGoal: 2000, // тонн CO₂ в год
  investmentBudget: 25000000, // сомов
  implementationYears: 3,
};

// Рабочие дни и часы
export const WORKING_DAYS_PER_YEAR = 250; // учебных дней
export const WORKING_HOURS_PER_DAY = 10; // средняя загрузка

// Коэффициенты для расчетов
export const MAINTENANCE_COST_MULTIPLIER = 0.05; // 5% от стоимости в год
export const INFLATION_RATE = 0.08; // 8% годовая инфляция
export const DISCOUNT_RATE = 0.12; // 12% ставка дисконтирования
