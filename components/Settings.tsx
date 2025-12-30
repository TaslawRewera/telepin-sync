
import React, { useState } from 'react';
import { AppSettings } from '../types';
import { 
  Save, Key, Layout, ToggleRight, Send, 
  Sparkles, Copy, ShieldCheck, 
  FileText, Check, AlertCircle, ListChecks, MessageSquare, Link as LinkIcon
} from 'lucide-react';

interface SettingsProps {
  settings: AppSettings;
  onUpdate: (settings: AppSettings) => void;
}

const Settings: React.FC<SettingsProps> = ({ settings, onUpdate }) => {
  const [showTgGuide, setShowTgGuide] = useState(false);
  const [showApprovalTips, setShowApprovalTips] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const privacyUrl = `${window.location.origin}${window.location.pathname}?page=privacy`;

  const handleChange = (field: keyof AppSettings, value: any) => {
    onUpdate({ ...settings, [field]: value });
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const winningDescription = `This is a personal productivity tool designed by TelePin Sync Master to manage original content workflows. The application allows me to selectively synchronize media posts from my verified Telegram channel (${settings.channelUsername || 'managed by me'}) to my Pinterest boards. The goal is to facilitate cross-platform content distribution and archive creative works in a structured visual format.`.trim();

  return (
    <div className="max-w-3xl space-y-8 pb-40">
      <header>
        <h2 className="text-3xl font-bold text-slate-900">Настройки интеграции</h2>
        <p className="text-slate-500 mt-1">Свяжите ваш Telegram канал с Pinterest.</p>
      </header>

      <div className="space-y-6">
        {/* Telegram Section */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                <Send className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800">Telegram источник</h3>
                <p className="text-xs text-slate-500">Откуда забирать посты.</p>
              </div>
            </div>
            <button onClick={() => setShowTgGuide(!showTgGuide)} className="text-xs font-semibold text-blue-600">
              {showTgGuide ? 'Скрыть' : 'Как настроить?'}
            </button>
          </div>
          {showTgGuide && (
            <div className="mb-6 p-4 bg-blue-50 rounded-xl border border-blue-100 text-sm text-blue-800 animate-in fade-in slide-in-from-top-2">
              <p className="mb-2">1. Создайте бота через <b>@BotFather</b>.</p>
              <p>2. Сделайте его <b>администратором</b> в канале.</p>
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" value={settings.channelUsername} onChange={(e) => handleChange('channelUsername', e.target.value)} placeholder="@channel_username" className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-rose-500"/>
            <input type="password" value={settings.telegramToken} onChange={(e) => handleChange('telegramToken', e.target.value)} placeholder="Bot API Token" className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-rose-500"/>
          </div>
        </div>

        {/* Pinterest Section & Approval Center */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-rose-50 rounded-xl flex items-center justify-center text-rose-600">
                <Layout className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800">Pinterest (Публикация)</h3>
                <p className="text-xs text-slate-500">Одобрение приложения.</p>
              </div>
            </div>
            <button 
              onClick={() => setShowApprovalTips(!showApprovalTips)} 
              className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 text-rose-600 rounded-lg text-xs font-bold hover:bg-rose-100 transition-colors"
            >
              <AlertCircle className="w-3.5 h-3.5" /> Pinterest Approval Center
            </button>
          </div>

          {showApprovalTips && (
            <div className="mb-6 space-y-4 animate-in fade-in slide-in-from-top-2">
              {/* Privacy Policy LINK - THIS IS THE IMPORTANT PART */}
              <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl">
                <h4 className="flex items-center gap-2 text-sm font-bold text-emerald-900 mb-2">
                  <ShieldCheck className="w-4 h-4" /> Официальная ссылка для Pinterest
                </h4>
                <p className="text-xs text-emerald-800 mb-3 leading-relaxed">
                  Pinterest требует, чтобы ссылка вела на ваш домен. Используйте эту ссылку:
                </p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 p-2.5 bg-white border border-emerald-200 rounded-lg text-[10px] font-mono truncate text-slate-500">
                    {privacyUrl}
                  </div>
                  <button 
                    onClick={() => copyToClipboard(privacyUrl, 'url')}
                    className="p-2.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
                  >
                    {copied === 'url' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Description Template */}
              <div className="p-4 bg-amber-50 border border-amber-100 rounded-xl">
                <h4 className="flex items-center gap-2 text-sm font-bold text-amber-900 mb-2">
                  <MessageSquare className="w-4 h-4" /> Что написать в App Description?
                </h4>
                <div className="relative">
                  <div className="p-3 bg-white border border-amber-200 rounded-lg text-[11px] text-slate-600 leading-relaxed pr-10 font-serif">
                    {winningDescription}
                  </div>
                  <button 
                    onClick={() => copyToClipboard(winningDescription, 'desc')}
                    className="absolute top-2 right-2 p-1.5 bg-amber-100 hover:bg-amber-200 text-amber-700 rounded-md transition-colors"
                  >
                    {copied === 'desc' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="p-4 bg-slate-900 rounded-xl text-white">
                <h4 className="flex items-center gap-2 text-sm font-bold mb-3">
                  <ListChecks className="w-4 h-4 text-emerald-400" /> Финальный чек-лист
                </h4>
                <ul className="text-xs space-y-2 text-slate-300">
                  <li className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400 mt-0.5" /> 
                    <span><b>Redirect URIs:</b> Впишите адрес вашего сайта на Netlify.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400 mt-0.5" /> 
                    <span><b>Company Name:</b> Везде пишите "TelePin Sync Master".</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase">Access Token</label>
              <div className="flex gap-2">
                <input 
                  type="password"
                  value={settings.pinterestAccessToken}
                  onChange={(e) => handleChange('pinterestAccessToken', e.target.value)}
                  placeholder="Вставьте сгенерированный токен сюда"
                  className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-rose-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Automation Controls */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
           <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600"><ToggleRight className="w-6 h-6" /></div>
              <div>
                <h4 className="font-bold text-slate-800">Авто-синхронизация</h4>
                <p className="text-xs text-slate-500">Автоматически проверять новые посты в канале.</p>
              </div>
            </div>
            <button onClick={() => handleChange('autoSync', !settings.autoSync)} className={`relative w-12 h-6 rounded-full ${settings.autoSync ? 'bg-emerald-500' : 'bg-slate-300'}`}>
              <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${settings.autoSync ? 'translate-x-6' : ''}`} />
            </button>
          </div>
        </div>

        <button className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 shadow-xl transition-all active:scale-[0.98]">
          <Save className="w-5 h-5" /> Сохранить настройки
        </button>
      </div>
    </div>
  );
};

export default Settings;
