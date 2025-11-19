import { Link } from 'react-router-dom';
import { useOffline } from '../../contexts/OfflineContext';
import styles from './TopNav.module.css';

interface TopNavProps {
  onMenuToggle: () => void;
}

export default function TopNav({ onMenuToggle }: TopNavProps) {
  const { online } = useOffline();

  return (
    <header className={styles.header}>
      <button
        className={`${styles.menuButton} touch-target`}
        onClick={onMenuToggle}
        aria-label="Toggle menu"
      >
        <span className={styles.menuIcon}>
          <span></span>
          <span></span>
          <span></span>
        </span>
      </button>

      <Link to="/" className={styles.logo}>
        <span className="pixel-text">RETRO</span>
        <span className={styles.logoSub}>LMS</span>
      </Link>

      <div className={styles.status}>
        {!online && (
          <span className={styles.offlineIndicator} title="Offline">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M24 8.98C20.93 5.9 16.69 4 12 4C7.31 4 3.07 5.9 0 8.98L12 21L24 8.98ZM2.92 9.07C5.51 7.08 8.67 6 12 6C15.33 6 18.49 7.08 21.08 9.07L12 18.17L2.92 9.07Z"/>
              <path d="M1 1L23 23" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </span>
        )}
      </div>
    </header>
  );
}
