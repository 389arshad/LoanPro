import styles from './LoanProLogoAndHeading.module.css';
function LoanProLogoAndHeading() {
  return (
    <div className={styles.flexforHeading}>
      <img src='./icons/bulb_icon.png' alt='bulb icon' />
      <h2>LoanPro</h2>
    </div>
  );
}

export default LoanProLogoAndHeading;
