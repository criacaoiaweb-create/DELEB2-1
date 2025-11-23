export enum QuestionType {
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  TRUE_FALSE = 'TRUE_FALSE',
  MATCHING = 'MATCHING',
  FILL_IN_THE_BLANK = 'FILL_IN_THE_BLANK'
}

export interface Option {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  text: string; // The question stem or the sentence with a blank
  type: QuestionType;
  options?: Option[];
  correctAnswer: string; // The ID of the correct option or the text for blanks
  explanation?: string; // Why it is correct
}

export interface ListeningTask {
  id: string;
  title: string;
  description: string;
  audioScript: string; // Simulated script for the user to read if audio generation isn't available, or used by TTS
  questions: Question[];
}

export interface ReadingTask {
  id: string;
  title: string;
  text: string;
  questions: Question[];
}

export interface GrammarSection {
  description: string;
  questions: Question[];
}

export interface WritingTask {
  id: string;
  type: 'Formal' | 'Opinion';
  prompt: string;
  minWords: number;
}

export interface SpeakingTask {
  id: string;
  type: 'Monologue' | 'Interaction';
  title: string;
  prompt: string;
  guidePoints?: string[];
}

export interface ExamData {
  listening: ListeningTask[];
  reading: ReadingTask[];
  grammar: GrammarSection;
  writing: WritingTask[];
  speaking: {
    tasks: SpeakingTask[];
    criteria: string[];
  };
}

export interface WritingCorrectionResponse {
  formalVersion: string;
  naturalVersion: string;
  corrections: {
    original: string;
    correction: string;
    explanation: string;
    type: 'Grammar' | 'Spelling' | 'Vocabulary' | 'Style';
  }[];
  generalFeedback: string;
}
