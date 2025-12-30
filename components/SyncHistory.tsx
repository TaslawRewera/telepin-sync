
import React from 'react';
import { PinJob, TelegramPost, SyncStatus } from '../types';
import { CheckCircle2, XCircle, Loader2, ExternalLink } from 'lucide-react';

interface SyncHistoryProps {
  jobs: PinJob[];
  posts: TelegramPost[];
}

const SyncHistory: React.FC<SyncHistoryProps> = ({ jobs, posts }) => {
  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-bold text-slate-900">Sync Activity</h2>
        <p className="text-slate-500 mt-1">Monitor all automated and manual transfers.</p>
      </header>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Source Content</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Destination Board</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {jobs.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center text-slate-400 italic">
                  No sync jobs found. Start syncing from the dashboard!
                </td>
              </tr>
            ) : (
              jobs.map(job => {
                const post = posts.find(p => p.id === job.telegramPostId);
                return (
                  <tr key={job.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={post?.mediaUrl} alt="" className="w-10 h-10 rounded-lg object-cover" />
                        <div className="max-w-xs truncate font-medium text-slate-700 text-sm">
                          {post?.text || 'Untitled Post'}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 bg-slate-100 rounded-md text-xs font-medium text-slate-600 border border-slate-200">
                        {job.pinterestBoardId}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {job.status === SyncStatus.COMPLETED && (
                        <span className="flex items-center gap-1.5 text-emerald-600 text-sm font-medium">
                          <CheckCircle2 className="w-4 h-4" /> Success
                        </span>
                      )}
                      {job.status === SyncStatus.SYNCING && (
                        <span className="flex items-center gap-1.5 text-blue-600 text-sm font-medium">
                          <Loader2 className="w-4 h-4 animate-spin" /> In Progress
                        </span>
                      )}
                      {job.status === SyncStatus.FAILED && (
                        <span className="flex items-center gap-1.5 text-rose-600 text-sm font-medium">
                          <XCircle className="w-4 h-4" /> Failed
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-slate-400 hover:text-rose-600 transition-colors">
                        <ExternalLink className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SyncHistory;
