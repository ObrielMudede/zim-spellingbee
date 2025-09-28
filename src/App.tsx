import React, { useState } from 'react';
import { AuthProvider } from './components/AuthProvider';
import { LandingPage } from './components/Landing/LandingPage';
import { Header } from './components/Layout/Header';
import { LoginForm } from './components/Auth/LoginForm';
import { Dashboard } from './components/Dashboard/Dashboard';
import { QuizList } from './components/Quiz/QuizList';
import { QuizTaker } from './components/Quiz/QuizTaker';
import { QuizResults } from './components/Quiz/QuizResults';
import { Leaderboard } from './components/Leaderboard/Leaderboard';
import { Resources } from './components/Resources/Resources';
import { FeedbackForm } from './components/Feedback/FeedbackForm';
import { NotificationCenter } from './components/Notifications/NotificationCenter';
import { AdminDashboard } from './components/Admin/AdminDashboard';
import { useAuth } from './hooks/useAuth';
import { Quiz, QuizResult } from './types';

function AppContent() {
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [showLanding, setShowLanding] = useState(!user);
  const [isRegistering, setIsRegistering] = useState(false);
  const [currentQuiz, setCurrentQuiz] = useState<Quiz | null>(null);
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);
  const [quizMode, setQuizMode] = useState<'list' | 'taking' | 'results'>('list');

  const handleStartQuiz = (quiz: Quiz) => {
    setCurrentQuiz(quiz);
    setQuizMode('taking');
  };

  const handleQuizComplete = (result: QuizResult) => {
    setQuizResult(result);
    setQuizMode('results');
  };

  const handleRetakeQuiz = () => {
    setQuizMode('taking');
    setQuizResult(null);
  };

  const handleBackToQuizzes = () => {
    setQuizMode('list');
    setCurrentQuiz(null);
    setQuizResult(null);
  };

  const handleGetStarted = () => {
    setShowLanding(false);
  };

  const handleBackToLanding = () => {
    setShowLanding(true);
    setIsRegistering(false);
  };

  // Show landing page for non-authenticated users
  if (!user && showLanding) {
    return <LandingPage onGetStarted={handleGetStarted} />;
  }

  if (!user) {
    return (
      <LoginForm 
        onToggleMode={() => setIsRegistering(!isRegistering)}
        isRegistering={isRegistering}
        onBack={handleBackToLanding}
      />
    );
  }

  const renderPageContent = () => {
    switch (currentPage) {
      case 'dashboard':
        // Role-specific dashboards
        if (user?.role === 'admin') {
          return <AdminDashboard />;
        } else if (user?.role === 'parent') {
          return <Dashboard onPageChange={setCurrentPage} />; // Will be parent dashboard
        } else if (user?.role === 'teacher') {
          return <Dashboard onPageChange={setCurrentPage} />; // Will be teacher dashboard
        } else {
          return <Dashboard onPageChange={setCurrentPage} />; // Student dashboard
        }
      case 'quizzes':
        // Only students and teachers can access quizzes
        if (user?.role === 'student') {
          if (quizMode === 'taking' && currentQuiz) {
            return (
              <QuizTaker 
                quiz={currentQuiz}
                onQuizComplete={handleQuizComplete}
                onBackToQuizzes={handleBackToQuizzes}
              />
            );
          } else if (quizMode === 'results' && quizResult && currentQuiz) {
            return (
              <QuizResults
                result={quizResult}
                quiz={currentQuiz}
                onRetakeQuiz={handleRetakeQuiz}
                onBackToQuizzes={handleBackToQuizzes}
              />
            );
          }
          return <QuizList onStartQuiz={handleStartQuiz} />;
        } else if (user?.role === 'teacher') {
          return <div className="p-8 text-center"><h2 className="text-2xl font-bold">Quiz Management - Coming Soon</h2></div>;
        } else {
          return <Dashboard onPageChange={setCurrentPage} />;
        }
      case 'leaderboard':
        // Only students can see leaderboard
        return user?.role === 'student' ? <Leaderboard /> : <Dashboard onPageChange={setCurrentPage} />;
      case 'resources':
        // Students and teachers can access resources
        return (user?.role === 'student' || user?.role === 'teacher') ? <Resources /> : <Dashboard onPageChange={setCurrentPage} />;
      case 'children':
        // Parent-specific: View children's progress
        return user?.role === 'parent' ? <div className="p-8 text-center"><h2 className="text-2xl font-bold">My Children - Coming Soon</h2></div> : <Dashboard onPageChange={setCurrentPage} />;
      case 'progress':
        // Parent-specific: Progress reports
        return user?.role === 'parent' ? <div className="p-8 text-center"><h2 className="text-2xl font-bold">Progress Reports - Coming Soon</h2></div> : <Dashboard onPageChange={setCurrentPage} />;
      case 'students':
        // Teacher-specific: Manage students
        return user?.role === 'teacher' ? <div className="p-8 text-center"><h2 className="text-2xl font-bold">My Students - Coming Soon</h2></div> : <Dashboard onPageChange={setCurrentPage} />;
      case 'analytics':
        // Teacher and admin specific
        return (user?.role === 'teacher' || user?.role === 'admin') ? <div className="p-8 text-center"><h2 className="text-2xl font-bold">Analytics - Coming Soon</h2></div> : <Dashboard onPageChange={setCurrentPage} />;
      case 'users':
        // Admin-specific: User management
        return user?.role === 'admin' ? <div className="p-8 text-center"><h2 className="text-2xl font-bold">User Management - Coming Soon</h2></div> : <Dashboard onPageChange={setCurrentPage} />;
      case 'schools':
        // Admin-specific: School management
        return user?.role === 'admin' ? <div className="p-8 text-center"><h2 className="text-2xl font-bold">School Management - Coming Soon</h2></div> : <Dashboard onPageChange={setCurrentPage} />;
      case 'system':
        // Admin-specific: System monitoring
        return user?.role === 'admin' ? <div className="p-8 text-center"><h2 className="text-2xl font-bold">System Monitor - Coming Soon</h2></div> : <Dashboard onPageChange={setCurrentPage} />;
      case 'communication':
        // Parent-specific: Messages with teachers
        return user?.role === 'parent' ? <div className="p-8 text-center"><h2 className="text-2xl font-bold">Messages - Coming Soon</h2></div> : <Dashboard onPageChange={setCurrentPage} />;
      case 'feedback':
        return <FeedbackForm />;
      case 'notifications':
        return <NotificationCenter />;
      default:
        return <Dashboard onPageChange={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentPage={currentPage} onPageChange={setCurrentPage} />
      <main>
        {renderPageContent()}
      </main>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;