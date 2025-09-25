import React from 'react';
import { Trophy, Target, Clock, Award, TrendingUp, Calendar, Users, BookOpen } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { mockLeaderboard, mockCompetitions, mockAchievements } from '../../data/mockData';

interface DashboardProps {
  onPageChange: (page: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onPageChange }) => {
  const { user } = useAuth();

  const stats = [
    {
      title: 'Total Score',
      value: user?.totalScore?.toLocaleString() || '0',
      icon: Trophy,
      color: 'text-yellow-600',
      bg: 'bg-yellow-50'
    },
    {
      title: 'Quizzes Completed',
      value: user?.completedQuizzes?.toString() || '0',
      icon: Target,
      color: 'text-green-600',
      bg: 'bg-green-50'
    },
    {
      title: 'Current Rank',
      value: `#${mockLeaderboard.findIndex(entry => entry.userId === user?.id) + 1 || 'N/A'}`,
      icon: TrendingUp,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      title: 'Achievements',
      value: user?.achievements?.length?.toString() || '0',
      icon: Award,
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    }
  ];

  const upcomingCompetitions = mockCompetitions.filter(comp => comp.status === 'upcoming');
  const recentAchievements = mockAchievements.slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {user?.name}! 🌟
        </h1>
        <p className="text-gray-600">
          Ready to improve your spelling skills today?
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.title} className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-400">
              <div className="flex items-center">
                <div className={`${stat.bg} p-3 rounded-full`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">{stat.value}</h3>
                  <p className="text-sm text-gray-600">{stat.title}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <Target className="h-5 w-5 mr-2 text-green-600" />
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              onClick={() => onPageChange('quizzes')}
              className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-green-50 hover:border-green-300 transition-colors"
            >
              <BookOpen className="h-6 w-6 text-green-600 mr-3" />
              <div className="text-left">
                <p className="font-medium text-gray-900">Take Quiz</p>
                <p className="text-sm text-gray-600">Start practicing</p>
              </div>
            </button>
            <button
              onClick={() => onPageChange('leaderboard')}
              className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
            >
              <Users className="h-6 w-6 text-blue-600 mr-3" />
              <div className="text-left">
                <p className="font-medium text-gray-900">Leaderboard</p>
                <p className="text-sm text-gray-600">Check rankings</p>
              </div>
            </button>
            <button
              onClick={() => onPageChange('resources')}
              className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-purple-50 hover:border-purple-300 transition-colors"
            >
              <BookOpen className="h-6 w-6 text-purple-600 mr-3" />
              <div className="text-left">
                <p className="font-medium text-gray-900">Resources</p>
                <p className="text-sm text-gray-600">Study materials</p>
              </div>
            </button>
            <button
              onClick={() => onPageChange('competitions')}
              className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-yellow-50 hover:border-yellow-300 transition-colors"
            >
              <Trophy className="h-6 w-6 text-yellow-600 mr-3" />
              <div className="text-left">
                <p className="font-medium text-gray-900">Competitions</p>
                <p className="text-sm text-gray-600">Join contests</p>
              </div>
            </button>
          </div>
        </div>

        {/* Recent Achievements */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
            <Award className="h-5 w-5 mr-2 text-purple-600" />
            Recent Achievements
          </h2>
          <div className="space-y-4">
            {recentAchievements.map((achievement) => (
              <div key={achievement.id} className="flex items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-2xl mr-3">{achievement.icon}</span>
                <div>
                  <h3 className="font-medium text-gray-900">{achievement.title}</h3>
                  <p className="text-sm text-gray-600">{achievement.description}</p>
                </div>
              </div>
            ))}
            {recentAchievements.length === 0 && (
              <p className="text-gray-500 text-center py-4">
                Complete your first quiz to unlock achievements!
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Upcoming Competitions */}
      <div className="mt-8 bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
          <Calendar className="h-5 w-5 mr-2 text-red-600" />
          Upcoming Competitions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {upcomingCompetitions.map((competition) => (
            <div key={competition.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <h3 className="font-semibold text-gray-900 mb-2">{competition.title}</h3>
              <p className="text-sm text-gray-600 mb-3">{competition.description}</p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">
                  {new Date(competition.startDate).toLocaleDateString()}
                </span>
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full">
                  ${competition.fee}
                </span>
              </div>
              <div className="mt-3">
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Participants</span>
                  <span>{competition.currentParticipants}/{competition.maxParticipants}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-600 h-2 rounded-full" 
                    style={{ width: `${(competition.currentParticipants / competition.maxParticipants) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};