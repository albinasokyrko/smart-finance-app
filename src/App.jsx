import { useCallback, useEffect, useState } from 'react';
import Dashboard from './components/Dashboard/Dashboard';
import Habits from './components/Habits/Habits';
import Header from './components/Header/Header';
import Transactions from './components/Transactions/Transactions';
import { createDemoHabits, createDemoTransactions } from './constants/financeConfig';
import {
  addHabitItem,
  addTransactionItem,
  loadHabits,
  loadTransactions,
  removeHabitItem,
  removeTransactionItem,
  saveHabits,
  saveTransactions,
  toggleHabitItem,
} from './utils/storage';
import styles from './App.module.css';

export default function App() {
  const [transactions, setTransactions] = useState(loadTransactions);
  const [habits, setHabits] = useState(loadHabits);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    saveTransactions(transactions);
  }, [transactions]);

  useEffect(() => {
    saveHabits(habits);
  }, [habits]);

  const handleAddTransaction = useCallback((payload) => {
    setTransactions((prev) => addTransactionItem(prev, payload));
  }, []);

  const handleDeleteTransaction = useCallback((id) => {
    setTransactions((prev) => removeTransactionItem(prev, id));
  }, []);

  const handleAddHabit = useCallback((title) => {
    setHabits((prev) => addHabitItem(prev, title));
  }, []);

  const handleToggleHabit = useCallback((id) => {
    setHabits((prev) => toggleHabitItem(prev, id));
  }, []);

  const handleDeleteHabit = useCallback((id) => {
    setHabits((prev) => removeHabitItem(prev, id));
  }, []);

  const handleResetDemo = useCallback(() => {
    setTransactions(createDemoTransactions());
    setHabits(createDemoHabits());
  }, []);

  const showDashboard = activeTab === 'all';
  const showTransactions = activeTab === 'all' || activeTab === 'transactions';
  const showHabits = activeTab === 'all' || activeTab === 'habits';

  return (
    <div className={styles.pageViewport}>
      <div className={styles.appFrame}>
        {/* Верхня лавандово-рожева неонова сфера та нижнє синє сяйво */}
        <div className={styles.topHorizonGlow} aria-hidden="true" />
        <div className={styles.bottomOrbGlow} aria-hidden="true" />

        <Header
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onResetDemo={handleResetDemo}
        />

        <main className={styles.mainContent}>
          {showDashboard && <Dashboard transactions={transactions} />}

          <div
            className={`${styles.workspaceGrid} ${
              activeTab !== 'all' ? styles.workspaceSingle : ''
            }`}
          >
            {showTransactions && (
              <Transactions
                transactions={transactions}
                onAddTransaction={handleAddTransaction}
                onDeleteTransaction={handleDeleteTransaction}
              />
            )}

            {showHabits && (
              <Habits
                habits={habits}
                onAddHabit={handleAddHabit}
                onToggleHabit={handleToggleHabit}
                onDeleteHabit={handleDeleteHabit}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
