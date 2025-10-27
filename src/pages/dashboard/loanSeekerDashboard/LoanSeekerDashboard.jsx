import { Outlet } from 'react-router-dom';
import DashboardTopBar from './component/DashboardTopBar';
import SideNavBar from './component/SideNavBar';
import styles from './LoanSeekerDashboard.module.css';
function LoanSeekerDashboard() {
  return (
    <div className={styles.dashBoardMainContainer}>
      <SideNavBar />
      <div className={styles.topBarAndNavItemsContainer}>
        <DashboardTopBar />
        <Outlet />
      </div>
    </div>
  );
}

export default LoanSeekerDashboard;
