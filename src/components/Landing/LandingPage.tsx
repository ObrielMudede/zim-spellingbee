import React, { useState } from 'react';
import { Trophy, Users, BookOpen, Star, ArrowRight, Play, Award, Target, CheckCircle, Globe, Calendar, Bell, MessageSquare, Crown, Medal, Gamepad2 } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  const [showAdvertisingModal, setShowAdvertisingModal] = useState(false);

  const stats = [
    { number: '15,000+', label: 'Practice Words', icon: BookOpen, color: 'text-zimbabwe-green' },
    { number: '2,500+', label: 'Registered Students', icon: Users, color: 'text-zimbabwe-yellow' },
    { number: '150+', label: 'Partner Schools', icon: Target, color: 'text-zimbabwe-red' },
    { number: '50+', label: 'Competitions Held', icon: Trophy, color: 'text-blue-600' }
  ];

  const testimonials = [
    {
      name: 'Chipo Mukamuri',
      role: 'Grade 9 Student, Harare High School',
      quote: 'The interactive quizzes and timed practice sessions helped me win the provincial championship! The app makes learning spelling fun and competitive.',
      avatar: 'https://images.pexels.com/photos/1486222/pexels-photo-1486222.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      name: 'Mr. Tendai Moyo',
      role: 'English Teacher, Mutare Primary School',
      quote: 'My students have improved dramatically since using this app. The progress tracking and resource library are excellent teaching tools.',
      avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    },
    {
      name: 'Mrs. Grace Ndoro',
      role: 'Parent',
      quote: 'As a parent, I love the notification system and being able to track my child\'s progress. The feedback mechanism helps us stay connected with the organizers.',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop'
    }
  ];

  const handleWatchDemo = () => {
    // Create a modal or redirect to demo video
    const demoModal = document.createElement('div');
    demoModal.className = 'fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50';
    demoModal.innerHTML = `
      <div class="bg-white rounded-2xl p-6 max-w-4xl w-full mx-4 relative">
        <button onclick="this.parentElement.parentElement.remove()" class="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl font-bold">&times;</button>
        <h3 class="text-2xl font-bold text-gray-900 mb-4 text-center">Zimbabwe Spelling Bee Demo</h3>
        <div class="aspect-video bg-gray-100 rounded-lg flex items-center justify-center mb-4">
          <iframe 
            width="100%" 
            height="100%" 
            src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
            title="Zimbabwe Spelling Bee Demo" 
            frameborder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowfullscreen
            class="rounded-lg">
          </iframe>
        </div>
        <div class="text-center">
          <p class="text-gray-600 mb-4">Watch how students across Zimbabwe are improving their spelling skills with our interactive platform!</p>
          <button onclick="this.parentElement.parentElement.parentElement.remove()" class="bg-zimbabwe-green hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold">Close Demo</button>
        </div>
      </div>
    `;
    document.body.appendChild(demoModal);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-yellow-50 to-red-50 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-zimbabwe-green/10 rounded-full blur-xl animate-pulse-slow"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-zimbabwe-yellow/20 rounded-full blur-lg animate-bounce-slow"></div>
        <div className="absolute bottom-40 left-20 w-20 h-20 bg-zimbabwe-red/15 rounded-full blur-md animate-pulse"></div>
        <div className="absolute bottom-20 right-40 w-28 h-28 bg-blue-400/10 rounded-full blur-xl animate-bounce"></div>
      </div>

      {/* Hero Section */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-zimbabwe-green/5 via-zimbabwe-yellow/5 to-zimbabwe-red/5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="text-center">
            {/* Logo and Title */}
            <div className="flex justify-center mb-8">
              <div className="relative group">
                <div className="absolute -inset-8 bg-gradient-to-r from-zimbabwe-green via-zimbabwe-yellow to-zimbabwe-red rounded-full opacity-20 blur-3xl group-hover:opacity-30 transition-opacity duration-500"></div>
                <img 
                  src="/Zim bee.png" 
                  alt="Zimbabwe Spelling Bee Logo" 
                  className="relative h-48 w-auto drop-shadow-2xl transform group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-zimbabwe-green via-zimbabwe-yellow to-zimbabwe-red bg-clip-text text-transparent">
                Zimbabwe Spelling Bee
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl lg:text-3xl text-gray-700 mb-8 max-w-5xl mx-auto leading-relaxed font-medium">
              Master spelling skills through interactive quizzes, compete with students nationwide, and track your progress
              <span className="block mt-4 text-zimbabwe-green font-bold text-2xl md:text-3xl">
                Practice • Compete • Excel • Win
              </span>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <button
                onClick={onGetStarted}
                className="group bg-gradient-to-r from-zimbabwe-green to-green-700 hover:from-green-700 hover:to-green-800 text-white px-12 py-6 rounded-full text-xl font-bold transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl flex items-center min-w-[280px] justify-center"
              >
                <Trophy className="mr-3 h-7 w-7 group-hover:rotate-12 transition-transform" />
                Start Your Journey
                <ArrowRight className="ml-3 h-7 w-7 group-hover:translate-x-2 transition-transform" />
              </button>
              
              <button 
                onClick={handleWatchDemo}
                className="group bg-white/90 backdrop-blur-sm hover:bg-white text-gray-800 px-12 py-6 rounded-full text-xl font-bold transition-all duration-300 border-2 border-gray-200 hover:border-zimbabwe-yellow shadow-xl hover:shadow-2xl flex items-center min-w-[220px] justify-center"
              >
                <Play className="mr-3 h-7 w-7 text-zimbabwe-red group-hover:scale-110 transition-transform" />
                Watch Demo
              </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="group bg-white/90 backdrop-blur-sm rounded-3xl p-8 text-center border-2 border-white/50 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 hover:bg-white">
                    <Icon className={`h-12 w-12 mx-auto mb-4 ${stat.color} group-hover:scale-110 transition-transform`} />
                    <div className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                    <div className="text-sm font-medium text-gray-600">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* What You Can Do Section */}
      <div className="py-24 bg-white/70 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-8">
              What You Can Do
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Everything you need to excel in spelling competitions
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border-2 border-green-200 hover:border-opacity-50 hover:-translate-y-3 transform">
              <div className="inline-flex p-6 rounded-2xl bg-green-50 mb-6 group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="h-12 w-12 text-zimbabwe-green" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Interactive Quizzes</h3>
              <p className="text-gray-600 leading-relaxed">Practice with timed spelling quizzes categorized by difficulty levels to simulate real competition conditions.</p>
            </div>

            <div className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border-2 border-yellow-200 hover:border-opacity-50 hover:-translate-y-3 transform">
              <div className="inline-flex p-6 rounded-2xl bg-yellow-50 mb-6 group-hover:scale-110 transition-transform duration-300">
                <Trophy className="h-12 w-12 text-zimbabwe-yellow" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Real-time Leaderboards</h3>
              <p className="text-gray-600 leading-relaxed">See how you rank against other students nationwide with live leaderboards and monthly competitions.</p>
            </div>

            <div className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border-2 border-red-200 hover:border-opacity-50 hover:-translate-y-3 transform">
              <div className="inline-flex p-6 rounded-2xl bg-red-50 mb-6 group-hover:scale-110 transition-transform duration-300">
                <Users className="h-12 w-12 text-zimbabwe-red" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">User Profiles & Progress</h3>
              <p className="text-gray-600 leading-relaxed">Track your achievements, monitor progress, and build your spelling portfolio with detailed analytics.</p>
            </div>

            <div className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border-2 border-blue-200 hover:border-opacity-50 hover:-translate-y-3 transform">
              <div className="inline-flex p-6 rounded-2xl bg-blue-50 mb-6 group-hover:scale-110 transition-transform duration-300">
                <Target className="h-12 w-12 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Resource Library</h3>
              <p className="text-gray-600 leading-relaxed">Access comprehensive spelling resources, tips, learning materials, and interactive games.</p>
            </div>

            <div className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border-2 border-purple-200 hover:border-opacity-50 hover:-translate-y-3 transform">
              <div className="inline-flex p-6 rounded-2xl bg-purple-50 mb-6 group-hover:scale-110 transition-transform duration-300">
                <Bell className="h-12 w-12 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Push Notifications</h3>
              <p className="text-gray-600 leading-relaxed">Stay updated with alerts for competitions, practice sessions, achievements, and important announcements.</p>
            </div>

            <div className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border-2 border-indigo-200 hover:border-opacity-50 hover:-translate-y-3 transform">
              <div className="inline-flex p-6 rounded-2xl bg-indigo-50 mb-6 group-hover:scale-110 transition-transform duration-300">
                <MessageSquare className="h-12 w-12 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Feedback System</h3>
              <p className="text-gray-600 leading-relaxed">Share your suggestions and feedback to help improve the platform for all users.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Success Stories Section */}
      <div className="py-24 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from students, teachers, and parents who have experienced success with our platform
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="flex items-center mb-6">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover mr-4 border-4 border-zimbabwe-yellow/30"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic leading-relaxed mb-4">"{testimonial.quote}"</p>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-zimbabwe-yellow fill-current" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Advertisement Section */}
      <div className="py-16 bg-gradient-to-r from-gray-100 to-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Partner With Us</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Reach thousands of students, parents, and educators through our advertisement platform
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
            <Target className="h-16 w-16 text-zimbabwe-green mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Advertisement Opportunities</h3>
            <p className="text-gray-600 mb-6">
              Promote your educational services, books, and learning materials to our engaged community
            </p>
            <button
              onClick={() => setShowAdvertisingModal(true)}
              className="bg-zimbabwe-green hover:bg-green-700 text-white px-8 py-3 rounded-full font-semibold transition-colors"
            >
              Learn More About Advertising
            </button>
          </div>
        </div>
      </div>

      {/* Final CTA Section */}
      <div className="py-24 bg-gradient-to-r from-zimbabwe-green via-zimbabwe-yellow to-zimbabwe-red relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-5xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-12 border border-white/20">
            <Trophy className="h-20 w-20 text-white mx-auto mb-6 animate-bounce" />
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">
              Ready to Begin Your Spelling Journey?
            </h2>
            <p className="text-xl text-white/90 mb-10 max-w-4xl mx-auto leading-relaxed">
              Join thousands of students across Zimbabwe who are mastering spelling skills through our comprehensive platform. 
              Experience interactive quizzes, real-time leaderboards, and a supportive learning community!
            </p>
            <button
              onClick={onGetStarted}
              className="bg-white text-gray-900 px-16 py-6 rounded-full text-2xl font-bold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl inline-flex items-center"
            >
              <CheckCircle className="mr-4 h-8 w-8 text-zimbabwe-green" />
              Register Now - It's Free!
            </button>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center justify-center md:justify-start">
                <Globe className="h-6 w-6 mr-2 text-zimbabwe-yellow" />
                National Platform
              </h3>
              <p className="text-gray-300">Connecting students from all provinces of Zimbabwe in educational excellence.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center justify-center md:justify-start">
                <Bell className="h-6 w-6 mr-2 text-zimbabwe-green" />
                Stay Updated
              </h3>
              <p className="text-gray-300">Receive notifications about competitions, practice sessions, and important updates.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center justify-center md:justify-start">
                <MessageSquare className="h-6 w-6 mr-2 text-zimbabwe-red" />
                Community Feedback
              </h3>
              <p className="text-gray-300">Your suggestions help us improve the platform for everyone.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4 flex items-center justify-center md:justify-start">
                <Award className="h-6 w-6 mr-2 text-blue-400" />
                Recognition & Rewards
              </h3>
              <p className="text-gray-300">Certificates, trophies, and scholarships await our top performers.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Advertising Modal */}
      {showAdvertisingModal && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative">
            <button
              onClick={() => setShowAdvertisingModal(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl font-bold z-10"
            >
              &times;
            </button>
            
            <div className="p-8">
              <div className="text-center mb-8">
                <Target className="h-16 w-16 text-zimbabwe-green mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Advertise with Zimbabwe Spelling Bee</h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Reach thousands of engaged students, parents, and educators across Zimbabwe through our educational platform
                </p>
              </div>

              {/* Platform Statistics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                <div className="text-center bg-green-50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-zimbabwe-green">50K+</div>
                  <div className="text-sm text-gray-600">Monthly Views</div>
                </div>
                <div className="text-center bg-yellow-50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-zimbabwe-yellow">2,500+</div>
                  <div className="text-sm text-gray-600">Active Users</div>
                </div>
                <div className="text-center bg-red-50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-zimbabwe-red">15%</div>
                  <div className="text-sm text-gray-600">Click Rate</div>
                </div>
                <div className="text-center bg-blue-50 rounded-lg p-4">
                  <div className="text-2xl font-bold text-blue-600">25%</div>
                  <div className="text-sm text-gray-600">Monthly Growth</div>
                </div>
              </div>

              {/* Target Audience */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Our Audience</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <Users className="h-12 w-12 text-zimbabwe-green mx-auto mb-2" />
                    <h4 className="font-semibold text-gray-900">Students</h4>
                    <p className="text-sm text-gray-600">Ages 8-18 from schools nationwide</p>
                  </div>
                  <div className="text-center">
                    <Users className="h-12 w-12 text-zimbabwe-yellow mx-auto mb-2" />
                    <h4 className="font-semibold text-gray-900">Parents</h4>
                    <p className="text-sm text-gray-600">Engaged parents supporting education</p>
                  </div>
                  <div className="text-center">
                    <BookOpen className="h-12 w-12 text-zimbabwe-red mx-auto mb-2" />
                    <h4 className="font-semibold text-gray-900">Educators</h4>
                    <p className="text-sm text-gray-600">Teachers and school administrators</p>
                  </div>
                </div>
              </div>

              {/* Pricing Plans */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">Advertising Packages</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="border-2 border-gray-200 rounded-lg p-6 text-center">
                    <h4 className="text-lg font-bold text-gray-900 mb-2">Basic</h4>
                    <div className="text-3xl font-bold text-zimbabwe-green mb-4">$50<span className="text-sm text-gray-600">/month</span></div>
                    <ul className="text-sm text-gray-600 space-y-2 mb-6">
                      <li>• Homepage banner ads</li>
                      <li>• 5,000 monthly impressions</li>
                      <li>• Basic analytics</li>
                      <li>• Email support</li>
                    </ul>
                  </div>
                  <div className="border-2 border-zimbabwe-yellow rounded-lg p-6 text-center bg-yellow-50">
                    <h4 className="text-lg font-bold text-gray-900 mb-2">Premium</h4>
                    <div className="text-3xl font-bold text-zimbabwe-yellow mb-4">$150<span className="text-sm text-gray-600">/month</span></div>
                    <ul className="text-sm text-gray-600 space-y-2 mb-6">
                      <li>• Homepage & quiz page ads</li>
                      <li>• 15,000 monthly impressions</li>
                      <li>• Advanced analytics</li>
                      <li>• Featured placement</li>
                      <li>• Priority support</li>
                    </ul>
                  </div>
                  <div className="border-2 border-zimbabwe-red rounded-lg p-6 text-center">
                    <h4 className="text-lg font-bold text-gray-900 mb-2">Enterprise</h4>
                    <div className="text-3xl font-bold text-zimbabwe-red mb-4">$300<span className="text-sm text-gray-600">/month</span></div>
                    <ul className="text-sm text-gray-600 space-y-2 mb-6">
                      <li>• Site-wide advertising</li>
                      <li>• 50,000 monthly impressions</li>
                      <li>• Premium analytics dashboard</li>
                      <li>• Custom ad formats</li>
                      <li>• Dedicated account manager</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="bg-gray-50 rounded-lg p-6 text-center">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Ready to Get Started?</h3>
                <p className="text-gray-600 mb-4">Contact our advertising team to discuss your marketing goals</p>
                <div className="space-y-2 text-sm text-gray-600 mb-6">
                  <p>📧 advertising@zimbabwespellingbee.com</p>
                  <p>📞 +263 4 123 4567</p>
                  <p>⏰ Response time: Within 24 hours</p>
                </div>
                <button
                  onClick={() => setShowAdvertisingModal(false)}
                  className="bg-zimbabwe-green hover:bg-green-700 text-white px-8 py-3 rounded-full font-semibold transition-colors"
                >
                  Contact Us Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};