import React, { useState } from 'react';
import { 
  School, Users, BookOpen, BarChart3, Plus, CreditCard as Edit, Eye, Trophy, 
  Clock, Target, TrendingUp, User, Settings, FileText, Calendar, MessageSquare 
} from 'lucide-react';

export const TeacherDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const classStats = {
    totalStudents: 28,
    activeStudents: 24,
    averageScore: 82,
    completedQuizzes: 156,
    pendingGrading: 12
  };

  const recentQuizzes = [
    { id: 1, title: 'Grade 5 Weekly Spelling', students: 28, avgScore: 85, created: '2024-01-15' },
    { id: 2, title: 'Vocabulary Challenge', students: 25, avgScore: 78, created: '2024-01-14' },
    { id: 3, title: 'Common Misspellings', students: 27, avgScore: 92, created: '2024-01-13' }
  ];

  const topPerformers = [
    { id: 1, name: 'Sarah Johnson', score: 96, quizzes: 15, streak: 12 },
    { id: 2, name: 'Michael Chen', score: 94, quizzes: 14, streak: 8 },
    { id: 3, name: 'Emma Wilson', score: 91, quizzes: 16, streak: 15 },
    { id: 4, name: 'David Brown', score: 89, quizzes: 13, streak: 6 },
    { id: 5, name: 'Lisa Garcia', score: 87, quizzes: 15, streak: 9 }
  ];

  const strugglingStudents = [
    { id: 1, name: 'John Smith', score: 62, lastActive: '3 days ago', needsHelp: 'Vocabulary' },
    { id: 2, name: 'Maria Rodriguez', score: 58, lastActive: '1 day ago', needsHelp: 'Spelling' },
    { id: 3, name: 'James Wilson', score: 65, lastActive: '2 days ago', needsHelp: 'Grammar' }
  ];

  const upcomingEvents = [
    { id: 1, title: 'School Spelling Bee', date: '2024-01-25', type: 'Competition' },
    { id: 2, title: 'Parent-Teacher Conference', date: '2024-01-28', type: 'Meeting' },
    { id: 3, title: 'Monthly Assessment', date: '2024-02-01', type: 'Assessment' }
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-600 text-sm font-medium">Total Students</p>
              <p className="text-2xl font-bold text-blue-800">{classStats.totalStudents}</p>
            </div>
            <Users className="w-8 h-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-green-50 p-6 rounded-lg border border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-600 text-sm font-medium">Active Students</p>
              <p className="text-2xl font-bold text-green-800">{classStats.activeStudents}</p>
            </div>
            <Target className="w-8 h-8 text-green-600" />
          </div>
        </div>

        <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-600 text-sm font-medium">Average Score</p>
              <p className="text-2xl font-bold text-yellow-800">{classStats.averageScore}%</p>
            </div>
            <BarChart3 className="w-8 h-8 text-yellow-600" />
          </div>
        </div>

        <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-600 text-sm font-medium">Completed Quizzes</p>
              <p className="text-2xl font-bold text-purple-800">{classStats.completedQuizzes}</p>
            </div>
            <BookOpen className="w-8 h-8 text-purple-600" />
          </div>
        </div>

        <div className="bg-red-50 p-6 rounded-lg border border-red-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-600 text-sm font-medium">Pending Grading</p>
              <p className="text-2xl font-bold text-red-800">{classStats.pendingGrading}</p>
            </div>
            <Clock className="w-8 h-8 text-red-600" />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button className="flex items-center gap-3 p-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Plus className="w-5 h-5" />
            <span>Create Quiz</span>
          </button>
          <button className="flex items-center gap-3 p-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
            <FileText className="w-5 h-5" />
            <span>Grade Assignments</span>
          </button>
          <button className="flex items-center gap-3 p-4 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors">
            <BarChart3 className="w-5 h-5" />
            <span>View Reports</span>
          </button>
          <button className="flex items-center gap-3 p-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
            <MessageSquare className="w-5 h-5" />
            <span>Message Parents</span>
          </button>
        </div>
      </div>

      {/* Recent Quizzes and Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Recent Quizzes</h3>
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
          </div>
          <div className="space-y-3">
            {recentQuizzes.map((quiz) => (
              <div key={quiz.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-800">{quiz.title}</p>
                  <p className="text-sm text-gray-600">{quiz.students} students • {quiz.created}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">{quiz.avgScore}%</p>
                  <div className="flex gap-2 mt-1">
                    <button className="p-1 text-gray-400 hover:text-gray-600">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-1 text-gray-400 hover:text-gray-600">
                      <Edit className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Top Performers</h3>
          <div className="space-y-3">
            {topPerformers.map((student, index) => (
              <div key={student.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                    index === 0 ? 'bg-yellow-500' : 
                    index === 1 ? 'bg-gray-400' : 
                    index === 2 ? 'bg-orange-500' : 'bg-blue-500'
                  }`}>
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{student.name}</p>
                    <p className="text-sm text-gray-600">{student.quizzes} quizzes • {student.streak} day streak</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">{student.score}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderStudents = () => (
    <div className="space-y-6">
      {/* Students Needing Attention */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Students Needing Attention</h3>
        <div className="space-y-3">
          {strugglingStudents.map((student) => (
            <div key={student.id} className="flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">{student.name}</p>
                  <p className="text-sm text-gray-600">Needs help with: {student.needsHelp}</p>
                  <p className="text-xs text-gray-500">Last active: {student.lastActive}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-red-600">{student.score}%</p>
                <button className="mt-1 px-3 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700">
                  Contact Parent
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* All Students Overview */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-800">All Students</h3>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Export Report
            </button>
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
              Send Messages
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-700">Student</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Average Score</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Quizzes Taken</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Last Activity</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
  {[...topPerformers, ...strugglingStudents].map((student) => (
    <tr
      key={student.id}
      className="border-b border-gray-100 hover:bg-gray-50"
    >
      <td className="py-3 px-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-blue-600" />
          </div>
          <span className="font-medium text-gray-800">{student.name}</span>
        </div>
      </td>

      <td className="py-3 px-4">
        <span
          className={`font-bold ${
            student.score >= 80
              ? "text-green-600"
              : student.score >= 70
              ? "text-yellow-600"
              : "text-red-600"
          }`}
        >
          {student.score}%
        </span>
      </td>

      {/* Only show quizzes if this student type has it */}
      <td className="py-3 px-4 text-gray-600">
        {"quizzes" in student ? student.quizzes : "N/A"}
      </td>

      {/* Only show lastActive if this student type has it */}
      <td className="py-3 px-4 text-gray-600">
        {"lastActive" in student ? student.lastActive : "Today"}
      </td>

      <td className="py-3 px-4">
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            student.score >= 80
              ? "bg-green-100 text-green-800"
              : student.score >= 70
              ? "bg-yellow-100 text-yellow-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {student.score >= 80
            ? "Excellent"
            : student.score >= 70
            ? "Good"
            : "Needs Help"}
        </span>
      </td>
    </tr>
  ))}
</tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Class Performance Trends</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">This Week</span>
                <span className="text-sm text-gray-500">85%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Last Week</span>
                <span className="text-sm text-gray-500">78%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '78%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Two Weeks Ago</span>
                <span className="text-sm text-gray-500">82%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '82%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Subject Areas</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="font-medium text-gray-800">Spelling</span>
              <span className="font-bold text-green-600">92%</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <span className="font-medium text-gray-800">Vocabulary</span>
              <span className="font-bold text-yellow-600">78%</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
              <span className="font-medium text-gray-800">Grammar</span>
              <span className="font-bold text-red-600">65%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Upcoming Events</h3>
        <div className="space-y-3">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-800">{event.title}</p>
                <p className="text-sm text-gray-600">{event.type}</p>
              </div>
              <div className="text-right">
                <p className="font-medium text-gray-800">{event.date}</p>
                <button className="mt-1 px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700">
                  Prepare
                </button>
              </div>
            </div>
          ))}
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
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <School className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-800">Teacher Dashboard</h1>
                <p className="text-sm text-gray-600">Grade 5 - Harare Primary School</p>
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
              { id: 'students', label: 'Students', icon: Users },
              { id: 'analytics', label: 'Analytics', icon: TrendingUp }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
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
        {activeTab === 'students' && renderStudents()}
        {activeTab === 'analytics' && renderAnalytics()}
      </div>
    </div>
  );
};
