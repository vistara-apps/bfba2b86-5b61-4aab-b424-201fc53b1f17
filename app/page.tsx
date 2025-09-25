'use client';

import { useState, useEffect } from 'react';
import { AppShell } from './components/AppShell';
import { KanbanBoard } from './components/KanbanBoard';
import { PomodoroTimer } from './components/PomodoroTimer';
import { CredentialDisplay } from './components/CredentialDisplay';
import { TeacherDashboard } from './components/TeacherDashboard';
import { GuildsList } from './components/GuildsList';
import { WalletConnect } from './components/WalletConnect';
import { UserOnboarding } from './components/UserOnboarding';
import { Task, Achievement, TeacherStats, Guild } from '@/lib/types';
import { SAMPLE_COURSES } from '@/lib/constants';
import { generateId } from '@/lib/utils';
import { useWallet } from '@/lib/hooks/useWallet';
import { useAuth } from '@/lib/hooks/useAuth';
import {
  BookOpen,
  Clock,
  Trophy,
  Users,
  TrendingUp,
  Play,
  Award,
  Target
} from 'lucide-react';

export default function HomePage() {
  const { isConnected, isOnBaseNetwork } = useWallet();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();

  const [currentView, setCurrentView] = useState<'student' | 'teacher'>('student');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showPomodoro, setShowPomodoro] = useState(false);

  // Sample data
  const [tasks, setTasks] = useState<Task[]>([
    {
      taskId: '1',
      moduleId: 'mod1',
      title: 'Learn how task board priorities work',
      description: 'Understand the different priority levels and how they affect task organization',
      status: 'todo',
      priority: 'high',
      estimatedMinutes: 30,
    },
    {
      taskId: '2',
      moduleId: 'mod1',
      title: 'Complete DeFi fundamentals quiz',
      description: 'Test your knowledge of decentralized finance concepts',
      status: 'in-progress',
      priority: 'medium',
      estimatedMinutes: 45,
    },
    {
      taskId: '3',
      moduleId: 'mod2',
      title: 'Deploy your first smart contract',
      description: 'Use Remix IDE to deploy a simple contract on Base testnet',
      status: 'completed',
      priority: 'high',
      estimatedMinutes: 60,
    },
  ]);

  const [achievements] = useState<Achievement[]>([
    {
      achievementId: '1',
      userId: 'user1',
      courseId: '1',
      credentialType: 'course_completion',
      title: 'DeFi Master',
      description: 'Successfully completed the DeFi Fundamentals course',
      timestamp: new Date().toISOString(),
      metadata: {
        imageUrl: '',
        attributes: [
          { trait_type: 'Course', value: 'DeFi Fundamentals' },
          { trait_type: 'Score', value: '95%' },
          { trait_type: 'Duration', value: '8 hours' },
          { trait_type: 'Difficulty', value: 'Beginner' },
        ],
      },
    },
  ]);

  const [teacherStats] = useState<TeacherStats>({
    totalStudents: 127,
    activeCourses: 3,
    completionRate: 89,
    averageRating: 4.8,
    tokensDistributed: 2450,
  });

  const [guilds] = useState<Guild[]>([
    {
      guildId: '1',
      name: 'DeFi Pioneers',
      description: 'A community for learning and discussing DeFi protocols, yield farming, and liquidity provision strategies.',
      members: ['user1', 'user2'],
      creatorId: 'user1',
      category: 'DeFi',
      isPublic: true,
      memberCount: 45,
      createdAt: new Date().toISOString(),
    },
    {
      guildId: '2',
      name: 'Smart Contract Builders',
      description: 'Join fellow developers in building, testing, and deploying smart contracts on Base.',
      members: ['user1'],
      creatorId: 'user2',
      category: 'Smart Contracts',
      isPublic: true,
      memberCount: 32,
      createdAt: new Date().toISOString(),
    },
  ]);

  const handleTaskUpdate = (taskId: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(task => 
      task.taskId === taskId ? { ...task, ...updates } : task
    ));
  };

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
    setShowPomodoro(true);
  };

  const handlePomodoroComplete = (duration: number, mode: string) => {
    console.log(`Completed ${duration} minute ${mode} session`);
    // Here you could award tokens or update progress
  };

  const stats = [
    {
      title: 'Courses Enrolled',
      value: '3',
      icon: BookOpen,
      color: 'text-blue-400',
    },
    {
      title: 'Hours Studied',
      value: '24.5',
      icon: Clock,
      color: 'text-green-400',
    },
    {
      title: 'Achievements',
      value: achievements.length.toString(),
      icon: Trophy,
      color: 'text-accent',
    },
    {
      title: 'Guild Memberships',
      value: '2',
      icon: Users,
      color: 'text-purple-400',
    },
  ];

  // Show wallet connection if not connected
  if (!isConnected) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center p-4">
        <WalletConnect />
      </div>
    );
  }

  // Show onboarding if connected but not authenticated
  if (isConnected && !isAuthenticated && !authLoading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center p-4">
        <UserOnboarding />
      </div>
    );
  }

  // Show loading state during authentication
  if (authLoading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-muted">Setting up your profile...</p>
        </div>
      </div>
    );
  }

  // Show network warning if not on Base
  if (!isOnBaseNetwork) {
    return (
      <AppShell currentPage="Dashboard">
        <div className="max-w-2xl mx-auto">
          <div className="glass-card p-8 text-center">
            <div className="text-6xl mb-4">🌐</div>
            <h1 className="text-2xl font-bold mb-4">Wrong Network</h1>
            <p className="text-muted mb-6">
              Please switch to the Base network to use EduChain. The app requires Base network for optimal Web3 functionality.
            </p>
            <WalletConnect />
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell currentPage="Dashboard">
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="glass-card p-6">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">
                Welcome to <span className="text-gradient">EduChain</span>
              </h1>
              <p className="text-muted text-lg">
                Level up your Web3 learning with personalized paths and on-chain rewards
              </p>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setCurrentView('student')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  currentView === 'student' ? 'bg-accent text-bg' : 'bg-surface hover:bg-opacity-80'
                }`}
              >
                Student View
              </button>
              <button
                onClick={() => setCurrentView('teacher')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  currentView === 'teacher' ? 'bg-accent text-bg' : 'bg-surface hover:bg-opacity-80'
                }`}
              >
                Teacher View
              </button>
            </div>
          </div>
        </div>

        {currentView === 'student' ? (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat) => (
                <div key={stat.title} className="glass-card p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    <span className="text-sm text-muted">{stat.title}</span>
                  </div>
                  <div className="text-2xl font-bold">{stat.value}</div>
                </div>
              ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              {/* Learning Path & Tasks */}
              <div className="xl:col-span-2 space-y-6">
                <div className="glass-card p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-xl font-semibold">Current Learning Path</h2>
                      <p className="text-muted">DeFi Fundamentals - Module 2</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-accent">67%</div>
                      <div className="text-sm text-muted">Progress</div>
                    </div>
                  </div>
                  
                  <div className="progress-bar mb-6">
                    <div className="progress-fill" style={{ width: '67%' }} />
                  </div>

                  <KanbanBoard
                    tasks={tasks}
                    onTaskUpdate={handleTaskUpdate}
                    onTaskClick={handleTaskClick}
                  />
                </div>

                {/* Recent Achievements */}
                <div className="glass-card p-6">
                  <h2 className="text-xl font-semibold mb-4">Recent Achievements</h2>
                  <CredentialDisplay
                    achievements={achievements.slice(0, 2)}
                    onViewCredential={(achievement) => console.log('View:', achievement)}
                    onShareCredential={(achievement) => console.log('Share:', achievement)}
                  />
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Pomodoro Timer */}
                <div className="glass-card p-6">
                  <h3 className="text-lg font-semibold mb-4">Focus Timer</h3>
                  {showPomodoro && selectedTask ? (
                    <PomodoroTimer
                      taskTitle={selectedTask.title}
                      onSessionComplete={handlePomodoroComplete}
                    />
                  ) : (
                    <div className="text-center py-8">
                      <Clock className="w-12 h-12 text-muted mx-auto mb-4" />
                      <p className="text-muted mb-4">Select a task to start focusing</p>
                      <button
                        onClick={() => setShowPomodoro(true)}
                        className="btn-primary flex items-center gap-2 mx-auto"
                      >
                        <Play className="w-4 h-4" />
                        Start Timer
                      </button>
                    </div>
                  )}
                </div>

                {/* Quick Actions */}
                <div className="glass-card p-6">
                  <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
                  <div className="space-y-3">
                    <button className="w-full btn-secondary flex items-center gap-2 justify-start">
                      <BookOpen className="w-4 h-4" />
                      Browse Courses
                    </button>
                    <button className="w-full btn-secondary flex items-center gap-2 justify-start">
                      <Users className="w-4 h-4" />
                      Join a Guild
                    </button>
                    <button className="w-full btn-secondary flex items-center gap-2 justify-start">
                      <Award className="w-4 h-4" />
                      View Certificates
                    </button>
                    <button className="w-full btn-secondary flex items-center gap-2 justify-start">
                      <Target className="w-4 h-4" />
                      Set Learning Goals
                    </button>
                  </div>
                </div>

                {/* Active Guilds */}
                <div className="glass-card p-6">
                  <h3 className="text-lg font-semibold mb-4">Your Guilds</h3>
                  <div className="space-y-3">
                    {guilds.slice(0, 2).map((guild) => (
                      <div key={guild.guildId} className="bg-surface p-3 rounded-lg">
                        <div className="font-medium text-sm">{guild.name}</div>
                        <div className="text-xs text-muted flex items-center gap-1 mt-1">
                          <Users className="w-3 h-3" />
                          {guild.memberCount} members
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <TeacherDashboard
            stats={teacherStats}
            onCreateCourse={() => console.log('Create course')}
            onViewAnalytics={() => console.log('View analytics')}
            onDistributeTokens={() => console.log('Distribute tokens')}
          />
        )}
      </div>
    </AppShell>
  );
}
