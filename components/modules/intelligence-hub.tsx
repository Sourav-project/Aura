'use client';

import React from "react"

import { useState, useEffect } from 'react';

interface File {
  id: number;
  name: string;
  type: string;
  size: string;
  lastModified: string;
  category: string;
  encrypted: boolean;
}

interface StorageMetric {
  category: string;
  used: number;
  total: number;
  icon: string;
  color: string;
}

interface IntelligenceHubProps {
  onOrganizeFiles?: () => void;
  onAutoOrganize?: () => void;
  onEncryptSensitive?: () => void;
  onGenerateReport?: () => void;
  onHideSensitiveData?: () => void;
  onViewRecommendations?: () => void;
}

export function IntelligenceHub({ onOrganizeFiles, onAutoOrganize, onEncryptSensitive, onGenerateReport, onHideSensitiveData, onViewRecommendations }: IntelligenceHubProps) {
  const [files, setFiles] = useState<File[]>([
    {
      id: 1,
      name: 'Resume_2024.pdf',
      type: 'Document',
      size: '2.4 MB',
      lastModified: '2024-01-15',
      category: 'Career',
      encrypted: true,
    },
    {
      id: 2,
      name: 'Interview_Notes.docx',
      type: 'Document',
      size: '1.2 MB',
      lastModified: '2024-01-18',
      category: 'Career',
      encrypted: true,
    },
    {
      id: 3,
      name: 'Portfolio_Design.psd',
      type: 'Design',
      size: '156.8 MB',
      lastModified: '2024-01-10',
      category: 'Projects',
      encrypted: false,
    },
    {
      id: 4,
      name: 'AI_Research_Paper.pdf',
      type: 'Document',
      size: '5.6 MB',
      lastModified: '2024-01-05',
      category: 'Learning',
      encrypted: true,
    },
    {
      id: 5,
      name: 'Code_Repository.zip',
      type: 'Archive',
      size: '48.3 MB',
      lastModified: '2024-01-20',
      category: 'Projects',
      encrypted: false,
    },
  ]);

  const [animate, setAnimate] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  useEffect(() => {
    setAnimate(true);
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFiles = e.target.files;
    if (uploadedFiles) {
      // Simulate upload progress
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 30;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          setTimeout(() => {
            // Add new file to the list
            const newFile = uploadedFiles[0];
            setFiles((prev) => [
              ...prev,
              {
                id: prev.length + 1,
                name: newFile.name,
                type: 'Document',
                size: `${(newFile.size / 1024 / 1024).toFixed(1)} MB`,
                lastModified: new Date().toISOString().split('T')[0],
                category: 'Personal',
                encrypted: false,
              },
            ]);
            setShowUploadDialog(false);
            setUploadProgress(0);
          }, 500);
        }
        setUploadProgress(Math.min(progress, 100));
      }, 200);
    }
  };

  const storageMetrics: StorageMetric[] = [
    { category: 'Documents', used: 35, total: 50, icon: '📄', color: 'from-blue-500 to-blue-600' },
    { category: 'Media', used: 42, total: 100, icon: '🖼️', color: 'from-purple-500 to-pink-500' },
    { category: 'Projects', used: 78, total: 200, icon: '📁', color: 'from-orange-500 to-red-500' },
    { category: 'Archives', used: 15, total: 100, icon: '📦', color: 'from-green-500 to-emerald-500' },
  ];

  const categories = ['Career', 'Projects', 'Learning', 'Personal'];
  const filteredFiles = selectedCategory
    ? files.filter((f) => f.category === selectedCategory)
    : files;

  const toggleEncryption = (fileId: number) => {
    setFiles((prevFiles) =>
      prevFiles.map((file) =>
        file.id === fileId ? { ...file, encrypted: !file.encrypted } : file,
      ),
    );
  };

  return (
    <div className="min-h-[calc(100vh-65px)] bg-gradient-to-br from-background via-background to-background/95">
      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes pulse-file {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-2px);
          }
        }
      `}</style>

      <div className="max-w-7xl mx-auto p-6">
        {/* Hero Section */}
        <div className="mb-12">
          <div className="flex items-start gap-6 mb-8">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-4xl glow-secondary">
              🧠
            </div>
            <div>
              <h1 className="text-4xl font-bold mb-2">Intelligence Hub</h1>
              <p className="text-lg text-muted-foreground">
                Smart file organization, secure steganography, and digital hygiene management
              </p>
            </div>
          </div>

          {/* Storage Overview */}
          <div
            className={`p-8 rounded-xl bg-gradient-to-br from-orange-500/20 to-red-500/20 border border-orange-500/50 mb-8 ${
              animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{
              animation: animate ? 'slideUp 0.6s ease-out 0.1s both' : 'none',
            }}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Total Storage Used</p>
                <p className="text-5xl font-bold text-orange-600">219.3 GB</p>
                <p className="text-sm text-muted-foreground mt-2">of 500 GB available</p>
              </div>
              <div className="text-6xl">💾</div>
            </div>

            <div className="w-full h-4 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-orange-500 to-red-500 transition-all duration-500"
                style={{ width: '43.86%' }}
              />
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <button onClick={() => setShowUploadDialog(true)} className="p-4 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-semibold flex items-center justify-center gap-3 hover:shadow-lg hover:scale-105 transition-all glow-pink">
              ➕ Upload File
            </button>
            <button onClick={onAutoOrganize} className="p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-smooth font-semibold flex items-center justify-center gap-3 hover:shadow-lg">
              🤖 Auto-Organize Files
            </button>
            <button onClick={onEncryptSensitive} className="p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-smooth font-semibold flex items-center justify-center gap-3 hover:shadow-lg">
              🔐 Encrypt All Sensitive
            </button>
          </div>

          {/* Upload Dialog */}
          {showUploadDialog && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-card rounded-xl border border-primary/30 p-8 max-w-md w-full glow-pink">
                <h3 className="text-2xl font-bold mb-4">Upload File</h3>
                {uploadProgress === 0 ? (
                  <div className="space-y-4">
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-primary/50 rounded-lg cursor-pointer hover:border-primary/80 bg-muted/20 transition-colors">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <svg className="w-10 h-10 text-primary mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                        <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                      </div>
                      <input type="file" className="hidden" onChange={handleFileUpload} />
                    </label>
                    <button onClick={() => setShowUploadDialog(false)} className="w-full px-4 py-2 rounded-lg bg-muted hover:bg-muted/80 font-semibold transition-smooth">
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="text-center">
                      <p className="text-lg font-semibold mb-2">Uploading...</p>
                      <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300"
                          style={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">{uploadProgress.toFixed(0)}%</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Storage Metrics */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Storage Breakdown</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {storageMetrics.map((metric, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-smooth ${
                  animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{
                  animation: animate ? `slideUp 0.6s ease-out ${0.3 + index * 0.1}s both` : 'none',
                }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl">{metric.icon}</span>
                  <p className="font-bold text-lg">{metric.used} GB</p>
                </div>
                <h4 className="font-semibold mb-3">{metric.category}</h4>
                <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${metric.color}`}
                    style={{ width: `${(metric.used / metric.total) * 100}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  {metric.total - metric.used} GB free
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Files Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Your Files</h2>
            <button onClick={() => setShowUploadDialog(true)} className="px-6 py-2 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:scale-105 hover:shadow-lg transition-all glow-pink">
              + Upload File
            </button>
          </div>

          {/* Category Filter */}
          <div className="mb-6 flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-lg transition-smooth font-semibold ${
                selectedCategory === null
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted/30 border border-border hover:border-primary'
              }`}
            >
              All Files
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg transition-smooth font-semibold ${
                  selectedCategory === category
                    ? 'bg-secondary text-secondary-foreground'
                    : 'bg-muted/30 border border-border hover:border-secondary'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Files List */}
          <div className="space-y-3">
            {filteredFiles.map((file, index) => (
              <div
                key={file.id}
                className={`p-5 rounded-xl bg-card border border-border hover:border-primary/50 transition-smooth hover:shadow-lg flex items-center justify-between group ${
                  animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{
                  animation: animate ? `slideUp 0.6s ease-out ${0.6 + index * 0.08}s both` : 'none',
                }}
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center text-xl flex-shrink-0">
                    {file.type === 'Document' && '📄'}
                    {file.type === 'Design' && '🎨'}
                    {file.type === 'Archive' && '📦'}
                    {file.type === 'Media' && '📸'}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">{file.name}</h4>
                    <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                      <span>{file.size}</span>
                      <span>•</span>
                      <span>{file.lastModified}</span>
                      <span>•</span>
                      <span className="px-2 py-1 rounded bg-muted/50">{file.category}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-smooth">
                  <button
                    onClick={() => toggleEncryption(file.id)}
                    className={`p-2 rounded-lg transition-smooth ${
                      file.encrypted
                        ? 'bg-green-100 dark:bg-green-900/30 text-green-700'
                        : 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 hover:bg-green-100 hover:text-green-700 dark:hover:bg-green-900/30 dark:hover:text-green-700'
                    }`}
                    title={file.encrypted ? 'Encrypted' : 'Not encrypted'}
                  >
                    {file.encrypted ? '🔒' : '🔓'}
                  </button>
                  <button className="p-2 rounded-lg hover:bg-muted/50 transition-smooth">
                    ⋮
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Steganography & Privacy Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div
            className={`p-6 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/30 ${
              animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{
              animation: animate ? 'slideUp 0.6s ease-out 0.8s both' : 'none',
            }}
          >
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🎨</span> Secure Steganography
            </h3>
            <p className="text-muted-foreground mb-6 text-sm">
              Hide sensitive data inside images using advanced encryption. Only you can extract the hidden information.
            </p>
            <div className="space-y-3">
              <div className="p-4 rounded-lg bg-background/50 border border-border">
                <p className="text-sm font-semibold mb-2">Capacity Remaining</p>
                <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-primary to-secondary" style={{ width: '65%' }} />
                </div>
                <p className="text-xs text-muted-foreground mt-2">650 MB available for embedding</p>
              </div>
            </div>
            <button onClick={onHideSensitiveData} className="w-full mt-4 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-smooth glow-primary">
              Hide Sensitive Data
            </button>
          </div>

          <div
            className={`p-6 rounded-xl bg-gradient-to-br from-accent/10 to-secondary/10 border border-accent/30 ${
              animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{
              animation: animate ? 'slideUp 0.6s ease-out 0.85s both' : 'none',
            }}
          >
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🧹</span> Digital Hygiene Score
            </h3>
            <div className="mb-6">
              <div className="flex items-end gap-2 mb-4">
                <span className="text-4xl font-bold text-accent">87</span>
                <span className="text-xl text-muted-foreground">/100</span>
              </div>
              <p className="text-sm text-muted-foreground">Your files are well-organized and secure!</p>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-green-600">✓</span>
                <span>All critical files encrypted</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-600">✓</span>
                <span>Organized in categories</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-orange-600">⚠</span>
                <span>13% of storage unorganized</span>
              </div>
            </div>

            <button onClick={onViewRecommendations} className="w-full mt-4 px-4 py-2 rounded-lg bg-accent text-accent-foreground font-semibold hover:opacity-90 transition-smooth">
              View Recommendations
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
          <div className="space-y-3">
            {[
              { action: 'File Encrypted', file: 'Resume_2024.pdf', time: '2 hours ago' },
              { action: 'File Organized', file: 'Interview_Notes.docx', time: '1 day ago' },
              { action: 'Storage Analysis', file: 'Full Scan', time: '3 days ago' },
              { action: 'Data Hidden', file: 'Confidential_Data.png', time: '5 days ago' },
            ].map((activity, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-smooth flex items-center justify-between ${
                  animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{
                  animation: animate ? `slideUp 0.6s ease-out ${1.0 + index * 0.08}s both` : 'none',
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-sm">
                    📋
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.file}</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
