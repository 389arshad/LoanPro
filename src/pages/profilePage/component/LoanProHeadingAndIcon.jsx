import styles from './LoanProHeadingAndIcon.module.css';
function LoanProHeadingAndIcon({ color = false }) {
  return (
    <div className={styles.flexforHeading}>
      <img src='./icons/bulb_icon.png' alt='bulb icon' />
      <h2 className={color && styles.headingColor}>LoanPro</h2>
    </div>
  );
}

export default LoanProHeadingAndIcon;
