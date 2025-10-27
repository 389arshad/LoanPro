import { useState } from 'react';
import LoanStatus from './component/LoanStatus';
import LoanStatusIndicator from './component/LoanStatusIndicator';
import styles from './OverView.module.css';
import NotificationMessage from './component/NotificationMessage';
function OverView() {
  const [loanPaidPercentage, setLoanPaidPercentage] = useState(5);
  return (
    <div className={styles.overViewDetailsContainer}>
      <div className={styles.overViewHeadingContainer}>
        <div className={styles.headingAndParagraphContainer}>
          <h1>Overview</h1>
          <p>
            Here's an overview of your loan applications and recent activity
          </p>
        </div>
        <div className={styles.btnForViewProvider}>
          <img src='../../../../public/icons/eye.png' alt='' />
          <p>view provider</p>
        </div>
      </div>
      <div className={styles.previousLoanPayIndicator}>
        <p>
          Loan Restriction:You currently have an active loan. You must complete
          your current loan before applying for a new one. Your next payment of
          $2,850 is due on July 1, 2025
        </p>
        <img src='../../../../public/icons/warning.png' alt='alert icons' />
      </div>
      <div className={styles.loanStatusContainer}>
        <LoanStatus
          heading='current loan status'
          status='Active'
          statusText='Loan in good standing'
          statusTextColorNo={1}
          loanStatusNo={1}
        />
        <LoanStatus
          heading='current loan status'
          status='Active'
          statusText='Loan in good standing'
          statusTextColorNo={1}
          loanStatusNo={2}
        />
        <LoanStatus
          heading='current loan status'
          status='Active'
          statusText='Loan in good standing'
          statusTextColorNo={1}
        />
        <LoanStatus
          heading='current loan status'
          status='Active'
          statusText='Loan in good standing'
          statusTextColorNo={1}
        />
      </div>
      <div className={styles.mainOVerviewContentContainer}>
        <div>
          <div className={styles.mainLoanStatusContainer}>
            <div className={styles.headingConatiner}>
              <img src='../../../../public/icons/google-docs.png' alt='' />
              <h3>your active loan</h3>
            </div>
            <div className={styles.loanStatusAndOtherLoanDetailsContainer}>
              <LoanStatusIndicator status={'Approved'} />
              <div className={styles.loanId}>LP-2025-222</div>
              <img
                src='../../../../public/icons/eye.png'
                alt=''
                className={styles.moveIconToRight}
              />
              <img src='../../../../public/icons/download.png' alt='' />
            </div>
            <div className={styles.loanDetailsContainer}>
              <div>
                <h4>loan type</h4>
                <p>home loan</p>
              </div>
              <div>
                <h4>amount</h4>
                <p>$450000</p>
              </div>
              <div>
                <h4>interest rate</h4>
                <p>12.5%</p>
              </div>
            </div>
            <h4 className={styles.paymentInfoHeading}>payment information</h4>
            <div className={styles.loanDetailsContainer}>
              <div>
                <h4>monthly payment</h4>
                <p>home loan</p>
              </div>
              <div>
                <h4>next payment</h4>
                <p>$450000</p>
              </div>
              <div>
                <h4>remaining amount</h4>
                <p>12.5%</p>
              </div>
            </div>
            <div className={styles.loanPaymentRemainigStatus}>
              <div className={styles.loanProgressStatus}>
                <h4>Progress</h4>
                <h4>20% Remaining</h4>
              </div>
              <div className={styles.loanAmountPercStatus}>
                <span
                  className={
                    1 <= loanPaidPercentage
                      ? styles.spanBgColorForPercantageShowUp
                      : styles.spanBgColorForPercantageShowUpRemaining
                  }
                ></span>
                <span
                  className={
                    2 <= loanPaidPercentage
                      ? styles.spanBgColorForPercantageShowUp
                      : styles.spanBgColorForPercantageShowUpRemaining
                  }
                ></span>
                <span
                  className={
                    3 <= loanPaidPercentage
                      ? styles.spanBgColorForPercantageShowUp
                      : styles.spanBgColorForPercantageShowUpRemaining
                  }
                ></span>
                <span
                  className={
                    4 <= loanPaidPercentage
                      ? styles.spanBgColorForPercantageShowUp
                      : styles.spanBgColorForPercantageShowUpRemaining
                  }
                ></span>
                <span
                  className={
                    5 <= loanPaidPercentage
                      ? styles.spanBgColorForPercantageShowUp
                      : styles.spanBgColorForPercantageShowUpRemaining
                  }
                ></span>
                <span
                  className={
                    6 <= loanPaidPercentage
                      ? styles.spanBgColorForPercantageShowUp
                      : styles.spanBgColorForPercantageShowUpRemaining
                  }
                ></span>
                <span
                  className={
                    7 <= loanPaidPercentage
                      ? styles.spanBgColorForPercantageShowUp
                      : styles.spanBgColorForPercantageShowUpRemaining
                  }
                ></span>
                <span
                  className={
                    8 <= loanPaidPercentage
                      ? styles.spanBgColorForPercantageShowUp
                      : styles.spanBgColorForPercantageShowUpRemaining
                  }
                ></span>
                <span
                  className={
                    9 <= loanPaidPercentage
                      ? styles.spanBgColorForPercantageShowUp
                      : styles.spanBgColorForPercantageShowUpRemaining
                  }
                ></span>
                <span
                  className={
                    10 <= loanPaidPercentage
                      ? styles.spanBgColorForPercantageShowUp
                      : styles.spanBgColorForPercantageShowUpRemaining
                  }
                ></span>
              </div>
              <div className={styles.btn}>
                <button>make the payment</button>
                <button>contact lender</button>
              </div>
            </div>
          </div>

          <div className={styles.previousLoanStatus}>
            <h3>previous loan history</h3>
            <div className={styles.previousLoanStatusContainer}>
              <div className={styles.previousLoanAmountContainer}>
                <h4>Auto Loan</h4>
                <p>$20,000</p>
              </div>
              <div className={styles.previousPaidDateContainer}>
                <LoanStatusIndicator status={'Completed'} btnNo={2} />
                <p className={styles.paidDate}>January 12,2026</p>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.notificationAndMessageContainer}>
          <div className={styles.notificationDetailsContainer}>
            <div className={styles.notificationDetailsHeading}>
              <img src='../../../../public/icons/notification.png' alt='' />
              <h4>Recent Notification</h4>
              <img src='../../../../public/icons/right-arrow.png' alt='' />
            </div>
            <NotificationMessage
              message={'Loan Repayment'}
              time={'5 minute ago'}
              notifTypeNo={1}
            />
            <NotificationMessage
              message={'New Interest Rate Available'}
              time={'10 minute ago'}
              notifTypeNo={2}
            />
            <h5 className={styles.allNotifiHead}>View All Notification</h5>
          </div>
          <div className={styles.messageDetailsContainer}>
            <div className={styles.messageDetailsHeading}>
              <img src='../../../../public/icons/notification.png' alt='' />
              <h4>Recent Message</h4>
              <img src='../../../../public/icons/right-arrow.png' alt='' />
            </div>
            <div className={styles.messageContainer}>
              <img src='../../../../public/images/user-2.jpg' alt='' />
              <div className={styles.message}>
                <h5>Michael Jackson </h5>
                <span>5 Minute ago</span>
                <p>
                  Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                  Asperiores reprehenderit, provident molestiae ipsa perferendis
                  repudiandae
                </p>
              </div>
            </div>
            <div className={styles.messageContainer}>
              <img src='../../../../public/images/user-1.jpg' alt='' />
              <div className={styles.message}>
                <h5>Michael Jackson </h5>
                <span>5 Minute ago</span>
                <p>
                  Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                  Asperiores reprehenderit, provident molestiae ipsa perferendis
                  repudiandae
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OverView;
