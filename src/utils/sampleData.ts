import { FullResumeAnalysis } from '../types/resume';

export const SAMPLE_JOB_DESCRIPTIONS = {
  fullStack: `Senior Full Stack Engineer (React + Node.js)
  
Requirements:
- 5+ years of software development experience with React 18/19, TypeScript, Node.js, and Express.
- Strong proficiency in modern state management, Next.js, and Tailwind CSS.
- Extensive experience with RESTful APIs, GraphQL, Microservices, and Cloud deployments (AWS, Docker, Kubernetes).
- Familiarity with PostgreSQL, Redis, CI/CD pipelines, and Automated Testing (Jest, Cypress).
- Deep understanding of web performance optimization, security, and ATS-friendly UI architecture.
- Strong problem-solving, system design skills, and leadership in agile environments.`,

  dataScientist: `Senior AI / Machine Learning Engineer
  
Requirements:
- MS/PhD in Computer Science, Data Science, or related field.
- 4+ years building and deploying ML/LLM models into production.
- Expert in Python, PyTorch, TensorFlow, Scikit-learn, spaCy, and Hugging Face Transformers.
- Direct experience fine-tuning Large Language Models (LLMs), RAG pipelines, Vector Databases (Pinecone, ChromaDB).
- Hands-on experience with Python web frameworks (FastAPI, Flask) and Docker/Kubernetes containerization.
- Strong experience with SQL, Pandas, NumPy, and MLOps platforms (MLflow, Weights & Biases).`,

  productManager: `Lead Product Manager - AI Products
  
Requirements:
- 4+ years of product management experience shipping high-growth SaaS applications.
- Demonstrated success leading cross-functional engineering, UX, and AI research teams.
- Data-driven mindset using Mixpanel, Amplitude, SQL, and A/B testing methodologies.
- Deep user empathy, wireframing skills, and clear PRD/user story writing.
- Experience with AI/LLM technology stack and modern AI product design patterns.`
};

export const SAMPLE_RESUME_TEXTS = {
  fullStack: `ALEXANDER WONG
Senior Full Stack Engineer | San Francisco, CA | alex.wong@example.com | (555) 234-5678 | github.com/alexwong | linkedin.com/in/alexwong-dev

PROFESSIONAL SUMMARY
Innovative Senior Full Stack Engineer with 6+ years of experience engineering high-throughput web applications, microservices, and modern user interfaces. Proven track record of boosting system performance by 40% and leading engineering squads of 8 developers. Skilled in React, TypeScript, Node.js, Python, PostgreSQL, AWS, and Docker.

EXPERIENCE
Lead Full Stack Engineer | TechCorp Inc. | San Francisco, CA | 2022 - Present
• Spearheaded the architectural migration of a legacy monolithic app to Next.js 14, React 18, and Express microservices, improving page load speeds by 52% for 1.2M monthly active users.
• Architected real-time analytics dashboard utilizing TypeScript, Tailwind CSS, Redis caching, and WebSockets, reducing backend server load by 35%.
• Implemented automated CI/CD pipelines using GitHub Actions, Docker, and AWS ECS, cutting deployment times from 45 minutes to 6 minutes.
• Mentored 6 junior/mid-level engineers, conducted technical code reviews, and enforced strict type safety and unit test coverage (>85%).

Full Stack Developer | CloudScale Solutions | San Jose, CA | 2019 - 2022
• Developed and maintained 12+ RESTful and GraphQL APIs in Node.js and Express, supporting high-concurrency payment integrations with Stripe.
• Designed relational database schemas in PostgreSQL with Prisma ORM, optimizing query execution times by 60% through index optimization.
• Built accessible, responsive UI components using React, Redux Toolkit, and Tailwind CSS following WCAG AA accessibility standards.

EDUCATION
Bachelor of Science in Computer Science | University of California, Berkeley | Graduated 2019

TECHNICAL SKILLS
• Programming Languages: TypeScript, JavaScript, Python, SQL, HTML5, CSS3
• Frontend: React 18, Next.js, Redux, Tailwind CSS, Framer Motion, HTML5, Webpack, Vite
• Backend & API: Node.js, Express, RESTful APIs, GraphQL, Python (FastAPI), WebSockets
• Databases & Storage: PostgreSQL, MongoDB, Redis, Prisma, DynamoDB
• DevOps & Cloud: AWS (S3, EC2, ECS), Docker, Kubernetes, GitHub Actions, CI/CD, NGINX
• Testing & Tools: Jest, React Testing Library, Cypress, Git, JIRA, Postman

PROJECTS
• Skill-Lens SaaS: Built an AI-powered candidate profile parsing platform using React 19, Express, and Gemini AI API, serving 50k+ job seekers.
• Real-Time DevCanvas: Collaborative whiteboard tool supporting 100+ simultaneous users per room built with WebSockets, Canvas API, and Node.js.

CERTIFICATIONS
• AWS Certified Solutions Architect – Associate (2023)
• Meta Certified Senior Front-End Developer (2022)`,

  dataScientist: `DR. SOPHIA CHEN
Senior Machine Learning & AI Engineer | Boston, MA | sophia.chen@example.com | (555) 876-5432 | github.com/sophiachen-ai

SUMMARY
Ph.D. ML Engineer with 5+ years of experience developing deep learning architectures, Large Language Model (LLM) RAG systems, and production NLP pipelines. Published 4 research papers in top-tier AI conferences (NeurIPS, ACL).

EXPERIENCE
Senior AI Research Engineer | AI Mindworks | Boston, MA | 2022 - Present
• Designed and deployed an enterprise Retrieval-Augmented Generation (RAG) system processing 5M+ daily queries using PyTorch, spaCy, Sentence Transformers, and Pinecone vector database.
• Fine-tuned Llama-3 and Mistral models using QLoRA, improving domain-specific accuracy by 28% while reducing inference latency by 45%.
• Built high-performance microservices using Python, FastAPI, Docker, and Kubernetes on GCP Vertex AI.

Data Scientist | Analytics Corp | Cambridge, MA | 2020 - 2022
• Developed predictive churn models using Scikit-Learn, XGBoost, and Pandas, saving $2.4M in annual lost revenue.
• Processed multi-terabyte datasets with PySpark, SQL, and Snowflake data warehouse.

EDUCATION
Ph.D. in Computer Science (Artificial Intelligence) | MIT | 2020
M.S. in Data Science | Harvard University | 2016

SKILLS
• Languages: Python, C++, SQL, R
• Machine Learning & AI: PyTorch, TensorFlow, Scikit-learn, Hugging Face, spaCy, OpenCV, LangChain, LlamaIndex
• MLOps & Cloud: FastAPI, Docker, Kubernetes, MLflow, Weights & Biases, GCP, AWS SageMaker
• Databases: PostgreSQL, Pinecone, ChromaDB, Redis, Snowflake`
};

