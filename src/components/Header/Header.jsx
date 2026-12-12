import styles from './Header.module.css';

export default function Header({ activeTab, onTabChange, onResetDemo }) {
  const navItems = [
    { id: 'all', label: 'Огляд' },
    { id: 'transactions', label: 'Транзакції' },
    { id: 'habits', label: 'Звички' },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.brand}>
        <svg
          className={styles.logoIcon}
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M11 4C7.134 4 4 7.134 4 11C4 14.866 7.134 18 11 18V11C11 7.134 11 4 11 4Z"
            fill="url(#sfGradLeft)"
          />
          <path
            d="M17 10C20.866 10 24 13.134 24 17C24 20.866 20.866 24 17 24V17C17 13.134 17 10 17 10Z"
            fill="url(#sfGradRight)"
          />
          <defs>
            <linearGradient id="sfGradLeft" x1="4" y1="4" x2="12" y2="18" gradientUnits="userSpaceOnUse">
              <stop stopColor="#f0abfc" />
              <stop offset="1" stopColor="#818cf8" />
            </linearGradient>
            <linearGradient id="sfGradRight" x1="16" y1="10" x2="24" y2="24" gradientUnits="userSpaceOnUse">
              <stop stopColor="#93c5fd" />
              <stop offset="1" stopColor="#c084fc" />
            </linearGradient>
          </defs>
        </svg>
        <span className={styles.brandName}>SmartFinance</span>
      </div>

      <nav className={styles.navPill} aria-label="Навігація розділами MVP">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`${styles.navBtn} ${isActive ? styles.navBtnActive : ''}`}
              onClick={() => onTabChange(item.id)}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className={styles.actions}>
        <span className={styles.currencyBadge}>UAH ₴</span>
        <button type="button" className={styles.demoBtn} onClick={onResetDemo}>
          Демо-дані
        </button>
      </div>
    </header>
  );
}
