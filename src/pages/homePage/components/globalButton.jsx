import styles from './globalButton.module.css';
function GlobalButton({ children }) {
  return (
    <button className={styles.globalButton}>
      {children}
      <span className={styles.arrow}>&rarr;</span>
    </button>
  );
}

export default GlobalButton;
