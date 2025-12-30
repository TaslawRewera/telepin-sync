
import React, { useState, useEffect } from 'react';
import { SyncStatus, TelegramPost, PinJob, AppSettings } from './types';
import Dashboard from './components/Dashboard';
import Settings from './components/Settings';
import SyncHistory from './components/SyncHistory';
import PrivacyPolicy from './components/PrivacyPolicy';
import { LayoutDashboard, History, Settings as SettingsIcon, Zap, Shield } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'history' | 'settings'>('dashboard');
  
  // Проверка, не запрашивает ли пользователь (или робот Pinterest) страницу политики
  const urlParams = new URLSearchParams(window.location.search);
  const isPrivacyPage = urlParams.get('page') === 'privacy';

  const [settings, setSettings] = useState<AppSettings>({
    telegramToken: '',
    channelUsername: '@travel_daily',
    pinterestAccessToken: '',
    autoSync: true,
    aiOptimization: true
  });

  const [posts] = useState<TelegramPost[]>([
    {
      id: '1',
      text: 'Exploring the hidden gems of Tuscany this morning! 🍷🇮🇹 #travel #italy',
      mediaUrl: 'https://picsum.photos/seed/tuscany/600/800',
      timestamp: new Date().toISOString()
    }
  ]);

  const [jobs, setJobs] = useState<PinJob[]>([]);

  if (isPrivacyPage) {
    return <PrivacyPolicy settings={settings} />;
  }

  const handleSync = (postId: string) => {
    const newJob: PinJob = {
      id: Math.random().toString(36).substr(2, 9),
      telegramPostId: postId,
      pinterestBoardId: 'travel-inspiration',
      status: SyncStatus.SYNCING
    };
    setJobs(prev => [newJob, ...prev]);
    setTimeout(() => {
      setJobs(prev => prev.map(j => 
        j.id === newJob.id ? { ...j, status: SyncStatus.COMPLETED } : j
      ));
    }, 3000);
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-6">
          <div className="flex items-center gap-2 text-rose-600 mb-8">
            <Zap className="w-8 h-8 fill-current" />
            <h1 className="text-xl font-bold tracking-tight text-slate-800">TelePin</h1>
          </div>
          
          <nav className="space-y-1">
            <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors ${activeTab === 'dashboard' ? 'bg-rose-50 text-rose-600' : 'text-slate-600 hover:bg-slate-50'}`}>
              <LayoutDashboard className="w-5 h-5" /> Dashboard
            </button>
            <button onClick={() => setActiveTab('history')} className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors ${activeTab === 'history' ? 'bg-rose-50 text-rose-600' : 'text-slate-600 hover:bg-slate-50'}`}>
              <History className="w-5 h-5" /> Sync History
            </button>
            <button onClick={() => setActiveTab('settings')} className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors ${activeTab === 'settings' ? 'bg-rose-50 text-rose-600' : 'text-slate-600 hover:bg-slate-50'}`}>
              <SettingsIcon className="w-5 h-5" /> Settings
            </button>
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-slate-100">
          <a 
            href="?page=privacy" 
            target="_blank" 
            className="flex items-center gap-2 text-xs text-slate-400 hover:text-rose-600 transition-colors"
          >
            <Shield className="w-3.5 h-3.5" /> Privacy Policy
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-5xl mx-auto">
          {activeTab === 'dashboard' && <Dashboard posts={posts} onSync={handleSync} settings={settings} />}
          {activeTab === 'history' && <SyncHistory jobs={jobs} posts={posts} />}
          {activeTab === 'settings' && <Settings settings={settings} onUpdate={setSettings} />}
        </div>
      </main>
    </div>
  );
};

export default App;
