import { NavLink } from 'react-router-dom';
import styles from './PageToDisplayAfterUserSubmitContactEmailMessage.module.css';
import LoanProHeadingAndIcon from '../profilePage/component/LoanProHeadingAndIcon';
import BackToHomeBtn from '../commonComponent/BackToHomeBtn';
function PageToDisplayAfterUserSubmitContactEmailMessage() {
  return (
    <div className={styles.mainBody}>
      <div className={styles.topBar}>
        <LoanProHeadingAndIcon />
      </div>
      <div className={styles.messsageAndBtnContainer}>
        <p>Thank you, we get back to you soon</p>
        <BackToHomeBtn />
      </div>
    </div>
  );
}

export default PageToDisplayAfterUserSubmitContactEmailMessage;
