import styles from './LoanProviderPost.module.css';
import LoanRecomAndFeatureindicator from './LoanRecomAndFeatureindicator';
function LoanProviderPost() {
  return (
    <div className={styles.loanPostContainer}>
      <div className={styles.postDetailsContainer}>
        <span className={styles.companyIcon}>QC</span>
        <div>
          <div className={styles.postHeading}>
            <h4>quickCash bank</h4>
            <LoanRecomAndFeatureindicator>
              Recommanded
            </LoanRecomAndFeatureindicator>
          </div>
          <p className={styles.postDescription}>
            Leading digital lender offering competitive rates and fast approvals
            for all your financing needs
          </p>
          <div className={styles.interestAndTimeDetails}>
            <div>
              <p>interest rate</p>
              <span>5.99%-15.99%</span>
            </div>
            <div>
              <p>processing time</p>
              <span>24 hours</span>
            </div>
          </div>
          <div className={styles.loanAmountAndApprovalDetails}>
            <div>
              <p>loan amount</p>
              <span>$1000 - $ 100,000</span>
            </div>
            <div>
              <p>approval rate</p>
              <span>95%</span>
            </div>
          </div>
          <div className={styles.keyFeatures}>
            <h4>key features</h4>
            <div>
              <LoanRecomAndFeatureindicator>
                instant approval
              </LoanRecomAndFeatureindicator>
              <LoanRecomAndFeatureindicator>
                no prepayment penalty
              </LoanRecomAndFeatureindicator>
              <LoanRecomAndFeatureindicator>
                flexible terms
              </LoanRecomAndFeatureindicator>
              <LoanRecomAndFeatureindicator>
                online application
              </LoanRecomAndFeatureindicator>
            </div>
          </div>
          <h4 className={styles.requHeading}>requirement</h4>
          <div className={styles.stylingCreditScoreAndIncomeContainer}>
            <p>min credit score</p>
            <span>650+</span>
          </div>
          <div className={styles.stylingCreditScoreAndIncomeContainer}>
            <p>min income</p>
            <span>$6500</span>
          </div>
        </div>
      </div>
      <div></div>
    </div>
  );
}

export default LoanProviderPost;
