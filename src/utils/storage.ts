import { SimulatorState, SimulatorSession, HighScore } from '@/types/simulator';

const STORAGE_KEYS = {
  SESSIONS: 'simulator_sessions',
  HIGH_SCORES: 'simulator_high_scores',
  PLAYER_NAME: 'simulator_player_name',
};

// Session management
export function saveSession(session: SimulatorSession): void {
  if (typeof window === 'undefined') return;

  const sessions = getSessions();
  const existingIndex = sessions.findIndex(s => s.simulatorId === session.simulatorId);

  if (existingIndex >= 0) {
    sessions[existingIndex] = session;
  } else {
    sessions.push(session);
  }

  localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));
}

export function getSessions(): SimulatorSession[] {
  if (typeof window === 'undefined') return [];

  try {
    const data = localStorage.getItem(STORAGE_KEYS.SESSIONS);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function getSession(simulatorId: string): SimulatorSession | null {
  const sessions = getSessions();
  return sessions.find(s => s.simulatorId === simulatorId) || null;
}

export function clearSession(simulatorId: string): void {
  if (typeof window === 'undefined') return;

  const sessions = getSessions().filter(s => s.simulatorId !== simulatorId);
  localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));
}

// High scores management
export function saveHighScore(score: HighScore): void {
  if (typeof window === 'undefined') return;

  const scores = getHighScores(score.simulatorId);
  scores.push(score);
  scores.sort((a, b) => b.score - a.score);
  const topScores = scores.slice(0, 10);

  const allScores = getAllHighScores();
  allScores[score.simulatorId] = topScores;

  localStorage.setItem(STORAGE_KEYS.HIGH_SCORES, JSON.stringify(allScores));
}

export function getHighScores(simulatorId: string): HighScore[] {
  const allScores = getAllHighScores();
  return allScores[simulatorId] || [];
}

export function getAllHighScores(): Record<string, HighScore[]> {
  if (typeof window === 'undefined') return {};

  try {
    const data = localStorage.getItem(STORAGE_KEYS.HIGH_SCORES);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
}

export function getTopScore(simulatorId: string): number {
  const scores = getHighScores(simulatorId);
  return scores.length > 0 ? scores[0].score : 0;
}

// Player name
export function getPlayerName(): string {
  if (typeof window === 'undefined') return 'AAA';

  return localStorage.getItem(STORAGE_KEYS.PLAYER_NAME) || 'AAA';
}

export function setPlayerName(name: string): void {
  if (typeof window === 'undefined') return;

  localStorage.setItem(STORAGE_KEYS.PLAYER_NAME, name.toUpperCase().slice(0, 3));
}

// State management helpers
export function createInitialState(): SimulatorState {
  return {
    score: 0,
    timeSpent: 0,
    completed: false,
    checkpoints: [],
  };
}

export function createNewSession(simulatorId: string): SimulatorSession {
  const existingSession = getSession(simulatorId);
  return {
    simulatorId,
    startTime: Date.now(),
    state: createInitialState(),
    highScore: existingSession?.highScore || 0,
  };
}
