import { useEffect, useRef, useState } from 'react';
import styles from './LoanProviderRegistrationPage.module.css';
import LoanProLogoAndHeading from '../../../commonComponent/LoanProLogoAndHeading';
import { Form, useActionData, useNavigation } from 'react-router-dom';
import { toast } from 'react-toastify';

function LoanProviderRegistrationPage({
  setIsLoginVisible,
  setShowLoanProviderRegistrationPage,
}) {
  const registPage = useRef(null);
  const navigation = useNavigation();
  const actionData = useActionData();
  const [fieldErrors, setFieldErrors] = useState({});

  const [passwordToConfirm, setPasswordToConfirm] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isPasswordMatching, setIsPasswordMatching] = useState('');

  const isFormSubmiting = navigation.state == 'submitting';
  const resetForm = useRef(null);
  const [handled, setHandled] = useState(true);
  const [isMessageFortoastEnabled, setIsMessageFortoastEnabled] =
    useState(false);
  useEffect(() => {
    if (isFormSubmiting) setHandled(false);
  }, [navigation.state]);

  useEffect(() => {
    if (passwordToConfirm && confirmPassword) {
      if (passwordToConfirm == confirmPassword) {
        setIsPasswordMatching(() => 'Password is Matched');
      } else setIsPasswordMatching(() => 'Password is not matching');
    } else setIsPasswordMatching(() => '');
  }, [passwordToConfirm, confirmPassword]);

  useEffect(() => {
    if (navigation.state == 'submitting') {
      setIsMessageFortoastEnabled(true);
    }
  }, [navigation.state]);

  useEffect(() => {
    if (isMessageFortoastEnabled) {
      if (actionData?.status == 400) {
        setFieldErrors(actionData.data);
      } else if (actionData?.status == 409) {
        toast.info(actionData.data.alreadyRegistered, {
          position: 'top-center',
          autoClose: 5000,
        });   
        console.log(actionData.data);
      } else if (actionData?.status == 201 && !handled) {
        resetForm.current?.reset();
        toast.success('You registered successfully', {
          position: 'top-center',
          autoClose: 3000,
        });
        setShowLoanProviderRegistrationPage(false);
        setHandled(true);
      }
      setIsMessageFortoastEnabled(false);
    }
  }, [actionData]);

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
        <LoanProLogoAndHeading />
        <p className={styles.paragraph}>Join us as a trusted loan provider</p>
        <Form method='POST' ref={resetForm}>
          <input type='hidden' name='type' value={'loanProvider'} />
          <div className={styles.formInputFieldContainer}>
            <div className={styles.inputAndIconsContainer}>
              <img src='./icons/user.png' alt='' className={styles.icon} />
              <input
                type='text'
                name='firstName'
                required
                minlength='3'
                maxlength='20'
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
                minlength='3'
                maxlength='20'
                placeholder='Last Name'
                className={styles.inputField}
              />
            </div>
            {fieldErrors.lastName && <p>{fieldErrors.lastName}</p>}
          </div>
          <div className={styles.formInputFieldContainer}>
            <div className={styles.inputAndIconsContainer}>
              <img src='./icons/user.png' alt='' className={styles.icon} />
              <input
                name='mobile'
                type='number'
                required
                minlength='10'
                maxlength='13'
                placeholder='Mobile No.'
                className={styles.inputField}
              />
            </div>
            {fieldErrors.mobile && <p>{fieldErrors.mobile}</p>}
          </div>
          <div className={styles.formInputFieldContainer}>
            <div className={styles.inputAndIconsContainer}>
              <img src='./icons/mail.png' alt='' className={styles.icon} />
              <input
                type='email'
                name='email'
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
                type='text'
                name='companyName'
                required
                placeholder='Company Name'
                className={styles.inputField}
              />
            </div>
            {fieldErrors.companyName && <p>{fieldErrors.companyName}</p>}
          </div>
          <div className={styles.formInputFieldContainer}>
            <div className={styles.inputAndIconsContainer}>
              <img src='./icons/padlock.png' alt='' className={styles.icon} />
              <input
                type='text'
                required
                name='licenseId'
                placeholder='License Id'
                className={styles.inputField}
              />
            </div>
            {fieldErrors.licenceId && <p>{fieldErrors.licenceId}</p>}
          </div>
          <div className={styles.formInputFieldContainer}>
            <div className={styles.inputAndIconsContainer}>
              <img src='./icons/padlock.png' alt='' className={styles.icon} />
              <input
                type='password'
                required
                name='pwd'
                minlength='8'
                maxlength='25'
                pattern='^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$'
                placeholder='Password'
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                }}
                className={styles.inputField}
              />
            </div>
            {fieldErrors.pwd && <p>{fieldErrors.pwd}</p>}
          </div>
          <div className={styles.formInputFieldContainer}>
            <div className={styles.inputAndIconsContainer}>
              <img src='./icons/padlock.png' alt='' className={styles.icon} />
              <input
                type='password'
                required
                name='pwd'
                minlength='8'
                maxlength='25'
                pattern='^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$'
                placeholder='Confirm Password'
                onChange={(e) => {
                  setPasswordToConfirm(e.target.value);
                }}
                className={styles.inputField}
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
            disabled={isFormSubmiting}
          >
            {isFormSubmiting ? 'Submiting...' : 'Submit'}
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

// export { loanSeekerRegistrationAction };

export default LoanProviderRegistrationPage;
