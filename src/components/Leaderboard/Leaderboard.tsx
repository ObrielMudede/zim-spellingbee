import React, { useState } from 'react';
import { Trophy, Medal, Award, Crown, TrendingUp, Users, Calendar } from 'lucide-react';
import { mockLeaderboard } from '../../data/mockData';
import { useAuth } from '../../hooks/useAuth';

export const Leaderboard: React.FC = () => {
  const { user } = useAuth();
  const [timeframe, setTimeframe] = useState<'monthly' | 'all-time'>('all-time');

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-6 w-6 text-yellow-500" />;
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />;
      case 3:
        return <Award className="h-6 w-6 text-amber-600" />;
      default:
        return <span className="text-lg font-bold text-gray-500">#{rank}</span>;
    }
  };

  const getRankBackground = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-200';
      case 2:
        return 'bg-gradient-to-r from-gray-50 to-gray-100 border-gray-200';
      case 3:
        return 'bg-gradient-to-r from-amber-50 to-amber-100 border-amber-200';
      default:
        return 'bg-white border-gray-200';
    }
  };

  const userRank = mockLeaderboard.find(entry => entry.userId === user?.id);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center">
          <Trophy className="h-8 w-8 mr-3 text-yellow-500" />
          Leaderboard
        </h1>
        <p className="text-gray-600">
          See how you rank among Zimbabwe's best spellers
        </p>
      </div>

      {/* Timeframe Selector */}
      <div className="mb-6 bg-white rounded-lg shadow-md p-4">
        <div className="flex items-center space-x-4">
          <span className="text-gray-700 font-medium">View:</span>
          <div className="flex space-x-2">
            <button
              onClick={() => setTimeframe('all-time')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                timeframe === 'all-time'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Time
            </button>
            <button
              onClick={() => setTimeframe('monthly')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                timeframe === 'monthly'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              This Month
            </button>
          </div>
        </div>
      </div>

      {/* User's Current Position */}
      {userRank && (
        <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              <span className="font-medium text-blue-900">Your Current Rank</span>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600">#{userRank.rank}</div>
              <div className="text-sm text-blue-700">{userRank.totalScore.toLocaleString()} points</div>
            </div>
          </div>
        </div>
      )}

      {/* Top 3 Podium */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
          <Medal className="h-5 w-5 mr-2 text-yellow-500" />
          Top Performers
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {mockLeaderboard.slice(0, 3).map((entry, index) => (
            <div
              key={entry.userId}
              className={`p-6 rounded-lg border-2 ${getRankBackground(entry.rank)} text-center`}
            >
              <div className="flex justify-center mb-3">
                {getRankIcon(entry.rank)}
              </div>
              {entry.userId === user?.id && (
                <img
                  src={user.avatar}
                  alt={entry.userName}
                  className="w-16 h-16 rounded-full mx-auto mb-3 object-cover"
                />
              )}
              <h3 className="font-semibold text-gray-900 mb-1">{entry.userName}</h3>
              <p className="text-sm text-gray-600 mb-2">{entry.school}</p>
              <div className="space-y-1">
                <p className="text-lg font-bold text-gray-900">{entry.totalScore.toLocaleString()}</p>
                <p className="text-xs text-gray-500">Total Score</p>
                <p className="text-sm text-gray-600">{entry.completedQuizzes} quizzes completed</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full Leaderboard */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center">
            <Users className="h-5 w-5 mr-2 text-green-600" />
            Full Rankings
          </h2>
        </div>
        <div className="divide-y divide-gray-200">
          {mockLeaderboard.map((entry, index) => (
            <div
              key={entry.userId}
              className={`px-6 py-4 hover:bg-gray-50 transition-colors ${
                entry.userId === user?.id ? 'bg-blue-50 border-l-4 border-blue-500' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-8 h-8">
                    {entry.rank <= 3 ? getRankIcon(entry.rank) : (
                      <span className="text-lg font-bold text-gray-500">#{entry.rank}</span>
                    )}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="font-medium text-gray-900">{entry.userName}</h3>
                      {entry.userId === user?.id && (
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                          You
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span>{entry.school}</span>
                      <span>{entry.grade}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-gray-900">
                    {entry.totalScore.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600">
                    {entry.completedQuizzes} quizzes • Avg: {entry.averageScore}%
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Statistics */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <Users className="h-8 w-8 text-green-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">{mockLeaderboard.length}</div>
          <div className="text-sm text-gray-600">Active Participants</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <Trophy className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">
            {mockLeaderboard[0]?.totalScore.toLocaleString()}
          </div>
          <div className="text-sm text-gray-600">Highest Score</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <Calendar className="h-8 w-8 text-blue-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-gray-900">March 2024</div>
          <div className="text-sm text-gray-600">Current Month</div>
        </div>
      </div>
    </div>
  );
};