import styles from './Staticstic.module.css';
function Staticstic() {
  return (
    <div className={styles.container}>
      <div>
        <div>
          <img
            src='../../../../public/icons/box.png'
            alt=''
            className={`${styles.image} ${styles.image_1}`}
          />
          <img
            src='../../../../public/icons/box-tick.png'
            alt=''
            className={`${styles.image} ${styles.image_2}`}
          />
          <img
            src='../../../../public/icons/3d-cube.png'
            alt=''
            className={`${styles.image} ${styles.image_3}`}
          />
        </div>
        <div className={styles.price}>$500k+</div>
      </div>
      <div className={styles.barContainer}>
        <span className={`${styles.blueBar} ${styles.blueBar_1}`}></span>
        <span className={`${styles.blackBar} ${styles.blackBar_1}`}></span>
        <span className={`${styles.blueBar} ${styles.blueBar_2}`}></span>
        <span className={`${styles.blackBar} ${styles.blackBar_2}`}></span>
        <span className={`${styles.blueBar} ${styles.blueBar_3}`}></span>
      </div>
    </div>
  );
}

export default Staticstic;
