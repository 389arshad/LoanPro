import { useNavigate } from 'react-router-dom';
import styles from './DashboardTopBar.module.css';
function DashboardTopBar() {
  const navigate = useNavigate();
  return (
    <div className={styles.userProfileDetailsContainer}>
      <p>Welcome back, John!</p>
      <img
        src='/images/user-2.jpg'
        alt='user image'
        onClick={() => navigate('/loanProviderProfile')}
      />
    </div>
  );
}

export default DashboardTopBar;
