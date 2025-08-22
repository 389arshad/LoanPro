import styles from './globalButton2.module.css';
function GlobalButton2({ children }) {
  return (
    <button className={styles.globalButton}>
      {children}
      <span className={styles.arrow}>&rarr;</span>
    </button>
  );
}

export default GlobalButton2;
