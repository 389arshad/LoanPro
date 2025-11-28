import EditFormHeading from '../LoanProvider/component/EditFormHeading';
import styles from './LoanSeekerEmploymentAndIncome.module.css';
function LoanSeekerEmploymentAndIncome() {
  return (
    <div className={styles.widthOfTheFormContainer}>
      <div className={styles.editPageHeading}>
        <EditFormHeading>Edit Your Profile</EditFormHeading>
      </div>
      <form>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='name' className={styles}>
            Company Name
          </label>
          <input type='text' id='name' placeholder='TCS' />
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='email' className={styles}>
            Work Email
          </label>
          <input type='email' id='email' placeholder='rahul123@gmail.com' />
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='company' className={styles}>
            Monthly Income
          </label>
          <input type='text' id='company' placeholder='70,000' />
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='company' className={styles}>
            Period of Work
          </label>
          <input type='text' id='company' placeholder='DD/MM/YYYY' />
        </div>
      </form>
    </div>
  );
}

export default LoanSeekerEmploymentAndIncome;
