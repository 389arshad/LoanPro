import styles from './SideBar.module.css';
import { NavLink } from 'react-router-dom';
import LoanProHeadingAndIcon from '../../../profilePage/component/LoanProHeadingAndIcon';
function SideBar() {
  return (
    <div className={styles.navBarContainer}>
      <LoanProHeadingAndIcon color='true' />
      <NavLink
        to={'./dashboard'}
        className={({ isActive }) => {
          return isActive
            ? `${styles['linkStyle']} ${styles['linkIsActive']}`
            : `${styles['linkStyle']}`;
        }}
      >
        <div className={styles.overViewNavCont}>
          <img src='./icons/overview.png' alt='' className={styles.navIcons} />
          <span>Dashboard</span>
        </div>
      </NavLink>
      <span className={styles.navItemsDivider}>Start a loan</span>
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
              to={'./createLoan'}
              className={({ isActive }) => {
                return isActive
                  ? `${styles['linkStyle']} ${styles['linkIsActive']}`
                  : `${styles['linkStyle']}`;
              }}
            >
              <img src='./icons/messenger.png' className={styles.navIcons} />
              Create a Loan
            </NavLink>
          </li>
        </ul>
      </div>
      <span className={styles.navItemsDivider}>quick actions</span>
      <div className={styles.navItemsConatiner}>
        <ul>
          <li>
            <NavLink
              to={'./loans'}
              className={({ isActive }) => {
                return isActive
                  ? `${styles['linkStyle']} ${styles['linkIsActive']}`
                  : `${styles['linkStyle']}`;
              }}
            >
              <img src='./icons/check.png' className={styles.navIcons} />
              Loan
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
              <img src='./icons/messenger.png' className={styles.navIcons} />
              Notification
            </NavLink>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default SideBar;
