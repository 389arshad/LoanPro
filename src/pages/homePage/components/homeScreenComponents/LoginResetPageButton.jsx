import styles from './LoginResetPageButton.module.css';
const LoginResetPageButton = function ({ children }) {
  return <button className={styles.signBtn}>{children}</button>;
};

export default LoginResetPageButton;
