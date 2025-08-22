import Explore from './Explore';
import GlobalButton2 from './GlobalButton2';
import styles from './HomeScreenSixthSection.module.css';
import Profile from './Profile';

function HomeScreenSixthSection() {
  return (
    <div className={styles.sixthSectionContainer}>
      <div className={styles.textContainer}>
        <Explore color='white'>Testimonial</Explore>
        <h1>What Do Our Clients Say</h1>
        <p>
          We make the loan process simple with fast approvals, real-time
          tracking, and secure, on-time disbursements for every borrower —
          anywhere in the world.
        </p>
        <GlobalButton2>Get Started</GlobalButton2>
      </div>
      <div className={styles.profileContainer}>
        <Profile />
        <Profile />
      </div>
    </div>
  );
}

export default HomeScreenSixthSection;
