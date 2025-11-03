import LoanStatusContainer from './component/LoanStatusContainer';
import StatusShowComponent from './component/StatusShowComponent';
import styles from './Loans.module.css';
function Loans() {
  return (
    <div className={styles.loanContainer}>
      <div className={styles.loanHeading}>
        <h2>Loans</h2>
        <div>
          <img src='../../../../public/icons/sync.png' alt='' />
          <h3>Refresh Pipline</h3>
        </div>
      </div>
      <div className={styles.btnAndSearchFieldContainer}>
        <div className={styles.searchField}>
          <img src='../../../../public/icons/search.png' alt='' />
          <input type='text' placeholder='Search' />
        </div>
        <div className={styles.menuIconContainer}>
          <img src='../../../../public/icons/menu.png' alt='' />
        </div>
        <div className={styles.statusComponentContainer}>
          <StatusShowComponent
            message={'ALL Loans'}
            quantity={5}
            isActive={true}
          />
          <StatusShowComponent message={'Approved'} quantity={2} />
          <StatusShowComponent message={'In Process'} quantity={3} />
          <StatusShowComponent message={'Funded'} quantity={2} />
        </div>
      </div>
      <div>
        <div className={styles.loanDetailsContainerHeading}>
          <div>loan Id</div>
          <div>browwer :</div>
          <div>loan Status</div>
          <div>import Date</div>
          <div>brokerID/Name</div>
          <div>purpose</div>
        </div>
        <LoanStatusContainer
          loanId='1234'
          browwer={1}
          loanStatus={'approved'}
          importDate={'10/02/2025'}
          brokerIDOrName={5642}
          purpose={'home loan'}
        />
        <LoanStatusContainer
          loanId='1234'
          browwer={1}
          loanStatus={'approved'}
          importDate={'10/02/2025'}
          brokerIDOrName={5642}
          purpose={'home loan'}
        />
        <LoanStatusContainer
          loanId='1234'
          browwer={1}
          loanStatus={'approved'}
          importDate={'10/02/2025'}
          brokerIDOrName={5642}
          purpose={'home loan'}
        />
        <LoanStatusContainer
          loanId='1234'
          browwer={1}
          loanStatus={'approved'}
          importDate={'10/02/2025'}
          brokerIDOrName={5642}
          purpose={'home loan'}
        />
      </div>
    </div>
  );
}

export default Loans;
