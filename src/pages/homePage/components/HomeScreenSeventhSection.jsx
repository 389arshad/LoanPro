import Explore from './Explore';
import Questions from './Questions';
import styles from './HomeScreenSeventhSection.module.css';
import GlobalButton from './globalButton';
function HomeScreenSeventhSection() {
  return (
    <div className={styles.seventySection}>
      <div className={styles.questionsContainer}>
        <Explore>FAQ</Explore>
        <h1>Frequently Asked Question</h1>
        <p>
          Everything you need to know about using LoanPro — from applying for
          loans to tracking approvals and managing repayments.
        </p>
        <Questions
          question='How do I track my loan application status? '
          answer='true'
          className={styles.question}
        />
        <Questions
          question='How long does it take to get approved?'
          className={styles.question}
        />
        <Questions question='What documents do I need to apply?' />
        <Questions question='What’s the interest rate?' />
        <GlobalButton>Ask a question</GlobalButton>
      </div>
    </div>
  );
}

export default HomeScreenSeventhSection;
