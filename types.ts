export type SectionId =
  | 'video'
  | 'subtitulos'
  | 'vocabulario'
  | 'gramatica'
  | 'juegos'
  | 'quiz'
  | 'conversacion'
  | 'resultados';

export interface BilingualText {
  es: string;
  hy: string;
}

export interface SubtitleLine {
  id: number;
  time: string;
  startSec: number;
  endSec: number;
  es: string;
  hy: string;
}

export interface VocabExample {
  es: string;
  hy: string;
}

export interface VocabItem {
  id: string;
  term: string;
  hy: string;
  category: 'verbo' | 'sustantivo' | 'expresion';
  explanationEs: string;
  explanationHy: string;
  examples: VocabExample[];
}

export interface GrammarMiniExercise {
  id: string;
  promptEs: string;
  promptHy: string;
  options: string[];
  correctIndex: number;
  explanationEs: string;
  explanationHy: string;
}

export interface GrammarTableRow {
  col1: string;
  col2: string;
  col3?: string;
}

export interface GrammarTopic {
  id: string;
  number: string;
  title: string;
  titleHy: string;
  level: string;
  summaryEs: string;
  summaryHy: string;
  blocks: {
    headingEs: string;
    headingHy: string;
    bodyEs: string;
    bodyHy: string;
  }[];
  table?: {
    headers: string[];
    rows: GrammarTableRow[];
  };
  examples: BilingualText[];
  exercises: GrammarMiniExercise[];
}

export interface QuizQuestion {
  id: number;
  topicTag: string;
  topicTagHy: string;
  questionEs: string;
  questionHy: string;
  options: BilingualText[];
  correctIndex: number;
  explanationEs: string;
  explanationHy: string;
}

export interface ConversationPrompt {
  id: number;
  questionEs: string;
  questionHy: string;
  sampleAnswerEs: string;
  sampleAnswerHy: string;
  level: 'B1' | 'B2' | 'C1';
}

export interface MistakeRecord {
  id: string;
  source: 'quiz' | 'gramatica';
  sourceLabel: string;
  promptEs: string;
  promptHy: string;
  yourAnswer: string;
  correctAnswer: string;
  explanationEs: string;
  explanationHy: string;
}

export interface LessonProgress {
  learnedVocabIds: string[];
  completedGrammarExercises: Record<string, boolean>;
  gameScores: Record<string, { score: number; maxScore: number; completed: boolean }>;
  quizAnswers: Record<number, number>;
  quizFinished: boolean;
  conversationNotes: Record<number, string>;
  reflectionChecks: Record<number, boolean>;
  mistakes: MistakeRecord[];
}
