import {
  ALL_CATEGORIES,
  createDemoHabits,
  createDemoTransactions,
  EXPENSE_CATEGORIES,
  STORAGE_KEYS,
  TRANSACTION_TYPES,
} from '../constants/financeConfig';

export function loadTransactions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
    if (!raw) return createDemoTransactions();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : createDemoTransactions();
  } catch {
    return createDemoTransactions();
  }
}

export function saveTransactions(transactions) {
  try {
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
  } catch {
    // Ігноруємо помилку квоти сховища у приватному режимі
  }
}

export function loadHabits() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HABITS);
    if (!raw) return createDemoHabits();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : createDemoHabits();
  } catch {
    return createDemoHabits();
  }
}

export function saveHabits(habits) {
  try {
    localStorage.setItem(STORAGE_KEYS.HABITS, JSON.stringify(habits));
  } catch {
    // Ігноруємо помилку квоти сховища у приватному режимі
  }
}

export function calculateFinanceSummary(transactions) {
  let totalIncome = 0;
  let totalExpense = 0;

  transactions.forEach((tx) => {
    if (tx.type === TRANSACTION_TYPES.INCOME) {
      totalIncome += tx.amount;
    } else {
      totalExpense += tx.amount;
    }
  });

  return {
    totalIncome,
    totalExpense,
    balance: totalIncome - totalExpense,
  };
}

export function calculateExpenseBreakdown(transactions) {
  const expenseMap = new Map();
  let totalExpense = 0;

  transactions.forEach((tx) => {
    if (tx.type !== TRANSACTION_TYPES.EXPENSE) return;
    totalExpense += tx.amount;
    expenseMap.set(tx.category, (expenseMap.get(tx.category) || 0) + tx.amount);
  });

  return EXPENSE_CATEGORIES.map((cat) => {
    const amount = expenseMap.get(cat.id) || 0;
    const percentage = totalExpense > 0 ? Math.round((amount / totalExpense) * 100) : 0;
    return {
      ...cat,
      amount,
      percentage,
    };
  }).filter((item) => item.amount > 0);
}

export function getCategoryMeta(categoryId) {
  return (
    ALL_CATEGORIES.find((item) => item.id === categoryId) || {
      id: categoryId,
      label: 'Інше',
      color: '#a78bfa',
    }
  );
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('uk-UA', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function addTransactionItem(transactions, payload) {
  const newTx = {
    id: `tx-${Date.now()}`,
    title: payload.title.trim(),
    amount: Number(payload.amount),
    type: payload.type,
    category: payload.category,
    date: payload.date,
  };
  return [newTx, ...transactions];
}

export function removeTransactionItem(transactions, id) {
  return transactions.filter((tx) => tx.id !== id);
}

export function filterTransactionsList(transactions, typeFilter, categoryFilter) {
  return transactions.filter((tx) => {
    const matchesType = typeFilter === 'all' || tx.type === typeFilter;
    const matchesCategory = categoryFilter === 'all' || tx.category === categoryFilter;
    return matchesType && matchesCategory;
  });
}

export function addHabitItem(habits, title) {
  const newHabit = {
    id: `hb-${Date.now()}`,
    title: title.trim(),
    streak: 1,
    completedToday: true,
  };
  return [newHabit, ...habits];
}

export function toggleHabitItem(habits, id) {
  return habits.map((habit) => {
    if (habit.id !== id) return habit;
    const nextCompleted = !habit.completedToday;
    return {
      ...habit,
      completedToday: nextCompleted,
      streak: nextCompleted ? habit.streak + 1 : Math.max(0, habit.streak - 1),
    };
  });
}

export function removeHabitItem(habits, id) {
  return habits.filter((habit) => habit.id !== id);
}
