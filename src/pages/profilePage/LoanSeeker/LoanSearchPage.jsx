import LoanProHeadingAndIcon from '../component/LoanProHeadingAndIcon';
import LoanProviderPost from './component/LoanProviderPost';
import LoanSearchCategory from './component/LoanSearchCategory';
import styles from './LoanSearchPage.module.css';
function LoanSeekerPage() {
  return (
    <div className={styles.searchPageContainer}>
      <div className={styles.forMobileView}>
        <div className={styles.iconAndHeadingContainer}>
          <LoanProHeadingAndIcon />
          <img src='/icons/hamburger.png' alt='' />
        </div>
        <div className={styles.headingContainer}>
          <h1>find your perfect loan provider</h1>
          <p>
            Compare rates and terms from top lenders to find the best loan for
            your needs
          </p>
        </div>
      </div>
      <div className={styles.searchInputFieldContainer}>
        <div className={styles.inputFieldAndIconContainer}>
          <img src='./icons/search.png' alt='search icon' />
          <input type='text' />
        </div>
        <div className={styles.categroyContainer}>
          <LoanSearchCategory categroy={'All Loan Types'} />
          <LoanSearchCategory categroy={'Any rate'} />
          <LoanSearchCategory categroy={'Any amount'} />
          <LoanSearchCategory categroy={'Any terms'} />
        </div>
      </div>
      <div className={styles.loanProviderListContainer}>
        <h5 className={styles.heading5}>Showing 3 loan Providers</h5>
        <div className={styles.loanPostContainer}>
          <LoanProviderPost />
          <LoanProviderPost />
          <LoanProviderPost />
          <LoanProviderPost />
        </div>
      </div>
    </div>
  );
}
export default LoanSeekerPage;
