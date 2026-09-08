import React, { useState } from 'react';
import { Sparkles, AlertOctagon, AlertTriangle, ChevronDown, ChevronUp, CheckCircle2, Copy, Check, Wand2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AIRecommendation } from '../../types/resume';

interface RecommendationsListProps {
  recommendations: AIRecommendation[];
  onNavigateToOptimized?: () => void;
}

export const RecommendationsList: React.FC<RecommendationsListProps> = ({
  recommendations,
  onNavigateToOptimized
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(recommendations[0]?.id || null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div id="recommendations-section" className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-xs mb-8 transition-colors duration-500">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100 dark:border-slate-800 transition-colors duration-500">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#0071e3] dark:text-blue-400" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight transition-colors duration-500">
              Actionable AI Recommendations
            </h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 transition-colors duration-500">
            Personalized suggestions to maximize recruiter impact and ATS interview callback rate.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {onNavigateToOptimized && (
            <button
              onClick={onNavigateToOptimized}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-sm shadow-amber-500/20 flex items-center gap-1.5"
            >
              <Wand2 className="w-3.5 h-3.5" />
              <span>⚡ Auto-Apply All Fixes</span>
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-950/20 font-black tracking-wider uppercase border border-slate-950/20">
                BETA
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}

          <span className="text-xs font-bold text-[#0071e3] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 border border-blue-200/60 dark:border-blue-800/60 px-3 py-1 rounded-full">
            {recommendations.length} Recommendations
          </span>
        </div>
      </div>

      {/* Auto-Apply Banner */}
      {onNavigateToOptimized && (
        <div className="bg-linear-to-r from-blue-50 to-indigo-50 dark:from-blue-950/40 dark:to-indigo-950/40 border border-blue-200/80 dark:border-blue-800/80 rounded-2xl p-4 sm:p-5 mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-blue-600 text-white shrink-0 mt-0.5">
              <Wand2 className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Don't Want to Manually Edit Everything?
                </h4>
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-700 dark:text-amber-300 font-black tracking-wider uppercase border border-amber-500/30">
                  BETA
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                Our AI optimization engine can automatically implement these fixes, metrics, and verb upgrades directly into your resume template.
              </p>
            </div>
          </div>

          <button
            onClick={onNavigateToOptimized}
            className="w-full sm:w-auto bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-md shadow-blue-500/20 shrink-0 flex items-center justify-center gap-1.5"
          >
            <span>View Optimized Resume</span>
            <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/20 text-white font-black tracking-wider uppercase">
              BETA
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Cards List */}
      <div className="space-y-4">
        {recommendations.map((rec, idx) => {
          const isExpanded = expandedId === rec.id;

          const typeBadge =
            rec.type === 'critical'
              ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-400 border-rose-200/80 dark:border-rose-800/80'
              : rec.type === 'important'
              ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border-amber-200/80 dark:border-amber-800/80'
              : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border-emerald-200/80 dark:border-emerald-800/80';

          const TypeIcon =
            rec.type === 'critical'
              ? AlertOctagon
              : rec.type === 'important'
              ? AlertTriangle
              : Sparkles;

          return (
            <motion.div
              key={rec.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70 hover:border-blue-400 dark:hover:border-blue-500 rounded-2xl overflow-hidden transition-all shadow-2xs"
            >
              {/* Card Header Bar */}
              <div
                onClick={() => toggleExpand(rec.id)}
                className="p-4 sm:p-5 flex items-center justify-between cursor-pointer select-none gap-4"
              >
                <div className="flex items-start sm:items-center gap-3">
                  <div className={`p-2.5 rounded-xl border shrink-0 ${typeBadge}`}>
                    <TypeIcon className="w-4 h-4" />
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${typeBadge}`}>
                        {rec.type}
                      </span>
                      <span className="text-[10px] font-bold text-[#0071e3] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded-full border border-blue-200/60 dark:border-blue-800/60">
                        {rec.expectedImprovement}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight transition-colors duration-500">
                      {rec.title}
                    </h4>
                  </div>
                </div>

                <button className="text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 p-1">
                  {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </button>
              </div>

              {/* Expandable Content */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-5 pb-5 pt-2 border-t border-slate-200/60 dark:border-slate-700/60 space-y-4"
                  >
                    {/* Explanation */}
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-normal transition-colors duration-500">
                      {rec.explanation}
                    </p>

                    {/* Actionable Steps List */}
                    {rec.actionableSteps && rec.actionableSteps.length > 0 && (
                      <div className="bg-blue-50/50 dark:bg-blue-950/30 border border-blue-200/60 dark:border-blue-800/60 rounded-xl p-3.5 space-y-2">
                        <p className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                          Actionable Next Steps:
                        </p>
                        <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                          {rec.actionableSteps.map((step, sIdx) => (
                            <li key={sIdx} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#0071e3] dark:text-blue-400 shrink-0 mt-0.5" />
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Example Before vs After */}
                    {rec.exampleBeforeAfter && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                        {/* Before */}
                        <div className="bg-rose-50/60 dark:bg-rose-950/30 border border-rose-200/80 dark:border-rose-800/80 rounded-xl p-3">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400 block mb-1">
                            Before (Weak Impact)
                          </span>
                          <p className="text-xs text-slate-600 dark:text-slate-400 italic">
                            "{rec.exampleBeforeAfter.before}"
                          </p>
                        </div>

                        {/* After */}
                        <div className="bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/80 rounded-xl p-3 relative group">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
                              After (AI Optimized)
                            </span>
                            <button
                              onClick={() => handleCopyText(rec.exampleBeforeAfter!.after, rec.id)}
                              className="text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 p-1 rounded transition-colors"
                              title="Copy bullet point"
                            >
                              {copiedId === rec.id ? (
                                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                              ) : (
                                <Copy className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                              )}
                            </button>
                          </div>
                          <p className="text-xs text-emerald-900 dark:text-emerald-200 font-semibold">
                            "{rec.exampleBeforeAfter.after}"
                          </p>
                        </div>
                      </div>
                    )}

                  </motion.div>
                )}
              </AnimatePresence>

            </motion.div>
          );
        })}
      </div>

    </div>
  );
};
