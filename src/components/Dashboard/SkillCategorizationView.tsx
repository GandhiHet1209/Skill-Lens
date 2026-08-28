import React, { useState } from 'react';
import { Award, Code2, Cloud, Database, Shield, Sparkles, Wrench, Info, HelpCircle, ChevronRight, Layers, Box } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SkillItem } from '../../types/resume';
import { processSkillsIntoEcosystems } from '../../utils/skillEcosystem';

interface SkillCategorizationViewProps {
  skills: SkillItem[];
  onOpenMethodologyModal?: (tab?: 'skills' | 'ats' | 'overall') => void;
}

export const SkillCategorizationView: React.FC<SkillCategorizationViewProps> = ({
  skills,
  onOpenMethodologyModal
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const { ecosystemGroups, standaloneCategories } = processSkillsIntoEcosystems(skills);

  // Filter selection handlers
  const filterOptions = [
    { id: 'all', label: 'All Stacks & Ecosystems', icon: Award, count: skills.length },
    ...ecosystemGroups.map(group => ({
      id: `eco_${group.languageName.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
      label: `${group.languageName} Ecosystem`,
      icon: Code2,
      count: (group.languageSkill ? 1 : 0) + group.dependentSkills.length,
      group
    })),
    ...standaloneCategories.map(cat => ({
      id: `cat_${cat.categoryKey}`,
      label: cat.categoryLabel,
      icon: cat.categoryKey === 'cloud_devops' ? Cloud :
            cat.categoryKey === 'databases' ? Database :
            cat.categoryKey === 'cybersecurity' ? Shield :
            cat.categoryKey === 'soft_skills' ? Sparkles : Wrench,
      count: cat.skills.length,
      cat
    }))
  ];

  // Determine which groups to show based on activeFilter
  const displayEcosystems = activeFilter === 'all'
    ? ecosystemGroups
    : ecosystemGroups.filter(g => `eco_${g.languageName.toLowerCase().replace(/[^a-z0-9]/g, '')}` === activeFilter);

  const displayStandalone = activeFilter === 'all'
    ? standaloneCategories
    : standaloneCategories.filter(c => `cat_${c.categoryKey}` === activeFilter);

  return (
    <div id="skills-section" className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-xs mb-8 transition-colors duration-500">
      
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100 dark:border-slate-800 transition-colors duration-500">
        <div>
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-[#0071e3] dark:text-blue-400" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight transition-colors duration-500">
              Skill Intelligence & Ecosystem Inventory
            </h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 transition-colors duration-500">
            Categorized by primary languages, nested ecosystem dependencies, and qualitative resume proof.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onOpenMethodologyModal && (
            <button
              onClick={() => onOpenMethodologyModal('skills')}
              className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5 text-[#0071e3] dark:text-blue-400" />
              <span>Verification Standards</span>
            </button>
          )}

          <span className="text-xs font-bold text-[#0071e3] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60 border border-blue-200/60 dark:border-blue-800/60 px-3 py-1 rounded-full">
            {skills.length} Technical Skills Verified
          </span>
        </div>
      </div>

      {/* Methodology Context Callout Banner */}
      <div className="mb-6 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-[#0071e3] dark:text-blue-400 shrink-0" />
          <span>
            <strong>Language Ecosystem Hierarchy:</strong> Libraries and frameworks (e.g. <em>PyTorch</em>, <em>OpenCV</em>, <em>FastAPI</em>) are nested directly under their parent core language (e.g. <em>Python</em>) with qualitative context proof instead of arbitrary percentages.
          </span>
        </div>
        {onOpenMethodologyModal && (
          <button
            onClick={() => onOpenMethodologyModal('skills')}
            className="text-xs font-bold text-[#0071e3] dark:text-blue-400 hover:underline whitespace-nowrap cursor-pointer shrink-0"
          >
            How Skills Are Structured →
          </button>
        )}
      </div>

      {/* Filter Tabs Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
        {filterOptions.map((option) => {
          const Icon = option.icon;
          const isActive = activeFilter === option.id;

          return (
            <button
              key={option.id}
              onClick={() => setActiveFilter(option.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#0071e3] text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200/60 dark:border-slate-700/60 hover:bg-slate-200/60 dark:hover:bg-slate-700/60'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{option.label}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                isActive ? 'bg-white/20 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
              }`}>
                {option.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Content Area */}
      <div className="space-y-8">
        
        {/* Render Language Ecosystem Blocks */}
        {displayEcosystems.length > 0 && (
          <div className="space-y-6">
            {displayEcosystems.map((ecoGroup, idx) => (
              <motion.div
                key={ecoGroup.languageName + idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.05 }}
                className="bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl p-5 shadow-xs"
              >
                {/* Language Ecosystem Parent Header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-200/60 dark:border-slate-700/60">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-[#0071e3] dark:text-blue-400 font-black text-sm">
                      <Code2 className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-base font-extrabold text-slate-900 dark:text-white">
                          {ecoGroup.languageName}
                        </h4>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/60 text-[#0071e3] dark:text-blue-300 border border-blue-200/60 dark:border-blue-700/60">
                          Primary Core Language
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {ecoGroup.languageSkill?.contextMentioned || 'Extracted with high context density across experience & projects'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold px-3 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-[#0071e3] dark:text-blue-400" />
                      <span>{ecoGroup.dependentSkills.length} Dependent Ecosystem Modules</span>
                    </span>
                  </div>
                </div>

                {/* Nested Dependent Frameworks & Libraries Grid */}
                {ecoGroup.dependentSkills.length > 0 ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300">
                      <ChevronRight className="w-4 h-4 text-[#0071e3] dark:text-blue-400" />
                      <span>Ecosystem Frameworks, Libraries & Tools (Nested under {ecoGroup.languageName})</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {ecoGroup.dependentSkills.map((item, itemIdx) => (
                        <div
                          key={item.skill.name + itemIdx}
                          className="bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 rounded-xl p-3.5 hover:border-blue-400 dark:hover:border-blue-500 transition-all shadow-2xs group"
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-[#0071e3] dark:group-hover:text-blue-400 transition-colors">
                              {item.skill.name}
                            </span>
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-600/60">
                              {item.ecosystemType}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 mt-2">
                            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/60 dark:border-emerald-800/60 px-2 py-0.5 rounded-md">
                              <Box className="w-3 h-3" />
                              <span>Verified</span>
                            </span>

                            {item.skill.contextMentioned && (
                              <span className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                                {item.skill.contextMentioned}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                    No explicit sub-frameworks detected for this language in the current resume.
                  </p>
                )}

              </motion.div>
            ))}
          </div>
        )}

        {/* Render Standalone Category Blocks */}
        {displayStandalone.length > 0 && (
          <div className="space-y-6">
            {displayStandalone.map((catGroup, idx) => (
              <motion.div
                key={catGroup.categoryKey + idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.05 }}
                className="bg-slate-50/70 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl p-5 shadow-xs"
              >
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200/60 dark:border-slate-700/60">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-slate-200/70 dark:bg-slate-700/70 flex items-center justify-center text-slate-800 dark:text-slate-200 font-bold text-xs">
                      {catGroup.categoryKey === 'cloud_devops' ? <Cloud className="w-4 h-4 text-[#0071e3] dark:text-blue-400" /> :
                       catGroup.categoryKey === 'databases' ? <Database className="w-4 h-4 text-[#0071e3] dark:text-blue-400" /> :
                       catGroup.categoryKey === 'cybersecurity' ? <Shield className="w-4 h-4 text-[#0071e3] dark:text-blue-400" /> :
                       catGroup.categoryKey === 'soft_skills' ? <Sparkles className="w-4 h-4 text-[#0071e3] dark:text-blue-400" /> :
                       <Wrench className="w-4 h-4 text-[#0071e3] dark:text-blue-400" />}
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {catGroup.categoryLabel}
                    </h4>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-200/80 dark:bg-slate-700 text-slate-700 dark:text-slate-200">
                    {catGroup.skills.length} Items
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {catGroup.skills.map((skill, sIdx) => (
                    <div
                      key={skill.name + sIdx}
                      className="bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 rounded-xl p-3.5 hover:border-blue-400 dark:hover:border-blue-500 transition-all shadow-2xs group"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-[#0071e3] dark:group-hover:text-blue-400 transition-colors">
                          {skill.name}
                        </span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-[#0071e3] dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/60">
                          {catGroup.categoryKey === 'soft_skills' ? 'Behavioral' : 'Infrastructure'}
                        </span>
                      </div>

                      {skill.contextMentioned && (
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 truncate">
                          {skill.contextMentioned}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>

    </div>
  );
};
