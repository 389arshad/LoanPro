import NotificationTopHeader from '../../commonComponent/NotificationTopHeader';
import NotificationCard from './component/NotificationCard';
import styles from './Notification.module.css';

function Notification() {
  return (
    <div className={styles.notificationContainer}>
      <NotificationTopHeader notifNo={3} />
      <p>Stay informed and take action on loans</p>
      <NotificationCard isLoanRePaymentNotif={true} />
      <NotificationCard />
    </div>
  );
}

export default Notification;
