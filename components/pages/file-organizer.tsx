'use client';

import { useState } from 'react';
import { ArrowLeft, Upload, Trash2, Lock, Download, Share2, Filter } from 'lucide-react';

interface FileOrganizerPageProps {
  onBack: () => void;
}

const INITIAL_FILES = [
  { id: 1, name: 'Resume_2025.pdf', size: '2.4 MB', category: 'Career', encrypted: true, modified: '2 days ago' },
  { id: 2, name: 'Project_Proposal.docx', size: '1.8 MB', category: 'Projects', encrypted: false, modified: '5 days ago' },
  { id: 3, name: 'React_Course_Notes.txt', size: '840 KB', category: 'Learning', encrypted: false, modified: '1 week ago' },
  { id: 4, name: 'System_Design.pdf', size: '3.2 MB', category: 'Learning', encrypted: true, modified: '3 days ago' },
  { id: 5, name: 'Interview_Prep.md', size: '1.2 MB', category: 'Career', encrypted: true, modified: '4 days ago' },
  { id: 6, name: 'Personal_Notes.txt', size: '520 KB', category: 'Personal', encrypted: false, modified: '1 day ago' },
];

export function FileOrganizerPage({ onBack }: FileOrganizerPageProps) {
  const [files, setFiles] = useState(INITIAL_FILES);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [uploadOpen, setUploadOpen] = useState(false);
  const [newFileName, setNewFileName] = useState('');
  const [organizingInProgress, setOrganizingInProgress] = useState(false);

  const categories = ['All', 'Career', 'Projects', 'Learning', 'Personal'];

  const filteredFiles = selectedCategory === 'All' ? files : files.filter((f) => f.category === selectedCategory);

  const handleAutoOrganize = () => {
    setOrganizingInProgress(true);
    setTimeout(() => {
      setOrganizingInProgress(false);
      alert('✓ Files automatically organized by category and type!');
    }, 2000);
  };

  const handleEncryptAll = () => {
    setFiles(files.map((f) => ({ ...f, encrypted: true })));
    alert('✓ All files encrypted with AES-256 encryption!');
  };

  const handleUploadFile = () => {
    if (newFileName.trim()) {
      const newFile = {
        id: files.length + 1,
        name: newFileName,
        size: `${Math.floor(Math.random() * 5000)} KB`,
        category: 'Personal',
        encrypted: false,
        modified: 'just now',
      };
      setFiles([newFile, ...files]);
      setNewFileName('');
      setUploadOpen(false);
    }
  };

  const handleDeleteFile = (id: number) => {
    setFiles(files.filter((f) => f.id !== id));
  };

  const handleEncryptFile = (id: number) => {
    setFiles(files.map((f) => (f.id === id ? { ...f, encrypted: true } : f)));
  };

  const totalSize = files.reduce((sum, f) => sum + parseInt(f.size), 0);
  const encryptedCount = files.filter((f) => f.encrypted).length;

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <button
        onClick={onBack}
        className="flex items-center gap-2 mb-8 text-foreground hover:text-primary transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Intelligence Hub
      </button>

      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold gradient-text-pink-cyan mb-4">
            Smart File Organizer
          </h1>
          <p className="text-muted-foreground text-lg">
            Manage, organize, and protect your files with AI-powered tools
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="bg-card border border-border rounded-xl p-6 neon-border-pink">
            <div className="text-3xl font-bold gradient-text-pink-cyan mb-2">{files.length}</div>
            <p className="text-muted-foreground">Total Files</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 neon-border-cyan">
            <div className="text-3xl font-bold text-secondary mb-2">{encryptedCount}</div>
            <p className="text-muted-foreground">Encrypted Files</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 neon-border-purple">
            <div className="text-3xl font-bold text-accent mb-2">219.3 GB</div>
            <p className="text-muted-foreground">Storage Used</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          <button
            onClick={handleAutoOrganize}
            disabled={organizingInProgress}
            className="bg-card border border-border hover:border-primary rounded-lg p-4 text-center transition-all hover:scale-105 disabled:opacity-50"
          >
            <div className="text-2xl mb-2">📁</div>
            <p className="text-sm font-semibold text-foreground">
              {organizingInProgress ? 'Organizing...' : 'Auto-Organize'}
            </p>
          </button>
          <button
            onClick={handleEncryptAll}
            className="bg-card border border-border hover:border-primary rounded-lg p-4 text-center transition-all hover:scale-105"
          >
            <div className="text-2xl mb-2">🔐</div>
            <p className="text-sm font-semibold text-foreground">Encrypt All</p>
          </button>
          <button
            onClick={() => alert('Report generated successfully!')}
            className="bg-card border border-border hover:border-primary rounded-lg p-4 text-center transition-all hover:scale-105"
          >
            <div className="text-2xl mb-2">📊</div>
            <p className="text-sm font-semibold text-foreground">Generate Report</p>
          </button>
          <button
            onClick={() => setUploadOpen(true)}
            className="bg-primary hover:bg-primary/90 text-black rounded-lg p-4 text-center transition-all hover:scale-105 glow-pink"
          >
            <div className="text-2xl mb-2">➕</div>
            <p className="text-sm font-semibold">Upload File</p>
          </button>
        </div>

        {uploadOpen && (
          <div className="bg-card border border-border rounded-2xl p-6 mb-8 neon-border-cyan">
            <h3 className="text-lg font-bold text-foreground mb-4">Upload New File</h3>
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Enter file name..."
                value={newFileName}
                onChange={(e) => setNewFileName(e.target.value)}
                className="flex-1 bg-muted/30 border border-border rounded-lg px-4 py-2 text-foreground placeholder-muted-foreground focus:outline-none focus:border-secondary"
              />
              <button
                onClick={handleUploadFile}
                className="bg-primary hover:bg-primary/90 text-black font-semibold px-6 py-2 rounded-lg transition-all glow-pink"
              >
                Upload
              </button>
              <button
                onClick={() => setUploadOpen(false)}
                className="bg-muted/30 hover:bg-muted border border-border text-foreground font-semibold px-6 py-2 rounded-lg transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full font-semibold whitespace-nowrap transition-all ${
                selectedCategory === category
                  ? 'bg-primary text-black glow-pink'
                  : 'bg-muted/30 text-foreground hover:bg-muted border border-border'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="bg-card border border-border rounded-2xl overflow-hidden neon-border-pink">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">File Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Size</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Category</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Modified</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredFiles.map((file) => (
                  <tr key={file.id} className="hover:bg-muted/10 transition-colors">
                    <td className="px-6 py-4 text-foreground">{file.name}</td>
                    <td className="px-6 py-4 text-muted-foreground">{file.size}</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-secondary/20 text-secondary text-xs font-semibold rounded-full">
                        {file.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {file.encrypted ? (
                        <span className="inline-flex items-center gap-1 text-green-400 text-sm font-semibold">
                          <Lock className="w-4 h-4" /> Encrypted
                        </span>
                      ) : (
                        <span className="text-muted-foreground text-sm">Public</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-muted-foreground text-sm">{file.modified}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => alert('File downloaded: ' + file.name)}
                          className="p-2 hover:bg-muted rounded-lg transition-colors text-cyan-400"
                          title="Download"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        {!file.encrypted && (
                          <button
                            onClick={() => handleEncryptFile(file.id)}
                            className="p-2 hover:bg-muted rounded-lg transition-colors text-yellow-400"
                            title="Encrypt"
                          >
                            <Lock className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => alert('Share link generated for ' + file.name)}
                          className="p-2 hover:bg-muted rounded-lg transition-colors text-primary"
                          title="Share"
                        >
                          <Share2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteFile(file.id)}
                          className="p-2 hover:bg-muted rounded-lg transition-colors text-red-500"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={onBack}
            className="bg-secondary hover:bg-secondary/90 text-black font-semibold py-3 px-8 rounded-lg transition-all glow-cyan hover:scale-105"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
