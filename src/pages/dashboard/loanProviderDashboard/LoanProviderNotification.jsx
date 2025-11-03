import { Outlet } from 'react-router-dom';
import NotificationTopHeader from '../../commonComponent/NotificationTopHeader';
import CurrentNotificationPageIndicator from './component/CurrentNotificationPageIndicator';
import LoanProviderNotificationCard from './component/LoanProviderNotificationCard';
import NotificationDetailsBar from './component/NotificationDetailsBar';
import styles from './LoanProviderNotification.module.css';
function LoanProviderNotification() {
  return (
    <div className={styles.providerNotification}>
      <NotificationTopHeader />
      <p>Stay informed and take action on loans</p>
      <div className={styles.notificationDetailsBar}>
        <NotificationDetailsBar title='total notification' />
        <NotificationDetailsBar title='Loan Request' notType={1} />
        <NotificationDetailsBar title='unread message' />
        <NotificationDetailsBar title='pending action' notType={2} />
      </div>
      <div className={styles.notificationCurrentPageIndicatorContainer}>
        <CurrentNotificationPageIndicator
          title={'All'}
          notifyQuant={8}
          link={'allNotification'}
        />
        <CurrentNotificationPageIndicator
          title={'loan request'}
          notifyQuant={1}
          link={'loanRequestNotification'}
        />
        <CurrentNotificationPageIndicator
          title={'Message'}
          notifyQuant={2}
          link={'messageNotification'}
        />
        <CurrentNotificationPageIndicator
          title={'Aggrement'}
          notifyQuant={3}
          link={'aggrementNotification'}
        />
      </div>
      {/* <LoanProviderNotificationCard btnType={'loanReq'} />
      <LoanProviderNotificationCard btnType={'message'} />
      <LoanProviderNotificationCard btnType={'message'} />
      <LoanProviderNotificationCard /> */}
      <Outlet />
    </div>
  );
}

export default LoanProviderNotification;
