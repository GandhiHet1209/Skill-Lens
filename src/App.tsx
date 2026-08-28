import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TopHeroScoreCard } from './components/Dashboard/TopHeroScoreCard';
import { KPIOverviewGrid } from './components/Dashboard/KPIOverviewGrid';
import { DashboardTabs } from './components/Dashboard/DashboardTabs';
import { SkillCategorizationView } from './components/Dashboard/SkillCategorizationView';
import { ATSComparisonSection } from './components/Dashboard/ATSComparisonSection';
import { RecommendationsList } from './components/Dashboard/RecommendationsList';
import { ResumeSectionViewer } from './components/Dashboard/ResumeSectionViewer';
import { OptimizedResumeView } from './components/Dashboard/OptimizedResumeView';
import { SampleResumesModal } from './components/SampleResumesModal';
import { HistoryDrawer } from './components/HistoryDrawer';
import { AuthModal, UserProfile } from './components/AuthModal';
import { LandingIntroduction } from './components/LandingIntroduction';
import { ScoreMethodologyModal } from './components/ScoreMethodologyModal';

import { FullResumeAnalysis } from './types/resume';
import { analyzeResumeApi } from './services/resumeAnalyzer';
import { Sparkles, Award, Target, ArrowRight, CheckCircle2, AlertOctagon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentAnalysis, setCurrentAnalysis] = useState<FullResumeAnalysis | null>(null);
  const [currentView, setCurrentView] = useState<'home' | 'upload'>('home');
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [isLoading, setIsLoading] = useState(false);
  const [isUpdatingAts, setIsUpdatingAts] = useState(false);
  const [history, setHistory] = useState<FullResumeAnalysis[]>([]);
  const [isSamplesModalOpen, setIsSamplesModalOpen] = useState(false);
  const [isHistoryDrawerOpen, setIsHistoryDrawerOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authInitialMode, setAuthInitialMode] = useState<'login' | 'register'>('register');
  const [pendingRedirectToUpload, setPendingRedirectToUpload] = useState(false);
  const [isMethodologyModalOpen, setIsMethodologyModalOpen] = useState(false);
  const [methodologyTab, setMethodologyTab] = useState<'skills' | 'ats' | 'overall'>('skills');

  const handleOpenMethodologyModal = (tab: 'skills' | 'ats' | 'overall' = 'skills') => {
    setMethodologyTab(tab);
    setIsMethodologyModalOpen(true);
  };

  // User Auth State
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem('skilllens_user') || localStorage.getItem('careeriq_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const handleLoginSuccess = (userProfile: UserProfile) => {
    setUser(userProfile);
    localStorage.setItem('skilllens_user', JSON.stringify(userProfile));
    // Immediately redirect to upload page after successful auth/registration
    setCurrentView('upload');
    setPendingRedirectToUpload(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('skilllens_user');
    localStorage.removeItem('careeriq_user');
    setCurrentView('home');
  };

  const handleOpenAuth = (mode: 'login' | 'register' = 'register') => {
    setAuthInitialMode(mode);
    setIsAuthModalOpen(true);
  };

  const handleGetStarted = () => {
    if (user) {
      setCurrentView('upload');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setAuthInitialMode('register');
      setPendingRedirectToUpload(true);
      setIsAuthModalOpen(true);
    }
  };

  // Theme state
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('skilllens_theme') || localStorage.getItem('careeriq_theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('skilllens_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Load saved history on startup
  useEffect(() => {
    try {
      const saved = localStorage.getItem('skilllens_history') || localStorage.getItem('careeriq_history');
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Failed to load history:', e);
    }
  }, []);

  const saveToHistory = (analysis: FullResumeAnalysis) => {
    setHistory((prev) => {
      const filtered = prev.filter((item) => item.id !== analysis.id);
      const updated = [analysis, ...filtered].slice(0, 10);
      try {
        localStorage.setItem('skilllens_history', JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to save history:', e);
      }
      return updated;
    });
  };

  const handleRunAnalysis = async (params: {
    file?: File;
    rawText?: string;
    jobDescription?: string;
  }) => {
    setIsLoading(true);
    try {
      const result = await analyzeResumeApi(params);
      setCurrentAnalysis(result);
      setActiveTab('overview');
      saveToHistory(result);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error('Analysis error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateJobDescription = async (newJd: string) => {
    if (!currentAnalysis) return;
    setIsUpdatingAts(true);
    try {
      const result = await analyzeResumeApi({
        rawText: currentAnalysis.rawText,
        jobDescription: newJd
      });
      setCurrentAnalysis(result);
      saveToHistory(result);
    } catch (e) {
      console.error('Failed to update job description:', e);
    } finally {
      setIsUpdatingAts(false);
    }
  };

  const handleSelectSample = (sample: { rawText: string; jobDescription: string; title: string }) => {
    handleRunAnalysis({
      rawText: sample.rawText,
      jobDescription: sample.jobDescription
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-[#0071e3] selection:text-white relative overflow-x-hidden transition-colors duration-500">
      
      {/* Background Ambient Glows */}
      <div className="fixed top-[-100px] left-[-100px] w-[500px] h-[500px] bg-blue-500/10 dark:bg-blue-600/15 rounded-full blur-[140px] pointer-events-none z-0 transition-colors duration-500" />
      <div className="fixed bottom-[-50px] right-[-50px] w-[400px] h-[400px] bg-indigo-500/10 dark:bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none z-0 transition-colors duration-500" />

      {/* Top Header */}
      <Header
        onOpenSamples={() => setIsSamplesModalOpen(true)}
        onOpenHistory={() => setIsHistoryDrawerOpen(true)}
        historyCount={history.length}
        hasAnalysis={!!currentAnalysis}
        onReset={() => {
          setCurrentAnalysis(null);
          setCurrentView('home');
          setActiveTab('overview');
        }}
        theme={theme}
        onToggleTheme={toggleTheme}
        user={user}
        onOpenAuth={() => handleOpenAuth('register')}
        onLogout={handleLogout}
        currentView={currentAnalysis ? 'dashboard' : currentView}
        onOpenMethodologyModal={() => handleOpenMethodologyModal('skills')}
        onGoHome={() => {
          setCurrentAnalysis(null);
          setCurrentView('home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onGoToUpload={handleGetStarted}
      />

      {/* Main Container */}
      <main className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-4 relative z-10">
        
        {currentAnalysis ? (
          /* Analysis Dashboard State */
          <div className="space-y-6">
            
            {/* Tabbed View Navigation */}
            <DashboardTabs
              activeTab={activeTab}
              onChangeTab={setActiveTab}
              skillsCount={currentAnalysis.detectedSkills.length}
              atsScore={currentAnalysis.atsAnalysis?.atsScore}
              recsCount={currentAnalysis.recommendations.length}
              optimizedScore={currentAnalysis.optimizedResume?.stats?.projectedScore}
            />

            {/* Tab Views Container with Motion Fade */}
            <AnimatePresence mode="wait">
              
              {/* TAB 1: EXECUTIVE OVERVIEW */}
              {activeTab === 'overview' && (
                <motion.div
                  key="overview-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  {/* Top Score Hero Card */}
                  <TopHeroScoreCard
                    analysis={currentAnalysis}
                    onReanalyze={() => setCurrentAnalysis(null)}
                    onNavigateToTab={setActiveTab}
                    onOpenMethodologyModal={handleOpenMethodologyModal}
                  />

                  {/* Interactive KPI Overview Grid */}
                  <KPIOverviewGrid
                    analysis={currentAnalysis}
                    onSelectTab={setActiveTab}
                  />

                  {/* Executive Spotlight Preview Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    {/* Skills Spotlight */}
                    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 flex flex-col justify-between hover:border-blue-400 dark:hover:border-blue-500 transition-all shadow-2xs">
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2 text-[#0071e3] dark:text-blue-400 font-bold text-xs uppercase tracking-wider">
                            <Award className="w-4 h-4" />
                            <span>Skills Competency</span>
                          </div>
                          <span className="text-xs font-bold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 rounded-full border border-slate-200/80 dark:border-slate-700">
                            {currentAnalysis.detectedSkills.length} Total
                          </span>
                        </div>

                        <p className="text-sm font-bold text-slate-900 dark:text-white mb-2">
                          Skill Intelligence Inventory
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 line-clamp-2">
                          Categorized into languages, frameworks, cloud, databases, and soft skills with AI confidence ratings.
                        </p>

                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {currentAnalysis.detectedSkills.slice(0, 5).map((skill, idx) => (
                            <span key={idx} className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-[#0071e3] dark:text-blue-300 border border-blue-200/60 dark:border-blue-800/60">
                              {skill.name}
                            </span>
                          ))}
                          {currentAnalysis.detectedSkills.length > 5 && (
                            <span className="text-[11px] font-semibold px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                              +{currentAnalysis.detectedSkills.length - 5} more
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        onClick={() => setActiveTab('skills')}
                        className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-[#0071e3] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/60 border border-blue-200/60 dark:border-blue-800/60 transition-colors flex items-center justify-center gap-1.5 group"
                      >
                        <span>View Skill Intelligence Tab</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>

                    {/* ATS Spotlight */}
                    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 flex flex-col justify-between hover:border-cyan-400 dark:hover:border-cyan-500 transition-all shadow-2xs">
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400 font-bold text-xs uppercase tracking-wider">
                            <Target className="w-4 h-4" />
                            <span>ATS Compatibility</span>
                          </div>
                          <span className="text-xs font-bold text-cyan-700 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-950/60 px-2.5 py-0.5 rounded-full border border-cyan-200/80 dark:border-cyan-800/80">
                            {currentAnalysis.atsAnalysis ? `${currentAnalysis.atsAnalysis.atsScore}% Match` : 'No JD Pasted'}
                          </span>
                        </div>

                        <p className="text-sm font-bold text-slate-900 dark:text-white mb-2">
                          Job Description Match Engine
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 line-clamp-2">
                          Compare resume against specific job postings to extract missing keywords and boost callback odds.
                        </p>

                        {currentAnalysis.atsAnalysis ? (
                          <div className="space-y-2 mb-4">
                            <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                              <span>Matched Keywords:</span>
                              <span className="font-bold text-emerald-600 dark:text-emerald-400">{currentAnalysis.atsAnalysis.matchedSkills.length}</span>
                            </div>
                            <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                              <span>Missing Keywords:</span>
                              <span className="font-bold text-rose-600 dark:text-rose-400">{currentAnalysis.atsAnalysis.missingSkills.length}</span>
                            </div>
                          </div>
                        ) : (
                          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70 text-xs text-slate-500 dark:text-slate-400 mb-4">
                            Paste a job description to calculate vector match scores and skill gap warnings.
                          </div>
                        )}
                      </div>

                      <button
                        onClick={() => setActiveTab('ats')}
                        className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-cyan-700 dark:text-cyan-300 bg-cyan-50 dark:bg-cyan-950/60 hover:bg-cyan-100 dark:hover:bg-cyan-900/60 border border-cyan-200/80 dark:border-cyan-800/80 transition-colors flex items-center justify-center gap-1.5 group"
                      >
                        <span>Open ATS Match Engine</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>

                    {/* AI Recommendations Spotlight */}
                    <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 flex flex-col justify-between hover:border-amber-400 dark:hover:border-amber-500 transition-all shadow-2xs">
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold text-xs uppercase tracking-wider">
                            <Sparkles className="w-4 h-4" />
                            <span>Actionable Fixes</span>
                          </div>
                          <span className="text-xs font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 px-2.5 py-0.5 rounded-full border border-amber-200/80 dark:border-amber-800/80">
                            {currentAnalysis.recommendations.length} Items
                          </span>
                        </div>

                        <p className="text-sm font-bold text-slate-900 dark:text-white mb-2">
                          High Impact Recommendations
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 line-clamp-2">
                          Step-by-step guidance, before & after metric examples, and formatting fixes.
                        </p>

                        <div className="space-y-2 mb-4">
                          {currentAnalysis.recommendations.slice(0, 2).map((rec, idx) => (
                            <div key={idx} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70 text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2">
                              <AlertOctagon className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                              <span className="line-clamp-1 font-medium">{rec.title}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={() => setActiveTab('recommendations')}
                        className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-100 dark:hover:bg-amber-900/60 border border-amber-200/80 dark:border-amber-800/80 transition-colors flex items-center justify-center gap-1.5 group"
                      >
                        <span>View All Recommendations</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>

                  </div>
                </motion.div>
              )}

              {/* TAB 2: OPTIMIZED RESUME */}
              {activeTab === 'optimized' && (
                <motion.div
                  key="optimized-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <OptimizedResumeView
                    analysis={currentAnalysis}
                    onUpdateAnalysis={(upd) => {
                      setCurrentAnalysis(upd);
                      saveToHistory(upd);
                    }}
                  />
                </motion.div>
              )}

              {/* TAB 3: SKILL INTELLIGENCE */}
              {activeTab === 'skills' && (
                <motion.div
                  key="skills-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <SkillCategorizationView
                    skills={currentAnalysis.detectedSkills}
                    onOpenMethodologyModal={handleOpenMethodologyModal}
                  />
                </motion.div>
              )}

              {/* TAB 4: ATS JOB MATCH */}
              {activeTab === 'ats' && (
                <motion.div
                  key="ats-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <ATSComparisonSection
                    atsAnalysis={currentAnalysis.atsAnalysis}
                    onUpdateJobDescription={handleUpdateJobDescription}
                    isAnalyzing={isUpdatingAts}
                    onOpenMethodologyModal={handleOpenMethodologyModal}
                    onNavigateToOptimized={() => setActiveTab('optimized')}
                  />
                </motion.div>
              )}

              {/* TAB 5: RECOMMENDATIONS */}
              {activeTab === 'recommendations' && (
                <motion.div
                  key="recommendations-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <RecommendationsList
                    recommendations={currentAnalysis.recommendations}
                    onNavigateToOptimized={() => setActiveTab('optimized')}
                  />
                </motion.div>
              )}

              {/* TAB 6: PARSED SECTIONS */}
              {activeTab === 'sections' && (
                <motion.div
                  key="sections-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <ResumeSectionViewer
                    sections={currentAnalysis.resumeData.sections}
                    rawText={currentAnalysis.rawText}
                  />
                </motion.div>
              )}

            </AnimatePresence>

          </div>
        ) : currentView === 'upload' ? (
          /* Dedicated Upload & Analyze Screen */
          <HeroSection
            onAnalyze={handleRunAnalysis}
            isLoading={isLoading}
            onSelectSample={() => setIsSamplesModalOpen(true)}
            theme={theme}
          />
        ) : (
          /* Modern Introduction Page */
          <LandingIntroduction
            onGetStarted={handleGetStarted}
            onOpenAuth={() => handleOpenAuth('register')}
            theme={theme}
          />
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md py-8 text-center text-xs text-slate-500 dark:text-slate-400 mt-12 relative z-10 transition-colors duration-500">
        <div className="w-full px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-900 dark:text-white">Skill-Lens</span>
            <span>— Commercial AI Career Intelligence Platform</span>
          </div>

          <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400">
            <span>Powered by Gemini 2.5 Flash</span>
            <span>•</span>
            <span>ATS Engine v2.4</span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              Privacy First
            </span>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <SampleResumesModal
        isOpen={isSamplesModalOpen}
        onClose={() => setIsSamplesModalOpen(false)}
        onSelect={handleSelectSample}
      />

      <HistoryDrawer
        isOpen={isHistoryDrawerOpen}
        onClose={() => setIsHistoryDrawerOpen(false)}
        history={history}
        onSelectHistoryItem={(item) => {
          setCurrentAnalysis(item);
          setActiveTab('overview');
        }}
        onClearHistory={() => {
          setHistory([]);
          localStorage.removeItem('skilllens_history');
          localStorage.removeItem('careeriq_history');
        }}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
        initialMode={authInitialMode}
      />

      <ScoreMethodologyModal
        isOpen={isMethodologyModalOpen}
        onClose={() => setIsMethodologyModalOpen(false)}
        defaultTab={methodologyTab}
      />

    </div>
  );
}
