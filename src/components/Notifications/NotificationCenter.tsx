import React, { useState } from 'react';
import { Bell, X, Calendar, Trophy, BookOpen, AlertCircle, CheckCircle, Info } from 'lucide-react';

interface Notification {
  id: string;
  type: 'competition' | 'practice' | 'update' | 'achievement';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  priority: 'low' | 'medium' | 'high';
}

export const NotificationCenter: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'competition',
      title: 'New Competition Registration Open',
      message: 'Zimbabwe National Spelling Bee 2024 registration is now open. Register before May 31st!',
      timestamp: '2024-03-15T10:00:00Z',
      read: false,
      priority: 'high'
    },
    {
      id: '2',
      type: 'achievement',
      title: 'Achievement Unlocked!',
      message: 'Congratulations! You\'ve earned the "Spelling Streak" badge for completing 5 quizzes in a row.',
      timestamp: '2024-03-14T15:30:00Z',
      read: false,
      priority: 'medium'
    },
    {
      id: '3',
      type: 'practice',
      title: 'Daily Practice Reminder',
      message: 'Don\'t forget your daily spelling practice! Try the new Advanced Vocabulary quiz.',
      timestamp: '2024-03-14T09:00:00Z',
      read: true,
      priority: 'low'
    },
    {
      id: '4',
      type: 'update',
      title: 'App Update Available',
      message: 'New features added: Enhanced leaderboards and improved quiz interface. Update now!',
      timestamp: '2024-03-13T12:00:00Z',
      read: true,
      priority: 'medium'
    }
  ]);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'competition': return <Trophy className="h-5 w-5 text-yellow-600" />;
      case 'practice': return <BookOpen className="h-5 w-5 text-green-600" />;
      case 'update': return <Info className="h-5 w-5 text-blue-600" />;
      case 'achievement': return <CheckCircle className="h-5 w-5 text-purple-600" />;
      default: return <Bell className="h-5 w-5 text-gray-600" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500 bg-red-50';
      case 'medium': return 'border-l-yellow-500 bg-yellow-50';
      case 'low': return 'border-l-green-500 bg-green-50';
      default: return 'border-l-gray-500 bg-gray-50';
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, read: true }))
    );
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center">
              <Bell className="h-8 w-8 mr-3 text-blue-600" />
              Notifications
              {unreadCount > 0 && (
                <span className="ml-3 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                  {unreadCount}
                </span>
              )}
            </h1>
            <p className="text-gray-600">
              Stay updated with competitions, achievements, and important announcements
            </p>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="bg-zimbabwe-green hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Mark All as Read
            </button>
          )}
        </div>
      </div>

      {/* Notification Settings */}
      <div className="mb-6 bg-white rounded-lg shadow-md p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Notification Preferences</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <label className="flex items-center space-x-3">
            <input type="checkbox" defaultChecked className="rounded border-gray-300 text-zimbabwe-green focus:ring-green-500" />
            <span className="text-sm text-gray-700">Competition Updates</span>
          </label>
          <label className="flex items-center space-x-3">
            <input type="checkbox" defaultChecked className="rounded border-gray-300 text-zimbabwe-green focus:ring-green-500" />
            <span className="text-sm text-gray-700">Practice Reminders</span>
          </label>
          <label className="flex items-center space-x-3">
            <input type="checkbox" defaultChecked className="rounded border-gray-300 text-zimbabwe-green focus:ring-green-500" />
            <span className="text-sm text-gray-700">Achievement Alerts</span>
          </label>
          <label className="flex items-center space-x-3">
            <input type="checkbox" defaultChecked className="rounded border-gray-300 text-zimbabwe-green focus:ring-green-500" />
            <span className="text-sm text-gray-700">App Updates</span>
          </label>
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-4">
        {notifications.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <Bell className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">No notifications</h3>
            <p className="text-gray-600">You're all caught up! Check back later for updates.</p>
          </div>
        ) : (
          notifications.map((notification) => (
            <div
              key={notification.id}
              className={`bg-white rounded-lg shadow-md border-l-4 ${getPriorityColor(notification.priority)} ${
                !notification.read ? 'ring-2 ring-blue-200' : ''
              }`}
            >
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 mt-1">
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className={`font-semibold ${!notification.read ? 'text-gray-900' : 'text-gray-700'}`}>
                          {notification.title}
                        </h3>
                        {!notification.read && (
                          <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                        )}
                      </div>
                      <p className={`${!notification.read ? 'text-gray-700' : 'text-gray-600'} mb-2`}>
                        {notification.message}
                      </p>
                      <p className="text-sm text-gray-500">
                        {new Date(notification.timestamp).toLocaleDateString()} at{' '}
                        {new Date(notification.timestamp).toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {!notification.read && (
                      <button
                        onClick={() => markAsRead(notification.id)}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                      >
                        Mark as Read
                      </button>
                    )}
                    <button
                      onClick={() => deleteNotification(notification.id)}
                      className="text-gray-400 hover:text-red-600 transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Push Notification Setup */}
      <div className="mt-8 bg-gradient-to-r from-zimbabwe-green/10 to-green-100 rounded-lg p-6">
        <div className="flex items-center space-x-4">
          <Bell className="h-8 w-8 text-zimbabwe-green" />
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">Enable Push Notifications</h3>
            <p className="text-gray-600 mb-3">
              Get instant alerts for competitions, achievements, and important updates even when you're not using the app.
            </p>
            <button className="bg-zimbabwe-green hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
              Enable Notifications
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};