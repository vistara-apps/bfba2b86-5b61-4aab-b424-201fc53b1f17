'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/hooks/useAuth';
import { useWallet } from '@/lib/hooks/useWallet';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, Loader2, Upload, CheckCircle } from 'lucide-react';

export function UserOnboarding() {
  const { createUser, isLoading, error } = useAuth();
  const { address } = useWallet();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    username: '',
    profilePicture: '',
    bio: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // In a real app, you'd upload to IPFS or a storage service
      // For now, we'll just create a data URL
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setFormData(prev => ({ ...prev, profilePicture: result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (!address) return;

    try {
      setIsSubmitting(true);

      await createUser({
        walletAddress: address,
        username: formData.username,
        profilePicture: formData.profilePicture,
        learningPaths: [],
        guilds: [],
        achievements: [],
        tokens: 100, // Starting bonus tokens
      });

      // Success - user will be automatically set in auth hook
    } catch (error) {
      console.error('Failed to create user:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.username.trim().length >= 3;
      case 2:
        return true; // Profile picture is optional
      case 3:
        return true; // Bio is optional
      default:
        return false;
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="username">Choose a Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={formData.username}
                onChange={(e) => handleInputChange('username', e.target.value)}
                className="mt-1"
              />
              <p className="text-xs text-muted mt-1">
                This will be your public display name on EduChain
              </p>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <div className="text-center">
              <Label>Profile Picture (Optional)</Label>
              <div className="mt-4 flex flex-col items-center space-y-4">
                <Avatar className="w-24 h-24">
                  <AvatarImage src={formData.profilePicture} />
                  <AvatarFallback>
                    <User className="w-8 h-8" />
                  </AvatarFallback>
                </Avatar>

                <div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="profile-picture"
                  />
                  <Label
                    htmlFor="profile-picture"
                    className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    <Upload className="w-4 h-4" />
                    Upload Photo
                  </Label>
                </div>

                <p className="text-xs text-muted">
                  JPG, PNG or GIF. Max size 5MB.
                </p>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="bio">Bio (Optional)</Label>
              <Textarea
                id="bio"
                placeholder="Tell us about yourself, your interests, or your learning goals..."
                value={formData.bio}
                onChange={(e) => handleInputChange('bio', e.target.value)}
                className="mt-1 min-h-24"
              />
              <p className="text-xs text-muted mt-1">
                Share what brings you to EduChain
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Card className="glass-card max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="text-xl text-center">Welcome to EduChain!</CardTitle>
        <CardDescription className="text-center">
          Let's set up your profile to get started
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Progress Indicator */}
        <div className="flex justify-center space-x-2">
          {[1, 2, 3].map((stepNumber) => (
            <div
              key={stepNumber}
              className={`w-2 h-2 rounded-full ${
                stepNumber <= step ? 'bg-accent' : 'bg-muted'
              }`}
            />
          ))}
        </div>

        {/* Step Content */}
        {renderStep()}

        {/* Error Display */}
        {error && (
          <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
            <p className="text-sm text-destructive">{error}</p>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between pt-4">
          {step > 1 ? (
            <Button
              variant="outline"
              onClick={() => setStep(step - 1)}
              disabled={isLoading}
            >
              Back
            </Button>
          ) : (
            <div />
          )}

          {step < 3 ? (
            <Button
              onClick={() => setStep(step + 1)}
              disabled={!canProceed() || isLoading}
            >
              Next
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={!canProceed() || isLoading || isSubmitting}
              className="btn-primary"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Creating Profile...
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Complete Setup
                </>
              )}
            </Button>
          )}
        </div>

        {/* Starting Bonus Info */}
        <div className="text-center pt-4 border-t border-border">
          <p className="text-sm text-muted">
            🎉 You'll receive <span className="text-accent font-semibold">100 EDU tokens</span> to get started!
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

