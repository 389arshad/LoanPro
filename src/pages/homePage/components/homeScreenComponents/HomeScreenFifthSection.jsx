import GlobalButton from './globalButton';
import styles from './HomeScreenFifthSection.module.css';
function HomeScreenFifthSection() {
  return (
    <div className={styles.fifthSectionContainer}>
      <div className={styles.textContainer}>
        <h1 className={styles.heading}>
          unlock the power of <span>LoanPro</span>
        </h1>
        <p>
          From flexible EMIs to zero hidden fees, LoanPro empowers your
          financial goals
        </p>
        <GlobalButton>See how it works</GlobalButton>
      </div>
      <div className={styles.imageContainer}>
        <div className={styles.insideImage}>
          <div className={styles.blurSection}>
            <span className={styles.circle}></span>
            <span>Loan Approved</span>
            <div>
              25k <span>12%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomeScreenFifthSection;
