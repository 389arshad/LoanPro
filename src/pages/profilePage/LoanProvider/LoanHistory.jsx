import EditFormHeading from './component/EditFormHeading';
import LoanDetails from './component/LoanDetails';

function LoanHistory() {
  return (
    <div>
      <EditFormHeading>Loan History</EditFormHeading>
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
    </div>
  );
}

export default LoanHistory;
