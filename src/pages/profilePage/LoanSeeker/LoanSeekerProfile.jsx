import styles from './LoanSeekerProfile.module.css';
import LoanProHeadingAndIcon from '../component/LoanProHeadingAndIcon';
import { useNavigate } from 'react-router-dom';
function LoanSeekerProfile() {
  const navigate = useNavigate();
  return (
    <div>
      <div className={styles.seekerHeader}>
        <div className={styles.iconAndName}>
          <LoanProHeadingAndIcon />
        </div>
        <div className={styles.headingContainer}>
          <h1>Get matched with the right lender for your financial goals</h1>
        </div>
        <img
          src='/images/user-3.jpg'
          alt='person image'
          className={styles.userImage}
        />
      </div>
      <div className={styles.loanSeekerDetailsContainer}>
        <div>
          <h4 className={styles.seekerName}>Ramesh Verma</h4>
          <div className={styles.locationContainer}>
            <img src='/icons/pin.png' alt='' className={styles.locIcon} />
            <p>Mumbai, Maharashtra</p>
          </div>
          <p className={styles.intent}>Looking for personal loan solution</p>
          <div className={styles.btnAndIconContainer}>
            <div className={styles.btn}>Request a loan</div>
            <img
              src='/icons/pen.png'
              alt=''
              className={styles.penIcon}
              onClick={() => navigate('./edit', { replace: true })}
            />
          </div>
        </div>
        <div className={styles.personalDetailsContainer}>
          <h3>Financial Details</h3>
          <div className={styles.personalDetails}>
            <div>
              <p>Credit score: </p> <span className={styles.span}>750</span>
            </div>
            <div>
              <p>Annual income: </p>
              <span className={styles.span}>6-8 LPA</span>
            </div>
            <span className={styles.moreDetails}>+3more</span>
          </div>
          <div className={styles.loanPup}>
            <p>Loan Purpose:</p>
            <span>Education, Home Renovation</span>
          </div>
        </div>
        <div className={styles.btnContainer}>
          <button className={styles.reqBtn}>Request a Loan</button>
          <button className={styles.editBtn}>Edit Details</button>
        </div>
      </div>
    </div>
  );
}

export default LoanSeekerProfile;
