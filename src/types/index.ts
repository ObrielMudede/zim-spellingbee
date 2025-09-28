export interface User {
    id: string;
    name: string;
    email: string;
    role: 'student' | 'parent' | 'teacher' | 'admin';
    password?: string; 
    age?: number;
    parentName?: string;
    parentPhone?: string;
    grade?: string;
    school?: string;
    parentEmail?: string;
    createdAt: string;
    totalScore: number;
    completedQuizzes: number;
    achievements: Achievement[];
    avatar?: string;
  }
  
  export interface Quiz {
    id: string;
    title: string;
    difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
    words: Word[];
    timeLimit: number; // in minutes
    category: string;
    description: string;
  }
  
  export interface Word {
    id: string;
    word: string;
    definition: string;
    pronunciation?: string;
    difficulty: number;
    category: string;
    origin?: string;
  }
  
  export interface QuizResult {
    id: string;
    userId: string;
    quizId: string;
    score: number;
    totalWords: number;
    timeSpent: number; // in seconds
    completedAt: string;
    answers: Answer[];
  }
  
  export interface Answer {
    wordId: string;
    userAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
    timeSpent: number;
  }
  
  export interface Achievement {
    id: string;
    title: string;
    description: string;
    icon: string;
    unlockedAt: string;
    category: 'quiz' | 'streak' | 'score' | 'practice';
  }
  
  export interface Resource {
    id: string;
    title: string;
    type: 'article' | 'video' | 'game' | 'practice';
    content: string;
    url?: string;
    category: string;
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    thumbnail?: string;
  }
  
  export interface LeaderboardEntry {
    userId: string;
    userName: string;
    totalScore: number;
    completedQuizzes: number;
    averageScore: number;
    rank: number;
    school?: string;
    grade?: string;
  }
  
  export interface Competition {
    id: string;
    title: string;
    description: string;
    startDate: string;
    endDate: string;
    registrationDeadline: string;
    fee: number;
    maxParticipants: number;
    currentParticipants: number;
    status: 'upcoming' | 'active' | 'completed';
    prizes: string[];
  }