import GlobalButton from './globalButton';
import GlobalButton2 from './GlobalButton2';
import styles from './HomeScreenThirdSection.module.css';
import LoanPortal from './LoanPortal';

function HomeScreenThirdSection() {
  return (
    <div className={styles.mainContainer}>
      <div className={styles.textAndButtonsContainer}>
        <span className={styles.firstText}>How we work</span>
        <h1 className={styles.heading}>
          our smart
          <br /> loan process
        </h1>
        <p className={styles.lastText}>
          We've simplified loans into 3 steps -
          <strong>
            Apply, <br />
            Approve, Receive
          </strong>
        </p>
        <div className={styles.btnContainer}>
          <GlobalButton>Contact us</GlobalButton>
          <GlobalButton2>Get Started</GlobalButton2>
        </div>
      </div>
      <div className={styles.photosGrid}>
        <img
          src='../../../../public/images/laptop_using.png'
          className={styles.image_1}
        />
        <img
          src='../../../../public/images/handShaking.png'
          className={styles.image_2}
        />
        <img
          src='../../../../public/images/money_holding.jpg'
          className={styles.image_3}
        />
        <div className={styles.loanPortal}>
          <LoanPortal />
        </div>
      </div>
    </div>
  );
}

export default HomeScreenThirdSection;
