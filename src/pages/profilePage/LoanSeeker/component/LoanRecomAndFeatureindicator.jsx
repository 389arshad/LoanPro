import styles from './LoanRecomAndFeatureindicator.module.css';

function LoanRecomAndFeatureindicator({ children }) {
  return <div className={styles.indicatorStyle}>{children}</div>;
}

export default LoanRecomAndFeatureindicator;
