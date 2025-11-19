import { ReactNode, useState } from 'react';
import { useLocation } from 'react-router-dom';
import TopNav from './TopNav';
import BottomNav from './BottomNav';
import Sidebar from './Sidebar';
import styles from './Layout.module.css';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  // Hide navigation on certain pages
  const hideNav = ['/assessments/'].some(path =>
    location.pathname.includes(path) && location.pathname !== '/assessments'
  );

  return (
    <div className={styles.layout}>
      {!hideNav && (
        <TopNav onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
      )}

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className={`${styles.main} ${hideNav ? styles.fullHeight : ''}`}>
        {children}
      </main>

      {!hideNav && <BottomNav />}
    </div>
  );
}
