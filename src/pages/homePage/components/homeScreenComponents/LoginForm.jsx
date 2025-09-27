import { useRef } from 'react';
import styles from './LoginForm.module.css';

function LoginForm({ setIsLoginVisible }) {
  const childElementLoginForm = useRef({});

  const handleParenElementClickToCloseTheLogin = (e) => {
    if (!childElementLoginForm.current.contains(e.target))
      setIsLoginVisible(false);
    console.log(e.target, childElementLoginForm.current.target);
  };

  return (
    <div
      className={styles.backgroundForLoginForm}
      onClick={handleParenElementClickToCloseTheLogin}
    >
      <div className={styles.loginFormContainer} ref={childElementLoginForm}>
        <div className={styles.flexforHeading}>
          <img src='./icons/bulb_icon.png' alt='bulb icon' />
          <h2>LoanPro</h2>
        </div>
        <p className={styles.paragraph}>Sign in with your account</p>

        <div className={styles.flexContainer}>
          <img
            className={styles.iconSize}
            src='./icons/google.png'
            alt='google icon'
          />
          <p>Continue with Google</p>
        </div>
        <div className={styles.flexContainer}>
          <img
            className={styles.iconSize}
            src='./icons/apple.png'
            alt='google icon'
          />
          <p>Continue with Apple</p>
        </div>
        <div className={styles.or}>
          <span></span>
          <p>or</p>
          <span></span>
        </div>
        <form>
          <div className={styles.formInputFieldContainer}>
            <label>Email</label>
            <input type='email' required placeholder='Email' />
          </div>
          <div className={styles.formInputFieldContainer}>
            <label>Password</label>
            <input type='password' required placeholder='Password' />
          </div>
          <p>Forgot password?</p>
          <button
            className={styles.signBtn}
            onClick={() => setIsLoginVisible(false)}
          >
            Sign in
          </button>
        </form>
        <div className={styles.registerHereContainer}>
          <p>Don't have an acount yet?</p>
          <span>Register here</span>
        </div>
      </div>
    </div>
  );
}

export default LoginForm;
