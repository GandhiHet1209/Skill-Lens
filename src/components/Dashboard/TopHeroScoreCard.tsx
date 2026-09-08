import React from 'react';
import { Download, Sparkles, FileText, ArrowRight, HelpCircle, Wand2 } from 'lucide-react';
import { motion } from 'motion/react';
import { FullResumeAnalysis } from '../../types/resume';
import { generateResumePdfReport } from '../../utils/pdfGenerator';
import { CountUp } from '../CountUp';
import confetti from 'canvas-confetti';

interface TopHeroScoreCardProps {
  analysis: FullResumeAnalysis;
  onReanalyze: () => void;
  onNavigateToTab: (tab: string) => void;
  onOpenMethodologyModal?: (tab?: 'skills' | 'ats' | 'overall') => void;
}

export const TopHeroScoreCard: React.FC<TopHeroScoreCardProps> = ({
  analysis,
  onNavigateToTab,
  onOpenMethodologyModal
}) => {
  const { resumeScore, fileName } = analysis;
  const score = resumeScore.overallScore;

  React.useEffect(() => {
    if (score >= 80) {
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.3 }
      });
    }
  }, [score]);

  // Color calculation based on score
  let scoreColor = '#0071e3'; // Apple blue default
  if (score < 60) scoreColor = '#e11d48'; // rose
  else if (score < 75) scoreColor = '#d97706'; // amber
  else if (score < 88) scoreColor = '#0071e3'; // blue
  else scoreColor = '#059669'; // emerald

  const ratingBgClass =
    score >= 90 ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border-emerald-200/80 dark:border-emerald-800/80' :
    score >= 80 ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 border-blue-200/80 dark:border-blue-800/80' :
    score >= 70 ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-400 border-indigo-200/80 dark:border-indigo-800/80' :
    score >= 60 ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border-amber-200/80 dark:border-amber-800/80' :
    'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-400 border-rose-200/80 dark:border-rose-800/80';

  // SVG Gauge calculations
  const radius = 64;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference - (score / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl shadow-slate-200/40 dark:shadow-none relative overflow-hidden mb-6 transition-colors duration-500"
    >
      {/* Background Accent Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-[100px] pointer-events-none transition-colors duration-500" />

      <div className="flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
        
        {/* Left: Circular Gauge & Score */}
        <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left w-full lg:w-auto">
          
          {/* Circular SVG Progress Gauge */}
          <div className="flex flex-col items-center shrink-0">
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                {/* Background Ring */}
                <circle
                  cx="72"
                  cy="72"
                  r={radius}
                  stroke="currentColor"
                  strokeWidth={strokeWidth}
                  className="text-slate-100 dark:text-slate-800 transition-colors duration-500"
                  fill="transparent"
                />
                {/* Animated Spooling Foreground Ring */}
                <motion.circle
                  cx="72"
                  cy="72"
                  r={radius}
                  stroke={scoreColor}
                  strokeWidth={strokeWidth}
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset: targetOffset }}
                  transition={{ duration: 1.4, ease: 'easeOut' }}
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>

              {/* Score Number in Center */}
              <div className="absolute flex flex-col items-center justify-center text-center">
                <CountUp
                  end={score}
                  duration={1400}
                  className="text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-none transition-colors duration-500"
                />
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest mt-1">
                  Score / 100
                </span>
              </div>
            </div>

            {/* Clean Rating Badge */}
            <div className={`mt-3 text-[11px] font-extrabold px-3.5 py-1 rounded-full uppercase tracking-wider border ${ratingBgClass}`}>
              Rating: {resumeScore.rating}
            </div>
          </div>

          {/* Score Details & Description */}
          <div className="space-y-2 flex-1">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs text-[#0071e3] dark:text-blue-400 font-extrabold tracking-wide uppercase">
                AI Intelligence Audit Complete
              </span>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight transition-colors duration-500">
              Career Profile & Competency Score
            </h2>

            <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md leading-relaxed line-clamp-2 font-normal transition-colors duration-500">
              {resumeScore.whyExplanation}
            </p>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-[11px] text-slate-500 dark:text-slate-400 pt-1">
              <div className="flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-[#0071e3] dark:text-blue-400 shrink-0" />
                <span className="truncate max-w-[180px]">{fileName}</span>
              </div>

              {onOpenMethodologyModal && (
                <button
                  onClick={() => onOpenMethodologyModal('overall')}
                  className="text-xs font-bold text-[#0071e3] dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>How is this score calculated?</span>
                </button>
              )}
            </div>
          </div>

        </div>

        {/* Right: Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full lg:w-auto shrink-0 justify-center">
          
          <button
            onClick={() => onNavigateToTab('optimized')}
            className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3.5 px-5 rounded-2xl transition-all shadow-md shadow-amber-500/20 text-xs flex items-center justify-center gap-2 hover:scale-[1.01]"
          >
            <Wand2 className="w-4 h-4 text-slate-950" />
            <span>✨ Fix & Optimize Resume</span>
            <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-950/20 font-black tracking-wider uppercase border border-slate-950/20">
              BETA
            </span>
          </button>

          <button
            onClick={() => onNavigateToTab('ats')}
            className="w-full sm:w-auto bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 text-slate-800 dark:text-slate-200 font-semibold px-4 py-3.5 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 transition-all text-xs flex items-center justify-center gap-1.5 group"
          >
            <Sparkles className="w-4 h-4 text-[#0071e3] dark:text-blue-400 group-hover:rotate-12 transition-transform" />
            <span>ATS Match</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 group-hover:translate-x-0.5 transition-transform" />
          </button>

          <button
            onClick={() => generateResumePdfReport(analysis)}
            className="w-full sm:w-auto bg-[#0071e3] hover:bg-[#0077ed] text-white font-semibold py-3.5 px-4 rounded-2xl transition-all shadow-md shadow-blue-500/20 text-xs flex items-center justify-center gap-1.5 hover:scale-[1.01]"
          >
            <Download className="w-4 h-4 text-white" />
            <span>PDF Audit</span>
          </button>

        </div>

      </div>

      {/* Sub Category Breakdown Bars */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 text-xs transition-colors duration-500">
        {Object.entries(resumeScore.categoryScores).map(([key, val], idx) => {
          const labelMap: Record<string, string> = {
            contentQuality: 'Content Depth',
            impactAndMetrics: 'Metrics & Impact',
            formattingStructure: 'Structure & Format',
            skillRelevance: 'Skill Relevance',
            brevityAndClarity: 'Clarity & Brevity'
          };
          return (
            <div key={key} className="bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 transition-colors duration-500">
              <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 mb-2 font-semibold">
                <span className="truncate">{labelMap[key] || key}</span>
                <span className="font-extrabold text-slate-900 dark:text-white ml-1">
                  <CountUp end={val} suffix="%" />
                </span>
              </div>
              <div className="w-full bg-slate-200/80 dark:bg-slate-700/80 h-1.5 rounded-full overflow-hidden">
                <motion.div
                  className="bg-[#0071e3] dark:bg-blue-400 h-full rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${val}%` }}
                  transition={{ duration: 1, delay: 0.2 + idx * 0.1, ease: 'easeOut' }}
                />
              </div>
            </div>
          );
        })}
      </div>

    </motion.div>
  );
};
