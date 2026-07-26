import { Project, TechSkill, SocialLink, DevQuote, SemesterMilestone } from '../types';

export const PROFILE = {
  name: "Bibek Adhikari",
  title: "Frontend & React Native Developer",
  location: "Nepal 🇳🇵",
  email: "bibekadhikari0763@gmail.com",
  website: "https://bibekadhikari.tech",
  education: "BCA (Bachelor of Computer Applications) - 2nd Semester Student",
  githubUsername: "Bibek-Adhikari",
  typingPhrases: [
    "Frontend Developer",
    "React | React Native Developer",
    "UI/UX Enthusiast",
    "BCA 2nd Semester Student",
    "Always Learning New Technologies"
  ],
  motto: "Code • Learn • Build • Repeat",
  funFact: "I enjoy turning ideas into beautiful, responsive websites & interactive tools.",
  bio: "Passionate about building modern, responsive, and user-friendly web and mobile applications. Exploring full-stack technologies, cloud platforms, and open-source contributions."
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: "LinkedIn",
    url: "https://linkedin.com/in/bibek-adhikari-24149b2b3",
    badgeUrl: "https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white",
    iconName: "Linkedin",
    color: "from-blue-600 to-cyan-600",
    username: "@bibek-adhikari"
  },
  {
    platform: "GitHub",
    url: "https://github.com/Bibek-Adhikari",
    badgeUrl: "https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white",
    iconName: "Github",
    color: "from-gray-700 to-black",
    username: "@Bibek-Adhikari"
  },
  {
    platform: "Facebook",
    url: "https://facebook.com/bibek.adhikari.9279807",
    badgeUrl: "https://img.shields.io/badge/Facebook-1877F2?style=for-the-badge&logo=facebook&logoColor=white",
    iconName: "Facebook",
    color: "from-blue-500 to-indigo-600",
    username: "bibek.adhikari"
  },
  {
    platform: "Instagram",
    url: "https://instagram.com/crazy_bibek22",
    badgeUrl: "https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white",
    iconName: "Instagram",
    color: "from-pink-500 to-rose-600",
    username: "@crazy_bibek22"
  },
  {
    platform: "YouTube",
    url: "https://youtube.com/@web_crack",
    badgeUrl: "https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white",
    iconName: "Youtube",
    color: "from-red-600 to-red-700",
    username: "@web_crack"
  },
  {
    platform: "Gmail",
    url: "mailto:bibekadhikari0763@gmail.com",
    badgeUrl: "https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white",
    iconName: "Mail",
    color: "from-red-500 to-amber-600",
    username: "bibekadhikari0763@gmail.com"
  }
];

