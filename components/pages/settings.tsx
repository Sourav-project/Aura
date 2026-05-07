'use client';

import { useState } from 'react';
import { ArrowLeft, ToggleLeft as Toggle } from 'lucide-react';

interface SettingsPageProps {
  onBack: () => void;
}

export function SettingsPage({ onBack }: SettingsPageProps) {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: false,
    darkMode: true,
    twoFactorAuth: true,
    dataCollection: false,
    marketingEmails: false,
  });
  const [saveSuccess, setSaveSuccess] = useState(false);

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleResetPassword = () => {
    alert('Password reset link has been sent to your email!');
  };

  const handleDeleteAccount = () => {
    const confirmed = window.confirm('Are you sure you want to delete your account? This action cannot be undone.');
    if (confirmed) {
      alert('Your account has been deleted. Redirecting to home...');
      onBack();
    }
  };

  const handleSaveChanges = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <button
        onClick={onBack}
        className="flex items-center gap-2 mb-8 text-foreground hover:text-primary transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Profile
      </button>

      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold gradient-text-pink-cyan mb-8">Settings</h1>

        <div className="space-y-4">
          <div className="bg-card border border-border rounded-2xl p-8 neon-border-cyan">
            <h2 className="text-2xl font-bold text-foreground mb-6">Notification Preferences</h2>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border hover:border-primary transition-colors">
                <div>
                  <p className="font-semibold text-foreground">Email Notifications</p>
                  <p className="text-sm text-muted-foreground">Receive updates via email</p>
                </div>
                <button
                  onClick={() => toggleSetting('emailNotifications')}
                  className={`relative w-12 h-6 rounded-full transition-colors ${
                    settings.emailNotifications ? 'bg-primary' : 'bg-muted'
                  }`}
                >
                  <div
                    className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                      settings.emailNotifications ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  ></div>
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border hover:border-primary transition-colors">
                <div>
                  <p className="font-semibold text-foreground">Push Notifications</p>
                  <p className="text-sm text-muted-foreground">Get instant updates on your device</p>
                </div>
                <button
                  onClick={() => toggleSetting('pushNotifications')}
                  className={`relative w-12 h-6 rounded-full transition-colors ${
                    settings.pushNotifications ? 'bg-primary' : 'bg-muted'
                  }`}
                >
                  <div
                    className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                      settings.pushNotifications ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  ></div>
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border hover:border-primary transition-colors">
                <div>
                  <p className="font-semibold text-foreground">Marketing Emails</p>
                  <p className="text-sm text-muted-foreground">Promotional offers and updates</p>
                </div>
                <button
                  onClick={() => toggleSetting('marketingEmails')}
                  className={`relative w-12 h-6 rounded-full transition-colors ${
                    settings.marketingEmails ? 'bg-primary' : 'bg-muted'
                  }`}
                >
                  <div
                    className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                      settings.marketingEmails ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  ></div>
                </button>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-8 neon-border-pink">
            <h2 className="text-2xl font-bold text-foreground mb-6">Security Settings</h2>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border hover:border-primary transition-colors">
                <div>
                  <p className="font-semibold text-foreground">Two-Factor Authentication</p>
                  <p className="text-sm text-muted-foreground">Enhanced account security</p>
                </div>
                <button
                  onClick={() => toggleSetting('twoFactorAuth')}
                  className={`relative w-12 h-6 rounded-full transition-colors ${
                    settings.twoFactorAuth ? 'bg-primary' : 'bg-muted'
                  }`}
                >
                  <div
                    className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                      settings.twoFactorAuth ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  ></div>
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border hover:border-primary transition-colors">
                <div>
                  <p className="font-semibold text-foreground">Dark Mode</p>
                  <p className="text-sm text-muted-foreground">Reduce eye strain in low light</p>
                </div>
                <button
                  onClick={() => toggleSetting('darkMode')}
                  className={`relative w-12 h-6 rounded-full transition-colors ${
                    settings.darkMode ? 'bg-primary' : 'bg-muted'
                  }`}
                >
                  <div
                    className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                      settings.darkMode ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  ></div>
                </button>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-8 neon-border-purple">
            <h2 className="text-2xl font-bold text-foreground mb-6">Privacy Settings</h2>

            <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg border border-border hover:border-primary transition-colors">
              <div>
                <p className="font-semibold text-foreground">Data Collection</p>
                <p className="text-sm text-muted-foreground">Help improve AURA with usage data</p>
              </div>
              <button
                onClick={() => toggleSetting('dataCollection')}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  settings.dataCollection ? 'bg-primary' : 'bg-muted'
                }`}
              >
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                    settings.dataCollection ? 'translate-x-6' : 'translate-x-1'
                  }`}
                ></div>
              </button>
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-8 neon-border-cyan">
            <h2 className="text-2xl font-bold text-foreground mb-6">Danger Zone</h2>

            <div className="space-y-3">
              <button onClick={handleResetPassword} className="w-full border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500/10 font-semibold py-3 rounded-lg transition-all hover:scale-105 active:scale-95">
                Reset Password
              </button>
              <button onClick={handleDeleteAccount} className="w-full border-2 border-red-500 text-red-500 hover:bg-red-500/10 font-semibold py-3 rounded-lg transition-all hover:scale-105 active:scale-95">
                Delete Account
              </button>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={onBack}
              className="flex-1 bg-secondary hover:bg-secondary/90 text-black font-semibold py-3 rounded-lg transition-all glow-cyan hover:scale-105 active:scale-95"
            >
              Back to Profile
            </button>
            <button onClick={handleSaveChanges} className={`flex-1 font-semibold py-3 rounded-lg transition-all glow-pink hover:scale-105 active:scale-95 ${saveSuccess ? 'bg-green-500 text-white' : 'bg-primary hover:bg-primary/90 text-black'}`}>
              {saveSuccess ? '✓ Saved!' : 'Save All Changes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
