import { useNavigate } from 'react-router-dom';
import LoanProHeadingAndIcon from '../component/LoanProHeadingAndIcon';
import Styles from './LoanProviderProfile.module.css';
function LoanProviderProfile() {
  const navigate = useNavigate();
  return (
    <div className={Styles.profileParentContainer}>
      <div className={Styles.headingAndIconComponentContainer}>
        <LoanProHeadingAndIcon />
      </div>
      <div className={Styles.mobileView}></div>
      <div className={Styles.profileContainer}>
        <div className={Styles.profileImageAndNameContainer}>
          <img src='/images/user-1.jpg' alt='' className={Styles.profileImg} />
          <h3>Chris</h3>
          <p className={Styles.paragraph}>A+ Rated Loan Provider</p>
          <span className={Styles.horizontalBar}></span>
          <div className={Styles.ratingAndStatusContainer}>
            <div>
              <img src='/icons/star.png' alt='' />
              <p>4.7</p>
            </div>
            <div>
              <img src='' alt='' />
              <p>20+Loans Funded</p>
            </div>
          </div>
        </div>
        <div className={Styles.textContainer}>
          <h1>trusted by borrowers, backed by results</h1>
          <p>
            Helping clients secure the right loans with speed, accuracy, and
            expert support every step of the way
          </p>
        </div>
      </div>
      <div className={Styles.btnAndIconContainer}>
        <div className={Styles.btn}>Go to dashboard</div>
        <div
          className={Styles.editBtn}
          onClick={() => navigate('./edit', { replace: true })}
        >
          Edit Details
        </div>
        <img
          src='./icons/pen.png'
          alt=''
          className={Styles.penIcon}
          onClick={() => navigate('./edit', { replace: true })}
        />
      </div>
    </div>
  );
}

export default LoanProviderProfile;
