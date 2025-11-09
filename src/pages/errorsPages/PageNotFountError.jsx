import { NavLink } from 'react-router-dom';
import LoanProHeadingAndIcon from '../profilePage/component/LoanProHeadingAndIcon';
import styles from './PageNotFountError.module.css';
import BackToHomeBtn from '../commonComponent/BackToHomeBtn';
function PageNotFountError() {
  return (
    <div>
      <div className={styles.topBar}>
        <LoanProHeadingAndIcon />
      </div>
      <div className={styles.imgAndTextContainer}>
        <div className={styles.imgContainer}>
          <img src='/images/pageNotFound.jpg' alt='' />
          <div className={styles.textContainer}>
            <h3>page not found!</h3>
            <p>This page is missing, but their is planty more to explore</p>
            <BackToHomeBtn />
          </div>
        </div>
      </div>
    </div>
  );
}

export default PageNotFountError;
