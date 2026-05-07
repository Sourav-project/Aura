'use client';

import { useState } from 'react';
import Link from 'next/link';

interface SidebarAURAProps {
  activeModule: string;
  setActiveModule: (module: string) => void;
  isOpen: boolean;
  onClose: () => void;
  onSettingsClick?: () => void;
}

export function SidebarAURA({
  activeModule,
  setActiveModule,
  isOpen,
  onClose,
  onSettingsClick,
}: SidebarAURAProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>('modules');

  const modules = [
    {
      id: 'dashboard',
      name: 'Dashboard',
      icon: '📊',
      description: 'Home & Overview',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      id: 'profile',
      name: 'My Profile',
      icon: '👤',
      description: 'Your AURA Stats',
      color: 'from-purple-500 to-pink-500',
    },
  ];

  const pillars = [
    {
      id: 'career',
      name: 'Career Forge',
      icon: '🎯',
      description: 'AI Interview & Coaching',
      color: 'from-pink-500 to-red-500',
    },
    {
      id: 'economy',
      name: 'Skill-Barter Economy',
      icon: '💎',
      description: 'Time-Bank Marketplace',
      color: 'from-amber-500 to-orange-500',
    },
    {
      id: 'security',
      name: 'Security Shield',
      icon: '🛡️',
      description: 'Threat Detection',
      color: 'from-green-500 to-emerald-500',
    },
    {
      id: 'intelligence',
      name: 'Intelligence Hub',
      icon: '🧠',
      description: 'File Organization',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      id: 'games',
      name: 'Game VEDA',
      icon: '🎮',
      description: 'Earn Credits - Micro Games',
      color: 'from-violet-500 to-fuchsia-500',
    },
  ];

  const handleModuleClick = (moduleId: string) => {
    setActiveModule(moduleId);
    if (window.innerWidth < 768) {
      onClose();
    }
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:static top-16 left-0 h-[calc(100vh-64px)] w-72 bg-sidebar border-r border-border overflow-y-auto transition-transform duration-300 z-40 md:z-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-6 space-y-8">
          {/* Logo Section */}
          <div className="text-center pb-4 border-b border-border/50">
            <h2 className="text-xl font-bold gradient-text-pink-cyan">AURA</h2>
            <p className="text-xs text-muted-foreground mt-1">
              Digital Empowerment Ecosystem
            </p>
          </div>

          {/* Main Navigation */}
          <div className="space-y-3">
            {modules.map((module) => (
              <button
                key={module.id}
                onClick={() => handleModuleClick(module.id)}
                className={`w-full text-left p-3 rounded-lg transition-all duration-300 group ${
                  activeModule === module.id
                    ? 'neon-border-cyan bg-card'
                    : 'hover:bg-muted/50 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{module.icon}</span>
                  <div>
                    <p className="font-semibold text-sm">{module.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {module.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border/30" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-2 bg-sidebar text-muted-foreground">
                Growth Loop Pillars
              </span>
            </div>
          </div>

          {/* Pillars */}
          <div className="space-y-3">
            {pillars.map((pillar) => (
              <button
                key={pillar.id}
                onClick={() => handleModuleClick(pillar.id)}
                className={`w-full text-left p-3 rounded-lg transition-all duration-300 group border-2 hover:scale-105 active:scale-95 ${
                  activeModule === pillar.id
                    ? `bg-gradient-to-r ${pillar.color} border-transparent shadow-lg glow-pink`
                    : `border-border/30 hover:border-primary/50 hover:bg-muted/50 hover:shadow-md`
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl group-hover:scale-110 transition-transform duration-300">{pillar.icon}</span>
                  <div>
                    <p
                      className={`font-semibold text-sm transition-colors ${
                        activeModule === pillar.id ? 'text-white' : 'group-hover:text-primary'
                      }`}
                    >
                      {pillar.name}
                    </p>
                    <p
                      className={`text-xs ${
                        activeModule === pillar.id
                          ? 'text-white/80'
                          : 'text-muted-foreground group-hover:text-muted-foreground/80'
                      }`}
                    >
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Quick Stats */}
          <div className="bg-card border border-border rounded-lg p-4 neon-border-cyan">
            <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wider">
              Quick Stats
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Growth Score</span>
                <span className="font-bold gradient-text-pink-purple">87%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Skills Taught</span>
                <span className="font-bold text-cyan-400">12</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Interviews</span>
                <span className="font-bold text-pink-400">8/10</span>
              </div>
            </div>
          </div>

          {/* Pro Tip */}
          <div className="bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/30 rounded-lg p-4">
            <p className="text-xs font-semibold gradient-text-pink-cyan mb-2">
              💡 Pro Tip
            </p>
            <p className="text-xs text-foreground/80 leading-relaxed">
              Complete your profile and earn your first AURA Credits by teaching
              a skill!
            </p>
          </div>

          {/* Footer */}
          <div className="pt-4 border-t border-border/30">
            <button onClick={() => { onSettingsClick?.(); onClose(); }} className="w-full py-2 px-4 text-sm font-semibold rounded-lg bg-muted/50 hover:bg-muted/70 hover:bg-primary/20 transition-all hover:text-primary group">
              Settings
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
