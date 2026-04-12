export type GamePhase =
  | 'menu'
  | 'map'
  | 'battle'
  | 'itemSelect'
  | 'wardrobeUnlock'
  | 'wardrobe'
  | 'gameover'
  | 'gameclear';

export type FloorNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
export type FloorTheme = 'dungeon' | 'icecave' | 'volcano' | 'lair';

export type EnemyType =
  | 'jellyfish'
  | 'slime'
  | 'ghost'
  | 'golem'
  | 'bat'
  | 'wisp'
  | 'skeleton'
  | 'rareJellyfish'
  | 'dragon';

export type WardrobePart = 'head' | 'body' | 'legs' | 'weapon';

export interface Room {
  id: number; // 1-5 (floors 1-9) or 1 (floor 10)
  hasEnemy: boolean;
  visited: boolean;
  hasStairs: boolean;
  isRare: boolean;
}

export interface QuizContent {
  question: string;
  options: string[];
  explanation: string;
}

export interface Question {
  id: number;
  difficultyTier: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
  ja: QuizContent;
  en: QuizContent;
  correctIndex: number;
}

export interface QuestionResult {
  questionId: number;
  question: string; // the question text shown (in current language)
  correct: boolean;
  floor: number; // actual game floor (not difficulty tier)
}

export interface ScoreEntry {
  playerName: string;
  score: number;
  date: string;
}

export interface WardrobeItem {
  id: string;
  part: WardrobePart;
  nameJa: string;
  nameEn: string;
  cssClass: string;
  unlockSource: 'enemy' | 'rare' | 'boss';
}

export interface WardrobeState {
  unlockedIds: string[];
  equipped: Record<WardrobePart, string | null>;
}

export type Language = 'ja' | 'en';
