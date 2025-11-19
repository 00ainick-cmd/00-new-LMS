export interface Assessment {
  id: string;
  title: string;
  description?: string;
  trainingModule?: string;
  badgeThreshold: number;
  badgeName?: string;
  badgeImage?: string;
  isPublished: boolean;
  categories: Category[];
}

export interface Category {
  id: string;
  name: string;
  order: number;
  questions: Question[];
}

export interface Question {
  id: string;
  text: string;
  type: 'multiple_choice' | 'true_false' | 'short_answer';
  pointValue: number;
  imageUrl?: string;
  explanation?: string;
  isDailyDouble: boolean;
  answers: Answer[];
}

export interface Answer {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface GameState {
  assessmentId: string;
  currentScore: number;
  answeredQuestions: Set<string>;
  missedQuestions: MissedQuestion[];
  dailyDoubles: string[];
  isInFinalJeopardy: boolean;
  finalJeopardyWager: number;
  timeRemaining: number;
  gameStartTime: number;
}

export interface MissedQuestion {
  questionId: string;
  questionText: string;
  userAnswer: string;
  correctAnswer: string;
  explanation?: string;
  pointValue: number;
}

export interface GameResult {
  score: number;
  maxScore: number;
  correctAnswers: number;
  totalQuestions: number;
  timeSpent: number;
  missedQuestions: MissedQuestion[];
  earnedBadge: boolean;
}

export interface LeaderboardEntry {
  id: string;
  playerName: string;
  score: number;
  createdAt: Date;
}

export type QuestionType = 'multiple_choice' | 'true_false' | 'short_answer';

export const POINT_VALUES = [100, 200, 300, 400, 500] as const;
export const CATEGORIES_COUNT = 6;
export const QUESTIONS_PER_CATEGORY = 5;
export const DAILY_DOUBLES_COUNT = 2;
export const DEFAULT_TIMER_SECONDS = 30;
