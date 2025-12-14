import { BUILDINGS } from "./constants";

// Типы для данных энергопотребления
export interface EnergyReading {
  timestamp: string;
  buildingId: string;
  consumption: number; // кВт
  temperature: number; // °C
  occupancy: number; // %
  alerts: Alert[];
}

export interface Alert {
  id: string;
  type: "warning" | "critical" | "info";
  message: string;
  timestamp: string;
}

export interface BuildingStats {
  id: string;
  name: string;
  currentConsumption: number; // кВт
  dailyConsumption: number; // кВт⋅ч
  weeklyConsumption: number; // кВт⋅ч
  monthlyConsumption: number; // кВт⋅ч
  temperature: number; // °C
  occupancy: number; // %
  efficiency: number; // % (0-100)
  status: "excellent" | "good" | "warning" | "critical";
  trend: "up" | "down" | "stable";
  savings: number; // % по сравнению с прошлым периодом
  co2Today: number; // кг CO₂
  alerts: Alert[];
}

export interface DashboardData {
  timestamp: string;
  buildings: BuildingStats[];
  totalConsumption: number;
  totalSavings: number;
  totalCO2Reduction: number;
  alerts: Alert[];
}

/**
 * Генерация случайного значения в диапазоне
 */
const randomInRange = (min: number, max: number): number => {
  return Math.random() * (max - min) + min;
};

/**
 * Генерация энергопотребления с учетом времени суток
 */
export const generateConsumption = (
  baseConsumption: number,
  hour: number
): number => {
  // Пиковые часы: 9-12 и 14-17
  let multiplier = 0.3; // ночное время (низкое потребление)

  if (hour >= 6 && hour < 9) {
    multiplier = 0.6; // утро
  } else if (hour >= 9 && hour < 12) {
    multiplier = 1.0; // пик утренний
  } else if (hour >= 12 && hour < 14) {
    multiplier = 0.7; // обед
  } else if (hour >= 14 && hour < 17) {
    multiplier = 0.95; // пик дневной
  } else if (hour >= 17 && hour < 20) {
    multiplier = 0.5; // вечер
  } else if (hour >= 20 && hour < 22) {
    multiplier = 0.4; // поздний вечер
  }

  // Добавляем случайную вариацию ±10%
  const variation = randomInRange(0.9, 1.1);
  return baseConsumption * multiplier * variation;
};

/**
 * Генерация температуры с реалистичной динамикой
 */
export const generateTemperature = (hour: number): number => {
  const baseTemp = 20; // базовая температура
  const amplitude = 3; // амплитуда колебаний
  const phase = ((hour - 9) * Math.PI) / 12; // пик в районе 15:00
  return baseTemp + amplitude * Math.sin(phase) + randomInRange(-0.5, 0.5);
};

/**
 * Генерация уровня занятости
 */
export const generateOccupancy = (hour: number): number => {
  if (hour >= 9 && hour < 17) {
    return randomInRange(60, 90); // рабочее время
  } else if (hour >= 17 && hour < 20) {
    return randomInRange(20, 40); // вечер
  } else {
    return randomInRange(0, 15); // ночь
  }
};

/**
 * Определение статуса эффективности
 */
export const determineStatus = (
  efficiency: number
): "excellent" | "good" | "warning" | "critical" => {
  if (efficiency >= 90) return "excellent";
  if (efficiency >= 75) return "good";
  if (efficiency >= 60) return "warning";
  return "critical";
};

/**
 * Генерация алертов на основе данных
 */
export const generateAlerts = (
  buildingId: string,
  buildingName: string,
  consumption: number,
  baseConsumption: number,
  temperature: number,
  efficiency: number
): Alert[] => {
  const alerts: Alert[] = [];
  const timestamp = new Date().toISOString();

  // Превышение потребления
  if (consumption > baseConsumption * 1.3) {
    alerts.push({
      id: `${buildingId}-high-consumption`,
      type: "warning",
      message: `${buildingName}: Повышенное энергопотребление (+${Math.round(
        ((consumption - baseConsumption) / baseConsumption) * 100
      )}%)`,
      timestamp,
    });
  }

  // Критическое превышение
  if (consumption > baseConsumption * 1.5) {
    alerts.push({
      id: `${buildingId}-critical-consumption`,
      type: "critical",
      message: `${buildingName}: КРИТИЧЕСКОЕ потребление! Требуется проверка.`,
      timestamp,
    });
  }

  // Высокая температура
  if (temperature > 24) {
    alerts.push({
      id: `${buildingId}-high-temp`,
      type: "warning",
      message: `${buildingName}: Повышенная температура (${temperature.toFixed(
        1
      )}°C)`,
      timestamp,
    });
  }

  // Низкая эффективность
  if (efficiency < 70) {
    alerts.push({
      id: `${buildingId}-low-efficiency`,
      type: "warning",
      message: `${buildingName}: Низкая энергоэффективность (${efficiency}%)`,
      timestamp,
    });
  }

  // Критическая эффективность
  if (efficiency < 50) {
    alerts.push({
      id: `${buildingId}-critical-efficiency`,
      type: "critical",
      message: `${buildingName}: КРИТИЧЕСКАЯ неэффективность! Требуется аудит.`,
      timestamp,
    });
  }

  return alerts;
};

