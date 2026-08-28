import React from 'react';
import { X, Bookmark, Trash2, FileText } from 'lucide-react';
import { FullResumeAnalysis } from '../types/resume';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  history: FullResumeAnalysis[];
  onSelectHistoryItem: (item: FullResumeAnalysis) => void;
  onClearHistory: () => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  history,
  onSelectHistoryItem,
  onClearHistory
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 border-l border-slate-200/80 dark:border-slate-800 h-full p-6 flex flex-col shadow-2xl relative transition-colors duration-500">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 transition-colors duration-500">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-[#0071e3] dark:text-blue-400" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight transition-colors duration-500">
              Saved Audit History ({history.length})
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 border border-slate-200/80 dark:border-slate-700/80 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* History List */}
        <div className="flex-1 overflow-y-auto py-4 space-y-3">
          {history.length === 0 ? (
            <div className="text-center py-12 text-slate-500 dark:text-slate-400 text-xs">
              No saved career audits yet. Run your first analysis!
            </div>
          ) : (
            history.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  onSelectHistoryItem(item);
                  onClose();
                }}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 hover:border-[#0071e3] dark:hover:border-blue-500 hover:bg-blue-50/30 dark:hover:bg-blue-950/30 cursor-pointer transition-all group"
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5 font-bold text-xs text-slate-900 dark:text-white group-hover:text-[#0071e3] dark:group-hover:text-blue-400">
                    <FileText className="w-3.5 h-3.5 text-[#0071e3] dark:text-blue-400" />
                    <span className="truncate max-w-[180px]">{item.fileName}</span>
                  </div>

                  <span className="text-xs font-bold text-[#0071e3] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded-full border border-blue-200/60 dark:border-blue-800/60">
                    {item.resumeScore.overallScore}/100
                  </span>
                </div>

                <p className="text-[10px] text-slate-500 dark:text-slate-400">
                  {new Date(item.analyzedAt).toLocaleDateString()} at {new Date(item.analyzedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            ))
          )}
        </div>

        {/* Clear All Footer */}
        {history.length > 0 && (
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 transition-colors duration-500">
            <button
              onClick={onClearHistory}
              className="w-full py-2.5 px-4 rounded-2xl text-xs font-bold text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100/80 dark:hover:bg-rose-900/80 border border-rose-200/80 dark:border-rose-800/80 transition-colors flex items-center justify-center gap-2"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear Saved History</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
