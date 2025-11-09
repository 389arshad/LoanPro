import { NavLink } from 'react-router-dom';
import LoanProHeadingAndIcon from '../profilePage/component/LoanProHeadingAndIcon';
import styles from './ContactPage.module.css';
function ContactPage() {
  return (
    <div className={styles.contactUsMainContainer}>
      <div className={styles.topBar}>
        <LoanProHeadingAndIcon />
      </div>
      <div className={styles.contactDetailsContainer}>
        <div className={styles.contactUsMessage}>
          <p className={styles.p1}>Join the journey</p>
          <h2>Contact Us</h2>
          <p className={styles.p2}>
            We’re here to help—share your thoughts or inquiries with us, and
            we’ll get back to you soon!
          </p>
          <div className={styles.iconsContainer}>
            <img src='/icons/facebook.png' alt='' />
            <img src='/icons/instagram.png' alt='' />
            <img src='/icons/x.jpg' alt='' />
            <img src='/icons/youtube.png' alt='' />
          </div>
          <div>
            <img
              src='/images/contact-us.jpg'
              alt=''
              className={styles.contactUsImg}
            />
          </div>
          <div className={styles.contactUSMessageBottomContainer}>
            <div className={styles.contactUsMessageBottomDetails}>
              <div className={styles.headPhoneIconContainer}>
                <h4>24/7</h4>
                <img src='/icons/headphone.png' alt='' />
              </div>
              <h5>Support Center</h5>
              <p>Get help from support team</p>
            </div>
            <div className={styles.contactUsMessageBottomDetails}>
              <div className={styles.headPhoneIconContainer}>
                <h4>FAQs</h4>
                <img src='/icons/headphone.png' alt='' />
              </div>
              <h5>Read All FAQs</h5>
              <p>Get answers of common questions</p>
            </div>
          </div>
        </div>
        <div className={styles.contactUsForm}>
          <form action=''>
            <div className={styles.inputAndLabelContainer}>
              <label htmlFor='name'>Name</label>
              <input type='text' id='name' placeholder='John smith' />
            </div>
            <div className={styles.inputAndLabelContainer}>
              <label htmlFor='email'>Email</label>
              <input
                type='email'
                id='email'
                placeholder='johnSmith@gmail.com'
              />
            </div>
            <div className={styles.inputAndLabelContainer}>
              <label htmlFor='message'>Message</label>
              <textarea
                id='message'
                rows={8}
                placeholder='I love to use LoanPro and get best loans on suitable interest'
              ></textarea>
              <NavLink to={'/message'}>
                <button className={styles.btn} type='submit'>
                  Submit
                </button>
              </NavLink>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
