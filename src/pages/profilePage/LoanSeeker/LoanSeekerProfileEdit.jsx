import { useEffect, useReducer, useRef, useState } from 'react';
import styles from './LoanSeekerProfileEdit.module.css';
import ButtonForEditNavigation from '../LoanProvider/component/ButtonForEditNavigation';
import {
  NavLink,
  Outlet,
  useActionData,
  useLoaderData,
  useLocation,
  useNavigate,
  useNavigation,
  useRevalidator,
} from 'react-router-dom';
import LoanProHeadingAndIcon from '../component/LoanProHeadingAndIcon';
import { LoanSeekerDetailsContainerAuth } from './loanSeekerContext';
import LoadingSpinner from '../../commonComponent/LoadingSpinner';
import LoanSeekerMenu from './component/LoanSeekerMenu';
import TopMenuBar from './component/TopMenuBar';
import ProfilePictureEditComponent from '../LoanProvider/component/ProfilePictureEditComponent';
import api from '../../util/api';

const loanSeekerFetchedInitialDetails = {};

const loanSeekerDetailsReducer = (state, action) => {
  switch (action.type) {
    case 'setInitialData':
      return { ...action.payload };
    case 'setDataInLoanSeekerBasicDetails':
      return { ...state, [action.property]: action.payload };
    case 'setDataInLoanSeekerAddressDetails':
      return {
        ...state,
        loanSeekerAddr: {
          ...state.loanSeekerAddr,
          [action.property]: action.payload,
        },
      };
    case 'setDataInLoanSeekerBusinessDetails':
      return {
        ...state,
        loanSeekerBusiness: {
          ...state.loanSeekerBusiness,
          [action.property]: action.payload,
        },
        loanSeekerEmployment: null,
      };
    case 'setDataInLoanSeekerEmploymentDetails':
      return {
        ...state,
        loanSeekerBusiness: null,
        loanSeekerEmployment: {
          ...state.loanSeekerEmployment,
          [action.property]: action.payload,
        },
      };
  }
};

