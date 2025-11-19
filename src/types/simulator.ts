export type SimulatorCategory = 'circuit-analysis' | 'troubleshooting' | 'systems';

export interface SimulatorConfig {
  id: string;
  name: string;
  description: string;
  category: SimulatorCategory;
  thumbnail: string;
  githubRepo?: string;
  entryFile: string;
  branch?: string;
  localPath?: string; // For locally hosted simulators in /public
  maxPoints: number;
  timeLimit?: number; // in seconds
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface SimulatorState {
  score: number;
  timeSpent: number;
  completed: boolean;
  checkpoints: string[];
  customData?: Record<string, unknown>;
}

export interface SimulatorSession {
  simulatorId: string;
  startTime: number;
  endTime?: number;
  state: SimulatorState;
  highScore: number;
}

export interface HighScore {
  simulatorId: string;
  playerName: string;
  score: number;
  timeSpent: number;
  date: number;
}

export interface SimulatorMessage {
  type: 'score' | 'complete' | 'checkpoint' | 'state' | 'ready' | 'error';
  payload: unknown;
}

export const CATEGORY_LABELS: Record<SimulatorCategory, string> = {
  'circuit-analysis': 'CIRCUIT ANALYSIS',
  'troubleshooting': 'TROUBLESHOOTING',
  'systems': 'SYSTEMS',
};

export const CATEGORY_COLORS: Record<SimulatorCategory, string> = {
  'circuit-analysis': '#00ffff',
  'troubleshooting': '#ff00ff',
  'systems': '#ffff00',
};
