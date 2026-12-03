export type ProjectFilter = 'All Projects' | 'AI & ML' | 'Agentic AI' | 'Cybersecurity'

export interface ArchitectureStep {
  id: string
  label: string
  sublabel: string
  tech?: string
}

export interface ProjectItem {
  id: 'agentshield' | 'supplychainx' | 'sdpt'
  number: string
  name: string
  shortName?: string
  fullTitle: string
  category: string
  filterTags: Exclude<ProjectFilter, 'All Projects'>[]
  featured?: boolean
  description: string
  problem: string
  solution: string
  features: string[]
  technologies: string[]
  contributionTitle: 'My Contribution' | 'Implementation'
  contribution: string[]
  architecture: ArchitectureStep[]
  accent: 'violet' | 'blue' | 'cyan'
}

export interface SkillCategory {
  id: string
  number: string
  title: string
  summary: string
  accent: 'violet' | 'blue' | 'cyan'
  items: string[]
}

export interface EducationItem {
  number: string
  institution: string
  location: string
  degree: string
  period: string
  scoreLabel: string
  scoreValue: string
  current?: boolean
}

export interface CertificationGroup {
  provider: string
  focus: string
  courses: string[]
  accent: 'violet' | 'blue' | 'cyan'
}

export const PROFILE = {
  name: 'Sai Keerthana Vemula',
  shortBrand: 'SK / Sai Keerthana',
  location: 'Hyderabad, India',
  degree: 'B.E. Computer Science with AI & ML',
  college: 'Vasavi College of Engineering (Autonomous), Hyderabad',
  graduation: 'July 2027',
  cgpa: '8.10',
  status: 'Open to Internships & Full-Time Opportunities',
  topLabel: 'AI/ML ENGINEER · SOFTWARE DEVELOPER',
  heroHeadlineLine1: 'Building',
  heroHeadlineHighlight: 'intelligence.',
  heroHeadlineLine2: 'Engineering the future.',
  heroDescription:
    "I'm Sai Keerthana — a Computer Science student specializing in AI & ML, passionate about building intelligent applications, AI-powered systems, and software that solves real-world problems.",
  email: 'email.keerthu@gmail.com',
  linkedin: 'https://linkedin.com/in/sai-keerthana-vemula-1a82a02b7',
  github: 'https://github.com/Saikeerthana-15',
  resumePath: '/Sai_Keerthana_Vemula_Resume.pdf',
  resumeFilename: 'Sai_Keerthana_Vemula_Resume.pdf',
} as const

