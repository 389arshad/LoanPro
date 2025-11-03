import styles from './LoanCreate.module.css';
function LoanCreate() {
  return (
    <div className={styles.formContainer}>
      <h1>Create a new Loan</h1>
      <div>
        <form action='' className={styles.form}>
          <div className={styles.labelAndInputContainerParent}>
            <div className={styles.labelAndInputContainer}>
              <label>Loan Officer</label>
              <input type='text' />
            </div>
          </div>
          <div className={styles.labelAndInputContainerParent}>
            <div className={styles.labelAndInputContainer}>
              <label>Purchase Type</label>
              <input type='text' />
            </div>
            <div className={styles.labelAndInputContainer}>
              <label>Estimated closing date</label>
              <input type='text' />
            </div>
          </div>
          <div className={styles.labelAndInputContainerParent}>
            <div className={styles.labelAndInputContainer}>
              <label>Loan Officer</label>
              <input type='text' />
            </div>
            <div className={styles.labelAndInputContainer}>
              <label>Loan Officer</label>
              <input type='text' />
            </div>
            <div className={styles.labelAndInputContainer}>
              <label>Loan Officer</label>
              <input type='text' />
            </div>
            <div className={styles.labelAndInputContainer}>
              <label>Loan Officer</label>
              <input type='text' />
            </div>
            <div className={styles.labelAndInputContainer}>
              <label>Loan Officer</label>
              <input type='text' />
            </div>
            <div className={styles.labelAndInputContainer}>
              <label>Loan Officer</label>
              <input type='text' />
            </div>
          </div>
          <div className={styles.labelAndInputContainerParent}>
            <div className={styles.labelAndInputContainer}>
              <label>Loan Officer</label>
              <input type='text' />
            </div>
            <div className={styles.labelAndInputContainer}>
              <label>Loan Officer</label>
              <input type='text' />
            </div>
            <div className={styles.labelAndInputContainer}>
              <label>Loan Officer</label>
              <input type='text' />
            </div>
          </div>
          <div className={styles.labelAndInputContainerParent}>
            <div className={styles.labelAndInputContainer}>
              <label>Loan Officer</label>
              <input type='text' />
            </div>
            <div className={styles.labelAndInputContainer}>
              <label>Loan Officer</label>
              <input type='text' />
            </div>
            <div className={styles.labelAndInputContainer}>
              <label>Loan Officer</label>
              <input type='text' />
            </div>
            <div className={styles.labelAndInputContainer}>
              <label>Loan Officer</label>
              <input type='text' />
            </div>
          </div>
          <div className={styles.labelAndInputContainerParent}>
            <div className={styles.labelAndInputContainer}>
              <label>Loan Officer</label>
              <input type='text' />
            </div>
            <div className={styles.labelAndInputContainer}>
              <label>Loan Officer</label>
              <input type='text' />
            </div>
            <div className={styles.labelAndInputContainer}>
              <label>Loan Officer</label>
              <input type='text' />
            </div>
            <div className={styles.labelAndInputContainer}>
              <label>Loan Officer</label>
              <input type='text' />
            </div>
          </div>
          <div className={styles.btnContainer}>
            <button>Create Loan</button>
            <button>Reset</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default LoanCreate;
