import styles from './LoanStatusIndicator.module.css';
function LoanStatusIndicator({ status, btnNo = 1 }) {
  return (
    <div
      className={`${styles.loanStatusContainer} ${styles[`btnBgFor-${btnNo}`]}`}
    >
      <img
        src='../../../../../public/icons/check.png'
        alt='check sign'
        className={styles[`btnCheckIcon-${btnNo}`]}
      />
      <p className={styles[`btnText-${btnNo}`]}>{status}</p>
    </div>
  );
}

export default LoanStatusIndicator;
