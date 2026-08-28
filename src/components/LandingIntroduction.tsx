import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  ArrowRight,
  Upload,
  Zap,
  Target,
  Award,
  ShieldCheck,
  CheckCircle2,
  FileText,
  BarChart3,
  Cpu,
  UserPlus,
  ChevronDown,
  Layers,
  Search,
  Sparkle,
  TrendingUp,
  Sliders,
  Check
} from 'lucide-react';
import { InteractiveMouseGlow } from './InteractiveMouseGlow';

interface LandingIntroductionProps {
  onGetStarted: () => void;
  onOpenAuth: () => void;
  theme?: 'light' | 'dark';
}

export const LandingIntroduction: React.FC<LandingIntroductionProps> = ({
  onGetStarted,
  onOpenAuth,
  theme = 'light'
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  // Apple-style scale & opacity transforms for sticky sections
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.94]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0.3]);
  const showcaseScale = useTransform(scrollYProgress, [0.15, 0.35], [0.9, 1]);
  const showcaseOpacity = useTransform(scrollYProgress, [0.15, 0.3], [0, 1]);

  const [activeStep, setActiveStep] = useState(0);
  const [beforeAfterToggle, setBeforeAfterToggle] = useState<'before' | 'after'>('after');

  const steps = [
    {
      id: '01',
      title: 'Neural Layout Extraction',
      subtitle: 'Parses raw PDFs & DOCX into clean structured JSON fields with 99.4% accuracy.',
      icon: Cpu,
      color: 'from-blue-500 to-cyan-400',
      tag: 'Step 1: Ingestion',
      details: [
        'Multi-column layout reconstruction',
        'Contact info & LinkedIn extraction',
        'Work experience timeline parsing',
        'Normalized skill taxonomy mapping'
      ]
    },
    {
      id: '02',
      title: 'ATS Semantic Vector Match',
      subtitle: 'Compares your experience against target Job Descriptions using Gemini embeddings.',
      icon: Target,
      color: 'from-indigo-500 to-purple-500',
      tag: 'Step 2: Vector Intelligence',
      details: [
        'Missing high-density keyword alert',
        'Role-fit percentage calculation',
        'Hard skill vs soft skill breakdown',
        'Seniority & domain match scoring'
      ]
    },
    {
      id: '03',
      title: 'Metric Bullet Optimization',
      subtitle: 'Transforms weak, passive bullet points into quantified executive achievement statements.',
      icon: Sparkles,
      color: 'from-amber-500 to-orange-500',
      tag: 'Step 3: Executive Refinement',
      details: [
        'Google XYZ formula application (Accomplished X by Y as measured by Z)',
        'Action verb strength scoring',
        'Grammar & brevity auto-fixes',
        'Exportable instant feedback PDF'
      ]
    }
  ];

  const features = [
    {
      title: 'Instant 100-Point Audit',
      description: 'Comprehensive scoring algorithm evaluating ATS readability, metric density, and structure.',
      icon: Zap,
      accent: 'text-blue-500',
      bg: 'bg-blue-50 dark:bg-blue-950/50 border-blue-200/60 dark:border-blue-800/60'
    },
    {
      title: 'Job Description Match',
      description: 'Paste any job vacancy to pinpoint missing skills and align keywords with hiring algorithms.',
      icon: Target,
      accent: 'text-cyan-500',
      bg: 'bg-cyan-50 dark:bg-cyan-950/50 border-cyan-200/60 dark:border-cyan-800/60'
    },
    {
      title: 'Categorized Skill Taxonomy',
      description: 'Automatic skill detection categorized into Languages, Frameworks, Cloud, Databases & Leadership.',
      icon: Award,
      accent: 'text-indigo-500',
      bg: 'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-200/60 dark:border-indigo-800/60'
    },
    {
      title: '100% Private & Secure',
      description: 'Your career profile data is processed in-memory without persistent public retention or selling.',
      icon: ShieldCheck,
      accent: 'text-emerald-500',
      bg: 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200/60 dark:border-emerald-800/60'
    }
  ];

  return (
    <div ref={containerRef} className="relative z-10 w-full overflow-hidden">
      
      {/* Interactive Cursor Background Glow Canvas Effect */}
      <InteractiveMouseGlow theme={theme} density="high" />

      {/* Scroll Progress Bar at Top */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#0071e3] z-50 origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      {/* SECTION 1: APPLE HERO SHOWCASE */}
      <motion.section
        className="relative pt-8 pb-16 lg:pt-16 lg:pb-24 text-center w-full mx-auto"
      >
        {/* Apple Style Floating Badge */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-900 text-white dark:bg-slate-800 dark:text-white border border-slate-700 shadow-md mb-8 cursor-pointer hover:bg-slate-800 transition-all"
          onClick={onOpenAuth}
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-400" />
          </span>
          <span className="text-xs font-bold tracking-wide">
            Introducing Skill-Lens v2.4
          </span>
          <span className="text-[10px] uppercase font-extrabold px-2.5 py-0.5 rounded-full bg-blue-600 text-white border border-blue-400">
            Sign Up Free
          </span>
        </motion.div>

        {/* Big Apple Headlines */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight text-slate-950 dark:text-white mb-6 leading-[1.05]"
        >
          See Your Skills Clearly. <br />
          <span className="bg-gradient-to-r from-[#0071e3] via-blue-600 to-indigo-600 dark:from-blue-400 dark:via-cyan-400 dark:to-indigo-400 bg-clip-text text-transparent">
            Powered by AI.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg sm:text-2xl text-slate-800 dark:text-slate-200 max-w-3xl mx-auto mb-10 font-medium leading-relaxed"
        >
          Put your resume under the lens. Instantly find skill gaps, boost your ATS score, and get personalized tips to land more interviews.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <button
            onClick={onGetStarted}
            className="w-full sm:w-auto py-4 px-8 rounded-2xl font-extrabold text-sm text-white bg-[#0071e3] hover:bg-blue-600 shadow-xl shadow-blue-500/25 transition-all duration-300 hover:scale-[1.03] flex items-center justify-center gap-2.5 cursor-pointer group"
          >
            <Sparkles className="w-4 h-4 text-white group-hover:rotate-12 transition-transform" />
            <span>Audit Your Profile Now</span>
            <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onOpenAuth}
            className="w-full sm:w-auto py-4 px-8 rounded-2xl font-bold text-sm text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-800 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
          >
            <UserPlus className="w-4 h-4 text-[#0071e3] dark:text-blue-400" />
            <span>Create Account / Sign In</span>
          </button>
        </motion.div>

        {/* Interactive Preview Mockup Box (Apple Style Floating Glass Canvas) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative w-full mx-auto rounded-3xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 lg:p-10 shadow-2xl backdrop-blur-xl text-left overflow-hidden group"
        >
          {/* Subtle Glass Glow Effect */}
          <div className="absolute top-0 right-0 -mt-12 -mr-12 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-400" />
              <div className="w-3 h-3 rounded-full bg-amber-400" />
              <div className="w-3 h-3 rounded-full bg-emerald-400" />
              <span className="text-xs font-mono text-slate-400 ml-2">career_audit_live_demo.json</span>
            </div>
            <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/80 px-2.5 py-0.5 rounded-full border border-emerald-200/60 dark:border-emerald-800/60">
              Live Interactive Preview
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Overall Career Score</div>
              <div className="text-3xl font-extrabold text-slate-900 dark:text-white flex items-baseline gap-1">
                <span>92</span>
                <span className="text-xs text-slate-500 font-normal">/100</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-emerald-500 w-[92%]" />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">ATS JD Match</div>
              <div className="text-3xl font-extrabold text-[#0071e3] dark:text-blue-400 flex items-baseline gap-1">
                <span>88%</span>
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 font-medium">
                14 Matched • 2 Missing Keywords
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Extracted Skills</div>
              <div className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 flex items-baseline gap-1">
                <span>18</span>
                <span className="text-xs text-slate-500 font-normal">Tags</span>
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 font-medium">
                React, TypeScript, AWS, Docker...
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Scroll down to explore the 3-step engine or start uploading below</span>
            <ChevronDown className="w-4 h-4 animate-bounce text-[#0071e3]" />
          </div>
        </motion.div>
      </motion.section>


      {/* SECTION 2: APPLE INTERACTIVE SCROLL SHOWCASE (STICKY THREE STEP ENGINE) */}
      <section className="py-20 w-full mx-auto">
        
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-[#0071e3] dark:text-blue-400 uppercase tracking-widest bg-blue-50 dark:bg-blue-950 px-3 py-1 rounded-full border border-blue-200/60 dark:border-blue-800/60">
            Interactive AI Engine
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white mt-4 tracking-tight">
            How Skill-Lens Works
          </h2>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-3 max-w-2xl mx-auto">
            Click through the interactive steps below to see how our engine turns raw application files into job-winning career profiles.
          </p>
        </div>

        {/* Step Selector Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            const isSelected = activeStep === idx;
            return (
              <button
                key={s.id}
                onClick={() => setActiveStep(idx)}
                className={`p-5 rounded-2xl text-left border transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'bg-white dark:bg-slate-900 border-[#0071e3] dark:border-blue-500 shadow-xl'
                    : 'bg-slate-50 dark:bg-slate-900/40 border-slate-200/80 dark:border-slate-800 opacity-70 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-extrabold text-slate-400">{s.id}</span>
                  <div className={`p-2 rounded-xl bg-gradient-to-r ${s.color} text-white shadow-xs`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                  {s.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                  {s.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Step Showcase Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="text-xs font-bold text-[#0071e3] dark:text-blue-400 uppercase tracking-wider">
                  {steps[activeStep].tag}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-2 mb-4 tracking-tight">
                  {steps[activeStep].title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                  {steps[activeStep].subtitle}
                </p>

                <div className="space-y-3">
                  {steps[activeStep].details.map((detail, dIdx) => (
                    <div key={dIdx} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" />
                      </div>
                      <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                        {detail}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center gap-4">
                  <button
                    onClick={onGetStarted}
                    className="py-3 px-6 bg-[#0071e3] hover:bg-blue-600 text-white font-bold rounded-xl text-xs transition-colors flex items-center gap-2 cursor-pointer shadow-md shadow-blue-500/20"
                  >
                    <span>Test This Step</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs text-slate-400">Takes less than 3 seconds</span>
                </div>
              </div>

              {/* Interactive Visual Card inside Step */}
              <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl p-6 relative">
                {activeStep === 0 && (
                  <div className="space-y-3 font-mono text-xs">
                    <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/60 dark:border-slate-700 text-slate-800 dark:text-slate-200">
                      <span className="text-blue-500 font-bold">RAW PDF:</span> "Senior Software Engineer with 6+ yrs leading React/Node teams."
                    </div>
                    <div className="p-3 bg-emerald-50 dark:bg-emerald-950/60 rounded-xl border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300">
                      <span className="font-bold">JSON OUTPUT:</span> &#123; role: "Senior Software Engineer", YOE: 6, skills: ["React", "Node.js"] &#125;
                    </div>
                  </div>
                )}

                {activeStep === 1 && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
                      <span>Target: Staff Frontend Engineer</span>
                      <span className="text-emerald-600 dark:text-emerald-400">88% Match</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 text-[11px] font-bold">
                        ✓ TypeScript
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 text-[11px] font-bold">
                        ✓ Next.js
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-400 text-[11px] font-bold">
                        ✕ GraphQL (Missing)
                      </span>
                    </div>
                  </div>
                )}

                {activeStep === 2 && (
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Bullet Point Optimizer</span>
                      <div className="flex bg-slate-200 dark:bg-slate-700 p-0.5 rounded-lg text-[10px] font-bold">
                        <button
                          onClick={() => setBeforeAfterToggle('before')}
                          className={`px-2 py-1 rounded-md transition-colors ${beforeAfterToggle === 'before' ? 'bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow-xs' : 'text-slate-500'}`}
                        >
                          Weak Before
                        </button>
                        <button
                          onClick={() => setBeforeAfterToggle('after')}
                          className={`px-2 py-1 rounded-md transition-colors ${beforeAfterToggle === 'after' ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs' : 'text-slate-500'}`}
                        >
                          AI After
                        </button>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs leading-relaxed">
                      {beforeAfterToggle === 'before' ? (
                        <p className="text-slate-500 dark:text-slate-400 italic">
                          "Worked on improving web app speed and fixed bugs."
                        </p>
                      ) : (
                        <p className="text-emerald-700 dark:text-emerald-300 font-medium">
                          "Optimized core web vitals and reduced LCP by 42% across 1.2M monthly active users, resolving 150+ critical production bugs."
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>

            </div>
          </motion.div>
        </AnimatePresence>

      </section>


      {/* SECTION 3: KEY VALUE POINTS GRID */}
      <section className="py-16 w-full mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Engineered for Job Seekers & Tech Leaders
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2">
            Everything you need to beat ATS filters and land high-paying interviews.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, idx) => {
            const Icon = f.icon;
            return (
              <div
                key={idx}
                className={`p-6 rounded-3xl border ${f.bg} transition-all duration-300 hover:scale-[1.02] flex flex-col justify-between`}
              >
                <div>
                  <div className="w-10 h-10 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center mb-4 shadow-xs">
                    <Icon className={`w-5 h-5 ${f.accent}`} />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
                    {f.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {f.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>


      {/* SECTION 4: FINAL CALL TO ACTION BANNER */}
      <section className="py-16 w-full mx-auto text-center">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          
          <h2 className="text-3xl sm:text-5xl font-black mb-4 tracking-tight">
            Ready to Optimize Your Career Profile?
          </h2>
          <p className="text-sm sm:text-base text-blue-100 max-w-2xl mx-auto mb-8 font-normal">
            Upload your application document or paste raw text to run your AI intelligence audit instantly.
          </p>

          <div className="flex items-center justify-center">
            <button
              onClick={onGetStarted}
              className="w-full sm:w-auto py-4 px-10 bg-white text-[#0071e3] hover:bg-slate-100 font-extrabold rounded-2xl text-sm transition-all shadow-xl flex items-center justify-center gap-2.5 cursor-pointer hover:scale-[1.02]"
            >
              <Upload className="w-4.5 h-4.5 text-[#0071e3]" />
              <span>Get Started Now — It's Free</span>
              <ArrowRight className="w-4 h-4 text-[#0071e3]" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
