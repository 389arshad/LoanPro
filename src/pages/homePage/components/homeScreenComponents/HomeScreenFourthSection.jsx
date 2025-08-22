import Explore from './Explore';
import GlobalButton from './globalButton';
import styles from './HomeScreenFourthSection.module.css';
import Staticstic from './Staticstic';
function HomeScreenFourthSection() {
  return (
    <div className={styles.fouthSectionBody}>
      <div className={styles.staticsticImageContainer}>
        <div className={styles.staticsticContainer}>
          <Staticstic />
        </div>
        <div className={styles.imageContainer}></div>
        <div className={styles.growthRate}>
          <div className={styles.textContainer}>
            <span className={styles.text}>
              <span className={styles.innerText}>Double</span> Growth
            </span>
            <span className={styles.percantage}>+50%</span>
          </div>
          <img
            src='../../../../public/images/graphLine.png'
            alt=''
            className={styles.graphImage}
          />
        </div>
      </div>
      <div className={styles.secondSection}>
        <Explore>Explore</Explore>
        <h1 className={styles.heading}>india's most trusted loans solutions</h1>
        <p className={styles.paragraph}>
          Whether you need a personal loan, education loan, or business support,
          we’ve got you covered.
        </p>
        <GlobalButton>Explore Loan Types</GlobalButton>
      </div>
    </div>
  );
}

export default HomeScreenFourthSection;
