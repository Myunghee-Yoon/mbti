export enum Gender {
  MALE = '남학생',
  FEMALE = '여학생',
}

export enum Grade {
  FIRST = '1학년',
  SECOND = '2학년',
  THIRD = '3학년',
}

export interface UserProfile {
  grade: Grade | null;
  gender: Gender | null;
}

// MBTI Dimensions
export type PersonalityType = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';

export interface AnswerOption {
  text: string;
  type: PersonalityType; // The type this answer boosts
}

export interface Question {
  id: number;
  question: string;
  options: [AnswerOption, AnswerOption]; // Binary choice
}

export interface CareerResult {
  mbti: string;       // e.g., 'ESTJ'
  title: string;      // e.g., '현실적인 리더'
  description: string;
  strengths: string[];
  recommendedCareers: string[];
  studyTip: string;
}