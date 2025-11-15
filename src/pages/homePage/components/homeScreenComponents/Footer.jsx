import LoanProLogoAndHeading from '../../../commonComponent/LoanProLogoAndHeading';
import styles from './Footer.module.css';
import FooterNavItems from './FooterNavItems';
function Footer() {
  return (
    <div className={styles.footer}>
      <div className={styles.loanProLogoAndSocialMediaIcons}>
        <LoanProLogoAndHeading />
        <img src='/icons/x.jpg' alt='' className={styles.img} />
        <img src='/icons/instagram.png' alt='' className={styles.img} />
        <img src='/icons/youtube.png' alt='' className={styles.img} />
      </div>
      <div className={styles.signUpContainer}>
        <h4>Subscribe to our updates</h4>
        <div className={styles.btnContainer}>
          <input type='text' className={styles.input} />
          <button className={styles.btn}>Sign up</button>
        </div>
      </div>
      <FooterNavItems
        heading={'Explore'}
        items={['Home', 'About us', 'Contact us', 'How it works']}
      />
      <FooterNavItems
        heading={'Loan'}
        items={['Personal Loan', 'Home Loans', 'Auto Loan', 'Business Loan']}
      />
      <FooterNavItems
        heading={'Resource'}
        items={['Help Centers', 'FAQs', 'Terms of services', 'Privacy Policy']}
      />
    </div>
  );
}

export default Footer;
