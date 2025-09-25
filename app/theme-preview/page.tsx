'use client';

import { useTheme } from '../components/ThemeProvider';
import { AppShell } from '../components/AppShell';
import { 
  BookOpen, 
  Trophy, 
  Users, 
  Clock,
  Star,
  Coins
} from 'lucide-react';

export default function ThemePreviewPage() {
  const { theme, setTheme } = useTheme();

  const themes = [
    { value: 'default', label: 'EduChain (Default)', description: 'Professional education theme with dark navy and gold accents' },
    { value: 'celo', label: 'Celo', description: 'Black background with yellow accents and sharp borders' },
    { value: 'solana', label: 'Solana', description: 'Dark purple background with purple/magenta accents' },
    { value: 'base', label: 'Base', description: 'Dark blue background with Base blue accents' },
    { value: 'coinbase', label: 'Coinbase', description: 'Dark navy background with Coinbase blue accents' },
  ];

  const sampleComponents = [
    {
      title: 'Primary Button',
      component: <button className="btn-primary">Get Started</button>
    },
    {
      title: 'Secondary Button',
      component: <button className="btn-secondary">Learn More</button>
    },
    {
      title: 'Outline Button',
      component: <button className="btn-outline">View Details</button>
    },
    {
      title: 'Glass Card',
      component: (
        <div className="glass-card p-4">
          <h3 className="font-semibold mb-2">Sample Card</h3>
          <p className="text-muted text-sm">This is a glass card component with backdrop blur effect.</p>
        </div>
      )
    },
    {
      title: 'Task Card',
      component: (
        <div className="task-card">
          <h4 className="font-medium mb-2">Complete DeFi Quiz</h4>
          <p className="text-muted text-sm mb-3">Test your knowledge of decentralized finance</p>
          <div className="flex items-center gap-2 text-xs text-muted">
            <Clock className="w-3 h-3" />
            <span>30 minutes</span>
          </div>
        </div>
      )
    },
    {
      title: 'Progress Bar',
      component: (
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span>Course Progress</span>
            <span>67%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '67%' }} />
          </div>
        </div>
      )
    },
  ];

  const stats = [
    { title: 'Courses', value: '12', icon: BookOpen, color: 'text-blue-400' },
    { title: 'Achievements', value: '8', icon: Trophy, color: 'text-accent' },
    { title: 'Guild Members', value: '45', icon: Users, color: 'text-purple-400' },
    { title: 'Tokens', value: '2.4K', icon: Coins, color: 'text-green-400' },
  ];

  return (
    <AppShell currentPage="Theme Preview">
      <div className="space-y-8">
        {/* Header */}
        <div className="glass-card p-6">
          <h1 className="text-3xl font-bold mb-2">Theme Preview</h1>
          <p className="text-muted text-lg">
            Preview different blockchain themes for EduChain
          </p>
        </div>

        {/* Theme Selector */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-semibold mb-4">Select Theme</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {themes.map((t) => (
              <button
                key={t.value}
                onClick={() => setTheme(t.value as any)}
                className={`p-4 rounded-lg border-2 transition-all text-left ${
                  theme === t.value
                    ? 'border-accent bg-accent bg-opacity-10'
                    : 'border-border hover:border-accent hover:border-opacity-50'
                }`}
              >
                <h3 className="font-semibold mb-1">{t.label}</h3>
                <p className="text-sm text-muted">{t.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Stats Preview */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-semibold mb-4">Stats Components</h2>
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
        </div>

        {/* Component Showcase */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-semibold mb-6">Component Showcase</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sampleComponents.map((item, index) => (
              <div key={index} className="space-y-3">
                <h3 className="font-medium text-sm text-muted">{item.title}</h3>
                {item.component}
              </div>
            ))}
          </div>
        </div>

        {/* Color Palette */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-semibold mb-4">Color Palette</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="space-y-2">
              <div className="w-full h-16 bg-bg rounded-lg border border-border"></div>
              <div className="text-sm font-medium">Background</div>
              <div className="text-xs text-muted">--color-bg</div>
            </div>
            <div className="space-y-2">
              <div className="w-full h-16 bg-surface rounded-lg border border-border"></div>
              <div className="text-sm font-medium">Surface</div>
              <div className="text-xs text-muted">--color-surface</div>
            </div>
            <div className="space-y-2">
              <div className="w-full h-16 bg-accent rounded-lg"></div>
              <div className="text-sm font-medium">Accent</div>
              <div className="text-xs text-muted">--color-accent</div>
            </div>
            <div className="space-y-2">
              <div className="w-full h-16 bg-fg rounded-lg"></div>
              <div className="text-sm font-medium">Foreground</div>
              <div className="text-xs text-muted">--color-fg</div>
            </div>
            <div className="space-y-2">
              <div className="w-full h-16 bg-border rounded-lg"></div>
              <div className="text-sm font-medium">Border</div>
              <div className="text-xs text-muted">--color-border</div>
            </div>
            <div className="space-y-2">
              <div className="w-full h-16 bg-muted rounded-lg"></div>
              <div className="text-sm font-medium">Muted</div>
              <div className="text-xs text-muted">--color-muted</div>
            </div>
          </div>
        </div>

        {/* Typography */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-semibold mb-4">Typography</h2>
          <div className="space-y-4">
            <div>
              <h1 className="text-5xl font-bold">Display Text</h1>
              <p className="text-sm text-muted">text-5xl font-bold</p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold">Heading Text</h2>
              <p className="text-sm text-muted">text-2xl font-semibold</p>
            </div>
            <div>
              <p className="text-base font-normal">Body text with normal weight and base size for comfortable reading.</p>
              <p className="text-sm text-muted">text-base font-normal</p>
            </div>
            <div>
              <p className="text-sm text-muted">Muted text for secondary information and descriptions.</p>
              <p className="text-sm text-muted">text-sm text-muted</p>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
