import styles from './ButtonForEditNavigation.module.css';
function ButtonForEditNavigation({
  btnNum,
  activeBtn,
  setActiveBtn,
  children,
}) {
  const isWorking = btnNum === activeBtn;
  const btnStyle = isWorking ? 'btnActive' : '';
  return (
    <div
      className={`${styles[btnStyle]} ${styles.btn}`}
      onClick={() => setActiveBtn(btnNum)}
    >
      {children}
    </div>
  );
}
export default ButtonForEditNavigation;
