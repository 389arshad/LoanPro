import styles from './MessageDetailsContainer.module.css';
function MessageDetailsContainer() {
  return (
    <div className={styles.messageContainer}>
      <img src='/images/user-2.jpg' alt='' />
      <div className={styles.message}>
        <h5>Michael Jackson </h5>
        <span>5 Minute ago</span>
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Asperiores
          reprehenderit, provident molestiae ipsa perferendis repudiandae
        </p>
      </div>
    </div>
  );
}

export default MessageDetailsContainer;