export const TECH_SKILLS: TechSkill[] = [
  // Frontend
  {
    name: "React",
    category: "Frontend",
    icon: "Atom",
    badgeUrl: "https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react",
    level: 90,
    color: "#61DAFB",
    description: "Component architecture, hooks, state management, SPA design"
  },
  {
    name: "React Native",
    category: "Frontend",
    icon: "Smartphone",
    badgeUrl: "https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react",
    level: 82,
    color: "#00D8FF",
    description: "Cross-platform mobile apps for iOS & Android"
  },
  {
    name: "TypeScript",
    category: "Frontend",
    icon: "Code2",
    badgeUrl: "https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white",
    level: 85,
    color: "#3178C6",
    description: "Strict typing, interface contracts, compile-time safety"
  },
  {
    name: "JavaScript (ES6+)",
    category: "Frontend",
    icon: "FileCode",
    badgeUrl: "https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black",
    level: 92,
    color: "#F7DF1E",
    description: "Async/await, DOM manipulation, functional ESNext specs"
  },
  {
    name: "TailwindCSS",
    category: "Frontend",
    icon: "Palette",
    badgeUrl: "https://img.shields.io/badge/TailwindCSS-38B2AC?style=for-the-badge&logo=tailwind-css",
    level: 95,
    color: "#38BDF8",
    description: "Utility-first responsive layouts & custom design systems"
  },
  {
    name: "HTML5 & CSS3",
    category: "Frontend",
    icon: "Layout",
    badgeUrl: "https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white",
    level: 95,
    color: "#E34F26",
    description: "Semantic structures, flexbox, grid, custom animations"
  },
  {
    name: "Vite",
    category: "Frontend",
    icon: "Zap",
    badgeUrl: "https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite",
    level: 88,
    color: "#646CFF",
    description: "Ultra-fast bundling, HMR dev tooling, ESM integration"
  },
  {
    name: "Three.js",
    category: "Frontend",
    icon: "Box",
    badgeUrl: "https://img.shields.io/badge/Three.js-black?style=for-the-badge&logo=three.js",
    level: 70,
    color: "#000000",
    description: "3D web graphics, WebGL rendering, mesh shaders"
  },

  // Backend & Database
  {
    name: "Firebase",
    category: "Backend & DB",
    icon: "Flame",
    badgeUrl: "https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black",
    level: 85,
    color: "#FFCA28",
    description: "Firestore DB, Authentication, Cloud Storage, Hosting"
  },
  {
    name: "Supabase",
    category: "Backend & DB",
    icon: "Database",
    badgeUrl: "https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase",
    level: 80,
    color: "#3ECF8E",
    description: "Open source Firebase alternative, PostgreSQL triggers, Auth"
  },
  {
    name: "PostgreSQL",
    category: "Backend & DB",
    icon: "Table",
    badgeUrl: "https://img.shields.io/badge/Postgres-316192?style=for-the-badge&logo=postgresql",
    level: 75,
    color: "#316192",
    description: "Relational queries, schemas, foreign keys, indexing"
  },
  {
    name: "Appwrite",
    category: "Backend & DB",
    icon: "Server",
    badgeUrl: "https://img.shields.io/badge/Appwrite-FD366E?style=for-the-badge&logo=appwrite",
    level: 75,
    color: "#FD366E",
    description: "Self-hosted BaaS platform for web & mobile apps"
  },

  // Deployment
  {
    name: "Vercel",
    category: "Deployment",
    icon: "CloudUpload",
    badgeUrl: "https://img.shields.io/badge/Vercel-black?style=for-the-badge&logo=vercel",
    level: 90,
    color: "#000000",
    description: "Edge network deployment, serverless functions, CI/CD"
  },
  {
    name: "Netlify",
    category: "Deployment",
    icon: "Globe",
    badgeUrl: "https://img.shields.io/badge/Netlify-000000?style=for-the-badge&logo=netlify",
    level: 85,
    color: "#00C7B7",
    description: "Continuous delivery, form handling, DNS routing"
  },

  // Tools
  {
    name: "Git & GitHub",
    category: "Tools",
    icon: "GitBranch",
    badgeUrl: "https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github",
    level: 92,
    color: "#F05032",
    description: "Version control, PRs, code reviews, collaboration"
  },
  {
    name: "GitHub Actions",
    category: "Tools",
    icon: "Cpu",
    badgeUrl: "https://img.shields.io/badge/GitHub_Actions-2671E5?style=for-the-badge&logo=github-actions",
    level: 78,
    color: "#2671E5",
    description: "Automated test suites, build pipelines, profile automation"
  },
  {
    name: "Figma",
    category: "Tools",
    icon: "Figma",
    badgeUrl: "https://img.shields.io/badge/Figma-F24E1E?style=for-the-badge&logo=figma",
    level: 88,
    color: "#F24E1E",
    description: "UI/UX wireframing, component design, responsive mockups"
  },
  {
    name: "Windows Terminal",
    category: "Tools",
    icon: "Terminal",
    badgeUrl: "https://img.shields.io/badge/Windows_Terminal-4D4D4D?style=for-the-badge&logo=windows-terminal",
    level: 85,
    color: "#4D4D4D",
    description: "CLI scripts, shell commands, SSH & workflow automation"
  }
];

