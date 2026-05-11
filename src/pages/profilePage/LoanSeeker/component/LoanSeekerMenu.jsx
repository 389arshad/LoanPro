import { NavLink } from 'react-router-dom';
import styles from './LoanSeekerMenu.module.css';
function LoanSeekerMenu({
  role,
  setIsMenuOpen,
  profileLink,
  dashboardLink,
  checkEligibility,
  createLoan,
  overview = '',
  loans,
  notification,
  messages,
}) {
  const logout = () => {
    localStorage.clear();
    window.location.href = '/';
  };

  return (
    <div className={styles.menuItemscontainer}>
      <img
        src='/icons/close.png'
        alt=''
        className={styles.closeIcon}
        onClick={() => {
          setIsMenuOpen(false);
        }}
      />
      <div>
        <ul className={styles.itemsContainer}>
          <li>
            <NavLink className={styles.navLink} to={profileLink}>
              Profile
            </NavLink>
          </li>
          {role == 'loanProvider' && (
            <li>
              <NavLink className={styles.navLink} to={dashboardLink}>
                Dashboard
              </NavLink>
            </li>
          )}
          {role == 'loanSeeker' && (
            <li>
              <NavLink className={styles.navLink} to={overview}>
                Overview
              </NavLink>
            </li>
          )}
          <li>
            <NavLink className={styles.navLink} to={checkEligibility}>
              Check Eligibility
            </NavLink>
          </li>
          {role == 'loanProvider' && (
            <li>
              <NavLink className={styles.navLink} to={createLoan}>
                Create Loan
              </NavLink>
            </li>
          )}
          {role == 'loanProvider' && (
            <li>
              <NavLink className={styles.navLink} to={loans}>
                Loans
              </NavLink>
            </li>
          )}
          <li>
            <NavLink className={styles.navLink} to={messages}>
              Message
            </NavLink>
          </li>
          {role == 'loanSeeker' && (
            <li>
              <NavLink
                className={styles.navLink}
                to={'/loanSeekerDashBoard/uploadDocuments'}
              >
                Upload Documents
              </NavLink>
            </li>
          )}
          <li>
            <NavLink className={styles.navLink} to={notification}>
              Notification
            </NavLink>
          </li>
          <li>
            <button onClick={() => logout()}>Logout</button>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default LoanSeekerMenu;
