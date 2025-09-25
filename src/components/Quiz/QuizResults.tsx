import React from 'react';
import { Trophy, Clock, Target, CheckCircle, XCircle, RotateCcw, ArrowLeft } from 'lucide-react';
import type { QuizResult, Quiz } from '../../types';

interface QuizResultsProps {
  result: QuizResult;
  quiz: Quiz;
  onRetakeQuiz: () => void;
  onBackToQuizzes: () => void;
}

export const QuizResults: React.FC<QuizResultsProps> = ({ 
  result, 
  quiz, 
  onRetakeQuiz, 
  onBackToQuizzes 
}) => {
  const correctAnswers = result.answers.filter(a => a.isCorrect).length;
  const accuracy = Math.round((correctAnswers / result.totalWords) * 100);
  const averageTimePerWord = Math.round(result.timeSpent / result.totalWords);

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    if (score >= 50) return 'text-orange-600';
    return 'text-red-600';
  };

  const getPerformanceMessage = (score: number) => {
    if (score >= 90) return { message: "Excellent work! 🌟", color: "text-green-600" };
    if (score >= 70) return { message: "Good job! 👏", color: "text-yellow-600" };
    if (score >= 50) return { message: "Keep practicing! 💪", color: "text-orange-600" };
    return { message: "Don't give up! 📚", color: "text-red-600" };
  };

  const performance = getPerformanceMessage(accuracy);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full shadow-lg mb-4">
            <Trophy className="h-10 w-10 text-yellow-500" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Quiz Complete!</h1>
          <p className="text-gray-600">{quiz.title}</p>
        </div>

        {/* Results Summary */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <div className="text-center mb-8">
            <div className={`text-6xl font-bold mb-2 ${getScoreColor(accuracy)}`}>
              {accuracy}%
            </div>
            <p className={`text-xl font-medium mb-4 ${performance.color}`}>
              {performance.message}
            </p>
            <p className="text-gray-600">
              You got {correctAnswers} out of {result.totalWords} words correct
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <div className="bg-green-50 p-4 rounded-lg">
                <Target className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-green-600">{correctAnswers}</div>
                <div className="text-sm text-gray-600">Correct Answers</div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-blue-50 p-4 rounded-lg">
                <Clock className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-blue-600">{Math.floor(result.timeSpent / 60)}m {result.timeSpent % 60}s</div>
                <div className="text-sm text-gray-600">Total Time</div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-purple-50 p-4 rounded-lg">
                <Trophy className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-purple-600">{averageTimePerWord}s</div>
                <div className="text-sm text-gray-600">Avg. Per Word</div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onRetakeQuiz}
              className="flex items-center justify-center px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Retake Quiz
            </button>
            <button
              onClick={onBackToQuizzes}
              className="flex items-center justify-center px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-medium transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Quizzes
            </button>
          </div>
        </div>

        {/* Detailed Results */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Detailed Results</h2>
          <div className="space-y-4">
            {result.answers.map((answer, index) => {
              const word = quiz.words.find(w => w.id === answer.wordId);
              return (
                <div
                  key={answer.wordId}
                  className={`p-4 rounded-lg border-l-4 ${
                    answer.isCorrect
                      ? 'border-green-500 bg-green-50'
                      : 'border-red-500 bg-red-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      {answer.isCorrect ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-600" />
                      )}
                      <div>
                        <p className="font-medium text-gray-900">
                          Word {index + 1}: {word?.word}
                        </p>
                        <p className="text-sm text-gray-600">{word?.definition}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">{answer.timeSpent}s</p>
                      {!answer.isCorrect && answer.userAnswer && (
                        <p className="text-sm text-red-600">Your answer: {answer.userAnswer}</p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};