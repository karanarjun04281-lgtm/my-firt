export interface StudentProfile {
  id: string;
  name: string;
  avatar: string;
  selectedClass: number;
  selectedSubject?: string;
  selectedDifficulty?: 'normal' | 'medium' | 'difficult';
  totalPoints: number;
  gamesPlayed: number;
  createdAt: number;
}

export interface PlayerCrest {
  id: string;
  name: string;
  title: string;
  iconSvg: string;
  color: string;
}

export interface SubjectInfo {
  id: string;
  name: string;
  nameHindi: string;
  icon: string;
  color: string;
  bgGradient: string;
  description: string;
}

export interface GameInfo {
  id: string;
  title: string;
  titleHindi: string;
  tagline: string;
  icon: string;
  color: string;
  accentColor: string;
  bgGradient: string;
  description: string;
  instructions: string[];
}

export interface Question {
  id: string;
  subject: string;
  classLevel: number;
  difficulty: 'normal' | 'medium' | 'difficult' | string;
  question: string;
  questionHindi: string;
  options: string[];
  correctAnswer: string;
}

export interface GameScore {
  id: string;
  studentId: string;
  studentName: string;
  avatar: string;
  gameId: string;
  score: number;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  classLevel: number;
  subject: string;
  difficulty: string;
  timestamp: number;
}
