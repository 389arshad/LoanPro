import { useEffect, useState } from 'react';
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

function HomePage() {
  const [isLoginVisible, setIsLoginVisible] = useState(false);

  useEffect(() => {
    if (isLoginVisible) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isLoginVisible]);

  return (
    <>
      {isLoginVisible && <LoginForm setIsLoginVisible={setIsLoginVisible} />}
      <NavBar setIsLoginVisible={setIsLoginVisible} />
      <HeaderHero />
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
