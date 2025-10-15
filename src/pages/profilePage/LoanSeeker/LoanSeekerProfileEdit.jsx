import { useState } from 'react';
import styles from './LoanSeekerProfileEdit.module.css';
import ButtonForEditNavigation from '../LoanProvider/component/ButtonForEditNavigation';
import { NavLink, Outlet } from 'react-router-dom';
import LoanProHeadingAndIcon from '../component/LoanProHeadingAndIcon';
function LoanSeekerProfileEdit() {
  const [activeBtn, setActiveBtn] = useState(1);
  return (
    <div className={styles.editProfileContainer}>
      <LoanProHeadingAndIcon />
      <div className={styles.btnAndEditDetailsFormContainere}>
        <div className={styles.btnContainer}>
          <NavLink to={'./'} className={styles.removeUnderline}>
            <ButtonForEditNavigation
              btnNum={1}
              activeBtn={activeBtn}
              setActiveBtn={setActiveBtn}
            >
              Basics
            </ButtonForEditNavigation>
          </NavLink>
          <NavLink to={'./employmentIncome'} className={styles.removeUnderline}>
            <ButtonForEditNavigation
              btnNum={2}
              activeBtn={activeBtn}
              setActiveBtn={setActiveBtn}
            >
              Employment & Income
            </ButtonForEditNavigation>
          </NavLink>
          <NavLink to={'./residentDetails'} className={styles.removeUnderline}>
            <ButtonForEditNavigation
              btnNum={3}
              activeBtn={activeBtn}
              setActiveBtn={setActiveBtn}
            >
              Resident Details
            </ButtonForEditNavigation>
          </NavLink>
          <NavLink to={'./loanHistory'} className={styles.removeUnderline}>
            <ButtonForEditNavigation
              btnNum={4}
              activeBtn={activeBtn}
              setActiveBtn={setActiveBtn}
            >
              Loan History
            </ButtonForEditNavigation>
          </NavLink>
        </div>
        <div>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default LoanSeekerProfileEdit;
