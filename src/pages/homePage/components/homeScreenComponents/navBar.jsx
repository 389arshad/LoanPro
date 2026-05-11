import { NavLink } from 'react-router-dom';
import styles from './navBar.module.css';
import { useContext, useState } from 'react';
import { AuthenticationContext } from '../../../authContext/getUseContext';

function NavBar({
  setIsLoginVisible,
  setShowRegsitrationOption,
  setMakeHeroSectionBlurIFMenuOpen,
}) {
  const [displayOrHideNavItems, setDisplayOrHideNavItems] = useState(false);
  const { isAuthenticated } = useContext(AuthenticationContext);
  return (
    <div className={styles.navParentDiv}>
      <div className={styles.nav}>
        <div
          className={
            displayOrHideNavItems
              ? `${styles.iconAndCompNameContainer} ${styles.hideIconAndCompNameContainerAndCloseIcon}`
              : `${styles.iconAndCompNameContainer}`
          }
        >
          <img src='/icons/bulb_icon.png' className={styles.img} />
          <span className={styles.companyName}>LoanPro</span>
        </div>
        <img
          src='/icons/hamburger.png'
          alt=''
          className={
            displayOrHideNavItems
              ? `${styles.navIcon} ${styles.hideHamburgerIcon}`
              : styles.navIcon
          }
          onClick={() => {
            setDisplayOrHideNavItems((e) => !e);
            setMakeHeroSectionBlurIFMenuOpen((e) => !e);
          }}
        />
        <div
          className={
            displayOrHideNavItems
              ? `${styles.navItemsAndBtnContainer} ${styles.displayOrHide} ${styles.displayNavItems}`
              : `${styles.navItemsAndBtnContainer} ${styles.displayOrHide} ${styles.hideNavItems}`
          }
        >
          <img
            src='/icons/close.png'
            alt=''
            className={
              displayOrHideNavItems
                ? `${styles.closeIcon} ${styles.hideIconAndCompNameContainerAndCloseIcon}`
                : `${styles.closeIcon}`
            }
            onClick={() => {
              setDisplayOrHideNavItems((e) => !e);
              setMakeHeroSectionBlurIFMenuOpen((e) => !e);
            }}
          />
          <nav className={styles.navContainer}>
            <ul className={styles.navItemContainer}>
              <li>Home</li>
              <li>About Us</li>
              <NavLink to={'/contactUs'} className={styles.link}>
                <li>Contact Us</li>
              </NavLink>
              <li>How it Works</li>
            </ul>
          </nav>
          <div className={styles.LogRegBtnContainer}>
            <div
              className={styles.login}
              onClick={() => {
                setIsLoginVisible(() => {
                  return isAuthenticated ? false : true;
                });
                setDisplayOrHideNavItems(false);
                setMakeHeroSectionBlurIFMenuOpen(true);
              }}
            >
              Login <span className={styles.arrowStyle}>&rarr;</span>
            </div>
            <div
              className={styles.registerbtn}
              onClick={() => {
                setShowRegsitrationOption(true);
                setDisplayOrHideNavItems(false);
                setMakeHeroSectionBlurIFMenuOpen(true);
              }}
            >
              Register Now
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NavBar;
