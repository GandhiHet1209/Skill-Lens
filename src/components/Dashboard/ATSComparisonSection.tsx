import React, { useState } from 'react';
import { Target, CheckCircle2, XCircle, AlertCircle, RefreshCw, Zap, HelpCircle, Wand2, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ATSAnalysis } from '../../types/resume';
import { SAMPLE_JOB_DESCRIPTIONS } from '../../utils/sampleData';

interface ATSComparisonSectionProps {
  atsAnalysis?: ATSAnalysis;
  onUpdateJobDescription: (jd: string) => void;
  isAnalyzing: boolean;
  onOpenMethodologyModal?: (tab?: 'skills' | 'ats' | 'overall') => void;
  onNavigateToOptimized?: () => void;
}

export const ATSComparisonSection: React.FC<ATSComparisonSectionProps> = ({
  atsAnalysis,
  onUpdateJobDescription,
  isAnalyzing,
  onOpenMethodologyModal,
  onNavigateToOptimized
}) => {
  const [jdText, setJdText] = useState(atsAnalysis?.jobDescription || '');
  const [showJdEditor, setShowJdEditor] = useState(!atsAnalysis);

  const handleRunAtsCheck = () => {
    if (jdText.trim().length > 10) {
      onUpdateJobDescription(jdText);
    }
  };

  return (
    <div id="ats-section" className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-xs mb-8 transition-colors duration-500">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100 dark:border-slate-800 transition-colors duration-500">
        <div>
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-[#0071e3] dark:text-blue-400" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight transition-colors duration-500">
              ATS Job Compatibility Engine
            </h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 transition-colors duration-500">
            Compare profile keyword density against specific job description requirements.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onOpenMethodologyModal && (
            <button
              onClick={() => onOpenMethodologyModal('ats')}
              className="text-xs font-semibold px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5 text-[#0071e3] dark:text-blue-400" />
              <span>Score Methodology</span>
            </button>
          )}

          <button
            onClick={() => setShowJdEditor(!showJdEditor)}
            className="text-xs font-semibold px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80 transition-colors"
          >
            {showJdEditor ? 'Hide Job Editor' : 'Update Job Description'}
          </button>
        </div>
      </div>

      {/* Editor Drawer */}
      {showJdEditor && (
        <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl p-4 mb-6 space-y-3 transition-colors duration-500">
          <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300 font-semibold">
            <span>Paste Target Job Description</span>
            <button
              onClick={() => setJdText(SAMPLE_JOB_DESCRIPTIONS.fullStack)}
              className="text-[#0071e3] dark:text-blue-400 hover:underline"
            >
              Insert Senior Full Stack Role
            </button>
          </div>

          <textarea
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            placeholder="Paste complete job description requirements here..."
            rows={4}
            className="w-full bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/80 rounded-xl p-3 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#0071e3] font-sans transition-colors duration-500"
          />

          <button
            onClick={handleRunAtsCheck}
            disabled={isAnalyzing || !jdText.trim()}
            className="px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-[#0071e3] hover:bg-[#0077ed] disabled:opacity-50 transition-all flex items-center gap-2 shadow-xs"
          >
            {isAnalyzing ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Zap className="w-3.5 h-3.5" />
            )}
            <span>Calculate ATS Compatibility Score</span>
          </button>
        </div>
      )}

      {/* ATS Results View */}
      {atsAnalysis ? (
        <div className="space-y-6">
          
          {/* Top Score & Density KPIs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70 rounded-2xl p-4 text-center transition-colors duration-500">
              <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold tracking-wider mb-1">ATS Match Score</p>
              <p className="text-3xl font-black text-[#0071e3] dark:text-blue-400">{atsAnalysis.atsScore}%</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">High Compatibility Threshold</p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70 rounded-2xl p-4 text-center transition-colors duration-500">
              <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold tracking-wider mb-1">Keyword Similarity</p>
              <p className="text-3xl font-black text-indigo-600 dark:text-indigo-400">{atsAnalysis.similarityPercentage}%</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">Vector Cosine Similarity</p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70 rounded-2xl p-4 text-center transition-colors duration-500">
              <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold tracking-wider mb-1">Formatting Score</p>
              <p className="text-3xl font-black text-emerald-600 dark:text-emerald-400">{atsAnalysis.formattingCompatibility}%</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">Parsing Safety Standard</p>
            </div>

          </div>

          {/* Matched vs Missing Skills */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Matched Skills */}
            <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70 rounded-2xl p-5 transition-colors duration-500">
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Matched Skills & Keywords ({atsAnalysis.matchedSkills.length})
                </h4>
              </div>

              <div className="flex flex-wrap gap-2">
                {atsAnalysis.matchedSkills.map((skill, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: idx * 0.03 }}
                    className="px-3 py-1.5 bg-blue-50 dark:bg-blue-950/60 border border-blue-200/60 dark:border-blue-800/60 text-[#0071e3] dark:text-blue-300 rounded-lg text-xs font-semibold"
                  >
                    ✓ {skill}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Missing Skills */}
            <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70 rounded-2xl p-5 transition-colors duration-500">
              <div className="flex items-center gap-2 mb-3">
                <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                <h4 className="text-xs font-bold text-rose-700 dark:text-rose-400 uppercase tracking-widest">
                  Missing Skills (ATS Warning) ({atsAnalysis.missingSkills.length})
                </h4>
              </div>

              {atsAnalysis.missingSkills.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {atsAnalysis.missingSkills.map((skill, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: idx * 0.03 }}
                      className="px-3 py-1.5 bg-rose-50 dark:bg-rose-950/60 border border-rose-200/60 dark:border-rose-800/60 text-rose-700 dark:text-rose-300 rounded-lg text-xs font-semibold"
                    >
                      + {skill}
                    </motion.span>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                  Outstanding! Zero critical keyword gaps detected for this role.
                </p>
              )}
            </div>

          </div>

          {/* Visual Explanation & CTA */}
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70 text-xs text-slate-700 dark:text-slate-300 leading-relaxed transition-colors duration-500 space-y-3">
            <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-[#0071e3] dark:text-blue-400" />
              <span>ATS Analysis & Recommendation Summary</span>
            </p>
            <p>{atsAnalysis.visualExplanation}</p>

            {onNavigateToOptimized && (
              <div className="pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Ready to incorporate these missing skills and close the {atsAnalysis.missingSkills.length} keyword gaps automatically?
                </span>
                <button
                  onClick={onNavigateToOptimized}
                  className="bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-all shadow-xs flex items-center gap-1.5 shrink-0"
                >
                  <Wand2 className="w-3.5 h-3.5" />
                  <span>Generate ATS-Optimized Resume</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/20 text-white font-black tracking-wider uppercase">
                    BETA
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

        </div>
      ) : (
        <div className="text-center py-8 text-xs text-slate-500 dark:text-slate-400">
          <p className="font-bold text-slate-800 dark:text-slate-200 mb-2">No Job Description Provided</p>
          <p className="max-w-md mx-auto mb-4 text-slate-500 dark:text-slate-400">
            Paste a job description above to unlock target ATS score comparison, keyword gaps, and role-specific optimization tips.
          </p>
          <button
            onClick={() => setShowJdEditor(true)}
            className="px-5 py-2.5 rounded-xl bg-[#0071e3] text-white font-bold hover:bg-[#0077ed] transition-colors shadow-xs"
          >
            Add Job Description Now
          </button>
        </div>
      )}

    </div>
  );
};
