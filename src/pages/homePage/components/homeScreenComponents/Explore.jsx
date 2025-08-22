import styles from './Explore.module.css';

function Explore({ color = 'black', children }) {
  return (
    <span className={`${styles.explore} ${styles[color]}`}>{children}</span>
  );
}

export default Explore;
