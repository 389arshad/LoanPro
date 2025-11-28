import EditFormHeading from './component/EditFormHeading';
import styles from './CompanyEdit.module.css';
function CompanyEdit() {
  return (
    <div className={styles.companyEditContainer}>
      <div className={styles.editPageHeading}>
        <EditFormHeading>Edit Your Profile</EditFormHeading>
      </div>
      <form className={styles.companyDetailsForm}>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='name' className={styles}>
            Name
          </label>
          <input type='text' id='name' />
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='lice' className={styles}>
            Licence number
          </label>
          <input type='text' id='lice' />
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='add' className={styles}>
            Address, city
          </label>
          <input type='text' id='add' />
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='state' className={styles}>
            State
          </label>
          <input type='text' id='state' />
        </div>
      </form>
    </div>
  );
}

export default CompanyEdit;
