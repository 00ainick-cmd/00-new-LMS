import styles from './LoadingScreen.module.css';

export default function LoadingScreen() {
  return (
    <div className={styles.loading}>
      <div className={styles.content}>
        <div className={styles.pixelLoader}>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
        <p className={`${styles.text} pixel-text`}>LOADING...</p>
      </div>
    </div>
  );
}
