import styles from './LoanStatus.module.css';
function LoanStatus({
  heading,
  status,
  statusText,
  statusTextColorNo,
  loanStatusNo,
}) {
  return (
    <div className={styles.mainStatusContainer}>
      <div className={styles.statusContainer}>
        <div>
          <h5>{heading}</h5>
          <p>{status}</p>
        </div>
        <img
          src={`../../../../../public/icons/loanStatus-${loanStatusNo}.png`}
          alt=''
          className={styles[`statusImgBgColor-${loanStatusNo}`]}
        />
      </div>
      <div className={styles.secondStatusContainer}>
        <p
          className={
            styles[`applyColorOnSecondStatusContainerText-${statusTextColorNo}`]
          }
        >
          {statusText}
        </p>
        <img src='' alt='' />
      </div>
    </div>
  );
}

export default LoanStatus;
