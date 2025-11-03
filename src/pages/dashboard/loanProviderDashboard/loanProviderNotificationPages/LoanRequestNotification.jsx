import LoanProviderNotificationCard from '../component/LoanProviderNotificationCard';
import styles from './LoanRequestNotification.module.css';
function LoanRequestNotification() {
  return (
    <>
      <LoanProviderNotificationCard btnType={'loanReq'} />
    </>
  );
}

export default LoanRequestNotification;
