import BackToHomeBtn from '../../commonComponent/BackToHomeBtn';
import DashboardTopBar from './component/DashboardTopBar';
import styles from './PageToDisplayAfterSuccessfulDocSubmitting.module.css';
function PageToDisplayAfterSuccessfulDocSubmitting() {
  return (
    <div className={styles.mainBody}>
      <DashboardTopBar />
      <div className={styles.messageAndBtnContainer}>
        <div className={styles.centerContainer}>
          <p>Thank you for the application and submitting the documents</p>
          <BackToHomeBtn />
        </div>
      </div>
    </div>
  );
}

export default PageToDisplayAfterSuccessfulDocSubmitting;
