import styles from './EditAndNextDetailsButtonComponent.module.css';
import { LoanSeekerDetailsContainerAuth } from '../loanSeekerContext';
import { useNavigate } from 'react-router-dom';
function EditAndNextDetailsButtonComponent({
  setIsEditBtnVisible,
  isEditBtnVisible,
  setToggleTheEditEnabled,
  // type = 'Next',
  to,
  disableBack,
  disableNext,
}) {
  // useEffect(() => {
  //   if (!isEditContentEnable)
  //     setTimeout(() => {
  //       applyHiddenRef.current.classList.add('EditAndNextBtnContainer');
  //     }, 400);
  // });

  const applyAnimationAndHideThisBtnContainer = () => {
    setIsEditBtnVisible(false);
    setTimeout(() => {
      setToggleTheEditEnabled(false);
    }, 300);
  };

  // const { navigateTo } = useContext(LoanSeekerDetailsContainerAuth);
  const navigate = useNavigate();
  return (
    <div
      className={
        isEditBtnVisible
          ? `${styles.EditAndNextBtnContainer} ${styles.transitionToBtnContainer}`
          : `${styles.EditAndNextBtnContainer} ${styles.hideTheBtn} ${styles.transitionToBtnContainer}`
      }
    >
      <button
        className={`${styles.btnContainer} ${styles.editBtn}`}
        onClick={applyAnimationAndHideThisBtnContainer}
        type='button'
      >
        Edit
      </button>
      <div className={styles.backAndNextBtnContainer}>
        {!disableBack && (
          <button
            onClick={() => navigate(-1)}
            type='button'
            className={`${styles.btnContainer} ${styles.backBtn}`}
          >
            Back
          </button>
        )}
        {!disableNext && (
          <button
            className={`${styles.btnContainer} ${styles.nextBtn}`}
            type='button'
            onClick={() => navigate(to)}
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
}

export default EditAndNextDetailsButtonComponent;
