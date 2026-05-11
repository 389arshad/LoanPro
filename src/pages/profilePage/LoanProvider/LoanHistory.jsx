import EditFormHeading from './component/EditFormHeading';
import LoanDetails from './component/LoanDetails';
import styles from '../LoanSeeker/LoanSeekerLoanHistory.module.css';
import { useNavigate } from 'react-router-dom';
function LoanHistory() {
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
        loanStatus={'Funded'}
      />
      <LoanDetails
        loanProvidedDate={'March-05'}
        loanAmount={250000}
        loanType={'Car loan'}
        loanStatus={'Funded'}
      />
      <LoanDetails
        loanProvidedDate={'May-02'}
        loanAmount={250000}
        loanType={'Car loan'}
        loanStatus={'Funded'}
      />
      <div>
        <button onClick={() => navigate(-1)} className={styles.backBtn}>
          Back
        </button>
      </div>
    </div>
  );
}

export default LoanHistory;
