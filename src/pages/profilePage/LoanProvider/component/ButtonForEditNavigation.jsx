import styles from './ButtonForEditNavigation.module.css';
function ButtonForEditNavigation({
  btnNum,
  activeBtn,
  setActiveBtn,
  children,
}) {
  console.log(btnNum, activeBtn);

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
