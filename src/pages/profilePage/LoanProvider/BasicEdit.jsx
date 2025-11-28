import EditFormHeading from './component/EditFormHeading';
// import styles from './BasicEdit.module.css';
import styles from '../LoanSeeker/LoanSeekerProfleEditCommonStyle.module.css';
function BasicEdit() {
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
          <input type='text' id='name' />
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='email' className={styles}>
            Email
          </label>
          <input type='email' id='email' />
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='company' className={styles}>
            Company
          </label>
          <input type='text' id='company' />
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

export default BasicEdit;
