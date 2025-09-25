'use client';

import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { CredentialDisplay } from '../components/CredentialDisplay';
import { Achievement } from '@/lib/types';
import { CREDENTIAL_TYPES } from '@/lib/constants';
import { Trophy, Award, Star, Target } from 'lucide-react';

export default function AchievementsPage() {
  const [achievements] = useState<Achievement[]>([
    {
      achievementId: '1',
      userId: 'user1',
      courseId: '1',
      credentialType: 'course_completion',
      title: 'DeFi Master',
      description: 'Successfully completed the DeFi Fundamentals course with excellence',
      timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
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
    {
      achievementId: '2',
      userId: 'user1',
      credentialType: 'skill_badge',
      title: 'Smart Contract Deployer',
      description: 'Successfully deployed your first smart contract on Base',
      timestamp: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
      metadata: {
        imageUrl: '',
        attributes: [
          { trait_type: 'Network', value: 'Base' },
          { trait_type: 'Contract Type', value: 'ERC20' },
          { trait_type: 'Gas Used', value: '1,234,567' },
        ],
      },
    },
    {
      achievementId: '3',
      userId: 'user1',
      credentialType: 'community_contribution',
      title: 'Guild Leader',
      description: 'Created and successfully managed a learning guild',
      timestamp: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(),
      metadata: {
        imageUrl: '',
        attributes: [
          { trait_type: 'Guild', value: 'DeFi Pioneers' },
          { trait_type: 'Members', value: '45' },
          { trait_type: 'Activity Score', value: '98%' },
        ],
      },
    },
  ]);

  const stats = [
    {
      title: 'Total Achievements',
      value: achievements.length.toString(),
      icon: Trophy,
      color: 'text-accent',
    },
    {
      title: 'Courses Completed',
      value: achievements.filter(a => a.credentialType === 'course_completion').length.toString(),
      icon: Award,
      color: 'text-green-400',
    },
    {
      title: 'Skill Badges',
      value: achievements.filter(a => a.credentialType === 'skill_badge').length.toString(),
      icon: Star,
      color: 'text-blue-400',
    },
    {
      title: 'Community Contributions',
      value: achievements.filter(a => a.credentialType === 'community_contribution').length.toString(),
      icon: Target,
      color: 'text-purple-400',
    },
  ];

  const handleViewCredential = (achievement: Achievement) => {
    console.log('Viewing credential:', achievement);
    // Here you could open a modal with detailed credential information
  };

  const handleShareCredential = (achievement: Achievement) => {
    console.log('Sharing credential:', achievement);
    // Here you could implement social sharing functionality
  };

  return (
    <AppShell currentPage="Achievements">
      <div className="space-y-6">
        {/* Header */}
        <div className="glass-card p-6">
          <h1 className="text-3xl font-bold mb-2">Your Achievements</h1>
          <p className="text-muted text-lg">
            Showcase your Web3 learning journey with verifiable on-chain credentials
          </p>
        </div>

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

        {/* Achievement Types Overview */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-semibold mb-4">Credential Types</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(CREDENTIAL_TYPES).map(([key, type]) => (
              <div key={key} className="bg-surface p-4 rounded-lg text-center">
                <div className="text-3xl mb-2">{type.icon}</div>
                <h3 className="font-medium mb-1">{type.title}</h3>
                <p className="text-xs text-muted">{type.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements Display */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-semibold mb-6">Your Credentials</h2>
          <CredentialDisplay
            achievements={achievements}
            onViewCredential={handleViewCredential}
            onShareCredential={handleShareCredential}
          />
        </div>
      </div>
    </AppShell>
  );
}
