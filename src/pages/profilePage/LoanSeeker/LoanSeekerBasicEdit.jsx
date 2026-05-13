import EditFormHeading from '../LoanProvider/component/EditFormHeading';
import styles from './LoanSeekerProfleEditCommonStyle.module.css';
import { useContext, useEffect, useRef, useState } from 'react';
import { LoanSeekerDetailsContainerAuth } from './loanSeekerContext';
import EditAndNextDetailsButtonComponent from './component/EditAndNextDetailsButtonComponent';
import SaveCancelBackAndContinueEditBtn from './component/SaveCancelBackAndContinueEditBtn';
import { Form, useSubmit } from 'react-router-dom';
import { toast } from 'react-toastify';
import { isEqual } from 'lodash';
import LoanSeekerMenu from './component/LoanSeekerMenu';
function LoanSeekerBasicEdit() {
  const submit = useSubmit();
  const profileImage = useRef(null);
  const gender = ['Male', 'Female', 'Other'];
  const {
    loanSeekerDetails,
    loanSeekerActualFetchedData,
    setToggleTheEditEnabled,
    toggleTheEditEnabled,
    setIsEditBtnVisible,
    isEditBtnVisible,
    setValueInLoanSeekerBasicDetailsAction,
    setIsMenuOpen,
    setIsEditPrfoileComponentEnable,
  } = useContext(LoanSeekerDetailsContainerAuth);
  // const [isEditContentEnable, setIsEditContentEnable] = useState(true);
  // const [BtnContainerVisible, setBtnContainerVisible] = useState(true);

  const [
    isProvideAadharOrPanMessageDisplayed,
    setIsProvideAadharOrPanMessageDisplayed,
  ] = useState(false);

  function invokeTheLoanSeelerProfileEditActionFun() {
    if (!isEqual(loanSeekerDetails, loanSeekerActualFetchedData)) {
      setToggleTheEditEnabled(true);
      setIsEditBtnVisible(true);
      submit(loanSeekerDetails, {
        method: 'PUT',
        encType: 'application/json',
        action: '..',
      });
    }
  }

  useEffect(() => {
    if (loanSeekerDetails.profilePic) {
      const imgData = loanSeekerDetails.profilePic;

      const imgFile = URL.createObjectURL(imgData);

      profileImage.current.src = imgFile;
    } else {
      loanSeekerDetails.gender
        ? loanSeekerDetails.gender == 'Male'
          ? (profileImage.current.src = '/icons/male-profile-icon.png')
          : (profileImage.current.src = '/icons/female-profile-icon.png')
        : (profileImage.current.src = '/icons/male-profile-icon.png');
    }
    if (
      Object.keys(loanSeekerDetails).length !== 0 &&
      !isProvideAadharOrPanMessageDisplayed
    ) {
      let message = 'Please provide ';
      if (
        loanSeekerDetails.aadharNumber == null ||
        loanSeekerDetails.aadharNumber == undefined
      )
        message = `${message} Aadhar number`;
      if (
        loanSeekerDetails.panNumber == null ||
        loanSeekerDetails.panNumber == undefined
      )
        message = `${message} Pan number`;

      if (
        loanSeekerDetails.aadharNumber == null ||
        loanSeekerDetails.panNumber == null ||
        loanSeekerDetails.aadharNumber == undefined ||
        loanSeekerDetails.panNumber == undefined
      ) {
        toast.info(message, {
          position: 'top-center',
          autoClose: 3000,
        });
        setIsProvideAadharOrPanMessageDisplayed(true);
      }
    }
  }, [loanSeekerDetails]);

  const changeTheLoanSeekerBasicDetails = (value, property) => {
    setValueInLoanSeekerBasicDetailsAction(value, property);
  };

  return (
    <div className={styles.basicEditContainer}>
      <div className={styles.headingAndProfileResetContainer}>
        <div className={styles.headingAndIconContainer}>
          <EditFormHeading>Edit Your Profile</EditFormHeading>
          <img
            src='/icons/hamburger.png'
            alt=''
            className={styles.hamburgerIcon}
            onClick={() => setIsMenuOpen(true)}
          />
        </div>
        <div className={styles.profileImageResetConatainer}>
          <img ref={profileImage} alt='' className={styles.profileImage} />
          <div className={styles.btnContainer}>
            <button
              className={styles.plusBtn}
              onClick={() => setIsEditPrfoileComponentEnable(true)}
            >
              <img src='/icons/plus.png' alt='' />
              Edit picture picture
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
            minLength={2}
            maxLength={30}
            type='text'
            id='name'
            value={loanSeekerDetails.firstName}
            placeholder='First Name'
            disabled={toggleTheEditEnabled}
            className={
              toggleTheEditEnabled ? styles.disabledInputFieldTextColor : ''
            }
            onChange={(e) => {
              changeTheLoanSeekerBasicDetails(e.target.value, 'firstName');
            }}
          />
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='name' className={styles}>
            Last Name
          </label>
          <input
            required
            minLength={2}
            maxLength={30}
            type='text'
            id='name'
            value={loanSeekerDetails.lastName}
            placeholder='Last Name'
            disabled={toggleTheEditEnabled}
            className={
              toggleTheEditEnabled ? styles.disabledInputFieldTextColor : ''
            }
            onChange={(e) => {
              changeTheLoanSeekerBasicDetails(e.target.value, 'lastName');
            }}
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
                        changeTheLoanSeekerBasicDetails(item, 'gender');
                    }}
                    key={item}
                  >
                    <label>{item}</label>
                    <input
                      type='checkbox'
                      checked={loanSeekerDetails.gender == item}
                      disabled={isEditBtnVisible}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='email' className={styles}>
            Email
          </label>
          <input
            type='email'
            id='email'
            placeholder='Email'
            value={loanSeekerDetails.email}
            disabled={toggleTheEditEnabled}
            className={
              toggleTheEditEnabled ? styles.disabledInputFieldTextColor : ''
            }
            onChange={(e) => {
              changeTheLoanSeekerBasicDetails(e.target.value, 'email');
            }}
          />
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='name' className={styles}>
            Mobile
          </label>
          <input
            required
            minLength={10}
            maxLength={13}
            type='number'
            id='name'
            value={loanSeekerDetails.mobile}
            placeholder='mobile'
            disabled={toggleTheEditEnabled}
            className={
              toggleTheEditEnabled ? styles.disabledInputFieldTextColor : ''
            }
            onChange={(e) => {
              changeTheLoanSeekerBasicDetails(e.target.value, 'mobile');
            }}
          />
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='name' className={styles}>
            Aadhar Number
          </label>
          <input
            min={12}
            max={12}
            type='number'
            id='name'
            value={loanSeekerDetails.aadharNumber || ''}
            placeholder={
              loanSeekerDetails.aadharNumber || 'Provide Aadhar number'
            }
            disabled={toggleTheEditEnabled}
            className={
              toggleTheEditEnabled ? styles.disabledInputFieldTextColor : ''
            }
            onChange={(e) => {
              changeTheLoanSeekerBasicDetails(e.target.value, 'aadharNumber');
            }}
          />
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='name' className={styles}>
            Pan Number
          </label>
          <input
            min={10}
            max={10}
            type='text'
            id='name'
            value={loanSeekerDetails.panNumber || ''}
            placeholder={loanSeekerDetails.panNumber || 'Provide pan number'}
            disabled={toggleTheEditEnabled}
            className={
              toggleTheEditEnabled ? styles.disabledInputFieldTextColor : ''
            }
            onChange={(e) => {
              changeTheLoanSeekerBasicDetails(e.target.value, 'panNumber');
            }}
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
            value={loanSeekerDetails.bio || ''}
            onChange={(e) =>
              changeTheLoanSeekerBasicDetails(e.target.value, 'bio')
            }
            className={
              toggleTheEditEnabled
                ? `${styles.bio} ${styles.disabledInputFieldTextColor}`
                : styles.bio
            }
            disabled={toggleTheEditEnabled}
            //  onChange={(e) => {
            //   changeTheLoanSeekerBasicDetails(e.target.value, 'firstName');
            // }}
          />
        </div>
        <div>
          {toggleTheEditEnabled ? (
            <EditAndNextDetailsButtonComponent
              isEditBtnVisible={isEditBtnVisible}
              setIsEditBtnVisible={setIsEditBtnVisible}
              setToggleTheEditEnabled={setToggleTheEditEnabled}
              to={'/loanSeekerProfile/edit/employmentIncome'}
              disableBack={true}
            />
          ) : (
            <SaveCancelBackAndContinueEditBtn
              actionFunctionInvoke={invokeTheLoanSeelerProfileEditActionFun}
              isEditBtnVisible={isEditBtnVisible}
              setIsEditBtnVisible={setIsEditBtnVisible}
              setToggleTheEditEnabled={setToggleTheEditEnabled}
              to={'/loanSeekerProfile/edit/employmentIncome'}
              disableBack={true}
            />
          )}
        </div>
      </form>
    </div>
  );
}

export default LoanSeekerBasicEdit;
