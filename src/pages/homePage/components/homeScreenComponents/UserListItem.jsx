import styles from './UserListItem.module.css';
function UserListItem({ image, name, status, position }) {
  return (
    <div className={styles.userListContainer}>
      <div className={styles.userImageAndNameContainer}>
        <img
          src={`../../../../public/images/loanPortalImg_${image}.jpg`}
          className={styles.image}
        />
        <div className={styles.nameContainer}>
          <span>{name}</span>
          <span className={styles.post}>{position}</span>
        </div>
      </div>
      <span>20.10.2024</span>
      <span className={styles.status}>{status}</span>
    </div>
  );
}

export default UserListItem;
