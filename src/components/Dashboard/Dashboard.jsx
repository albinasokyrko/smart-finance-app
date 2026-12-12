import { useState } from 'react';
import { MONTHLY_BUDGET_LIMIT } from '../../constants/financeConfig';
import {
  calculateExpenseBreakdown,
  calculateFinanceSummary,
  formatCurrency,
} from '../../utils/storage';
import styles from './Dashboard.module.css';

export default function Dashboard({ transactions }) {
  const [isBalanceHidden, setIsBalanceHidden] = useState(false);

  const { totalIncome, totalExpense, balance } = calculateFinanceSummary(transactions);
  const breakdown = calculateExpenseBreakdown(transactions);

  const budgetUsagePercent = Math.min(
    100,
    Math.round((totalExpense / MONTHLY_BUDGET_LIMIT) * 100)
  );
  const remainingBudget = Math.max(0, MONTHLY_BUDGET_LIMIT - totalExpense);

  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const chartSegments = breakdown.reduce((acc, item) => {
    const previousOffset = acc.at(-1)?.nextOffset ?? 0;
    const segmentLength = (item.percentage / 100) * circumference;

    return [
      ...acc,
      {
        id: item.id,
        color: item.color,
        dashArray: `${Math.max(0, segmentLength - 3)} ${circumference}`,
        dashOffset: -previousOffset,
        nextOffset: previousOffset + segmentLength,
      },
    ];
  }, []);

  return (
    <section className={styles.dashboardSection} aria-label="Фінансовий огляд">
      <div className={styles.heroBlock}>
        <h1 className={styles.heroTitle}>
          Візьміть фінанси
          <br />
          <span className={styles.heroTitleAccent}>під контроль</span>
        </h1>
        <p className={styles.heroSubtitle}>
          Відстежуйте баланс, витрати за категоріями та щоденні фінансові звички
        </p>
      </div>

      <div className={styles.balanceCardWrapper}>
        <div className={styles.balanceCard}>
          <div className={styles.balanceHeader}>
            <span className={styles.balanceLabel}>Загальний баланс</span>
            <button
              type="button"
              className={styles.eyeBtn}
              onClick={() => setIsBalanceHidden((prev) => !prev)}
              aria-label={isBalanceHidden ? 'Показати баланс' : 'Приховати баланс'}
              title={isBalanceHidden ? 'Показати баланс' : 'Приховати баланс'}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true">
                <path
                  d="M2 12C3.8 7.6 7.6 5 12 5C16.4 5 20.2 7.6 22 12C20.2 16.4 16.4 19 12 19C7.6 19 3.8 16.4 2 12Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </button>
          </div>

          <div className={styles.balanceAmount}>
            {isBalanceHidden ? '•••••• ₴' : `${formatCurrency(balance)} ₴`}
          </div>

          <div className={styles.metricsRow}>
            <div className={styles.metricItem}>
              <span className={styles.metricLabel}>Доходи</span>
              <span className={styles.incomeValue}>
                {isBalanceHidden ? '•••• ₴' : `+${formatCurrency(totalIncome)} ₴`}
              </span>
            </div>
            <div className={styles.metricDivider} aria-hidden="true" />
            <div className={styles.metricItem}>
              <span className={styles.metricLabel}>Витрати</span>
              <span className={styles.expenseValue}>
                {isBalanceHidden ? '•••• ₴' : `-${formatCurrency(totalExpense)} ₴`}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.analyticsGrid}>
        <div className={styles.glassCard}>
          <div className={styles.cardTopRow}>
            <h2 className={styles.cardTitle}>Звіт витрат</h2>
            <span className={styles.cardPill}>За категоріями</span>
          </div>

          <div className={styles.donutLayout}>
            <div className={styles.donutChartBox}>
              <svg viewBox="0 0 112 112" className={styles.donutSvg} aria-hidden="true">
                <circle
                  cx="56"
                  cy="56"
                  r={radius}
                  fill="none"
                  stroke="rgb(255 255 255 / 8%)"
                  strokeWidth="10"
                />
                {chartSegments.map((segment) => (
                  <circle
                    key={segment.id}
                    cx="56"
                    cy="56"
                    r={radius}
                    fill="none"
                    stroke={segment.color}
                    strokeWidth="10"
                    strokeDasharray={segment.dashArray}
                    strokeDashoffset={segment.dashOffset}
                    strokeLinecap="round"
                    transform="rotate(-90 56 56)"
                  />
                ))}
              </svg>
              <div className={styles.donutCenter}>
                <span className={styles.donutCenterLabel}>Витрачено</span>
                <span className={styles.donutCenterValue}>
                  {isBalanceHidden ? '•••' : `${Math.round(totalExpense)} ₴`}
                </span>
              </div>
            </div>

            <ul className={styles.legendList}>
              {breakdown.length === 0 ? (
                <li className={styles.emptyLegend}>Витрат ще немає</li>
              ) : (
                breakdown.map((item) => (
                  <li key={item.id} className={styles.legendItem}>
                    <span className={styles.legendLeft}>
                      <span
                        className={styles.legendDot}
                        style={{ backgroundColor: item.color }}
                      />
                      <span className={styles.legendName}>{item.label}</span>
                    </span>
                    <span className={styles.legendPercent}>{item.percentage}%</span>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>

        <div className={styles.glassCard}>
          <div className={styles.cardTopRow}>
            <h2 className={styles.cardTitle}>Місячний бюджет</h2>
            <span className={styles.cardPill}>{budgetUsagePercent}% використано</span>
          </div>

          <p className={styles.budgetSubtext}>
            Залишок безпечного ліміту на поточний місяць:
          </p>

          <div className={styles.budgetAmount}>
            {isBalanceHidden ? '•••••• ₴' : `${formatCurrency(remainingBudget)} ₴`}
          </div>

          <div
            className={styles.progressTrack}
            role="progressbar"
            aria-valuenow={budgetUsagePercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Використання місячного бюджету"
          >
            <div
              className={styles.progressFill}
              style={{ width: `${budgetUsagePercent}%` }}
            />
          </div>

          <div className={styles.budgetFooter}>
            <span>Ліміт: {formatCurrency(MONTHLY_BUDGET_LIMIT)} ₴</span>
            <span>Витрати: {formatCurrency(totalExpense)} ₴</span>
          </div>
        </div>
      </div>
    </section>
  );
}
