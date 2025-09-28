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
        return <Dashboard onPageChange={setCurrentPage} />;
      case 'quizzes':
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
      case 'leaderboard':
        return <Leaderboard />;
      case 'resources':
        return <Resources />;
      case 'feedback':
        return <FeedbackForm />;
      case 'notifications':
        return <NotificationCenter />;
      case 'admin':
        return user.role === 'admin' ? <AdminDashboard /> : <Dashboard onPageChange={setCurrentPage} />;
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