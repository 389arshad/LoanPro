import styles from './SideNavBar.module.css';
import LoanProHeadingAndIcon from '../../../profilePage/component/LoanProHeadingAndIcon';
import { NavLink } from 'react-router-dom';
function SideNavBar() {
  return (
    <div className={styles.navBarContainer}>
      <LoanProHeadingAndIcon />
      <NavLink
        to={'./overView'}
        className={({ isActive }) => {
          return isActive
            ? `${styles['linkStyle']} ${styles['linkIsActive']}`
            : `${styles['linkStyle']}`;
        }}
      >
        <div className={styles.overViewNavCont}>
          <img src='./icons/overview.png' alt='' className={styles.navIcons} />
          <span>overview</span>
        </div>
      </NavLink>
      <span className={styles.navItemsDivider}>quick actions</span>
      <div className={styles.navItemsConatiner}>
        <ul>
          <li>
            <NavLink
              to={'./checkEligibility'}
              className={({ isActive }) => {
                return isActive
                  ? `${styles['linkStyle']} ${styles['linkIsActive']}`
                  : `${styles['linkStyle']}`;
              }}
            >
              <img src='./icons/check.png' className={styles.navIcons} />
              Check Eligibility
            </NavLink>
          </li>
          <li>
            <NavLink
              to={'./messages'}
              className={({ isActive }) => {
                return isActive
                  ? `${styles['linkStyle']} ${styles['linkIsActive']}`
                  : `${styles['linkStyle']}`;
              }}
            >
              <img src='./icons/messenger.png' className={styles.navIcons} />
              Messages
            </NavLink>
          </li>
          <li>
            <NavLink
              to={'./uploadDocuments'}
              className={({ isActive }) => {
                return isActive
                  ? `${styles['linkStyle']} ${styles['linkIsActive']}`
                  : `${styles['linkStyle']}`;
              }}
            >
              <img src='./icons/google-docs.png' className={styles.navIcons} />
              Upload Documents
            </NavLink>
          </li>
          <li>
            <NavLink
              to={'./notification'}
              className={({ isActive }) => {
                return isActive
                  ? `${styles['linkStyle']} ${styles['linkIsActive']}`
                  : `${styles['linkStyle']}`;
              }}
            >
              <img src='./icons/notification.png' className={styles.navIcons} />
              Notifications
            </NavLink>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default SideNavBar;
