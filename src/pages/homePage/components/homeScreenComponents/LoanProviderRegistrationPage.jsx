import { useRef } from 'react';
import styles from './LoanProviderRegistrationPage.module.css';
function LoanProviderRegistrationPage({
  setIsLoginVisible,
  setShowLoanProviderRegistrationPage,
}) {
  const registPage = useRef(null);

  function closeOnClick(e) {
    const registerPage = registPage.current;
    if (!registerPage.contains(e.target))
      setShowLoanProviderRegistrationPage(false);
  }

  // function hideTheIcon(e) {
  //   // const icon = e.target.parentElement.firstElementChild;
  //   // icon.style.display = 'none';
  //   // e.target.style.paddingLeft = '8px';
  // }

  // function unHideIcon(e) {
  //   // const icon = e.target.parentElement.firstElementChild;
  //   // icon.style.display = 'block';
  //   // e.target.style.paddingLeft = '30px';
  // }

  return (
    <div
      className={styles.backgroundForRegistrationPage}
      onClick={closeOnClick}
    >
      <div className={styles.registrationPageContainer} ref={registPage}>
        <div className={styles.flexforHeading}>
          <img src='./icons/bulb_icon.png' alt='bulb icon' />
          <h2>LoanPro</h2>
        </div>
        <p className={styles.paragraph}>Join us as a trusted loan provider</p>
        <form>
          <div className={styles.inputAndIconsContainer}>
            <img src='./icons/user.png' alt='' className={styles.icon} />
            <input
              type='text'
              required
              placeholder='Full Name'
              className={styles.inputField}
            />
          </div>
          <div className={styles.inputAndIconsContainer}>
            <img src='./icons/mail.png' alt='' className={styles.icon} />
            <input
              type='email'
              required
              placeholder='Email Address'
              className={styles.inputField}
            />
          </div>
          <div className={styles.inputAndIconsContainer}>
            <img src='./icons/padlock.png' alt='' className={styles.icon} />
            <input
              type='password'
              required
              placeholder='Password'
              className={styles.inputField}
            />
          </div>
          <div className={styles.inputAndIconsContainer}>
            <img src='./icons/user.png' alt='' className={styles.icon} />
            <input
              type='text'
              required
              placeholder='Company Name'
              className={styles.inputField}
            />
          </div>
          <div className={styles.inputAndIconsContainer}>
            <img src='./icons/padlock.png' alt='' className={styles.icon} />
            <input
              type='text'
              required
              placeholder='License Id'
              className={styles.inputField}
            />
          </div>
          <button className={styles.signBtn}>Sign up</button>
        </form>
        <div className={styles.seperator}>
          <span className={styles.horizontalLine}></span>
          <p>or continue with</p>
          <span className={styles.horizontalLine}></span>
        </div>
        <div className={styles.logoContainer}>
          <div>
            <img src='./icons/google.png' alt='' className={styles.logoIcon} />
          </div>
          <div>
            <img src='./icons/apple.png' alt='' className={styles.logoIcon} />
          </div>
        </div>
        <div className={styles.alreadyHavingAccount}>
          <p>Already have an account?</p>
          <span
            onClick={() => {
              setIsLoginVisible(true);
              setShowLoanProviderRegistrationPage(false);
            }}
          >
            Sign in
          </span>
        </div>
      </div>
    </div>
  );
}

export default LoanProviderRegistrationPage;
