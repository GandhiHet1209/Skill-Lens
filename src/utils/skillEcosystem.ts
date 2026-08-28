import { SkillItem } from '../types/resume';

export interface EcosystemGroup {
  languageName: string;
  languageSkill?: SkillItem;
  dependentSkills: {
    skill: SkillItem;
    ecosystemType: 'Framework' | 'Library' | 'AI / Machine Learning' | 'Data Science' | 'Tooling' | 'Other';
  }[];
}

// Map of lowercased skill names/keywords to parent language
const SKILL_PARENT_LANGUAGE_MAP: Record<string, { parentLanguage: string; ecosystemType: 'Framework' | 'Library' | 'AI / Machine Learning' | 'Data Science' | 'Tooling' | 'Other' }> = {
  // Python Ecosystem
  pytorch: { parentLanguage: 'Python', ecosystemType: 'AI / Machine Learning' },
  tensorflow: { parentLanguage: 'Python', ecosystemType: 'AI / Machine Learning' },
  opencv: { parentLanguage: 'Python', ecosystemType: 'AI / Machine Learning' },
  keras: { parentLanguage: 'Python', ecosystemType: 'AI / Machine Learning' },
  'scikit-learn': { parentLanguage: 'Python', ecosystemType: 'AI / Machine Learning' },
  scikit: { parentLanguage: 'Python', ecosystemType: 'AI / Machine Learning' },
  spacy: { parentLanguage: 'Python', ecosystemType: 'AI / Machine Learning' },
  django: { parentLanguage: 'Python', ecosystemType: 'Framework' },
  fastapi: { parentLanguage: 'Python', ecosystemType: 'Framework' },
  flask: { parentLanguage: 'Python', ecosystemType: 'Framework' },
  pandas: { parentLanguage: 'Python', ecosystemType: 'Data Science' },
  numpy: { parentLanguage: 'Python', ecosystemType: 'Data Science' },
  scipy: { parentLanguage: 'Python', ecosystemType: 'Data Science' },
  polars: { parentLanguage: 'Python', ecosystemType: 'Data Science' },
  matplotlib: { parentLanguage: 'Python', ecosystemType: 'Data Science' },
  seaborn: { parentLanguage: 'Python', ecosystemType: 'Data Science' },
  streamlit: { parentLanguage: 'Python', ecosystemType: 'Framework' },
  celery: { parentLanguage: 'Python', ecosystemType: 'Tooling' },
  pytest: { parentLanguage: 'Python', ecosystemType: 'Tooling' },
  poetry: { parentLanguage: 'Python', ecosystemType: 'Tooling' },
  pydantic: { parentLanguage: 'Python', ecosystemType: 'Library' },
  beautifulsoup: { parentLanguage: 'Python', ecosystemType: 'Library' },
  scrapy: { parentLanguage: 'Python', ecosystemType: 'Library' },

  // JavaScript / TypeScript Ecosystem
  react: { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Framework' },
  'react 18': { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Framework' },
  'react native': { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Framework' },
  'next.js': { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Framework' },
  nextjs: { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Framework' },
  vue: { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Framework' },
  nuxt: { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Framework' },
  angular: { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Framework' },
  'node.js': { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Framework' },
  nodejs: { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Framework' },
  express: { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Framework' },
  nestjs: { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Framework' },
  svelte: { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Framework' },
  sveltekit: { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Framework' },
  redux: { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Library' },
  'redux toolkit': { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Library' },
  zustand: { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Library' },
  'tailwind css': { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Library' },
  tailwind: { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Library' },
  'framer motion': { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Library' },
  vite: { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Tooling' },
  webpack: { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Tooling' },
  jest: { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Tooling' },
  cypress: { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Tooling' },
  prisma: { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Library' },
  typeorm: { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Library' },
  drizzle: { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Library' },
  jquery: { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Library' },
  bootstrap: { parentLanguage: 'JavaScript / TypeScript', ecosystemType: 'Library' },

  // Java Ecosystem
  spring: { parentLanguage: 'Java', ecosystemType: 'Framework' },
  'spring boot': { parentLanguage: 'Java', ecosystemType: 'Framework' },
  hibernate: { parentLanguage: 'Java', ecosystemType: 'Library' },
  junit: { parentLanguage: 'Java', ecosystemType: 'Tooling' },
  maven: { parentLanguage: 'Java', ecosystemType: 'Tooling' },
  gradle: { parentLanguage: 'Java', ecosystemType: 'Tooling' },

  // C++ / C Ecosystem
  qt: { parentLanguage: 'C++', ecosystemType: 'Framework' },
  boost: { parentLanguage: 'C++', ecosystemType: 'Library' },
  cmake: { parentLanguage: 'C++', ecosystemType: 'Tooling' },
  cuda: { parentLanguage: 'C++', ecosystemType: 'Library' },
  opengl: { parentLanguage: 'C++', ecosystemType: 'Library' },

  // C# / .NET Ecosystem
  'asp.net': { parentLanguage: 'C# / .NET', ecosystemType: 'Framework' },
  '.net': { parentLanguage: 'C# / .NET', ecosystemType: 'Framework' },
  'entity framework': { parentLanguage: 'C# / .NET', ecosystemType: 'Library' },
  blazor: { parentLanguage: 'C# / .NET', ecosystemType: 'Framework' },
  unity: { parentLanguage: 'C# / .NET', ecosystemType: 'Framework' },

  // Go Ecosystem
  gin: { parentLanguage: 'Go', ecosystemType: 'Framework' },
  echo: { parentLanguage: 'Go', ecosystemType: 'Framework' },
  fiber: { parentLanguage: 'Go', ecosystemType: 'Framework' },
  gorm: { parentLanguage: 'Go', ecosystemType: 'Library' },

  // Rust Ecosystem
  actix: { parentLanguage: 'Rust', ecosystemType: 'Framework' },
  axum: { parentLanguage: 'Rust', ecosystemType: 'Framework' },
  tokio: { parentLanguage: 'Rust', ecosystemType: 'Library' },
  serde: { parentLanguage: 'Rust', ecosystemType: 'Library' }
};

// Check if a skill belongs to a parent language
export function getParentLanguageInfo(skillName: string): { parentLanguage: string; ecosystemType: 'Framework' | 'Library' | 'AI / Machine Learning' | 'Data Science' | 'Tooling' | 'Other' } | null {
  const lower = skillName.toLowerCase();
  
  // Exact or partial match
  for (const [key, info] of Object.entries(SKILL_PARENT_LANGUAGE_MAP)) {
    if (lower === key || lower.includes(key) || key.includes(lower)) {
      return info;
    }
  }
  return null;
}

// Format skills into Language Ecosystems vs Standalone Categories
export function processSkillsIntoEcosystems(skills: SkillItem[]): {
  ecosystemGroups: EcosystemGroup[];
  standaloneCategories: {
    categoryKey: string;
    categoryLabel: string;
    skills: SkillItem[];
  }[];
} {
  const ecosystemMap = new Map<string, EcosystemGroup>();
  const standaloneSkills: SkillItem[] = [];

  // 1. Identify explicit language skills
  const knownLanguages = ['Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'C', 'C#', 'Go', 'Rust', 'Ruby', 'PHP', 'SQL', 'R', 'Kotlin', 'Swift'];

  skills.forEach(skill => {
    const isLangCategory = skill.category === 'languages';
    const parentInfo = getParentLanguageInfo(skill.name);

    if (parentInfo) {
      // It's a dependent skill (like PyTorch, OpenCV, React, Spring Boot, etc.)
      const langName = parentInfo.parentLanguage;
      if (!ecosystemMap.has(langName)) {
        ecosystemMap.set(langName, {
          languageName: langName,
          dependentSkills: []
        });
      }
      ecosystemMap.get(langName)!.dependentSkills.push({
        skill,
        ecosystemType: parentInfo.ecosystemType
      });
    } else if (isLangCategory || knownLanguages.some(l => skill.name.toLowerCase().includes(l.toLowerCase()))) {
      // It's a primary language skill itself (like Python, TypeScript, etc.)
      // Normalize language name key
      let langName = skill.name;
      if (skill.name.toLowerCase().includes('python')) langName = 'Python';
      else if (skill.name.toLowerCase().includes('typescript') || skill.name.toLowerCase().includes('javascript')) langName = 'JavaScript / TypeScript';
      else if (skill.name.toLowerCase().includes('java') && !skill.name.toLowerCase().includes('script')) langName = 'Java';
      else if (skill.name.toLowerCase().includes('c++')) langName = 'C++';
      else if (skill.name.toLowerCase().includes('c#')) langName = 'C# / .NET';

      if (!ecosystemMap.has(langName)) {
        ecosystemMap.set(langName, {
          languageName: langName,
          languageSkill: skill,
          dependentSkills: []
        });
      } else {
        ecosystemMap.get(langName)!.languageSkill = skill;
      }
    } else {
      // Standalone skill (Cloud, Databases, Security, Soft Skills, Tools)
      standaloneSkills.push(skill);
    }
  });

  // Group standalone skills by category
  const categoryLabels: Record<string, string> = {
    cloud_devops: 'Cloud Infrastructure & DevOps',
    databases: 'Databases & Data Storage',
    cybersecurity: 'Security & Compliance',
    soft_skills: 'Leadership & Soft Skills',
    tools_other: 'Developer Tools & Utilities'
  };

  const standaloneGroupMap = new Map<string, SkillItem[]>();
  standaloneSkills.forEach(s => {
    const cat = s.category || 'tools_other';
    if (!standaloneGroupMap.has(cat)) {
      standaloneGroupMap.set(cat, []);
    }
    standaloneGroupMap.get(cat)!.push(s);
  });

  const standaloneCategories = Array.from(standaloneGroupMap.entries()).map(([catKey, items]) => ({
    categoryKey: catKey,
    categoryLabel: categoryLabels[catKey] || 'Other Technical Competencies',
    skills: items
  }));

  return {
    ecosystemGroups: Array.from(ecosystemMap.values()),
    standaloneCategories
  };
}
