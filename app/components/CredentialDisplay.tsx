'use client';

import { Achievement } from '@/lib/types';
import { CREDENTIAL_TYPES } from '@/lib/constants';
import { ExternalLink, Download, Share2 } from 'lucide-react';

interface CredentialDisplayProps {
  achievements: Achievement[];
  onViewCredential?: (achievement: Achievement) => void;
  onShareCredential?: (achievement: Achievement) => void;
}

export function CredentialDisplay({ 
  achievements, 
  onViewCredential, 
  onShareCredential 
}: CredentialDisplayProps) {
  const handleViewOnChain = (achievement: Achievement) => {
    if (achievement.nftContractAddress && achievement.tokenId) {
      // Open Base block explorer
      const url = `https://basescan.org/token/${achievement.nftContractAddress}?a=${achievement.tokenId}`;
      window.open(url, '_blank');
    }
  };

  if (achievements.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🏆</div>
        <h3 className="text-xl font-semibold mb-2">No Credentials Yet</h3>
        <p className="text-muted">Complete courses and modules to earn your first NFT credential!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {achievements.map((achievement) => {
        const credentialType = CREDENTIAL_TYPES[achievement.credentialType];
        
        return (
          <div key={achievement.achievementId} className="credential-card">
            {/* NFT Image */}
            <div className="aspect-square bg-gradient-to-br from-accent/20 to-primary/20 rounded-lg mb-4 flex items-center justify-center">
              {achievement.metadata.imageUrl ? (
                <img 
                  src={achievement.metadata.imageUrl} 
                  alt={achievement.title}
                  className="w-full h-full object-cover rounded-lg"
                />
              ) : (
                <div className="text-6xl">{credentialType.icon}</div>
              )}
            </div>

            {/* Credential Info */}
            <div className="space-y-3">
              <div>
                <h3 className="font-semibold text-lg">{achievement.title}</h3>
                <p className="text-sm text-muted">{credentialType.title}</p>
              </div>

              <p className="text-sm text-muted line-clamp-2">
                {achievement.description}
              </p>

              {/* Attributes */}
              {achievement.metadata.attributes.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-sm font-medium">Attributes</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {achievement.metadata.attributes.slice(0, 4).map((attr, index) => (
                      <div key={index} className="bg-surface p-2 rounded text-xs">
                        <div className="text-muted">{attr.trait_type}</div>
                        <div className="font-medium">{attr.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Timestamp */}
              <div className="text-xs text-muted">
                Earned: {new Date(achievement.timestamp).toLocaleDateString()}
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => onViewCredential?.(achievement)}
                  className="flex-1 btn-secondary text-xs py-2"
                >
                  <ExternalLink className="w-3 h-3 mr-1" />
                  View
                </button>
                
                {achievement.nftContractAddress && (
                  <button
                    onClick={() => handleViewOnChain(achievement)}
                    className="flex-1 btn-outline text-xs py-2"
                  >
                    On-Chain
                  </button>
                )}
                
                <button
                  onClick={() => onShareCredential?.(achievement)}
                  className="px-3 py-2 bg-surface hover:bg-opacity-80 rounded-lg transition-colors"
                >
                  <Share2 className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
