'use client';

import { useState } from 'react';
import { FileText, ImageIcon, Music, Video, Folder, Lock, Eye, Download, Share2, Trash2, Plus, Search } from 'lucide-react';

interface FileItem {
  id: number;
  name: string;
  category: 'documents' | 'images' | 'videos' | 'audio';
  size: string;
  encrypted: boolean;
  lastModified: Date;
  icon: string;
  confidential: boolean;
}

const FILES: FileItem[] = [
  {
    id: 1,
    name: 'Resume_2026_Final.pdf',
    category: 'documents',
    size: '2.4 MB',
    encrypted: true,
    lastModified: new Date(Date.now() - 86400000),
    icon: '📄',
    confidential: true,
  },
  {
    id: 2,
    name: 'Interview_Preparation.docx',
    category: 'documents',
    size: '1.8 MB',
    encrypted: false,
    lastModified: new Date(Date.now() - 172800000),
    icon: '📝',
    confidential: false,
  },
  {
    id: 3,
    name: 'Portfolio_Screenshots.zip',
    category: 'images',
    size: '45.3 MB',
    encrypted: true,
    lastModified: new Date(Date.now() - 259200000),
    icon: '🖼️',
    confidential: false,
  },
  {
    id: 4,
    name: 'Project_Demo.mp4',
    category: 'videos',
    size: '125.6 MB',
    encrypted: false,
    lastModified: new Date(Date.now() - 432000000),
    icon: '🎬',
    confidential: false,
  },
  {
    id: 5,
    name: 'Coding_Podcast.mp3',
    category: 'audio',
    size: '35.2 MB',
    encrypted: false,
    lastModified: new Date(Date.now() - 604800000),
    icon: '🎵',
    confidential: false,
  },
];

