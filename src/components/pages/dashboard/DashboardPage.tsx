"use client";

import { FC, useState, useEffect } from "react";
import { motion } from "framer-motion";
import scss from "./DashboardPage.module.scss";
import {
  generateDashboardData,
  DashboardData,
  formatDate,
} from "@/lib/utils/dashboardData";
import { formatEnergy, formatCO2 } from "@/lib/utils/calculations";

const DashboardPage: FC = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<string>("");

  // Функция обновления данных
  const refreshData = () => {
    setIsLoading(true);
    setTimeout(() => {
      const newData = generateDashboardData();
      setData(newData);
      setLastUpdate(formatDate(newData.timestamp));
      setIsLoading(false);
    }, 500);
  };

  // Инициализация и автообновление каждые 5 секунд
  useEffect(() => {
    refreshData();

    const interval = setInterval(() => {
      refreshData();
    }, 5000); // обновление каждые 5 секунд

    return () => clearInterval(interval);
  }, []);

  if (isLoading && !data) {
    return (
      <section className={scss.dashboardPage}>
        <div className={scss.container}>
          <div className={scss.loading}>
            <div className={scss.spinner} />
            <p>Загрузка данных мониторинга...</p>
          </div>
        </div>
      </section>
    );
  }

  if (!data) return null;

  // Подсчет критических алертов
  const criticalAlerts = data.alerts.filter(
    (a) => a.type === "critical"
  ).length;
  const warningAlerts = data.alerts.filter((a) => a.type === "warning").length;

  return (
    <section className={scss.dashboardPage}>
      <div className={scss.container}>
        {/* Header */}
        <div className={scss.header}>
          <div className={scss.headerTop}>
            <div className={scss.headerLeft}>
              <motion.div
                className={scss.badge}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <span>📊</span>
                <span>Live Monitoring</span>
              </motion.div>
              <motion.h1
                className={scss.title}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                Дашборд мониторинга
              </motion.h1>
            </div>

            <div className={scss.headerRight}>
              <div className={scss.lastUpdate}>
                <span className={scss.updateIcon}>🔄</span>
                <span>{lastUpdate}</span>
              </div>
              <button className={scss.refreshButton} onClick={refreshData}>
                <span>♻️</span>
                Обновить
              </button>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className={scss.statsOverview}>
          <motion.div
            className={scss.statCard}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className={scss.statHeader}>
              <div className={`${scss.statIcon} ${scss.energy}`}>⚡</div>
              <div className={`${scss.statTrend} ${scss.down}`}>
                <span>↓</span>
                <span>-{data.totalSavings.toFixed(1)}%</span>
              </div>
            </div>
            <div className={scss.statLabel}>Текущее потребление</div>
            <div className={scss.statValue}>
              {data.totalConsumption.toFixed(1)}
              <span className={scss.statUnit}>кВт</span>
            </div>
          </motion.div>

          <motion.div
            className={scss.statCard}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className={scss.statHeader}>
              <div className={`${scss.statIcon} ${scss.savings}`}>💰</div>
              <div className={`${scss.statTrend} ${scss.up}`}>
                <span>↑</span>
                <span>+{data.totalSavings.toFixed(1)}%</span>
              </div>
            </div>
            <div className={scss.statLabel}>Экономия сегодня</div>
            <div className={scss.statValue}>
              {Math.round(
                data.totalConsumption * 24 * 2.5 * (data.totalSavings / 100)
              ).toLocaleString()}
              <span className={scss.statUnit}>сом</span>
            </div>
          </motion.div>

          <motion.div
            className={scss.statCard}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className={scss.statHeader}>
              <div className={`${scss.statIcon} ${scss.co2}`}>🌱</div>
              <div className={`${scss.statTrend} ${scss.down}`}>
                <span>↓</span>
                <span>-15%</span>
              </div>
            </div>
            <div className={scss.statLabel}>Сокращение CO₂</div>
            <div className={scss.statValue}>
              {data.totalCO2Reduction}
              <span className={scss.statUnit}>кг/день</span>
            </div>
          </motion.div>

          <motion.div
            className={scss.statCard}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className={scss.statHeader}>
              <div className={`${scss.statIcon} ${scss.alerts}`}>⚠️</div>
              {criticalAlerts > 0 && (
                <div className={`${scss.statTrend} ${scss.up}`}>
                  <span>!</span>
                  <span>{criticalAlerts} критич.</span>
                </div>
              )}
            </div>
            <div className={scss.statLabel}>Уведомления</div>
            <div className={scss.statValue}>
              {data.alerts.length}
              <span className={scss.statUnit}>всего</span>
            </div>
          </motion.div>
        </div>

        {/* Main Content */}
        <div className={scss.mainContent}>
          {/* Buildings Grid */}
          <div className={scss.buildingsGrid}>
            {data.buildings.map((building, index) => (
              <motion.div
                key={building.id}
                className={scss.buildingCard}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <div className={scss.buildingHeader}>
                  <h3 className={scss.buildingName}>{building.name}</h3>
                  <div
                    className={`${scss.buildingStatus} ${
                      scss[building.status]
                    }`}
                  >
                    {building.status === "excellent" && "Отлично"}
                    {building.status === "good" && "Хорошо"}
                    {building.status === "warning" && "Внимание"}
                    {building.status === "critical" && "Критично"}
                  </div>
                </div>

                <div className={scss.buildingMetrics}>
                  <div className={scss.metric}>
                    <div className={scss.metricLabel}>Потребление</div>
                    <div className={scss.metricValue}>
                      {building.currentConsumption} кВт
                    </div>
                  </div>

                  <div className={scss.metric}>
                    <div className={scss.metricLabel}>Температура</div>
                    <div className={scss.metricValue}>
                      {building.temperature}°C
                    </div>
                  </div>

                  <div className={scss.metric}>
                    <div className={scss.metricLabel}>Занятость</div>
                    <div className={scss.metricValue}>
                      {building.occupancy}%
                    </div>
                  </div>

                  <div className={scss.metric}>
                    <div className={scss.metricLabel}>CO₂ сегодня</div>
                    <div className={scss.metricValue}>
                      {building.co2Today} кг
                    </div>
                  </div>
                </div>

                <div className={scss.buildingProgress}>
                  <div className={scss.progressLabel}>
                    <span>Эффективность</span>
                    <span>{building.efficiency}%</span>
                  </div>
                  <div className={scss.progressBar}>
                    <motion.div
                      className={scss.progressFill}
                      initial={{ width: 0 }}
                      animate={{ width: `${building.efficiency}%` }}
                      transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                      style={{
                        background:
                          building.efficiency >= 90
                            ? "linear-gradient(90deg, #10b981, #22c55e)"
                            : building.efficiency >= 75
                            ? "linear-gradient(90deg, #3b82f6, #60a5fa)"
                            : building.efficiency >= 60
                            ? "linear-gradient(90deg, #f59e0b, #fbbf24)"
                            : "linear-gradient(90deg, #ef4444, #f87171)",
                      }}
                    />
                  </div>
                </div>

                {building.alerts.length > 0 && (
                  <div
                    style={{
                      marginTop: "12px",
                      fontSize: "0.85rem",
                      color: "#f59e0b",
                    }}
                  >
                    ⚠️ {building.alerts.length} уведомлений
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Alerts Panel */}
          <motion.div
            className={scss.alertsPanel}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <div className={scss.alertsPanelHeader}>
              <h3 className={scss.alertsTitle}>
                <span>🔔</span>
                Уведомления
              </h3>
              {data.alerts.length > 0 && (
                <div className={scss.alertsBadge}>{data.alerts.length}</div>
              )}
            </div>

            {data.alerts.length === 0 ? (
              <div className={scss.emptyAlerts}>
                <div className={scss.emptyIcon}>✅</div>
                <p>Нет активных уведомлений</p>
              </div>
            ) : (
              <div className={scss.alertsList}>
                {data.alerts.map((alert) => (
                  <motion.div
                    key={alert.id}
                    className={`${scss.alertItem} ${scss[alert.type]}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className={scss.alertContent}>
                      <div className={scss.alertIcon}>
                        {alert.type === "critical" && "🚨"}
                        {alert.type === "warning" && "⚠️"}
                        {alert.type === "info" && "ℹ️"}
                      </div>
                      <div className={scss.alertText}>
                        <div className={scss.alertMessage}>{alert.message}</div>
                        <div className={scss.alertTime}>
                          {formatDate(alert.timestamp)}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DashboardPage;
