export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Word {
  id: string;
  text: string;
  textIt?: string;
  image: string;
  audio: string;
  audioIt?: string;
  categoryId: string;
}

export interface Sentence {
  id: string;
  text: string;
  textIt?: string;
  categoryId: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  image: string;
  words: SentenceWord[];
}

export interface SentenceWord {
  wordId: string;
  order: number;
}

export interface UserProgress {
  sentenceId: string;
  successRate: number;
  attempts: number;
  lastSeen: Date;
  completed: boolean;
}

export interface UserProfile {
  language: 'en' | 'it';
  difficultyLevel: number;
  preferredHelpLevel: number;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
}

export type HelpLevel = 0 | 1 | 2 | 3 | 4;

export interface WordNodeType {
  word: Word;
  status: 'default' | 'highlighted' | 'correct' | 'incorrect';
  position: { x: number; y: number };
}
