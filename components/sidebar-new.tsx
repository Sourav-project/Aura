'use client';

import { useState } from 'react';
import { Zap, BookOpen, Shield, Brain, Home, LogOut } from 'lucide-react';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const MENU_ITEMS = [
  {
    id: 'home',
    label: 'Dashboard',
    icon: Home,
    color: 'text-cyan-400',
    hoverColor: 'hover:text-cyan-300',
  },
  {
    id: 'career',
    label: 'Career Forge',
    icon: Zap,
    color: 'text-pink-400',
    hoverColor: 'hover:text-pink-300',
  },
  {
    id: 'economy',
    label: 'Skill-Barter',
    icon: BookOpen,
    color: 'text-purple-400',
    hoverColor: 'hover:text-purple-300',
  },
  {
    id: 'security',
    label: 'Security Shield',
    icon: Shield,
    color: 'text-orange-400',
    hoverColor: 'hover:text-orange-300',
  },
  {
    id: 'intelligence',
    label: 'Intelligence Hub',
    icon: Brain,
    color: 'text-green-400',
    hoverColor: 'hover:text-green-300',
  },
];

export default function Sidebar({ isOpen = false, onClose }: SidebarProps) {
  const [activeItem, setActiveItem] = useState('home');

  const handleSelect = (id: string) => {
    setActiveItem(id);
    onClose?.();
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-40"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static top-[calc(56px+40px)] left-0 w-64 h-[calc(100vh-96px)] 
          bg-sidebar border-r border-border
          transform transition-transform duration-300 z-40
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          overflow-y-auto
        `}
      >
        <div className="p-6">
          {/* Sidebar title */}
          <h2 className="text-xl font-bold gradient-text-pink-cyan mb-8">
            Explore AURA
          </h2>

          {/* Menu items */}
          <nav className="space-y-2">
            {MENU_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeItem === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => handleSelect(item.id)}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-lg
                    transition-all duration-300
                    ${
                      isActive
                        ? `bg-gradient-to-r from-pink-500/20 to-purple-500/20 neon-border-pink ${item.color}`
                        : `text-muted-foreground ${item.hoverColor} hover:bg-muted/50`
                    }
                  `}
                >
                  <Icon size={20} />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Divider */}
          <div className="my-8 h-px bg-border"></div>

          {/* Footer section */}
          <div className="space-y-4">
            <div className="p-4 bg-gradient-to-br from-pink-500/10 to-cyan-500/10 rounded-lg border border-pink-500/20">
              <p className="text-xs text-muted-foreground mb-2">
                💡 <strong>Pro Tip:</strong> Use AURA Credits earned from teaching to unlock premium AI features!
              </p>
            </div>

            <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
