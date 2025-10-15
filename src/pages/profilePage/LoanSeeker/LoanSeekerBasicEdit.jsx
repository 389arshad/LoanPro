import EditFormHeading from '../LoanProvider/component/EditFormHeading';
import styles from './LoanSeekerProfleEditCommonStyle.module.css';
function LoanSeekerBasicEdit() {
  return (
    <div>
      <EditFormHeading>Edit Your Profile</EditFormHeading>
      <div className={styles.profileImageResetConatainer}>
        <img src='../../../../public/images/user-2.jpg' alt='' />
        <button className={styles.plusBtn}>
          <img src='../../../../public/icons/plus.png' alt='' />
          Upload new picture
        </button>
        <button>remove</button>
      </div>
      <form>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='name' className={styles}>
            Name
          </label>
          <input type='text' id='name' placeholder='Rahul verma' />
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='email' className={styles}>
            Email
          </label>
          <input type='email' id='email' placeholder='rahul123@gmail.com' />
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='company' className={styles}>
            City, State
          </label>
          <input type='text' id='company' placeholder='Mumbai, maharastra' />
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='company' className={styles}>
            Credit Score
          </label>
          <input type='text' id='company' placeholder='750' />
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label type='text' htmlFor='bio' className={styles}>
            Bio
          </label>
          <textarea rows={5} type='text' id='bio' className={styles.bio} />
        </div>
      </form>
    </div>
  );
}

export default LoanSeekerBasicEdit;
