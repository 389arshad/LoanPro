import styles from './LoanProHeadingAndIcon.module.css';
function LoanProHeadingAndIcon() {
  return (
    <div className={styles.flexforHeading}>
      <img src='../../../../public/icons/bulb_icon.png' alt='bulb icon' />
      <h2>LoanPro</h2>
    </div>
  );
}

export default LoanProHeadingAndIcon;
