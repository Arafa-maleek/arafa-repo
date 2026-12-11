export type SectionId = 'overview' | 'about' | 'skills' | 'projects' | 'approach';

export type SkillCategoryId = 'all' | 'backend' | 'ai' | 'systems';

export type ProjectCategoryId = 'all' | 'ai-voice' | 'backend-api' | 'productivity';

export type ProjectDiagramId =
  | 'farmerhub'
  | 'ledgerengine'
  | 'study-assistant'
  | 'task-cli';

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface SocialLink {
  id: 'github' | 'linkedin';
  label: string;
  handle: string;
  href: string;
}

export interface SkillCategory {
  id: Exclude<SkillCategoryId, 'all'>;
  index: string;
  label: string;
  description: string;
  items: string[];
}

export interface ProjectModule {
  name: string;
  role: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  discipline: string;
  category: Exclude<ProjectCategoryId, 'all'>;
  summary: string;
  image: string;
  imageAlt: string;
  diagramId: ProjectDiagramId;
  techStack: string[];
  featuredSpan?: boolean;
  architecture: {
    context: string;
    approach: string;
    diagramCaption: string;
    highlights: string[];
    modules: ProjectModule[];
  };
}

export interface EngineeringPillar {
  index: string;
  title: string;
  summary: string;
  disciplines: string[];
}

export const PROFILE = {
  wordmark: 'Muhammad Arafa',
  name: 'Muhammad Muhammad Arafa',
  eyebrow: 'Mechatronics & Systems Portfolio',
  headline: 'Backend & AI Systems Engineer | Mechatronics Engineering Undergraduate',
  bio: 'Mechatronics Engineering undergraduate and builder focused on architecting scalable Python backends, applied machine learning pipelines, and offline-first AI systems for real-world impact.',
  email: 'mamo1844332@gmail.com',
  phone: '08055294280',
  phoneHref: 'tel:+2348055294280',
  whatsappHref: 'https://wa.me/2348055294280',
  portrait: '/assets/aistudio/Gemini_Generated_Image_av7ubnav7ubnav7u_4222bc41.jpg',
  portraitAlt:
    'Studio portrait of Muhammad Muhammad Arafa smiling in a tailored navy blue suit, white dress shirt, and black tie',
  portraitCaption: 'Backend Architecture · Applied AI · Mechatronics',
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'github.com/muhammad-arafa',
      href: 'https://github.com',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'linkedin.com/in/muhammad-arafa',
      href: 'https://linkedin.com',
    },
  ] satisfies SocialLink[],
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'approach', label: 'Approach' },
];

export interface AboutFact {
  label: string;
  value: string;
  detail: string;
}

export const ABOUT_CONTENT = {
  tag: '01 / ABOUT ME',
  heading: 'Bridging Systems Engineering and Applied AI.',
  paragraphs: [
    'I’m Muhammad Muhammad Arafa, a Mechatronics Engineering undergraduate building scalable Python backends and practical AI systems. My engineering training shapes how I write software: modular, resilient, and built from first principles to handle real-world constraints.',
    'From offline-first voice platforms like FarmerHub to low-latency FastAPI engines, I focus on clean architecture, applied machine learning, and mentoring peers in Python fundamentals.',
  ],
  facts: [
    {
      label: 'Discipline',
      value: 'Mechatronics Engineering',
      detail: 'Undergraduate · Systems-first foundation',
    },
    {
      label: 'Core Focus',
      value: 'Backend & Applied AI',
      detail: 'Python · FastAPI · ML Pipelines',
    },
    {
      label: 'Mentorship',
      value: 'Python Fundamentals',
      detail: 'OOP Reasoning · Clean Code Clarity',
    },
  ] satisfies AboutFact[],
};

