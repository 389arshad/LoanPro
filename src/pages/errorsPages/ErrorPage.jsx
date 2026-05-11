import { NavLink, useRouteError } from 'react-router-dom';
import LoanProHeadingAndIcon from '../profilePage/component/LoanProHeadingAndIcon';
import styles from './ErrorPage.module.css';
import BackToHomeBtn from '../commonComponent/BackToHomeBtn';
function ErrorPage() {
  const error = useRouteError();
  return (
    <div>
      <div className={styles.topBar}>
        <LoanProHeadingAndIcon />
      </div>
      <div className={styles.imgAndTextContainer}>
        <div className={styles.imgContainer}>
          <img src='/images/pageNotFound.jpg' alt='' />
          <div className={styles.textContainer}>
            <h3>Something want worng!</h3>
            <p>{error.statusText || error.message}</p>
            <BackToHomeBtn />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ErrorPage;
