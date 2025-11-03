import styles from './LoanProviderNotificationCard.module.css';
function LoanProviderNotificationCard({ btnType }) {
  return (
    <div className={styles.notificationContainer}>
      <img src='../../../../public/icons/userPro.png' alt='' />
      <div className={styles.notificationBody}>
        <h2>Loan Repayment in 2 days</h2>
        <p>Please make payment on time to avoid hit on credit card</p>
        {btnType === 'loanReq' ? (
          <div className={styles.acceptAndDeclineBtnContainer}>
            <div className={styles.acceptBtn}>
              <img src='../../../../public/icons/check.png' alt='' />
              <h4>Accept</h4>
            </div>
            <div className={`${styles.acceptBtn} ${styles.declineContainer}`}>
              <img src='../../../../public/icons/check.png' alt='' />
              <h4 className={styles.decline}>Decline</h4>
            </div>
          </div>
        ) : btnType === 'message' ? (
          <div className={`${styles.acceptBtn} ${styles.replyBtn}`}>
            <img src='../../../../public/icons/messenger.png' alt='' />
            <h4>Reply</h4>
          </div>
        ) : (
          <div className={`${styles.acceptBtn} ${styles.replyBtn}`}>
            <img src='../../../../public/icons/google-docs.png' alt='' />
            <h4>View Agreement</h4>
          </div>
        )}
      </div>
      <div className={styles.receivedTimeOfNoti}>2 days ago</div>
    </div>
  );
}

export default LoanProviderNotificationCard;