/**
 * Генерация статистики для одного корпуса
 */
export const generateBuildingStats = (
  building: (typeof BUILDINGS)[0],
  currentHour: number
): BuildingStats => {
  const baseConsumptionKW = building.currentConsumption / 8760; // годовое -> среднее в час
  const currentConsumption = generateConsumption(
    baseConsumptionKW,
    currentHour
  );
  const temperature = generateTemperature(currentHour);
  const occupancy = generateOccupancy(currentHour);

  // Эффективность: обратно пропорциональна потреблению
  const efficiency = Math.round(
    100 - (currentConsumption / baseConsumptionKW - 0.5) * 50
  );
  const clampedEfficiency = Math.max(0, Math.min(100, efficiency));

  // Дневное, недельное, месячное потребление
  const dailyConsumption = currentConsumption * 24;
  const weeklyConsumption = dailyConsumption * 7;
  const monthlyConsumption = dailyConsumption * 30;

  // Статус
  const status = determineStatus(clampedEfficiency);

  // Тренд (случайный для демо)
  const trendRandom = Math.random();
  const trend =
    trendRandom < 0.33 ? "down" : trendRandom < 0.66 ? "stable" : "up";

  // Экономия (случайная для демо)
  const savings = randomInRange(-5, 15);

  // CO₂ сегодня (кг)
  const co2Today = (dailyConsumption * 0.4).toFixed(1); // 0.4 кг CO₂ на кВт⋅ч

  // Алерты
  const alerts = generateAlerts(
    building.id,
    building.name,
    currentConsumption,
    baseConsumptionKW,
    temperature,
    clampedEfficiency
  );

  return {
    id: building.id,
    name: building.name,
    currentConsumption: Math.round(currentConsumption * 10) / 10,
    dailyConsumption: Math.round(dailyConsumption),
    weeklyConsumption: Math.round(weeklyConsumption),
    monthlyConsumption: Math.round(monthlyConsumption),
    temperature: Math.round(temperature * 10) / 10,
    occupancy: Math.round(occupancy),
    efficiency: clampedEfficiency,
    status,
    trend,
    savings: Math.round(savings * 10) / 10,
    co2Today: parseFloat(co2Today),
    alerts,
  };
};

/**
 * Генерация полных данных дашборда
 */
export const generateDashboardData = (): DashboardData => {
  const currentHour = new Date().getHours();
  const timestamp = new Date().toISOString();

  const buildingsStats = BUILDINGS.map((building) =>
    generateBuildingStats(building, currentHour)
  );

  const totalConsumption = buildingsStats.reduce(
    (sum, b) => sum + b.currentConsumption,
    0
  );
  const totalSavings = buildingsStats.reduce((sum, b) => sum + b.savings, 0);
  const totalCO2Reduction = buildingsStats.reduce(
    (sum, b) => sum + b.co2Today * 0.15,
    0
  ); // 15% reduction

  const allAlerts = buildingsStats.flatMap((b) => b.alerts);

  return {
    timestamp,
    buildings: buildingsStats,
    totalConsumption: Math.round(totalConsumption * 10) / 10,
    totalSavings: Math.round(totalSavings * 10) / 10,
    totalCO2Reduction: Math.round(totalCO2Reduction),
    alerts: allAlerts,
  };
};

/**
 * Генерация исторических данных для графиков
 */
export const generateHistoricalData = (
  buildingId: string,
  hours: number = 24
): { timestamp: string; consumption: number }[] => {
  const data: { timestamp: string; consumption: number }[] = [];
  const building = BUILDINGS.find((b) => b.id === buildingId);

  if (!building) return data;

  const baseConsumptionKW = building.currentConsumption / 8760;
  const now = new Date();

  for (let i = hours; i >= 0; i--) {
    const date = new Date(now.getTime() - i * 60 * 60 * 1000);
    const hour = date.getHours();
    const consumption = generateConsumption(baseConsumptionKW, hour);

    data.push({
      timestamp: date.toISOString(),
      consumption: Math.round(consumption * 10) / 10,
    });
  }

  return data;
};

/**
 * Генерация данных для сравнения периодов
 */
export const generateComparisonData = () => {
  return {
    thisWeek: Math.round(randomInRange(45000, 55000)),
    lastWeek: Math.round(randomInRange(50000, 60000)),
    thisMonth: Math.round(randomInRange(180000, 220000)),
    lastMonth: Math.round(randomInRange(200000, 240000)),
    thisYear: Math.round(randomInRange(2000000, 2500000)),
    lastYear: Math.round(randomInRange(2500000, 3000000)),
  };
};

/**
 * Форматирование времени для графиков
 */
export const formatTimeForChart = (isoString: string): string => {
  const date = new Date(isoString);
  return `${date.getHours()}:00`;
};

/**
 * Форматирование даты
 */
export const formatDate = (isoString: string): string => {
  const date = new Date(isoString);
  return date.toLocaleString("ru-RU", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
};
