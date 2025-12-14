import {
  ELECTRICITY_TARIFF,
  CO2_EMISSION_FACTOR,
  LIGHTING_TYPES,
  WORKING_DAYS_PER_YEAR,
  SOLUTIONS,
} from "./constants";

/**
 * Расчет годового потребления электроэнергии для освещения
 */
export const calculateAnnualConsumption = (
  numberOfLamps: number,
  lampPower: number, // Вт
  hoursPerDay: number,
  daysPerYear: number = WORKING_DAYS_PER_YEAR
): number => {
  // кВт⋅ч = (количество ламп × мощность Вт × часы × дни) / 1000
  return (numberOfLamps * lampPower * hoursPerDay * daysPerYear) / 1000;
};

/**
 * Расчет годовой стоимости электроэнергии
 */
export const calculateAnnualCost = (
  consumption: number, // кВт⋅ч
  tariff: number = ELECTRICITY_TARIFF
): number => {
  return consumption * tariff;
};

/**
 * Расчет выбросов CO₂
 */
export const calculateCO2Emissions = (consumption: number): number => {
  // тонн CO₂
  return (consumption * CO2_EMISSION_FACTOR) / 1000;
};

/**
 * Расчет экономии при переходе на новый тип освещения
 */
export const calculateSavings = (
  currentConsumption: number,
  newConsumption: number
) => {
  const savingsKWH = currentConsumption - newConsumption;
  const savingsPercent = (savingsKWH / currentConsumption) * 100;
  const savingsMoney = calculateAnnualCost(savingsKWH);
  const co2Reduction = calculateCO2Emissions(savingsKWH);

  return {
    savingsKWH: Math.round(savingsKWH),
    savingsPercent: Math.round(savingsPercent * 10) / 10,
    savingsMoney: Math.round(savingsMoney),
    co2Reduction: Math.round(co2Reduction * 10) / 10,
  };
};

/**
 * Расчет стоимости инвестиций для замены освещения
 */
export const calculateInvestmentCost = (
  numberOfLamps: number,
  newLampType: keyof typeof LIGHTING_TYPES,
  installationCostPerLamp: number = 100 // сом за установку
): number => {
  const lampCost = LIGHTING_TYPES[newLampType].cost;
  return numberOfLamps * (lampCost + installationCostPerLamp);
};

/**
 * Расчет срока окупаемости
 */
export const calculatePaybackPeriod = (
  investmentCost: number,
  annualSavings: number
): number => {
  if (annualSavings <= 0) return Infinity;
  return investmentCost / annualSavings;
};

/**
 * Расчет NPV (чистой приведенной стоимости) за период
 */
export const calculateNPV = (
  investmentCost: number,
  annualSavings: number,
  years: number,
  discountRate: number = 0.12
): number => {
  let npv = -investmentCost;
  for (let year = 1; year <= years; year++) {
    npv += annualSavings / Math.pow(1 + discountRate, year);
  }
  return Math.round(npv);
};

/**
 * Расчет ROI (возврат инвестиций) в процентах
 */
export const calculateROI = (
  totalSavings: number,
  investmentCost: number
): number => {
  if (investmentCost <= 0) return 0;
  return ((totalSavings - investmentCost) / investmentCost) * 100;
};

/**
 * Комплексный расчет для калькулятора
 */
export interface CalculatorInput {
  area: number; // м²
  currentLightingType: keyof typeof LIGHTING_TYPES;
  newLightingType: keyof typeof LIGHTING_TYPES;
  numberOfLamps: number;
  hoursPerDay: number;
  daysPerYear?: number;
  calculationYears?: number;
}

export interface CalculatorResult {
  current: {
    consumption: number; // кВт⋅ч/год
    cost: number; // сом/год
    co2: number; // тонн CO₂/год
  };
  new: {
    consumption: number;
    cost: number;
    co2: number;
  };
  savings: {
    consumptionKWH: number;
    consumptionPercent: number;
    costAnnual: number;
    costTotal: number;
    co2: number;
  };
  investment: {
    cost: number;
    paybackYears: number;
    npv: number;
    roi: number;
  };
  recommendation: string;
}

