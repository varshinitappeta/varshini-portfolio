export const SECTIONS = [
  { id: 'home', label: 'Home', shortLabel: 'Home', title: 'Home' },
  { id: 'about', label: 'About', shortLabel: 'About', title: 'About Me' },
  { id: 'education', label: 'Education', shortLabel: 'Edu', title: 'Education' },
  { id: 'skills', label: 'Skills', shortLabel: 'Skills', title: 'Technical Skills' },
  { id: 'projects', label: 'Projects', shortLabel: 'Work', title: 'Projects' },
  {
    id: 'certifications',
    label: 'Honors',
    shortLabel: 'Honors',
    title: 'Certifications & Achievements',
  },
  { id: 'publication', label: 'Paper', shortLabel: 'Paper', title: 'Paper Publication' },
  { id: 'contact', label: 'Contact', shortLabel: 'Contact', title: 'Contact' },
];

export const PROFILE = {
  name: 'Tappeta Varshini',
  initials: 'TV',
  rolePrimary: 'Computer Science and Engineering Student',
  roleSecondary: 'Aspiring Software Engineer',
  location: 'Hyderabad, Telangana, India',
  email: 'varshinitappeta@gmail.com',
  phone: '9347833755',
  phoneHref: 'tel:+919347833755',
  github: 'https://github.com/varshinitappeta',
  linkedin: 'https://www.linkedin.com/in/tappetavarshinireddy',
  degree: 'B.Tech in Computer Science and Engineering',
  college: 'Bhoj Reddy Engineering College for Women',
  duration: '2024–2028',
  cgpa: '9.3',
  heroIntro:
    'Building thoughtful software solutions with clean code, strong computer science fundamentals, and a curiosity for emerging AI technologies.',
  aboutSummary:
    'Computer Science and Engineering undergraduate with a CGPA of 9.3, possessing foundational knowledge of programming, Data Structures and Algorithms, Object-Oriented Programming, and web technologies. Interested in developing practical software solutions, solving problems, and exploring emerging AI technologies.',
};

export const ABOUT_HIGHLIGHTS = [
  { value: '9.3', label: 'Current CGPA', detail: 'B.Tech CSE (2024–2028)' },
  { value: '4', label: 'Projects Built', detail: 'Web, C, Java & AI' },
  { value: '3', label: 'Certifications', detail: 'NPTEL, Oracle & IBM' },
  { value: '1', label: 'Paper Published', detail: 'National Seminar 2025' },
];

export const ABOUT_FOCUS_AREAS = [
  'Data Structures & Algorithms',
  'Object-Oriented Programming',
  'Web Technologies',
  'Practical Software Solutions',
  'Problem Solving',
  'Emerging AI Technologies',
];

export const EDUCATION = [
  {
    id: 'btech',
    period: '2024–2028',
    degree: 'B.Tech – Computer Science and Engineering',
    institution: 'Bhoj Reddy Engineering College for Women, Hyderabad',
    scoreLabel: 'CGPA',
    scoreValue: '9.3',
    status: 'Currently Pursuing',
    note: 'Merit Award recipient for outstanding academic performance in both first-year semesters.',
    featured: true,
  },
  {
    id: 'inter',
    period: '2022–2024',
    degree: 'Intermediate – MPC',
    institution: 'Sri Chaitanya Junior Kalasala',
    scoreLabel: 'Score',
    scoreValue: '984/1000',
    status: 'Completed',
    note: 'Mathematics, Physics, and Chemistry focus building analytical and quantitative foundations.',
    featured: false,
  },
  {
    id: 'ssc',
    period: '2022',
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Narayana High School',
    scoreLabel: 'GPA',
    scoreValue: '10/10',
    status: 'Completed',
    note: 'Graduated with a perfect cumulative grade point average.',
    featured: false,
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'Code2',
    tone: 'cream',
    skills: ['C', 'Java', 'Python'],
    caption: 'Strong procedural and object-oriented foundations',
  },
  {
    id: 'web',
    title: 'Web Technologies',
    icon: 'Globe',
    tone: 'lavender',
    skills: ['HTML', 'CSS', 'JavaScript'],
    caption: 'Structured, responsive, and interactive interfaces',
  },
  {
    id: 'core',
    title: 'Core Concepts',
    icon: 'Layers',
    tone: 'white',
    skills: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'Operating Systems',
    ],
    caption: 'Computer science principles behind reliable software',
  },
  {
    id: 'ai',
    title: 'AI & Machine Learning',
    icon: 'Sparkles',
    tone: 'butter',
    skills: [
      'AI Fundamentals',
      'Machine Learning Concepts',
      'Generative AI Tools',
    ],
    caption: 'Exploring modern intelligent systems and workflows',
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    icon: 'Wrench',
    tone: 'white',
    skills: ['Git', 'GitHub', 'Jenkins'],
    caption: 'Version control, collaboration, and CI awareness',
  },
  {
    id: 'soft',
    title: 'Soft Skills',
    icon: 'Users',
    tone: 'lavender',
    skills: [
      'Problem Solving',
      'Communication',
      'Analytical Thinking',
      'Teamwork',
      'Curiosity to Learn',
      'Time Management',
    ],
    caption: 'Collaborative mindset for engineering teams',
  },
];

