import Footer from './components/Footer';
import HeaderHero from './components/HeaderHero';
import HomeScreenFifthSection from './components/HomeScreenFifthSection';
import HomeScreenFourthSection from './components/HomeScreenFourthSection';
import HomeScreenSecondSection from './components/homeScreenSecondSection';
import HomeScreenSeventhSection from './components/HomeScreenSeventhSection';
import HomeScreenSixthSection from './components/HomeScreenSixthSection';
import HomeScreenThirdSection from './components/HomeScreenThirdSection';
import NavBar from './components/navBar';

function HomePage() {
  return (
    <>
      <NavBar />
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
