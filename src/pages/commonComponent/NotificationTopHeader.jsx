import styles from './NotificationTopHeader.module.css';
function NotificationTopHeader({ notifNo = 0 }) {
  return (
    <div className={styles.notificationHeading}>
      <div className={styles.heading}>
        <h1>Notifications</h1>
        <span className={notifNo && styles.notificationQuan}>
          {notifNo > 0 ? `${notifNo} new` : ''}
        </span>
      </div>
      <div className={styles.btn}>
        <img src='../../../../public/icons/check.png' alt='' />
        <button>Mark all as read</button>
      </div>
    </div>
  );
}

export default NotificationTopHeader;
