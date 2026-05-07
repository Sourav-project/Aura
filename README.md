# AURA - Advanced Universal Resource Assistant

A comprehensive digital empowerment ecosystem built for students, job seekers, and remote workers in the 2026 digital economy. AURA integrates four powerful pillars into a unified, intelligent platform with a vibrant, modern design aesthetic.

## Overview

AURA solves the fragmentation of learning, career growth, and digital security through a unified "Growth Loop" system where users earn **AURA Credits** by teaching skills, which they then spend on premium AI-powered tools and services.

## Core Philosophy: The Growth Loop

1. **Learn** - Master new skills through AI-guided tutorials and courses
2. **Master** - Practice with mock interviews and real-world challenges
3. **Teach** - Share your expertise with the AURA community and earn credits
4. **Secure** - Protect your digital life with AI-powered security tools

## Four Integrated Pillars

### 1. Career Forge 🎯
**AI-Powered Mock Interviews & Career Coaching**
- Resume-based mock interviews with realistic scenarios
- Detailed feedback on technical weaknesses and strengths
- Mentor recommendations based on skill gaps
- Interview history and performance tracking
- Collaborative mentor network for guidance

### 2. Skill-Barter Economy 💎
**Time-Bank Marketplace for Credit-Based Learning**
- Peer-to-peer skill exchange platform
- Earn AURA Credits by teaching skills
- Spend credits on premium courses without financial barriers
- Real-time credit transactions and ledger tracking
- Community leaderboard to celebrate top teachers
- Course ratings and student reviews

### 3. Security Shield 🛡️
**Real-Time Threat Detection & Protection**
- AI-powered Network Intrusion Detection System (NIDS)
- Phishing detection and email verification
- Home network security monitoring
- Real-time threat alerts and reporting
- Device safety metrics and security health score
- DNS protection and firewall status monitoring
- Browser extension for ongoing protection

### 4. Intelligence Hub 🧠
**Smart File Organization & Secure Steganography**
- Intelligent file auto-organization by category
- Secure encryption for sensitive documents
- Steganography capabilities for hiding data in images
- Digital hygiene scoring system
- Storage analytics and capacity management
- Activity tracking and recent file history

## Design System

### Color Palette (Vibrant & Balanced)
- **Primary**: Rich Purple (oklch 0.58 0.28 290) - Innovation & Leadership
- **Secondary**: Vibrant Orange (oklch 0.7 0.24 40) - Energy & Growth
- **Accent**: Warm Orange-Yellow (oklch 0.65 0.22 45) - Vitality & Warmth
- **Background**: Soft Light Purple (oklch 0.98 0.01 280) - Clean & Modern
- **Dark Mode**: Deep Navy (oklch 0.12 0.02 280) - Professional & Secure

### Visual Features
- Smooth animations and transitions throughout
- Glow effects on primary actions for visual hierarchy
- Glass-morphism effects for modern aesthetics
- Gradient text for emphasis on key metrics
- Hover effects and interactive feedback
- Responsive design optimized for all devices

### Typography
- Primary Font: Geist (modern, clean sans-serif)
- Consistent font hierarchy with 2 font family limit
- Optimal line-height (1.4-1.6) for readability

## Technical Stack

### Frontend
- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS v4 with custom design tokens
- **UI Components**: shadcn/ui with custom extensions
- **State Management**: React hooks with SWR patterns
- **Animations**: CSS animations and Framer Motion-ready structure

### Architecture
- **Component Structure**: Modular, reusable components
- **Layout**: Flexible sidebar + main content area
- **Navigation**: Unified module switching system
- **Responsive**: Mobile-first design with breakpoints

## Project Structure

```
/app
  ├── page.tsx              # Main dashboard with module routing
  ├── layout.tsx            # Root layout with metadata
  └── globals.css           # Design tokens and utilities

/components
  ├── header.tsx            # Top navigation with credits display
  ├── sidebar.tsx           # Module navigation sidebar
  ├── dashboard-view.tsx    # Main dashboard with overview
  ├── user-profile.tsx      # User stats and achievements
  └── modules/
      ├── career-forge.tsx          # Interview simulator
      ├── skill-barter-economy.tsx  # Marketplace
      ├── security-shield.tsx       # Security monitoring
      └── intelligence-hub.tsx      # File management
```

## Key Features

### Dashboard
- Real-time credit balance display
- Quick statistics overview
- Module navigation cards
- Growth loop visualization
- Quick action buttons

### User Profile
- Tier/Level system (progression tracking)
- Achievement badges (6+ unlockable achievements)
- Statistics dashboard (interviews, skills, threats blocked)
- Learning streak counter
- Recent activity feed
- Membership information

### Interactive Elements
- Credit transactions with real-time updates
- Course enrollment with credit deduction
- File encryption toggle
- Threat severity indicators
- Progress bars and metrics
- Modal dialogs for detailed information

### Data Visualization
- Circular progress indicators for scores
- Bar charts for security metrics
- Pie/donut charts for storage breakdown
- Activity timelines
- Leaderboards with rankings

## Design Highlights

### Animations & Effects
- Staggered fade-in animations for content
- Smooth hover scale transforms
- Glow effects on interactive elements
- Gradient text effects
- Pulsing shield icon for security module
- Slide-up entrance animations with configurable delays

### Accessibility
- Semantic HTML structure
- ARIA labels where needed
- Screen-reader friendly design
- Keyboard navigation support
- High contrast ratios
- Focus states for interactive elements

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Collapsible sidebar on mobile
- Touch-friendly button sizes
- Flexible grid layouts

## Usage

### Getting Started
1. Install dependencies: `npm install`
2. Run development server: `npm run dev`
3. Open [http://localhost:3000](http://localhost:3000)

### Navigation
- Click on module cards in the dashboard or sidebar to switch views
- Each module has dedicated pages with specific features
- Header shows real-time credit balance
- Sidebar provides quick access to all modules

### Features Demo
- **Career Forge**: View mock interview history and mentor recommendations
- **Skill-Barter**: Browse courses, enroll using credits, track transactions
- **Security Shield**: Monitor security health, view recent threats, run scans
- **Intelligence Hub**: Manage files, track storage, encrypt sensitive data
- **User Profile**: View achievements, statistics, and activity history

## Future Enhancements

### Backend Integration
- Supabase/PostgreSQL database for persistent storage
- API endpoints for all modules
- Real-time updates with WebSockets
- Authentication system with Auth.js
- Row-Level Security (RLS) for data protection

### AI Integration
- Vercel AI SDK for chat-based VEDA assistant
- OpenAI/Claude for mock interviews
- Real-time threat detection models
- Personalized learning recommendations
- Automated file categorization

### Advanced Features
- Video interview recordings
- Real-time collaboration tools
- Payment integration for premium features
- Browser extension for security
- Mobile app (React Native)
- Analytics dashboard for mentors

## Credits & Attribution

Built with:
- Next.js 15 and React 19
- Tailwind CSS v4
- shadcn/ui components
- Modern web technologies

Designed with care for the 2026 digital economy.

---

**AURA**: Where Learning, Earning, Teaching, and Security Converge.
