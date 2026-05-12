import {
  NavLink,
  Outlet,
  useLoaderData,
  useLocation,
  useRevalidator,
  useSubmit,
} from 'react-router-dom';
import LoanProHeadingAndIcon from '../component/LoanProHeadingAndIcon';
import ButtonForEditNavigation from './component/ButtonForEditNavigation';
// import styles from './LoanProviderProfileEdit.module.css';
import styles from '../LoanSeeker/LoanSeekerProfileEdit.module.css';
import { useEffect, useReducer, useRef, useState } from 'react';
import TopMenuBar from '../LoanSeeker/component/TopMenuBar';
import { LoanProviderContext } from './loanProviderContextApi';
import LoanSeekerMenu from '../LoanSeeker/component/LoanSeekerMenu';
import { isEqual } from 'lodash';
import ProfilePictureEditComponent from './component/ProfilePictureEditComponent';
import api from '../../util/api';
import { toast } from 'react-toastify';

let loanProviderFetchedInitialDetails = {};

const loanProviderDetailsDispatchFunc = (state, action) => {
  switch (action.type) {
    case 'initilize':
      return { ...action.payload };
    case 'setProfilePic':
      return { ...state, profilePic: action.payload };
    case 'editBasicDetails':
      return { ...state, [action.property]: action.payload };
    case 'editAddressDetails':
      return {
        ...state,
        loanProviderAddr: {
          ...state.loanProviderAddr,
          [action.property]: action.payload,
        },
      };
  }
};

