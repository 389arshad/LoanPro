import styles from './LoanSearchCategory.module.css';
function LoanSearchCategory({ categroy }) {
  return (
    <div className={styles.categroyContainer}>
      <h4>{categroy}</h4>
      <img src='./icons/down-arrow.png' alt='dowm arrow' />
    </div>
  );
}

export default LoanSearchCategory;
