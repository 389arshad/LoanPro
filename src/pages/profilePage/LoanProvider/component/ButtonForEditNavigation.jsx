import styles from './ButtonForEditNavigation.module.css';
function ButtonForEditNavigation({ btnNum, activeBtn, children }) {
  console.log(btnNum, activeBtn);

  const isWorking = btnNum === activeBtn;
  const btnStyle = isWorking ? 'btnActive' : '';
  return <div className={`${styles[btnStyle]} ${styles.btn}`}>{children}</div>;
}
export default ButtonForEditNavigation;
