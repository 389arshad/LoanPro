import styles from './LoanPortal.module.css';
import UserListItem from './UserListItem';
function LoanPortal() {
  return (
    <div className={styles.loanPortalBody}>
      <div className={styles.nav}>
        <div className={styles.centerTheContaint}>
          <span className={styles.horizontalBar}></span>
          loan portal
        </div>
        <img
          src='../../../../public/icons/settings.png'
          className={styles.settingIcon}
        />
      </div>
      <div className={styles.heading}>
        <span>Borrower Name</span>
        <span>Date</span>
        <span>Application Status</span>
      </div>
      <div className={styles.userListItemContainer}>
        <UserListItem
          image='1'
          name='Rahul verma'
          position='Supervisor'
          status='Funded'
        />
      </div>
      <div className={styles.userListItemContainer}>
        <UserListItem
          image='2'
          name='Shyam nishad'
          position='manager'
          status='Approved'
        />
      </div>
      <div className={styles.userListItemContainer}>
        <UserListItem
          image='3'
          name='Takesh Patel'
          position='Loader'
          status='Application Received'
        />
      </div>
      <div className={styles.userListItemContainer}>
        <UserListItem
          image='4'
          name='Ripchand sahu'
          position='Supervisor'
          status='final review'
        />
      </div>
      <div className={styles.userListItemContainer}>
        <UserListItem
          image='5'
          name='Akram khan'
          status='Approved'
          position='Manager'
        />
      </div>
      <div className={styles.linerGradient}></div>
    </div>
  );
}

export default LoanPortal;
