import styles from './LoanStatusContainer.module.css';
function LoanStatusContainer({
  loanId,
  browwer,
  loanStatus,
  importDate,
  brokerIDOrName,
  purpose,
}) {
  return (
    <div className={styles.loanStatusContainer}>
      <div>{loanId}</div>
      <div>{browwer}</div>
      <div>{loanStatus}</div>
      <div>{importDate}</div>
      <div>{brokerIDOrName}</div>
      <div>{purpose}</div>
    </div>
  );
}

export default LoanStatusContainer;
