import { useEffect, useRef, useState } from 'react';
import styles from './LoanProviderRegistrationPage.module.css';
import { Form, useActionData, useNavigation } from 'react-router-dom';
import { toast } from 'react-toastify';
function LoanSeekerRegistrationPage({
  setIsLoginVisible,
  setShowLoanSeekerRegistrationPage,
}) {
  const actionData = useActionData();
  const [fieldErrors, setFieldErrors] = useState({});
  const registPage = useRef(null);
  const [stateForClearingFieldErrors, setClearingFieldErrors] = useState(false);
  const isSubmiting = useNavigation().state == 'submitting';
  const [passwordToConfirm, setPasswordToConfirm] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isPasswordMatching, setIsPasswordMatching] = useState('');

  // function confirmThePassword() {
  //   if (passwordToConfirm && confirmPassword) {
  //     if (passwordToConfirm == confirmPassword) {
  //       setIsPasswordMatching(() => 'Password is Matched');
  //     } else setIsPasswordMatching(() => 'Password is not matching');
  //   } else setIsPasswordMatching(() => '');
  // }

  useEffect(() => {
    if (passwordToConfirm && confirmPassword) {
      if (passwordToConfirm == confirmPassword) {
        setIsPasswordMatching(() => 'Password is Matched');
      } else setIsPasswordMatching(() => 'Password is not matching');
    } else setIsPasswordMatching(() => '');
  }, [passwordToConfirm, confirmPassword]);

  useEffect(() => {
    if (!stateForClearingFieldErrors) return;
    if (actionData?.status == 400) {
      setFieldErrors(actionData.data);
    } else if (actionData?.status == 409) {
      console.log(actionData.data);
      toast.info(actionData.data.alreadyRegistered, {
        position: 'top-center',
        autoClose: 5000,
      });
    } else if (actionData?.status == 201) {
      toast.success('You registered successfully', {
        position: 'top-center',
        autoClose: 3000,
      });
      setShowLoanSeekerRegistrationPage(false);
    }
  }, [actionData]);

  function closeOnClick(e) {
    const registerPage = registPage.current;
    if (!registerPage.contains(e.target)) {
      setShowLoanSeekerRegistrationPage(false);
    }
  }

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
        <Form method='POST'>
          <input type='hidden' name='type' value={'loanSeeker'} />
          <div className={styles.formInputFieldContainer}>
            <div className={styles.inputAndIconsContainer}>
              <img src='./icons/user.png' alt='' className={styles.icon} />
              <input
                name='firstName'
                type='text'
                required
                minLength={3}
                maxLength={20}
                placeholder='First Name'
                className={styles.inputField}
              />
            </div>
            {fieldErrors.firstName && <p>{fieldErrors.firstName}</p>}
          </div>
          <div className={styles.formInputFieldContainer}>
            <div className={styles.inputAndIconsContainer}>
              <img src='./icons/user.png' alt='' className={styles.icon} />
              <input
                name='lastName'
                type='text'
                required
                minLength={3}
                maxLength={20}
                placeholder='Last Name'
                className={styles.inputField}
              />
            </div>
            {fieldErrors.lastName && <p>{fieldErrors.lastName}</p>}
          </div>
          <div className={styles.formInputFieldContainer}>
            <div className={styles.inputAndIconsContainer}>
              <img src='./icons/mail.png' alt='' className={styles.icon} />
              <input
                name='email'
                type='email'
                required
                placeholder='Email Address'
                className={styles.inputField}
              />
            </div>
            {fieldErrors.email && <p>{fieldErrors.email}</p>}
          </div>
          <div className={styles.formInputFieldContainer}>
            <div className={styles.inputAndIconsContainer}>
              <img src='./icons/user.png' alt='' className={styles.icon} />
              <input
                name='mobile'
                type='number'
                required
                minLength={10}
                maxLength={12}
                placeholder='Mobile no.'
                className={styles.inputField}
              />
            </div>
            {fieldErrors.mobile && <p>{fieldErrors.mobile}</p>}
          </div>
          <div className={styles.formInputFieldContainer}>
            <div className={styles.inputAndIconsContainer}>
              <img src='./icons/padlock.png' alt='' className={styles.icon} />
              <input
                name='pwd'
                type='password'
                pattern='^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$'
                required
                placeholder='Password'
                className={styles.inputField}
                onChange={(e) => {
                  setPasswordToConfirm(e.target.value);
                }}
              />
            </div>
            {fieldErrors.pwd && <p>{fieldErrors.pwd}</p>}
          </div>
          <div className={styles.formInputFieldContainer}>
            <div className={styles.inputAndIconsContainer}>
              <img src='./icons/padlock.png' alt='' className={styles.icon} />
              <input
                name='pwd'
                type='password'
                pattern='^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$'
                required
                placeholder='Confirm Password'
                className={styles.inputField}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                }}
              />
            </div>
            {isPasswordMatching && (
              <p
                className={
                  isPasswordMatching == 'Password is Matched'
                    ? styles.green
                    : ''
                }
              >
                {isPasswordMatching}
              </p>
            )}
          </div>
          <button
            type='submit'
            className={styles.signBtn}
            disabled={isSubmiting}
            onClick={() => setClearingFieldErrors(true)}
          >
            {isSubmiting ? 'Signing up...' : 'Sign up'}
          </button>
        </Form>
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
              setShowLoanSeekerRegistrationPage(false);
            }}
          >
            Sign in
          </span>
        </div>
      </div>
    </div>
  );
}

export default LoanSeekerRegistrationPage;
