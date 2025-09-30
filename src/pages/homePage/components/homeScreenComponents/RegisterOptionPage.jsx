import { useRef } from 'react';
import LoginResetPageButton from './LoginResetPageButton';
import styles from './RegisterOptionPage.module.css';
function RegisterOptionPage({
  setShowRegsitrationOption,
  setIsLoginVisible,
  setShowLoanProviderRegistrationPage,
  setShowLoanSeekerRegistrationPage,
}) {
  const registerOption = useRef(null);

  function closeTheRegisterOptionBtnIfClicked(e) {
    const registerOptionClicked = registerOption.current;
    if (!registerOptionClicked.contains(e.target))
      setShowRegsitrationOption(false);
  }
  return (
    <div
      className={styles.registerOptionParent}
      onClick={closeTheRegisterOptionBtnIfClicked}
    >
      <div className={styles.registerOptionChild} ref={registerOption}>
        <div className={styles.flexforHeading}>
          <img src='./icons/bulb_icon.png' alt='bulb icon' />
          <h2>LoanPro</h2>
        </div>
        <p className={styles.paragraph}>Get started with your journey</p>
        <button
          className={styles.loanSeekerBtn}
          onClick={() => {
            setShowLoanSeekerRegistrationPage(true);
            setShowRegsitrationOption(false);
          }}
        >
          I'm a Loan Seeker
        </button>
        <button
          className={styles.signBtn}
          onClick={() => {
            setShowLoanProviderRegistrationPage(true);
            setShowRegsitrationOption(false);
          }}
        >
          I'm a Loan Provider
        </button>
        <div className={styles.alreadyHaveAnAccountContainer}>
          <p>Don't have an acount yet?</p>
          <span
            onClick={() => {
              setIsLoginVisible(true);
              setShowRegsitrationOption(false);
            }}
          >
            Sign in
          </span>
        </div>
      </div>
    </div>
  );
}

export default RegisterOptionPage;
