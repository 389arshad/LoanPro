import EditFormHeading from '../LoanProvider/component/EditFormHeading';
import styles from './LoanSeekerResidentDetails.module.css';
function LoanSeekerResidentDetails() {
  return (
    <div className={styles.widthOfTheFormContainer}>
      <div className={styles.editPageHeading}>
        <EditFormHeading>Edit Your Profile</EditFormHeading>
      </div>
      <form>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='name' className={styles}>
            Address
          </label>
          <input type='text' id='name' placeholder='ward no. 10 gandhi chouk' />
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='email' className={styles}>
            City
          </label>
          <input type='email' id='email' placeholder='Gandhi nagar' />
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='company' className={styles}>
            District
          </label>
          <input type='text' id='company' placeholder='Gandhi nagar' />
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='company' className={styles}>
            State
          </label>
          <input type='text' id='company' placeholder='Gujrat' />
        </div>
      </form>
    </div>
  );
}

export default LoanSeekerResidentDetails;
