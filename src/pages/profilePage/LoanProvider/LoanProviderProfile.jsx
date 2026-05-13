import { useLoaderData, useNavigate, useNavigation } from 'react-router-dom';
import LoanProHeadingAndIcon from '../component/LoanProHeadingAndIcon';
import Styles from './LoanProviderProfile.module.css';
import TopMenuBar from '../LoanSeeker/component/TopMenuBar';
import { useEffect, useRef, useState } from 'react';
import LoanSeekerMenu from '../LoanSeeker/component/LoanSeekerMenu';
import Loader from '../../commonComponent/LoadingSpinner';
import ProfilePictureEditComponent from './component/ProfilePictureEditComponent';

function LoanProviderProfile() {
  const navigate = useNavigate();
  const navigation = useNavigation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [loanProviderDetails, setLoanProviderDetails] = useState(undefined);

  const loaderData = useLoaderData();
  const imgRef = useRef(null);

  useEffect(() => {
    console.log(navigation.state);
  }, [navigation]);

  useEffect(() => {
    // if (loaderData.status == 200) {
    //   setLoanProviderDetails(loaderData.data);
    //   console.log(loaderData.data);
    // }

    if (Object.keys(loaderData).length > 0) {
      const { profileDetailsData, profilePicData } = loaderData;

      console.log(profileDetailsData, profilePicData);
      if (profileDetailsData?.status == 200) {
        setLoanProviderDetails(profileDetailsData.data);
      }

      if (profilePicData?.status == 200) {
        const imgFile = profilePicData.data;

        const imgData = URL.createObjectURL(imgFile);

        imgRef.current.src = imgData;
      } else {
        profileDetailsData.data.gender
          ? profileDetailsData.data.gender == 'Male'
            ? (imgRef.current.src = '/icons/male-profile-icon.png')
            : (imgRef.current.src = '/icons/female-profile-icon.png')
          : (imgRef.current.src = '/icons/male-profile-icon.png');
      }
    }
  }, [loaderData]);

  return (
    <>
      <TopMenuBar
        firstLink='/loanProviderProfile'
        secondLink='/loanProviderDashboard'
        isRequestLoanEnabled={false}
      />
      <div className={Styles.loaderPositioning}>
        {navigation.state == 'loading' && <Loader />}
      </div>
      <div className={Styles.profileParentContainer}>
        {isMenuOpen && (
          <LoanSeekerMenu role={'loanProvider'} setIsMenuOpen={setIsMenuOpen} />
        )}
        <img
          src='/icons/hamburger.png'
          className={Styles.menuIcon}
          onClick={() => setIsMenuOpen(true)}
        />
        <div className={Styles.headingAndIconComponentContainer}>
          <LoanProHeadingAndIcon />
        </div>
        <div className={Styles.mobileView}></div>
        <div className={Styles.profileContainer}>
          <div className={Styles.profileImageAndNameContainer}>
            <img
              src='/icons/female-profile-icon.png'
              alt=''
              ref={imgRef}
              className={Styles.profileImg}
            />
            <h3>{loanProviderDetails && loanProviderDetails.firstName}</h3>
            <p className={Styles.paragraph}>A+ Rated Loan Provider</p>
            <span className={Styles.horizontalBar}></span>
            <div className={Styles.ratingAndStatusContainer}>
              <div>
                <img src='/icons/star.png' alt='' />
                <p>4.7</p>
              </div>
              <div>
                {/* <img src='' alt='' /> */}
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
    </>
  );
}

export default LoanProviderProfile;
