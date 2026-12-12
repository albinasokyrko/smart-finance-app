export const STORAGE_KEYS = {
  TRANSACTIONS: 'smart_finance_mvp_transactions_v1',
  HABITS: 'smart_finance_mvp_habits_v1',
};

export const MONTHLY_BUDGET_LIMIT = 15000;

export const TRANSACTION_TYPES = {
  INCOME: 'income',
  EXPENSE: 'expense',
};

export const EXPENSE_CATEGORIES = [
  { id: 'food', label: 'Продукти та кафе', color: '#e879f9' },
  { id: 'transport', label: 'Транспорт', color: '#60a5fa' },
  { id: 'housing', label: 'Житло та зв’язок', color: '#a78bfa' },
  { id: 'subscriptions', label: 'Підписки та сервіси', color: '#38bdf8' },
  { id: 'leisure', label: 'Дозвілля та навчання', color: '#f472b6' },
];

export const INCOME_CATEGORIES = [
  { id: 'salary', label: 'Стипендія / Зарплата', color: '#34d399' },
  { id: 'freelance', label: 'Фриланс та проєкти', color: '#60a5fa' },
  { id: 'gift', label: 'Подарунки та кешбек', color: '#c084fc' },
];

export const ALL_CATEGORIES = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];

export function getTodayISO() {
  return new Date().toISOString().slice(0, 10);
}

export function createDemoTransactions() {
  const today = getTodayISO();
  return [
    {
      id: 'tx-1',
      title: 'Стипендія та стажування',
      amount: 14500,
      type: TRANSACTION_TYPES.INCOME,
      category: 'salary',
      date: today,
    },
    {
      id: 'tx-2',
      title: 'Продукти в Сільпо',
      amount: 1480,
      type: TRANSACTION_TYPES.EXPENSE,
      category: 'food',
      date: today,
    },
    {
      id: 'tx-3',
      title: 'Проїзний та таксі',
      amount: 640,
      type: TRANSACTION_TYPES.EXPENSE,
      category: 'transport',
      date: today,
    },
    {
      id: 'tx-4',
      title: 'Оренда та інтернет',
      amount: 4200,
      type: TRANSACTION_TYPES.EXPENSE,
      category: 'housing',
      date: today,
    },
    {
      id: 'tx-5',
      title: 'Підписка Spotify & iCloud',
      amount: 390,
      type: TRANSACTION_TYPES.EXPENSE,
      category: 'subscriptions',
      date: today,
    },
    {
      id: 'tx-6',
      title: 'Фриланс: верстка лендінгу',
      amount: 3800,
      type: TRANSACTION_TYPES.INCOME,
      category: 'freelance',
      date: today,
    },
    {
      id: 'tx-7',
      title: 'Книги та кава з командою',
      amount: 920,
      type: TRANSACTION_TYPES.EXPENSE,
      category: 'leisure',
      date: today,
    },
  ];
}

export function createDemoHabits() {
  return [
    {
      id: 'hb-1',
      title: 'День без спонтанних покупок',
      streak: 6,
      completedToday: true,
    },
    {
      id: 'hb-2',
      title: 'Записати всі витрати до 21:00',
      streak: 11,
      completedToday: true,
    },
    {
      id: 'hb-3',
      title: 'Відкласти 10% у фінансову подушку',
      streak: 4,
      completedToday: false,
    },
    {
      id: 'hb-4',
      title: 'Кава вдома замість кав’ярні',
      streak: 3,
      completedToday: false,
    },
  ];
}
