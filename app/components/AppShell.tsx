'use client';

import { useState } from 'react';
import { 
  Home, 
  BookOpen, 
  Trophy, 
  Users, 
  Settings2, 
  Menu, 
  X,
  Coins
} from 'lucide-react';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar } from '@coinbase/onchainkit/identity';
import { useTheme } from './ThemeProvider';

interface AppShellProps {
  children: React.ReactNode;
  currentPage?: string;
}

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Courses', href: '/courses', icon: BookOpen },
  { name: 'Achievements', href: '/achievements', icon: Trophy },
  { name: 'Guilds', href: '/guilds', icon: Users },
];

const themes = [
  { value: 'default', label: 'EduChain' },
  { value: 'celo', label: 'Celo' },
  { value: 'solana', label: 'Solana' },
  { value: 'base', label: 'Base' },
  { value: 'coinbase', label: 'Coinbase' },
];

export function AppShell({ children, currentPage = 'Dashboard' }: AppShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showThemeSelector, setShowThemeSelector] = useState(false);
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen bg-bg">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
        <div className="fixed left-0 top-0 h-full w-64 glass-card">
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h1 className="text-xl font-bold text-gradient">EduChain</h1>
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-2 hover:bg-surface rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <nav className="p-4 space-y-2">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-surface transition-colors"
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:left-0 lg:top-0 lg:h-full lg:w-64 lg:block">
        <div className="glass-card h-full">
          <div className="p-6 border-b border-border">
            <h1 className="text-2xl font-bold text-gradient">EduChain</h1>
            <p className="text-sm text-muted mt-1">Web3 Education Platform</p>
          </div>
          <nav className="p-4 space-y-2">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-surface transition-colors"
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:ml-64">
        {/* Header */}
        <header className="glass-card border-b border-border">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 hover:bg-surface rounded-lg transition-colors"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div>
                <h2 className="text-xl font-semibold">{currentPage}</h2>
                <p className="text-sm text-muted">Welcome back to your learning journey</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Token Balance */}
              <div className="flex items-center gap-2 glass-card px-3 py-2 rounded-lg hover:bg-opacity-80 transition-colors">
                <Coins className="w-4 h-4 text-accent flex-shrink-0" />
                <span className="font-medium text-sm sm:text-base">3.45</span>
                <span className="text-xs text-muted hidden sm:inline">EDU</span>
              </div>

              {/* Theme Selector */}
              <div className="relative">
                <button
                  onClick={() => setShowThemeSelector(!showThemeSelector)}
                  className="p-2 hover:bg-surface rounded-lg transition-colors"
                  aria-label="Theme selector"
                  aria-expanded={showThemeSelector}
                >
                  <Settings2 className="w-5 h-5" />
                </button>
                {showThemeSelector && (
                  <>
                    {/* Backdrop for mobile */}
                    <div 
                      className="fixed inset-0 z-10 lg:hidden" 
                      onClick={() => setShowThemeSelector(false)}
                    />
                    <div className="absolute right-0 top-12 glass-card border border-border rounded-lg p-2 min-w-36 z-20 shadow-modal animate-fade-in">
                      {themes.map((t) => (
                        <button
                          key={t.value}
                          onClick={() => {
                            setTheme(t.value as any);
                            setShowThemeSelector(false);
                          }}
                          className={`block w-full text-left px-3 py-2 rounded hover:bg-surface transition-colors text-sm ${
                            theme === t.value ? 'text-accent bg-surface' : ''
                          }`}
                          role="menuitem"
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Wallet Connection */}
              <Wallet>
                <ConnectWallet>
                  <div className="flex items-center gap-2 glass-card px-3 py-2 rounded-lg">
                    <Avatar className="w-6 h-6" />
                    <Name />
                  </div>
                </ConnectWallet>
              </Wallet>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
