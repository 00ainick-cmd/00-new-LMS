import { useOffline } from '../../contexts/OfflineContext';
import styles from './OfflineBanner.module.css';

export default function OfflineBanner() {
  const { online } = useOffline();

  if (online) return null;

  return (
    <div className={styles.banner}>
      <span className={styles.icon}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M24 8.98C20.93 5.9 16.69 4 12 4C7.31 4 3.07 5.9 0 8.98L12 21L24 8.98ZM2.92 9.07C5.51 7.08 8.67 6 12 6C15.33 6 18.49 7.08 21.08 9.07L12 18.17L2.92 9.07Z"/>
          <path d="M1 1L23 23" stroke="currentColor" strokeWidth="2"/>
        </svg>
      </span>
      <span className={styles.text}>You are offline</span>
    </div>
  );
}
