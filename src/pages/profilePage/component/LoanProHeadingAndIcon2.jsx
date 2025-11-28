import styles from './LoanProHeadingAndIcon2.module.css';
function LoanProHeadingAndIcon2({ color = false }) {
  return (
    <div className={styles.flexforHeading}>
      <img src='/icons/bulb_icon.png' alt='bulb icon' />
      <h2 className={color && styles.headingColor}>LoanPro</h2>
    </div>
  );
}

export default LoanProHeadingAndIcon2;
