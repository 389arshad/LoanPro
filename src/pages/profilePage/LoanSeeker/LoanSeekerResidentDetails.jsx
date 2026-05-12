import { useContext, useEffect, useState } from 'react';
import EditFormHeading from '../LoanProvider/component/EditFormHeading';
import styles from './LoanSeekerResidentDetails.module.css';
import { LoanSeekerDetailsContainerAuth } from './loanSeekerContext';
import EditAndNextDetailsButtonComponent from './component/EditAndNextDetailsButtonComponent';
import SaveCancelBackAndContinueEditBtn from './component/SaveCancelBackAndContinueEditBtn';
import { Form, useSubmit } from 'react-router-dom';
import { isEqual } from 'lodash';
function LoanSeekerResidentDetails() {
  const {
    loanSeekerDetails,
    setToggleTheEditEnabled,
    toggleTheEditEnabled,
    setIsEditBtnVisible,
    isEditBtnVisible,
    setValueInLoanSeekerAddressDetailsAction,
    loanSeekerActualFetchedData,
  } = useContext(LoanSeekerDetailsContainerAuth);
  const [loanSeekerAddr, setLoanSeekerAddr] = useState({});
  const submit = useSubmit();

  useEffect(() => {
    if (loanSeekerDetails.loanSeekerAddr != null)
      setLoanSeekerAddr(loanSeekerDetails.loanSeekerAddr);
  }, [loanSeekerDetails]);

  const updateLoanSeekerAddrValue = (value, property) => {
    setValueInLoanSeekerAddressDetailsAction(value, property);
  };

  function invokeTheLoanSeelerProfileEditActionFun() {
    if (!isEqual(loanSeekerDetails, loanSeekerActualFetchedData)) {
      console.log(loanSeekerDetails);
      submit(loanSeekerDetails, {
        method: 'PUT',
        encType: 'application/json',
        action: '..',
      });
    }
  }

  return (
    <div className={styles.widthOfTheFormContainer}>
      <div className={styles.editPageHeading}>
        <EditFormHeading>Edit Your Profile</EditFormHeading>
      </div>
      <Form>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='name' className={styles}>
            Full Street Address
          </label>
          <input
            value={loanSeekerAddr.street || ''}
            type='text'
            id='name'
            placeholder='Full Street Address'
            onChange={(e) =>
              updateLoanSeekerAddrValue(e.target.value, 'street')
            }
            disabled={toggleTheEditEnabled}
          />
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='name' className={styles}>
            House No.
          </label>
          <input
            value={loanSeekerAddr.houseNo || ''}
            type='number'
            id='house no.'
            placeholder='House No.'
            onChange={(e) =>
              updateLoanSeekerAddrValue(e.target.value, 'houseNo')
            }
            disabled={toggleTheEditEnabled}
          />
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='email' className={styles}>
            City
          </label>
          <input
            value={loanSeekerAddr.city || ''}
            type='text'
            id='email'
            placeholder='City'
            onChange={(e) => updateLoanSeekerAddrValue(e.target.value, 'city')}
            disabled={toggleTheEditEnabled}
          />
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='company' className={styles}>
            Pincode
          </label>
          <input
            value={loanSeekerAddr.pinCode || ''}
            type='number'
            id='company'
            placeholder='XXXXXX'
            onChange={(e) =>
              updateLoanSeekerAddrValue(e.target.value, 'pinCode')
            }
            disabled={toggleTheEditEnabled}
          />
        </div>
        <div className={styles.inputFieldAndLabelConatiner}>
          <label htmlFor='company' className={styles}>
            State
          </label>
          <input
            value={loanSeekerAddr.state || ''}
            type='text'
            id='company'
            placeholder='State'
            onChange={(e) => updateLoanSeekerAddrValue(e.target.value, 'state')}
            disabled={toggleTheEditEnabled}
          />
        </div>
        <div>
          {toggleTheEditEnabled ? (
            <EditAndNextDetailsButtonComponent
              isEditBtnVisible={isEditBtnVisible}
              setIsEditBtnVisible={setIsEditBtnVisible}
              setToggleTheEditEnabled={setToggleTheEditEnabled}
              type={'back'}
              to={'/loanSeekerProfile/edit/loanHistory'}
            />
          ) : (
            <SaveCancelBackAndContinueEditBtn
              actionFunctionInvoke={invokeTheLoanSeelerProfileEditActionFun}
              isEditBtnVisible={isEditBtnVisible}
              setIsEditBtnVisible={setIsEditBtnVisible}
              setToggleTheEditEnabled={setToggleTheEditEnabled}
              disableContinue={true}
            />
          )}
        </div>
      </Form>
    </div>
  );
}

export default LoanSeekerResidentDetails;
