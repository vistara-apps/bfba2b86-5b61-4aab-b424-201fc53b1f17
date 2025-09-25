'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { AppShell } from './components/AppShell';
import { KanbanBoard } from './components/KanbanBoard';
import { PomodoroTimer } from './components/PomodoroTimer';
import { CredentialDisplay } from './components/CredentialDisplay';
import { TeacherDashboard } from './components/TeacherDashboard';
import { GuildsList } from './components/GuildsList';
import { LoadingSpinner, LoadingCard } from './components/LoadingSpinner';
import { useNotifications } from './components/NotificationToast';
import { Task, Achievement, TeacherStats, Guild } from '@/lib/types';
import { SAMPLE_COURSES } from '@/lib/constants';
import { generateId } from '@/lib/utils';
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
  const [currentView, setCurrentView] = useState<'student' | 'teacher'>('student');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showPomodoro, setShowPomodoro] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { addNotification } = useNotifications();

  // Simulate initial loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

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

  const handleTaskUpdate = useCallback((taskId: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(task => 
      task.taskId === taskId ? { ...task, ...updates } : task
    ));
    
    // Show notification for task updates
    if (updates.status === 'completed') {
      addNotification({
        type: 'success',
        title: 'Task Completed!',
        message: 'Great job! You earned 10 EDU tokens.',
        duration: 4000
      });
    }
  }, [addNotification]);

  const handleTaskClick = useCallback((task: Task) => {
    setSelectedTask(task);
    setShowPomodoro(true);
    
    addNotification({
      type: 'info',
      title: 'Focus Session Started',
      message: `Ready to focus on: ${task.title}`,
      duration: 3000
    });
  }, [addNotification]);

  const handlePomodoroComplete = useCallback((duration: number, mode: string) => {
    console.log(`Completed ${duration} minute ${mode} session`);
    
    addNotification({
      type: 'success',
      title: 'Focus Session Complete!',
      message: `You completed a ${duration} minute ${mode} session. Keep it up!`,
      duration: 5000
    });
    
    // Here you could award tokens or update progress
  }, [addNotification]);

  const stats = useMemo(() => [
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
  ], [achievements.length]);

  if (isLoading) {
    return (
      <AppShell currentPage="Dashboard">
        <div className="space-y-8">
          <LoadingCard />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {[...Array(4)].map((_, i) => (
              <LoadingCard key={i} className="p-3 sm:p-4" />
            ))}
          </div>
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 lg:gap-8">
            <div className="xl:col-span-2">
              <LoadingCard className="h-96" />
            </div>
            <div className="space-y-6">
              <LoadingCard />
              <LoadingCard />
            </div>
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell currentPage="Dashboard">
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="glass-card p-4 sm:p-6 animate-fade-in">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div className="min-w-0 flex-1">
              <h1 className="text-2xl sm:text-3xl font-bold mb-2">
                Welcome to <span className="text-gradient">EduChain</span>
              </h1>
              <p className="text-muted text-base sm:text-lg">
                Level up your Web3 learning with personalized paths and on-chain rewards
              </p>
            </div>
            
            <div className="flex gap-3 flex-shrink-0">
              <button
                onClick={() => setCurrentView('student')}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 text-sm sm:text-base ${
                  currentView === 'student' 
                    ? 'bg-accent text-bg shadow-lg' 
                    : 'bg-surface hover:bg-opacity-80 hover:scale-105'
                }`}
                aria-pressed={currentView === 'student'}
              >
                Student View
              </button>
              <button
                onClick={() => setCurrentView('teacher')}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 text-sm sm:text-base ${
                  currentView === 'teacher' 
                    ? 'bg-accent text-bg shadow-lg' 
                    : 'bg-surface hover:bg-opacity-80 hover:scale-105'
                }`}
                aria-pressed={currentView === 'teacher'}
              >
                Teacher View
              </button>
            </div>
          </div>
        </div>

        {currentView === 'student' ? (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {stats.map((stat) => (
                <div key={stat.title} className="glass-card p-3 sm:p-4 animate-fade-in">
                  <div className="flex items-center gap-2 sm:gap-3 mb-2">
                    <stat.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${stat.color} flex-shrink-0`} />
                    <span className="text-xs sm:text-sm text-muted line-clamp-1">{stat.title}</span>
                  </div>
                  <div className="text-xl sm:text-2xl font-bold">{stat.value}</div>
                </div>
              ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 lg:gap-8">
              {/* Learning Path & Tasks */}
              <div className="xl:col-span-2 space-y-6">
                <div className="glass-card p-4 sm:p-6 animate-fade-in">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div className="min-w-0 flex-1">
                      <h2 className="text-lg sm:text-xl font-semibold line-clamp-1">Current Learning Path</h2>
                      <p className="text-muted text-sm sm:text-base">DeFi Fundamentals - Module 2</p>
                    </div>
                    <div className="text-left sm:text-right flex-shrink-0">
                      <div className="text-2xl font-bold text-accent">67%</div>
                      <div className="text-sm text-muted">Progress</div>
                    </div>
                  </div>
                  
                  <div className="progress-bar mb-6">
                    <div className="progress-fill transition-all duration-500" style={{ width: '67%' }} />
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
              <div className="space-y-4 sm:space-y-6">
                {/* Pomodoro Timer */}
                <div className="glass-card p-4 sm:p-6 animate-fade-in">
                  <h3 className="text-lg font-semibold mb-4">Focus Timer</h3>
                  {showPomodoro && selectedTask ? (
                    <PomodoroTimer
                      taskTitle={selectedTask.title}
                      onSessionComplete={handlePomodoroComplete}
                    />
                  ) : (
                    <div className="text-center py-6 sm:py-8">
                      <Clock className="w-10 h-10 sm:w-12 sm:h-12 text-muted mx-auto mb-4" />
                      <p className="text-muted mb-4 text-sm sm:text-base">Select a task to start focusing</p>
                      <button
                        onClick={() => setShowPomodoro(true)}
                        className="btn-primary flex items-center gap-2 mx-auto text-sm sm:text-base"
                        aria-label="Start focus timer"
                      >
                        <Play className="w-4 h-4" />
                        Start Timer
                      </button>
                    </div>
                  )}
                </div>

                {/* Quick Actions */}
                <div className="glass-card p-4 sm:p-6 animate-fade-in">
                  <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-2 xl:grid-cols-1 gap-2 sm:gap-3">
                    <button 
                      className="btn-secondary flex items-center gap-2 justify-center xl:justify-start text-sm sm:text-base p-3 sm:px-6 sm:py-3"
                      aria-label="Browse available courses"
                    >
                      <BookOpen className="w-4 h-4 flex-shrink-0" />
                      <span className="hidden sm:inline xl:inline">Browse Courses</span>
                      <span className="sm:hidden xl:hidden">Courses</span>
                    </button>
                    <button 
                      className="btn-secondary flex items-center gap-2 justify-center xl:justify-start text-sm sm:text-base p-3 sm:px-6 sm:py-3"
                      aria-label="Join a learning guild"
                    >
                      <Users className="w-4 h-4 flex-shrink-0" />
                      <span className="hidden sm:inline xl:inline">Join a Guild</span>
                      <span className="sm:hidden xl:hidden">Guild</span>
                    </button>
                    <button 
                      className="btn-secondary flex items-center gap-2 justify-center xl:justify-start text-sm sm:text-base p-3 sm:px-6 sm:py-3"
                      aria-label="View your certificates"
                    >
                      <Award className="w-4 h-4 flex-shrink-0" />
                      <span className="hidden sm:inline xl:inline">View Certificates</span>
                      <span className="sm:hidden xl:hidden">Certs</span>
                    </button>
                    <button 
                      className="btn-secondary flex items-center gap-2 justify-center xl:justify-start text-sm sm:text-base p-3 sm:px-6 sm:py-3"
                      aria-label="Set learning goals"
                    >
                      <Target className="w-4 h-4 flex-shrink-0" />
                      <span className="hidden sm:inline xl:inline">Set Learning Goals</span>
                      <span className="sm:hidden xl:hidden">Goals</span>
                    </button>
                  </div>
                </div>

                {/* Active Guilds */}
                <div className="glass-card p-4 sm:p-6 animate-fade-in">
                  <h3 className="text-lg font-semibold mb-4">Your Guilds</h3>
                  <div className="space-y-3">
                    {guilds.slice(0, 2).map((guild) => (
                      <div 
                        key={guild.guildId} 
                        className="bg-surface p-3 rounded-lg hover:bg-opacity-80 transition-colors cursor-pointer"
                        role="button"
                        tabIndex={0}
                        aria-label={`Guild: ${guild.name} with ${guild.memberCount} members`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            // Handle guild navigation
                          }
                        }}
                      >
                        <div className="font-medium text-sm line-clamp-1">{guild.name}</div>
                        <div className="text-xs text-muted flex items-center gap-1 mt-1">
                          <Users className="w-3 h-3 flex-shrink-0" />
                          <span>{guild.memberCount} members</span>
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
