import NotificationCard from './component/NotificationCard';
import styles from './Notification.module.css';

function Notification() {
  return (
    <div className={styles.notificationContainer}>
      <div className={styles.notificationHeading}>
        <div className={styles.heading}>
          <h1>Notifications</h1>
          <span>3 new</span>
        </div>
        <div className={styles.btn}>
          <img src='../../../../public/icons/check.png' alt='' />
          <button>Mark all as read</button>
        </div>
      </div>
      <p>Stay informed and take action on loans</p>
      <NotificationCard isLoanRePaymentNotif={true} />
      <NotificationCard />
    </div>
  );
}

export default Notification;
