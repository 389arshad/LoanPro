import styles from './navBar.module.css';

function NavBar() {
  return (
    <div className={styles.navParentDiv}>
      <div className={styles.nav}>
        <div className={styles.iconAndCompNameContainer}>
          <img
            src='../../../public/icons/bulb_icon.png'
            className={styles.img}
          />
          <span className={styles.companyName}>LoanPro</span>
        </div>
        <nav>
          <ul className={styles.navItemContainer}>
            <li>Home</li>
            <li>About us</li>
            <li>Contact us</li>
            <li>How it works</li>
          </ul>
        </nav>
        <div className={styles.LogRegBtnContainer}>
          <div className={styles.login}>
            Login <span className={styles.arrowStyle}>&rarr;</span>
          </div>
          <div className={styles.registerbtn}>Register Now</div>
        </div>
      </div>
    </div>
  );
}

export default NavBar;
