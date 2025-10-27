import styles from './NotificationCard.module.css';
function NotificationCard({ isLoanRePaymentNotif = false }) {
  return (
    <div className={styles.notificationContainer}>
      <img src='../../../../public/icons/userPro.png' alt='' />
      <div className={styles.notificationBody}>
        <h2>Loan Repayment in 2 days</h2>
        <p>Please make payment on time to avoid hit on credit card</p>
        {isLoanRePaymentNotif && <button>Make Payment</button>}
      </div>
    </div>
  );
}

export default NotificationCard;
