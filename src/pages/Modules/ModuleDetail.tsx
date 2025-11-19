import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useOffline } from '../../contexts/OfflineContext';
import { saveModule, getModule, deleteModule, saveProgress, getProgress } from '../../utils/db';
import { registerBackgroundSync } from '../../utils/pwa';
import styles from './ModuleDetail.module.css';

interface ModuleContent {
  id: string;
  title: string;
  description: string;
  content: string;
  sections: {
    id: string;
    title: string;
    content: string;
    completed: boolean;
  }[];
}

export default function ModuleDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { online } = useOffline();

  const [module, setModule] = useState<ModuleContent | null>(null);
  const [isDownloaded, setIsDownloaded] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [currentSection, setCurrentSection] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    loadModule();
  }, [id]);

  const loadModule = async () => {
    // Try to load from IndexedDB first
    const cached = await getModule(id!);
    const savedProgress = await getProgress(id!);

    if (cached) {
      setIsDownloaded(true);
      setModule({
        id: cached.id,
        title: cached.title,
        description: '',
        content: cached.content,
        sections: generateSections(cached.title)
      });
    } else {
      // Load sample data
      setModule({
        id: id!,
        title: `Module ${id}`,
        description: 'Sample module content',
        content: 'Full module content here...',
        sections: generateSections(`Module ${id}`)
      });
    }

    if (savedProgress) {
      setProgress(savedProgress.progress);
      setCurrentSection(Math.floor(savedProgress.progress / 25));
    }
  };

  const generateSections = (title: string) => [
    { id: '1', title: 'Introduction', content: `Welcome to ${title}. This section covers the basics.`, completed: false },
    { id: '2', title: 'Core Concepts', content: 'Understanding the fundamental principles.', completed: false },
    { id: '3', title: 'Practical Examples', content: 'Hands-on examples to reinforce learning.', completed: false },
    { id: '4', title: 'Summary & Quiz', content: 'Review and test your knowledge.', completed: false }
  ];

  const handleDownload = async () => {
    if (!module) return;

    setDownloading(true);

    // Simulate download
    await new Promise(resolve => setTimeout(resolve, 1500));

    await saveModule({
      id: module.id,
      title: module.title,
      content: JSON.stringify(module),
      downloadedAt: Date.now(),
      size: JSON.stringify(module).length
    });

    setIsDownloaded(true);
    setDownloading(false);
  };

  const handleRemoveDownload = async () => {
    if (!module) return;
    await deleteModule(module.id);
    setIsDownloaded(false);
  };

  const handleSectionComplete = async (sectionIndex: number) => {
    if (!module) return;

    const newProgress = Math.min(((sectionIndex + 1) / module.sections.length) * 100, 100);
    setProgress(newProgress);

    if (sectionIndex < module.sections.length - 1) {
      setCurrentSection(sectionIndex + 1);
    }

    // Save progress
    await saveProgress({
      id: `progress-${module.id}`,
      moduleId: module.id,
      progress: newProgress,
      completed: newProgress === 100,
      lastUpdated: Date.now(),
      synced: online
    });

    // Register background sync if offline
    if (!online) {
      await registerBackgroundSync('sync-progress');
    }
  };

  if (!module) {
    return (
      <div className={styles.loading}>
        <div className={styles.loader}></div>
        <p className="pixel-text">Loading...</p>
      </div>
    );
  }

  return (
    <div className={styles.moduleDetail}>
      <div className={styles.header}>
        <button className={`${styles.backBtn} touch-target`} onClick={() => navigate(-1)}>
          ← Back
        </button>
        <div className={styles.actions}>
          {isDownloaded ? (
            <button
              className={`${styles.downloadBtn} ${styles.downloaded}`}
              onClick={handleRemoveDownload}
            >
              ✓ Downloaded
            </button>
          ) : (
            <button
              className={styles.downloadBtn}
              onClick={handleDownload}
              disabled={downloading || !online}
            >
              {downloading ? 'Downloading...' : '📥 Download'}
            </button>
          )}
        </div>
      </div>

      <motion.div
        className={styles.content}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className={`${styles.title} pixel-text glow`}>{module.title}</h1>

        <div className={styles.progressSection}>
          <div className={styles.progressInfo}>
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className={styles.sections}>
          {module.sections.map((section, index) => (
            <motion.div
              key={section.id}
              className={`${styles.section} ${index === currentSection ? styles.active : ''} ${index < currentSection ? styles.completed : ''}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div
                className={styles.sectionHeader}
                onClick={() => index <= currentSection && setCurrentSection(index)}
              >
                <span className={styles.sectionNumber}>{index + 1}</span>
                <span className={styles.sectionTitle}>{section.title}</span>
                {index < currentSection && <span className={styles.checkmark}>✓</span>}
              </div>

              {index === currentSection && (
                <motion.div
                  className={styles.sectionContent}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                >
                  <p>{section.content}</p>
                  <button
                    className={`btn btn-primary ${styles.completeBtn}`}
                    onClick={() => handleSectionComplete(index)}
                  >
                    {index === module.sections.length - 1 ? 'Complete Module' : 'Continue'}
                  </button>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
