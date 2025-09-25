'use client';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  text?: string;
}

export function LoadingSpinner({ size = 'md', className = '', text }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  };

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <div 
        className={`${sizeClasses[size]} border-2 border-accent border-t-transparent rounded-full animate-spin`}
        role="status"
        aria-label={text || "Loading"}
      />
      {text && (
        <p className="mt-2 text-sm text-muted animate-pulse">
          {text}
        </p>
      )}
    </div>
  );
}

export function LoadingCard({ className = '' }: { className?: string }) {
  return (
    <div className={`glass-card p-6 ${className}`}>
      <div className="animate-pulse">
        <div className="h-4 bg-surface rounded w-3/4 mb-4"></div>
        <div className="h-3 bg-surface rounded w-1/2 mb-6"></div>
        <div className="space-y-3">
          <div className="h-3 bg-surface rounded"></div>
          <div className="h-3 bg-surface rounded w-5/6"></div>
          <div className="h-3 bg-surface rounded w-4/6"></div>
        </div>
      </div>
    </div>
  );
}

export function LoadingButton({ 
  isLoading, 
  children, 
  className = '',
  ...props 
}: {
  isLoading: boolean;
  children: React.ReactNode;
  className?: string;
  [key: string]: any;
}) {
  return (
    <button 
      {...props}
      disabled={isLoading || props.disabled}
      className={`${className} relative ${isLoading ? 'opacity-75 cursor-not-allowed' : ''}`}
    >
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <LoadingSpinner size="sm" />
        </div>
      )}
      <span className={isLoading ? 'opacity-0' : 'opacity-100'}>
        {children}
      </span>
    </button>
  );
}