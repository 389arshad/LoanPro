import { useState } from 'react';
import styles from './LoanSeekerProfileEdit.module.css';
import ButtonForEditNavigation from '../LoanProvider/component/ButtonForEditNavigation';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import LoanProHeadingAndIcon from '../component/LoanProHeadingAndIcon';
function LoanSeekerProfileEdit() {
  const currentEditPage = useLocation().pathname.split('/').at(-1);

  const [activeBtn, setActiveBtn] = useState(1);
  return (
    <div className={styles.editProfileContainer}>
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
          {currentEditPage === 'employmentIncome'
            ? 'Employment & Income'
            : currentEditPage === 'residentDetails'
              ? 'Resident details'
              : currentEditPage === 'loanHistory'
                ? 'Loan History'
                : ''}
        </h2>
      </div>

      <div className={styles.btnAndEditDetailsFormContainere}>
        <div className={styles.btnContainer}>
          <NavLink
            to={'./basic'}
            className={({ isActive }) => {
              if (isActive) setActiveBtn(1);
              return styles.removeUnderline;
              // isActive ? styles.removeUnderline : styles.removeUnderline;
            }}
          >
            <ButtonForEditNavigation
              btnNum={1}
              activeBtn={activeBtn}
              // setActiveBtn={setActiveBtn}
            >
              Basics
            </ButtonForEditNavigation>
          </NavLink>
          <NavLink
            to={'./employmentIncome'}
            className={({ isActive }) => {
              if (isActive) setActiveBtn(2);
              return styles.removeUnderline;
              // ? `${styles.removeUnderline}`
              // : styles.removeUnderline;
            }}
          >
            <ButtonForEditNavigation
              btnNum={2}
              activeBtn={activeBtn}
              // setActiveBtn={setActiveBtn}
            >
              Employment & Income
            </ButtonForEditNavigation>
          </NavLink>
          <NavLink
            to={'./residentDetails'}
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
              Resident Details
            </ButtonForEditNavigation>
          </NavLink>
          <NavLink
            to={'./loanHistory'}
            className={({ isActive }) => {
              if (isActive) setActiveBtn(4);
              return styles.removeUnderline;
              // ? `${styles.removeUnderline}`
              // : styles.removeUnderline;
            }}
          >
            <ButtonForEditNavigation
              btnNum={4}
              activeBtn={activeBtn}
              // setActiveBtn={setActiveBtn}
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
