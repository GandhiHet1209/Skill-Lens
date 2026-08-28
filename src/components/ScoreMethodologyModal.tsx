import React, { useState } from 'react';
import { X, HelpCircle, CheckCircle2, Award, Target, BarChart3, Info, BookOpen, ChevronRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ScoreMethodologyModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: 'skills' | 'ats' | 'overall';
}

export const ScoreMethodologyModal: React.FC<ScoreMethodologyModalProps> = ({
  isOpen,
  onClose,
  defaultTab = 'skills'
}) => {
  const [activeTab, setActiveTab] = useState<'skills' | 'ats' | 'overall'>(defaultTab);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-900/60 backdrop-blur-md">
        
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden z-10 my-8 transition-colors duration-500"
        >
          {/* Header */}
          <div className="p-6 sm:p-8 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-blue-50 dark:bg-blue-950/80 text-[#0071e3] dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/60">
                  Transparency & Scientific Benchmark
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-[#0071e3] dark:text-blue-400 shrink-0" />
                Score Calculation Methodology
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Detailed benchmark source and algorithmic evaluation criteria behind all Skill-Lens percentages.
              </p>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-slate-100 dark:border-slate-800 px-6 pt-4 gap-2 overflow-x-auto">
            <button
              onClick={() => setActiveTab('skills')}
              className={`pb-3 px-3 text-xs font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                activeTab === 'skills'
                  ? 'border-[#0071e3] text-[#0071e3] dark:text-blue-400'
                  : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Skill Scores (e.g., Python 90%)</span>
            </button>

            <button
              onClick={() => setActiveTab('ats')}
              className={`pb-3 px-3 text-xs font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                activeTab === 'ats'
                  ? 'border-[#0071e3] text-[#0071e3] dark:text-blue-400'
                  : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Target className="w-4 h-4" />
              <span>ATS Match Score</span>
            </button>

            <button
              onClick={() => setActiveTab('overall')}
              className={`pb-3 px-3 text-xs font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                activeTab === 'overall'
                  ? 'border-[#0071e3] text-[#0071e3] dark:text-blue-400'
                  : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Overall Career Score</span>
            </button>
          </div>

          {/* Content Area */}
          <div className="p-6 sm:p-8 max-h-[60vh] overflow-y-auto space-y-6">

            {/* TAB 1: SKILL SCORES (e.g. Python 90%) */}
            {activeTab === 'skills' && (
               <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                
                {/* Summary Banner */}
                <div className="p-4 rounded-2xl bg-blue-50/80 dark:bg-blue-950/40 border border-blue-200/60 dark:border-blue-800/60 text-xs text-slate-700 dark:text-slate-200 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-[#0071e3] dark:text-blue-400 text-sm">
                    <Award className="w-4 h-4" />
                    <span>Qualitative Ecosystem & Context Verification Standard</span>
                  </div>
                  <p className="leading-relaxed">
                    Skills are evaluated through <strong>Qualitative Proof & Language Ecosystem Hierarchies</strong> rather than arbitrary percentages or artificial numbers. Libraries and frameworks (e.g. <em>PyTorch</em>, <em>OpenCV</em>, <em>FastAPI</em>) are automatically nested under their parent core language (e.g. <em>Python</em>).
                  </p>
                </div>

                {/* 4 Pillars Breakdown */}
                <div className="space-y-3">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-white">
                    1. The 4 Verification Pillars
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    
                    <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/70 dark:border-slate-700/70 space-y-1">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white">
                        <span>Language Ecosystem Nesting</span>
                        <span className="text-[#0071e3] dark:text-blue-400 font-extrabold">Ecosystem Map</span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                        Dependent frameworks (PyTorch, OpenCV, FastAPI, Django, Pandas) are grouped directly under primary languages (Python, JS/TS, Java) for clean architectural clarity.
                      </p>
                    </div>

                    <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/70 dark:border-slate-700/70 space-y-1">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white">
                        <span>Context Placement</span>
                        <span className="text-[#0071e3] dark:text-blue-400 font-extrabold">Work Proof</span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                        Skills cited in active experience bullet points with metric backing earn "Verified in Work Experience" status over isolated list entries.
                      </p>
                    </div>

                    <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/70 dark:border-slate-700/70 space-y-1">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white">
                        <span>Tech Stack Co-Occurrence</span>
                        <span className="text-[#0071e3] dark:text-blue-400 font-extrabold">Co-Mention</span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                        Co-occurrence of complementary tools (e.g., Python + PyTorch + OpenCV) verifies end-to-end domain application.
                      </p>
                    </div>

                    <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/70 dark:border-slate-700/70 space-y-1">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white">
                        <span>Job Description Alignment</span>
                        <span className="text-[#0071e3] dark:text-blue-400 font-extrabold">ATS Match</span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                        Skills cross-matched against target job vacancy requirements receive "Matched with Target Role" badges.
                      </p>
                    </div>

                  </div>
                </div>

                {/* Example Callout */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 text-xs text-slate-700 dark:text-slate-300 space-y-1">
                  <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Real Example: Python & Dependent Ecosystem Structure</span>
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    When <em>Python</em> is detected alongside <em>PyTorch</em>, <em>OpenCV</em>, and <em>FastAPI</em>, the analyzer nests PyTorch (AI/ML), OpenCV (Computer Vision), and FastAPI (Web Framework) directly inside the <strong>Python Ecosystem Module</strong> rather than scattering them into unlinked generic lists.
                  </p>
                </div>

              </motion.div>
            )}

            {/* TAB 2: ATS MATCH SCORE */}
            {activeTab === 'ats' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                
                <div className="p-4 rounded-2xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200/60 dark:border-indigo-800/60 text-xs text-slate-700 dark:text-slate-200 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-indigo-600 dark:text-indigo-400 text-sm">
                    <Target className="w-4 h-4" />
                    <span>ATS Job Match Score Calculation Engine</span>
                  </div>
                  <p className="leading-relaxed">
                    The ATS Score measures how effectively an enterprise Applicant Tracking System (like Workday, Lever, or Greenhouse) will parse, rank, and shortlist your profile against a specific target job description.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-white">
                    ATS Scoring Formula Weights
                  </h3>

                  <div className="space-y-2.5">
                    
                    <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/70 dark:border-slate-700/70 flex items-start justify-between gap-4">
                      <div>
                        <span className="text-xs font-bold text-slate-900 dark:text-white">1. Direct Hard Skill Keyword Overlap</span>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          Ratio of required skills in Job Description that explicitly match extracted candidate skills.
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-blue-50 dark:bg-blue-950 text-[#0071e3] dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/60 shrink-0">
                        40% Weight
                      </span>
                    </div>

                    <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/70 dark:border-slate-700/70 flex items-start justify-between gap-4">
                      <div>
                        <span className="text-xs font-bold text-slate-900 dark:text-white">2. Semantic Vector & Keyword Density</span>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          Measures technical context similarity (e.g. recognizing "AWS" and "Cloud Infrastructure" as related vectors).
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border border-indigo-200/60 dark:border-indigo-800/60 shrink-0">
                        25% Weight
                      </span>
                    </div>

                    <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/70 dark:border-slate-700/70 flex items-start justify-between gap-4">
                      <div>
                        <span className="text-xs font-bold text-slate-900 dark:text-white">3. Section Placement & Header Parsing</span>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          Ensures keywords appear in primary headers (Experience, Skills) rather than footers or non-standard graphics.
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/60 shrink-0">
                        20% Weight
                      </span>
                    </div>

                    <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/70 dark:border-slate-700/70 flex items-start justify-between gap-4">
                      <div>
                        <span className="text-xs font-bold text-slate-900 dark:text-white">4. Critical Must-Have Gap Penalty</span>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          Deducts points if core required qualifiers (e.g., missing Docker or Kubernetes when listed under "Must Haves") are absent.
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-rose-50 dark:bg-rose-950 text-rose-600 dark:text-rose-400 border border-rose-200/60 dark:border-rose-800/60 shrink-0">
                        15% Weight
                      </span>
                    </div>

                  </div>
                </div>

              </motion.div>
            )}

            {/* TAB 3: OVERALL SCORE */}
            {activeTab === 'overall' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                
                <div className="p-4 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-800/60 text-xs text-slate-700 dark:text-slate-200 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-emerald-600 dark:text-emerald-400 text-sm">
                    <BarChart3 className="w-4 h-4" />
                    <span>Overall Career Intelligence Score (Composite Index)</span>
                  </div>
                  <p className="leading-relaxed">
                    The overall score (e.g. 92/100) reflects complete profile readiness for top-tier recruiters, combining writing quality, metric impact, formatting, and technical breadth.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  
                  <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/70 dark:border-slate-700/70 space-y-1">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white">
                      <span>Content Quality & Depth</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-extrabold">25%</span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Evaluates word count density, sentence structure, and elimination of generic fluff words.
                    </p>
                  </div>

                  <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/70 dark:border-slate-700/70 space-y-1">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white">
                      <span>Impact & Hard Metrics</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-extrabold">25%</span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Percentage of experience bullet points containing hard numbers (%, $, latency, scale, team sizes).
                    </p>
                  </div>

                  <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/70 dark:border-slate-700/70 space-y-1">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white">
                      <span>Skill Relevancy & Breadth</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-extrabold">20%</span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Diversity and industry demand level of identified technical skills across frameworks & cloud.
                    </p>
                  </div>

                  <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/70 dark:border-slate-700/70 space-y-1">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white">
                      <span>Formatting & Structure</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-extrabold">15%</span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Standard section headers, contact info completeness, and clear typographic hierarchy.
                    </p>
                  </div>

                  <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200/70 dark:border-slate-700/70 space-y-1 sm:col-span-2">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white">
                      <span>Brevity & Strong Action Verbs</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-extrabold">15%</span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Ratio of proactive power verbs (e.g. <em>Architected, Engineered, Orchestrated</em>) versus passive phrasing (<em>"Responsible for"</em>).
                    </p>
                  </div>

                </div>

              </motion.div>
            )}

          </div>

          {/* Footer Note */}
          <div className="p-4 sm:px-8 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Commercial Standard Evaluation System v2.4</span>
            </div>
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-[#0071e3] text-white font-bold text-xs hover:bg-blue-600 transition-colors cursor-pointer"
            >
              Got It
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