export const PROJECTS: Project[] = [
  {
    id: "portfolio-v2",
    title: "Personal Portfolio Website",
    description: "A sleek, responsive developer portfolio featuring interactive typing effects, live GitHub stats, theme customization, and an integrated CLI resume.",
    fullDescription: "Built with React, Vite, TailwindCSS, and Framer Motion. Showcases personal projects, learning achievements, live GitHub statistics, and interactive developer tools with high aesthetic standards.",
    category: "React",
    tags: ["React", "TypeScript", "TailwindCSS", "Motion", "Vite"],
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
    demoUrl: "https://bibekadhikari.tech",
    githubUrl: "https://github.com/Bibek-Adhikari/Bibek-Adhikari",
    featured: true,
    highlights: [
      "Custom typing animation banner",
      "Interactive CLI Terminal for resume exploration",
      "Dynamic GitHub Stats & Contribution graph display",
      "Responsive glassmorphism UI & custom theme colors"
    ]
  },
  {
    id: "webcrack-dev-hub",
    title: "WebCrack Learning Hub",
    description: "Educational portal & video project showcase built for @web_crack YouTube channel community.",
    fullDescription: "An interactive code snippet library and web dev tutorial platform designed to help beginner developers learn HTML, CSS, JavaScript, and React with live code previews and downloadable templates.",
    category: "Full Stack",
    tags: ["React", "Firebase", "TailwindCSS", "YouTube API"],
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
    demoUrl: "https://youtube.com/@web_crack",
    githubUrl: "https://github.com/Bibek-Adhikari",
    featured: true,
    highlights: [
      "Categorized tutorial videos & source code links",
      "Interactive code playground & cheat sheets",
      "User feedback submission & project requests"
    ]
  },
  {
    id: "react-native-tasker",
    title: "Mobile Task & Habit Planner",
    description: "Cross-platform mobile app for tracking BCA coursework, daily coding streaks, and project deadlines.",
    fullDescription: "Developed using React Native and Expo. Features local offline storage, push reminder notifications, streak counters, and clean minimalistic UI designed specifically for computer science students.",
    category: "React Native",
    tags: ["React Native", "Expo", "AsyncStorage", "UI/UX"],
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com/Bibek-Adhikari",
    featured: true,
    highlights: [
      "Cross-platform support (Android & iOS)",
      "Daily coding streak system",
      "Semester course progress visualization"
    ]
  },
  {
    id: "ui-glass-components",
    title: "Glassmorphism UI Component Library",
    description: "A collection of modern, accessible UI components with frosted glass visual effects and smooth physics.",
    fullDescription: "Design exploration showcasing custom buttons, modal dialogs, navigation bars, and stats cards built with pure TailwindCSS and Framer Motion.",
    category: "UI/UX",
    tags: ["UI/UX", "Figma", "TailwindCSS", "CSS3"],
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com/Bibek-Adhikari",
    featured: false,
    highlights: [
      "20+ reusable React UI components",
      "Fully WCAG contrast compliant",
      "Copy-paste utility code snippets"
    ]
  },
  {
    id: "bca-notes-portal",
    title: "BCA Semester Study Notes App",
    description: "Collaborative study note repository for BCA 1st and 2nd Semester students in Nepal.",
    fullDescription: "Built with Supabase and React. Allows computer application students to share subject notes, lab reports, previous exam questions, and solution keys.",
    category: "Full Stack",
    tags: ["React", "Supabase", "PostgreSQL", "TailwindCSS"],
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80",
    githubUrl: "https://github.com/Bibek-Adhikari",
    featured: false,
    highlights: [
      "PDF viewer and download manager",
      "Subject-wise categorization for BCA syllabus",
      "Community contribution rating system"
    ]
  }
];

export const SEMESTER_JOURNEY: SemesterMilestone[] = [
  {
    period: "Semester 1",
    title: "BCA Foundation & Fundamentals",
    status: "Completed",
    description: "Mastered Computer Fundamentals, Programming in C, Digital Logic, Mathematics, and basic web structures with HTML/CSS.",
    skillsLearned: ["C Language", "HTML5 & CSS3", "Logic Gates", "Algorithms"]
  },
  {
    period: "Semester 2 (Current)",
    title: "Web Technologies & OOP in C++",
    status: "In Progress",
    description: "Focusing on Object Oriented Programming, Data Structures, Modern JavaScript (ES6+), React fundamentals, and Database concepts.",
    skillsLearned: ["JavaScript", "React", "C++ / OOP", "Data Structures", "Git"]
  },
  {
    period: "Semester 3 & 4",
    title: "Full-Stack Development & Mobile Apps",
    status: "Upcoming",
    description: "Targeting React Native mobile applications, Node.js REST APIs, PostgreSQL databases, and open-source contributions.",
    skillsLearned: ["React Native", "Node.js", "PostgreSQL", "System Architecture"]
  }
];

export const DEV_QUOTES: DevQuote[] = [
  {
    quote: "First, solve the problem. Then, write the code.",
    author: "John Johnson"
  },
  {
    quote: "Simplicity is the soul of efficiency.",
    author: "Austin Freeman"
  },
  {
    quote: "Code is like humor. When you have to explain it, it’s bad.",
    author: "Cory House"
  },
  {
    quote: "Experience is the name everyone gives to their mistakes.",
    author: "Oscar Wilde"
  },
  {
    quote: "Make it work, make it right, make it fast.",
    author: "Kent Beck"
  }
];
