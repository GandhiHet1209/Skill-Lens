import React, { useState } from 'react';
import {
  Download,
  FileText,
  Sparkles,
  CheckCircle2,
  Copy,
  Check,
  TrendingUp,
  Target,
  Zap,
  Layers,
  ArrowRight,
  RotateCcw,
  Edit3,
  Eye,
  FileSpreadsheet,
  AlertCircle,
  Plus,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FullResumeAnalysis, OptimizedResume, WorkExperienceItem } from '../../types/resume';
import { generateOptimizedResumePdf, downloadResumeWordDoc } from '../../utils/pdfGenerator';
import { optimizeResumeApi } from '../../services/resumeAnalyzer';

interface OptimizedResumeViewProps {
  analysis: FullResumeAnalysis;
  onUpdateAnalysis?: (updated: FullResumeAnalysis) => void;
}

export const OptimizedResumeView: React.FC<OptimizedResumeViewProps> = ({
  analysis,
  onUpdateAnalysis
}) => {
  const [optimizedData, setOptimizedData] = useState<OptimizedResume | null>(
    analysis.optimizedResume || null
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [viewMode, setViewMode] = useState<'preview' | 'diff' | 'editor'>('preview');
  const [copied, setCopied] = useState(false);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [targetJd, setTargetJd] = useState(analysis.atsAnalysis ? 'Using Active Job Description' : '');
  const [isCustomJdOpen, setIsCustomJdOpen] = useState(false);
  const [customJdText, setCustomJdText] = useState('');

  // Initial load if not yet generated
  React.useEffect(() => {
    if (!optimizedData && !isGenerating) {
      handleGenerateOptimization();
    }
  }, []);

  const handleGenerateOptimization = async (overrideJd?: string) => {
    setIsGenerating(true);
    try {
      const result = await optimizeResumeApi(analysis, overrideJd || customJdText);
      setOptimizedData(result);
      if (onUpdateAnalysis) {
        onUpdateAnalysis({
          ...analysis,
          optimizedResume: result
        });
      }
    } catch (err) {
      console.error('Failed to generate optimized resume:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyText = () => {
    if (!optimizedData) return;
    let fullText = `${optimizedData.candidateName}\n${optimizedData.targetTitle}\n`;
    fullText += `${Object.values(optimizedData.contact).filter(Boolean).join(' | ')}\n\n`;
    fullText += `SUMMARY:\n${optimizedData.summary}\n\n`;
    fullText += `SKILLS:\n`;
    optimizedData.skillsCategories.forEach((cat) => {
      fullText += `${cat.name}: ${cat.skills.join(', ')}\n`;
    });
    fullText += `\nEXPERIENCE:\n`;
    optimizedData.experience.forEach((exp) => {
      fullText += `${exp.role} - ${exp.company} (${exp.period})\n`;
      exp.bullets.forEach((b) => (fullText += `• ${b}\n`));
      fullText += `\n`;
    });
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Live editing handlers
  const handleUpdateSummary = (text: string) => {
    if (!optimizedData) return;
    setOptimizedData({ ...optimizedData, summary: text });
  };

  const handleUpdateExperienceBullet = (expIndex: number, bulletIndex: number, text: string) => {
    if (!optimizedData) return;
    const newExp = [...optimizedData.experience];
    newExp[expIndex].bullets[bulletIndex] = text;
    setOptimizedData({ ...optimizedData, experience: newExp });
  };

  const handleAddExperienceBullet = (expIndex: number) => {
    if (!optimizedData) return;
    const newExp = [...optimizedData.experience];
    newExp[expIndex].bullets.push('Architected and deployed scalable feature improving system performance by 25%.');
    setOptimizedData({ ...optimizedData, experience: newExp });
  };

  const handleRemoveExperienceBullet = (expIndex: number, bulletIndex: number) => {
    if (!optimizedData) return;
    const newExp = [...optimizedData.experience];
    newExp[expIndex].bullets = newExp[expIndex].bullets.filter((_, i) => i !== bulletIndex);
    setOptimizedData({ ...optimizedData, experience: newExp });
  };

  if (isGenerating && !optimizedData) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-12 text-center shadow-xs flex flex-col items-center justify-center space-y-5 transition-colors duration-500">
        <div className="relative">
          <div className="w-16 h-16 rounded-2xl bg-blue-500/10 dark:bg-blue-400/10 flex items-center justify-center text-[#0071e3] dark:text-blue-400 animate-pulse">
            <Sparkles className="w-8 h-8 animate-spin" style={{ animationDuration: '3s' }} />
          </div>
        </div>
        <div className="space-y-1 max-w-md">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Rebuilding & Optimizing Your Resume
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Applying actionable metrics, upgrading passive phrasing, incorporating missing ATS keywords, and preserving your authentic career layout...
          </p>
        </div>
      </div>
    );
  }

  if (!optimizedData) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-8 text-center shadow-xs space-y-4">
        <AlertCircle className="w-10 h-10 text-amber-500 mx-auto" />
        <div className="flex items-center justify-center gap-2">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Ready to Generate Your Optimized Resume
          </h3>
          <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-700 dark:text-amber-300 font-black tracking-wider uppercase border border-amber-500/30">
            BETA
          </span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
          We will automatically resolve all identified deficiencies and output an ATS-compliant, executive-formatted resume with your original layout intact.
        </p>
        <button
          onClick={() => handleGenerateOptimization()}
          className="bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs font-bold py-3 px-6 rounded-2xl transition-all shadow-md shadow-blue-500/20 inline-flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          <span>Generate Optimized Resume Now</span>
          <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/20 text-white font-black tracking-wider uppercase">
            BETA
          </span>
        </button>
      </div>
    );
  }

  const { stats, appliedFixes } = optimizedData;
  const filteredFixes =
    filterCategory === 'all'
      ? appliedFixes
      : appliedFixes.filter((f) => f.category === filterCategory);

  return (
    <div className="space-y-6">
      
      {/* Top Banner: Score Transformation & Stats */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-linear-to-r from-blue-600 to-indigo-700 dark:from-blue-700 dark:to-indigo-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-blue-600/10 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
          
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-bold tracking-wide uppercase">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Resume Optimization Engine</span>
              <span className="px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 text-[9px] font-black tracking-wider">BETA</span>
            </div>

            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Optimized Executive Resume
              </h2>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black uppercase tracking-wider shadow-xs">
                BETA
              </span>
            </div>

            <p className="text-xs sm:text-sm text-blue-100 max-w-xl leading-relaxed">
              Every fault, passive bullet, and keyword gap has been transformed into quantifiable business impact while faithfully keeping your original format, chronology, and authentic credentials.
            </p>
            
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-amber-400/10 border border-amber-300/20 text-[11px] text-amber-200">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
              <span>Work in progress: Sections and optimization models are continuously being enhanced.</span>
            </div>
          </div>

          {/* Right Scores Card */}
          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/20 shrink-0">
            <div className="text-center">
              <span className="text-[10px] uppercase font-bold text-blue-200 block">Original</span>
              <span className="text-2xl font-black text-white/80 line-through">
                {analysis.resumeScore.overallScore}%
              </span>
            </div>

            <ArrowRight className="w-5 h-5 text-amber-300 animate-pulse" />

            <div className="text-center">
              <span className="text-[10px] uppercase font-bold text-emerald-300 block">Optimized</span>
              <span className="text-3xl font-black text-emerald-300">
                {stats.projectedScore}%
              </span>
            </div>

            <div className="border-l border-white/20 pl-4 text-left">
              <span className="text-xs font-bold text-emerald-300 block">
                +{stats.scoreDelta} Pts Jump
              </span>
              <span className="text-[10px] text-blue-100">Projected ATS Match</span>
            </div>
          </div>

        </div>

        {/* Highlight Pills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-white/15 text-xs">
          <div className="bg-white/10 rounded-xl p-3 flex items-center gap-3">
            <TrendingUp className="w-4 h-4 text-emerald-300 shrink-0" />
            <div>
              <span className="font-extrabold text-sm block">{stats.metricsAdded} Metrics</span>
              <span className="text-[10px] text-blue-100">Quantified Outcomes</span>
            </div>
          </div>

          <div className="bg-white/10 rounded-xl p-3 flex items-center gap-3">
            <Target className="w-4 h-4 text-cyan-300 shrink-0" />
            <div>
              <span className="font-extrabold text-sm block">{stats.keywordsInjected} ATS Keywords</span>
              <span className="text-[10px] text-blue-100">Target Role Match</span>
            </div>
          </div>

          <div className="bg-white/10 rounded-xl p-3 flex items-center gap-3">
            <Zap className="w-4 h-4 text-amber-300 shrink-0" />
            <div>
              <span className="font-extrabold text-sm block">{stats.weakBulletsUpgraded} Action Verbs</span>
              <span className="text-[10px] text-blue-100">Power Upgrades</span>
            </div>
          </div>

          <div className="bg-white/10 rounded-xl p-3 flex items-center gap-3">
            <Layers className="w-4 h-4 text-purple-300 shrink-0" />
            <div>
              <span className="font-extrabold text-sm block">100% Template</span>
              <span className="text-[10px] text-blue-100">Layout Preserved</span>
            </div>
          </div>
        </div>

      </motion.div>

      {/* Main Actions & View Mode Toolbar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-4 shadow-xs">
        
        {/* Left: View Mode Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
          <button
            onClick={() => setViewMode('preview')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              viewMode === 'preview'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5 text-[#0071e3] dark:text-blue-400" />
            <span>Document Preview</span>
          </button>

          <button
            onClick={() => setViewMode('diff')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              viewMode === 'diff'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Fixes & Diff ({appliedFixes.length})</span>
          </button>

          <button
            onClick={() => setViewMode('editor')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              viewMode === 'editor'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5 text-emerald-500" />
            <span>Live Editor</span>
          </button>
        </div>

        {/* Right: Export & Re-run Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          
          <button
            onClick={() => setIsCustomJdOpen(!isCustomJdOpen)}
            className="px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80 transition-colors flex items-center gap-1.5"
            title="Re-optimize for another Job Description"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
            <span>Target Role Filter</span>
          </button>

          <button
            onClick={handleCopyText}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80 transition-colors flex items-center gap-1.5"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
            )}
            <span>{copied ? 'Copied Text' : 'Copy Text'}</span>
          </button>

          <button
            onClick={() => downloadResumeWordDoc(optimizedData)}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80 transition-colors flex items-center gap-1.5"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-indigo-500" />
            <span>Word (.doc)</span>
          </button>

          <button
            onClick={() => generateOptimizedResumePdf(optimizedData)}
            className="bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-all shadow-md shadow-blue-500/20 flex items-center gap-2"
          >
            <Download className="w-4 h-4 text-white" />
            <span>Download Optimized PDF</span>
          </button>

        </div>

      </div>

      {/* Target Job Description Custom Drawer */}
      <AnimatePresence>
        {isCustomJdOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 shadow-xs overflow-hidden"
          >
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Tailor & Re-Optimize for a Specific Job Posting
              </h4>
              <button
                onClick={() => setIsCustomJdOpen(false)}
                className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                Close
              </button>
            </div>
            <textarea
              rows={3}
              value={customJdText}
              onChange={(e) => setCustomJdText(e.target.value)}
              placeholder="Paste the target job description or requirements here to re-align skills and metrics..."
              className="w-full text-xs p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-hidden focus:ring-2 focus:ring-[#0071e3] mb-3"
            />
            <div className="flex justify-end">
              <button
                onClick={() => {
                  setIsCustomJdOpen(false);
                  handleGenerateOptimization(customJdText);
                }}
                disabled={isGenerating}
                className="px-4 py-2 bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs font-bold rounded-xl flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isGenerating ? 'Re-optimizing...' : 'Apply & Re-Optimize Resume'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* VIEW 1: AUTHENTIC RESUME PAPER CANVAS */}
      {viewMode === 'preview' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="w-full flex flex-col items-center"
        >
          {/* Subtle Document Presentation Frame */}
          <div className="w-full max-w-4xl bg-slate-100/75 dark:bg-slate-950/60 p-3 sm:p-7 rounded-3xl border border-slate-200/70 dark:border-slate-800/80 shadow-inner flex flex-col items-center gap-3">
            
            {/* Document Header Status Bar */}
            <div className="w-full flex items-center justify-between px-2 text-[11px] text-slate-500 dark:text-slate-400 font-medium">
              <div className="flex items-center gap-2">
                <FileText className="w-3.5 h-3.5 text-[#0071e3] dark:text-blue-400" />
                <span>Executive Letterhead • US Letter / A4 Proportions</span>
              </div>
              <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-semibold">
                Airy Typography & Refined Spacing
              </span>
            </div>

            {/* Printable / Viewable Resume Page */}
            <div className="w-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl sm:rounded-3xl p-7 sm:p-14 shadow-xl shadow-slate-200/60 dark:shadow-slate-950/70 text-slate-800 dark:text-slate-200 space-y-7 transition-colors duration-500">
              
              {/* 1. Header Section */}
              <div className="text-center pb-7 border-b border-slate-200/80 dark:border-slate-800">
                <h1 className="text-2xl sm:text-[32px] font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                  {optimizedData.candidateName}
                </h1>

                {optimizedData.targetTitle && (
                  <p className="text-xs sm:text-sm font-bold text-[#0071e3] dark:text-blue-400 uppercase tracking-widest mt-1.5">
                    {optimizedData.targetTitle}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5 text-xs text-slate-600 dark:text-slate-400 mt-3 font-medium">
                  {optimizedData.contact.email && <span>{optimizedData.contact.email}</span>}
                  {optimizedData.contact.phone && (
                    <>
                      <span className="text-slate-300 dark:text-slate-700 select-none">•</span>
                      <span>{optimizedData.contact.phone}</span>
                    </>
                  )}
                  {optimizedData.contact.location && (
                    <>
                      <span className="text-slate-300 dark:text-slate-700 select-none">•</span>
                      <span>{optimizedData.contact.location}</span>
                    </>
                  )}
                  {optimizedData.contact.linkedin && (
                    <>
                      <span className="text-slate-300 dark:text-slate-700 select-none">•</span>
                      <span>{optimizedData.contact.linkedin}</span>
                    </>
                  )}
                  {optimizedData.contact.github && (
                    <>
                      <span className="text-slate-300 dark:text-slate-700 select-none">•</span>
                      <span>{optimizedData.contact.github}</span>
                    </>
                  )}
                </div>
              </div>

              {/* 2. Professional Summary */}
              {optimizedData.summary && (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <h3 className="text-xs font-black uppercase tracking-[0.18em] text-slate-900 dark:text-white shrink-0">
                      Professional Summary
                    </h3>
                    <div className="h-0.5 bg-[#0071e3] w-12 rounded-full" />
                    <div className="h-px bg-slate-200 dark:bg-slate-800 flex-1" />
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-[1.75]">
                    {optimizedData.summary}
                  </p>
                </div>
              )}

              {/* 3. Technical Skills Categorized */}
              {optimizedData.skillsCategories && optimizedData.skillsCategories.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <h3 className="text-xs font-black uppercase tracking-[0.18em] text-slate-900 dark:text-white shrink-0">
                      Technical Skills & Core Competencies
                    </h3>
                    <div className="h-0.5 bg-[#0071e3] w-12 rounded-full" />
                    <div className="h-px bg-slate-200 dark:bg-slate-800 flex-1" />
                  </div>

                  <div className="space-y-2 pt-0.5">
                    {optimizedData.skillsCategories.map((cat, idx) => (
                      <div key={idx} className="text-xs sm:text-[13px] flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                        <span className="font-bold text-slate-900 dark:text-white shrink-0 sm:w-48">
                          {cat.name}:
                        </span>
                        <span className="text-slate-700 dark:text-slate-300 leading-[1.65]">
                          {cat.skills.join(', ')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 4. Professional Experience */}
              {optimizedData.experience && optimizedData.experience.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <h3 className="text-xs font-black uppercase tracking-[0.18em] text-slate-900 dark:text-white shrink-0">
                      Work Experience
                    </h3>
                    <div className="h-0.5 bg-[#0071e3] w-12 rounded-full" />
                    <div className="h-px bg-slate-200 dark:bg-slate-800 flex-1" />
                  </div>

                  <div className="space-y-6">
                    {optimizedData.experience.map((exp, idx) => (
                      <div key={idx} className="space-y-2.5">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-1">
                          <div>
                            <span className="font-bold text-[13.5px] text-slate-900 dark:text-white">
                              {exp.role}
                            </span>
                            <span className="text-[#0071e3] dark:text-blue-400 font-semibold ml-2">
                              | {exp.company}
                            </span>
                          </div>
                          <div className="text-slate-500 dark:text-slate-400 text-xs font-medium">
                            {exp.location ? `${exp.location} • ` : ''}{exp.period}
                          </div>
                        </div>

                        <ul className="space-y-2.5 pl-5 list-disc text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 marker:text-[#0071e3]">
                          {exp.bullets.map((bullet, bIdx) => (
                            <li key={bIdx} className="leading-[1.68]">
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 5. Key Projects */}
              {optimizedData.projects && optimizedData.projects.length > 0 && (
                <div className="space-y-3.5">
                  <div className="flex items-center gap-3">
                    <h3 className="text-xs font-black uppercase tracking-[0.18em] text-slate-900 dark:text-white shrink-0">
                      Key Projects
                    </h3>
                    <div className="h-0.5 bg-[#0071e3] w-12 rounded-full" />
                    <div className="h-px bg-slate-200 dark:bg-slate-800 flex-1" />
                  </div>

                  <div className="space-y-4">
                    {optimizedData.projects.map((proj, idx) => (
                      <div key={idx} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs sm:text-[13px]">
                          <span className="font-bold text-slate-900 dark:text-white">
                            {proj.name}
                          </span>
                          {proj.techStack && (
                            <span className="text-[11px] text-[#0071e3] dark:text-blue-400 font-mono font-medium">
                              [{proj.techStack.join(', ')}]
                            </span>
                          )}
                        </div>
                        <ul className="pl-5 list-disc text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 marker:text-[#0071e3] space-y-1.5">
                          {proj.bullets.map((b, bIdx) => (
                            <li key={bIdx} className="leading-[1.65]">{b}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 6. Education & Certifications */}
              {((optimizedData.education && optimizedData.education.length > 0) || (optimizedData.certifications && optimizedData.certifications.length > 0)) && (
                <div className="space-y-3.5">
                  <div className="flex items-center gap-3">
                    <h3 className="text-xs font-black uppercase tracking-[0.18em] text-slate-900 dark:text-white shrink-0">
                      Education & Certifications
                    </h3>
                    <div className="h-0.5 bg-[#0071e3] w-12 rounded-full" />
                    <div className="h-px bg-slate-200 dark:bg-slate-800 flex-1" />
                  </div>

                  <div className="space-y-3 text-xs sm:text-[13px]">
                    {optimizedData.education?.map((edu, idx) => (
                      <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between">
                        <div>
                          <span className="font-bold text-slate-900 dark:text-white">{edu.degree}</span>
                          <span className="text-slate-600 dark:text-slate-400 ml-2">
                            — {edu.institution} {edu.details ? `(${edu.details})` : ''}
                          </span>
                        </div>
                        <span className="text-slate-500 dark:text-slate-400">{edu.year}</span>
                      </div>
                    ))}

                    {optimizedData.certifications && optimizedData.certifications.length > 0 && (
                      <div className="pt-1.5 leading-relaxed">
                        <span className="font-bold text-slate-900 dark:text-white">Certifications: </span>
                        <span className="text-slate-700 dark:text-slate-300">
                          {optimizedData.certifications.join('  •  ')}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}

            </div>
          </div>
        </motion.div>
      )}

      {/* VIEW 2: FIXES & DIFF BREAKDOWN */}
      {viewMode === 'diff' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Detailed Improvements & Applied Diff
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Every enhancement made to transform weak phrases into high-impact, ATS-optimized bullet points.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {[
                { id: 'all', label: 'All Fixes' },
                { id: 'metrics', label: 'Metrics' },
                { id: 'ats_keywords', label: 'ATS Keywords' },
                { id: 'action_verbs', label: 'Action Verbs' },
                { id: 'clarity_structure', label: 'Clarity' }
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilterCategory(f.id)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                    filterCategory === f.id
                      ? 'bg-[#0071e3] text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredFixes.map((fix, idx) => {
              const badgeClass =
                fix.category === 'metrics'
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border-emerald-200/80 dark:border-emerald-800/80'
                  : fix.category === 'ats_keywords'
                  ? 'bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-400 border-cyan-200/80 dark:border-cyan-800/80'
                  : fix.category === 'action_verbs'
                  ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border-amber-200/80 dark:border-amber-800/80'
                  : 'bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-400 border-purple-200/80 dark:border-purple-800/80';

              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${badgeClass}`}>
                      {fix.category.replace('_', ' ')}
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {fix.title}
                  </h4>

                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {fix.description}
                  </p>

                  {(fix.beforeSnippet || fix.afterSnippet) && (
                    <div className="space-y-2 pt-2 border-t border-slate-200/60 dark:border-slate-700/60 text-xs">
                      {fix.beforeSnippet && (
                        <div className="p-2.5 rounded-xl bg-rose-50/80 dark:bg-rose-950/30 border border-rose-200/60 dark:border-rose-900/60 text-rose-800 dark:text-rose-300">
                          <span className="font-bold text-[10px] uppercase block text-rose-500 mb-0.5">Original:</span>
                          <span className="line-through opacity-80">{fix.beforeSnippet}</span>
                        </div>
                      )}
                      {fix.afterSnippet && (
                        <div className="p-2.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200/60 dark:border-emerald-900/60 text-emerald-800 dark:text-emerald-300">
                          <span className="font-bold text-[10px] uppercase block text-emerald-500 mb-0.5">Optimized Fix:</span>
                          <span>{fix.afterSnippet}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* VIEW 3: LIVE EDITOR */}
      {viewMode === 'editor' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6"
        >
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Live Resume Editor
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Fine-tune summary statements, tweak bullet metrics, or adjust wording before downloading your PDF.
              </p>
            </div>

            <button
              onClick={() => setViewMode('preview')}
              className="px-4 py-2 bg-[#0071e3] text-white text-xs font-bold rounded-xl flex items-center gap-1.5"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Done Editing & View PDF</span>
            </button>
          </div>

          {/* Edit Summary */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
              Professional Summary
            </label>
            <textarea
              rows={3}
              value={optimizedData.summary}
              onChange={(e) => handleUpdateSummary(e.target.value)}
              className="w-full text-xs p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 focus:outline-hidden focus:ring-2 focus:ring-[#0071e3]"
            />
          </div>

          {/* Edit Experience Bullets */}
          <div className="space-y-4 pt-2">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block">
              Work Experience Bullets
            </label>

            {optimizedData.experience.map((exp, expIdx) => (
              <div
                key={expIdx}
                className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70 space-y-3"
              >
                <div className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white">
                  <span>{exp.role} at {exp.company}</span>
                  <button
                    onClick={() => handleAddExperienceBullet(expIdx)}
                    className="text-xs font-semibold text-[#0071e3] dark:text-blue-400 hover:underline flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Bullet</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {exp.bullets.map((bullet, bIdx) => (
                    <div key={bIdx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={bullet}
                        onChange={(e) =>
                          handleUpdateExperienceBullet(expIdx, bIdx, e.target.value)
                        }
                        className="flex-1 text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-hidden focus:ring-2 focus:ring-[#0071e3]"
                      />
                      <button
                        onClick={() => handleRemoveExperienceBullet(expIdx, bIdx)}
                        className="p-2 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors"
                        title="Delete bullet"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </motion.div>
      )}

    </div>
  );
};
