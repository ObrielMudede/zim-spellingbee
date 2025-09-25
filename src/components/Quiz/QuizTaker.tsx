import React, { useState, useEffect } from 'react';
import { Clock, Volume2, SkipForward, CheckCircle, XCircle, ArrowLeft } from 'lucide-react';
import type { Quiz, Word, QuizResult, Answer } from '../../types';
import { useAuth } from '../../hooks/useAuth';

interface QuizTakerProps {
  quiz: Quiz;
  onQuizComplete: (result: QuizResult) => void;
  onBackToQuizzes: () => void;
}

export const QuizTaker: React.FC<QuizTakerProps> = ({ quiz, onQuizComplete, onBackToQuizzes }) => {
  const { user } = useAuth();
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [timeLeft, setTimeLeft] = useState(quiz.timeLimit * 60); // Convert to seconds
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [wordStartTime, setWordStartTime] = useState(Date.now());

  const currentWord = quiz.words[currentWordIndex];
  const isLastWord = currentWordIndex === quiz.words.length - 1;
  const progress = ((currentWordIndex + 1) / quiz.words.length) * 100;

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleQuizComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setWordStartTime(Date.now());
  }, [currentWordIndex]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleSubmitAnswer = () => {
    if (isSubmitting) return;
    
    const timeSpent = Math.floor((Date.now() - wordStartTime) / 1000);
    const answer: Answer = {
      wordId: currentWord.id,
      userAnswer: userAnswer.trim(),
      correctAnswer: currentWord.word,
      isCorrect: userAnswer.trim().toLowerCase() === currentWord.word.toLowerCase(),
      timeSpent
    };

    setAnswers(prev => [...prev, answer]);
    
    if (isLastWord) {
      handleQuizComplete([...answers, answer]);
    } else {
      setCurrentWordIndex(prev => prev + 1);
      setUserAnswer('');
    }
  };

  const handleSkip = () => {
    const timeSpent = Math.floor((Date.now() - wordStartTime) / 1000);
    const answer: Answer = {
      wordId: currentWord.id,
      userAnswer: '',
      correctAnswer: currentWord.word,
      isCorrect: false,
      timeSpent
    };

    setAnswers(prev => [...prev, answer]);
    
    if (isLastWord) {
      handleQuizComplete([...answers, answer]);
    } else {
      setCurrentWordIndex(prev => prev + 1);
      setUserAnswer('');
    }
  };

  const handleQuizComplete = (finalAnswers: Answer[] = answers) => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    const correctAnswers = finalAnswers.filter(a => a.isCorrect).length;
    const score = Math.round((correctAnswers / quiz.words.length) * 100);
    const totalTimeSpent = quiz.timeLimit * 60 - timeLeft;

    const result: QuizResult = {
      id: Date.now().toString(),
      userId: user?.id || '',
      quizId: quiz.id,
      score,
      totalWords: quiz.words.length,
      timeSpent: totalTimeSpent,
      completedAt: new Date().toISOString(),
      answers: finalAnswers
    };

    onQuizComplete(result);
  };

  const speakWord = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(currentWord.word);
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmitAnswer();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={onBackToQuizzes}
            className="flex items-center text-gray-600 hover:text-gray-800 mb-4 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Quizzes
          </button>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-2xl font-bold text-gray-900">{quiz.title}</h1>
              <div className="flex items-center space-x-4">
                <div className="flex items-center text-red-600">
                  <Clock className="h-5 w-5 mr-2" />
                  <span className="font-mono text-lg">{formatTime(timeLeft)}</span>
                </div>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="mb-2">
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>Progress</span>
                <span>{currentWordIndex + 1} of {quiz.words.length}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-600 h-2 rounded-full transition-all duration-300" 
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Quiz Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <div className="text-center mb-8">
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-4">
                Word {currentWordIndex + 1}
              </span>
              <h2 className="text-lg font-medium text-gray-900 mb-2">Spell this word:</h2>
              <p className="text-gray-600 italic mb-4">"{currentWord.definition}"</p>
              
              {currentWord.pronunciation && (
                <p className="text-gray-500 text-sm mb-4">
                  Pronunciation: {currentWord.pronunciation}
                </p>
              )}
            </div>

            <button
              onClick={speakWord}
              className="mb-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center mx-auto"
            >
              <Volume2 className="h-5 w-5 mr-2" />
              Hear Word
            </button>
          </div>

          <div className="max-w-md mx-auto">
            <input
              type="text"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your spelling here..."
              className="w-full text-center text-2xl font-medium border-2 border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200"
              autoFocus
            />
            
            <div className="flex space-x-4 mt-6">
              <button
                onClick={handleSkip}
                className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-3 px-6 rounded-lg font-medium transition-colors flex items-center justify-center"
              >
                <SkipForward className="h-4 w-4 mr-2" />
                Skip
              </button>
              <button
                onClick={handleSubmitAnswer}
                disabled={!userAnswer.trim()}
                className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-3 px-6 rounded-lg font-medium transition-colors flex items-center justify-center"
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                {isLastWord ? 'Finish' : 'Next'}
              </button>
            </div>
          </div>
        </div>

        {/* Word Info */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="font-semibold text-gray-900 mb-3">Word Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-gray-600">Category:</span>
              <span className="ml-2 font-medium">{currentWord.category}</span>
            </div>
            <div>
              <span className="text-gray-600">Difficulty:</span>
              <span className="ml-2 font-medium">{currentWord.difficulty}/10</span>
            </div>
            {currentWord.origin && (
              <div>
                <span className="text-gray-600">Origin:</span>
                <span className="ml-2 font-medium">{currentWord.origin}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};