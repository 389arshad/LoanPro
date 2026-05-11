import { NavLink } from 'react-router-dom';
import LoanProHeadingAndIcon from '../../component/LoanProHeadingAndIcon';
import styles from './TopMenuBar.module.css';
function TopMenuBar({
  isRequestLoanEnabled = true,
  firstLink,
  secondLink,
  thirdLink,
}) {
  const logout = () => {
    localStorage.clear();
    window.location.href = '/';
  };
  return (
    <div className={styles.topBarContainer}>
      <div className={styles.iconsContainer}>
        <LoanProHeadingAndIcon />
      </div>
      <div className={styles.listContainer}>
        <ul>
          <li>
            <NavLink to={firstLink} className={styles.link}>
              Profile
            </NavLink>
          </li>
          <li>
            <NavLink to={secondLink} className={styles.link}>
              Dashboard
            </NavLink>
          </li>
          {isRequestLoanEnabled && (
            <li>
              <NavLink to={thirdLink} className={styles.link}>
                Request Loan
              </NavLink>
            </li>
          )}
          <li>
            <button className={styles.logoutBtn} onClick={() => logout()}>
              Logout
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default TopMenuBar;
