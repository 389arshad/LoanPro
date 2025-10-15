import EditFormHeading from '../LoanProvider/component/EditFormHeading';
import LoanDetails from '../LoanProvider/component/LoanDetails';

function LoanSeekerLoanHistory() {
  return (
    <div>
      <EditFormHeading>Loan History</EditFormHeading>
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
    </div>
  );
}

export default LoanSeekerLoanHistory;
