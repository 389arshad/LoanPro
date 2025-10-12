import { NavLink, Outlet } from 'react-router-dom';
import LoanProHeadingAndIcon from '../component/LoanProHeadingAndIcon';
import ButtonForEditNavigation from './component/ButtonForEditNavigation';
import styles from './LoanProviderProfileEdit.module.css';
import { useState } from 'react';

function LoanProviderProfileEdit() {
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
          <NavLink to={'./company'} className={styles.removeUnderline}>
            <ButtonForEditNavigation
              btnNum={2}
              activeBtn={activeBtn}
              setActiveBtn={setActiveBtn}
            >
              Company Details
            </ButtonForEditNavigation>
          </NavLink>
          <NavLink to={'./loansHistory'} className={styles.removeUnderline}>
            <ButtonForEditNavigation
              btnNum={3}
              activeBtn={activeBtn}
              setActiveBtn={setActiveBtn}
            >
              Loans History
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

export default LoanProviderProfileEdit;
