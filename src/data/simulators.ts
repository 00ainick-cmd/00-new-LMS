import { SimulatorConfig } from '@/types/simulator';

export const simulators: SimulatorConfig[] = [
  {
    id: 'hangar-defender',
    name: 'Hangar Defender',
    description: 'Defend the hangar from incoming threats! Test your reaction time and tactical skills.',
    category: 'systems',
    thumbnail: '/thumbnails/hangar-defender.png',
    githubRepo: 'aviation-lms/hangar-defender',
    entryFile: 'index.html',
    branch: 'main',
    maxPoints: 10000,
    timeLimit: 300,
    difficulty: 'medium',
  },
  {
    id: 'relay-troubleshooting',
    name: 'Relay Troubleshooting',
    description: 'Diagnose and repair faulty relay circuits in aircraft electrical systems.',
    category: 'troubleshooting',
    thumbnail: '/thumbnails/relay-troubleshooting.png',
    githubRepo: 'aviation-lms/relay-simulator',
    entryFile: 'index.html',
    branch: 'main',
    maxPoints: 5000,
    timeLimit: 600,
    difficulty: 'hard',
  },
  {
    id: 'transponder-test',
    name: 'Transponder Test Bench',
    description: 'Learn to test and calibrate aircraft transponders using standard procedures.',
    category: 'systems',
    thumbnail: '/thumbnails/transponder-test.png',
    githubRepo: 'aviation-lms/transponder-bench',
    entryFile: 'index.html',
    branch: 'main',
    maxPoints: 3000,
    timeLimit: 480,
    difficulty: 'medium',
  },
  {
    id: 'multimeter-training',
    name: 'Multimeter Training',
    description: 'Master the use of digital multimeters for circuit analysis and diagnostics.',
    category: 'circuit-analysis',
    thumbnail: '/thumbnails/multimeter-training.png',
    localPath: '/simulators/demo-multimeter',
    entryFile: 'index.html',
    maxPoints: 2000,
    timeLimit: 360,
    difficulty: 'easy',
  },
];

export function getSimulatorById(id: string): SimulatorConfig | undefined {
  return simulators.find(sim => sim.id === id);
}

export function getSimulatorsByCategory(category: string): SimulatorConfig[] {
  return simulators.filter(sim => sim.category === category);
}
