import { useContext, useEffect, useState } from 'react';
import Footer from './components/homeScreenComponents/Footer';
import HeaderHero from './components/homeScreenComponents/HeaderHero';
import HomeScreenFifthSection from './components/homeScreenComponents/HomeScreenFifthSection';
import HomeScreenFourthSection from './components/homeScreenComponents/HomeScreenFourthSection';
import HomeScreenSecondSection from './components/homeScreenComponents/HomeScreenSecondSection';
import HomeScreenSeventhSection from './components/homeScreenComponents/HomeScreenSeventhSection';
import HomeScreenSixthSection from './components/homeScreenComponents/HomeScreenSixthSection';
import HomeScreenThirdSection from './components/homeScreenComponents/HomeScreenThirdSection';
import LoginForm from './components/homeScreenComponents/LoginForm';
import NavBar from './components/homeScreenComponents/navBar';
import PasswordResetForm from './components/homeScreenComponents/PasswordResetForm';
import RegisterOptionPage from './components/homeScreenComponents/RegisterOptionPage';
import LoanProviderRegistrationPage from './components/homeScreenComponents/LoanProviderRegistrationPage';
import LoanSeekerRegistrationPage from './components/homeScreenComponents/LoanSeekerRegistrationPage';
import { Navigate, useNavigate } from 'react-router-dom';
import { AuthenticationContext } from '../authContext/getUseContext';
function HomePage() {
  const [isLoginVisible, setIsLoginVisible] = useState(false);
  const [isRegistrationPageVisible, setIsRegistrationPageVisible] =
    useState(false);

  const [showRegsitrationOption, setShowRegsitrationOption] = useState(false);
  const [
    showLoanProviderRegistrationPage,
    setShowLoanProviderRegistrationPage,
  ] = useState(false);

  const [showLoanSeekerRegistrationPage, setShowLoanSeekerRegistrationPage] =
    useState(false);

  const [makeHeroSectionBlurIFMenuOpen, setMakeHeroSectionBlurIFMenuOpen] =
    useState(false);
  useEffect(() => {
    if (
      isLoginVisible ||
      isRegistrationPageVisible ||
      showRegsitrationOption ||
      showLoanProviderRegistrationPage ||
      showLoanSeekerRegistrationPage
    ) {
      document.body.style.overflow = 'hidden';
      setMakeHeroSectionBlurIFMenuOpen(true);
    } else {
      document.body.style.overflow = '';
      setMakeHeroSectionBlurIFMenuOpen((e) => !e);
    }
  }, [
    isLoginVisible,
    isRegistrationPageVisible,
    showRegsitrationOption,
    showLoanProviderRegistrationPage,
    showLoanSeekerRegistrationPage,
  ]);

  const { isAuthenticated, authority } = useContext(AuthenticationContext);
  const navigate = useNavigate();
  useEffect(() => {
    if (isAuthenticated) {
      document.cookie = 'auth=true';
      setIsLoginVisible(false);
      if (authority == 'loanSeeker') {
        console.log(
          'From inside of if block which redirect ot the loanSeekerProfile'
        );
        navigate('/loanSeekerProfile');
      } else navigate('/loanProviderProfile');
    }
  }, [isAuthenticated, authority, navigate]);

  return (
    <>
      {isLoginVisible && (
        <LoginForm
          setIsLoginVisible={setIsLoginVisible}
          setIsRegistrationPageVisible={setIsRegistrationPageVisible}
          setShowRegsitrationOption={setShowRegsitrationOption}
        />
      )}
      {isRegistrationPageVisible && (
        <PasswordResetForm
          setIsRegistrationPageVisible={setIsRegistrationPageVisible}
        />
      )}
      {showRegsitrationOption && (
        <RegisterOptionPage
          setShowRegsitrationOption={setShowRegsitrationOption}
          setIsLoginVisible={setIsLoginVisible}
          setShowLoanProviderRegistrationPage={
            setShowLoanProviderRegistrationPage
          }
          setShowLoanSeekerRegistrationPage={setShowLoanSeekerRegistrationPage}
        />
      )}
      {showLoanProviderRegistrationPage && (
        <LoanProviderRegistrationPage
          setIsLoginVisible={setIsLoginVisible}
          setShowLoanProviderRegistrationPage={
            setShowLoanProviderRegistrationPage
          }
        />
      )}
      {showLoanSeekerRegistrationPage && (
        <LoanSeekerRegistrationPage
          setIsLoginVisible={setIsLoginVisible}
          setShowLoanSeekerRegistrationPage={setShowLoanSeekerRegistrationPage}
        />
      )}
      <NavBar
        setIsLoginVisible={setIsLoginVisible}
        setShowRegsitrationOption={setShowRegsitrationOption}
        setMakeHeroSectionBlurIFMenuOpen={setMakeHeroSectionBlurIFMenuOpen}
      />
      <HeaderHero
        makeHeroSectionBlurIFMenuOpen={makeHeroSectionBlurIFMenuOpen}
      />
      <HomeScreenSecondSection />
      <HomeScreenThirdSection />
      <HomeScreenFourthSection />
      <HomeScreenFifthSection />
      <HomeScreenSixthSection />
      <HomeScreenSeventhSection />
      <Footer />
    </>
  );
}

export default HomePage;
