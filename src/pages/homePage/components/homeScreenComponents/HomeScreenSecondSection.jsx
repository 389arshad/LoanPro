import Explore from './Explore';
import GlobalButton2 from './GlobalButton2';
import styles from './HomeScreenSecondSection.module.css';
import PhoneComponent from './PhoneComponent';
function HomeScreenSecondSection() {
  return (
    <section className={styles.homeScreenSecondSection}>
      <Explore>Explore</Explore>
      <h1 className={styles.secondSectionHeading}>Built for smart landing</h1>
      <p className={styles.para}>
        Get Fast, flexible, secure loans approve in minutes
      </p>
      <GlobalButton2>check your eligibility</GlobalButton2>
      <div className={styles.phoneContainer}>
        <PhoneComponent wallpaper='wallpaper_4' />
        <PhoneComponent wallpaper='wallpaper_2' />
        <PhoneComponent wallpaper='wallpaper_1' />
        <PhoneComponent wallpaper='wallpaper_3' />
        <PhoneComponent wallpaper='wallpaper_5' />
      </div>
    </section>
  );
}

export default HomeScreenSecondSection;
