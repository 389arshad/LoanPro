import LoanProviderNotificationCard from '../component/LoanProviderNotificationCard';

function MessageNotification() {
  return (
    <>
      <LoanProviderNotificationCard btnType={'message'} />
      <LoanProviderNotificationCard btnType={'message'} />
      <LoanProviderNotificationCard btnType={'message'} />
    </>
  );
}

export default MessageNotification;
