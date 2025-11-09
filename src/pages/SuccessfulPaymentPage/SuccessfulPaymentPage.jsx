import BackToHomeBtn from '../commonComponent/BackToHomeBtn';
import DashboardTopBar from '../dashboard/loanSeekerDashboard/component/DashboardTopBar';
import styles from './SuccessfulPaymentPage.module.css';
function SuccessfulPaymentPage() {
  return (
    <div className={styles.mainBody}>
      <DashboardTopBar />
      <div className={styles.messageAndBtnContainer}>
        <div className={styles.centerContainer}>
          <img src='/icons/loanStatus-2.png' alt='' />
          <div className={styles.messageAndIconContainer}>
            <p>Thanks for your payment</p>
            <BackToHomeBtn />
          </div>
          <img src='/icons/loanStatus-2.png' alt='' />
        </div>
      </div>
    </div>
  );
}

export default SuccessfulPaymentPage;
