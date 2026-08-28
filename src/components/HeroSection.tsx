import React, { useState, useRef } from 'react';
import { Upload, FileText, CheckCircle2, AlertCircle, Sparkles, ArrowRight, Briefcase, ChevronDown, ChevronUp, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SAMPLE_JOB_DESCRIPTIONS } from '../utils/sampleData';
import { InteractiveMouseGlow } from './InteractiveMouseGlow';

interface HeroSectionProps {
  onAnalyze: (params: { file?: File; rawText?: string; jobDescription?: string }) => void;
  isLoading: boolean;
  onSelectSample: () => void;
  theme?: 'light' | 'dark';
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onAnalyze,
  isLoading,
  onSelectSample,
  theme = 'light'
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [activeTab, setActiveTab] = useState<'upload' | 'text'>('upload');
  const [rawText, setRawText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [showJdInput, setShowJdInput] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [loadingStepIndex, setLoadingStepIndex] = useState(0);
  const [cardMousePos, setCardMousePos] = useState({ x: 0, y: 0 });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCardMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const loadingSteps = [
    'Parsing career profile structure & layout...',
    'Extracting technical competencies & categorization...',
    'Evaluating ATS compatibility & keyword density...',
    'Generating actionable AI recommendations...'
  ];

  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLoading) {
      setLoadingStepIndex(0);
      interval = setInterval(() => {
        setLoadingStepIndex((prev) => (prev + 1) % loadingSteps.length);
      }, 1400);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const validateAndSetFile = (file: File) => {
    setErrorMessage(null);
    const validTypes = ['application/pdf', 'text/plain', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    const maxMb = 15;

    if (!validTypes.includes(file.type) && !file.name.match(/\.(pdf|txt|docx)$/i)) {
      setErrorMessage('Please upload a valid PDF, DOCX, or TXT document.');
      return;
    }

    if (file.size > maxMb * 1024 * 1024) {
      setErrorMessage(`File size exceeds limit (${maxMb}MB max).`);
      return;
    }

    setSelectedFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const handleSubmit = () => {
    if (activeTab === 'upload') {
      if (!selectedFile) {
        setErrorMessage('Please select or drag a document file first.');
        return;
      }
      onAnalyze({ file: selectedFile, jobDescription });
    } else {
      if (!rawText.trim() || rawText.trim().length < 40) {
        setErrorMessage('Please paste profile text with at least 40 characters.');
        return;
      }
      onAnalyze({ rawText, jobDescription });
    }
  };

  return (
    <div id="upload-section" className="relative overflow-hidden py-6 lg:py-12">
      
      {/* Interactive Antigravity Mouse Ambient Glow Canvas */}
      <InteractiveMouseGlow theme={theme} density="high" />

      {/* Background Soft Glow Blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-500/10 dark:bg-blue-600/15 rounded-full blur-[140px] pointer-events-none transition-colors duration-500" />
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] bg-indigo-500/10 dark:bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none transition-colors duration-500" />

      <div className="w-full mx-auto text-center relative z-10">
        
        {/* Top Hero Pill Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs mb-6 transition-colors duration-500"
        >
          <Sparkles className="w-4 h-4 text-[#0071e3] dark:text-blue-400" />
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors duration-500">
            Next-Gen Career Analysis & ATS Optimization
          </span>
          <span className="text-[10px] bg-blue-50 dark:bg-blue-950/60 text-[#0071e3] dark:text-blue-400 font-extrabold px-2 py-0.5 rounded-full border border-blue-200/60 dark:border-blue-800/60">
            v2.4
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 leading-[1.12] transition-colors duration-500"
        >
          See Your Skills Clearly. <br />
          <span className="text-[#0071e3] dark:text-blue-400">
            Powered by AI.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed font-normal transition-colors duration-500"
        >
          Upload your resume to check your ATS match, find missing keywords, and get instant recommendations.
        </motion.p>

        {/* Interactive Main Upload Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          onMouseMove={handleCardMouseMove}
          className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/90 rounded-3xl p-6 sm:p-8 shadow-xl shadow-slate-200/50 dark:shadow-none text-left relative overflow-hidden group/card transition-colors duration-500"
        >
          {/* Card Dynamic Spotlight Following Mouse */}
          <div
            className="absolute inset-0 pointer-events-none rounded-3xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-500"
            style={{
              background: `radial-gradient(500px circle at ${cardMousePos.x}px ${cardMousePos.y}px, ${theme === 'dark' ? 'rgba(56, 189, 248, 0.12)' : 'rgba(0, 113, 227, 0.08)'}, transparent 80%)`
            }}
          />
          {/* Card Tabs */}
          <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800 pb-4 mb-6 transition-colors duration-500">
            <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 transition-colors duration-500">
              <button
                onClick={() => { setActiveTab('upload'); setErrorMessage(null); }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeTab === 'upload'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload PDF / DOCX</span>
              </button>
              <button
                onClick={() => { setActiveTab('text'); setErrorMessage(null); }}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeTab === 'text'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Paste Plain Text</span>
              </button>
            </div>

            {/* Quick Sample Trigger */}
            <button
              onClick={onSelectSample}
              className="text-xs text-[#0071e3] dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold flex items-center gap-1 hover:underline transition-colors duration-500"
            >
              <Sparkles className="w-3 h-3 text-[#0071e3] dark:text-blue-400" />
              <span>Load Sample Profile</span>
            </button>
          </div>

          {/* Tab 1: File Upload Dropzone */}
          {activeTab === 'upload' ? (
            <div>
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`relative border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center cursor-pointer transition-all duration-300 ${
                  dragActive
                    ? 'border-[#0071e3] bg-blue-50/60 dark:bg-blue-950/40 scale-[1.01]'
                    : selectedFile
                    ? 'border-emerald-500/60 bg-emerald-50/50 dark:bg-emerald-950/30'
                    : 'border-slate-200/90 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-500 bg-slate-50/60 dark:bg-slate-800/40 hover:bg-slate-100/60 dark:hover:bg-slate-800/80'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.txt,.docx,application/pdf"
                  onChange={handleFileChange}
                  className="hidden"
                />

                <div className="flex flex-col items-center justify-center gap-3">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-300 ${
                    selectedFile
                      ? 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-400'
                      : 'bg-blue-50 dark:bg-blue-950/60 text-[#0071e3] dark:text-blue-400 group-hover:scale-110'
                  }`}>
                    {selectedFile ? (
                      <CheckCircle2 className="w-7 h-7 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Upload className="w-7 h-7 text-[#0071e3] dark:text-blue-400" />
                    )}
                  </div>

                  {selectedFile ? (
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white flex items-center justify-center gap-2">
                        <span>{selectedFile.name}</span>
                        <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                          ({(selectedFile.size / (1024 * 1024)).toFixed(2)} MB)
                        </span>
                      </p>
                      <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-1">
                        File validated & ready for AI analysis
                      </p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                        Drag & drop your career document here, or <span className="text-[#0071e3] dark:text-blue-400 underline">browse</span>
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        Supports PDF, DOCX, and TXT files up to 15MB
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* Tab 2: Raw Text Input */
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Paste Complete Career Profile Content
              </label>
              <textarea
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                placeholder="Paste the raw text of your profile here (Summary, Work Experience, Skills, Education)..."
                rows={7}
                className="w-full bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl p-4 text-xs font-mono text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#0071e3] dark:focus:ring-blue-500 focus:bg-white dark:focus:bg-slate-900 transition-all"
              />
            </div>
          )}

          {/* Job Description Optional Drawer Accordion */}
          <div className="mt-5 border-t border-slate-100 dark:border-slate-800 pt-4">
            <button
              onClick={() => setShowJdInput(!showJdInput)}
              className="flex items-center justify-between w-full text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white py-1 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[#0071e3] dark:text-blue-400" />
                <span>Target Job Description (Optional for ATS Score Matching)</span>
                {jobDescription.trim() && (
                  <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 rounded-full font-extrabold">
                    Active
                  </span>
                )}
              </div>
              {showJdInput ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            <AnimatePresence>
              {showJdInput && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden mt-3"
                >
                  <textarea
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    placeholder="Paste job description requirements to compare ATS match percentage, missing skills, and keyword gaps..."
                    rows={4}
                    className="w-full bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl p-3.5 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#0071e3] dark:focus:ring-blue-500 focus:bg-white dark:focus:bg-slate-900 transition-all"
                  />
                  <div className="flex items-center justify-between mt-2 text-[11px]">
                    <span className="text-slate-500 dark:text-slate-400">
                      Paste job requirements to unlock target ATS match score & missing keywords.
                    </span>
                    <button
                      onClick={() => setJobDescription(SAMPLE_JOB_DESCRIPTIONS.fullStack)}
                      className="text-[#0071e3] dark:text-blue-400 hover:underline font-semibold"
                    >
                      Use Sample Job Description
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Error Banner */}
          {errorMessage && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2 font-medium"
            >
              <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
              <span>{errorMessage}</span>
            </motion.div>
          )}

          {/* Loading Animation or CTA Button */}
          <div className="mt-6">
            {isLoading ? (
              <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-blue-200 dark:border-blue-800 text-center relative overflow-hidden">
                {/* Progress bar animation */}
                <div className="absolute top-0 left-0 h-1 bg-[#0071e3] animate-pulse w-full" />
                
                <div className="flex items-center justify-center gap-3 mb-3">
                  <RefreshCw className="w-5 h-5 text-[#0071e3] dark:text-blue-400 animate-spin" />
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    Skill-Lens AI Intelligence Engine
                  </span>
                </div>

                <p className="text-xs text-blue-700 dark:text-blue-300 font-semibold">
                  {loadingSteps[loadingStepIndex]}
                </p>

                <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full mt-4 overflow-hidden">
                  <motion.div
                    className="h-full bg-[#0071e3] dark:bg-blue-400"
                    initial={{ width: '10%' }}
                    animate={{ width: '90%' }}
                    transition={{ duration: 4, ease: 'easeInOut' }}
                  />
                </div>
              </div>
            ) : (
              <button
                onClick={handleSubmit}
                className="w-full py-4 px-6 rounded-2xl font-bold text-sm text-white bg-[#0071e3] hover:bg-[#0077ed] shadow-md shadow-blue-500/20 transition-all duration-300 hover:scale-[1.01] flex items-center justify-center gap-2 group"
              >
                <Sparkles className="w-4 h-4 text-white group-hover:rotate-12 transition-transform" />
                <span>Run Skill-Lens AI Audit</span>
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </button>
            )}
          </div>

        </motion.div>

        {/* Trust Badges */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500 dark:text-slate-400 font-medium transition-colors duration-500">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>100% Privacy Preserved</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Multi-Category Skill Extraction</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Exportable PDF Intelligence Report</span>
          </div>
        </div>

      </div>
    </div>
  );
};
