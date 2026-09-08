import React, { useState } from 'react';
import { FileCode2, User, Briefcase, GraduationCap, FolderGit2, Copy, Check } from 'lucide-react';
import { SectionBreakdown } from '../../types/resume';

interface ResumeSectionViewerProps {
  sections: SectionBreakdown;
  rawText: string;
}

export const ResumeSectionViewer: React.FC<ResumeSectionViewerProps> = ({ sections, rawText }) => {
  const [activeTab, setActiveTab] = useState<'summary' | 'experience' | 'education' | 'projects' | 'raw'>('experience');
  const [copied, setCopied] = useState(false);

  const handleCopyRaw = () => {
    navigator.clipboard.writeText(rawText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="sections-section" className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-xs mb-8 transition-colors duration-500">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100 dark:border-slate-800 transition-colors duration-500">
        <div>
          <div className="flex items-center gap-2">
            <FileCode2 className="w-5 h-5 text-[#0071e3] dark:text-blue-400" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight transition-colors duration-500">
              Parsed Section Anatomy
            </h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 transition-colors duration-500">
            Review how ATS parsers segment your career profile into distinct fields.
          </p>
        </div>

        <button
          onClick={handleCopyRaw}
          className="text-xs font-semibold px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80 transition-colors flex items-center gap-1.5"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-[#0071e3] dark:text-blue-400" />}
          <span>{copied ? 'Copied Raw Text' : 'Copy Clean Raw Text'}</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-4 scrollbar-none">
        <button
          onClick={() => setActiveTab('experience')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeTab === 'experience'
              ? 'bg-[#0071e3] text-white shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200/60 dark:border-slate-700/60'
          }`}
        >
          <Briefcase className="w-3.5 h-3.5" />
          <span>Work Experience</span>
        </button>

        <button
          onClick={() => setActiveTab('summary')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeTab === 'summary'
              ? 'bg-[#0071e3] text-white shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200/60 dark:border-slate-700/60'
          }`}
        >
          <User className="w-3.5 h-3.5" />
          <span>Executive Summary</span>
        </button>

        <button
          onClick={() => setActiveTab('education')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeTab === 'education'
              ? 'bg-[#0071e3] text-white shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200/60 dark:border-slate-700/60'
          }`}
        >
          <GraduationCap className="w-3.5 h-3.5" />
          <span>Education</span>
        </button>

        <button
          onClick={() => setActiveTab('projects')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeTab === 'projects'
              ? 'bg-[#0071e3] text-white shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200/60 dark:border-slate-700/60'
          }`}
        >
          <FolderGit2 className="w-3.5 h-3.5" />
          <span>Key Projects</span>
        </button>

        <button
          onClick={() => setActiveTab('raw')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeTab === 'raw'
              ? 'bg-[#0071e3] text-white shadow-xs'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200/60 dark:border-slate-700/60'
          }`}
        >
          <FileCode2 className="w-3.5 h-3.5" />
          <span>Full Raw Stream</span>
        </button>
      </div>

      {/* Tab Content Display */}
      <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70 rounded-2xl p-5 min-h-[160px] text-xs sm:text-[13px] text-slate-800 dark:text-slate-200 leading-relaxed font-sans transition-colors duration-500">
        {activeTab === 'summary' && (
          <p className="leading-[1.7] text-slate-700 dark:text-slate-300">
            {sections.summary || 'No explicit executive summary section detected.'}
          </p>
        )}

        {activeTab === 'experience' && (
          <div className="space-y-3">
            {sections.experience && sections.experience.length > 0 ? (
              sections.experience.map((exp, idx) => (
                <div key={idx} className="p-3.5 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/80 rounded-xl shadow-2xs transition-colors duration-500">
                  <p className="leading-relaxed text-slate-700 dark:text-slate-300">{exp}</p>
                </div>
              ))
            ) : (
              <p className="text-slate-500">Experience bullets extracted in full raw stream.</p>
            )}
          </div>
        )}

        {activeTab === 'education' && (
          <div className="space-y-2.5">
            {sections.education && sections.education.length > 0 ? (
              sections.education.map((edu, idx) => (
                <div key={idx} className="p-3.5 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/80 rounded-xl shadow-2xs transition-colors duration-500">
                  <p className="leading-relaxed text-slate-700 dark:text-slate-300">{edu}</p>
                </div>
              ))
            ) : (
              <p className="text-slate-500">Education entries extracted in raw text.</p>
            )}
          </div>
        )}

        {activeTab === 'projects' && (
          <div className="space-y-2.5">
            {sections.projects && sections.projects.length > 0 ? (
              sections.projects.map((proj, idx) => (
                <div key={idx} className="p-3.5 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700/80 rounded-xl shadow-2xs transition-colors duration-500">
                  <p className="leading-relaxed text-slate-700 dark:text-slate-300">{proj}</p>
                </div>
              ))
            ) : (
              <p className="text-slate-500">Projects highlighted in skill inventory.</p>
            )}
          </div>
        )}

        {activeTab === 'raw' && (
          <pre className="font-mono text-[11px] leading-relaxed whitespace-pre-wrap text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200/80 dark:border-slate-700/80 max-h-80 overflow-y-auto transition-colors duration-500">
            {rawText}
          </pre>
        )}
      </div>

    </div>
  );
};