export const INITIAL_PRESET_ANALYSIS: FullResumeAnalysis = {
  id: 'preset-alex-wong',
  fileName: 'Alex_Wong_Senior_FullStack_Resume.pdf',
  analyzedAt: new Date().toISOString(),
  rawText: SAMPLE_RESUME_TEXTS.fullStack,
  resumeData: {
    text: SAMPLE_RESUME_TEXTS.fullStack,
    wordCount: 428,
    characterCount: 3120,
    sentenceCount: 28,
    estimatedReadTimeMinutes: 2.1,
    sections: {
      summary: "Innovative Senior Full Stack Engineer with 6+ years of experience engineering high-throughput web applications...",
      experience: [
        "Lead Full Stack Engineer | TechCorp Inc. (2022 - Present) - Spearheaded architectural migration to Next.js 14...",
        "Full Stack Developer | CloudScale Solutions (2019 - 2022) - Developed RESTful and GraphQL APIs..."
      ],
      education: ["B.S. Computer Science | UC Berkeley (2019)"],
      projects: ["Skill-Lens SaaS", "Real-Time DevCanvas"],
      skills: ["TypeScript", "React", "Node.js", "Python", "AWS", "Docker", "PostgreSQL"],
      certificates: ["AWS Certified Solutions Architect", "Meta Certified Senior Front-End Developer"]
    },
    detectedContactInfo: {
      email: "alex.wong@example.com",
      phone: "(555) 234-5678",
      linkedin: "linkedin.com/in/alexwong-dev",
      github: "github.com/alexwong",
      location: "San Francisco, CA"
    }
  },
  detectedSkills: [
    { name: 'TypeScript', category: 'languages', confidence: 98, level: 'Expert', contextMentioned: 'Experience, Technical Skills' },
    { name: 'JavaScript', category: 'languages', confidence: 96, level: 'Expert', contextMentioned: 'Technical Skills' },
    { name: 'Python', category: 'languages', confidence: 92, level: 'Advanced', contextMentioned: 'Technical Skills, Experience' },
    { name: 'SQL', category: 'languages', confidence: 90, level: 'Advanced', contextMentioned: 'Experience, Databases' },
    { name: 'React 18', category: 'frameworks', confidence: 99, level: 'Expert', contextMentioned: 'Summary, Experience, Skills' },
    { name: 'Next.js', category: 'frameworks', confidence: 95, level: 'Expert', contextMentioned: 'Experience, Projects' },
    { name: 'Node.js', category: 'frameworks', confidence: 96, level: 'Expert', contextMentioned: 'Summary, Experience, Skills' },
    { name: 'Express', category: 'frameworks', confidence: 94, level: 'Expert', contextMentioned: 'Experience, Skills' },
    { name: 'Tailwind CSS', category: 'libraries', confidence: 95, level: 'Advanced', contextMentioned: 'Experience, Skills' },
    { name: 'Redux Toolkit', category: 'libraries', confidence: 88, level: 'Advanced', contextMentioned: 'Experience, Skills' },
    { name: 'Framer Motion', category: 'libraries', confidence: 85, level: 'Intermediate', contextMentioned: 'Technical Skills' },
    { name: 'AWS (S3, EC2, ECS)', category: 'cloud_devops', confidence: 92, level: 'Advanced', contextMentioned: 'Experience, Certifications' },
    { name: 'Docker', category: 'cloud_devops', confidence: 94, level: 'Advanced', contextMentioned: 'Summary, Experience, Skills' },
    { name: 'Kubernetes', category: 'cloud_devops', confidence: 82, level: 'Intermediate', contextMentioned: 'Technical Skills' },
    { name: 'GitHub Actions / CI/CD', category: 'cloud_devops', confidence: 90, level: 'Advanced', contextMentioned: 'Experience, Skills' },
    { name: 'PostgreSQL', category: 'databases', confidence: 95, level: 'Expert', contextMentioned: 'Summary, Experience, Skills' },
    { name: 'Redis', category: 'databases', confidence: 89, level: 'Advanced', contextMentioned: 'Experience, Skills' },
    { name: 'MongoDB', category: 'databases', confidence: 84, level: 'Intermediate', contextMentioned: 'Technical Skills' },
    { name: 'FastAPI', category: 'ai_ml', confidence: 82, level: 'Intermediate', contextMentioned: 'Technical Skills' },
    { name: 'Leadership & Mentorship', category: 'soft_skills', confidence: 94, level: 'Expert', contextMentioned: 'Experience' },
    { name: 'Agile & Code Reviews', category: 'soft_skills', confidence: 92, level: 'Advanced', contextMentioned: 'Experience' }
  ],
  resumeScore: {
    overallScore: 92,
    rating: 'Excellent',
    categoryScores: {
      contentQuality: 94,
      impactAndMetrics: 96,
      formattingStructure: 90,
      skillRelevance: 93,
      brevityAndClarity: 88
    },
    whyExplanation: "This candidate profile stands out with quantifiable impact metrics (e.g. '52% page load improvement', '35% backend load reduction', '45min to 6min CI/CD cutoff'), strong action verbs, clean technical categorizations, and highly relevant full-stack technologies."
  },
  atsAnalysis: {
    jobTitle: 'Senior Full Stack Engineer',
    jobDescription: SAMPLE_JOB_DESCRIPTIONS.fullStack,
    atsScore: 91,
    matchedSkills: [
      'React', 'TypeScript', 'Node.js', 'Express', 'Next.js', 'Tailwind CSS',
      'RESTful APIs', 'GraphQL', 'AWS', 'Docker', 'Kubernetes', 'PostgreSQL', 'Redis', 'CI/CD'
    ],
    missingSkills: ['Cypress', 'System Design explicitly mentioned', 'Jest unit testing framework details'],
    similarityPercentage: 91,
    keywordDensityScore: 89,
    formattingCompatibility: 98,
    visualExplanation: "Outstanding ATS alignment (91%). The profile contains exact match keywords for 14 out of 16 core job requirements. Adding specific mentions of Jest/Cypress automated testing frameworks will push this to a 98% match.",
    criticalGaps: [
      'Detail automated test suites (Jest/Cypress) in experience bullet points.',
      'Explicitly call out System Design and Microservices in summary.'
    ]
  },
  recommendations: [
    {
      id: 'rec-1',
      type: 'important',
      title: 'Elaborate on Automated Testing Frameworks',
      explanation: 'The job description explicitly asks for Jest and Cypress. While you mentioned >85% test coverage, adding the framework names directly will score higher in keyword matching.',
      expectedImprovement: '+4% ATS Score Boost',
      actionableSteps: [
        'Add Jest and Cypress to the Testing & Tools section.',
        'Modify bullet point: "Enforced strict type safety and unit test coverage (>85%) using Jest and Cypress."'
      ],
      exampleBeforeAfter: {
        before: 'Enforced strict type safety and unit test coverage (>85%).',
        after: 'Enforced strict type safety and unit test coverage (>85%) utilizing Jest and Cypress test suites.'
      }
    },
    {
      id: 'rec-2',
      type: 'enhancement',
      title: 'Quantify Scale in Professional Summary',
      explanation: 'Your summary is strong, but inserting your highest metric impact (e.g., serving 1.2M monthly users) right in the opening summary grabs recruiter attention in under 3 seconds.',
      expectedImprovement: '+3% Human Recruiter Engagement',
      actionableSteps: [
        'Update Professional Summary with your top impact stat.'
      ],
      exampleBeforeAfter: {
        before: 'Innovative Senior Full Stack Engineer with 6+ years of experience engineering high-throughput web applications...',
        after: 'Innovative Senior Full Stack Engineer with 6+ years of experience engineering web applications for 1.2M+ active users, driving 50%+ performance gains...'
      }
    },
    {
      id: 'rec-3',
      type: 'critical',
      title: 'Highlight GraphQL Query Optimization',
      explanation: 'GraphQL is a key target keyword in modern Senior React/Node roles. You listed GraphQL in experience, but detailing query caching or schema design will demonstrate deep mastery.',
      expectedImprovement: '+5% Skill Mastery Rating',
      actionableSteps: [
        'Specify GraphQL Apollo Server / Client optimizations in CloudScale Solutions section.'
      ]
    }
  ]
};
