import React from 'react';

interface SkillLensLogoProps {
  iconOnly?: boolean;
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const SkillLensIconMark: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="slGradHeader" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="100%" stopColor="#818cf8" />
      </linearGradient>
    </defs>
    {/* Outer Intelligence / Growth Ring with dynamic dash */}
    <circle cx="16" cy="16" r="13" stroke="url(#slGradHeader)" strokeWidth="2.5" strokeDasharray="52 18" strokeLinecap="round" />
    {/* Ascending Career Vector / Optical Lens Focus */}
    <path d="M9 21L14.5 15.5L17.5 18.5L22 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M17.5 12H22V16.5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    {/* AI Quantum Node */}
    <circle cx="9" cy="11" r="2.2" fill="#38bdf8" />
  </svg>
);

export const SkillLensLogo: React.FC<SkillLensLogoProps> = ({
  iconOnly = false,
  size = 'md',
  showTagline = true,
}) => {
  const iconSizeClass = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  const svgSizeClass = size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-6 h-6' : 'w-5 h-5';
  const textSizeClass = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <div className="flex items-center gap-3 select-none">
      {/* Brand Icon Box */}
      <div className={`relative flex items-center justify-center ${iconSizeClass} rounded-xl bg-gradient-to-br from-[#0071e3] via-indigo-600 to-sky-500 text-white shadow-md shadow-blue-500/20 ring-1 ring-white/20 group-hover:scale-105 transition-all duration-300 shrink-0`}>
        <SkillLensIconMark className={`${svgSizeClass} text-white group-hover:rotate-6 transition-transform duration-300`} />
      </div>

      {!iconOnly && (
        <div>
          <div className="flex items-center gap-2">
            <span className={`${textSizeClass} font-bold tracking-tight text-slate-900 dark:text-white font-sans transition-colors duration-500`}>
              Skill<span className="text-[#0071e3] dark:text-blue-400">-</span><span className="bg-gradient-to-r from-[#0071e3] to-indigo-500 bg-clip-text text-transparent">Lens</span>
            </span>
          </div>
          {showTagline && (
            <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block font-normal transition-colors duration-500">
              Professional AI Career Intelligence Platform
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export const CareerIQLogo = SkillLensLogo;
export const CareerIQIconMark = SkillLensIconMark;
