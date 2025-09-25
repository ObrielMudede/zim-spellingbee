import React, { useState } from 'react';
import { MessageSquare, Send, Star, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export const FeedbackForm: React.FC = () => {
  const { user } = useAuth();
  const [feedback, setFeedback] = useState({
    type: 'suggestion',
    rating: 5,
    subject: '',
    message: '',
    email: user?.email || ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const feedbackTypes = [
    { value: 'suggestion', label: 'Suggestion', color: 'text-blue-600' },
    { value: 'bug', label: 'Bug Report', color: 'text-red-600' },
    { value: 'feature', label: 'Feature Request', color: 'text-green-600' },
    { value: 'general', label: 'General Feedback', color: 'text-purple-600' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setSubmitted(true);
    setIsSubmitting(false);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFeedback({
        type: 'suggestion',
        rating: 5,
        subject: '',
        message: '',
        email: user?.email || ''
      });
    }, 3000);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h2>
          <p className="text-gray-600">
            Your feedback has been submitted successfully. We appreciate your input and will review it carefully.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center">
          <MessageSquare className="h-8 w-8 mr-3 text-blue-600" />
          Feedback & Suggestions
        </h1>
        <p className="text-gray-600">
          Help us improve the Zimbabwe Spelling Bee platform by sharing your thoughts and suggestions
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Feedback Type */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Feedback Type *
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {feedbackTypes.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => setFeedback(prev => ({ ...prev, type: type.value }))}
                  className={`p-3 rounded-lg border-2 text-sm font-medium transition-all ${
                    feedback.type === type.value
                      ? 'border-zimbabwe-green bg-green-50 text-green-700'
                      : 'border-gray-200 hover:border-gray-300 text-gray-600'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          {/* Rating */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Overall Rating *
            </label>
            <div className="flex items-center space-x-2">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  type="button"
                  onClick={() => setFeedback(prev => ({ ...prev, rating }))}
                  className="transition-colors"
                >
                  <Star
                    className={`h-8 w-8 ${
                      rating <= feedback.rating
                        ? 'text-zimbabwe-yellow fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
              <span className="ml-3 text-sm text-gray-600">
                {feedback.rating} out of 5 stars
              </span>
            </div>
          </div>

          {/* Subject */}
          <div>
            <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
              Subject *
            </label>
            <input
              id="subject"
              type="text"
              required
              value={feedback.subject}
              onChange={(e) => setFeedback(prev => ({ ...prev, subject: e.target.value }))}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-zimbabwe-green focus:ring-green-100 transition-all"
              placeholder="Brief summary of your feedback"
            />
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
              Message *
            </label>
            <textarea
              id="message"
              required
              rows={6}
              value={feedback.message}
              onChange={(e) => setFeedback(prev => ({ ...prev, message: e.target.value }))}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-zimbabwe-green focus:ring-green-100 transition-all resize-none"
              placeholder="Please provide detailed feedback, suggestions, or describe any issues you've encountered..."
            />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address *
            </label>
            <input
              id="email"
              type="email"
              required
              value={feedback.email}
              onChange={(e) => setFeedback(prev => ({ ...prev, email: e.target.value }))}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-zimbabwe-green focus:ring-green-100 transition-all"
              placeholder="your.email@example.com"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-zimbabwe-green to-green-700 hover:from-green-700 hover:to-green-800 disabled:from-gray-300 disabled:to-gray-400 text-white font-bold py-4 px-6 rounded-lg transition-all duration-200 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Submitting...
              </>
            ) : (
              <>
                <Send className="h-5 w-5 mr-2" />
                Submit Feedback
              </>
            )}
          </button>
        </form>

        {/* Contact Info */}
        <div className="mt-8 p-4 bg-gray-50 rounded-lg">
          <h3 className="font-semibold text-gray-900 mb-2">Other Ways to Reach Us</h3>
          <div className="text-sm text-gray-600 space-y-1">
            <p>Email: feedback@zimbabwespellingbee.com</p>
            <p>Phone: +263 4 123 4567</p>
            <p>Response Time: We typically respond within 24-48 hours</p>
          </div>
        </div>
      </div>
    </div>
  );
};