function LoanSeekerProfileEdit() {
  const currentEditPage = useLocation().pathname.split('/').at(-1);
  const loanSeekerFetchedData = useLoaderData();
  const response = useActionData();
  const [loanSeekerDetailsState, dispatch] = useReducer(
    loanSeekerDetailsReducer,
    loanSeekerFetchedInitialDetails
  );

  const [activeBtn, setActiveBtn] = useState(1);
  const [toggleTheEditEnabled, setToggleTheEditEnabled] = useState(true);
  const [isEditBtnVisible, setIsEditBtnVisible] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [profileImg, setProfileImg] = useState(undefined);

  const navigate = useNavigate();
  const status = useNavigation();
  const revalidator = useRevalidator();

  const [isEditPrfoileComponentEnable, setIsEditPrfoileComponentEnable] =
    useState(false);
  const refForProfilePictureEditcontainer = useRef(null);

  useEffect(() => {
    const { fetchedLoanSeekerDetails, profileImageResponse } =
      loanSeekerFetchedData;
    console.log(fetchedLoanSeekerDetails, profileImageResponse);
    if (fetchedLoanSeekerDetails?.status == 200) {
      dispatch({
        type: 'setInitialData',
        payload: fetchedLoanSeekerDetails.data,
      });
    }

    if (profileImageResponse?.status == 200) {
      setProfileImg(profileImageResponse.data);
      setValueInLoanSeekerBasicDetailsAction(
        profileImageResponse.data,
        'profilePic'
      );
    }
  }, [loanSeekerFetchedData, toggleTheEditEnabled]);

  useEffect(() => {
    if (response?.status == 200) {
      setToggleTheEditEnabled(true);
      setIsEditBtnVisible(true);
    }
  }, [response]);

  const setValueInLoanSeekerBasicDetailsAction = (payload, property) => {
    dispatch({
      type: 'setDataInLoanSeekerBasicDetails',
      payload: payload,
      property: property,
    });
  };

  const setValueInLoanSeekerAddressDetailsAction = (payload, property) => {
    dispatch({
      type: 'setDataInLoanSeekerAddressDetails',
      payload: payload,
      property: property,
    });
  };

  const setValueInLoanSeekerBusinessDetails = (payload, property) => {
    dispatch({
      type: 'setDataInLoanSeekerBusinessDetails',
      payload: payload,
      property: property,
    });
  };

  const setValueInLoanSeekerEmploymentDetails = (payload, property) => {
    dispatch({
      type: 'setDataInLoanSeekerEmploymentDetails',
      payload: payload,
      property: property,
    });
  };

  function navigateTo(to) {
    navigate(to);
  }

  const hideTheProfilePictureEditComponent = (e) => {
    // if (e.target !== refForProfilePictureEditcontainer.current) {
    //   setIsEditPrfoileComponentEnable(false);
    // }
    if (!refForProfilePictureEditcontainer.current.contains(e.target)) {
      setIsEditPrfoileComponentEnable(false);
    }
  };

  const uploadProfilePicture = async (proImage) => {
    console.log(proImage);
    try {
      const formData = new FormData();
      formData.append('profilePicture', proImage);
      const response = await api.post(
        '/api/v1/loanSeekerProfilePicUpload',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      if (response.status == 201) {
        console.log(response.data.message);
        revalidator.revalidate();
      }
    } catch (error) {
      if (error.response.status == 400)
        console.log(error.response.data.message);
    }
  };
  return (
    <>
      <TopMenuBar
        firstLink={'/loanSeekerProfile'}
        secondLink={'/loanSeekerDashBoard'}
        thirdLink={''}
      />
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
            profilePictureForProfilePictureEdtiComponent={profileImg}
            gender={loanSeekerDetailsState.gender}
          />
        </div>
      )}
      <div className={styles.editProfileContainer}>
        {isMenuOpen && (
          <LoanSeekerMenu
            role={'loanSeeker'}
            setIsMenuOpen={setIsMenuOpen}
            setIsMenuOpen={setIsMenuOpen}
            profileLink={'/loanSeekerProfile'}
            dashboardLink={'/loanSeekerDashBoard'}
            checkEligibility={'/loanSeekerDashBoard/checkEligibility'}
            createLoan={'/loanProviderDashboard/createLoan'}
            overview={'/loanSeekerDashBoard/overView'}
            loans={'/loanSeekerDashBoard/checkEligibility'}
            notification={'/loanProviderDashboard/notification'}
            messages={'/loanSeekerDashBoard/messages'}
          />
        )}
        <div
          className={
            currentEditPage !== 'basic' ? styles.topHeaderOfMobileView : ''
          }
        >
          {status.state == 'submitting' && (
            <div className={styles.loadingSpinnerStyle}>
              <LoadingSpinner />
            </div>
          )}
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
              onClick={() => {
                setIsMenuOpen(true);
              }}
            />
          </div>
          <h2
            className={
              currentEditPage === 'basic'
                ? styles.displayOrNotHeading
                : styles.heading
            }
          >
            {currentEditPage === 'employmentIncome'
              ? 'Employment & Income'
              : currentEditPage === 'residentDetails'
                ? 'Resident details'
                : currentEditPage === 'loanHistory'
                  ? 'Loan History'
                  : ''}
          </h2>
        </div>

        <div className={styles.btnAndEditDetailsFormContainere}>
          <div className={styles.btnContainer}>
            <NavLink
              to={'./basic'}
              className={({ isActive }) => {
                if (isActive) setActiveBtn(1);
                return styles.removeUnderline;
                // isActive ? styles.removeUnderline : styles.removeUnderline;
              }}
            >
              <ButtonForEditNavigation
                btnNum={1}
                activeBtn={activeBtn}
                // setActiveBtn={setActiveBtn}
              >
                Basics
              </ButtonForEditNavigation>
            </NavLink>
            <NavLink
              to={'./employmentIncome'}
              className={({ isActive }) => {
                if (isActive) setActiveBtn(2);
                return styles.removeUnderline;
                // ? `${styles.removeUnderline}`
                // : styles.removeUnderline;
              }}
            >
              <ButtonForEditNavigation
                btnNum={2}
                activeBtn={activeBtn}
                // setActiveBtn={setActiveBtn}
              >
                Employment & Income
              </ButtonForEditNavigation>
            </NavLink>
            <NavLink
              to={'./residentDetails'}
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
                Resident Details
              </ButtonForEditNavigation>
            </NavLink>
            <NavLink
              to={'./loanHistory'}
              className={({ isActive }) => {
                if (isActive) setActiveBtn(4);
                return styles.removeUnderline;
                // ? `${styles.removeUnderline}`
                // : styles.removeUnderline;
              }}
            >
              <ButtonForEditNavigation
                btnNum={4}
                activeBtn={activeBtn}
                // setActiveBtn={setActiveBtn}
              >
                Loan History
              </ButtonForEditNavigation>
            </NavLink>
          </div>
          <LoanSeekerDetailsContainerAuth.Provider
            value={{
              loanSeekerDetails: loanSeekerDetailsState,
              setToggleTheEditEnabled: setToggleTheEditEnabled,
              toggleTheEditEnabled: toggleTheEditEnabled,
              setIsEditBtnVisible: setIsEditBtnVisible,
              isEditBtnVisible: isEditBtnVisible,
              setValueInLoanSeekerBasicDetailsAction,
              setValueInLoanSeekerAddressDetailsAction,
              setValueInLoanSeekerBusinessDetails,
              setValueInLoanSeekerEmploymentDetails,
              loanSeekerActualFetchedData: loanSeekerFetchedData.data,
              navigateTo,
              setIsMenuOpen,
              setIsEditPrfoileComponentEnable,
            }}
          >
            {/* <div> */}
            <Outlet />
            {/* </div> */}
          </LoanSeekerDetailsContainerAuth.Provider>
        </div>
      </div>
    </>
  );
}

export default LoanSeekerProfileEdit;
