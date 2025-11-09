import { NavLink } from 'react-router-dom';
import styles from './BackToHomeBtn.module.css';
function BackToHomeBtn() {
  return (
    <NavLink to={'/'} className={styles.linkStyle}>
      <button className={styles.btn}>Back to Home</button>
    </NavLink>
  );
}

export default BackToHomeBtn;
