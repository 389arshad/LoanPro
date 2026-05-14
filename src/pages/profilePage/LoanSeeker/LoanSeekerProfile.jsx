import styles from './LoanSeekerProfile.module.css';
import LoanProHeadingAndIcon from '../component/LoanProHeadingAndIcon';
import { useLoaderData, useNavigate } from 'react-router-dom';
import TopMenuBar from './component/TopMenuBar';
import { toast } from 'react-toastify';
import { useEffect, useRef, useState } from 'react';
import LoanSeekerMenu from './component/LoanSeekerMenu';
function LoanSeekerProfile() {
  const navigate = useNavigate();

  const loaderData = useLoaderData();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [profileData, setProfileData] = useState(undefined);

  const profilePicRef = useRef(null);

  useEffect(() => {
    if (loaderData) {
      const { profileDataResponse, profileImageResponse } = loaderData;

      console.log(profileDataResponse, profileImageResponse?.status);

      if (profileDataResponse?.status == 200)
        setProfileData(profileDataResponse.data);
      else if (profileDataResponse?.status == 400)
        toast.error('There is some problem occure', {
          position: 'top-center',
          autoClose: 3000,
        });

      if (profileImageResponse?.status == 200) {
        const imgData = profileImageResponse.data;

        const imgAsUrl = URL.createObjectURL(imgData);

        profilePicRef.current.src = imgAsUrl;
      } else if (
        profileDataResponse?.status == 400 ||
        profileDataResponse?.status == 500
      )
        toast.error(profileImageResponse.data.message, {
          position: 'top-center',
          autoClose: 3000,
        });
      else if (profileImageResponse?.status == 404) {
        profileDataResponse.data.gender
          ? profileDataResponse.data.gender == 'Male'
            ? (profilePicRef.current.src = '/icons/male-profile-icon.png')
            : (profilePicRef.current.src = '/icons/female-profile-icon.png')
          : (profilePicRef.current.src = '/icons/male-profile-icon.png');
      }

      if (!profilePicRef.current.src) {
        profileDataResponse.data.gender
          ? profileDataResponse.data.gender == 'Male'
            ? (profilePicRef.current.src = '/icons/male-profile-icon.png')
            : (profilePicRef.current.src = '/icons/female-profile-icon.png')
          : (profilePicRef.current.src = '/icons/male-profile-icon.png');
      }
    }
  }, [loaderData]);

  return (
    <>
      <TopMenuBar
        firstLink={'/loanSeekerProfile'}
        secondLink={'/loanSeekerDashBoard/overView'}
      />
      <div>
        <div className={styles.seekerHeader}>
          {isMenuOpen && (
            <LoanSeekerMenu role={'loanSeeker'} setIsMenuOpen={setIsMenuOpen} />
          )}
          <img
            src='/icons/hamburger.png'
            alt=''
            className={styles.menuIcon}
            onClick={() => setIsMenuOpen(true)}
          />
          <div className={styles.iconAndName}>
            <LoanProHeadingAndIcon />
          </div>
          <div className={styles.headingContainer}>
            <h1>Get matched with the right lender for your financial goals</h1>
          </div>
          <img
            alt='person image'
            ref={profilePicRef}
            className={styles.userImage}
          />
        </div>
        <div className={styles.loanSeekerDetailsContainer}>
          <div>
            <h4 className={styles.seekerName}>{profileData?.fullName}</h4>
            <div className={styles.locationContainer}>
              <img src='/icons/pin.png' alt='' className={styles.locIcon} />
              <p>{`${profileData?.city}, ${profileData?.state}`}</p>
            </div>
            <p className={styles.intent}>Looking for personal loan solution</p>
            <div className={styles.btnAndIconContainer}>
              <button className={styles.btn}>Request a loan</button>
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
            <button
              className={styles.editBtn}
              onClick={() => navigate('./edit', { replace: true })}
            >
              Edit Details
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default LoanSeekerProfile;
