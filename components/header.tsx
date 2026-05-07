'use client';

import { useEffect, useState } from 'react';

interface HeaderProps {
  userCredits: number;
  onMenuClick?: () => void;
  onProfileClick?: () => void;
  onNotificationClick?: () => void;
  activeModule?: string;
  onModuleChange?: (module: string) => void;
}

export function Header({ 
  userCredits, 
  onMenuClick, 
  onProfileClick, 
  onNotificationClick,
  activeModule = 'dashboard',
  onModuleChange 
}: HeaderProps) {
  const [displayCredits, setDisplayCredits] = useState(userCredits);
  const [showNotifications, setShowNotifications] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'profile', label: 'Profile', icon: '👤' },
    { id: 'career', label: 'Career', icon: '🎯' },
    { id: 'economy', label: 'Skills', icon: '💎' },
    { id: 'security', label: 'Security', icon: '🛡️' },
    { id: 'intelligence', label: 'Files', icon: '🧠' },
    { id: 'games', label: 'Games', icon: '🎮' },
  ];

  useEffect(() => {
    setDisplayCredits(userCredits);
  }, [userCredits]);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border glass-effect">
      <div className="max-w-full mx-auto px-6 py-4">
        {/* Top Row: Logo and Right Items */}
        <div className="flex items-center justify-between mb-4 lg:mb-0">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-lg glow-accent">
                ⚡
              </div>
              <h1 className="text-2xl font-bold gradient-text">AURA</h1>
            </div>
            <p className="text-xs text-muted-foreground ml-4 hidden md:block">Digital Empowerment Ecosystem</p>
          </div>
          <div className="flex items-center gap-8">
            <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg bg-muted/30 border border-border hover:border-primary transition-smooth neon-border-pink">
              <span className="text-sm text-muted-foreground">AURA Credits</span>
              <span className="text-xl font-bold gradient-text-pink-cyan">
                {displayCredits}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button className="p-2 rounded-lg hover:bg-muted/50 transition-smooth md:hidden" onClick={onMenuClick}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <div className="relative">
                <button onClick={() => { setShowNotifications(!showNotifications); onNotificationClick?.(); }} className="p-2 rounded-lg hover:bg-muted/50 hover:shadow-lg transition-all duration-300 relative group active:scale-95">
                  <svg className="w-5 h-5 group-hover:text-primary group-hover:scale-110 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                  <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full glow-pink animate-pulse"></span>
                </button>
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-64 bg-card border border-primary/30 rounded-lg shadow-xl glow-pink p-4 space-y-3">
                    <p className="font-semibold text-primary">Notifications</p>
                    <div className="space-y-2 max-h-80 overflow-y-auto">
                      <div className="p-2 rounded bg-muted/30 border border-secondary/30 hover:border-secondary transition-colors cursor-pointer">
                        <p className="text-sm">New interview opportunity available</p>
                        <p className="text-xs text-muted-foreground">2 min ago</p>
                      </div>
                      <div className="p-2 rounded bg-muted/30 border border-secondary/30 hover:border-secondary transition-colors cursor-pointer">
                        <p className="text-sm">Your course enrollment was successful</p>
                        <p className="text-xs text-muted-foreground">1 hour ago</p>
                      </div>
                      <div className="p-2 rounded bg-muted/30 border border-secondary/30 hover:border-secondary transition-colors cursor-pointer">
                        <p className="text-sm">Security scan completed successfully</p>
                        <p className="text-xs text-muted-foreground">3 hours ago</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <button onClick={onProfileClick} className="w-9 h-9 rounded-full bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center text-white font-semibold text-sm glow-pink hover:scale-125 hover:shadow-2xl active:scale-95 transition-all duration-300 group">
                <span className="group-hover:rotate-180 transition-transform duration-500">U</span>
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Navigation Bar */}
        <div className="hidden lg:flex items-center gap-1 border-t border-border/30 pt-4">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onModuleChange?.(item.id)}
              className={`px-4 py-2 rounded-lg transition-all duration-200 font-medium text-sm flex items-center gap-2 ${
                activeModule === item.id
                  ? 'bg-gradient-to-r from-primary to-secondary text-white glow-pink shadow-lg'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
