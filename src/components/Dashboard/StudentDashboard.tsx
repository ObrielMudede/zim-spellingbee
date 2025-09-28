import React, { useState } from 'react';
import { 
  BookOpen, 
  Trophy, 
  Target, 
  Clock, 
  Star, 
  TrendingUp, 
  Award,
  Play,
  BarChart3,
  Calendar,
  User,
  Settings
} from 'lucide-react';

export const StudentDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = {
    wordsLearned: 1247,
    quizzesTaken: 23,
    averageScore: 87,
    streak: 12,
    rank: 5,
    totalStudents: 150
  };

  const recentQuizzes = [
    { id: 1, title: 'Grade 5 Spelling Challenge', score: 92, date: '2024-01-15', words: 25 },
    { id: 2, title: 'Advanced Vocabulary', score: 85, date: '2024-01-14', words: 30 },
    { id: 3, title: 'Common Misspellings', score: 88, date: '2024-01-13', words: 20 }
  ];

  const achievements = [
    { id: 1, title: 'Spelling Master', description: 'Scored 90+ on 5 consecutive quizzes', icon: '🏆', earned: true },
    { id: 2, title: 'Word Warrior', description: 'Learned 1000+ words', icon: '⚔️', earned: true },
    { id: 3, title: 'Perfect Score', description: 'Get 100% on any quiz', icon: '💯', earned: false },
    { id: 4, title: 'Streak Champion', description: 'Maintain 30-day learning streak', icon: '🔥', earned: false }
  ];

  const upcomingQuizzes = [
    { id: 1, title: 'Form 1 Spelling Bee Prep', date: '2024-01-20', difficulty: 'Medium' },
    { id: 2, title: 'Scientific Terms Quiz', date: '2024-01-22', difficulty: 'Hard' },
    { id: 3, title: 'Weekly Challenge', date: '2024-01-25', difficulty: 'Easy' }
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-green-50 p-6 rounded-lg border border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-600 text-sm font-medium">Words Learned</p>
              <p className="text-2xl font-bold text-green-800">{stats.wordsLearned}</p>
            </div>
            <BookOpen className="w-8 h-8 text-green-600" />
          </div>
        </div>

        <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-600 text-sm font-medium">Average Score</p>
              <p className="text-2xl font-bold text-yellow-800">{stats.averageScore}%</p>
            </div>
            <Target className="w-8 h-8 text-yellow-600" />
          </div>
        </div>

        <div className="bg-red-50 p-6 rounded-lg border border-red-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-600 text-sm font-medium">Current Streak</p>
              <p className="text-2xl font-bold text-red-800">{stats.streak} days</p>
            </div>
            <Clock className="w-8 h-8 text-red-600" />
          </div>
        </div>

        <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-600 text-sm font-medium">Class Rank</p>
              <p className="text-2xl font-bold text-purple-800">#{stats.rank}</p>
            </div>
            <Trophy className="w-8 h-8 text-purple-600" />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center gap-3 p-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
            <Play className="w-5 h-5" />
            <span>Start Practice Quiz</span>
          </button>
          <button className="flex items-center gap-3 p-4 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors">
            <BookOpen className="w-5 h-5" />
            <span>Study Word Lists</span>
          </button>
          <button className="flex items-center gap-3 p-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
            <Trophy className="w-5 h-5" />
            <span>View Leaderboard</span>
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Quizzes</h3>
          <div className="space-y-3">
            {recentQuizzes.map((quiz) => (
              <div key={quiz.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-800">{quiz.title}</p>
                  <p className="text-sm text-gray-600">{quiz.words} words • {quiz.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">{quiz.score}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Upcoming Quizzes</h3>
          <div className="space-y-3">
            {upcomingQuizzes.map((quiz) => (
              <div key={quiz.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-800">{quiz.title}</p>
                  <p className="text-sm text-gray-600">{quiz.date}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  quiz.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                  quiz.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {quiz.difficulty}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderAchievements = () => (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Your Achievements</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {achievements.map((achievement) => (
            <div key={achievement.id} className={`p-4 rounded-lg border-2 ${
              achievement.earned 
                ? 'border-green-200 bg-green-50' 
                : 'border-gray-200 bg-gray-50'
            }`}>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">{achievement.icon}</span>
                <h4 className={`font-semibold ${
                  achievement.earned ? 'text-green-800' : 'text-gray-600'
                }`}>
                  {achievement.title}
                </h4>
              </div>
              <p className={`text-sm ${
                achievement.earned ? 'text-green-600' : 'text-gray-500'
              }`}>
                {achievement.description}
              </p>
              {achievement.earned && (
                <div className="mt-2">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    <Award className="w-3 h-3 mr-1" />
                    Earned
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderProgress = () => (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Learning Progress</h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">Grade 5 Words</span>
              <span className="text-sm text-gray-500">85%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-600 h-2 rounded-full" style={{ width: '85%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">Advanced Vocabulary</span>
              <span className="text-sm text-gray-500">62%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '62%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">Scientific Terms</span>
              <span className="text-sm text-gray-500">43%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-red-600 h-2 rounded-full" style={{ width: '43%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-800">Student Dashboard</h1>
                <p className="text-sm text-gray-600">Welcome back, John!</p>
              </div>
            </div>
            <button className="p-2 text-gray-400 hover:text-gray-600">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'achievements', label: 'Achievements', icon: Trophy },
              { id: 'progress', label: 'Progress', icon: TrendingUp }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-green-500 text-green-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'achievements' && renderAchievements()}
        {activeTab === 'progress' && renderProgress()}
      </div>
    </div>
  );
};