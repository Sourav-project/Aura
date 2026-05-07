'use client';

import React from "react"

import { useState } from 'react';
import { ArrowLeft, Save } from 'lucide-react';

interface ProfileEditProps {
  onBack: () => void;
}

export function ProfileEdit({ onBack }: ProfileEditProps) {
  const [formData, setFormData] = useState({
    fullName: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+91 98765 43210',
    bio: 'Passionate developer and learner, always exploring new technologies.',
    location: 'San Francisco, CA',
    expertise: ['JavaScript', 'React', 'Node.js', 'AWS'],
    linkedin: 'linkedin.com/in/johndoe',
    github: 'github.com/johndoe',
  });

  const [saving, setSaving] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      alert('✓ Profile updated successfully!');
      onBack();
    }, 1000);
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
        <h1 className="text-4xl font-bold gradient-text-pink-cyan mb-8">Edit Profile</h1>

        <div className="bg-card border border-border rounded-2xl p-8 neon-border-pink space-y-6">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              className="w-full bg-muted/30 border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full bg-muted/30 border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="w-full bg-muted/30 border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              className="w-full bg-muted/30 border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Bio</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleInputChange}
              rows={4}
              className="w-full bg-muted/30 border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:border-primary transition-colors resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">GitHub Profile</label>
            <input
              type="text"
              name="github"
              value={formData.github}
              onChange={handleInputChange}
              className="w-full bg-muted/30 border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">LinkedIn Profile</label>
            <input
              type="text"
              name="linkedin"
              value={formData.linkedin}
              onChange={handleInputChange}
              className="w-full bg-muted/30 border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          <div className="flex gap-4 pt-6">
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex-1 bg-primary hover:bg-primary/90 disabled:opacity-50 text-black font-semibold py-3 rounded-lg transition-all glow-pink hover:scale-105 inline-flex items-center justify-center gap-2"
            >
              <Save className="w-5 h-5" />
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
            <button
              onClick={onBack}
              className="flex-1 bg-muted/30 hover:bg-muted border border-border text-foreground font-semibold py-3 rounded-lg transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
