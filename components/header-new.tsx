'use client';

import { useState } from 'react';
import { Menu, X, Bell, User } from 'lucide-react';

interface HeaderProps {
  onMenuClick?: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleMenuClick = () => {
    setIsOpen(!isOpen);
    onMenuClick?.();
  };

  return (
    <>
      {/* Top announcement bar */}
      <div className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 text-white py-2 px-4 text-center text-sm">
        <span className="text-yellow-300">✨</span> Next batch starts on <span className="font-bold">January end</span>. Apply Now <span className="text-yellow-300">✨</span>
      </div>

      {/* Main header */}
      <header className="w-full bg-background border-b border-border sticky top-0 z-50">
        <div className="max-w-full px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3 flex-1">
            <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-white text-lg glow-pink">
              ✦
            </div>
            <span className="text-xl font-bold gradient-text-pink-cyan hidden sm:inline">AURA</span>
          </div>

          {/* Desktop Navigation - Center */}
          <nav className="hidden lg:flex items-center gap-6 absolute left-1/2 transform -translate-x-1/2">
            <a href="#" className="text-sm text-muted-foreground hover:text-secondary transition-colors">One Stop</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-secondary transition-colors">Results</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-secondary transition-colors">Testimonials</a>
            <a href="#" className="text-sm text-muted-foreground hover:text-secondary transition-colors">Events</a>
          </nav>

          {/* Right side icons */}
          <div className="flex items-center gap-4">
            <button className="relative p-2 hover:bg-muted rounded-lg transition-colors hidden sm:block">
              <Bell size={20} className="text-muted-foreground" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-pink-500 rounded-full"></span>
            </button>
            <button className="p-2 hover:bg-muted rounded-lg transition-colors hidden sm:block">
              <User size={20} className="text-muted-foreground" />
            </button>
            <button
              onClick={handleMenuClick}
              className="lg:hidden p-2 hover:bg-muted rounded-lg transition-colors"
            >
              {isOpen ? (
                <X size={24} className="text-foreground" />
              ) : (
                <Menu size={24} className="text-foreground" />
              )}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
