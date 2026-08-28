import React, { useState } from 'react';
import { Sparkles, FileText, Bookmark, Sun, Moon, User, LogIn, LogOut, ChevronDown, Home, Upload, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile } from './AuthModal';
import { SkillLensLogo } from './SkillLensLogo';

interface HeaderProps {
  onOpenSamples: () => void;
  onOpenHistory: () => void;
  historyCount: number;
  hasAnalysis: boolean;
  onReset: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  user: UserProfile | null;
  onOpenAuth: () => void;
  onLogout: () => void;
  currentView?: 'home' | 'upload' | 'dashboard';
  onGoHome?: () => void;
  onGoToUpload?: () => void;
  onOpenMethodologyModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSamples,
  onOpenHistory,
  historyCount,
  hasAnalysis,
  onReset,
  theme,
  onToggleTheme,
  user,
  onOpenAuth,
  onLogout,
  currentView = 'home',
  onGoHome,
  onGoToUpload,
  onOpenMethodologyModal,
}) => {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-white/80 dark:bg-slate-900/80 border-b border-slate-200/80 dark:border-slate-800/80 px-4 sm:px-6 lg:px-8 py-3.5 transition-colors duration-500 shadow-xs">
      <div className="w-full flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <div 
          onClick={onGoHome || onReset}
          className="cursor-pointer group select-none"
        >
          <SkillLensLogo />
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">

          {/* Navigation link back to Introduction */}
          {currentView !== 'home' && onGoHome && (
            <button
              onClick={onGoHome}
              className="text-xs font-semibold px-3 py-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100/80 dark:bg-slate-800/60 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Home className="w-3.5 h-3.5 text-blue-500" />
              <span className="hidden md:inline">Introduction</span>
            </button>
          )}

          {/* Navigation link to Upload page - only when authenticated */}
          {user && currentView === 'home' && onGoToUpload && (
            <button
              onClick={onGoToUpload}
              className="text-xs font-bold px-3.5 py-2 rounded-xl text-white bg-[#0071e3] hover:bg-blue-600 transition-all flex items-center gap-1.5 shadow-sm shadow-blue-500/20 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Upload Application</span>
            </button>
          )}
          
          {/* Animated Light/Dark Theme Switcher */}
          <button
            onClick={onToggleTheme}
            aria-label="Toggle Light / Dark Mode"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="relative flex items-center justify-between w-14 h-8 p-1 rounded-full bg-slate-200/90 dark:bg-slate-800 border border-slate-300/80 dark:border-slate-700/80 transition-colors duration-500 cursor-pointer shadow-inner shrink-0 group"
          >
            <Sun className="w-3.5 h-3.5 text-amber-500 ml-0.5" />
            <Moon className="w-3.5 h-3.5 text-blue-400 mr-0.5" />
            
            <motion.div
              className="absolute top-1 left-1 w-6 h-6 rounded-full bg-white dark:bg-slate-900 shadow-md flex items-center justify-center z-10 border border-slate-200/80 dark:border-slate-700/80"
              animate={{
                x: theme === 'dark' ? 24 : 0,
                rotate: theme === 'dark' ? 360 : 0,
              }}
              transition={{ type: 'spring', stiffness: 500, damping: 32 }}
            >
              {theme === 'dark' ? (
                <Moon className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              ) : (
                <Sun className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              )}
            </motion.div>
          </button>

          {hasAnalysis && (
            <button
              onClick={onReset}
              className="text-xs font-semibold px-3.5 py-2 rounded-xl text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 border border-slate-200/80 dark:border-slate-700/80 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span className="hidden xs:inline">New Analysis</span>
            </button>
          )}

          {/* Score Methodology Guide Button */}
          {onOpenMethodologyModal && (
            <button
              onClick={onOpenMethodologyModal}
              title="View Scoring Criteria & Benchmark Basis"
              className="text-xs font-semibold px-3 py-2 rounded-xl text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 border border-slate-200/80 dark:border-slate-700/80 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
              <span className="hidden lg:inline">Score Methodology</span>
            </button>
          )}

          {/* Sample Resumes Launcher */}
          <button
            onClick={onOpenSamples}
            className="text-xs font-semibold px-3.5 py-2 rounded-xl text-[#0071e3] dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 bg-blue-50/80 dark:bg-blue-950/60 hover:bg-blue-100/80 dark:hover:bg-blue-900/60 border border-blue-200/80 dark:border-blue-800/80 transition-all flex items-center gap-1.5 shadow-2xs cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span className="hidden xs:inline">Try Sample Profiles</span>
            <span className="xs:hidden">Samples</span>
          </button>

          {/* Saved History - only when authenticated */}
          {user && (
            <button
              onClick={onOpenHistory}
              className="relative text-xs font-semibold px-3.5 py-2 rounded-xl text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 border border-slate-200/80 dark:border-slate-700/80 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Bookmark className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span className="hidden sm:inline">Saved Audits</span>
              {historyCount > 0 && (
                <span className="ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-[#0071e3] text-white">
                  {historyCount}
                </span>
              )}
            </button>
          )}

          {/* User Profile / Auth State Button */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/90 hover:bg-slate-200/80 dark:hover:bg-slate-700/80 border border-slate-200/80 dark:border-slate-700/80 transition-colors cursor-pointer"
              >
                {user.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={user.name}
                    className="w-6 h-6 rounded-lg object-cover border border-blue-400/50"
                  />
                ) : (
                  <div className="w-6 h-6 rounded-lg bg-[#0071e3] text-white text-[11px] font-bold flex items-center justify-center">
                    {user.name.charAt(0)}
                  </div>
                )}
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200 max-w-[100px] truncate hidden xs:inline">
                  {user.name}
                </span>
                <span className="text-[10px] font-extrabold px-1.5 py-0.2 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-300/50">
                  {user.plan}
                </span>
                <ChevronDown className="w-3 h-3 text-slate-400 ml-0.5" />
              </button>

              <AnimatePresence>
                {isProfileMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl shadow-xl p-2 z-50"
                  >
                    <div className="p-2 border-b border-slate-100 dark:border-slate-800">
                      <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{user.name}</p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{user.email}</p>
                    </div>

                    <button
                      onClick={() => {
                        onLogout();
                        setIsProfileMenuOpen(false);
                      }}
                      className="w-full mt-1 p-2 text-left text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 rounded-xl transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="text-xs font-bold px-3.5 py-2 rounded-xl text-white bg-[#0071e3] hover:bg-blue-600 transition-all flex items-center gap-1.5 shadow-sm shadow-blue-500/20 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Sign In / Register</span>
            </button>
          )}

        </div>

      </div>
    </header>
  );
};