export const DOMAIN_RIBBON_ITEMS: string[] = [
  'Scalable Python Backends',
  'Applied Machine Learning',
  'Offline-First AI Systems',
  'USSD & Voice Pipelines',
  'FastAPI & Schema Integrity',
  'Hardware-Software Integration',
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'backend',
    index: '01',
    label: 'Backend & Architecture',
    description: 'Structured Python services engineered with clear boundaries, explicit validation contracts, and auditable interfaces.',
    items: [
      'Python',
      'FastAPI',
      'Object-Oriented Programming (OOP)',
      'REST APIs',
      'Modular System Design',
      'Pydantic',
      'API Security & Decorators',
    ],
  },
  {
    id: 'ai',
    index: '02',
    label: 'AI, ML & Data',
    description: 'Predictive modeling, neural architectures, multimodal reasoning APIs, and local-language speech synthesis.',
    items: [
      'Machine Learning',
      'Deep Learning',
      'PyTorch',
      'TensorFlow',
      'Transformers',
      'LightGBM',
      'Gemini API (2.5 Flash & TTS)',
      'Meta MMS-TTS',
      'NumPy',
      'Pandas',
      'SQL',
    ],
  },
  {
    id: 'systems',
    index: '03',
    label: 'Systems & Workflow',
    description: 'Resilient delivery pipelines bridging low-connectivity mobile channels, embedded thinking, and rapid prototyping.',
    items: [
      'Offline-First Systems',
      'USSD & Voice Pipelines',
      'Hardware-Software Integration',
      'Git',
      'VS Code',
      'Google Colab',
      'Google AI Studio',
    ],
  },
];

export const SKILL_FILTERS: { id: SkillCategoryId; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'backend', label: 'Backend & Architecture' },
  { id: 'ai', label: 'AI, ML & Data' },
  { id: 'systems', label: 'Systems & Workflow' },
];

