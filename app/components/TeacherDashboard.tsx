'use client';

import { useState } from 'react';
import { TeacherStats } from '@/lib/types';
import { 
  Users, 
  BookOpen, 
  TrendingUp, 
  Star, 
  Coins,
  Plus,
  BarChart3,
  Award
} from 'lucide-react';
import { formatTokenAmount } from '@/lib/utils';

interface TeacherDashboardProps {
  stats: TeacherStats;
  onCreateCourse?: () => void;
  onViewAnalytics?: () => void;
  onDistributeTokens?: () => void;
}

export function TeacherDashboard({ 
  stats, 
  onCreateCourse, 
  onViewAnalytics, 
  onDistributeTokens 
}: TeacherDashboardProps) {
  const [selectedTab, setSelectedTab] = useState<'overview' | 'students' | 'courses'>('overview');

  const statCards = [
    {
      title: 'Total Students',
      value: stats.totalStudents.toString(),
      icon: Users,
      color: 'text-blue-400',
      change: '+12%',
    },
    {
      title: 'Active Courses',
      value: stats.activeCourses.toString(),
      icon: BookOpen,
      color: 'text-green-400',
      change: '+2',
    },
    {
      title: 'Completion Rate',
      value: `${stats.completionRate}%`,
      icon: TrendingUp,
      color: 'text-accent',
      change: '+5%',
    },
    {
      title: 'Average Rating',
      value: stats.averageRating.toFixed(1),
      icon: Star,
      color: 'text-yellow-400',
      change: '+0.2',
    },
    {
      title: 'Tokens Distributed',
      value: formatTokenAmount(stats.tokensDistributed),
      icon: Coins,
      color: 'text-purple-400',
      change: '+150',
    },
  ];

  const recentStudents = [
    { name: 'Alice Johnson', progress: 85, course: 'DeFi Fundamentals' },
    { name: 'Bob Smith', progress: 92, course: 'Smart Contracts' },
    { name: 'Carol Davis', progress: 67, course: 'NFT Creation' },
    { name: 'David Wilson', progress: 78, course: 'DeFi Fundamentals' },
  ];

  const topCourses = [
    { name: 'DeFi Fundamentals', students: 45, rating: 4.8, completion: 89 },
    { name: 'Smart Contract Development', students: 32, rating: 4.9, completion: 76 },
    { name: 'NFT Creation & Trading', students: 28, rating: 4.7, completion: 94 },
  ];

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div>
          <h2 className="text-2xl font-bold">Teacher Dashboard</h2>
          <p className="text-muted">Manage your courses and track student progress</p>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={onCreateCourse}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Create Course
          </button>
          
          <button
            onClick={onViewAnalytics}
            className="btn-secondary flex items-center gap-2"
          >
            <BarChart3 className="w-4 h-4" />
            Analytics
          </button>
          
          <button
            onClick={onDistributeTokens}
            className="btn-outline flex items-center gap-2"
          >
            <Award className="w-4 h-4" />
            Reward Students
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {statCards.map((stat) => (
          <div key={stat.title} className="glass-card p-4">
            <div className="flex items-center justify-between mb-2">
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
              <span className="text-xs text-green-400">{stat.change}</span>
            </div>
            <div className="text-2xl font-bold mb-1">{stat.value}</div>
            <div className="text-sm text-muted">{stat.title}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-surface p-1 rounded-lg w-fit">
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'students', label: 'Students' },
          { id: 'courses', label: 'Courses' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedTab(tab.id as any)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              selectedTab === tab.id
                ? 'bg-accent text-bg'
                : 'hover:bg-bg hover:bg-opacity-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {selectedTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Student Activity */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold mb-4">Recent Student Activity</h3>
            <div className="space-y-4">
              {recentStudents.map((student, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">{student.name}</div>
                    <div className="text-sm text-muted">{student.course}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">{student.progress}%</div>
                    <div className="w-16 bg-surface rounded-full h-1 mt-1">
                      <div 
                        className="bg-accent h-1 rounded-full"
                        style={{ width: `${student.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Performing Courses */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold mb-4">Top Performing Courses</h3>
            <div className="space-y-4">
              {topCourses.map((course, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="font-medium">{course.name}</div>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-yellow-400" />
                      <span className="text-sm">{course.rating}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted">
                    <span>{course.students} students</span>
                    <span>{course.completion}% completion</span>
                  </div>
                  <div className="w-full bg-surface rounded-full h-1">
                    <div 
                      className="bg-green-400 h-1 rounded-full"
                      style={{ width: `${course.completion}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'students' && (
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold mb-4">Student Management</h3>
          <div className="space-y-4">
            {recentStudents.map((student, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-surface rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-bg font-semibold">
                    {student.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-medium">{student.name}</div>
                    <div className="text-sm text-muted">Enrolled in {student.course}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-sm font-medium">{student.progress}% Complete</div>
                    <div className="w-20 bg-bg rounded-full h-1 mt-1">
                      <div 
                        className="bg-accent h-1 rounded-full"
                        style={{ width: `${student.progress}%` }}
                      />
                    </div>
                  </div>
                  <button className="btn-secondary text-sm py-1 px-3">
                    View Profile
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedTab === 'courses' && (
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold mb-4">Course Management</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {topCourses.map((course, index) => (
              <div key={index} className="bg-surface p-4 rounded-lg">
                <h4 className="font-medium mb-2">{course.name}</h4>
                <div className="space-y-2 text-sm text-muted">
                  <div className="flex justify-between">
                    <span>Students:</span>
                    <span>{course.students}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Rating:</span>
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-yellow-400" />
                      {course.rating}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Completion:</span>
                    <span>{course.completion}%</span>
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <button className="flex-1 btn-secondary text-xs py-2">Edit</button>
                  <button className="flex-1 btn-outline text-xs py-2">Analytics</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
