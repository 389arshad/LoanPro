import { useContext, useEffect, useState } from 'react';
import EditFormHeading from '../LoanProvider/component/EditFormHeading';
import styles from './LoanSeekerEmploymentAndIncome.module.css';
import EditAndNextDetailsButtonComponent from './component/EditAndNextDetailsButtonComponent';
import SaveCancelBackAndContinueEditBtn from './component/SaveCancelBackAndContinueEditBtn';
import { LoanSeekerDetailsContainerAuth } from './loanSeekerContext';
import { Form, useSubmit } from 'react-router-dom';
import { isEqual } from 'lodash';
function LoanSeekerEmploymentAndIncome() {
  const {
    loanSeekerDetails,
    loanSeekerActualFetchedData,
    setToggleTheEditEnabled,
    toggleTheEditEnabled,
    isEditBtnVisible,
    setIsEditBtnVisible,
    setValueInLoanSeekerBusinessDetails,
    setValueInLoanSeekerEmploymentDetails,
  } = useContext(LoanSeekerDetailsContainerAuth);

  const [makeDropDownVisibe, setMakeDropDownVisible] = useState(false);
  const [selectedOpiton, setSelectedOption] = useState();
  const [selectedEmploymentType, setSelectedEmploymentType] = useState(
    loanSeekerDetails.loanSeekerEmployment?.employmentType || ''
  );
  const [selectedBusinessType, setSelectedBusinessType] = useState(
    loanSeekerDetails.loanSeekerBusiness?.businessType || ''
  );
  const employmentType = ['Permanent', 'Contract'];
  const businessType = ['Sole Proprietorship', 'Partnership'];
  const submit = useSubmit();
  // const [btnContainerVisible, setBtnContainerVisible] = useState(true);

  console.log(loanSeekerDetails, selectedBusinessType);

  if (toggleTheEditEnabled) {
    if (
      loanSeekerDetails.loanSeekerBusiness &&
      (selectedOpiton == undefined || selectedOpiton == 'Employe')
    ) {
      console.log('from setting Business');
      setSelectedOption('Business');
    } else if (
      !loanSeekerDetails.loanSeekerBusiness &&
      (selectedOpiton !== 'Employe' || selectedOpiton == undefined)
    ) {
      console.log('from setting Employee');
      setSelectedOption('Employe');
    }
  }

  useEffect(() => {
    setSelectedBusinessType(
      loanSeekerDetails.loanSeekerBusiness?.businessType || ''
    );

    setSelectedEmploymentType(
      loanSeekerDetails.loanSeekerEmployment?.employmentType || ''
    );
  }, [toggleTheEditEnabled, loanSeekerDetails]);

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
        <div className={styles.professionOptioncontainer}>
          <div
            className={styles.titleContainer}
            onClick={() =>
              setMakeDropDownVisible((currentState) => !currentState)
            }
          >
            <h2>Choose Profession</h2>
            <img src='/icons/down-arrow.png' alt='' />
          </div>
          <div
            className={`${styles.commonStyleForDorpDown}  ${
              makeDropDownVisibe ? `${styles.transition}` : `${styles.hide}`
            }`}
          >
            <ul>
              <li
                data-value='Employe'
                onClick={(e) => {
                  console.log(e.currentTarget.dataset.value);
                  setSelectedOption(e.currentTarget.dataset.value);
                }}
                className={selectedOpiton == 'Employe' && styles.activeItem}
              >
                Employe
              </li>
              <li
                data-value='Business'
                onClick={(e) =>
                  setSelectedOption(e.currentTarget.dataset.value)
                }
                className={selectedOpiton !== 'Employe' && styles.activeItem}
              >
                Business
              </li>
            </ul>
          </div>
        </div>
        {selectedOpiton == 'Employe' ? (
          <>
            <div className={styles.employmentTypeContanier}>
              <h2>Employment Type</h2>
              <div className={styles.employmentTypeOptionContainer}>
                {employmentType.map((item) => {
                  return (
                    <div
                      onClick={() => {
                        !toggleTheEditEnabled &&
                          setSelectedEmploymentType(item);
                        !toggleTheEditEnabled &&
                          setValueInLoanSeekerEmploymentDetails(
                            item,
                            'employmentType'
                          );
                      }}
                      className={styles.checkBoxInputContainer}
                    >
                      <label htmlFor='company' className={styles}>
                        {item}
                      </label>
                      <input
                        type='checkbox'
                        checked={item == selectedEmploymentType}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
            <div className={styles.inputFieldAndLabelConatiner}>
              <label htmlFor='name' className={styles}>
                Company Name
              </label>
              <input
                type='text'
                id='name'
                placeholder='Company Name'
                disabled={toggleTheEditEnabled}
                value={
                  loanSeekerDetails.loanSeekerEmployment?.companyName || ''
                }
                onChange={(e) => {
                  setValueInLoanSeekerEmploymentDetails(
                    e.target.value,
                    'companyName'
                  );
                }}
              />
            </div>
            <div className={styles.inputFieldAndLabelConatiner}>
              <label htmlFor='email' className={styles}>
                Job Role
              </label>
              <input
                type='text'
                id='textd'
                placeholder='Job Role'
                disabled={toggleTheEditEnabled}
                value={loanSeekerDetails.loanSeekerEmployment?.jobRole || ''}
                onChange={(e) => {
                  setValueInLoanSeekerEmploymentDetails(
                    e.target.value,
                    'jobRole'
                  );
                }}
              />
            </div>
            <div className={styles.inputFieldAndLabelConatiner}>
              <label htmlFor='company' className={styles}>
                Monthly Income
              </label>
              <input
                type='number'
                id='montlhyIncome'
                placeholder='Monthly Income'
                disabled={toggleTheEditEnabled}
                value={
                  loanSeekerDetails.loanSeekerEmployment?.montlySalary || ''
                }
                onChange={(e) => {
                  setValueInLoanSeekerEmploymentDetails(
                    e.target.value,
                    'montlySalary'
                  );
                }}
              />
            </div>
            <div className={styles.inputFieldAndLabelConatiner}>
              <label htmlFor='company' className={styles}>
                Years of Experience
              </label>
              <input
                type='number'
                id='company'
                placeholder='years of experience'
                disabled={toggleTheEditEnabled}
                value={
                  loanSeekerDetails.loanSeekerEmployment?.yearOfExperience || ''
                }
                onChange={(e) => {
                  setValueInLoanSeekerEmploymentDetails(
                    e.target.value,
                    'yearOfExperience'
                  );
                }}
              />
            </div>
            <div>
              {toggleTheEditEnabled ? (
                <EditAndNextDetailsButtonComponent
                  isEditBtnVisible={isEditBtnVisible}
                  setIsEditBtnVisible={setIsEditBtnVisible}
                  setToggleTheEditEnabled={setToggleTheEditEnabled}
                  to={'/loanSeekerProfile/edit/residentDetails'}
                />
              ) : (
                <SaveCancelBackAndContinueEditBtn
                  actionFunctionInvoke={invokeTheLoanSeelerProfileEditActionFun}
                  isEditBtnVisible={isEditBtnVisible}
                  setIsEditBtnVisible={setIsEditBtnVisible}
                  setToggleTheEditEnabled={setToggleTheEditEnabled}
                  to={'/loanSeekerProfile/edit/residentDetails'}
                />
              )}
            </div>
          </>
        ) : (
          <>
            <div className={styles.employmentTypeContanier}>
              <h2>Business Type</h2>
              <div className={styles.employmentTypeOptionContainer}>
                {businessType.map((item) => {
                  return (
                    <div
                      onClick={() => {
                        !toggleTheEditEnabled && setSelectedBusinessType(item);
                        !toggleTheEditEnabled &&
                          setValueInLoanSeekerBusinessDetails(
                            item,
                            'businessType'
                          );
                      }}
                      className={styles.checkBoxInputContainer}
                    >
                      <label htmlFor='company' className={styles}>
                        {item}
                      </label>
                      <input
                        type='checkbox'
                        checked={item == selectedBusinessType}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
            <div className={styles.inputFieldAndLabelConatiner}>
              <label htmlFor='name' className={styles}>
                Business Name
              </label>
              <input
                type='text'
                id='name'
                placeholder='Business Name'
                disabled={toggleTheEditEnabled}
                value={loanSeekerDetails.loanSeekerBusiness?.businessName || ''}
                onChange={(e) => {
                  setValueInLoanSeekerBusinessDetails(
                    e.target.value,
                    'businessName'
                  );
                }}
              />
            </div>
            <div className={styles.inputFieldAndLabelConatiner}>
              <label htmlFor='email' className={styles}>
                Business Type
              </label>
              <input
                type='text'
                id='email'
                placeholder='Business Type'
                disabled={toggleTheEditEnabled}
                value={loanSeekerDetails.loanSeekerBusiness?.businessType || ''}
                onChange={(e) => {
                  setValueInLoanSeekerBusinessDetails(
                    e.target.value,
                    'businessType'
                  );
                }}
              />
            </div>
            <div className={styles.inputFieldAndLabelConatiner}>
              <label htmlFor='email' className={styles}>
                Industry Name
              </label>
              <input
                type='text'
                id='industry name'
                placeholder='Industry name'
                disabled={toggleTheEditEnabled}
                value={loanSeekerDetails.loanSeekerBusiness?.industry || ''}
                onChange={(e) => {
                  setValueInLoanSeekerBusinessDetails(
                    e.target.value,
                    'industry'
                  );
                }}
              />
            </div>
            <div className={styles.inputFieldAndLabelConatiner}>
              <label htmlFor='company' className={styles}>
                Annul Revenue
              </label>
              <input
                type='number'
                id='company'
                placeholder='Annul Revenue'
                disabled={toggleTheEditEnabled}
                value={
                  loanSeekerDetails.loanSeekerBusiness?.annualRevenue || ''
                }
                onChange={(e) => {
                  setValueInLoanSeekerBusinessDetails(
                    e.target.value,
                    'annualRevenue'
                  );
                }}
              />
            </div>
            <div className={styles.inputFieldAndLabelConatiner}>
              <label htmlFor='company' className={styles}>
                Years in Business
              </label>
              <input
                type='number'
                id='company'
                placeholder='3'
                disabled={toggleTheEditEnabled}
                value={
                  loanSeekerDetails.loanSeekerBusiness?.yearsInBusiness || ''
                }
                onChange={(e) => {
                  setValueInLoanSeekerBusinessDetails(
                    e.target.value,
                    'yearsInBusiness'
                  );
                }}
              />
            </div>
            <div className={styles.inputFieldAndLabelConatiner}>
              <label htmlFor='company' className={styles}>
                GST Registration Number
              </label>
              <input
                type='number'
                id='company'
                placeholder='GST Registration Number'
                disabled={toggleTheEditEnabled}
                value={
                  loanSeekerDetails.loanSeekerBusiness?.gstRegistrationNumber ||
                  ''
                }
                onChange={(e) => {
                  setValueInLoanSeekerBusinessDetails(
                    e.target.value,
                    'gstRegistrationNumber'
                  );
                }}
              />
            </div>
            <div>
              {toggleTheEditEnabled ? (
                <EditAndNextDetailsButtonComponent
                  isEditBtnVisible={isEditBtnVisible}
                  setIsEditBtnVisible={setIsEditBtnVisible}
                  setToggleTheEditEnabled={setToggleTheEditEnabled}
                  to={'/loanSeekerProfile/edit/residentDetails'}
                />
              ) : (
                <SaveCancelBackAndContinueEditBtn
                  actionFunctionInvoke={invokeTheLoanSeelerProfileEditActionFun}
                  isEditBtnVisible={isEditBtnVisible}
                  setIsEditBtnVisible={setIsEditBtnVisible}
                  setToggleTheEditEnabled={setToggleTheEditEnabled}
                  to={'/loanSeekerProfile/edit/residentDetails'}
                />
              )}
            </div>
          </>
        )}
      </Form>
    </div>
  );
}

export default LoanSeekerEmploymentAndIncome;
