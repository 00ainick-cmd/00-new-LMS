import { useState } from 'react';
import { motion } from 'framer-motion';
import styles from './Simulators.module.css';

interface Simulator {
  id: string;
  title: string;
  description: string;
  type: 'drag-drop' | 'code' | 'match' | 'sequence';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  completed: boolean;
  bestTime?: number;
}

const simulators: Simulator[] = [
  {
    id: '1',
    title: 'Component Builder',
    description: 'Drag and drop to build a component',
    type: 'drag-drop',
    difficulty: 'Easy',
    completed: true,
    bestTime: 45
  },
  {
    id: '2',
    title: 'Match the Concepts',
    description: 'Match terms with their definitions',
    type: 'match',
    difficulty: 'Easy',
    completed: true,
    bestTime: 30
  },
  {
    id: '3',
    title: 'Code Completion',
    description: 'Fill in the missing code',
    type: 'code',
    difficulty: 'Medium',
    completed: false
  },
  {
    id: '4',
    title: 'Process Order',
    description: 'Arrange steps in correct sequence',
    type: 'sequence',
    difficulty: 'Medium',
    completed: false
  },
  {
    id: '5',
    title: 'Advanced Builder',
    description: 'Build a complex system',
    type: 'drag-drop',
    difficulty: 'Hard',
    completed: false
  }
];

// Simple drag-drop simulator component
function DragDropSimulator({ onComplete }: { onComplete: () => void }) {
  const [items, setItems] = useState([
    { id: '1', text: 'Header', placed: false },
    { id: '2', text: 'Content', placed: false },
    { id: '3', text: 'Footer', placed: false }
  ]);
  const [slots, setSlots] = useState<(string | null)[]>([null, null, null]);

  const handleDrop = (index: number, itemId: string) => {
    const newSlots = [...slots];
    newSlots[index] = itemId;
    setSlots(newSlots);

    const newItems = items.map(item =>
      item.id === itemId ? { ...item, placed: true } : item
    );
    setItems(newItems);

    // Check if complete
    if (newSlots.every(s => s !== null)) {
      setTimeout(onComplete, 500);
    }
  };

  return (
    <div className={styles.simulator}>
      <h3 className={`${styles.simTitle} pixel-text`}>Component Builder</h3>
      <p className={styles.simInstructions}>Tap an item, then tap a slot to place it</p>

      <div className={styles.dragItems}>
        {items.filter(i => !i.placed).map(item => (
          <button
            key={item.id}
            className={styles.dragItem}
            onClick={() => {
              const emptySlot = slots.findIndex(s => s === null);
              if (emptySlot !== -1) {
                handleDrop(emptySlot, item.id);
              }
            }}
          >
            {item.text}
          </button>
        ))}
      </div>

      <div className={styles.dropZone}>
        {slots.map((slot, index) => (
          <div key={index} className={styles.dropSlot}>
            {slot ? items.find(i => i.id === slot)?.text : `Slot ${index + 1}`}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Simulators() {
  const [activeSimulator, setActiveSimulator] = useState<string | null>(null);
  const [simulatorList, setSimulatorList] = useState(simulators);

  const handleComplete = (id: string) => {
    setSimulatorList(prev =>
      prev.map(sim =>
        sim.id === id ? { ...sim, completed: true, bestTime: 25 } : sim
      )
    );
    setActiveSimulator(null);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'var(--color-success)';
      case 'Medium': return 'var(--color-warning)';
      case 'Hard': return 'var(--color-error)';
      default: return 'var(--color-text-secondary)';
    }
  };

  if (activeSimulator) {
    return (
      <div className={styles.simulatorsPage}>
        <button
          className={styles.backBtn}
          onClick={() => setActiveSimulator(null)}
        >
          ← Back
        </button>
        <DragDropSimulator onComplete={() => handleComplete(activeSimulator)} />
      </div>
    );
  }

  return (
    <div className={styles.simulatorsPage}>
      <div className={styles.header}>
        <h1 className={`${styles.title} pixel-text glow`}>SIMULATORS</h1>
        <p className={styles.subtitle}>Practice with interactive exercises</p>
      </div>

      <div className={styles.grid}>
        {simulatorList.map((sim, index) => (
          <motion.button
            key={sim.id}
            className={`${styles.simCard} ${sim.completed ? styles.completed : ''}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => setActiveSimulator(sim.id)}
          >
            <div className={styles.simHeader}>
              <span
                className={styles.difficulty}
                style={{ color: getDifficultyColor(sim.difficulty) }}
              >
                {sim.difficulty}
              </span>
              {sim.completed && <span className={styles.checkmark}>✓</span>}
            </div>
            <h3 className={styles.simName}>{sim.title}</h3>
            <p className={styles.simDesc}>{sim.description}</p>
            {sim.bestTime && (
              <span className={styles.bestTime}>Best: {sim.bestTime}s</span>
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
