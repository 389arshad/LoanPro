import styles from './Questions.module.css';
function Questions({ answer = false, question }) {
  return (
    <div className={styles.questionContainer}>
      <div>
        <h3>{question}</h3>
        {answer && (
          <p>
            Log in to your LoanPro account and navigate to “My Applications”
            under your dashboard. There, you'll see real-time updates on the
            status of each loan{' '}
          </p>
        )}
      </div>

      <span>{answer ? '-' : '+'}</span>
    </div>
  );
}

export default Questions;
