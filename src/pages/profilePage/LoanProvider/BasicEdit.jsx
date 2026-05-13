import EditFormHeading from './component/EditFormHeading';
// import styles from './BasicEdit.module.css';
import styles from '../LoanSeeker/LoanSeekerProfleEditCommonStyle.module.css';
import TopMenuBar from '../LoanSeeker/component/TopMenuBar';
import { useContext, useEffect, useRef } from 'react';
import { LoanProviderContext } from './loanProviderContextApi';
import EditAndNextDetailsButtonComponent from '../LoanSeeker/component/EditAndNextDetailsButtonComponent';
import SaveCancelBackAndContinueEditBtn from '../LoanSeeker/component/SaveCancelBackAndContinueEditBtn';
function BasicEdit() {
  const {
    setIsMenuOpen,
    loanProviderDetails,
    isEditBtnVisible,
    setIsEditBtnVisible,
    toggleTheEditEnabled,
    setToggleTheEditEnabled,
    editLoanProviderBasicDetails,
    isLoanProviderDataModified,
    setIsEditPrfoileComponentEnable,
  } = useContext(LoanProviderContext);
  const gender = ['Male', 'Female', 'Other'];
  // const [selectedGender, setSelectedGender] = useState('');
  const refForProfilePic = useRef(null);

  useEffect(() => {
    if (loanProviderDetails.profilePic) {
      // setSelectedGender(loanProviderDetails.gender);

      const pictureData = URL.createObjectURL(loanProviderDetails.profilePic);

      refForProfilePic.current.src = pictureData;
    } else {
      loanProviderDetails.gender
        ? loanProviderDetails.gender == 'Male'
          ? (refForProfilePic.current.src = '/icons/male-profile-icon.png')
          : (refForProfilePic.current.src = '/icons/female-profile-icon.png')
        : (refForProfilePic.current.src = '/icons/male-profile-icon.png');
    }
  }, [loanProviderDetails]);

  return (
    <>
      <div className={styles.basicEditContainer}>
        <div className={styles.headingAndProfileResetContainer}>
          <div className={styles.headingAndIconContainer}>
            <EditFormHeading>Edit Your Profile</EditFormHeading>
            <img
              src='/icons/hamburger.png'
              alt=''
              className={styles.hamburgerIcon}
              onClick={() => {
                setIsMenuOpen(true);
                console.log('Its working');
              }}
            />
          </div>
          <div className={styles.profileImageResetConatainer}>
            <img
              alt=''
              className={styles.profileImage}
              ref={refForProfilePic}
            />
            <div className={styles.btnContainer}>
              <button
                className={styles.plusBtn}
                onClick={() => setIsEditPrfoileComponentEnable(true)}
              >
                <img src='/icons/plus.png' alt='' />
                Edit Profile Picture
              </button>
              <button>remove</button>
            </div>
          </div>
          <h2 className={styles.editProfileHeading}>Basic Details</h2>
        </div>
        <form>
          <div className={styles.inputFieldAndLabelConatiner}>
            <label htmlFor='name' className={styles}>
              First Name
            </label>
            <input
              required
              type='text'
              id='name'
              value={loanProviderDetails.firstName || ''}
              disabled={isEditBtnVisible}
              onChange={(e) =>
                editLoanProviderBasicDetails('firstName', e.target.value)
              }
            />
          </div>
          <div className={styles.inputFieldAndLabelConatiner}>
            <label htmlFor='name' className={styles}>
              Last Name
            </label>
            <input
              required
              type='text'
              id='name'
              value={loanProviderDetails.lastName || ''}
              disabled={isEditBtnVisible}
              onChange={(e) =>
                editLoanProviderBasicDetails('lastName', e.target.value)
              }
            />
          </div>
          <div className={styles.inputFieldAndLabelConatiner}>
            <div>
              <label htmlFor='company' className={styles}>
                Gender
              </label>
              <div className={styles.genderItemsContainer}>
                {gender.map((item) => {
                  return (
                    <div
                      className={styles.genderItems}
                      onClick={() => {
                        if (!isEditBtnVisible)
                          editLoanProviderBasicDetails('gender', item);
                      }}
                      key={item}
                    >
                      <label>{item}</label>
                      <input
                        type='checkbox'
                        checked={loanProviderDetails.gender == item}
                        disabled={isEditBtnVisible}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <div className={styles.inputFieldAndLabelConatiner}>
            <label htmlFor='name' className={styles}>
              Mobile Number
            </label>
            <input
              required
              maxLength={13}
              minLength={10}
              type='Number'
              id='name'
              value={loanProviderDetails.mobile || ''}
              disabled={isEditBtnVisible}
              onChange={(e) =>
                editLoanProviderBasicDetails('mobile', e.target.value)
              }
            />
          </div>
          <div className={styles.inputFieldAndLabelConatiner}>
            <label htmlFor='email' className={styles}>
              Email
            </label>
            <input
              required
              type='email'
              id='email'
              value={loanProviderDetails.email || ''}
              disabled={isEditBtnVisible}
              onChange={(e) =>
                editLoanProviderBasicDetails('email', e.target.value)
              }
            />
          </div>
          <div className={styles.inputFieldAndLabelConatiner}>
            <label htmlFor='company' className={styles}>
              Aadhar Number
            </label>
            <input
              required
              maxLength={12}
              minLength={12}
              type='number'
              id='company'
              value={loanProviderDetails.aadhar || ''}
              disabled={isEditBtnVisible}
              onChange={(e) =>
                editLoanProviderBasicDetails('aadhar', e.target.value)
              }
            />
          </div>
          <div className={styles.inputFieldAndLabelConatiner}>
            <label htmlFor='company' className={styles}>
              Pan Number
            </label>
            <input
              required
              maxLength={10}
              minLength={10}
              type='text'
              id='company'
              value={loanProviderDetails.pan || ''}
              disabled={isEditBtnVisible}
              onChange={(e) =>
                editLoanProviderBasicDetails('pan', e.target.value)
              }
            />
          </div>
          <div className={styles.inputFieldAndLabelConatiner}>
            <label type='text' htmlFor='bio' className={styles}>
              Bio
            </label>
            <textarea
              rows={5}
              type='text'
              id='bio'
              className={styles.bio}
              value={loanProviderDetails.bio || ''}
              disabled={isEditBtnVisible}
              onChange={(e) =>
                editLoanProviderBasicDetails('bio', e.target.value)
              }
            />
          </div>
          <div>
            {toggleTheEditEnabled ? (
              <EditAndNextDetailsButtonComponent
                isEditBtnVisible={isEditBtnVisible}
                setIsEditBtnVisible={setIsEditBtnVisible}
                setToggleTheEditEnabled={setToggleTheEditEnabled}
                to={'/loanProviderProfile/edit/address'}
                disableBack={true}
              />
            ) : (
              <SaveCancelBackAndContinueEditBtn
                actionFunctionInvoke={isLoanProviderDataModified}
                isEditBtnVisible={isEditBtnVisible}
                setIsEditBtnVisible={setIsEditBtnVisible}
                setToggleTheEditEnabled={setToggleTheEditEnabled}
                to={'/loanProviderProfile/edit/address'}
                disableBack={true}
              />
            )}
          </div>
        </form>
      </div>
    </>
  );
}

export default BasicEdit;