export const PROJECT_FILTERS: { id: ProjectCategoryId; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai-voice', label: 'AI & Voice' },
  { id: 'backend-api', label: 'Backend APIs' },
  { id: 'productivity', label: 'Productivity' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'farmerhub',
    index: '01',
    title: 'FarmerHub',
    discipline: 'Offline-First AI & Voice',
    category: 'ai-voice',
    summary:
      'Offline-first crop storage and advisory platform built for small-scale farmers. Combines a syncable web app, USSD integration, and local-language voice guidance.',
    image: '/src/assets/images/project_farmerhub_banner_1797018960353.jpg',
    imageAlt:
      'Modern galvanized grain storage silos beside a matte-black environmental sensor column with a fine emerald indicator strip at twilight',
    diagramId: 'farmerhub',
    techStack: [
      'Gemini 2.5 Flash',
      'Gemini TTS',
      'Meta MMS-TTS',
      'LightGBM',
      'Offline Sync',
    ],
    architecture: {
      context:
        'Post-harvest losses hit small-scale growers hardest in regions where broadband connectivity is intermittent and text-heavy smartphone apps exclude many users.',
      approach:
        'FarmerHub decouples field capture from cloud inference. Readings and storage logs queue locally in the web client for delta synchronization, while feature-phone users reach the same advisory engine over USSD menus and receive synthesized guidance in local languages.',
      diagramCaption:
        'Dual-channel ingestion routing web sync queues and USSD callbacks into spoilage risk scoring and multilingual audio synthesis.',
      highlights: [
        'Local-first storage log caching with deferred delta synchronization when mobile data returns.',
        'LightGBM predictive pipeline scoring crop storage risk factors before advisory generation.',
        'Gemini 2.5 Flash synthesis translating technical storage signals into concise, actionable steps.',
        'Hybrid speech layer pairing Gemini TTS with Meta MMS-TTS to extend local-language voice playback.',
      ],
      modules: [
        { name: 'Syncable Web Client', role: 'Caches harvest records and queues outbound sync packets offline.' },
        { name: 'USSD & Voice Gateway', role: 'Serves structured short-code prompts for non-smartphone access.' },
        { name: 'Risk Scoring Model', role: 'Runs LightGBM inference over crop duration and condition logs.' },
        { name: 'Multilingual Advisory', role: 'Pairs Gemini 2.5 Flash copy with Gemini TTS and Meta MMS-TTS.' },
      ],
    },
  },
  {
    id: 'ledgerengine',
    index: '02',
    title: 'LedgerEngine Financial API',
    discipline: 'Financial Backend Infrastructure',
    category: 'backend-api',
    summary:
      'High-integrity financial settlement backend built from scratch featuring API key header authentication, custom latency-auditing decorators, and strict Pydantic schema validation.',
    image: '/src/assets/images/project_ledgerengine_banner_1797018960631.jpg',
    imageAlt:
      'Isometric matte-black anodized aluminum blocks and smoked glass slabs linked by crisp emerald optical seams representing a settlement ledger',
    diagramId: 'ledgerengine',
    techStack: ['Python', 'FastAPI', 'Pydantic', 'REST Architecture'],
    architecture: {
      context:
        'Financial settlement endpoints cannot tolerate malformed payloads, unauthenticated traffic, or opaque slowdowns across request handlers.',
      approach:
        'Built from first principles on FastAPI without heavy boilerplate, LedgerEngine enforces a deterministic guard pipeline before any balance mutation runs—validating API key headers, wrapping routes with reusable Python latency-auditing decorators, and locking payload contracts through Pydantic models.',
      diagramCaption:
        'Ordered request boundary pipeline enforcing authentication, timing telemetry, strict type contracts, and settlement recording.',
      highlights: [
        'Header-based API key authentication isolating privileged settlement routes at the edge.',
        'Custom reusable Python decorators wrapping endpoints to record exact handler execution latency.',
        'Strict Pydantic schemas blocking invalid currencies, negative transfer bounds, and missing fields early.',
        'Clean separation between HTTP transport routers, settlement logic, and ledger state records.',
      ],
      modules: [
        { name: 'Auth Header Guard', role: 'Verifies inbound API keys before request parsing enters core logic.' },
        { name: 'Latency Audit Decorator', role: 'Wraps Python handlers with monotonic execution timing hooks.' },
        { name: 'Pydantic Contracts', role: 'Validates transfer payloads, precision bounds, and typed responses.' },
        { name: 'Settlement Service', role: 'Applies atomic balance updates and appends structured ledger entries.' },
      ],
    },
  },
  {
    id: 'study-assistant',
    index: '03',
    title: 'Multimodal Student Study & Research Assistant',
    discipline: 'Interactive AI Learning',
    category: 'ai-voice',
    summary:
      'AI-powered learning workspace featuring a Socratic Chat Reply tutor, an interactive Study Board with automated quizzes and exam-trap summaries, and persistent browser session state.',
    image: '/src/assets/images/project_study_assistant_banner_1797018962012.jpg',
    imageAlt:
      'Minimalist dark architect desk with an open charcoal research notebook, brushed titanium pen, smoked glass index panels, and an emerald beam refracted through a prism',
    diagramId: 'study-assistant',
    techStack: ['Google AI Studio', 'Gemini API', 'JavaScript', 'LocalStorage'],
    architecture: {
      context:
        'Passive question-and-answer tools hand students final solutions without surfacing hidden misconceptions or helping them retain exam-critical nuances across sessions.',
      approach:
        'Structured around active recall, the workspace directs Gemini API responses into two synchronized surfaces: a Socratic tutor that nudges reasoning step by step, and a structured Study Board generating targeted quizzes and common exam-trap briefings—persisted continuously in browser LocalStorage.',
      diagramCaption:
        'Multimodal context flow feeding synchronized Socratic tutoring, quiz synthesis, and resilient client-side state storage.',
      highlights: [
        'Socratic Chat Reply prompting strategy encouraging guided problem-solving over passive answer copying.',
        'Interactive Study Board organizing automated self-test quizzes alongside concise exam-trap summaries.',
        'Seamless browser LocalStorage hydration preserving active transcripts and study cards across reloads.',
        'Rapidly prototyped and prompt-tuned via Google AI Studio before integrating directly in JavaScript.',
      ],
      modules: [
        { name: 'Context Composer', role: 'Packages study questions, excerpts, and research prompts cleanly.' },
        { name: 'Gemini Prompt Modes', role: 'Splits reasoning behavior between tutoring and structured synthesis.' },
        { name: 'Interactive Study Board', role: 'Renders review decks, automated quiz checks, and exam-trap callouts.' },
        { name: 'Session State Store', role: 'Serializes history, progress, and generated notes into LocalStorage.' },
      ],
    },
  },
  {
    id: 'task-cli-ecosystem',
    index: '04',
    title: 'Modular Task Management & CLI Ecosystem',
    discipline: 'Full-Stack & Developer Tooling',
    category: 'productivity',
    summary:
      'Full-stack to-do web platform backed by a multi-file FastAPI engine alongside an AI-integrated command-line task scheduler (scheduler.py).',
    image: '/src/assets/images/project_task_cli_banner_1797018962652.jpg',
    imageAlt:
      'Macro studio photograph of a matte-black anodized aluminum mechanical keyboard with a single satin emerald keycap beside a brushed metal rotary dial',
    diagramId: 'task-cli',
    techStack: ['Python', 'FastAPI', 'OpenAI API', 'HTML/CSS'],
    architecture: {
      context:
        'Technical workflows split between visual planning in the browser and rapid task capture directly inside the terminal without breaking focus.',
      approach:
        'Designed as a dual-surface ecosystem sharing clear backend conventions: a clean multi-file FastAPI engine drives the HTML/CSS task web board, while the standalone scheduler.py CLI pairs keyboard-first task management with OpenAI API assistance for sequencing daily priorities.',
      diagramCaption:
        'Dual web and terminal interfaces converging on a modular multi-file FastAPI architecture with OpenAI-assisted scheduling.',
      highlights: [
        'Multi-file FastAPI layout isolating route modules, Pydantic models, and task persistence logic.',
        'Dedicated scheduler.py command-line utility enabling quick terminal capture and AI-guided prioritization.',
        'Lightweight HTML/CSS web interface prioritizing fast rendering and uncluttered task inspection.',
        'OpenAI API prompt layer converting unstructured to-do lists into realistic, ordered work blocks.',
      ],
      modules: [
        { name: 'Web Task Board', role: 'Delivers fast visual CRUD workflows using clean semantic HTML/CSS.' },
        { name: 'CLI (scheduler.py)', role: 'Captures tasks and generates sequenced daily plans from the terminal.' },
        { name: 'Multi-File FastAPI Core', role: 'Separates routers, schemas, and service handlers cleanly.' },
        { name: 'OpenAI Scheduling Hook', role: 'Ranks urgency, estimates grouping, and outputs concise plans.' },
      ],
    },
  },
];

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    index: '01.',
    title: 'Modular Backend Architecture',
    summary:
      'I build backend services from first principles—favoring explicit package boundaries, strict Pydantic contracts, reusable security decorators, and maintainable Python over opaque shortcuts.',
    disciplines: ['First-Principles Design', 'FastAPI', 'Schema Validation'],
  },
  {
    index: '02.',
    title: 'Applied AI & Resilient Offline Engineering',
    summary:
      'Real-world deployment rarely guarantees stable connectivity. I pair practical machine learning models and multimodal voice pipelines with offline sync and USSD channels built for everyday constraints.',
    disciplines: ['LightGBM & LLMs', 'Voice & USSD', 'Offline Sync'],
  },
  {
    index: '03.',
    title: 'Technical Mentorship',
    summary:
      'Teaching sharpens engineering judgment. I mentor learners through Python fundamentals, object-oriented reasoning, debugging discipline, and translating textbook ideas into working software.',
    disciplines: ['Python Fundamentals', 'OOP Thinking', 'Code Clarity'],
  },
];