function LoanProviderProfileEdit() {
  const [loanProviderDetails, dispatcher] = useReducer(
    loanProviderDetailsDispatchFunc,
    loanProviderFetchedInitialDetails
  );

  const [toggleTheEditEnabled, setToggleTheEditEnabled] = useState(true);
  const [isEditBtnVisible, setIsEditBtnVisible] = useState(true);
  const loaderData = useLoaderData();

  const [activeBtn, setActiveBtn] = useState(1);
  const currentEditPage = useLocation().pathname.split('/').at(-1);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const refForProfilePictureEditcontainer = useRef(null);
  const revalidator = useRevalidator();
  const [loanProviderFetchedDetails, setLoanProviderFetchedDetails] =
    useState(undefined);

  const [
    profilePictureForProfilePictureEdtiComponent,
    setProfilePictureForProfilePictureEdtiComponent,
  ] = useState('');

  const [isEditPrfoileComponentEnable, setIsEditPrfoileComponentEnable] =
    useState(false);

  const submit = useSubmit();

  const editLoanProviderBasicDetails = (property, value) => {
    dispatcher({
      type: 'editBasicDetails',
      property: property,
      payload: value,
    });
  };

  const editLoanProviderAddress = (property, value) => {
    dispatcher({
      type: 'editAddressDetails',
      property: property,
      payload: value,
    });
  };

  // const checkEditedLoanProviderDataAndTheFetchedDataIsDifferentOrNot = () => {
  //   if (!isEqual(loanProviderDetails, loanProviderFetchedDetails)) {
  //     console.log('Both are not equal');
  //     console.log(loanProviderDetails, loanProviderFetchedDetails);
  //   }
  // };

  useEffect(() => {
    const { loanProviderDetailsData, profilePicData } = loaderData;
    setLoanProviderFetchedDetails(loanProviderDetailsData.data);

    if (loanProviderDetailsData?.status == 200) {
      dispatcher({ type: 'initilize', payload: loanProviderDetailsData.data });
    }

    if (profilePicData?.status == 200) {
      dispatcher({ type: 'setProfilePic', payload: profilePicData.data });
      setProfilePictureForProfilePictureEdtiComponent(profilePicData.data);
      setLoanProviderFetchedDetails((e) => {
        return { ...e, profilePic: profilePicData.data };
      });
    }
  }, [loaderData, toggleTheEditEnabled, isEditPrfoileComponentEnable]);

  const isLoanProviderDataModified = () => {
    if (!isEqual(loanProviderDetails, loanProviderFetchedDetails)) {
      console.log(loanProviderDetails, loanProviderFetchedDetails);
      submit(loanProviderDetails, {
        method: 'POST',
        encType: 'application/json',
      });
      setToggleTheEditEnabled(true);
      setIsEditBtnVisible(true);
    }
  };

  useEffect(() => {
    if (isEditPrfoileComponentEnable) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isEditPrfoileComponentEnable]);

  const hideTheProfilePictureEditComponent = (e) => {
    // if (e.target !== refForProfilePictureEditcontainer.current) {
    //   setIsEditPrfoileComponentEnable(false);
    // }
    if (!refForProfilePictureEditcontainer.current.contains(e.target)) {
      setIsEditPrfoileComponentEnable(false);
    }
  };

  const uploadProfilePicture = async (profilePic) => {
    const formData = new FormData();
    formData.append('profilePicutre', profilePic);

    try {
      const response = await api.post(
        '/api/v1/loanProviderProfilePicture',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      if (response.status == 201) {
        toast.info(response.data.message, {
          position: 'top-center',
          autoClose: 3000,
        });

        revalidator.revalidate();
      }
    } catch (error) {
      if (error.response.status == 400) {
        console.log(error.response);
        toast.error(error.response.data.message, {
          position: 'top-center',
          autoClose: 3000,
        });
      }
    }
  };

  return (
    <>
      {isEditPrfoileComponentEnable && (
        <div
          className={`${styles.profilePictureEditComponentParent}`}
          onClick={hideTheProfilePictureEditComponent}
        >
          <ProfilePictureEditComponent
            refForProfilePictureEditcontainer={
              refForProfilePictureEditcontainer
            }
            uploadProfilePicture={uploadProfilePicture}
            setIsEditPrfoileComponentEnable={setIsEditPrfoileComponentEnable}
            profilePictureForProfilePictureEdtiComponent={
              profilePictureForProfilePictureEdtiComponent
            }
            gender={loanProviderDetails.gender}
          />
        </div>
      )}
      <TopMenuBar
        firstLink='/loanProviderProfile'
        secondLink='/loanProviderDashboard'
        isRequestLoanEnabled={false}
      />
      <div className={styles.editProfileContainer}>
        {/* <LoanProHeadingAndIcon /> */}
        {isMenuOpen && (
          <LoanSeekerMenu
            role='loanProvider'
            setIsMenuOpen={setIsMenuOpen}
            profileLink={'/loanProviderProfile'}
            dashboardLink={'/loanProviderDashboard'}
            checkEligibility={'/loanProviderDashboard/checkEligibility'}
            createLoan={'/loanProviderDashboard/createLoan'}
            loans={'/loanProviderDashboard/loans'}
            notification={'/loanProviderDashboard/notification'}
          />
        )}
        <div
          className={
            currentEditPage !== 'basic' ? styles.topHeaderOfMobileView : ''
          }
        >
          <div
            className={
              currentEditPage === 'basic'
                ? styles.displayOrNot
                : styles.loanProHeadingAndCloseIconContainer
            }
          >
            <LoanProHeadingAndIcon />
            <img
              src='/icons/hamburger.png'
              alt=''
              className={styles.hamburgerIcon}
              onClick={() => setIsMenuOpen(true)}
            />
          </div>
          <h2
            className={
              currentEditPage === 'basic'
                ? styles.displayOrNotHeading
                : styles.heading
            }
          >
            {currentEditPage === 'company'
              ? 'Company Details'
              : currentEditPage === 'loansHistory'
                ? 'Loan History'
                : currentEditPage == 'address'
                  ? 'Address Details'
                  : ''}
          </h2>
        </div>
        <div className={styles.btnAndEditDetailsFormContainere}>
          <div className={styles.btnContainer}>
            <NavLink
              to={'./'}
              className={({ isActive }) => {
                if (isActive) setActiveBtn(1);
                return styles.removeUnderline;
              }}
            >
              <ButtonForEditNavigation
                btnNum={1}
                activeBtn={activeBtn}
                setActiveBtn={setActiveBtn}
              >
                Basics
              </ButtonForEditNavigation>
            </NavLink>
            <NavLink
              to={'./address'}
              className={({ isActive }) => {
                if (isActive) setActiveBtn(2);
                return styles.removeUnderline;
              }}
            >
              <ButtonForEditNavigation
                btnNum={2}
                activeBtn={activeBtn}
                setActiveBtn={setActiveBtn}
              >
                Address Details
              </ButtonForEditNavigation>
            </NavLink>
            <NavLink
              to={'./loansHistory'}
              className={({ isActive }) => {
                if (isActive) setActiveBtn(3);
                return styles.removeUnderline;
              }}
            >
              <ButtonForEditNavigation
                btnNum={3}
                activeBtn={activeBtn}
                // setActiveBtn={setActiveBtn}
              >
                Loans History
              </ButtonForEditNavigation>
            </NavLink>
          </div>
          <div>
            <LoanProviderContext.Provider
              value={{
                setIsMenuOpen: setIsMenuOpen,
                loanProviderDetails,
                isEditBtnVisible,
                setIsEditBtnVisible,
                toggleTheEditEnabled,
                setToggleTheEditEnabled,
                editLoanProviderBasicDetails,
                editLoanProviderAddress,
                isLoanProviderDataModified,
                setIsEditPrfoileComponentEnable,
              }}
            >
              <Outlet />
            </LoanProviderContext.Provider>
          </div>
        </div>
      </div>
    </>
  );
}

export default LoanProviderProfileEdit;