export const performCalculation = (
  input: CalculatorInput
): CalculatorResult => {
  const {
    currentLightingType,
    newLightingType,
    numberOfLamps,
    hoursPerDay,
    daysPerYear = WORKING_DAYS_PER_YEAR,
    calculationYears = 10,
  } = input;

  // Текущее потребление
  const currentPower = LIGHTING_TYPES[currentLightingType].power;
  const currentConsumption = calculateAnnualConsumption(
    numberOfLamps,
    currentPower,
    hoursPerDay,
    daysPerYear
  );
  const currentCost = calculateAnnualCost(currentConsumption);
  const currentCO2 = calculateCO2Emissions(currentConsumption);

  // Новое потребление
  const newPower = LIGHTING_TYPES[newLightingType].power;
  const newConsumption = calculateAnnualConsumption(
    numberOfLamps,
    newPower,
    hoursPerDay,
    daysPerYear
  );
  const newCost = calculateAnnualCost(newConsumption);
  const newCO2 = calculateCO2Emissions(newConsumption);

  // Экономия
  const savingsData = calculateSavings(currentConsumption, newConsumption);
  const totalSavings = savingsData.savingsMoney * calculationYears;

  // Инвестиции
  const investmentCost = calculateInvestmentCost(
    numberOfLamps,
    newLightingType
  );
  const paybackYears = calculatePaybackPeriod(
    investmentCost,
    savingsData.savingsMoney
  );
  const npv = calculateNPV(
    investmentCost,
    savingsData.savingsMoney,
    calculationYears
  );
  const roi = calculateROI(totalSavings, investmentCost);

  // Рекомендация
  let recommendation = "";
  if (paybackYears < 2) {
    recommendation =
      "🌟 Отличная инвестиция! Очень быстрая окупаемость. Рекомендуем немедленное внедрение.";
  } else if (paybackYears < 3) {
    recommendation =
      "✅ Хорошее решение! Приемлемый срок окупаемости. Рекомендуем к внедрению.";
  } else if (paybackYears < 5) {
    recommendation =
      "⚠️ Средняя эффективность. Рассмотрите возможность поэтапного внедрения.";
  } else {
    recommendation =
      "❌ Долгий срок окупаемости. Возможно, стоит рассмотреть альтернативные решения.";
  }

  return {
    current: {
      consumption: Math.round(currentConsumption),
      cost: Math.round(currentCost),
      co2: Math.round(currentCO2 * 10) / 10,
    },
    new: {
      consumption: Math.round(newConsumption),
      cost: Math.round(newCost),
      co2: Math.round(newCO2 * 10) / 10,
    },
    savings: {
      consumptionKWH: savingsData.savingsKWH,
      consumptionPercent: savingsData.savingsPercent,
      costAnnual: savingsData.savingsMoney,
      costTotal: Math.round(totalSavings),
      co2: savingsData.co2Reduction,
    },
    investment: {
      cost: Math.round(investmentCost),
      paybackYears: Math.round(paybackYears * 10) / 10,
      npv: npv,
      roi: Math.round(roi * 10) / 10,
    },
    recommendation,
  };
};

/**
 * Форматирование чисел для отображения
 */
export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat("ru-RU").format(Math.round(num));
};

export const formatCurrency = (amount: number): string => {
  return `${formatNumber(amount)} сом`;
};

export const formatEnergy = (kwh: number): string => {
  if (kwh >= 1000000) {
    return `${(kwh / 1000000).toFixed(2)} млн кВт⋅ч`;
  } else if (kwh >= 1000) {
    return `${(kwh / 1000).toFixed(1)} тыс кВт⋅ч`;
  }
  return `${formatNumber(kwh)} кВт⋅ч`;
};

export const formatCO2 = (tons: number): string => {
  return `${tons.toFixed(1)} тонн CO₂`;
};

/**
 * Генерация рекомендаций на основе данных
 */
export const generateRecommendations = (
  input: CalculatorInput,
  result: CalculatorResult
): string[] => {
  const recommendations: string[] = [];

  // Рекомендация по типу освещения
  if (result.savings.consumptionPercent > 50) {
    recommendations.push(
      `💡 Переход на ${
        LIGHTING_TYPES[input.newLightingType].name
      } снизит потребление более чем наполовину!`
    );
  }

  // Рекомендация по окупаемости
  if (result.investment.paybackYears < 2) {
    recommendations.push(
      "⚡ Инвестиции окупятся менее чем за 2 года - отличный показатель!"
    );
  }

  // Рекомендация по экологии
  if (result.savings.co2 > 1) {
    recommendations.push(
      `🌱 Вы сократите выбросы CO₂ на ${formatCO2(result.savings.co2)} ежегодно`
    );
  }

  // Рекомендация по датчикам
  if (input.newLightingType !== "smart_led") {
    recommendations.push(
      "🤖 Добавьте датчики движения для дополнительной экономии до 30%"
    );
  }

  // Рекомендация по графику работы
  if (input.hoursPerDay > 12) {
    recommendations.push(
      "⏰ Оптимизируйте график освещения - возможна экономия до 20%"
    );
  }

  return recommendations;
};
