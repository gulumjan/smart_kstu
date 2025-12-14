"use client";

import { FC, useState } from "react";
import { motion } from "framer-motion";
import scss from "./CalculatorPage.module.scss";
import { LIGHTING_TYPES, ROOM_TYPES } from "@/lib/utils/constants";
import {
  performCalculation,
  CalculatorInput,
  CalculatorResult,
  formatCurrency,
  formatEnergy,
  formatCO2,
  formatNumber,
  generateRecommendations,
} from "@/lib/utils/calculations";

const CalculatorPage: FC = () => {
  const [formData, setFormData] = useState<CalculatorInput>({
    area: 100,
    currentLightingType: "incandescent",
    newLightingType: "smart_led",
    numberOfLamps: 20,
    hoursPerDay: 10,
    daysPerYear: 250,
    calculationYears: 10,
  });

  const [result, setResult] = useState<CalculatorResult | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        e.target.type === "number"
          ? parseFloat(value) || 0
          : (value as keyof typeof LIGHTING_TYPES),
    }));
  };

  const handleCalculate = () => {
    setIsCalculating(true);

    // Simulate calculation delay for UX
    setTimeout(() => {
      const calculationResult = performCalculation(formData);
      setResult(calculationResult);
      setIsCalculating(false);
    }, 800);
  };

  const handleReset = () => {
    setFormData({
      area: 100,
      currentLightingType: "incandescent",
      newLightingType: "smart_led",
      numberOfLamps: 20,
      hoursPerDay: 10,
      daysPerYear: 250,
      calculationYears: 10,
    });
    setResult(null);
  };

  const handleDownloadReport = () => {
    if (!result) return;
    alert(
      "📥 Функция скачивания PDF-отчета будет доступна в следующей версии!"
    );
  };

  const recommendations = result
    ? generateRecommendations(formData, result)
    : [];

  return (
    <section className={scss.calculatorPage}>
      <div className={scss.container}>
        {/* Header */}
        <div className={scss.header}>
          <motion.div
            className={scss.badge}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span>🧮</span>
            <span>Умный калькулятор</span>
          </motion.div>

          <motion.h1
            className={scss.title}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Калькулятор энергоэффективности
          </motion.h1>

          <motion.p
            className={scss.subtitle}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Рассчитайте реальную экономию при модернизации освещения в вашем
            помещении
          </motion.p>
        </div>

        {/* Main Content */}
        <div className={scss.content}>
          {/* Form Card */}
          <div className={scss.formCard}>
            <h2 className={scss.formTitle}>
              <span>📝</span>
              Входные данные
            </h2>
            <p className={scss.formSubtitle}>
              Введите параметры вашего помещения для расчета
            </p>

            <form className={scss.form} onSubmit={(e) => e.preventDefault()}>
              {/* Area */}
              <div className={scss.formGroup}>
                <label htmlFor="area" className={scss.label}>
                  <span className={scss.labelIcon}>📐</span>
                  Площадь помещения (м²)
                </label>
                <input
                  type="number"
                  id="area"
                  name="area"
                  className={scss.input}
                  value={formData.area}
                  onChange={handleInputChange}
                  min="1"
                  placeholder="Например: 100"
                />
              </div>

              {/* Number of Lamps */}
              <div className={scss.formGroup}>
                <label htmlFor="numberOfLamps" className={scss.label}>
                  <span className={scss.labelIcon}>💡</span>
                  Количество ламп
                </label>
                <input
                  type="number"
                  id="numberOfLamps"
                  name="numberOfLamps"
                  className={scss.input}
                  value={formData.numberOfLamps}
                  onChange={handleInputChange}
                  min="1"
                  placeholder="Например: 20"
                />
              </div>

              {/* Current Lighting Type */}
              <div className={scss.formGroup}>
                <label htmlFor="currentLightingType" className={scss.label}>
                  <span className={scss.labelIcon}>🔦</span>
                  Текущий тип освещения
                </label>
                <select
                  id="currentLightingType"
                  name="currentLightingType"
                  className={scss.select}
                  value={formData.currentLightingType}
                  onChange={handleInputChange}
                >
                  {Object.entries(LIGHTING_TYPES).map(([key, value]) => (
                    <option key={key} value={key}>
                      {value.name} ({value.power}Вт)
                    </option>
                  ))}
                </select>
              </div>

              {/* New Lighting Type */}
              <div className={scss.formGroup}>
                <label htmlFor="newLightingType" className={scss.label}>
                  <span className={scss.labelIcon}>⚡</span>
                  Новый тип освещения
                </label>
                <select
                  id="newLightingType"
                  name="newLightingType"
                  className={scss.select}
                  value={formData.newLightingType}
                  onChange={handleInputChange}
                >
                  {Object.entries(LIGHTING_TYPES).map(([key, value]) => (
                    <option key={key} value={key}>
                      {value.name} ({value.power}Вт)
                    </option>
                  ))}
                </select>
              </div>

              {/* Hours per Day */}
              <div className={scss.formGroup}>
                <label htmlFor="hoursPerDay" className={scss.label}>
                  <span className={scss.labelIcon}>⏰</span>
                  Часов работы в день
                </label>
                <input
                  type="number"
                  id="hoursPerDay"
                  name="hoursPerDay"
                  className={scss.input}
                  value={formData.hoursPerDay}
                  onChange={handleInputChange}
                  min="1"
                  max="24"
                  placeholder="Например: 10"
                />
                <span className={scss.inputHint}>От 1 до 24 часов</span>
              </div>

              {/* Days per Year */}
              <div className={scss.formGroup}>
                <label htmlFor="daysPerYear" className={scss.label}>
                  <span className={scss.labelIcon}>📅</span>
                  Рабочих дней в году
                </label>
                <input
                  type="number"
                  id="daysPerYear"
                  name="daysPerYear"
                  className={scss.input}
                  value={formData.daysPerYear}
                  onChange={handleInputChange}
                  min="1"
                  max="365"
                  placeholder="Например: 250"
                />
                <span className={scss.inputHint}>От 1 до 365 дней</span>
              </div>

              {/* Calculation Years */}
              <div className={scss.formGroup}>
                <label htmlFor="calculationYears" className={scss.label}>
                  <span className={scss.labelIcon}>📊</span>
                  Период расчета (лет)
                </label>
                <input
                  type="number"
                  id="calculationYears"
                  name="calculationYears"
                  className={scss.input}
                  value={formData.calculationYears}
                  onChange={handleInputChange}
                  min="1"
                  max="30"
                  placeholder="Например: 10"
                />
                <span className={scss.inputHint}>От 1 до 30 лет</span>
              </div>

              {/* Buttons */}
              <div className={scss.buttonGroup}>
                <motion.button
                  type="button"
                  className={scss.calculateButton}
                  onClick={handleCalculate}
                  disabled={isCalculating}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isCalculating ? (
                    <>
                      <div className={scss.spinner} />
                      Расчет...
                    </>
                  ) : (
                    <>
                      <span>🧮</span>
                      Рассчитать
                    </>
                  )}
                </motion.button>

                <button
                  type="button"
                  className={scss.resetButton}
                  onClick={handleReset}
                >
                  Сбросить
                </button>
              </div>
            </form>
          </div>

          {/* Results Card */}
          <div className={scss.resultsCard}>
            <h2 className={scss.resultsTitle}>
              <span>📈</span>
              Результаты расчета
            </h2>
            <p className={scss.resultsSubtitle}>
              Детальный анализ экономии и окупаемости
            </p>

            {!result ? (
              <div className={scss.emptyState}>
                <div className={scss.emptyIcon}>📊</div>
                <p>Заполните форму и нажмите "Рассчитать"</p>
              </div>
            ) : (
              <motion.div
                className={scss.resultsContent}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                {/* Stats Grid */}
                <div className={scss.statsGrid}>
                  <motion.div
                    className={scss.statCard}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <div className={scss.statLabel}>Годовая экономия</div>
                    <div className={scss.statValue}>
                      <span style={{ color: "#10b981" }}>
                        {formatCurrency(result.savings.costAnnual)}
                      </span>
                    </div>
                    <div className={`${scss.statChange} ${scss.positive}`}>
                      -{result.savings.consumptionPercent}%
                    </div>
                  </motion.div>

                  <motion.div
                    className={scss.statCard}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <div className={scss.statLabel}>
                      Экономия за {formData.calculationYears} лет
                    </div>
                    <div className={scss.statValue}>
                      <span style={{ color: "#3b82f6" }}>
                        {formatCurrency(result.savings.costTotal)}
                      </span>
                    </div>
                  </motion.div>

                  <motion.div
                    className={scss.statCard}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <div className={scss.statLabel}>Сокращение CO₂</div>
                    <div className={scss.statValue}>
                      <span style={{ color: "#22c55e" }}>
                        {formatCO2(result.savings.co2)}
                      </span>
                    </div>
                    <div className={`${scss.statChange} ${scss.positive}`}>
                      в год
                    </div>
                  </motion.div>

                  <motion.div
                    className={scss.statCard}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <div className={scss.statLabel}>Срок окупаемости</div>
                    <div className={scss.statValue}>
                      <span style={{ color: "#f59e0b" }}>
                        {result.investment.paybackYears}
                      </span>
                    </div>
                    <div className={`${scss.statChange} ${scss.positive}`}>
                      лет
                    </div>
                  </motion.div>
                </div>

                {/* Comparison Section */}
                <motion.div
                  className={scss.comparisonSection}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <h3 className={scss.comparisonTitle}>
                    Сравнение "до" и "после"
                  </h3>
                  <div className={scss.comparisonBars}>
                    <div className={scss.comparisonItem}>
                      <div className={scss.comparisonLabel}>
                        <span>Потребление энергии</span>
                        <span>
                          {formatEnergy(result.current.consumption)} →{" "}
                          {formatEnergy(result.new.consumption)}
                        </span>
                      </div>
                      <div className={scss.comparisonBar}>
                        <div
                          className={scss.comparisonFill}
                          style={{
                            width: `${
                              (result.new.consumption /
                                result.current.consumption) *
                              100
                            }%`,
                          }}
                        />
                      </div>
                    </div>

                    <div className={scss.comparisonItem}>
                      <div className={scss.comparisonLabel}>
                        <span>Годовые затраты</span>
                        <span>
                          {formatCurrency(result.current.cost)} →{" "}
                          {formatCurrency(result.new.cost)}
                        </span>
                      </div>
                      <div className={scss.comparisonBar}>
                        <div
                          className={scss.comparisonFill}
                          style={{
                            width: `${
                              (result.new.cost / result.current.cost) * 100
                            }%`,
                            background:
                              "linear-gradient(90deg, #10b981, #22c55e)",
                          }}
                        />
                      </div>
                    </div>

                    <div className={scss.comparisonItem}>
                      <div className={scss.comparisonLabel}>
                        <span>Выбросы CO₂</span>
                        <span>
                          {formatCO2(result.current.co2)} →{" "}
                          {formatCO2(result.new.co2)}
                        </span>
                      </div>
                      <div className={scss.comparisonBar}>
                        <div
                          className={scss.comparisonFill}
                          style={{
                            width: `${
                              (result.new.co2 / result.current.co2) * 100
                            }%`,
                            background:
                              "linear-gradient(90deg, #22c55e, #16a34a)",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Investment Section */}
                <motion.div
                  className={scss.investmentSection}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <h3 className={scss.investmentTitle}>💰 Инвестиции</h3>
                  <div className={scss.investmentGrid}>
                    <div className={scss.investmentItem}>
                      <div className={scss.investmentLabel}>
                        Требуемые инвестиции
                      </div>
                      <div className={scss.investmentValue}>
                        {formatCurrency(result.investment.cost)}
                      </div>
                    </div>
                    <div className={scss.investmentItem}>
                      <div className={scss.investmentLabel}>
                        Срок окупаемости
                      </div>
                      <div className={scss.investmentValue}>
                        {result.investment.paybackYears} лет
                      </div>
                    </div>
                    <div className={scss.investmentItem}>
                      <div className={scss.investmentLabel}>NPV</div>
                      <div className={scss.investmentValue}>
                        {formatCurrency(result.investment.npv)}
                      </div>
                    </div>
                    <div className={scss.investmentItem}>
                      <div className={scss.investmentLabel}>ROI</div>
                      <div className={scss.investmentValue}>
                        {result.investment.roi.toFixed(1)}%
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Recommendation */}
                <motion.div
                  className={scss.recommendationBox}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                >
                  <h3 className={scss.recommendationTitle}>
                    <span>💡</span>
                    Рекомендация
                  </h3>
                  <p className={scss.recommendationText}>
                    {result.recommendation}
                  </p>
                  {recommendations.length > 0 && (
                    <ul
                      style={{
                        marginTop: "16px",
                        paddingLeft: "20px",
                        lineHeight: "1.8",
                      }}
                    >
                      {recommendations.map((rec, index) => (
                        <li key={index}>{rec}</li>
                      ))}
                    </ul>
                  )}
                </motion.div>

                {/* Action Buttons */}
                <div className={scss.actionButtons}>
                  <button
                    className={`${scss.actionButton} ${scss.primaryAction}`}
                    onClick={handleDownloadReport}
                  >
                    <span>📥</span>
                    Скачать отчет PDF
                  </button>
                  <button
                    className={`${scss.actionButton} ${scss.secondaryAction}`}
                    onClick={handleReset}
                  >
                    <span>🔄</span>
                    Новый расчет
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CalculatorPage;
