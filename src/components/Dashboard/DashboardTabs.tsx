import React from 'react';
import { LayoutDashboard, Award, Target, Sparkles, FileText, Wand2 } from 'lucide-react';
import { motion } from 'motion/react';

export interface TabOption {
  id: string;
  label: string;
  icon: React.ElementType;
  badge?: string | number;
  isSpecial?: boolean;
  isBeta?: boolean;
}

interface DashboardTabsProps {
  activeTab: string;
  onChangeTab: (tabId: string) => void;
  skillsCount?: number;
  atsScore?: number;
  recsCount?: number;
  optimizedScore?: number;
}

export const DashboardTabs: React.FC<DashboardTabsProps> = ({
  activeTab,
  onChangeTab,
  skillsCount,
  atsScore,
  recsCount,
  optimizedScore
}) => {
  const tabs: TabOption[] = [
    { id: 'overview', label: 'Executive Overview', icon: LayoutDashboard },
    { id: 'optimized', label: 'Optimized Resume', icon: Wand2, badge: optimizedScore ? `${optimizedScore}% ATS` : '✨ Auto-Fix', isSpecial: true, isBeta: true },
    { id: 'recommendations', label: 'AI Recommendations', icon: Sparkles, badge: recsCount },
    { id: 'ats', label: 'ATS Job Match', icon: Target, badge: atsScore ? `${atsScore}%` : undefined },
    { id: 'skills', label: 'Skill Intelligence', icon: Award, badge: skillsCount },
    { id: 'sections', label: 'Parsed Sections', icon: FileText },
  ];

  return (
    <div className="flex items-center gap-1.5 overflow-x-auto p-1.5 bg-slate-200/70 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl backdrop-blur-md mb-6 no-scrollbar transition-colors duration-500">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => onChangeTab(tab.id)}
            className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap select-none ${
              isActive
                ? 'text-slate-900 dark:text-white font-bold'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-700/50'
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="activeTabBadge"
                className="absolute inset-0 bg-white dark:bg-slate-900 rounded-xl shadow-xs border border-slate-200/80 dark:border-slate-700/80"
                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
              />
            )}

            <span className="relative z-10 flex items-center gap-2">
              <Icon className={`w-4 h-4 ${
                isActive 
                  ? tab.isSpecial ? 'text-amber-500 dark:text-amber-400' : 'text-[#0071e3] dark:text-blue-400' 
                  : tab.isSpecial ? 'text-amber-500 dark:text-amber-400' : 'text-slate-500 dark:text-slate-400'
              }`} />
              <span>{tab.label}</span>

              {tab.isBeta && (
                <span className="text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/40">
                  BETA
                </span>
              )}

              {tab.badge !== undefined && (
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold ${
                    tab.isSpecial
                      ? 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700'
                      : isActive
                      ? 'bg-blue-50 dark:bg-blue-950/80 text-[#0071e3] dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/60'
                      : 'bg-slate-300/50 dark:bg-slate-700/80 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
};