export const ABOUT_DATA = {
  sectionNumber: '01',
  titleLine1: 'Curiosity drives me.',
  titleLine2: 'Engineering brings it to life.',
  paragraphs: [
    "I'm an AI/ML-focused Computer Science undergraduate at Vasavi College of Engineering, Hyderabad, pursuing B.E. in Computer Science with AI & ML.",
    'I enjoy building practical applications that combine machine learning, generative AI, software engineering, and intelligent systems.',
    'My work explores AI agents, LLM-powered applications, machine learning solutions, security-focused systems, and full-stack development.',
    'I like working across the development lifecycle — understanding the problem, designing solutions, developing models and APIs, building interfaces, and testing applications.',
    "I'm continuously exploring how AI can be used to create smarter, more reliable, and useful technology.",
  ],
  interests: [
    'Artificial Intelligence',
    'Machine Learning',
    'Generative AI',
    'AI Agents',
    'LLMs',
    'RAG',
    'Cybersecurity',
    'Full Stack Development',
  ],
  lifecycleStages: [
    { step: '01', title: 'Problem Framing', detail: 'Analyzing domain constraints, security boundaries & user workflows' },
    { step: '02', title: 'Model & Graph Design', detail: 'ML forecasting pipelines, LLM orchestration & Neo4j relationships' },
    { step: '03', title: 'APIs & Data Layer', detail: 'FastAPI services, PostgreSQL persistence & Redis caching' },
    { step: '04', title: 'Interface & Verification', detail: 'Interactive React UIs, containerization & system testing' },
  ],
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ai-genai',
    number: '01',
    title: 'AI & GENERATIVE AI',
    summary: 'Agent orchestration, retrieval architectures, and foundational ML & DL paradigms.',
    accent: 'violet',
    items: ['Machine Learning', 'Deep Learning', 'LLMs', 'RAG', 'LangChain', 'LangGraph', 'AI Agents'],
  },
  {
    id: 'ml-frameworks',
    number: '02',
    title: 'AI/ML FRAMEWORKS',
    summary: 'Model training, feature engineering, numerical computing, and computer vision.',
    accent: 'blue',
    items: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'Pandas', 'NumPy', 'OpenCV'],
  },
  {
    id: 'languages',
    number: '03',
    title: 'PROGRAMMING LANGUAGES',
    summary: 'Systems, backend, scripting, and relational querying across paradigms.',
    accent: 'cyan',
    items: ['Python', 'Java', 'C', 'JavaScript', 'SQL'],
  },
  {
    id: 'web-dev',
    number: '04',
    title: 'WEB DEVELOPMENT',
    summary: 'High-throughput API services, modern frontend interfaces, and distributed backends.',
    accent: 'blue',
    items: ['FastAPI', 'React.js', 'Node.js', 'Express.js', 'REST APIs', 'Microservices'],
  },
  {
    id: 'databases',
    number: '05',
    title: 'DATABASES & CACHING',
    summary: 'Relational, document, graph-based relationship modeling, and in-memory caching.',
    accent: 'violet',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Neo4j', 'Redis'],
  },
  {
    id: 'cloud-devops',
    number: '06',
    title: 'CLOUD & DEVOPS',
    summary: 'Reproducible environments, version control workflows, and automated pipelines.',
    accent: 'cyan',
    items: ['Git', 'GitHub', 'Docker', 'CI/CD'],
  },
  {
    id: 'core-cs',
    number: '07',
    title: 'CORE COMPUTER SCIENCE',
    summary: 'Algorithmic foundations and engineering principles behind reliable software.',
    accent: 'blue',
    items: ['Data Structures & Algorithms', 'OOPS', 'DBMS', 'Operating Systems', 'Software Engineering'],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'agentshield',
    number: '01',
    name: 'AgentShield',
    fullTitle: 'Security and Governance Platform for Autonomous AI Agents',
    category: 'AI Security / Agentic AI / Cybersecurity',
    filterTags: ['Agentic AI', 'Cybersecurity', 'AI & ML'],
    featured: true,
    description:
      'AgentShield is a security and governance platform built to monitor autonomous AI agents, track their tool usage, and detect unsafe or unauthorized actions.',
    problem:
      'Autonomous AI agents can interact with external tools and resources, creating security risks when they perform unsafe, unauthorized, or suspicious actions.',
    solution:
      'A monitoring and governance layer designed to track agent tool usage, enforce permissions, and identify suspicious agent behavior.',
    features: [
      'AI agent monitoring',
      'Tool usage tracking',
      'Permission enforcement',
      'Unauthorized action detection',
      'Suspicious behavior identification',
      'Agent execution monitoring',
      'PostgreSQL execution records',
      'Neo4j agent-tool relationship tracking',
    ],
    technologies: ['Python', 'FastAPI', 'React', 'LangGraph', 'LLM', 'PostgreSQL', 'Redis', 'Neo4j', 'Docker'],
    contributionTitle: 'My Contribution',
    contribution: [
      'Developed a LangGraph and FastAPI monitoring layer that tracks autonomous agent tool usage and detects unsafe or unauthorized actions.',
      'Implemented permission enforcement and suspicious behavior flagging through continuous monitoring.',
      'Execution records are stored in PostgreSQL and agent-tool relationships are represented in Neo4j.',
    ],
    architecture: [
      { id: 'agent', label: 'AI Agent', sublabel: 'Autonomous LLM workflow', tech: 'LangGraph · LLM' },
      { id: 'tool', label: 'Tool Access', sublabel: 'External resource invocation', tech: 'Tool Gateway' },
      { id: 'monitor', label: 'Monitoring Layer', sublabel: 'Continuous telemetry capture', tech: 'FastAPI · Python' },
      { id: 'perm', label: 'Permission Check', sublabel: 'Policy & scope enforcement', tech: 'Redis · Neo4j' },
      { id: 'detect', label: 'Activity Detection', sublabel: 'Unsafe & suspicious action flags', tech: 'PostgreSQL Audit' },
      { id: 'dash', label: 'Security Dashboard', sublabel: 'Governance & execution visibility', tech: 'React · Docker' },
    ],
    accent: 'violet',
  },
  {
    id: 'supplychainx',
    number: '02',
    name: 'SupplyChainX',
    fullTitle: 'AI-Powered Supply Chain Intelligence and Optimization Platform',
    category: 'Artificial Intelligence / Machine Learning / Data Science',
    filterTags: ['AI & ML'],
    description:
      'SupplyChainX is an AI-powered platform that uses machine learning for demand forecasting and supports inventory optimization and supplier risk analysis.',
    problem:
      'Supply chains require accurate demand forecasts, better inventory planning, and improved visibility into supplier risks.',
    solution:
      'A machine learning-powered platform designed to predict product demand, support inventory optimization, and analyze supplier relationships and risk.',
    features: [
      'Demand forecasting',
      'Product demand prediction',
      'Inventory optimization',
      'Supplier risk analysis',
      'Machine learning model evaluation',
      'Supplier relationship modeling',
      'Forecasting API',
      'Redis caching',
    ],
    technologies: ['Python', 'FastAPI', 'React', 'Scikit-learn', 'XGBoost', 'PostgreSQL', 'Neo4j', 'Redis', 'Docker'],
    contributionTitle: 'Implementation',
    contribution: [
      'Built demand forecasting models using XGBoost and Scikit-learn to predict product demand and support inventory optimization.',
      'Modelled supplier relationships using Neo4j for supplier risk analysis.',
      'Served model predictions using FastAPI with Redis caching.',
    ],
    architecture: [
      { id: 'ingest', label: 'Demand & Inventory Data', sublabel: 'Historical order & stock signals', tech: 'PostgreSQL' },
      { id: 'ml', label: 'Forecasting Models', sublabel: 'Product demand prediction', tech: 'XGBoost · Scikit-learn' },
      { id: 'graph', label: 'Supplier Network', sublabel: 'Dependency & risk modeling', tech: 'Neo4j' },
      { id: 'api', label: 'Prediction Service', sublabel: 'Low-latency cached inference', tech: 'FastAPI · Redis' },
      { id: 'ui', label: 'Intelligence Console', sublabel: 'Forecast & inventory planning UI', tech: 'React · Docker' },
    ],
    accent: 'blue',
  },
  {
    id: 'sdpt',
    number: '03',
    name: 'Software Dependency Provenance Tracker',
    shortName: 'SDPT',
    fullTitle: 'Software Dependency Provenance Tracker (SDPT)',
    category: 'Cybersecurity / Software Supply Chain Security',
    filterTags: ['Cybersecurity'],
    description:
      'SDPT is a software supply chain security platform that maps software dependencies and verifies package provenance to help detect supply chain attacks.',
    problem:
      'Software applications depend on third-party packages and complex dependency chains that can introduce security vulnerabilities and supply chain attack risks.',
    solution:
      'A platform designed to map software dependencies, verify package authenticity, and identify risks associated with third-party components.',
    features: [
      'Software dependency mapping',
      'Neo4j dependency graph',
      'Package provenance verification',
      'Package authenticity validation',
      'Risk identification',
      'Third-party component analysis',
      'Security visualization',
    ],
    technologies: ['FastAPI', 'React', 'Python', 'PostgreSQL', 'Neo4j', 'Redis Cache', 'Docker'],
    contributionTitle: 'Implementation',
    contribution: [
      'Built a supply chain security platform that maps software dependencies using Neo4j and verifies package provenance.',
      'Implemented package authenticity validation and risk identification for third-party components.',
      'Exposed functionality through FastAPI services and a React interface.',
    ],
    architecture: [
      { id: 'manifest', label: 'Application Package', sublabel: 'Direct & transitive manifests', tech: 'Python · FastAPI' },
      { id: 'graph', label: 'Dependency Graph', sublabel: 'Multi-hop relationship mapping', tech: 'Neo4j' },
      { id: 'verify', label: 'Provenance Verification', sublabel: 'Package authenticity validation', tech: 'PostgreSQL · Redis' },
      { id: 'risk', label: 'Risk Identification', sublabel: 'Third-party component alerts', tech: 'Security Engine' },
      { id: 'viz', label: 'Security Visualization', sublabel: 'Interactive dependency inspection', tech: 'React · Docker' },
    ],
    accent: 'cyan',
  },
]

