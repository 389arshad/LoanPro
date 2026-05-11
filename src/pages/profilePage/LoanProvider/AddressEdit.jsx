import EditFormHeading from './component/EditFormHeading';
import styles from './AddressEdit.module.css';
import { useContext } from 'react';
import { LoanProviderContext } from './loanProviderContextApi';
import EditAndNextDetailsButtonComponent from '../LoanSeeker/component/EditAndNextDetailsButtonComponent';
import SaveCancelBackAndContinueEditBtn from '../LoanSeeker/component/SaveCancelBackAndContinueEditBtn';
function AddressEdit() {
  const {
    loanProviderDetails,
    isEditBtnVisible,
    setIsEditBtnVisible,
    toggleTheEditEnabled,
    setToggleTheEditEnabled,
    editLoanProviderAddress,
    isLoanProviderDataModified,
  } = useContext(LoanProviderContext);
  return (
    <div className={styles.companyEditContainer}>
      <div className={styles.editPageHeading}>
        <EditFormHeading>Edit Your Profile</EditFormHeading>
      </div>
      <form className={styles.companyDetailsForm}>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='name' className={styles}>
            City
          </label>
          <input
            type='text'
            id='name'
            value={loanProviderDetails.loanProviderAddr?.city || ''}
            disabled={isEditBtnVisible}
            onChange={(e) => editLoanProviderAddress('city', e.target.value)}
          />
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='lice' className={styles}>
            State
          </label>
          <input
            type='text'
            id='lice'
            value={loanProviderDetails.loanProviderAddr?.state || ''}
            disabled={isEditBtnVisible}
            onChange={(e) => editLoanProviderAddress('state', e.target.value)}
          />
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='add' className={styles}>
            Street
          </label>
          <input
            type='text'
            id='add'
            value={loanProviderDetails.loanProviderAddr?.street || ''}
            disabled={isEditBtnVisible}
            onChange={(e) => editLoanProviderAddress('street', e.target.value)}
          />
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='state' className={styles}>
            House Number
          </label>
          <input
            required
            type='number'
            id='state'
            value={loanProviderDetails.loanProviderAddr?.houseNo || ''}
            disabled={isEditBtnVisible}
            onChange={(e) => editLoanProviderAddress('houseNo', e.target.value)}
          />
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='state' className={styles}>
            Pincode
          </label>
          <input
            type='text'
            id='state'
            value={loanProviderDetails.loanProviderAddr?.pinCode || ''}
            disabled={isEditBtnVisible}
            onChange={(e) => editLoanProviderAddress('pinCode', e.target.value)}
          />
        </div>
        <div>
          {toggleTheEditEnabled ? (
            <EditAndNextDetailsButtonComponent
              isEditBtnVisible={isEditBtnVisible}
              setIsEditBtnVisible={setIsEditBtnVisible}
              setToggleTheEditEnabled={setToggleTheEditEnabled}
              to={'/loanProviderProfile/edit/loansHistory'}
              disabled={isEditBtnVisible}
            />
          ) : (
            <SaveCancelBackAndContinueEditBtn
              actionFunctionInvoke={isLoanProviderDataModified}
              isEditBtnVisible={isEditBtnVisible}
              setIsEditBtnVisible={setIsEditBtnVisible}
              setToggleTheEditEnabled={setToggleTheEditEnabled}
              to={'/loanProviderProfile/edit/address'}
              disableContinue={true}
            />
          )}
        </div>
      </form>
    </div>
  );
}

export default AddressEdit;
