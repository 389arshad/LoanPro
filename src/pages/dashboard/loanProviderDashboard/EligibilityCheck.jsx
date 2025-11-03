import styles from './EligibilityCheck.module.css';
function CheckEligibility() {
  return (
    <div className={styles.checkEligibilityContainer}>
      <h1>Check Eligibility</h1>
      <div className={styles.pullUpContainer}>
        <h4>Loan Information</h4>
        <img src='../../../../public/icons/upload.png' alt='' />
      </div>
      <div className={styles.formContainer}>
        <div className={styles.formContainerStep}>
          <h4 className={styles.heading}>Get Quote</h4>
          <div className={styles.formPositionStatus}>
            <span></span>
            <span></span>
          </div>
          <h4 className={styles.formHeading}>
            Field mark with <span>*</span> must be compeleted
          </h4>
        </div>
        <div className={styles.formDetailsContainer}>
          <form action=''>
            <div className={styles.inputAndSelectContainer}>
              <div className={styles.inputAndLabelContainer}>
                <div className={styles.inputLabel}>
                  <span>*</span>
                  <h6>Loan Officer</h6>
                </div>
                <select id='fruits' name='fruits'>
                  <option value='apple'>Apple</option>
                  <option value='banana'>Banana</option>
                  <option value='cherry'>Cherry</option>
                  <option value='mango'>Mango</option>
                  <option value='orange'>Orange</option>
                </select>
              </div>
              <div className={styles.inputAndLabelContainer}>
                <div className={styles.inputLabel}>
                  <span>*</span>
                  <h6>Occupancy</h6>
                </div>
                <select id='fruits' name='fruits'>
                  <option value='apple'>Apple</option>
                  <option value='banana'>Banana</option>
                  <option value='cherry'>Cherry</option>
                  <option value='mango'>Mango</option>
                  <option value='orange'>Orange</option>
                </select>
              </div>
              <div className={styles.inputAndLabelContainer}>
                <div className={styles.inputLabel}>
                  <span>*</span>
                  <h6>Monthly income</h6>
                </div>
                <input type='text' />
              </div>
            </div>
            <div className={styles.inputAndSelectContainer}>
              <div className={styles.inputAndLabelContainer}>
                <div className={styles.inputLabel}>
                  <span>*</span>
                  <h6>Monthly income</h6>
                </div>
                <input type='text' />
              </div>
              <div className={styles.inputAndLabelContainer}>
                <div className={styles.inputLabel}>
                  <span>*</span>
                  <h6>Property type</h6>
                </div>
                <input type='text' />
              </div>
              <div className={styles.inputAndLabelContainer}>
                <div className={styles.inputLabel}>
                  <h6>Monthly debt</h6>
                </div>
                <input type='text' />
              </div>
            </div>

            <div className={styles.inputAndSelectContainer}>
              <div className={styles.inputAndLabelContainer}>
                <div className={styles.inputLabel}>
                  <span>*</span>
                  <h6>Loan purpose</h6>
                </div>
                <input type='text' />
              </div>
              <div className={styles.inputAndLabelContainer}>
                <div className={styles.inputLabel}>
                  <h6>Zip code</h6>
                </div>
                <input type='text' />
              </div>
              <div className={styles.inputAndLabelContainer}>
                <div className={styles.inputLabel}>
                  <h6>Finance changes</h6>
                </div>
                <input type='text' />
              </div>
            </div>

            <div className={styles.inputAndSelectContainer}>
              <div className={styles.inputAndLabelContainer}>
                <div className={styles.inputLabel}>
                  <span>*</span>
                  <h6>Sales price</h6>
                </div>
                <input type='text' />
              </div>
              <div className={styles.inputAndLabelContainer}>
                <div className={styles.inputLabel}>
                  <span>*</span>
                  <h6>Proprety State</h6>
                </div>
                <input type='text' />
              </div>
              <div className={styles.inputAndLabelContainer}>
                <div className={styles.inputLabel}>
                  <h6>Loan Terms</h6>
                </div>
                <select id='fruits' name='fruits'>
                  <option value='apple'>Apple</option>
                  <option value='banana'>Banana</option>
                  <option value='cherry'>Cherry</option>
                  <option value='mango'>Mango</option>
                  <option value='orange'>Orange</option>
                </select>
              </div>
            </div>

            <div className={styles.inputAndSelectContainer}>
              <div className={styles.inputAndLabelContainer}>
                <div className={styles.inputLabel}>
                  <span>*</span>
                  <h6>Loan price</h6>
                </div>
                <input type='text' />
              </div>
              <div className={styles.inputAndLabelContainer}>
                <div className={styles.inputLabel}>
                  <span>*</span>
                  <h6>Credit Score</h6>
                </div>
                <input type='text' />
              </div>
              <div className={styles.inputAndLabelContainer}>
                <div className={styles.inputLabel}>
                  <h6>Number of borrowers</h6>
                </div>
                <select id='fruits' name='fruits'>
                  <option value='apple'>Apple</option>
                  <option value='banana'>Banana</option>
                  <option value='cherry'>Cherry</option>
                  <option value='mango'>Mango</option>
                  <option value='orange'>Orange</option>
                </select>
              </div>
            </div>
            <div className={styles.formButton}>
              <button>RESET FORM</button>
              <button>Get Quote</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CheckEligibility;
