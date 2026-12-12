import { useState } from 'react';
import {
  ALL_CATEGORIES,
  EXPENSE_CATEGORIES,
  getTodayISO,
  INCOME_CATEGORIES,
  TRANSACTION_TYPES,
} from '../../constants/financeConfig';
import {
  filterTransactionsList,
  formatCurrency,
  getCategoryMeta,
} from '../../utils/storage';
import styles from './Transactions.module.css';

export default function Transactions({ transactions, onAddTransaction, onDeleteTransaction }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState(TRANSACTION_TYPES.EXPENSE);
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0].id);
  const [date, setDate] = useState(getTodayISO);
  const [error, setError] = useState('');

  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const availableCategories =
    type === TRANSACTION_TYPES.EXPENSE ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  const handleTypeChange = (nextType) => {
    setType(nextType);
    const defaultCategory =
      nextType === TRANSACTION_TYPES.EXPENSE
        ? EXPENSE_CATEGORIES[0].id
        : INCOME_CATEGORIES[0].id;
    setCategory(defaultCategory);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const numericAmount = Number(amount);

    if (!title.trim()) {
      setError('Введіть назву транзакції.');
      return;
    }
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError('Сума має бути більшою за 0.');
      return;
    }

    setError('');
    onAddTransaction({
      title,
      amount: numericAmount,
      type,
      category,
      date: date || getTodayISO(),
    });

    setTitle('');
    setAmount('');
  };

  const visibleTransactions = filterTransactionsList(
    transactions,
    typeFilter,
    categoryFilter
  );

  return (
    <section className={styles.card} aria-label="Управління транзакціями">
      <div className={styles.headerRow}>
        <div>
          <h2 className={styles.title}>Транзакції</h2>
          <p className={styles.subtitle}>Додавання та фільтрація доходів і витрат</p>
        </div>

        <div className={styles.filterGroup}>
          <button
            type="button"
            className={`${styles.filterPill} ${typeFilter === 'all' ? styles.filterPillActive : ''}`}
            onClick={() => setTypeFilter('all')}
          >
            Усі
          </button>
          <button
            type="button"
            className={`${styles.filterPill} ${typeFilter === TRANSACTION_TYPES.EXPENSE ? styles.filterPillActive : ''}`}
            onClick={() => setTypeFilter(TRANSACTION_TYPES.EXPENSE)}
          >
            Витрати
          </button>
          <button
            type="button"
            className={`${styles.filterPill} ${typeFilter === TRANSACTION_TYPES.INCOME ? styles.filterPillActive : ''}`}
            onClick={() => setTypeFilter(TRANSACTION_TYPES.INCOME)}
          >
            Доходи
          </button>
        </div>
      </div>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.typeSwitch}>
          <button
            type="button"
            className={`${styles.typeBtn} ${type === TRANSACTION_TYPES.EXPENSE ? styles.typeExpenseActive : ''}`}
            onClick={() => handleTypeChange(TRANSACTION_TYPES.EXPENSE)}
          >
            − Витрата
          </button>
          <button
            type="button"
            className={`${styles.typeBtn} ${type === TRANSACTION_TYPES.INCOME ? styles.typeIncomeActive : ''}`}
            onClick={() => handleTypeChange(TRANSACTION_TYPES.INCOME)}
          >
            + Дохід
          </button>
        </div>

        <div className={styles.inputsGrid}>
          <div className={styles.field}>
            <label htmlFor="tx-title" className={styles.srOnly}>
              Назва операції
            </label>
            <input
              id="tx-title"
              type="text"
              className={styles.input}
              placeholder="Назва (напр. Кава або Стипендія)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="tx-amount" className={styles.srOnly}>
              Сума у гривнях
            </label>
            <input
              id="tx-amount"
              type="number"
              min="0.01"
              step="0.01"
              className={styles.input}
              placeholder="Сума, ₴"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="tx-category" className={styles.srOnly}>
              Категорія
            </label>
            <select
              id="tx-category"
              className={styles.select}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {availableCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor="tx-date" className={styles.srOnly}>
              Дата операції
            </label>
            <input
              id="tx-date"
              type="date"
              className={styles.input}
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
        </div>

        <div className={styles.formFooter}>
          <div className={styles.categoryFilterBox}>
            <label htmlFor="filter-category" className={styles.filterLabel}>
              Категорія:
            </label>
            <select
              id="filter-category"
              className={styles.miniSelect}
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="all">Усі категорії</option>
              {ALL_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className={styles.submitBtn}>
            Додати операцію
          </button>
        </div>

        {error && (
          <p className={styles.errorText} role="alert">
            {error}
          </p>
        )}
      </form>

      <ul className={styles.list}>
        {visibleTransactions.length === 0 ? (
          <li className={styles.emptyState}>
            За обраними фільтрами транзакцій не знайдено.
          </li>
        ) : (
          visibleTransactions.map((tx) => {
            const catMeta = getCategoryMeta(tx.category);
            const isIncome = tx.type === TRANSACTION_TYPES.INCOME;

            return (
              <li key={tx.id} className={styles.item}>
                <div className={styles.itemLeft}>
                  <span
                    className={styles.categoryIndicator}
                    style={{ backgroundColor: catMeta.color }}
                    aria-hidden="true"
                  />
                  <div className={styles.itemInfo}>
                    <span className={styles.itemTitle}>{tx.title}</span>
                    <span className={styles.itemMeta}>
                      {catMeta.label} • {tx.date}
                    </span>
                  </div>
                </div>

                <div className={styles.itemRight}>
                  <span className={isIncome ? styles.amountIncome : styles.amountExpense}>
                    {isIncome ? '+' : '−'}
                    {formatCurrency(tx.amount)} ₴
                  </span>
                  <button
                    type="button"
                    className={styles.deleteBtn}
                    onClick={() => onDeleteTransaction(tx.id)}
                    aria-label={`Видалити транзакцію ${tx.title}`}
                  >
                    ×
                  </button>
                </div>
              </li>
            );
          })
        )}
      </ul>
    </section>
  );
}