export const EDUCATION: EducationItem[] = [
  {
    number: '01',
    institution: 'Vasavi College of Engineering (Autonomous)',
    location: 'Hyderabad, India',
    degree: 'B.E. in Computer Science with AI & ML',
    period: 'September 2023 – July 2027',
    scoreLabel: 'CGPA',
    scoreValue: '8.10',
    current: true,
  },
  {
    number: '02',
    institution: 'Sri Abhida Junior College',
    location: 'Hyderabad',
    degree: 'Telangana State Board of Intermediate Education',
    period: '2021 – 2023',
    scoreLabel: 'Percentage',
    scoreValue: '89.1%',
  },
  {
    number: '03',
    institution: 'Sri Chaitanya Techno School',
    location: 'Hyderabad',
    degree: 'Telangana State Board of Secondary Education',
    period: '2020 – 2021',
    scoreLabel: 'CGPA',
    scoreValue: '10.0',
  },
]

export const ACHIEVEMENT = {
  title: 'Selected for Smart India Hackathon (SIH) 2025 — College Round',
  badge: 'SIH 2025 · College Round Selection',
  context: 'Recognized at the institutional selection stage for national-level problem solving and engineering execution.',
}

export const CERTIFICATIONS: CertificationGroup[] = [
  {
    provider: 'Infosys Springboard',
    focus: 'AI, Deep Learning, NLP & Full-Stack Foundations',
    accent: 'violet',
    courses: ['Java', 'Python', 'Introduction to AI', 'Deep Learning', 'NLP', 'Machine Learning', 'Angular'],
  },
  {
    provider: 'Cisco',
    focus: 'Python Programming, Data Science & Applied AI',
    accent: 'blue',
    courses: [
      'Python Essentials 1',
      'Python Essentials 2',
      'Introduction to Data Science',
      'Introduction to Modern AI',
      'Apply AI: Analyze Customer Reviews',
    ],
  },
  {
    provider: 'NPTEL',
    focus: 'Core Computer Science & Data Systems',
    accent: 'cyan',
    courses: ['Database Management Systems'],
  },
]
