import { NavLink, Outlet, useLocation } from 'react-router-dom';
import LoanProHeadingAndIcon from '../component/LoanProHeadingAndIcon';
import ButtonForEditNavigation from './component/ButtonForEditNavigation';
// import styles from './LoanProviderProfileEdit.module.css';
import styles from '../LoanSeeker/LoanSeekerProfileEdit.module.css';
import { useState } from 'react';

function LoanProviderProfileEdit() {
  const [activeBtn, setActiveBtn] = useState(1);
  const currentEditPage = useLocation().pathname.split('/').at(-1);

  return (
    <div className={styles.editProfileContainer}>
      {/* <LoanProHeadingAndIcon /> */}
      <div
        className={
          currentEditPage !== 'basic' ? styles.topHeaderOfMobileView : ''
        }
      >
        <div
          className={
            currentEditPage === 'basic'
              ? styles.displayOrNot
              : styles.loanProHeadingAndCloseIconContainer
          }
        >
          <LoanProHeadingAndIcon />
          <img
            src='/icons/hamburger.png'
            alt=''
            className={styles.hamburgerIcon}
          />
        </div>
        <h2
          className={
            currentEditPage === 'basic'
              ? styles.displayOrNotHeading
              : styles.heading
          }
        >
          {currentEditPage === 'company'
            ? 'Company Details'
            : currentEditPage === 'loansHistory'
              ? 'Loan History'
              : ''}
        </h2>
      </div>
      <div className={styles.btnAndEditDetailsFormContainere}>
        <div className={styles.btnContainer}>
          <NavLink
            to={'./'}
            className={({ isActive }) => {
              if (isActive) setActiveBtn(1);
              return styles.removeUnderline;
            }}
          >
            <ButtonForEditNavigation
              btnNum={1}
              activeBtn={activeBtn}
              setActiveBtn={setActiveBtn}
            >
              Basics
            </ButtonForEditNavigation>
          </NavLink>
          <NavLink
            to={'./company'}
            className={({ isActive }) => {
              if (isActive) setActiveBtn(2);
              return styles.removeUnderline;
            }}
          >
            <ButtonForEditNavigation
              btnNum={2}
              activeBtn={activeBtn}
              setActiveBtn={setActiveBtn}
            >
              Company Details
            </ButtonForEditNavigation>
          </NavLink>
          <NavLink
            to={'./loansHistory'}
            className={({ isActive }) => {
              if (isActive) setActiveBtn(3);
              return styles.removeUnderline;
            }}
          >
            <ButtonForEditNavigation
              btnNum={3}
              activeBtn={activeBtn}
              // setActiveBtn={setActiveBtn}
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
