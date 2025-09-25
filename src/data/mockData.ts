import { User, Quiz, Word, Resource, Achievement, Competition, LeaderboardEntry } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Takudzwa Mwanza',
    email: 'takudzwa@email.com',
    role: 'student',
    grade: 'Grade 8',
    school: 'Harare High School',
    createdAt: '2024-01-15',
    totalScore: 2850,
    completedQuizzes: 15,
    achievements: [],
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
  },
  {
    id: '2',
    name: 'Chipo Ndoro',
    email: 'chipo@email.com',
    role: 'student',
    grade: 'Grade 7',
    school: 'Mutare Primary',
    createdAt: '2024-02-01',
    totalScore: 2650,
    completedQuizzes: 12,
    achievements: [],
    avatar: 'https://images.pexels.com/photos/1486222/pexels-photo-1486222.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
  },
  {
    id: '3',
    name: 'Tinashe Mukamuri',
    email: 'tinashe@email.com',
    role: 'student',
    grade: 'Grade 9',
    school: 'Bulawayo Secondary',
    createdAt: '2024-01-20',
    totalScore: 3100,
    completedQuizzes: 18,
    achievements: [],
    avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
  }
];

export const sampleWords: Word[] = [
  {
    id: '1',
    word: 'beautiful',
    definition: 'Pleasing the senses or mind aesthetically',
    pronunciation: '/ˈbjuːtɪf(ə)l/',
    difficulty: 3,
    category: 'adjective',
    origin: 'Middle English'
  },
  {
    id: '2',
    word: 'rhythm',
    definition: 'A strong, regular repeated pattern of movement or sound',
    pronunciation: '/ˈrɪð(ə)m/',
    difficulty: 4,
    category: 'noun',
    origin: 'Greek'
  },
  {
    id: '3',
    word: 'accommodate',
    definition: 'Fit in with the wishes or needs of',
    pronunciation: '/əˈkɒmədeɪt/',
    difficulty: 5,
    category: 'verb',
    origin: 'Latin'
  },
  {
    id: '4',
    word: 'psychology',
    definition: 'The scientific study of the human mind and its functions',
    pronunciation: '/sʌɪˈkɒlədʒi/',
    difficulty: 6,
    category: 'noun',
    origin: 'Greek'
  },
  {
    id: '5',
    word: 'necessary',
    definition: 'Required to be done, achieved, or present',
    pronunciation: '/ˈnɛsɪs(ə)ri/',
    difficulty: 4,
    category: 'adjective',
    origin: 'Latin'
  }
];

export const mockQuizzes: Quiz[] = [
  {
    id: '1',
    title: 'Beginner Word Challenge',
    difficulty: 'beginner',
    words: sampleWords.filter(w => w.difficulty <= 3),
    timeLimit: 10,
    category: 'General',
    description: 'Perfect for starting your spelling journey!'
  },
  {
    id: '2',
    title: 'Intermediate Spelling Test',
    difficulty: 'intermediate',
    words: sampleWords.filter(w => w.difficulty >= 3 && w.difficulty <= 5),
    timeLimit: 15,
    category: 'Academic',
    description: 'Challenge yourself with more complex words'
  },
  {
    id: '3',
    title: 'Advanced Vocabulary',
    difficulty: 'advanced',
    words: sampleWords.filter(w => w.difficulty >= 5),
    timeLimit: 20,
    category: 'Expert',
    description: 'For serious spelling competitors'
  }
];

export const mockResources: Resource[] = [
  {
    id: '1',
    title: 'Common Spelling Patterns',
    type: 'article',
    content: 'Learn the most common spelling patterns in English...',
    category: 'Basics',
    difficulty: 'beginner',
    thumbnail: 'https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
  },
  {
    id: '2',
    title: 'Memory Techniques for Spelling',
    type: 'video',
    content: 'Visual and auditory techniques to remember difficult words...',
    category: 'Techniques',
    difficulty: 'intermediate',
    thumbnail: 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
  },
  {
    id: '3',
    title: 'Word Origins Game',
    type: 'game',
    content: 'Interactive game to learn word etymology...',
    category: 'Games',
    difficulty: 'advanced',
    thumbnail: 'https://images.pexels.com/photos/163064/play-stone-network-networked-interactive-163064.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop'
  }
];

export const mockCompetitions: Competition[] = [
  {
    id: '1',
    title: 'Zimbabwe National Spelling Bee 2024',
    description: 'The premier spelling competition for students across Zimbabwe',
    startDate: '2024-06-15',
    endDate: '2024-06-16',
    registrationDeadline: '2024-05-31',
    fee: 25,
    maxParticipants: 500,
    currentParticipants: 342,
    status: 'upcoming',
    prizes: ['$1000 First Prize', '$500 Second Prize', '$250 Third Prize', 'Certificates for all participants']
  },
  {
    id: '2',
    title: 'Provincial Qualifier - Harare',
    description: 'Regional qualifier for Harare province students',
    startDate: '2024-04-20',
    endDate: '2024-04-20',
    registrationDeadline: '2024-04-10',
    fee: 15,
    maxParticipants: 150,
    currentParticipants: 98,
    status: 'upcoming',
    prizes: ['Tablets for top 10', 'Books for all participants']
  }
];

export const mockLeaderboard: LeaderboardEntry[] = [
  {
    userId: '3',
    userName: 'Tinashe Mukamuri',
    totalScore: 3100,
    completedQuizzes: 18,
    averageScore: 172,
    rank: 1,
    school: 'Bulawayo Secondary',
    grade: 'Grade 9'
  },
  {
    userId: '1',
    userName: 'Takudzwa Mwanza',
    totalScore: 2850,
    completedQuizzes: 15,
    averageScore: 190,
    rank: 2,
    school: 'Harare High School',
    grade: 'Grade 8'
  },
  {
    userId: '2',
    userName: 'Chipo Ndoro',
    totalScore: 2650,
    completedQuizzes: 12,
    averageScore: 221,
    rank: 3,
    school: 'Mutare Primary',
    grade: 'Grade 7'
  }
];

export const mockAchievements: Achievement[] = [
  {
    id: '1',
    title: 'First Steps',
    description: 'Completed your first quiz',
    icon: '🎯',
    unlockedAt: '2024-03-01',
    category: 'quiz'
  },
  {
    id: '2',
    title: 'Spelling Streak',
    description: 'Completed 5 quizzes in a row',
    icon: '🔥',
    unlockedAt: '2024-03-05',
    category: 'streak'
  },
  {
    id: '3',
    title: 'High Scorer',
    description: 'Achieved a perfect score in a quiz',
    icon: '⭐',
    unlockedAt: '2024-03-10',
    category: 'score'
  },
  {
    id: '4',
    title: 'Practice Makes Perfect',
    description: 'Spent 10 hours practicing',
    icon: '📚',
    unlockedAt: '2024-03-15',
    category: 'practice'
  }
];