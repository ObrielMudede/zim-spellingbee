import React, { useState } from 'react';
import { User, Mail, Lock, Eye, EyeOff, UserPlus, LogIn, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface LoginFormProps {
  onBack: () => void;
  onToggleMode?: () => void;
  isRegistering?: boolean;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onBack }) => {
  const { login, register } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [currentStep, setCurrentStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student' as 'student' | 'parent' | 'teacher' | 'admin',  // ✅ Added teacher
    // Student fields
    age: '',
    school: '',
    grade: '',
    parentName: '',
    parentEmail: '',
    parentPhone: '',
    // Parent fields
    childName: '',
    childAge: '',
    childGrade: '',
    childSchool: '',
    relationship: '',
    // Teacher fields
    teacherSchool: '',
    subject: '',
    experience: '',
    gradeLevels: '',
    teacherRegNumber: '',
    // Admin fields
    adminCode: '',
    department: '',
    position: ''
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateField = (name: string, value: string): string => {
    switch (name) {
      case 'email':
        return !/\S+@\S+\.\S+/.test(value) ? 'Please enter a valid email address' : '';
      case 'password':
        return value.length < 6 ? 'Password must be at least 6 characters long' : '';
      case 'confirmPassword':
        return value !== formData.password ? 'Passwords do not match' : '';
      case 'name':
        return value.trim().length < 2 ? 'Name must be at least 2 characters long' : '';
      case 'age':
        const age = parseInt(value);
        return isNaN(age) || age < 5 || age > 18 ? 'Age must be between 5 and 18' : '';
      case 'school':
        return value.trim().length < 2 ? 'School name is required' : '';
      case 'grade':
        return value.trim().length === 0 ? 'Grade is required' : '';
      case 'parentName':
        return formData.role === 'student' && value.trim().length < 2 ? 'Parent name is required' : '';
      case 'parentEmail':
        return formData.role === 'student' && !/\S+@\S+\.\S+/.test(value) ? 'Valid parent email is required' : '';
      case 'parentPhone':
        return formData.role === 'student' && !/^\+?[\d\s-()]{10,}$/.test(value) ? 'Valid phone number is required' : '';
      // Parent validations
      case 'childName':
        return formData.role === 'parent' && value.trim().length < 2 ? 'Child name is required' : '';
      case 'childAge':
        const childAge = parseInt(value);
        return formData.role === 'parent' && (isNaN(childAge) || childAge < 5 || childAge > 18) ? 'Child age must be between 5 and 18' : '';
      case 'childGrade':
        return formData.role === 'parent' && value.trim().length === 0 ? 'Child grade is required' : '';
      case 'childSchool':
        return formData.role === 'parent' && value.trim().length < 2 ? 'Child school name is required' : '';
      case 'relationship':
        return formData.role === 'parent' && value.trim().length === 0 ? 'Relationship is required' : '';
      // Teacher validations
      case 'teacherSchool':
        return formData.role === 'teacher' && value.trim().length < 2 ? 'School name is required' : '';
      case 'subject':
        return formData.role === 'teacher' && value.trim().length === 0 ? 'Subject is required' : '';
      case 'experience':
        return formData.role === 'teacher' && value.trim().length === 0 ? 'Experience is required' : '';
      case 'gradeLevels':
        return formData.role === 'teacher' && value.trim().length === 0 ? 'Grade levels are required' : '';
      case 'teacherRegNumber':
        return formData.role === 'teacher' && value.trim().length < 3 ? 'Valid registration number is required' : '';
      // Admin validations
      case 'adminCode':
        return formData.role === 'admin' && value.trim().length < 6 ? 'Valid admin code is required' : '';
      case 'department':
        return formData.role === 'admin' && value.trim().length === 0 ? 'Department is required' : '';
      case 'position':
        return formData.role === 'admin' && value.trim().length < 2 ? 'Position is required' : '';
      default:
        return '';
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    
    // Real-time validation
    const error = validateField(name, value);
    if (error) {
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (step === 1) {
      // Basic information validation
      ['name', 'email', 'password', 'confirmPassword'].forEach(field => {
        const error = validateField(field, formData[field as keyof typeof formData] as string);
        if (error) newErrors[field] = error;
      });
    } else if (step === 2) {
      // Role-specific validation
      if (formData.role === 'student') {
        ['age', 'school', 'grade', 'parentName', 'parentEmail', 'parentPhone'].forEach(field => {
          const error = validateField(field, formData[field as keyof typeof formData] as string);
          if (error) newErrors[field] = error;
        });
      } else if (formData.role === 'parent') {
        ['childName', 'childAge', 'childGrade', 'childSchool', 'relationship'].forEach(field => {
          const error = validateField(field, formData[field as keyof typeof formData] as string);
          if (error) newErrors[field] = error;
        });
      } else if (formData.role === 'teacher') {
        ['teacherSchool', 'subject', 'experience', 'gradeLevels', 'teacherRegNumber'].forEach(field => {
          const error = validateField(field, formData[field as keyof typeof formData] as string);
          if (error) newErrors[field] = error;
        });
      } else if (formData.role === 'admin') {
        ['adminCode', 'department', 'position'].forEach(field => {
          const error = validateField(field, formData[field as keyof typeof formData] as string);
          if (error) newErrors[field] = error;
        });
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(2);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isLogin) {
      if (!formData.email || !formData.password) {
        setErrors({ 
          email: !formData.email ? 'Email is required' : '',
          password: !formData.password ? 'Password is required' : ''
        });
        return;
      }
      
      setIsLoading(true);
      try {
        await login(formData.email, formData.password);
      } catch (error) {
        setErrors({ general: 'Invalid email or password' });
      } finally {
        setIsLoading(false);
      }
    } else {
      if (!validateStep(1) || !validateStep(2)) return;
      
      setIsLoading(true);
      try {
        await register({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role,
          age: formData.role === 'student' ? parseInt(formData.age) : undefined,
          school: formData.role === 'student' ? formData.school : undefined,
          grade: formData.role === 'student' ? formData.grade : undefined,
          parentName: formData.role === 'student' ? formData.parentName : undefined,
          parentEmail: formData.role === 'student' ? formData.parentEmail : undefined,
          parentPhone: formData.role === 'student' ? formData.parentPhone : undefined
        });
      } catch (error) {
        setErrors({ general: 'Registration failed. Please try again.' });
      } finally {
        setIsLoading(false);
      }
    }
  };

  const renderProgressIndicator = () => (
    <div className="flex items-center justify-center mb-8">
      <div className="flex items-center space-x-4">
        <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300 ${
          currentStep >= 1 ? 'bg-green-600 border-green-600 text-white' : 'border-gray-300 text-gray-400'
        }`}>
          {currentStep > 1 ? <CheckCircle className="w-5 h-5" /> : '1'}
        </div>
        <div className={`h-1 w-16 transition-all duration-300 ${
          currentStep >= 2 ? 'bg-green-600' : 'bg-gray-300'
        }`} />
        <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300 ${
          currentStep >= 2 ? 'bg-green-600 border-green-600 text-white' : 'border-gray-300 text-gray-400'
        }`}>
          {currentStep >= 2 ? <CheckCircle className="w-5 h-5" /> : '2'}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-yellow-50 to-red-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 via-yellow-500 to-red-500 p-6 text-white">
          <button
            onClick={onBack}
            className="flex items-center text-white/80 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Home
          </button>
          <div className="text-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              {isLogin ? <LogIn className="w-8 h-8" /> : <UserPlus className="w-8 h-8" />}
            </div>
            <h2 className="text-2xl font-bold">
              {isLogin ? 'Welcome Back!' : 'Join the Competition'}
            </h2>
            <p className="text-white/80 mt-2">
              {isLogin ? 'Sign in to continue your spelling journey' : 'Create your account to get started'}
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="p-6">
          {!isLogin && renderProgressIndicator()}
          
          {errors.general && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center text-red-700">
              <AlertCircle className="w-5 h-5 mr-2" />
              {errors.general}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isLogin ? (
              // Login Form
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
                        errors.email ? 'border-red-300 bg-red-50' : 'border-gray-300'
                      }`}
                      placeholder="Enter your email"
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      className={`w-full pl-10 pr-12 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
                        errors.password ? 'border-red-300 bg-red-50' : 'border-gray-300'
                      }`}
                      placeholder="Enter your password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.password}
                    </p>
                  )}
                </div>
              </>
            ) : (
              // Registration Form
              <>
                {currentStep === 1 && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
                            errors.name ? 'border-red-300 bg-red-50' : 'border-gray-300'
                          }`}
                          placeholder="Enter your full name"
                        />
                      </div>
                      {errors.name && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
                            errors.email ? 'border-red-300 bg-red-50' : 'border-gray-300'
                          }`}
                          placeholder="Enter your email"
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Password
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          name="password"
                          value={formData.password}
                          onChange={handleInputChange}
                          className={`w-full pl-10 pr-12 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
                            errors.password ? 'border-red-300 bg-red-50' : 'border-gray-300'
                          }`}
                          placeholder="Create a password"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                      {errors.password && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          {errors.password}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Confirm Password
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                          type="password"
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleInputChange}
                          className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
                            errors.confirmPassword ? 'border-red-300 bg-red-50' : 'border-gray-300'
                          }`}
                          placeholder="Confirm your password"
                        />
                      </div>
                      {errors.confirmPassword && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          {errors.confirmPassword}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        I am a...
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, role: 'student' }))}
                          className={`p-3 rounded-lg border-2 flex items-center gap-2 transition-all ${
                            formData.role === 'student' 
                              ? 'border-green-500 bg-green-50 text-green-700' 
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <span className="text-lg">🎓</span>
                          <span className="font-medium">Student</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, role: 'parent' }))}
                          className={`p-3 rounded-lg border-2 flex items-center gap-2 transition-all ${
                            formData.role === 'parent' 
                              ? 'border-yellow-500 bg-yellow-50 text-yellow-700' 
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <span className="text-lg">👨‍👩‍👧‍👦</span>
                          <span className="font-medium">Parent</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, role: 'teacher' }))}
                          className={`p-3 rounded-lg border-2 flex items-center gap-2 transition-all ${
                            formData.role === 'teacher' 
                              ? 'border-blue-500 bg-blue-50 text-blue-700' 
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <span className="text-lg">🏫</span>
                          <span className="font-medium">Teacher</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, role: 'admin' }))}
                          className={`p-3 rounded-lg border-2 flex items-center gap-2 transition-all ${
                            formData.role === 'admin' 
                              ? 'border-red-500 bg-red-50 text-red-700' 
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <span className="text-lg">🛡️</span>
                          <span className="font-medium">Administrator</span>
                        </button>
                      </div>
                    </div>
                  </>
                )}

                {currentStep === 2 && formData.role === 'student' && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Age
                        </label>
                        <input
                          type="number"
                          name="age"
                          value={formData.age}
                          onChange={handleInputChange}
                          min="5"
                          max="18"
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
                            errors.age ? 'border-red-300 bg-red-50' : 'border-gray-300'
                          }`}
                          placeholder="Age"
                        />
                        {errors.age && (
                          <p className="mt-1 text-sm text-red-600 flex items-center">
                            <AlertCircle className="w-4 h-4 mr-1" />
                            {errors.age}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Grade
                        </label>
                        <input
                          type="text"
                          name="grade"
                          value={formData.grade}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
                            errors.grade ? 'border-red-300 bg-red-50' : 'border-gray-300'
                          }`}
                          placeholder="Grade"
                        />
                        {errors.grade && (
                          <p className="mt-1 text-sm text-red-600 flex items-center">
                            <AlertCircle className="w-4 h-4 mr-1" />
                            {errors.grade}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        School Name
                      </label>
                      <input
                        type="text"
                        name="school"
                        value={formData.school}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
                          errors.school ? 'border-red-300 bg-red-50' : 'border-gray-300'
                        }`}
                        placeholder="Enter your school name"
                      />
                      {errors.school && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          {errors.school}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Parent/Guardian Name
                      </label>
                      <input
                        type="text"
                        name="parentName"
                        value={formData.parentName}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
                          errors.parentName ? 'border-red-300 bg-red-50' : 'border-gray-300'
                        }`}
                        placeholder="Parent/Guardian full name"
                      />
                      {errors.parentName && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          {errors.parentName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Parent/Guardian Email
                      </label>
                      <input
                        type="email"
                        name="parentEmail"
                        value={formData.parentEmail}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
                          errors.parentEmail ? 'border-red-300 bg-red-50' : 'border-gray-300'
                        }`}
                        placeholder="Parent/Guardian email"
                      />
                      {errors.parentEmail && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          {errors.parentEmail}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Parent/Guardian Phone
                      </label>
                      <input
                        type="tel"
                        name="parentPhone"
                        value={formData.parentPhone}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
                          errors.parentPhone ? 'border-red-300 bg-red-50' : 'border-gray-300'
                        }`}
                        placeholder="Parent/Guardian phone number"
                      />
                      {errors.parentPhone && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          {errors.parentPhone}
                        </p>
                      )}
                    </div>
                  </>
                )}

                {currentStep === 2 && formData.role === 'parent' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Child's Full Name
                      </label>
                      <input
                        type="text"
                        name="childName"
                        value={formData.childName}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all ${
                          errors.childName ? 'border-red-300 bg-red-50' : 'border-gray-300'
                        }`}
                        placeholder="Enter your child's full name"
                      />
                      {errors.childName && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          {errors.childName}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Child's Age
                        </label>
                        <input
                          type="number"
                          name="childAge"
                          value={formData.childAge}
                          onChange={handleInputChange}
                          min="5"
                          max="18"
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all ${
                            errors.childAge ? 'border-red-300 bg-red-50' : 'border-gray-300'
                          }`}
                          placeholder="Age"
                        />
                        {errors.childAge && (
                          <p className="mt-1 text-sm text-red-600 flex items-center">
                            <AlertCircle className="w-4 h-4 mr-1" />
                            {errors.childAge}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Child's Grade
                        </label>
                        <select
                          name="childGrade"
                          value={formData.childGrade}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all ${
                            errors.childGrade ? 'border-red-300 bg-red-50' : 'border-gray-300'
                          }`}
                        >
                          <option value="">Select grade</option>
                          <option value="Grade 1">Grade 1</option>
                          <option value="Grade 2">Grade 2</option>
                          <option value="Grade 3">Grade 3</option>
                          <option value="Grade 4">Grade 4</option>
                          <option value="Grade 5">Grade 5</option>
                          <option value="Grade 6">Grade 6</option>
                          <option value="Grade 7">Grade 7</option>
                          <option value="Form 1">Form 1</option>
                          <option value="Form 2">Form 2</option>
                          <option value="Form 3">Form 3</option>
                          <option value="Form 4">Form 4</option>
                          <option value="Form 5">Form 5</option>
                          <option value="Form 6">Form 6</option>
                        </select>
                        {errors.childGrade && (
                          <p className="mt-1 text-sm text-red-600 flex items-center">
                            <AlertCircle className="w-4 h-4 mr-1" />
                            {errors.childGrade}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Child's School Name
                      </label>
                      <input
                        type="text"
                        name="childSchool"
                        value={formData.childSchool}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all ${
                          errors.childSchool ? 'border-red-300 bg-red-50' : 'border-gray-300'
                        }`}
                        placeholder="Enter child's school name"
                      />
                      {errors.childSchool && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          {errors.childSchool}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Relationship to Child
                      </label>
                      <select
                        name="relationship"
                        value={formData.relationship}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all ${
                          errors.relationship ? 'border-red-300 bg-red-50' : 'border-gray-300'
                        }`}
                      >
                        <option value="">Select relationship</option>
                        <option value="Mother">Mother</option>
                        <option value="Father">Father</option>
                        <option value="Guardian">Guardian</option>
                        <option value="Grandparent">Grandparent</option>
                        <option value="Other">Other</option>
                      </select>
                      {errors.relationship && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          {errors.relationship}
                        </p>
                      )}
                    </div>
                  </>
                )}

                {currentStep === 2 && formData.role === 'teacher' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        School Name
                      </label>
                      <input
                        type="text"
                        name="teacherSchool"
                        value={formData.teacherSchool}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                          errors.teacherSchool ? 'border-red-300 bg-red-50' : 'border-gray-300'
                        }`}
                        placeholder="Enter your school name"
                      />
                      {errors.teacherSchool && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          {errors.teacherSchool}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Subject/Department
                        </label>
                        <select
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                            errors.subject ? 'border-red-300 bg-red-50' : 'border-gray-300'
                          }`}
                        >
                          <option value="">Select subject</option>
                          <option value="English">English</option>
                          <option value="Mathematics">Mathematics</option>
                          <option value="Science">Science</option>
                          <option value="Social Studies">Social Studies</option>
                          <option value="Languages">Languages</option>
                          <option value="Arts">Arts</option>
                          <option value="Physical Education">Physical Education</option>
                          <option value="Other">Other</option>
                        </select>
                        {errors.subject && (
                          <p className="mt-1 text-sm text-red-600 flex items-center">
                            <AlertCircle className="w-4 h-4 mr-1" />
                            {errors.subject}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Years of Experience
                        </label>
                        <select
                          name="experience"
                          value={formData.experience}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                            errors.experience ? 'border-red-300 bg-red-50' : 'border-gray-300'
                          }`}
                        >
                          <option value="">Select experience</option>
                          <option value="0-2 years">0-2 years</option>
                          <option value="3-5 years">3-5 years</option>
                          <option value="6-10 years">6-10 years</option>
                          <option value="11-15 years">11-15 years</option>
                          <option value="16+ years">16+ years</option>
                        </select>
                        {errors.experience && (
                          <p className="mt-1 text-sm text-red-600 flex items-center">
                            <AlertCircle className="w-4 h-4 mr-1" />
                            {errors.experience}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Grade/Form Levels You Teach
                      </label>
                      <input
                        type="text"
                        name="gradeLevels"
                        value={formData.gradeLevels}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                          errors.gradeLevels ? 'border-red-300 bg-red-50' : 'border-gray-300'
                        }`}
                        placeholder="e.g., Grade 1-3, Form 1-2"
                      />
                      {errors.gradeLevels && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          {errors.gradeLevels}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Teacher Registration Number
                      </label>
                      <input
                        type="text"
                        name="teacherRegNumber"
                        value={formData.teacherRegNumber}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                          errors.teacherRegNumber ? 'border-red-300 bg-red-50' : 'border-gray-300'
                        }`}
                        placeholder="Enter your teacher registration number"
                      />
                      {errors.teacherRegNumber && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          {errors.teacherRegNumber}
                        </p>
                      )}
                    </div>
                  </>
                )}

                {currentStep === 2 && formData.role === 'admin' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Administrator Access Code
                      </label>
                      <input
                        type="password"
                        name="adminCode"
                        value={formData.adminCode}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all ${
                          errors.adminCode ? 'border-red-300 bg-red-50' : 'border-gray-300'
                        }`}
                        placeholder="Enter administrator access code"
                      />
                      {errors.adminCode && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          {errors.adminCode}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Department/Organization
                      </label>
                      <select
                        name="department"
                        value={formData.department}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all ${
                          errors.department ? 'border-red-300 bg-red-50' : 'border-gray-300'
                        }`}
                      >
                        <option value="">Select department</option>
                        <option value="Ministry of Education">Ministry of Education</option>
                        <option value="School Administration">School Administration</option>
                        <option value="System Administration">System Administration</option>
                        <option value="Content Management">Content Management</option>
                        <option value="Technical Support">Technical Support</option>
                      </select>
                      {errors.department && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          {errors.department}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Official Position/Title
                      </label>
                      <input
                        type="text"
                        name="position"
                        value={formData.position}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all ${
                          errors.position ? 'border-red-300 bg-red-50' : 'border-gray-300'
                        }`}
                        placeholder="e.g., Education Officer, Principal, System Admin"
                      />
                      {errors.position && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          {errors.position}
                        </p>
                      )}
                    </div>
                  </>
                )}
              </>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col space-y-4 pt-4">
              {!isLogin && currentStep === 1 ? (
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 px-4 rounded-lg font-semibold hover:from-green-700 hover:to-green-800 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all duration-200 transform hover:scale-105"
                >
                  Continue to Step 2
                </button>
              ) : (
                <>
                  {!isLogin && currentStep === 2 && (
                    <button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-semibold hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-all duration-200"
                    >
                      Back to Step 1
                    </button>
                  )}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 px-4 rounded-lg font-semibold hover:from-green-700 hover:to-green-800 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        {isLogin ? 'Signing In...' : 'Creating Account...'}
                      </div>
                    ) : (
                      isLogin ? 'Sign In' : 'Create Account'
                    )}
                  </button>
                </>
              )}
            </div>
          </form>

          {/* Toggle Login/Register */}
          <div className="mt-6 text-center">
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setCurrentStep(1);
                setErrors({});
                setFormData({
                  name: '',
                  email: '',
                  password: '',
                  confirmPassword: '',
                  role: 'student',
                  // Student fields
                  age: '',
                  school: '',
                  grade: '',
                  parentName: '',
                  parentEmail: '',
                  parentPhone: '',
                  // Parent fields
                  childName: '',
                  childAge: '',
                  childGrade: '',
                  childSchool: '',
                  relationship: '',
                  // Teacher fields
                  teacherSchool: '',
                  subject: '',
                  experience: '',
                  gradeLevels: '',
                  teacherRegNumber: '',
                  // Admin fields
                  adminCode: '',
                  department: '',
                  position: ''
                });
              }}
              className="text-green-600 hover:text-green-700 font-medium transition-colors"
            >
              {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};