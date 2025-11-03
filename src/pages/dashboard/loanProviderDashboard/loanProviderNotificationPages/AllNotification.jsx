import LoanProviderNotificationCard from '../component/LoanProviderNotificationCard';

function AllNotification() {
  return (
    <>
      {' '}
      <LoanProviderNotificationCard btnType={'loanReq'} />{' '}
      <LoanProviderNotificationCard btnType={'loanReq'} />{' '}
      <LoanProviderNotificationCard btnType={'loanReq'} />
    </>
  );
}

export default AllNotification;
