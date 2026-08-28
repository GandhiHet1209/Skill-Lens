export type SkillCategoryType = 
  | 'languages' 
  | 'frameworks' 
  | 'libraries' 
  | 'cloud_devops' 
  | 'databases' 
  | 'soft_skills' 
  | 'ai_ml' 
  | 'cybersecurity' 
  | 'data_science' 
  | 'tools_other';

export interface SkillItem {
  name: string;
  category: SkillCategoryType;
  confidence: number; // 0 - 100
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  contextMentioned?: string;
}

export interface SectionBreakdown {
  summary?: string;
  experience?: string[];
  education?: string[];
  projects?: string[];
  skills?: string[];
  certificates?: string[];
}

export interface ResumeData {
  text: string;
  wordCount: number;
  characterCount: number;
  sentenceCount: number;
  estimatedReadTimeMinutes: number;
  sections: SectionBreakdown;
  detectedContactInfo?: {
    email?: string;
    phone?: string;
    linkedin?: string;
    github?: string;
    location?: string;
  };
}

export interface CategoryScore {
  name: string;
  score: number; // 0-100
  maxScore: number;
  feedback: string;
}

export interface ResumeScore {
  overallScore: number; // 0-100
  rating: 'Excellent' | 'Very Good' | 'Good' | 'Average' | 'Needs Improvement';
  categoryScores: {
    contentQuality: number;
    impactAndMetrics: number;
    formattingStructure: number;
    skillRelevance: number;
    brevityAndClarity: number;
  };
  whyExplanation: string;
}

export interface ATSAnalysis {
  jobTitle?: string;
  jobDescription: string;
  atsScore: number; // 0-100
  matchedSkills: string[];
  missingSkills: string[];
  similarityPercentage: number;
  keywordDensityScore: number;
  formattingCompatibility: number;
  visualExplanation: string;
  criticalGaps: string[];
}

export interface AIRecommendation {
  id: string;
  type: 'critical' | 'important' | 'enhancement';
  title: string;
  explanation: string;
  expectedImprovement: string;
  actionableSteps: string[];
  exampleBeforeAfter?: {
    before: string;
    after: string;
  };
}

export interface WorkExperienceItem {
  role: string;
  company: string;
  location?: string;
  period: string;
  bullets: string[];
  improvementsMade?: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  details?: string;
}

export interface ProjectItem {
  name: string;
  roleOrCategory?: string;
  techStack: string[];
  bullets: string[];
}

export interface AppliedFixItem {
  category: 'metrics' | 'ats_keywords' | 'action_verbs' | 'clarity_structure';
  title: string;
  description: string;
  beforeSnippet?: string;
  afterSnippet?: string;
}

export interface OptimizedResume {
  candidateName: string;
  targetTitle: string;
  contact: {
    email?: string;
    phone?: string;
    location?: string;
    linkedin?: string;
    github?: string;
    portfolio?: string;
  };
  summary: string;
  skillsCategories: {
    name: string;
    skills: string[];
  }[];
  experience: WorkExperienceItem[];
  education: EducationItem[];
  projects: ProjectItem[];
  certifications: string[];
  appliedFixes: AppliedFixItem[];
  stats: {
    projectedScore: number;
    scoreDelta: number;
    metricsAdded: number;
    keywordsInjected: number;
    weakBulletsUpgraded: number;
  };
}

export interface FullResumeAnalysis {
  id: string;
  fileName: string;
  analyzedAt: string;
  rawText: string;
  resumeData: ResumeData;
  detectedSkills: SkillItem[];
  resumeScore: ResumeScore;
  atsAnalysis?: ATSAnalysis;
  recommendations: AIRecommendation[];
  optimizedResume?: OptimizedResume;
}
