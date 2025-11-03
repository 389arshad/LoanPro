import LoanProHeadingAndIcon from '../component/LoanProHeadingAndIcon';
import LoanRecomAndFeatureindicator from './component/LoanRecomAndFeatureindicator';
import styles from './LoanPostDetails.module.css';
function LoanPostDetails() {
  return (
    <div className={styles.loanPostDetailsContainer}>
      <div className={styles.loanPostDetailsContainerChild}>
        <div className={styles.heading}>
          <LoanProHeadingAndIcon />
          <LoanRecomAndFeatureindicator>
            Recommended
          </LoanRecomAndFeatureindicator>
        </div>
        <div className={styles.loanHeading}>
          <h2>Loan Details</h2>
          <p>All Information Regards the loan quote</p>
        </div>
        <div className={styles.loanDetails}>
          <h3>loan provider</h3>
          <h3>quickCash bank</h3>
          <h4>interest rate range</h4>
          <p className={styles.greenColor}>5.99%-6.99%</p>
          <h4>processing time</h4>
          <p className={styles.greenColor}>24 hours</p>
          <h4>loan amount</h4>
          <p>$10,000-$50,000</p>
          <h4>approval rate</h4>
          <p>95%</p>
        </div>
        <div className={styles.loanProviderDetails}>
          <h2>About Loan Provider</h2>
          <div className={styles.bankName}>
            <span className={styles.companyIcon}>QC</span>
            <h3>QuickCash Bank</h3>
          </div>
        </div>
        <p className={styles.loanDescription}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae ab
          fuga debitis voluptate dignissimos earum aspernatur laboriosam est
          reiciendis dolore eum animi non veritatis, hic optio, cumque obcaecati
          nam. Rem laudantium quo nihil sit dicta blanditiis, est culpa
          accusantium ipsa expedita cumque maxime eligendi laborum.
        </p>
        <p className={styles.loanDescription}>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Laudantium
          recusandae quibusdam, quo, quas nihil itaque voluptas omnis enim
          voluptatem quae earum molestias? Temporibus eveniet necessitatibus
          inventore pariatur eius nam explicabo, neque consequatur, veritatis,
          ipsam rerum laboriosam unde. Ea incidunt, nisi doloremque, voluptate
          similique repellendus, ipsa maiores commodi provident
        </p>
        <div className={styles.loanKeyFeatures}>
          <h4>key features</h4>
          <div>
            <LoanRecomAndFeatureindicator>
              Instant approval
            </LoanRecomAndFeatureindicator>
            <LoanRecomAndFeatureindicator>
              no prepayment panelty
            </LoanRecomAndFeatureindicator>
            <LoanRecomAndFeatureindicator>
              flexible terms
            </LoanRecomAndFeatureindicator>
            <LoanRecomAndFeatureindicator>
              online application
            </LoanRecomAndFeatureindicator>
          </div>
        </div>
        <div className={styles.requirement}>
          <h3>Requirement</h3>
          <div>
            <div className={styles.requirement_1}>
              <h4>Min Credit Score</h4>
              <p>650+</p>
            </div>
            <div className={styles.requirement_1}>
              <h4>Min Income</h4>
              <p>$6500</p>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.postImgContainer}>
        <img src='../../../../public/images/laptopUsing.png' alt='' />
      </div>
    </div>
  );
}

export default LoanPostDetails;
