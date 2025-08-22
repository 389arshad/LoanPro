import styles from './Footer.module.css';
import FooterNavItems from './FooterNavItems';
function Footer() {
  return (
    <div className={styles.footer}>
      <div className={styles.signUpContainer}>
        <h4>Subscribe to our update</h4>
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
