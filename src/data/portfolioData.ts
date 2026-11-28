import { Project, SkillCategory, ExperienceItem, EducationItem, AchievementItem } from '../types';

export const PERSONAL_INFO = {
  name: 'Yeshwanth Reddy Nandigala',
  title: 'Computer Science Undergraduate & Software Engineer',
  tagline: 'Building Intelligent Systems & Reliable Software.',
  institution: 'Indian Institute of Technology Patna (IIT Patna)',
  degree: 'B.Tech in Computer Science and Engineering',
  graduationYear: '2028',
  cgpa: '6.0 / 10.0',
  location: 'Narasaraopet, Andhra Pradesh, India',
  email: 'yeshwanthreddynandigala@gmail.com',
  phone: '+91-6302398535',
  githubUrl: 'https://github.com/yeshwanthreddynandigala-hub',
  linkedinUrl: 'https://www.linkedin.com/in/yeshwanthreddynandigala/',
  leetcodeUrl: 'https://leetcode.com/u/yeshwanthreddynandigala',
  resumeUrl: '/resume.pdf',
  bio: "I'm a Computer Science undergraduate at IIT Patna interested in software engineering, backend development and intelligent systems. I enjoy building practical applications and exploring how AI-powered systems can be made secure, reliable and scalable.",
  aboutExtended: [
    "I am currently pursuing my Bachelor of Technology in Computer Science and Engineering at the Indian Institute of Technology Patna (expected graduation July 2028). My primary technical focus centers around backend systems engineering, distributed architectures, and AI agent execution security.",
    "Through hands-on engineering projects like AegisAI and FinTrack, I've designed normalized database architectures, implemented atomic concurrency controls, integrated strict request validation pipelines, and engineered zero-trust tool mediation layers. I believe in writing deterministic, well-tested code—backed by comprehensive test suites and automated verification.",
    "Beyond development, I actively deepen my understanding of core computer science fundamentals—data structures, algorithms, operating systems, and computer networks—while continuously exploring how autonomous AI agents can execute safely within production constraints."
  ],
  interests: [
    'Software Engineering',
    'Backend Development',
    'Artificial Intelligence',
    'AI Agent Security',
    'Full-Stack Development',
    'Data Infrastructure'
  ],
  corePrinciples: [
    {
      title: 'Zero-Trust Architecture',
      description: 'Never trust tool execution blindly. Every agent action requires authorization, validation, and deterministic sandboxing.'
    },
    {
      title: 'State & Concurrency Control',
      description: 'Preventing race conditions and duplicate executions through atomic CAS state transitions and ACID transactions.'
    },
    {
      title: 'Deterministic Verification',
      description: 'Writing thorough unit and integration test suites with pytest to ensure API contract integrity and failure recovery.'
    },
    {
      title: 'Practical System Scalability',
      description: 'Designing clean relational schemas, efficient indexing, and modular RESTful APIs optimized for maintainability.'
    }
  ]
};

