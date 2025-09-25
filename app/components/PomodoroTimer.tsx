'use client';

import { useState, useEffect, useCallback } from 'react';
import { Play, Pause, RotateCcw, Coffee, Clock } from 'lucide-react';
import { POMODORO_DURATIONS } from '@/lib/constants';
import { formatTime } from '@/lib/utils';
import { LoadingButton } from './LoadingSpinner';

type TimerMode = 'work' | 'shortBreak' | 'longBreak';

interface PomodoroTimerProps {
  onSessionComplete?: (duration: number, mode: TimerMode) => void;
  taskTitle?: string;
  disabled?: boolean;
}

export function PomodoroTimer({ onSessionComplete, taskTitle, disabled = false }: PomodoroTimerProps) {
  const [mode, setMode] = useState<TimerMode>('work');
  const [timeLeft, setTimeLeft] = useState(POMODORO_DURATIONS.WORK);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const getDuration = (timerMode: TimerMode) => {
    switch (timerMode) {
      case 'work':
        return POMODORO_DURATIONS.WORK;
      case 'shortBreak':
        return POMODORO_DURATIONS.SHORT_BREAK;
      case 'longBreak':
        return POMODORO_DURATIONS.LONG_BREAK;
    }
  };

  const resetTimer = useCallback(() => {
    setTimeLeft(getDuration(mode));
    setIsRunning(false);
  }, [mode]);

  const switchMode = async (newMode: TimerMode) => {
    setIsTransitioning(true);
    setIsRunning(false);
    
    // Small delay for smooth transition
    await new Promise(resolve => setTimeout(resolve, 200));
    
    setMode(newMode);
    setTimeLeft(getDuration(newMode));
    setIsTransitioning(false);
  };

  const handleComplete = useCallback(() => {
    const duration = getDuration(mode);
    onSessionComplete?.(duration / 60, mode); // Convert to minutes
    
    if (mode === 'work') {
      setSessionsCompleted(prev => prev + 1);
      // Auto-switch to break after work session
      const nextMode = (sessionsCompleted + 1) % 4 === 0 ? 'longBreak' : 'shortBreak';
      switchMode(nextMode);
    } else {
      // Auto-switch back to work after break
      switchMode('work');
    }
  }, [mode, sessionsCompleted, onSessionComplete]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleComplete();
            return getDuration(mode);
          }
          return prev - 1;
        });
      }, 1000);
    }
    
    return () => clearInterval(interval);
  }, [isRunning, timeLeft, handleComplete, mode]);

  const progress = ((getDuration(mode) - timeLeft) / getDuration(mode)) * 100;

  const getModeConfig = (timerMode: TimerMode) => {
    switch (timerMode) {
      case 'work':
        return { label: 'Focus', icon: Clock, color: 'text-accent' };
      case 'shortBreak':
        return { label: 'Short Break', icon: Coffee, color: 'text-green-400' };
      case 'longBreak':
        return { label: 'Long Break', icon: Coffee, color: 'text-blue-400' };
    }
  };

  const currentConfig = getModeConfig(mode);

  return (
    <div className="pomodoro-timer max-w-md mx-auto">
      <div className="flex items-center justify-center gap-2 mb-4">
        <currentConfig.icon className={`w-5 h-5 ${currentConfig.color}`} />
        <h3 className="text-lg font-semibold">{currentConfig.label}</h3>
      </div>

      {taskTitle && (
        <p className="text-sm text-muted text-center mb-4">Working on: {taskTitle}</p>
      )}

      {/* Timer Display */}
      <div className="relative mb-6">
        <div className="text-6xl font-mono font-bold text-center mb-2">
          {formatTime(timeLeft)}
        </div>
        <div className="w-full bg-surface rounded-full h-2">
          <div 
            className="bg-accent h-2 rounded-full transition-all duration-1000"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 mb-6">
        <LoadingButton
          onClick={() => setIsRunning(!isRunning)}
          className="btn-primary flex items-center gap-2"
          isLoading={isTransitioning}
          disabled={disabled}
          aria-label={isRunning ? 'Pause timer' : 'Start timer'}
        >
          {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {isRunning ? 'Pause' : 'Start'}
        </LoadingButton>
        
        <LoadingButton
          onClick={resetTimer}
          className="btn-secondary flex items-center gap-2"
          isLoading={false}
          disabled={disabled}
          aria-label="Reset timer"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </LoadingButton>
      </div>

      {/* Mode Switcher */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => switchMode('work')}
          className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
            mode === 'work' ? 'bg-accent text-bg' : 'bg-surface hover:bg-opacity-80'
          }`}
        >
          Focus
        </button>
        <button
          onClick={() => switchMode('shortBreak')}
          className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
            mode === 'shortBreak' ? 'bg-accent text-bg' : 'bg-surface hover:bg-opacity-80'
          }`}
        >
          Short Break
        </button>
        <button
          onClick={() => switchMode('longBreak')}
          className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
            mode === 'longBreak' ? 'bg-accent text-bg' : 'bg-surface hover:bg-opacity-80'
          }`}
        >
          Long Break
        </button>
      </div>

      {/* Session Counter */}
      <div className="text-center text-sm text-muted">
        Sessions completed: {sessionsCompleted}
      </div>
    </div>
  );
}
