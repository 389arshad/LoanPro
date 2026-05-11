import { useNavigate } from 'react-router-dom';
import EditFormHeading from '../LoanProvider/component/EditFormHeading';
import LoanDetails from '../LoanProvider/component/LoanDetails';
import styles from './LoanSeekerLoanHistory.module.css';
function LoanSeekerLoanHistory() {
  const navigate = useNavigate();

  return (
    <div className={styles.loanHistoryContainer}>
      <div className={styles.editPageHeading}>
        <EditFormHeading>Loan History</EditFormHeading>
      </div>
      <LoanDetails
        loanProvidedDate={'Fanuary-03'}
        loanAmount={25000}
        loanType={'Bike loan'}
        loanStatus={'Fully Paid'}
      />
      <LoanDetails
        loanProvidedDate={'March-05'}
        loanAmount={250000}
        loanType={'Car loan'}
        loanStatus={'2 instalment remain'}
      />
      <LoanDetails
        loanProvidedDate={'May-02'}
        loanAmount={250000}
        loanType={'Car loan'}
        loanStatus={'Fully Paid'}
      />
      <div>
        <button onClick={() => navigate(-1)} className={styles.backBtn}>
          Back
        </button>
      </div>
    </div>
  );
}

export default LoanSeekerLoanHistory;
