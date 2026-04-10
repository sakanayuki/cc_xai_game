export type GamePhase =
  | 'menu'
  | 'map'
  | 'battle'
  | 'itemSelect'
  | 'gameover'
  | 'gameclear';

export interface Room {
  id: number; // 1-5
  hasEnemy: boolean;
  visited: boolean;
  hasStairs: boolean;
}

export interface QuizContent {
  question: string;
  options: string[];
  explanation: string;
}

export interface Question {
  id: number;
  floor: 1 | 2 | 3;
  ja: QuizContent;
  en: QuizContent;
  correctIndex: number;
}

export interface QuestionResult {
  questionId: number;
  question: string; // the question text shown (in current language)
  correct: boolean;
  floor: number;
}

export interface ScoreEntry {
  playerName: string;
  score: number;
  date: string;
}

export type Language = 'ja' | 'en';
