import styles from './StatusShowComponent.module.css';
function StatusShowComponent({ message, quantity, isActive = false }) {
  return (
    <div
      className={
        isActive ? `${styles.status} ${styles.activeStatus}` : styles.status
      }
    >
      <h4>{message}</h4>
      <span>({quantity})</span>
    </div>
  );
}

export default StatusShowComponent;
