import styles from './SaveCancelBackAndContinueEditBtn.module.css';
import { useContext } from 'react';
import { LoanSeekerDetailsContainerAuth } from '../loanSeekerContext';
import { useNavigate } from 'react-router-dom';
function SaveCancelBackAndContinueEditBtn({
  setIsEditBtnVisible,
  isEditBtnVisible,
  setToggleTheEditEnabled,
  actionFunctionInvoke,
  to,
  disableContinue,
  disableBack,
}) {
  const applyTransitionAndMakeThisBtnContainerHidden = () => {
    setIsEditBtnVisible(true);
    setTimeout(() => {
      setToggleTheEditEnabled(true);
    }, 300);
  };
  const navigate = useNavigate();

  return (
    <div
      className={
        !isEditBtnVisible
          ? `${styles.saveCancelBackAndContinueBtn} ${styles.commonStyleToApplyTransitionToBtn}`
          : `${styles.saveCancelBackAndContinueBtn} ${styles.hideTheBtn} ${styles.commonStyleToApplyTransitionToBtn} `
      }
    >
      <div className={styles.btnContainer1}>
        <button
          onClick={actionFunctionInvoke}
          className={`${styles.actualBtntnContainer} ${styles.saveAndContinueNexdBtn}`}
          type='button'
        >
          Save
        </button>
        <button
          className={`${styles.actualBtntnContainer} ${styles.cancelAndBackBtn}`}
          onClick={applyTransitionAndMakeThisBtnContainerHidden}
          type='button'
        >
          Canel
        </button>
      </div>
      <div className={styles.btnContainer2}>
        {!disableBack && (
          <button
            type='button'
            onClick={() => navigate(-1)}
            className={`${styles.actualBtntnContainer} ${styles.cancelAndBackBtn}`}
          >
            Back
          </button>
        )}
        {!disableContinue && (
          <button
            type='button'
            onClick={() => navigate(to)}
            className={`${styles.actualBtntnContainer} ${styles.saveAndContinueNexdBtn}`}
          >
            Continue Edit
          </button>
        )}
      </div>
    </div>
  );
}

export default SaveCancelBackAndContinueEditBtn;
