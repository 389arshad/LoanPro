import styles from './LoanDetails.module.css';
function LoanDetails({ loanProvidedDate, loanType, loanAmount, loanStatus }) {
  return (
    <div className={styles.loanDetailsContainer}>
      <h3>{loanProvidedDate}</h3>
      <div className={styles.loanDetails}>
        <div>{loanType}</div>
        <div>{loanAmount}</div>
        <div>{loanStatus}</div>
      </div>
    </div>
  );
}

export default LoanDetails;
