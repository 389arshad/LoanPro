import { useContext, useRef, useState } from 'react';
import styles from './LoginForm.module.css';
import LoginResetPageButton from './LoginResetPageButton';
import api from '../../../util/api';
import { AuthenticationContext } from '../../../authContext/getUseContext';
import Loader from '../../../commonComponent/LoadingSpinner';
import { toast } from 'react-toastify';
function LoginForm({
  setIsLoginVisible,
  setIsRegistrationPageVisible,
  setShowRegsitrationOption,
}) {
  const childElementLoginForm = useRef({});
  const [error, setError] = useState({});
  const [loginFormData, setLoginFormData] = useState({});
  const { login } = useContext(AuthenticationContext);
  const [isApiProcessing, setIsApiProcessing] = useState(false);
  const handleParenElementClickToCloseTheLogin = (e) => {
    if (!childElementLoginForm.current.contains(e.target))
      setIsLoginVisible(false);
  };

  // useEffect(() => {
  //   if (isAuthenticated) {
  //     console.log('From inside of useEffect of login form');
  //     setIsLoginVisible(false);
  //     if (authority == 'loanSeeker') {
  //       navigate('/loanSeekerProfile');
  //     } else navigate('/loanProviderProfile');
  //   }
  // }, [isAuthenticated, authority, navigate]);

  async function makeLoginApiCall(e) {
    if (!e.target.checkValidity()) {
      e.preventDefault();
      e.target.reportValidity();
      return;
    }
    e.preventDefault();

    try {
      if (loginFormData.email && loginFormData.password) {
        setIsApiProcessing(true);
        const response = await api.post('/api/v1/login', loginFormData);
        if (response.status == 200) {
          login({
            jwt: response.data.jwt,
            isAuthenticated: true,
            firstName: response.data.firstName,
            lastName: response.data.lastName,
            authority: response.data.authority,
          });
          setIsApiProcessing(false);
          setIsLoginVisible(false);
          // if (authority == 'loanSeeker') navigate('/loanSeekerProfile');
          // else navigate('/loanProviderProfile');
        }
      }
    } catch (error) {
      if (error.response?.status == 401) {
        let message = error.response?.data;
        toast.error(message, {
          position: 'top-center',
          autoClose: 3000,
        });
      }
      if (error.response?.status == 400) {
        const errors = error.response?.data;
        setError(errors);
      }
      // 'ERR_NETWORK'
      if (error.code === 'ERR_CONNECTION_REFUSED') {
        toast.error(
          'Unable to connect to the server, please try again, later',
          {
            position: 'top-center',
            autoClose: 4000,
          }
        );
      } else {
        toast.error('Something went wrong', {
          position: 'top-center',
          autoClose: 4000,
        });
      }
      // console.log(
      //   error.response?.status || error.response?.message || error.message,
      //   error.response?.data
      // );
    } finally {
      setIsApiProcessing(false);
    }
  }

  return (
    <div
      className={styles.backgroundForLoginForm}
      onClick={handleParenElementClickToCloseTheLogin}
    >
      {' '}
      {isApiProcessing && (
        <div className={styles.loadingContainer}>
          <Loader />
        </div>
      )}
      <div
        className={
          isApiProcessing
            ? `${styles.loginFormContainer} ${styles.makeLoginFormBlur}`
            : styles.loginFormContainer
        }
        ref={childElementLoginForm}
      >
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
            <input
              type='email'
              required
              placeholder='Email'
              onChange={(e) =>
                setLoginFormData((prevData) => {
                  return { ...prevData, email: e.target.value };
                })
              }
            />
            {error.email && <p>{error.email}</p>}
          </div>
          <div className={styles.formInputFieldContainer}>
            <label>Password</label>
            <input
              type='password'
              required
              placeholder='Password'
              onChange={(e) =>
                setLoginFormData((prevData) => {
                  return { ...prevData, password: e.target.value };
                })
              }
            />
          </div>
          <p
            onClick={() => {
              setIsRegistrationPageVisible(true);
              setIsLoginVisible(false);
            }}
          >
            Forgot password?
          </p>
          <button
            type='submit'
            className={styles.signBtn}
            onClick={makeLoginApiCall}
          >
            Sign in
          </button>
        </form>
        <div className={styles.registerHereContainer}>
          <p>Don't have an acount yet?</p>
          <span
            onClick={() => {
              setShowRegsitrationOption(true);
              setIsLoginVisible(false);
            }}
          >
            Register here
          </span>
        </div>
      </div>
    </div>
  );
}

export default LoginForm;
