import React, { useState } from 'react';
import { User, LogOut, Menu, X, Trophy, BookOpen, Users, Settings, MessageSquare, Bell } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface HeaderProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onPageChange }) => {
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Role-specific navigation
  const getNavigation = () => {
    const baseNavigation = [
      { id: 'dashboard', label: 'Dashboard', icon: Trophy }
    ];

    switch (user?.role) {
      case 'student':
        return [
          ...baseNavigation,
          { id: 'quizzes', label: 'Quizzes', icon: BookOpen },
          { id: 'leaderboard', label: 'Leaderboard', icon: Users },
          { id: 'resources', label: 'Resources', icon: BookOpen },
          { id: 'notifications', label: 'Notifications', icon: Bell },
          { id: 'feedback', label: 'Feedback', icon: MessageSquare }
        ];
      
      case 'parent':
        return [
          ...baseNavigation,
          { id: 'children', label: 'My Children', icon: Users },
          { id: 'progress', label: 'Progress Reports', icon: Trophy },
          { id: 'notifications', label: 'Notifications', icon: Bell },
          { id: 'communication', label: 'Messages', icon: MessageSquare },
          { id: 'feedback', label: 'Feedback', icon: MessageSquare }
        ];
      
      case 'teacher':
        return [
          ...baseNavigation,
          { id: 'students', label: 'My Students', icon: Users },
          { id: 'quizzes', label: 'Manage Quizzes', icon: BookOpen },
          { id: 'analytics', label: 'Class Analytics', icon: Trophy },
          { id: 'resources', label: 'Teaching Resources', icon: BookOpen },
          { id: 'notifications', label: 'Notifications', icon: Bell },
          { id: 'feedback', label: 'Feedback', icon: MessageSquare }
        ];
      
      case 'admin':
        return [
          ...baseNavigation,
          { id: 'users', label: 'User Management', icon: Users },
          { id: 'schools', label: 'School Management', icon: Settings },
          { id: 'system', label: 'System Monitor', icon: Trophy },
          { id: 'analytics', label: 'Platform Analytics', icon: BookOpen },
          { id: 'notifications', label: 'System Alerts', icon: Bell }
        ];
      
      default:
        return baseNavigation;
    }
  };

  const navigation = getNavigation();

  const handleLogout = () => {
    logout();
    onPageChange('auth');
  };

  return (
    <header className="bg-white shadow-lg border-b-4 border-yellow-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Trophy className="h-8 w-8 text-green-600" />
            <span className="text-xl font-bold text-gray-900">Zimbabwe Spelling Bee</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6">
            {navigation.map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onPageChange(item.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPage === item.id
                      ? 'bg-green-100 text-green-700'
                      : 'text-gray-600 hover:text-green-600 hover:bg-green-50'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* User Profile & Actions */}
          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-3">
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="h-8 w-8 rounded-full object-cover"
                />
              ) : (
                <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-green-600" />
                </div>
              )}
              <div className="text-sm">
                <p className="font-medium text-gray-900">{user?.name}</p>
                <p className="text-gray-500 text-xs capitalize">{user?.role}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 px-3 py-2 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
            
            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-md text-gray-600 hover:text-green-600 hover:bg-green-50"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="space-y-2">
              {navigation.map(item => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onPageChange(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex items-center space-x-2 w-full px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      currentPage === item.id
                        ? 'bg-green-100 text-green-700'
                        : 'text-gray-600 hover:text-green-600 hover:bg-green-50'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};