import React from 'react';
import { X, Sparkles, UserCheck, ArrowRight } from 'lucide-react';
import { SAMPLE_RESUME_TEXTS, SAMPLE_JOB_DESCRIPTIONS } from '../utils/sampleData';

interface SampleResumesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (sample: { rawText: string; jobDescription: string; title: string }) => void;
}

export const SampleResumesModal: React.FC<SampleResumesModalProps> = ({
  isOpen,
  onClose,
  onSelect
}) => {
  if (!isOpen) return null;

  const samples = [
    {
      id: 'fullStack',
      title: 'Alexander Wong - Senior Full Stack Engineer',
      subtitle: '6+ Years Exp | React 18, Next.js, Node.js, AWS, Docker',
      score: 92,
      rawText: SAMPLE_RESUME_TEXTS.fullStack,
      jobDescription: SAMPLE_JOB_DESCRIPTIONS.fullStack
    },
    {
      id: 'dataScientist',
      title: 'Dr. Sophia Chen - Senior AI / ML Engineer',
      subtitle: '5+ Years Exp | PyTorch, LLMs, RAG, spaCy, FastAPI, Pinecone',
      score: 94,
      rawText: SAMPLE_RESUME_TEXTS.dataScientist,
      jobDescription: SAMPLE_JOB_DESCRIPTIONS.dataScientist
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative overflow-hidden transition-colors duration-500">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 border border-slate-200/80 dark:border-slate-700/80 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-[#0071e3] dark:text-blue-400" />
          <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight transition-colors duration-500">
            Select Commercial Sample Career Profile
          </h3>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 transition-colors duration-500">
          Test the Skill-Lens AI platform instantly with production-grade candidate profiles and target job descriptions.
        </p>

        <div className="space-y-4">
          {samples.map((s) => (
            <div
              key={s.id}
              onClick={() => {
                onSelect({ rawText: s.rawText, jobDescription: s.jobDescription, title: s.title });
                onClose();
              }}
              className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 hover:border-[#0071e3] dark:hover:border-blue-500 hover:bg-blue-50/30 dark:hover:bg-blue-950/30 cursor-pointer transition-all duration-300 group"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-[#0071e3] dark:text-blue-400" />
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#0071e3] dark:group-hover:text-blue-400 transition-colors">
                    {s.title}
                  </h4>
                </div>
                <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-200/80 dark:border-emerald-800/80">
                  {s.score}% Pre-score
                </span>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">{s.subtitle}</p>

              <div className="flex items-center justify-between text-xs text-[#0071e3] dark:text-blue-400 font-semibold group-hover:translate-x-1 transition-transform">
                <span>Analyze with Target Job Description</span>
                <ArrowRight className="w-4 h-4 text-[#0071e3] dark:text-blue-400" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