export const PROJECTS: Project[] = [
  {
    id: 'aegis-ai',
    title: 'AegisAI – AI Agent Behavioral Security & Threat Investigation Platform',
    badge: 'AI Security & Threat Research',
    category: 'AI Security & Backend',
    featured: true,
    description: 'A research-oriented platform focused on autonomous AI agent security, zero-trust tool mediation and secure execution workflows. Protects autonomous tool-calling pipelines against unauthorized actions, policy bypasses, and anomalous execution sequences.',
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'SQLite',
      'PostgreSQL',
      'SQLAlchemy',
      'Pydantic',
      'JWT',
      'RBAC',
      'Isolation Forest',
      'pytest'
    ],
    features: [
      'Role-Based Access Control (RBAC) and stateless JWT authentication for granular authorization.',
      'Zero-trust tool mediation requiring pre-execution policy checks, strict input validation, and resource caps.',
      'Human-in-the-Loop (HITL) approval workflows that revalidate policy criteria at approval time.',
      'Atomic Compare-and-Swap (CAS) state transition logic guarding against concurrent duplicate execution.',
      'Security-event monitoring engine with real-time rule-based detection and behavioral sequence analysis.',
      'Unsupervised Isolation Forest anomaly detection evaluated against synthetic agent attack scenarios.',
      'Comprehensive automated backend test suite featuring 69 passing pytest unit and integration tests.'
    ],
    stats: [
      { label: 'Automated Tests', value: '69 Passing' },
      { label: 'Security Model', value: 'Zero-Trust' },
      { label: 'Architecture', value: 'FastAPI + React' }
    ],
    githubUrl: 'https://github.com/yeshwanthreddynandigala-hub/AegisAI'
  },
  {
    id: 'fintrack',
    title: 'FinTrack – Personal Expense Tracker with Analytics',
    badge: 'Full-Stack Web & Analytics',
    category: 'Full-Stack & Analytics',
    featured: true,
    description: 'A full-stack expense tracking application designed to help users manage expenses, monitor budgets and understand their spending patterns through an interactive analytics dashboard.',
    technologies: [
      'Python',
      'Flask',
      'PostgreSQL',
      'HTML5',
      'CSS3',
      'Jinja2',
      'Chart.js',
      'Werkzeug'
    ],
    features: [
      'Secure user authentication with regex-enforced email and password complexity validation and Werkzeug password hashing.',
      'Comprehensive expense management supporting full CRUD operations (add, edit, delete, and view transactions).',
      'Real-time keyword search query filtering expenses instantly by title or categorization.',
      'Dynamic budget management with remaining allowance calculations and automated status indicators.',
      'Category-wise expense tracking and financial breakdowns for clear spending visibility.',
      'Interactive visual analytics dashboard rendered with dynamic Chart.js visualizations.',
      'CSV export functionality allowing users to download their complete structured transaction history.'
    ],
    stats: [
      { label: 'Database', value: 'PostgreSQL' },
      { label: 'Visualization', value: 'Chart.js' },
      { label: 'Deployment', value: 'Live on Render' }
    ],
    githubUrl: 'https://github.com/yeshwanthreddynandigala-hub/FinTrack',
    liveUrl: 'https://fintrack-eevd.onrender.com'
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming Languages',
    iconName: 'Code',
    description: 'Strong foundation in systems, scripting, and typed application languages.',
    skills: [
      { name: 'C', highlight: false },
      { name: 'C++', highlight: true },
      { name: 'Python', highlight: true },
      { name: 'JavaScript', highlight: false },
      { name: 'TypeScript', highlight: true },
      { name: 'SQL', highlight: true }
    ]
  },
  {
    title: 'Backend Development',
    iconName: 'Server',
    description: 'High-performance API design, concurrency handling, and secure authentication.',
    skills: [
      { name: 'FastAPI', highlight: true },
      { name: 'Flask', highlight: true },
      { name: 'Node.js', highlight: false },
      { name: 'Express.js', highlight: false },
      { name: 'REST APIs', highlight: true },
      { name: 'JWT Authentication', highlight: true },
      { name: 'Role-Based Access Control', highlight: true }
    ]
  },
  {
    title: 'Frontend Development',
    iconName: 'Layout',
    description: 'Modern, responsive, component-driven user interfaces.',
    skills: [
      { name: 'HTML5', highlight: false },
      { name: 'CSS3', highlight: false },
      { name: 'React', highlight: true },
      { name: 'TypeScript', highlight: true },
      { name: 'Tailwind CSS', highlight: true }
    ]
  },
  {
    title: 'Databases & ORM',
    iconName: 'Database',
    description: 'Relational schema design, transaction integrity, and NoSQL storage.',
    skills: [
      { name: 'PostgreSQL', highlight: true },
      { name: 'MySQL', highlight: false },
      { name: 'SQLite', highlight: true },
      { name: 'MongoDB', highlight: false },
      { name: 'SQLAlchemy (ORM)', highlight: true }
    ]
  },
  {
    title: 'Tools & Testing',
    iconName: 'Wrench',
    description: 'Development toolchain, network analysis, and automated test frameworks.',
    skills: [
      { name: 'Git', highlight: true },
      { name: 'GitHub', highlight: true },
      { name: 'VS Code', highlight: false },
      { name: 'pytest', highlight: true },
      { name: 'Linux (Kali)', highlight: true },
      { name: 'Wireshark', highlight: true }
    ]
  },
  {
    title: 'AI/ML & Security Concepts',
    iconName: 'Shield',
    description: 'Applied machine learning fundamentals and autonomous agent security.',
    skills: [
      { name: 'Machine Learning Fundamentals', highlight: true },
      { name: 'Isolation Forest Anomaly Detection', highlight: true },
      { name: 'NLP Fundamentals', highlight: false },
      { name: 'AI Agent Concepts', highlight: true },
      { name: 'Zero-Trust Tool Mediation', highlight: true }
    ]
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Cyber Security Intern',
    company: 'Synthoquest Private Limited',
    period: 'May 2025 – Jul 2025',
    type: 'Internship',
    location: 'Remote / Supervised Lab',
    bullets: [
      'Analyzed network traffic and identified common attack vectors using Wireshark and Kali Linux in a supervised, hands-on lab environment.',
      'Applied vulnerability assessment techniques to evaluate system and network security, documenting findings from practical case studies.',
      'Practiced Linux command-line administration and studied mitigation strategies for common cyber threats, building a working knowledge of secure system design applicable to backend development.'
    ],
    skillsUsed: ['Wireshark', 'Kali Linux', 'Network Traffic Analysis', 'Vulnerability Assessment', 'Linux Administration']
  }
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Indian Institute of Technology (IIT) Patna',
    degree: 'Bachelor of Technology (B.Tech) in Computer Science and Engineering',
    period: 'Jul 2024 – Expected Jul 2028',
    score: 'CGPA: 6.0 / 10.0',
    details: 'Coursework includes Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, and Computer Networks.'
  },
  {
    institution: 'Sri Chaitanya College of Education, Vijayawada',
    degree: 'Class XI–XII (MPC — Mathematics, Physics, Chemistry)',
    period: 'May 2022 – May 2024',
    score: 'Grade: 9.5 / 10.0',
    details: 'Rigorous foundation in advanced analytical mathematics, physics, and problem-solving methodologies.'
  },
  {
    institution: 'Tinytots Olympiad School, Narasaraopet',
    degree: 'Class X (Secondary School Certificate)',
    period: 'Jul 2021 – May 2022',
    score: 'Grade: 9.12 / 10.0',
    details: 'Academic excellence with high distinction across science and mathematics.'
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'LeetCode Problem Solving',
    description: 'Solved 50+ Data Structures and Algorithms problems across arrays, strings, trees, and graphs, focusing on optimal time and space complexity.',
    platform: 'LeetCode',
    link: 'https://leetcode.com/u/yeshwanthreddynandigala'
  },
  {
    title: 'Competitive Programming Contests',
    description: 'Actively competes in competitive programming contests on Codeforces and LeetCode to strengthen algorithmic problem-solving and algorithmic agility.',
    platform: 'Codeforces & LeetCode'
  }
];
