import GlobalButton from './globalButton';
import styles from './HeaderHero.module.css';
function HeaderHero({ makeHeroSectionBlurIFMenuOpen }) {
  console.log(makeHeroSectionBlurIFMenuOpen);
  return (
    <div
      className={
        makeHeroSectionBlurIFMenuOpen
          ? `${styles.heroContainer} ${styles.makeHeroSectionBlur}`
          : `${styles.heroContainer}`
      }
    >
      <div className={styles.heroDetails}>
        <div className={styles.headerDetailsText}>Get your loan easily</div>
        <h1>Your trusted partner in easy, fast loans</h1>
        <p>
          Get quick, secure loans with zero hassle, Minimal steps, instant
          approval, no hidden fees--just smart lending made simple
        </p>

        <GlobalButton>Apply Now</GlobalButton>
        <div className={styles.imageAndTextContainer}>
          <div className={styles.imageContainer}>
            <img
              src='../../../images/user-1.jpg'
              className={styles.userImage}
            />
            <img
              src='../../../images/user-2.jpg'
              className={`${styles.userImage} ${styles.shiftImage_1}`}
            />
            <img
              src='../../../images/user-3.jpg'
              className={`${styles.userImage} ${styles.shiftImage_2}`}
            />
          </div>
          <span className={styles.text}>2.0k Trusted Users</span>
        </div>
      </div>
      <div className={styles.secondFlexItem}>
        <div className={styles.message}>
          <img
            src='../../../icons/message.png'
            className={styles.messageIcon}
          />
          <div className={styles.messageTextContainer}>
            <span className={styles.messageText_1}>
              Application Completed ?
            </span>
            <span className={styles.messageText_2}>Check your email</span>
          </div>
        </div>
        <div className={styles.secondContainerStyle}>
          <img
            src='../../../images/homePageHeaderImage.png'
            className={styles.secondContainerimageSize}
          />
        </div>
      </div>
    </div>
  );
}

export default HeaderHero;
