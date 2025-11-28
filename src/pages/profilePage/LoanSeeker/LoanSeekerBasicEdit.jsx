import EditFormHeading from '../LoanProvider/component/EditFormHeading';
import styles from './LoanSeekerProfleEditCommonStyle.module.css';
function LoanSeekerBasicEdit() {
  return (
    <div className={styles.basicEditContainer}>
      <div className={styles.headingAndProfileResetContainer}>
        <div className={styles.headingAndIconContainer}>
          <EditFormHeading>Edit Your Profile</EditFormHeading>
          <img
            src='/icons/hamburger.png'
            alt=''
            className={styles.hamburgerIcon}
          />
        </div>
        <div className={styles.profileImageResetConatainer}>
          <img
            src='/images/user-2.jpg'
            alt=''
            className={styles.profileImage}
          />
          <div className={styles.btnContainer}>
            <button className={styles.plusBtn}>
              <img src='/icons/plus.png' alt='' />
              Upload new picture
            </button>
            <button>remove</button>
          </div>
        </div>
        <h2 className={styles.editProfileHeading}>Basic Details</h2>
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
