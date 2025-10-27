import styles from './NotificationMessage.module.css';
function NotificationMessage({ message, time, notifTypeNo }) {
  return (
    <div className={styles.notificationMessageContainer}>
      <div className={styles.messageContainer}>
        <span className={styles[`notfiColor-${notifTypeNo}`]}></span>
        <h5>{message}</h5>
      </div>
      <p>{time}</p>
    </div>
  );
}

export default NotificationMessage;
