import { create } from 'zustand';
import { MissedQuestion } from '@/types';

interface GameStore {
  // Game state
  assessmentId: string | null;
  currentScore: number;
  answeredQuestions: Set<string>;
  missedQuestions: MissedQuestion[];
  dailyDoubles: string[];
  isInFinalJeopardy: boolean;
  finalJeopardyWager: number;
  finalJeopardyAnswer: string;
  timeRemaining: number;
  gameStartTime: number;
  isTimerRunning: boolean;
  currentQuestionId: string | null;
  showQuestion: boolean;
  trebekMode: boolean;

  // Sound settings
  soundEnabled: boolean;

  // Actions
  initGame: (assessmentId: string, dailyDoubles: string[]) => void;
  setCurrentQuestion: (questionId: string | null) => void;
  answerQuestion: (questionId: string, isCorrect: boolean, points: number, missedData?: MissedQuestion) => void;
  setTimeRemaining: (time: number) => void;
  startTimer: () => void;
  stopTimer: () => void;
  enterFinalJeopardy: () => void;
  setFinalJeopardyWager: (wager: number) => void;
  setFinalJeopardyAnswer: (answer: string) => void;
  answerFinalJeopardy: (isCorrect: boolean) => void;
  toggleSound: () => void;
  toggleTrebekMode: () => void;
  resetGame: () => void;
  setShowQuestion: (show: boolean) => void;
}

export const useGameStore = create<GameStore>((set, get) => ({
  // Initial state
  assessmentId: null,
  currentScore: 0,
  answeredQuestions: new Set<string>(),
  missedQuestions: [],
  dailyDoubles: [],
  isInFinalJeopardy: false,
  finalJeopardyWager: 0,
  finalJeopardyAnswer: '',
  timeRemaining: 30,
  gameStartTime: 0,
  isTimerRunning: false,
  currentQuestionId: null,
  showQuestion: false,
  trebekMode: false,
  soundEnabled: true,

  // Actions
  initGame: (assessmentId, dailyDoubles) => set({
    assessmentId,
    dailyDoubles,
    currentScore: 0,
    answeredQuestions: new Set<string>(),
    missedQuestions: [],
    isInFinalJeopardy: false,
    finalJeopardyWager: 0,
    finalJeopardyAnswer: '',
    gameStartTime: Date.now(),
    currentQuestionId: null,
    showQuestion: false,
  }),

  setCurrentQuestion: (questionId) => set({
    currentQuestionId: questionId,
    showQuestion: questionId !== null,
    timeRemaining: 30,
    isTimerRunning: questionId !== null,
  }),

  answerQuestion: (questionId, isCorrect, points, missedData) => {
    const state = get();
    const newAnswered = new Set(state.answeredQuestions);
    newAnswered.add(questionId);

    set({
      currentScore: isCorrect
        ? state.currentScore + points
        : state.currentScore - points,
      answeredQuestions: newAnswered,
      missedQuestions: missedData
        ? [...state.missedQuestions, missedData]
        : state.missedQuestions,
      currentQuestionId: null,
      showQuestion: false,
      isTimerRunning: false,
    });
  },

  setTimeRemaining: (time) => set({ timeRemaining: time }),

  startTimer: () => set({ isTimerRunning: true }),

  stopTimer: () => set({ isTimerRunning: false }),

  enterFinalJeopardy: () => set({
    isInFinalJeopardy: true,
    timeRemaining: 30,
  }),

  setFinalJeopardyWager: (wager) => set({ finalJeopardyWager: wager }),

  setFinalJeopardyAnswer: (answer) => set({ finalJeopardyAnswer: answer }),

  answerFinalJeopardy: (isCorrect) => {
    const state = get();
    set({
      currentScore: isCorrect
        ? state.currentScore + state.finalJeopardyWager
        : state.currentScore - state.finalJeopardyWager,
    });
  },

  toggleSound: () => set(state => ({ soundEnabled: !state.soundEnabled })),

  toggleTrebekMode: () => set(state => ({ trebekMode: !state.trebekMode })),

  resetGame: () => set({
    assessmentId: null,
    currentScore: 0,
    answeredQuestions: new Set<string>(),
    missedQuestions: [],
    dailyDoubles: [],
    isInFinalJeopardy: false,
    finalJeopardyWager: 0,
    finalJeopardyAnswer: '',
    timeRemaining: 30,
    gameStartTime: 0,
    isTimerRunning: false,
    currentQuestionId: null,
    showQuestion: false,
  }),

  setShowQuestion: (show) => set({ showQuestion: show }),
}));
