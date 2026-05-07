'use client';

import React from "react"

import { useState, useEffect } from 'react';

interface UserStats {
  creditsEarned: number;
  creditsSpent: number;
  interviews: number;
  skillsTaught: number;
  enrollments: number;
  threatsBlocked: number;
}

interface Achievement {
  id: number;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  date?: string;
}

interface UserProfileProps {
  onEditProfile?: () => void;
  onSettings?: () => void;
  onViewMembership?: () => void;
}

export function UserProfile({ onEditProfile, onSettings, onViewMembership }: UserProfileProps) {
  const [stats, setStats] = useState<UserStats>({
    creditsEarned: 850,
    creditsSpent: 600,
    interviews: 12,
    skillsTaught: 4,
    enrollments: 2,
    threatsBlocked: 142,
  });

  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  useEffect(() => {
    // Load saved profile photo from localStorage
    const savedPhoto = localStorage.getItem('userProfilePhoto');
    if (savedPhoto) {
      setProfilePhoto(savedPhoto);
    }
  }, []);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please upload an image file');
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
      }

      // Simulate upload progress
      setUploadProgress(0);
      const interval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + Math.random() * 30;
        });
      }, 100);

      // Read file and save to localStorage
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setTimeout(() => {
          setProfilePhoto(result);
          localStorage.setItem('userProfilePhoto', result);
          setUploadProgress(0);
        }, 800);
      };
      reader.readAsDataURL(file);
    }
  };

  const [achievements, setAchievements] = useState<Achievement[]>([
    { id: 1, name: 'First Interview', description: 'Completed your first mock interview', icon: '🎯', earned: true, date: '2024-01-10' },
    { id: 2, name: 'Credit Earner', description: 'Earned 100 credits from teaching', icon: '💎', earned: true, date: '2024-01-12' },
    { id: 3, name: 'Security Champion', description: 'Blocked 100 threats', icon: '🛡️', earned: true, date: '2024-01-15' },
    { id: 4, name: 'Master Teacher', description: 'Teach 5 different skills', icon: '👨‍🏫', earned: false },
    { id: 5, name: 'Digital Guardian', description: 'Achieve 95+ security score', icon: '🔒', earned: false },
    { id: 6, name: 'Growth Hacker', description: 'Earn 1000 credits total', icon: '📈', earned: false },
  ]);

  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <div className="min-h-[calc(100vh-65px)] bg-gradient-to-br from-background via-background to-background/95">
      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <div className="max-w-5xl mx-auto p-6">
        {/* Profile Header */}
        <div
          className={`p-8 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/50 mb-8 ${
            animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{
            animation: animate ? 'slideUp 0.6s ease-out 0.1s both' : 'none',
          }}
        >
          <div className="flex items-start gap-6 mb-8">
            <div className="relative group">
              <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-4xl glow-accent overflow-hidden shadow-lg">
                {profilePhoto ? (
                  <img 
                    src={profilePhoto || "/placeholder.svg"} 
                    alt="Profile" 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span>👤</span>
                )}
              </div>
              <label className="absolute inset-0 rounded-xl bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer flex flex-col items-center justify-center gap-2">
                {uploadProgress > 0 && uploadProgress < 100 ? (
                  <>
                    <div className="w-12 h-12 rounded-full border-4 border-primary/30 border-t-primary animate-spin" />
                    <span className="text-white text-xs font-semibold">{Math.round(uploadProgress)}%</span>
                  </>
                ) : (
                  <>
                    <span className="text-2xl">📸</span>
                    <span className="text-white text-sm font-semibold text-center px-2">Upload Photo</span>
                  </>
                )}
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handlePhotoUpload} 
                  className="hidden"
                  disabled={uploadProgress > 0 && uploadProgress < 100}
                />
              </label>
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-2">User Profile</h1>
              <p className="text-lg text-muted-foreground mb-6">
                Your AURA journey and achievement dashboard
              </p>
              <div className="flex flex-wrap gap-4">
                <button onClick={onEditProfile} className="px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:scale-105 hover:shadow-lg transition-all glow-pink">
                  Edit Profile
                </button>
                <button onClick={onSettings} className="px-6 py-3 rounded-lg bg-card border border-border hover:border-primary hover:bg-muted/50 transition-all font-semibold">
                  Settings
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Credits Earned', value: stats.creditsEarned, icon: '📈', color: 'from-green-500 to-emerald-500' },
            { label: 'Credits Spent', value: stats.creditsSpent, icon: '💸', color: 'from-orange-500 to-red-500' },
            { label: 'Interviews Done', value: stats.interviews, icon: '🎯', color: 'from-blue-500 to-cyan-500' },
            { label: 'Skills Taught', value: stats.skillsTaught, icon: '👨‍🏫', color: 'from-purple-500 to-pink-500' },
            { label: 'Courses Enrolled', value: stats.enrollments, icon: '📚', color: 'from-indigo-500 to-purple-500' },
            { label: 'Threats Blocked', value: stats.threatsBlocked, icon: '🛡️', color: 'from-green-500 to-teal-500' },
          ].map((stat, index) => (
            <div
              key={index}
              className={`p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-smooth ${
                animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{
                animation: animate ? `slideUp 0.6s ease-out ${0.2 + index * 0.05}s both` : 'none',
              }}
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">{stat.icon}</span>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
              <p className={`text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Activity & Progress */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Level & Badges */}
          <div
            className={`p-6 rounded-xl bg-card border border-border ${
              animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{
              animation: animate ? 'slideUp 0.6s ease-out 0.4s both' : 'none',
            }}
          >
            <h3 className="text-lg font-bold mb-4">Your Level</h3>
            <div className="text-center mb-6">
              <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-4xl font-bold text-white mb-3 glow-primary">
                6
              </div>
              <p className="text-xl font-bold mb-2">Tier: Mentor</p>
              <p className="text-sm text-muted-foreground">1250 XP to next level</p>
            </div>
            <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
              <div className="h-full bg-gradient-to-r from-primary to-secondary" style={{ width: '65%' }} />
            </div>
          </div>

          {/* Learning Streak */}
          <div
            className={`p-6 rounded-xl bg-card border border-border ${
              animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{
              animation: animate ? 'slideUp 0.6s ease-out 0.45s both' : 'none',
            }}
          >
            <h3 className="text-lg font-bold mb-4">Learning Streak</h3>
            <div className="text-center">
              <p className="text-5xl font-bold text-secondary mb-2">8</p>
              <p className="text-sm text-muted-foreground mb-6">Days active</p>
              <div className="flex justify-center gap-1">
                {[1, 2, 3, 4, 5, 6, 7, 8, 0, 0].map((day, i) => (
                  <div
                    key={i}
                    className={`w-6 h-6 rounded ${
                      day ? 'bg-gradient-to-br from-secondary to-accent' : 'bg-muted'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Member Since */}
          <div
            className={`p-6 rounded-xl bg-card border border-border ${
              animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{
              animation: animate ? 'slideUp 0.6s ease-out 0.5s both' : 'none',
            }}
          >
            <h3 className="text-lg font-bold mb-4">Member Since</h3>
            <div className="text-center">
              <p className="text-4xl font-bold text-primary mb-2">Jan 2024</p>
              <p className="text-sm text-muted-foreground mb-6">45 days member</p>
              <button onClick={onViewMembership} className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/50 hover:border-primary transition-smooth font-semibold text-sm">
                View Membership
              </button>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div
          className={`mb-8 ${
            animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{
            animation: animate ? 'slideUp 0.6s ease-out 0.55s both' : 'none',
          }}
        >
          <h2 className="text-2xl font-bold mb-6">Achievements</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`p-4 rounded-xl border transition-smooth flex flex-col items-center text-center cursor-pointer transform hover:scale-105 ${
                  achievement.earned
                    ? 'bg-card border-primary/50 hover:border-primary'
                    : 'bg-muted/20 border-border opacity-50'
                }`}
              >
                <div
                  className={`text-4xl mb-2 p-3 rounded-lg ${
                    achievement.earned
                      ? 'bg-gradient-to-br from-primary/20 to-secondary/20'
                      : 'bg-muted/30'
                  }`}
                >
                  {achievement.icon}
                </div>
                <p className="font-semibold text-sm mb-1">{achievement.name}</p>
                <p className="text-xs text-muted-foreground">{achievement.description}</p>
                {achievement.earned && achievement.date && (
                  <p className="text-xs text-primary font-semibold mt-2">{achievement.date}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div
          className={`${
            animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{
            animation: animate ? 'slideUp 0.6s ease-out 0.6s both' : 'none',
          }}
        >
          <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
          <div className="space-y-3">
            {[
              { action: 'Earned 75 Credits', description: 'Mentored student in React', time: '2 hours ago', type: 'earn' },
              { action: 'Completed Interview', description: 'System Design - Scored 82%', time: '1 day ago', type: 'interview' },
              { action: 'Enrolled in Course', description: 'Advanced System Design Patterns', time: '3 days ago', type: 'learn' },
              { action: 'Security Alert', description: 'Blocked phishing attempt', time: '5 days ago', type: 'security' },
              { action: 'Achievement Unlocked', description: 'Credit Earner - 100 credits earned', time: '1 week ago', type: 'achievement' },
            ].map((activity, index) => (
              <div
                key={index}
                className={`p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-smooth flex items-start gap-4 ${
                  animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{
                  animation: animate ? `slideUp 0.6s ease-out ${0.65 + index * 0.05}s both` : 'none',
                }}
              >
                <div className="text-2xl flex-shrink-0">
                  {activity.type === 'earn' && '💎'}
                  {activity.type === 'interview' && '🎯'}
                  {activity.type === 'learn' && '📚'}
                  {activity.type === 'security' && '🛡️'}
                  {activity.type === 'achievement' && '🏆'}
                </div>
                <div className="flex-1">
                  <p className="font-semibold">{activity.action}</p>
                  <p className="text-sm text-muted-foreground">{activity.description}</p>
                </div>
                <p className="text-xs text-muted-foreground flex-shrink-0">{activity.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
