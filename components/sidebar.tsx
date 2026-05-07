'use client';

import { useState } from 'react';

interface SidebarProps {
  activeModule: string;
  setActiveModule: (module: string) => void;
}

const modules = [
  {
    id: 'dashboard',
    name: 'Dashboard',
    icon: '📊',
    description: 'Overview & Stats',
  },
  {
    id: 'career',
    name: 'Career Forge',
    icon: '🎯',
    description: 'AI Mock Interviews',
  },
  {
    id: 'economy',
    name: 'Skill-Barter',
    icon: '💎',
    description: 'Time-Bank Marketplace',
  },
  {
    id: 'security',
    name: 'Security Shield',
    icon: '🛡️',
    description: 'Threat Detection',
  },
  {
    id: 'intelligence',
    name: 'Intelligence Hub',
    icon: '🧠',
    description: 'File Organizer & Privacy',
  },
];

export function Sidebar({ activeModule, setActiveModule }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      className={`${
        isCollapsed ? 'w-20' : 'w-72'
      } bg-sidebar border-r border-sidebar-border transition-smooth flex flex-col h-[calc(100vh-65px)] sticky top-16`}
    >
      {/* Collapse Button */}
      <div className="p-4 flex justify-end">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 rounded-lg hover:bg-sidebar-accent/30 transition-smooth"
        >
          {isCollapsed ? '→' : '←'}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-2 overflow-y-auto">
        {modules.map((module) => (
          <button
            key={module.id}
            onClick={() => setActiveModule(module.id)}
            className={`w-full text-left px-4 py-3 rounded-lg transition-smooth flex items-center gap-3 group ${
              activeModule === module.id
                ? 'bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary text-primary-foreground'
                : 'hover:bg-sidebar-accent/20 text-sidebar-foreground hover:border-sidebar-primary/30'
            }`}
          >
            <span className="text-2xl flex-shrink-0">{module.icon}</span>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm">{module.name}</p>
                <p className="text-xs opacity-60">{module.description}</p>
              </div>
            )}
          </button>
        ))}
      </nav>

      {/* Footer */}
      {!isCollapsed && (
        <div className="p-4 border-t border-sidebar-border space-y-3">
          <div className="px-4 py-3 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/30">
            <p className="text-xs font-semibold text-primary mb-1">💡 Quick Tip</p>
            <p className="text-xs text-sidebar-foreground/70">
              Earn credits by teaching skills and secure your digital life!
            </p>
          </div>
          <button className="w-full px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-smooth glow-primary">
            Launch VEDA AI
          </button>
        </div>
      )}
    </aside>
  );
}
