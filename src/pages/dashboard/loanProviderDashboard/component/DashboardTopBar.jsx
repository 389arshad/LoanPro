import styles from './DashboardTopBar.module.css';
function DashboardTopBar() {
  return (
    <div className={styles.userProfileDetailsContainer}>
      <p>Welcome back, John!</p>
      <img src='./images/user-2.jpg' alt='user image' />
    </div>
  );
}

export default DashboardTopBar;
