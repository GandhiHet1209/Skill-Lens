import React from 'react';
import { Target, Award, AlignLeft, AlertTriangle, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { FullResumeAnalysis } from '../../types/resume';
import { CountUp } from '../CountUp';

interface KPIOverviewGridProps {
  analysis: FullResumeAnalysis;
  onSelectTab: (tabId: string) => void;
}

export const KPIOverviewGrid: React.FC<KPIOverviewGridProps> = ({
  analysis,
  onSelectTab
}) => {
  const { resumeData, detectedSkills, recommendations, atsAnalysis } = analysis;

  const atsScoreVal = atsAnalysis ? atsAnalysis.atsScore : 0;
  const criticalRecsCount = recommendations.filter((r) => r.type === 'critical' || r.type === 'important').length;

  const kpis = [
    {
      tabId: 'ats',
      title: 'ATS Match Score',
      value: atsAnalysis ? atsScoreVal : null,
      valueText: atsAnalysis ? `${atsScoreVal}%` : 'Add Job',
      subtitle: atsAnalysis ? `${atsAnalysis.matchedSkills.length} matched keywords` : 'Click to match against a Job Description',
      icon: Target,
      bg: 'bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border-cyan-200/80 dark:border-cyan-800/80',
      badge: atsAnalysis ? (atsScoreVal >= 80 ? 'High Compatibility' : 'Optimization Needed') : 'Job Match Engine'
    },
    {
      tabId: 'skills',
      title: 'Skills Inventory',
      value: detectedSkills.length,
      subtitle: `${new Set(detectedSkills.map((s) => s.category)).size} Skill Categories`,
      icon: Award,
      bg: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-200/80 dark:border-indigo-800/80',
      badge: 'Competency Map'
    },
    {
      tabId: 'recommendations',
      title: 'AI Recommendations',
      value: recommendations.length,
      subtitle: `${criticalRecsCount} High Priority actions`,
      icon: AlertTriangle,
      bg: 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200/80 dark:border-amber-800/80',
      badge: `${criticalRecsCount} Priority Actions`
    },
    {
      tabId: 'sections',
      title: 'Word & Read Stats',
      value: resumeData.wordCount,
      suffix: ' words',
      subtitle: `${resumeData.characterCount} chars | ~${resumeData.estimatedReadTimeMinutes} min read`,
      icon: AlignLeft,
      bg: 'bg-blue-50 dark:bg-blue-950/60 text-[#0071e3] dark:text-blue-300 border-blue-200/80 dark:border-blue-800/80',
      badge: resumeData.wordCount > 300 && resumeData.wordCount < 700 ? 'Optimal Length' : 'Check Structure'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {kpis.map((kpi, idx) => {
        const Icon = kpi.icon;
        return (
          <motion.div
            key={kpi.tabId}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            onClick={() => onSelectTab(kpi.tabId)}
            className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 cursor-pointer group relative overflow-hidden"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2.5 rounded-xl ${kpi.bg} border group-hover:scale-105 transition-transform`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60">
                {kpi.badge}
              </span>
            </div>

            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1 transition-colors duration-500">
              {kpi.title}
            </p>

            <div className="text-2xl font-black text-slate-900 dark:text-white tracking-tight mb-1 flex items-baseline gap-1 transition-colors duration-500">
              {kpi.value !== null ? (
                <>
                  <CountUp end={kpi.value} />
                  {kpi.tabId === 'ats' && '%'}
                  {kpi.suffix && <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{kpi.suffix}</span>}
                </>
              ) : (
                <span>{kpi.valueText}</span>
              )}
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 mt-2 pt-2 border-t border-slate-100 dark:border-slate-800 transition-colors duration-500">
              <span className="truncate">{kpi.subtitle}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#0071e3] dark:text-blue-400 group-hover:translate-x-1 transition-transform shrink-0" />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};
