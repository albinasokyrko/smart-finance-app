import { useState } from 'react';
import styles from './Habits.module.css';

export default function Habits({ habits, onAddHabit, onToggleHabit, onDeleteHabit }) {
  const [newHabitTitle, setNewHabitTitle] = useState('');

  const completedCount = habits.filter((habit) => habit.completedToday).length;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!newHabitTitle.trim()) return;
    onAddHabit(newHabitTitle);
    setNewHabitTitle('');
  };

  return (
    <aside className={styles.card} aria-label="Трекер фінансових звичок">
      <div className={styles.headerRow}>
        <div>
          <h2 className={styles.title}>Фінансові звички</h2>
          <p className={styles.subtitle}>Щоденна дисципліна та серії днів</p>
        </div>
        <span className={styles.counterBadge}>
          {completedCount} / {habits.length} сьогодні
        </span>
      </div>

      <form className={styles.addForm} onSubmit={handleSubmit}>
        <label htmlFor="habit-input" className={styles.srOnly}>
          Нова фінансова звичка
        </label>
        <input
          id="habit-input"
          type="text"
          className={styles.input}
          placeholder="Нова звичка (напр. Без кави на винос)..."
          value={newHabitTitle}
          onChange={(e) => setNewHabitTitle(e.target.value)}
        />
        <button type="submit" className={styles.addBtn} aria-label="Додати звичку">
          +
        </button>
      </form>

      <ul className={styles.list}>
        {habits.length === 0 ? (
          <li className={styles.emptyState}>
            Додайте першу щоденну фінансову звичку вище.
          </li>
        ) : (
          habits.map((habit) => (
            <li
              key={habit.id}
              className={`${styles.item} ${habit.completedToday ? styles.itemCompleted : ''}`}
            >
              <button
                type="button"
                className={`${styles.checkBtn} ${habit.completedToday ? styles.checkBtnActive : ''}`}
                onClick={() => onToggleHabit(habit.id)}
                aria-pressed={habit.completedToday}
                aria-label={`Відмітити звичку "${habit.title}"`}
              >
                {habit.completedToday ? '✓' : ''}
              </button>

              <div className={styles.habitBody}>
                <span className={styles.habitTitle}>{habit.title}</span>
                <span className={styles.streakBadge}>
                  🔥 Серія: {habit.streak} дн.
                </span>
              </div>

              <button
                type="button"
                className={styles.deleteBtn}
                onClick={() => onDeleteHabit(habit.id)}
                aria-label={`Видалити звичку "${habit.title}"`}
              >
                ×
              </button>
            </li>
          ))
        )}
      </ul>
    </aside>
  );
}
