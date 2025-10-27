import styles from './UploadDocumentPage.module.css';

function UploadDocumentPage() {
  return (
    <div className={styles.documentContainer}>
      <div className={styles.container}>
        <div className={styles.mainDocument}>
          <h3>upload loan documents</h3>
          <input type='file' name='' />
          <p>Formats accepted are .pdf, .word, xslx and csv</p>
          <div className={styles.btnContainer}>
            <button>cancel</button>
            <button>continue</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UploadDocumentPage;