export const PROJECTS = [
  {
    id: 'life-insurance',
    index: '01',
    title: 'Life Insurance Website',
    category: 'Web Development',
    type: 'Individual Project',
    technologies: ['HTML', 'CSS'],
    summary:
      'Developed a responsive informational website showcasing life insurance services through structured content, intuitive navigation, and a user-friendly interface.',
    highlights: [
      'Clean informational architecture designed for quick policy discovery.',
      'Responsive layouts adapting across desktop and mobile screen sizes.',
      'Accessible, user-friendly navigation and clear service presentation.',
    ],
    liveUrl: 'https://varshinitappeta.github.io/Life-Insurance-Website/',
    liveLabel: 'Live Website',
    repoUrl: null,
    repoPlaceholder: 'Source link not listed',
    visual: 'insurance',
    featured: false,
  },
  {
    id: 'ecorush',
    index: '02',
    title: 'EcoRush – Gamified Environmental Education Platform',
    category: 'AI Workshop • Team Project',
    type: 'Team Project (6 Members)',
    technologies: ['Product Ideation', 'AI Workshop', 'Dashboard Design'],
    summary:
      'Collaborated in a six-member team during a three-day AI workshop organized by Magic Bus Foundation in collaboration with IBM to develop an educational platform for students aged 13–20.',
    details: [
      'Collaborated in a six-member team during a three-day AI workshop organized by Magic Bus Foundation in collaboration with IBM to develop an educational platform for students aged 13–20.',
      'Contributed ideas for student and teacher dashboards, interactive challenges, and learning activities.',
    ],
    highlights: [
      'Built for students aged 13–20 to encourage environmental awareness through gamification.',
      'Contributed ideas for student & teacher dashboards, challenges, and learning activities.',
      'Developed during the 3-day Magic Bus Foundation × IBM AI workshop.',
    ],
    achievement:
      'Selected among top college projects and presented at the India AI Impact Summit 2026 Pre-Event Series.',
    liveUrl: 'https://eco-rush-b5449922.base44.app/',
    liveLabel: 'View Project',
    repoUrl: null,
    repoPlaceholder: 'Team project • Repo unavailable',
    visual: 'ecorush',
    featured: true,
  },
  {
    id: 'banking-system',
    index: '03',
    title: 'Banking System Application',
    category: 'Systems Programming',
    type: 'Individual Project',
    technologies: ['C'],
    summary:
      'Developed a menu-driven banking application supporting account creation, deposits, withdrawals, and balance inquiries using conditional statements and programming logic.',
    highlights: [
      'Interactive menu-driven workflow for core banking operations.',
      'Supports account creation, deposits, withdrawals, and balance inquiries.',
      'Structured using conditional statements and clean programming logic in C.',
    ],
    liveUrl: null,
    livePlaceholder: 'Console app • No live URL',
    repoUrl: null,
    repoPlaceholder: 'Repository link coming soon',
    visual: 'banking',
    featured: false,
  },
  {
    id: 'speed-typing',
    index: '04',
    title: 'Speed Typing Test Application',
    category: 'Desktop / GUI Programming',
    type: 'Individual Project',
    technologies: ['Java', 'Java Applets'],
    summary:
      'Developed a typing speed test application to measure typing speed and accuracy, implementing timer functionality, words-per-minute calculations, and a graphical interface using Java Applets.',
    highlights: [
      'Tracks real-time typing speed and accuracy during test sessions.',
      'Implements timer functionality and words-per-minute (WPM) calculation.',
      'Graphical user interface crafted with Java Applets.',
    ],
    liveUrl: null,
    livePlaceholder: 'Java Applet • No live URL',
    repoUrl: null,
    repoPlaceholder: 'Repository link coming soon',
    visual: 'typing',
    featured: false,
  },
];

export const CERTIFICATIONS = [
  {
    id: 'nptel-dbms',
    issuer: 'NPTEL',
    title: 'Database Management Systems',
    badge: 'Elite Certificate • 64%',
    year: '2026',
    detail: 'Completed coursework and proctored examination covering relational models, SQL, normalization, and transactions.',
  },
  {
    id: 'oracle-ai',
    issuer: 'Oracle Cloud Infrastructure',
    title: 'AI Foundations',
    badge: 'Certified Foundation',
    year: '2025',
    detail: 'Covered foundational AI, machine learning, and generative AI concepts within cloud environments.',
  },
  {
    id: 'ibm-ai',
    issuer: 'IBM SkillsBuild',
    title: 'Artificial Intelligence Fundamentals',
    badge: 'Credential Earned',
    year: '2025',
    detail: 'Built grounding in core AI technologies, natural language processing, ethics, and real-world applications.',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'merit-awards',
    tag: 'Academic Excellence',
    title: 'First-Year Merit Awards',
    description:
      'Received Merit Awards for outstanding academic performance in both first-year semesters.',
    meta: 'Bhoj Reddy Engineering College for Women',
    highlight: 'Both Semesters',
  },
  {
    id: 'ai-summit',
    tag: 'Project Recognition',
    title: 'India AI Impact Summit 2026 Pre-Event Series',
    description:
      'Selected among top college projects to present at the India AI Impact Summit 2026 Pre-Event Series.',
    meta: 'EcoRush Team Showcase',
    highlight: 'Top College Project',
  },
];

export const PUBLICATION = {
  eyebrow: 'Paper Publication • National Seminar',
  title: 'AI Technologies and Practical Impacts',
  author: 'Tappeta Varshini',
  seminarTitle:
    'Convergence of AI and Socio-Economic Development: Opportunities, Challenges, and Future Prospects',
  eventType: 'Two-Day National Seminar',
  date: 'August 21–22, 2025',
  isbn: '978-81-992767-3-4',
  citation:
    'Tappeta Varshini (2025). "AI Technologies and Practical Impacts." Two-Day National Seminar on Convergence of AI and Socio-Economic Development: Opportunities, Challenges, and Future Prospects, August 21–22, 2025. ISBN: 978-81-992767-3-4.',
};
