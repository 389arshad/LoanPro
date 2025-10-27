import MessageContainer_1 from './component/MessageContainer-1';
import MessageContainer_2 from './component/MessageContainer-2';
import styles from './Messages.module.css';
function Messages() {
  return (
    <div className={styles.messageContainer}>
      <h2>Recent Massages</h2>
      <p>See Your all recent massages</p>
      <div className={styles.messageBox}>
        <div className={styles.messageHeader}>
          <img src='../../../../public/images/user-2.jpg' alt='' />
          <h4>John</h4>
        </div>
        <MessageContainer_1 />
        <MessageContainer_2 />
        <MessageContainer_1 />
        <MessageContainer_2 />
      </div>
    </div>
  );
}

export default Messages;
