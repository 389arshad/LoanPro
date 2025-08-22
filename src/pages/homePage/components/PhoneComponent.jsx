import styles from './PhoneComponent.module.css';
function PhoneComponent({ wallpaper }) {
  let displayPhoneLoanStatus;
  let phoneNum;
  let displayOrNotHallowBalck = '';
  let moveToRight = '';
  if (
    wallpaper !== 'wallpaper_1' &&
    wallpaper !== 'wallpaper_2' &&
    wallpaper !== 'wallpaper_3'
  ) {
    displayPhoneLoanStatus = 'none';
  } else displayPhoneLoanStatus = 'phoneLoanStatus';

  if (wallpaper !== 'wallpaper_1') {
    displayOrNotHallowBalck = 'none';
    moveToRight = 'moveToRight';
  }

  if (wallpaper === 'wallpaper_1') {
    phoneNum = 'phone_1';
  } else if (wallpaper === 'wallpaper_2' || wallpaper === 'wallpaper_3')
    phoneNum = 'phone_2';
  else phoneNum = '';

  return (
    <div className={`${styles.phone} ${styles[wallpaper]} ${styles[phoneNum]}`}>
      <div className={styles.phoneNav}>
        <span className={styles.time}>9:50</span>
        <div
          className={`${styles.blackHollow} ${styles[displayOrNotHallowBalck]}`}
        ></div>
        <div className={`${styles.iconsContainer} ${styles[moveToRight]}`}>
          <img src='../../../../public/icons/signal.png' />
          <img
            src='../../../../public/icons/wifi.png'
            className={styles.leftMargin}
          />
          <img
            src='../../../../public/icons/battery.png'
            className={styles.leftMargin}
          />
        </div>
      </div>
      <div className={styles[displayPhoneLoanStatus]}>
        <img
          src='../../../../public/icons/boxes.png'
          className={styles.boxIcon}
        />
        <span className={styles.rupees}>&#8377; 500 Cr+</span>
        <span className={styles.status}>Disbursed</span>
      </div>
    </div>
  );
}

export default PhoneComponent;
