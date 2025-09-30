import { useRef, useState } from 'react';
import styles from './PasswordResetForm.module.css';
import LoginResetPageButton from './LoginResetPageButton';
const PasswordResetForm = function ({ setIsRegistrationPageVisible }) {
  const [makethePasswordVisible, setMakethePasswordVisible] = useState(false);
  const [maketheConfirmPasswordVisible, setMaketheConfirmPasswordVisible] =
    useState(false);

  const isItClicked = useRef(null);

  const handleClosePasswordResetPage = (e) => {
    const resetPage = isItClicked.current;
    if (!resetPage.contains(e.target)) setIsRegistrationPageVisible(false);
  };

  return (
    <div
      className={styles.backgroundForPasswordResetForm}
      onClick={handleClosePasswordResetPage}
    >
      <div className={styles.passwordResetFormContainer} ref={isItClicked}>
        <div className={styles.flexforHeading}>
          <img src='./icons/bulb_icon.png' alt='bulb icon' />
          <h2>LoanPro</h2>
        </div>
        <p className={styles.paragraph}>Reset Password</p>
        <div className={styles.or}>
          <span></span>
          <p>or</p>
          <span></span>
        </div>
        <form>
          <div className={styles.formInputFieldContainer}>
            <label htmlFor='email'>Email</label>
            <input
              id='email'
              type='email'
              required
              placeholder='Email'
              className={styles.inputField}
            />
          </div>
          <div className={styles.formInputFieldContainer}>
            <label>Security Code Received</label>
            <input
              type='number'
              required
              placeholder='Enter Code'
              className={styles.inputField}
            />
          </div>
          <div className={styles.formInputFieldContainer}>
            <label>New Password</label>
            <div>
              <input
                type={makethePasswordVisible ? 'text' : 'password'}
                required
                placeholder='Password'
              />
              <img
                src='./icons/visible.png'
                onClick={() => setMakethePasswordVisible((e) => !e)}
              />
            </div>
          </div>
          <div className={styles.formInputFieldContainer}>
            <label>Confirm Password</label>
            <div>
              <input
                type={maketheConfirmPasswordVisible ? 'text' : 'password'}
                required
                placeholder='Password'
              />
              <img
                src='./icons/visible.png'
                onClick={() => setMaketheConfirmPasswordVisible((e) => !e)}
              />
            </div>
          </div>
          <LoginResetPageButton>Go to login</LoginResetPageButton>
        </form>
      </div>
    </div>
  );
};

export default PasswordResetForm;
