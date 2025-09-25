'use client';

import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { GuildsList } from '../components/GuildsList';
import { Guild } from '@/lib/types';

export default function GuildsPage() {
  const [guilds] = useState<Guild[]>([
    {
      guildId: '1',
      name: 'DeFi Pioneers',
      description: 'A community for learning and discussing DeFi protocols, yield farming, and liquidity provision strategies. Join us to explore the cutting-edge world of decentralized finance.',
      members: ['user1', 'user2'],
      creatorId: 'user1',
      category: 'DeFi',
      isPublic: true,
      memberCount: 45,
      createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      guildId: '2',
      name: 'Smart Contract Builders',
      description: 'Join fellow developers in building, testing, and deploying smart contracts on Base. Share code, get feedback, and collaborate on projects.',
      members: ['user1'],
      creatorId: 'user2',
      category: 'Smart Contracts',
      isPublic: true,
      memberCount: 32,
      createdAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      guildId: '3',
      name: 'NFT Creators Collective',
      description: 'A creative space for artists and developers interested in NFT creation, marketplace strategies, and digital art monetization.',
      members: [],
      creatorId: 'user3',
      category: 'NFTs',
      isPublic: true,
      memberCount: 28,
      createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      guildId: '4',
      name: 'Trading Academy',
      description: 'Learn trading strategies, technical analysis, and risk management in the crypto markets. From beginners to advanced traders.',
      members: [],
      creatorId: 'user4',
      category: 'Trading',
      isPublic: true,
      memberCount: 67,
      createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      guildId: '5',
      name: 'DAO Governance Hub',
      description: 'Explore decentralized governance, proposal creation, and community management. Perfect for future DAO contributors and leaders.',
      members: ['user1'],
      creatorId: 'user5',
      category: 'DAOs',
      isPublic: true,
      memberCount: 23,
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      guildId: '6',
      name: 'Security Researchers',
      description: 'Private guild for advanced security researchers focusing on smart contract auditing and vulnerability discovery.',
      members: [],
      creatorId: 'user6',
      category: 'Security',
      isPublic: false,
      memberCount: 12,
      createdAt: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ]);

  const [userGuilds] = useState<string[]>(['1', '2', '5']);

  const handleJoinGuild = (guildId: string) => {
    console.log('Joining guild:', guildId);
    // Here you would implement the guild joining logic
  };

  const handleCreateGuild = () => {
    console.log('Creating new guild');
    // Here you would open a modal or navigate to guild creation
  };

  const handleViewGuild = (guild: Guild) => {
    console.log('Viewing guild:', guild);
    // Here you would navigate to the guild detail page
  };

  return (
    <AppShell currentPage="Guilds">
      <GuildsList
        guilds={guilds}
        userGuilds={userGuilds}
        onJoinGuild={handleJoinGuild}
        onCreateGuild={handleCreateGuild}
        onViewGuild={handleViewGuild}
      />
    </AppShell>
  );
}
