'use client';

import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { PaymentFlow } from '../components/PaymentFlow';
import { Course, PaymentResponse } from '@/lib/types';
import { SAMPLE_COURSES, COURSE_CATEGORIES } from '@/lib/constants';
import { getDifficultyColor, formatDuration } from '@/lib/utils';
import { 
  BookOpen, 
  Clock, 
  Users, 
  Star, 
  Search, 
  Filter,
  Play,
  CheckCircle,
  CreditCard,
  DollarSign
} from 'lucide-react';

export default function CoursesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [courses] = useState<Course[]>(SAMPLE_COURSES);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [enrolledCourses, setEnrolledCourses] = useState<Set<string>>(new Set());

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'all' || course.difficulty === selectedDifficulty;
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const handlePaymentSuccess = (response: PaymentResponse) => {
    console.log('Payment successful:', response);
    if (selectedCourse) {
      setEnrolledCourses(prev => new Set([...prev, selectedCourse.courseId]));
      setSelectedCourse(null);
    }
  };

  const handlePaymentError = (error: string) => {
    console.error('Payment failed:', error);
    // You could show a toast notification here
  };

  const handleEnrollClick = (course: Course) => {
    if (enrolledCourses.has(course.courseId)) {
      // Already enrolled, start learning
      console.log('Starting course:', course.title);
    } else if (course.price && course.price > 0) {
      // Show payment flow
      setSelectedCourse(course);
    } else {
      // Free course, enroll directly
      setEnrolledCourses(prev => new Set([...prev, course.courseId]));
    }
  };

  return (
    <AppShell currentPage="Courses">
      <div className="space-y-6">
        {/* Header */}
        <div className="glass-card p-6">
          <h1 className="text-3xl font-bold mb-2">Explore Courses</h1>
          <p className="text-muted text-lg">
            Discover Web3 courses tailored to your learning journey
          </p>
        </div>

        {/* Search and Filters */}
        <div className="glass-card p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted" />
              <input
                type="text"
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-surface border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 bg-surface border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="all">All Categories</option>
              {COURSE_CATEGORIES.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>

            {/* Difficulty Filter */}
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="px-4 py-2 bg-surface border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <option value="all">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <div key={course.courseId} className="glass-card p-6 hover:shadow-modal transition-all duration-200">
              {/* Course Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-2">{course.title}</h3>
                  <p className="text-sm text-muted line-clamp-2 mb-3">
                    {course.description}
                  </p>
                </div>
              </div>

              {/* Course Meta */}
              <div className="flex items-center gap-4 mb-4 text-sm text-muted">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{formatDuration(course.estimatedHours * 60)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <BookOpen className="w-4 h-4" />
                  <span>{course.totalTasks} tasks</span>
                </div>
              </div>

              {/* Tags */}
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-accent bg-opacity-20 text-accent px-2 py-1 rounded text-xs">
                  {course.category}
                </span>
                <span className={`px-2 py-1 rounded text-xs ${getDifficultyColor(course.difficulty)} bg-opacity-20`}>
                  {course.difficulty}
                </span>
              </div>

              {/* Price */}
              <div className="mb-4">
                {course.price && course.price > 0 ? (
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-accent" />
                    <span className="text-lg font-semibold text-accent">{course.price} USDC</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-semibold text-green-400">Free</span>
                  </div>
                )}
              </div>

              {/* Progress Bar (if enrolled) */}
              {enrolledCourses.has(course.courseId) && (
                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-muted">Progress</span>
                    <span className="font-medium">0%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: '0%' }} />
                  </div>
                </div>
              )}

              {/* Action Button */}
              <button 
                onClick={() => handleEnrollClick(course)}
                className="w-full btn-primary flex items-center justify-center gap-2"
              >
                {enrolledCourses.has(course.courseId) ? (
                  <>
                    <Play className="w-4 h-4" />
                    Start Learning
                  </>
                ) : course.price && course.price > 0 ? (
                  <>
                    <CreditCard className="w-4 h-4" />
                    Purchase Course
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Enroll Free
                  </>
                )}
              </button>
            </div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="w-12 h-12 text-muted mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No Courses Found</h3>
            <p className="text-muted">Try adjusting your search criteria</p>
          </div>
        )}

        {/* Payment Modal */}
        {selectedCourse && (
          <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-bg border border-border rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold">Purchase Course</h2>
                  <button
                    onClick={() => setSelectedCourse(null)}
                    className="text-muted hover:text-foreground"
                  >
                    ✕
                  </button>
                </div>
                
                <PaymentFlow
                  courseId={selectedCourse.courseId}
                  onPaymentSuccess={handlePaymentSuccess}
                  onPaymentError={handlePaymentError}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
