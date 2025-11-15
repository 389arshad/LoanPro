import styles from './FooterNavItems.module.css';
function FooterNavItems({ heading, items }) {
  return (
    <div className={styles.navContainer}>
      <h3>{heading}</h3>
      <div>
        {items.map((item) => (
          <span>{item}</span>
        ))}
      </div>
    </div>
  );
}

export default FooterNavItems;
