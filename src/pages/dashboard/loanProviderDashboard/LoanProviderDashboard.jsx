import styles from './LoanProviderDashboard.module.css';
import SideBar from './component/SideBar';
import DashboardTopBar from './component/DashboardTopBar';
import { Outlet } from 'react-router-dom';
function LoanProviderDashboard() {
  return (
    <div className={styles.dashBoardMainContainer}>
      <SideBar />
      <div className={styles.topBarAndNavItemsContainer}>
        <DashboardTopBar />
        <Outlet />
      </div>
    </div>
  );
}

export default LoanProviderDashboard;
