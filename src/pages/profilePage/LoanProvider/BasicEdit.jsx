import EditFormHeading from './component/EditFormHeading';
import styles from './BasicEdit.module.css';
function BasicEdit() {
  return (
    <div>
      <EditFormHeading>Edit Your Profile</EditFormHeading>
      <div className={styles.profileImageResetConatainer}>
        <img src='../../../../public/images/user-1.jpg' alt='' />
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
