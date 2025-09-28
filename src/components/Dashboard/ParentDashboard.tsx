import React, { useState } from 'react';
import { 
  Users, 
  TrendingUp, 
  Calendar, 
  Bell, 
  BookOpen, 
  Trophy, 
  Clock,
  Star,
  BarChart3,
  User,
  Settings,
  Eye,
  MessageCircle
} from 'lucide-react';

export const ParentDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const childrenData = [
    {
      id: 1,
      name: 'Sarah Johnson',
      grade: 'Grade 5',
      school: 'Harare Primary School',
      averageScore: 89,
      wordsLearned: 1247,
      streak: 12,
      lastActivity: '2024-01-15'
    },
    {
      id: 2,
      name: 'Michael Johnson',
      grade: 'Form 2',
      school: 'Harare High School',
      averageScore: 76,
      wordsLearned: 892,
      streak: 5,
      lastActivity: '2024-01-14'
    }
  ];

  const recentActivities = [
    { id: 1, child: 'Sarah', activity: 'Completed Grade 5 Spelling Challenge', score: 92, time: '2 hours ago' },
    { id: 2, child: 'Michael', activity: 'Started Advanced Vocabulary Quiz', score: null, time: '4 hours ago' },
    { id: 3, child: 'Sarah', activity: 'Achieved "Word Warrior" badge', score: null, time: '1 day ago' },
    { id: 4, child: 'Michael', activity: 'Completed Common Misspellings', score: 78, time: '2 days ago' }
  ];

  const upcomingEvents = [
    { id: 1, title: 'School Spelling Bee Competition', date: '2024-01-25', school: 'Harare Primary School' },
    { id: 2, title: 'Parent-Teacher Conference', date: '2024-01-28', school: 'Harare High School' },
    { id: 3, title: 'Monthly Progress Report', date: '2024-02-01', school: 'Both Schools' }
  ];

  const notifications = [
    { id: 1, message: 'Sarah completed her daily practice!', time: '1 hour ago', type: 'success' },
    { id: 2, message: 'Michael missed his practice yesterday', time: '1 day ago', type: 'warning' },
    { id: 3, message: 'New spelling bee competition announced', time: '2 days ago', type: 'info' }
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Children Overview Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {childrenData.map((child) => (
          <div key={child.id} className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800">{child.name}</h3>
                  <p className="text-sm text-gray-600">{child.grade} • {child.school}</p>
                </div>
              </div>
              <button className="p-2 text-gray-400 hover:text-gray-600">
                <Eye className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-yellow-600">{child.averageScore}%</p>
                <p className="text-xs text-gray-600">Avg Score</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">{child.wordsLearned}</p>
                <p className="text-xs text-gray-600">Words</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-red-600">{child.streak}</p>
                <p className="text-xs text-gray-600">Day Streak</p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-600">
                Last activity: <span className="font-medium">{child.lastActivity}</span>
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-green-50 p-6 rounded-lg border border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-600 text-sm font-medium">Total Practice Time</p>
              <p className="text-2xl font-bold text-green-800">24h 30m</p>
            </div>
            <Clock className="w-8 h-8 text-green-600" />
          </div>
        </div>

        <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-600 text-sm font-medium">Quizzes Completed</p>
              <p className="text-2xl font-bold text-yellow-800">47</p>
            </div>
            <BookOpen className="w-8 h-8 text-yellow-600" />
          </div>
        </div>

        <div className="bg-red-50 p-6 rounded-lg border border-red-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-600 text-sm font-medium">Achievements</p>
              <p className="text-2xl font-bold text-red-800">12</p>
            </div>
            <Trophy className="w-8 h-8 text-red-600" />
          </div>
        </div>

        <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-600 text-sm font-medium">Combined Rank</p>
              <p className="text-2xl font-bold text-purple-800">#3</p>
            </div>
            <Star className="w-8 h-8 text-purple-600" />
          </div>
        </div>
      </div>

      {/* Recent Activities and Upcoming Events */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activities</h3>
          <div className="space-y-3">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-800">{activity.child}</p>
                  <p className="text-sm text-gray-600">{activity.activity}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
                {activity.score && (
                  <div className="text-right">
                    <p className="font-bold text-green-600">{activity.score}%</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Upcoming Events</h3>
          <div className="space-y-3">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="p-3 bg-gray-50 rounded-lg">
                <p className="font-medium text-gray-800">{event.title}</p>
                <p className="text-sm text-gray-600">{event.school}</p>
                <p className="text-xs text-gray-500">{event.date}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderProgress = () => (
    <div className="space-y-6">
      {childrenData.map((child) => (
        <div key={child.id} className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">{child.name} - Progress Report</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-700 mb-3">Subject Progress</h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-700">Spelling</span>
                    <span className="text-sm text-gray-500">92%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '92%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-700">Vocabulary</span>
                    <span className="text-sm text-gray-500">78%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '78%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-700">Grammar</span>
                    <span className="text-sm text-gray-500">65%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-red-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-gray-700 mb-3">Weekly Activity</h4>
              <div className="space-y-2">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
                  <div key={day} className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">{day}</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((dot) => (
                        <div
                          key={dot}
                          className={`w-2 h-2 rounded-full ${
                            dot <= (index + 1) * Math.random() * 5 
                              ? 'bg-green-500' 
                              : 'bg-gray-200'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderNotifications = () => (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Notifications</h3>
        <div className="space-y-3">
          {notifications.map((notification) => (
            <div key={notification.id} className={`p-4 rounded-lg border-l-4 ${
              notification.type === 'success' ? 'border-green-500 bg-green-50' :
              notification.type === 'warning' ? 'border-yellow-500 bg-yellow-50' :
              'border-blue-500 bg-blue-50'
            }`}>
              <div className="flex items-center justify-between">
                <p className="text-gray-800">{notification.message}</p>
                <span className="text-xs text-gray-500">{notification.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Communication</h3>
        <div className="space-y-4">
          <button className="w-full flex items-center gap-3 p-4 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors">
            <MessageCircle className="w-5 h-5" />
            <span>Message Teachers</span>
          </button>
          <button className="w-full flex items-center gap-3 p-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
            <Calendar className="w-5 h-5" />
            <span>Schedule Parent Meeting</span>
          </button>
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
              <div className="w-10 h-10 bg-yellow-600 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-800">Parent Dashboard</h1>
                <p className="text-sm text-gray-600">Monitor your children's progress</p>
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
              { id: 'progress', label: 'Progress', icon: TrendingUp },
              { id: 'notifications', label: 'Notifications', icon: Bell }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-yellow-500 text-yellow-600'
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
        {activeTab === 'progress' && renderProgress()}
        {activeTab === 'notifications' && renderNotifications()}
      </div>
    </div>
  );
};