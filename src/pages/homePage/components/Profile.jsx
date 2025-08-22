import styles from './profile.module.css';
function Profile() {
  return (
    <div className={styles.profile}>
      <div className={styles.profileDataContainer}>
        <div className={styles.profileNameContainer}>
          <img
            src='../../../../public/images/user-2.jpg'
            alt=''
            className={styles.profileImg}
          />
          <span className={styles.name}>Rahul Verma</span>
          <span className={styles.profession}>Student</span>
        </div>
        <div className={styles.status}>
          <span>&#x2713;</span>Verified
        </div>
      </div>
      <div className={styles.profileDescription}>
        <div className={styles.rating}>
          <img
            src='../../../../public/icons/star.png'
            alt='star icon'
            className={styles.starIcon}
          />
          <img
            src='../../../../public/icons/star.png'
            alt='star icon'
            className={styles.starIcon}
          />
          <img
            src='../../../../public/icons/star.png'
            alt='star icon'
            className={styles.starIcon}
          />
          <img
            src='../../../../public/icons/star.png'
            alt='star icon'
            className={styles.starIcon}
          />
          <img
            src='../../../../public/icons/star.png'
            alt='star icon'
            className={styles.starIcon}
          />
        </div>
        <p>
          “I received ₹1.5 lakhs in just 2 days — and I didn’t have to submit a
          single physical document! The entire process was digital, smooth, and
          hassle-free. LoanPro made borrowing unbelievably easy. ”
        </p>
        <div className={styles.location}>
          <img
            src='../../../../public/icons/location.png'
            alt='location icon'
            className={styles.locationIcon}
          />
          <span>Mumbai</span>
        </div>
      </div>
    </div>
  );
}

export default Profile;
