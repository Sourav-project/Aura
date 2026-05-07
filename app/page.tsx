'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { SidebarAURA } from '@/components/sidebar-aura';
import { DashboardView } from '@/components/dashboard-view';
import { CareerForge } from '@/components/modules/career-forge';
import { SkillBarterEconomy } from '@/components/modules/skill-barter-economy';
import { SecurityShield } from '@/components/modules/security-shield';
import { IntelligenceHub } from '@/components/modules/intelligence-hub';
import { UserProfile } from '@/components/user-profile';
import { VedaAssistant } from '@/components/veda-assistant';

export default function Home() {
  const [activeModule, setActiveModule] = useState<string>('dashboard');
  const [activePage, setActivePage] = useState<string | null>(null);
  const [userCredits, setUserCredits] = useState(1250);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Scroll to top when page changes
  const handleModuleChange = (module: string) => {
    setActiveModule(module);
    setActivePage(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSidebarOpen(false);
  };

  const handlePageChange = (page: string) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackNavigation = () => {
    setActivePage(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle games module routes
  const renderGamesContent = () => {
    if (activePage === 'logic-speedrun') {
      const LogicSpeedrun = require('@/components/pages/logic-speedrun').LogicSpeedrun;
      return <LogicSpeedrun onBack={handleBackNavigation} userCredits={userCredits} setUserCredits={setUserCredits} />;
    }
    if (activePage === 'guess-the-tech') {
      const GuessTheTech = require('@/components/pages/guess-the-tech').GuessTheTech;
      return <GuessTheTech onBack={handleBackNavigation} userCredits={userCredits} setUserCredits={setUserCredits} />;
    }
    if (activePage === 'elevator-pitch') {
      const ElevatorPitch = require('@/components/pages/elevator-pitch').ElevatorPitch;
      return <ElevatorPitch onBack={handleBackNavigation} userCredits={userCredits} setUserCredits={setUserCredits} />;
    }
    if (activePage === 'career-powerup') {
      const CareerPowerUp = require('@/components/pages/career-powerup').CareerPowerUp;
      return <CareerPowerUp onBack={handleBackNavigation} userCredits={userCredits} setUserCredits={setUserCredits} />;
    }
    if (activePage === 'bug-bounty') {
      const BugBounty = require('@/components/pages/bug-bounty').BugBounty;
      return <BugBounty onBack={handleBackNavigation} userCredits={userCredits} setUserCredits={setUserCredits} />;
    }
    return null;
  };

  const renderContent = () => {
    // Handle games routes first
    const gamesContent = renderGamesContent();
    if (gamesContent) return gamesContent;

    // Handle functional page navigation
    if (activePage === 'interview-simulator') {
      const InterviewSimulator = require('@/components/pages/interview-simulator').InterviewSimulator;
      return <InterviewSimulator onBack={handleBackNavigation} />;
    }
    if (activePage === 'marketplace-browse') {
      const MarketplaceBrowse = require('@/components/pages/marketplace-browse').MarketplaceBrowse;
      return <MarketplaceBrowse onBack={handleBackNavigation} userCredits={userCredits} setUserCredits={setUserCredits} />;
    }
    if (activePage === 'security-scan') {
      const SecurityScanPage = require('@/components/pages/security-scan').SecurityScanPage;
      return <SecurityScanPage onBack={handleBackNavigation} />;
    }
    if (activePage === 'security-detailed-report') {
      const SecurityDetailedReport = require('@/components/pages/security-detailed-report').SecurityDetailedReport;
      return <SecurityDetailedReport onBack={() => setActivePage(null)} />;
    }
    if (activePage === 'threat-database-update') {
      const ThreatDatabaseUpdate = require('@/components/pages/threat-database-update').ThreatDatabaseUpdate;
      return <ThreatDatabaseUpdate onBack={() => setActivePage(null)} />;
    }
    if (activePage === 'file-organizer') {
      const FileOrganizerPage = require('@/components/pages/file-organizer').FileOrganizerPage;
      return <FileOrganizerPage onBack={() => setActivePage(null)} />;
    }
    if (activePage === 'auto-organize') {
      const AutoOrganizePage = require('@/components/pages/auto-organize').AutoOrganizePage;
      return <AutoOrganizePage onBack={() => setActivePage(null)} />;
    }
    if (activePage === 'encrypt-sensitive') {
      const EncryptSensitivePage = require('@/components/pages/encrypt-sensitive').EncryptSensitivePage;
      return <EncryptSensitivePage onBack={() => setActivePage(null)} />;
    }
    if (activePage === 'generate-report') {
      const GenerateReportPage = require('@/components/pages/generate-report').GenerateReportPage;
      return <GenerateReportPage onBack={() => setActivePage(null)} />;
    }
    if (activePage === 'hide-sensitive-data') {
      const HideSensitiveDataPage = require('@/components/pages/hide-sensitive-data').HideSensitiveDataPage;
      return <HideSensitiveDataPage onBack={() => setActivePage(null)} />;
    }
    if (activePage === 'view-recommendations') {
      const ViewRecommendationsPage = require('@/components/pages/view-recommendations').ViewRecommendationsPage;
      return <ViewRecommendationsPage onBack={() => setActivePage(null)} />;
    }
    if (activePage === 'profile-edit') {
      const ProfileEdit = require('@/components/pages/profile-edit').ProfileEdit;
      return <ProfileEdit onBack={handleBackNavigation} />;
    }
    if (activePage === 'settings') {
      const SettingsPage = require('@/components/pages/settings').SettingsPage;
      return <SettingsPage onBack={handleBackNavigation} />;
    }
    if (activePage === 'membership') {
      const MembershipPage = require('@/components/pages/membership').MembershipPage;
      return <MembershipPage onBack={() => setActivePage(null)} />;
    }
    if (activePage === 'start-teaching') {
      const StartTeachingPage = require('@/components/pages/start-teaching').StartTeachingPage;
      return <StartTeachingPage onBack={() => setActivePage(null)} />;
    }
    if (activePage === 'request-mentorship') {
      const RequestMentorshipPage = require('@/components/pages/request-mentorship').RequestMentorshipPage;
      return <RequestMentorshipPage onBack={() => setActivePage(null)} />;
    }

    // Handle module navigation
    switch (activeModule) {
      case 'profile':
        return <UserProfile 
          onEditProfile={() => setActivePage('profile-edit')} 
          onSettings={() => setActivePage('settings')}
          onViewMembership={() => setActivePage('membership')}
        />;
      case 'career':
        return <CareerForge 
          onStartInterview={() => setActivePage('interview-simulator')}
          onRequestMentorship={() => setActivePage('request-mentorship')}
        />;
      case 'economy':
        return <SkillBarterEconomy 
          userCredits={userCredits} 
          setUserCredits={setUserCredits} 
          onBrowseMarketplace={() => setActivePage('marketplace-browse')}
          onStartTeaching={() => setActivePage('start-teaching')}
        />;
      case 'security':
        return <SecurityShield 
          onRunScan={() => setActivePage('security-scan')}
          onViewDetailedReport={() => setActivePage('security-detailed-report')}
          onUpdateThreatDatabase={() => setActivePage('threat-database-update')}
        />;
      case 'intelligence':
        return <IntelligenceHub 
          onOrganizeFiles={() => setActivePage('file-organizer')}
          onAutoOrganize={() => setActivePage('auto-organize')}
          onEncryptSensitive={() => setActivePage('encrypt-sensitive')}
          onGenerateReport={() => setActivePage('generate-report')}
          onHideSensitiveData={() => setActivePage('hide-sensitive-data')}
          onViewRecommendations={() => setActivePage('view-recommendations')}
        />;
      case 'games':
        const GamesHub = require('@/components/modules/games-hub').GamesHub;
        return <GamesHub userCredits={userCredits} setUserCredits={setUserCredits} onGameSelect={setActivePage} />;
      default:
        return <DashboardView 
          userCredits={userCredits} 
          onModuleSelect={setActiveModule}
          onStartInterview={() => setActivePage('interview-simulator')}
          onBrowseMarketplace={() => setActivePage('marketplace-browse')}
          onRunSecurityCheck={() => setActivePage('security-scan')}
          onOrganizeFiles={() => setActivePage('file-organizer')}
        />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Header 
        userCredits={userCredits} 
        onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        onProfileClick={() => { setActiveModule('profile'); setSidebarOpen(false); }}
        onNotificationClick={() => {}}
        activeModule={activeModule}
        onModuleChange={handleModuleChange}
      />
      <div className="flex flex-1 overflow-hidden">
      <SidebarAURA 
        activeModule={activeModule}
        setActiveModule={handleModuleChange}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onSettingsClick={() => handlePageChange('settings')}
      />
        <main className="flex-1 overflow-auto">
          {renderContent()}
        </main>
      </div>
      <VedaAssistant />
    </div>
  );
}
