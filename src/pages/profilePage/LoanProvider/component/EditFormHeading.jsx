import styles from './EditFormHeading.module.css';
function EditFormHeading({ children }) {
  return (
    <div className={styles.headingContainer}>
      <span></span>
      <h3>{children}</h3>
    </div>
  );
}

export default EditFormHeading;
