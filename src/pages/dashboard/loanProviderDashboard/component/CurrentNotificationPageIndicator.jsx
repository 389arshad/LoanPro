import { NavLink } from 'react-router-dom';
import styles from './CurrentNotificationPageIndicator.module.css';
function CurrentNotificationPageIndicator({ title, notifyQuant, link }) {
  return (
    <NavLink
      to={`./${link}`}
      className={({ isActive }) => {
        return isActive
          ? `${styles.indicatorBarItem} ${styles.active}`
          : styles.indicatorBarItem;
      }}
    >
      <h4>{title}</h4>
      <span>({notifyQuant})</span>
    </NavLink>
  );
}

export default CurrentNotificationPageIndicator;
