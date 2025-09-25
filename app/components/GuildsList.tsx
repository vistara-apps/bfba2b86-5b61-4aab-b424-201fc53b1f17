'use client';

import { useState } from 'react';
import { Guild } from '@/lib/types';
import { Users, Plus, Search, Crown, Globe, Lock } from 'lucide-react';

interface GuildsListProps {
  guilds: Guild[];
  userGuilds: string[];
  onJoinGuild?: (guildId: string) => void;
  onCreateGuild?: () => void;
  onViewGuild?: (guild: Guild) => void;
}

export function GuildsList({ 
  guilds, 
  userGuilds, 
  onJoinGuild, 
  onCreateGuild, 
  onViewGuild 
}: GuildsListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', 'DeFi', 'NFTs', 'Smart Contracts', 'Trading', 'DAOs'];

  const filteredGuilds = guilds.filter(guild => {
    const matchesSearch = guild.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         guild.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || guild.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const isUserMember = (guildId: string) => userGuilds.includes(guildId);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div>
          <h2 className="text-2xl font-bold">Learning Guilds</h2>
          <p className="text-muted">Join communities and learn together</p>
        </div>
        
        <button
          onClick={onCreateGuild}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Create Guild
        </button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted" />
          <input
            type="text"
            placeholder="Search guilds..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-surface border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
        
        <div className="flex gap-2 overflow-x-auto">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? 'bg-accent text-bg'
                  : 'bg-surface hover:bg-opacity-80'
              }`}
            >
              {category === 'all' ? 'All' : category}
            </button>
          ))}
        </div>
      </div>

      {/* Guilds Grid */}
      {filteredGuilds.length === 0 ? (
        <div className="text-center py-12">
          <Users className="w-12 h-12 text-muted mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No Guilds Found</h3>
          <p className="text-muted">Try adjusting your search or create a new guild!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGuilds.map((guild) => (
            <div
              key={guild.guildId}
              className="guild-card"
              onClick={() => onViewGuild?.(guild)}
            >
              {/* Guild Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-lg">{guild.name}</h3>
                    {guild.isPublic ? (
                      <Globe className="w-4 h-4 text-green-400" />
                    ) : (
                      <Lock className="w-4 h-4 text-yellow-400" />
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted">
                    <span className="bg-accent bg-opacity-20 text-accent px-2 py-1 rounded text-xs">
                      {guild.category}
                    </span>
                    <Crown className="w-3 h-3" />
                    <span>Creator</span>
                  </div>
                </div>
              </div>

              {/* Guild Description */}
              <p className="text-sm text-muted mb-4 line-clamp-3">
                {guild.description}
              </p>

              {/* Guild Stats */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1 text-sm text-muted">
                  <Users className="w-4 h-4" />
                  <span>{guild.memberCount} members</span>
                </div>
                <div className="text-xs text-muted">
                  Created {new Date(guild.createdAt).toLocaleDateString()}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-3 border-t border-border">
                {isUserMember(guild.guildId) ? (
                  <button className="w-full btn-secondary text-sm py-2">
                    View Guild
                  </button>
                ) : (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onJoinGuild?.(guild.guildId);
                    }}
                    className="w-full btn-primary text-sm py-2"
                  >
                    Join Guild
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