export function IntelligenceHubEnhanced() {
  const [files, setFiles] = useState<FileItem[]>(FILES);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFile, setSelectedFile] = useState<number | null>(null);
  const [showEncryptModal, setShowEncryptModal] = useState(false);

  const filteredFiles = files.filter((file) => {
    const matchCategory = selectedCategory === 'all' || file.category === selectedCategory;
    const matchSearch = file.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const totalSize = files.reduce((sum, f) => {
    const sizeNum = parseFloat(f.size);
    const unit = f.size.split(' ')[1];
    const multiplier = unit === 'KB' ? 1 : unit === 'MB' ? 1000 : 1000000;
    return sum + sizeNum * multiplier;
  }, 0);

  const formatSize = (totalSize: number) => {
    if (totalSize > 1000000) return `${(totalSize / 1000000).toFixed(1)} GB`;
    if (totalSize > 1000) return `${(totalSize / 1000).toFixed(1)} MB`;
    return `${totalSize.toFixed(1)} KB`;
  };

  const encryptedCount = files.filter(f => f.encrypted).length;
  const confidentialCount = files.filter(f => f.confidential).length;

  const hygieneScore = Math.floor((encryptedCount / files.length) * 100);

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-5xl md:text-6xl font-bold gradient-text-pink-cyan mb-6">📁 Intelligence Hub</h1>
        <p className="text-xl text-muted-foreground max-w-3xl">
          Organize your digital files securely with AI-powered categorization, encryption, and intelligent file management.
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
        <div className="bg-muted/20 border border-primary/20 rounded-xl p-6 neon-border-pink">
          <p className="text-sm text-muted-foreground">💾 Total Storage</p>
          <p className="text-3xl font-bold text-primary">{formatSize(totalSize)}</p>
          <p className="text-xs text-muted-foreground mt-2">of 50 GB used</p>
        </div>
        <div className="bg-muted/20 border border-secondary/20 rounded-xl p-6 neon-border-cyan">
          <p className="text-sm text-muted-foreground">🔐 Encrypted Files</p>
          <p className="text-3xl font-bold text-secondary">{encryptedCount}/{files.length}</p>
          <p className="text-xs text-muted-foreground mt-2">Files secured</p>
        </div>
        <div className="bg-muted/20 border border-accent/20 rounded-xl p-6 neon-border-purple">
          <p className="text-sm text-muted-foreground">🚨 Confidential</p>
          <p className="text-3xl font-bold text-accent">{confidentialCount}</p>
          <p className="text-xs text-muted-foreground mt-2">High security files</p>
        </div>
        <div className="bg-muted/20 border border-secondary/20 rounded-xl p-6">
          <p className="text-sm text-muted-foreground">🧠 Hygiene Score</p>
          <div className="flex items-baseline gap-2">
            <p className="text-3xl font-bold text-secondary">{hygieneScore}%</p>
            <span className="text-xs px-2 py-1 bg-green-900/20 text-green-300 rounded">Good</span>
          </div>
        </div>
      </div>

      {/* Storage Breakdown */}
      <div className="mb-12 bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 rounded-2xl p-8 neon-border-gradient">
        <h2 className="text-2xl font-bold gradient-text-pink-cyan mb-6">📊 Storage Breakdown</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Category Breakdown */}
          <div className="space-y-4">
            {[
              { category: 'Documents', icon: '📄', size: '12.2', percent: 24 },
              { category: 'Images', icon: '🖼️', size: '28.5', percent: 57 },
              { category: 'Videos', icon: '🎬', size: '15.3', percent: 31 },
              { category: 'Audio', icon: '🎵', size: '8.9', percent: 18 },
            ].map((cat, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold flex items-center gap-2">
                    <span className="text-2xl">{cat.icon}</span>
                    {cat.category}
                  </span>
                  <span className="text-sm text-muted-foreground">{cat.size} MB</span>
                </div>
                <div className="w-full bg-muted/50 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                    style={{ width: `${Math.min(cat.percent, 100)}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Recommendations */}
          <div className="bg-muted/30 border border-secondary/20 rounded-xl p-6">
            <h3 className="font-bold text-lg gradient-text-pink-cyan mb-4">💡 Recommendations</h3>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-primary">✓</span>
                <span className="text-sm text-foreground">Enable encryption on sensitive resume files</span>
              </li>
              <li className="flex gap-3">
                <span className="text-secondary">✓</span>
                <span className="text-sm text-foreground">Archive old project videos to save space</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent">→</span>
                <span className="text-sm text-foreground">Create backup of confidential documents</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary">✓</span>
                <span className="text-sm text-foreground">Organize files into categories for better access</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Files Section */}
      <h2 className="text-3xl font-bold gradient-text-pink-cyan mb-6">📚 Your Files</h2>

      {/* Search and Filter */}
      <div className="mb-8 space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-3.5 text-muted-foreground" size={20} />
          <input
            type="text"
            placeholder="🔍 Search files..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-muted/50 border border-primary/20 rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {['all', 'documents', 'images', 'videos', 'audio'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-primary to-secondary text-white glow-pink'
                  : 'bg-muted/30 border border-primary/20 text-foreground hover:border-primary/50'
              }`}
            >
              {cat === 'all' ? '📁 All' : cat === 'documents' ? '📄 Documents' : cat === 'images' ? '🖼️ Images' : cat === 'videos' ? '🎬 Videos' : '🎵 Audio'}
            </button>
          ))}
        </div>
      </div>

      {/* Files Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {/* Upload Card */}
        <div className="bg-muted/20 border-2 border-dashed border-primary/30 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer hover:border-primary/60 hover:bg-muted/30 transition-all group">
          <Plus className="text-primary mb-3 group-hover:scale-110 transition-transform" size={40} />
          <p className="font-semibold text-foreground group-hover:text-primary transition-colors">Add New File</p>
          <p className="text-xs text-muted-foreground mt-2">Drag or click to upload</p>
        </div>

        {/* File Items */}
        {filteredFiles.map((file) => (
          <div
            key={file.id}
            className="group bg-muted/20 border border-primary/20 rounded-2xl p-6 hover:border-primary/50 transition-all hover:scale-105 neon-border-gradient cursor-pointer"
            onClick={() => setSelectedFile(file.id)}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="text-5xl">{file.icon}</div>
              <div className="flex gap-2">
                {file.encrypted && (
                  <div className="px-2 py-1 bg-primary/20 text-primary rounded text-xs font-semibold flex items-center gap-1">
                    <Lock size={12} /> Encrypted
                  </div>
                )}
                {file.confidential && (
                  <div className="px-2 py-1 bg-red-900/20 text-red-300 rounded text-xs font-semibold">
                    🚨 Confidential
                  </div>
                )}
              </div>
            </div>

            {/* File Info */}
            <h3 className="font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
              {file.name}
            </h3>

            <p className="text-sm text-muted-foreground mb-4 flex items-center gap-2">
              📦 {file.size} • 📅 {file.lastModified.toLocaleDateString()}
            </p>

            {/* Actions */}
            <div className="flex gap-2">
              <button className="flex-1 px-3 py-2 bg-muted/50 border border-secondary/30 text-secondary rounded-lg hover:bg-muted/70 transition-all text-sm font-semibold flex items-center justify-center gap-1">
                <Download size={16} /> Download
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (!file.encrypted) {
                    setShowEncryptModal(true);
                    setSelectedFile(file.id);
                  }
                }}
                className="flex-1 px-3 py-2 bg-muted/50 border border-primary/30 text-primary rounded-lg hover:bg-muted/70 transition-all text-sm font-semibold flex items-center justify-center gap-1"
              >
                <Lock size={16} /> {file.encrypted ? 'Encrypted' : 'Encrypt'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <h2 className="text-3xl font-bold gradient-text-pink-cyan mb-6">📋 Recent Activity</h2>
      <div className="space-y-3 bg-muted/20 border border-primary/20 rounded-2xl p-6">
        {[
          { action: 'Uploaded', file: 'Resume_2026_Final.pdf', time: '2 hours ago', icon: '📤' },
          { action: 'Encrypted', file: 'Portfolio_Screenshots.zip', time: '5 hours ago', icon: '🔐' },
          { action: 'Downloaded', file: 'Interview_Preparation.docx', time: '1 day ago', icon: '📥' },
          { action: 'Modified', file: 'Project_Demo.mp4', time: '3 days ago', icon: '✏️' },
          { action: 'Backed Up', file: 'All files', time: '1 week ago', icon: '💾' },
        ].map((activity, i) => (
          <div key={i} className="flex items-center justify-between pb-3 border-b border-primary/10 last:border-0">
            <div className="flex items-center gap-4 flex-1">
              <span className="text-2xl">{activity.icon}</span>
              <div>
                <p className="font-semibold text-foreground">{activity.action}</p>
                <p className="text-sm text-muted-foreground">{activity.file}</p>
              </div>
            </div>
            <span className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</span>
          </div>
        ))}
      </div>

      {/* Encryption Modal */}
      {showEncryptModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-background border border-primary/30 rounded-2xl p-8 max-w-md w-full neon-border-gradient">
            <h2 className="text-2xl font-bold gradient-text-pink-cyan mb-4">🔐 Encrypt File</h2>
            <p className="text-muted-foreground mb-6">Add AES-256 encryption to protect sensitive data</p>

            <div className="space-y-4 mb-6">
              <input
                type="password"
                placeholder="Create encryption password"
                className="w-full px-4 py-2 bg-muted/50 border border-primary/20 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50"
              />
              <input
                type="password"
                placeholder="Confirm password"
                className="w-full px-4 py-2 bg-muted/50 border border-primary/20 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50"
              />
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setShowEncryptModal(false)}
                className="flex-1 px-4 py-2 bg-muted/50 border border-secondary/30 text-secondary rounded-lg hover:bg-muted/70 transition-all font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowEncryptModal(false);
                  alert('✅ File encrypted successfully!');
                }}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg hover:scale-105 transition-transform font-semibold glow-pink"
              >
                Encrypt File
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
