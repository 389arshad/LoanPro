import styles from './NotificationDetailsBar.module.css';
function NotificationDetailsBar({ title, notType = 0 }) {
  return (
    <div className={styles.detailsBar}>
      <div>
        <h3>{title}</h3>
        <span
          className={
            notType === 1 ? styles.req : notType === 2 ? styles.pen : ''
          }
        >
          8
        </span>
      </div>
      <img src='../../../../public/icons/notification.png' alt='' />
    </div>
  );
}

export default NotificationDetailsBar;
