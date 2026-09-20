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
    description: "Component architecture, hooks, state management, SPA design",
    proof: "Ships all 5 apps"
  },
  {
    name: "React Native",
    category: "Frontend",
    icon: "Smartphone",
    badgeUrl: "https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react",
    level: 82,
    color: "#00D8FF",
    description: "Cross-platform mobile apps for iOS & Android",
    proof: "Responsive builds ship mobile-first"
  },
  {
    name: "TypeScript",
    category: "Frontend",
    icon: "Code2",
    badgeUrl: "https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white",
    level: 85,
    color: "#3178C6",
    description: "Strict typing, interface contracts, compile-time safety",
    proof: "Types this portfolio"
  },
  {
    name: "JavaScript (ES6+)",
    category: "Frontend",
    icon: "FileCode",
    badgeUrl: "https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black",
    level: 92,
    color: "#F7DF1E",
    description: "Async/await, DOM manipulation, functional ESNext specs",
    proof: "Daily driver since BCA sem 1"
  },
  {
    name: "TailwindCSS",
    category: "Frontend",
    icon: "Palette",
    badgeUrl: "https://img.shields.io/badge/TailwindCSS-38B2AC?style=for-the-badge&logo=tailwind-css",
    level: 95,
    color: "#38BDF8",
    description: "Utility-first responsive layouts & custom design systems",
    proof: "Styles every page here"
  },
  {
    name: "HTML5 & CSS3",
    category: "Frontend",
    icon: "Layout",
    badgeUrl: "https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white",
    level: 95,
    color: "#E34F26",
    description: "Semantic structures, flexbox, grid, custom animations",
    proof: "Foundation of Binayak site"
  },
  {
    name: "Vite",
    category: "Frontend",
    icon: "Zap",
    badgeUrl: "https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite",
    level: 88,
    color: "#646CFF",
    description: "Ultra-fast bundling, HMR dev tooling, ESM integration",
    proof: "Builds this site in 12s"
  },
  {
    name: "Three.js",
    category: "Frontend",
    icon: "Box",
    badgeUrl: "https://img.shields.io/badge/Three.js-black?style=for-the-badge&logo=three.js",
    level: 70,
    color: "#000000",
    description: "3D web graphics, WebGL rendering, mesh shaders",
    proof: "Explores in side labs"
  },
  {
    name: "GSAP",
    category: "Motion",
    icon: "Waves",
    badgeUrl: "https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white",
    level: 86,
    color: "#88CE02",
    description: "Scroll scenes, staggers, page transitions — motion with purpose",
    proof: "Moves Discover Nepal"
  },

  // Backend & Database
  {
    name: "Firebase",
    category: "Backend & DB",
    icon: "Flame",
    badgeUrl: "https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black",
    level: 85,
    color: "#FFCA28",
    description: "Firestore DB, Authentication, Cloud Storage, Hosting",
    proof: "Auth in study apps"
  },
  {
    name: "Supabase",
    category: "Backend & DB",
    icon: "Database",
    badgeUrl: "https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase",
    level: 80,
    color: "#3ECF8E",
    description: "Open source Firebase alternative, PostgreSQL triggers, Auth",
    proof: "Data layer in CSMap"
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
    description: "Edge network deployment, serverless functions, CI/CD",
    proof: "Hosts all 5 live apps"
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
    description: "Version control, PRs, code reviews, collaboration",
    proof: "Every project versioned here"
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
    description: "UI/UX wireframing, component design, responsive mockups",
    proof: "Mocked before coded"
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
    id: "chat-adk",
    title: "ChatADK",
    description: "AI-Powered Assistant Platform",
    fullDescription: "Your AI-powered assistant to ask anything, build anything, and create anything. Features CodeAdk (Advanced Compiler), PhotoAdk (AI Image Editor), and ConverterAdk (Polyglot System).",
    category: "AI & Web",
    tags: ["React", "AI", "Vercel"],
    image: "https://image.thum.io/get/width/800/crop/600/viewportWidth/1200/https://chatadk.vercel.app/",
    demoUrl: "https://chatadk.vercel.app/",
    githubUrl: "https://github.com/Bibek-Adhikari/ChatADK",
    featured: true,
    highlights: [
      "CodeAdk - Advanced Compiler & Execution engine",
      "PhotoAdk - AI Image Editor & Generator",
      "ConverterAdk - Polyglot file & code converter",
      "Streaming real-time AI conversations"
    ]
  },
  {
    id: "discover-nepal",
    title: "Discover Nepal",
    description: "Travel & Tourism Showcase",
    fullDescription: "From the world's highest peaks to ancient temples — explore Nepal's diverse landscapes and rich culture. Features destinations like Annapurna, Everest, Pokhara, Chitwan, Kathmandu Valley, and Bhaktapur.",
    category: "React",
    tags: ["React", "Tailwind", "Vercel"],
    image: "https://image.thum.io/get/width/800/crop/600/viewportWidth/1200/https://discovernepal.vercel.app/",
    demoUrl: "https://discovernepal.vercel.app/",
    githubUrl: "https://github.com/Bibek-Adhikari/DiscoverNepal",
    featured: true,
    highlights: [
      "Himalayan trekking trail guides (Annapurna, Everest)",
      "Cultural landmark highlights across Kathmandu Valley",
      "Interactive travel itineraries and destination showcases"
    ]
  },
  {
    id: "bca-nepal",
    title: "BCA Nepal",
    description: "TU BCA Study Hub",
    fullDescription: "A dedicated study platform for Tribhuvan University BCA students. Browse semester-specific subjects, open YouTube lectures, and study notes grouped by subject & unit.",
    category: "Education",
    tags: ["React", "Education", "Vercel"],
    image: "https://image.thum.io/get/width/800/crop/600/viewportWidth/1200/https://bcanepal.vercel.app/",
    demoUrl: "https://bcanepal.vercel.app/",
    githubUrl: "https://github.com/Bibek-Adhikari/BCANepal",
    featured: true,
    highlights: [
      "Semester 1 to 8 organized subject course study materials",
      "Integrated YouTube video lectures by subject and unit",
      "TU curriculum notes, past papers & reference guides"
    ]
  },
  {
    id: "cs-map",
    title: "CS Map",
    description: "Comprehensive CS Learning Platform",
    fullDescription: "Master core BCA concepts across 5 subjects, 30 units, and 288+ learning hours. Covers Digital Logic, C Programming, CS Fundamentals, Professional Communication, and Mathematics — with progress tracking and interactive quizzes.",
    category: "React",
    tags: ["React", "Quiz", "Vercel"],
    image: "https://image.thum.io/get/width/800/crop/600/viewportWidth/1200/https://csmap.vercel.app/",
    demoUrl: "https://csmap.vercel.app/",
    githubUrl: "https://github.com/Bibek-Adhikari/CSMap",
    featured: true,
    highlights: [
      "5 Core Subjects & 30 Units structured roadmap",
      "288+ learning hours curriculum with progress tracking",
      "Interactive practice quizzes & knowledge checkpoints"
    ]
  },
  {
    id: "binayak-suppliers",
    title: "Binayak Suppliers",
    description: "Construction Materials Business Website",
    fullDescription: "A bilingual (Nepali/English) business website for Binayak Suppliers, a trusted construction materials provider in Jhapa, Nepal. Showcasing 10+ years of service, 5000+ satisfied customers, and quality products like cement, rods, pipes, paints, and electrical supplies.",
    category: "Business",
    tags: ["React", "Tailwind", "Vercel"],
    image: "https://image.thum.io/get/width/1200/crop/600/viewportWidth/1400/https://binayaksuppliers.vercel.app/ne",
    demoUrl: "https://binayaksuppliers.vercel.app/ne",
    githubUrl: "https://github.com/Bibek-Adhikari/BinayakSuppliers",
    featured: true,
    highlights: [
      "Bilingual Nepali/English language interface (/ne)",
      "Catalog for cement, rods, pipes, paints & electricals",
      "10+ years experience & 5000+ customer trust showcase"
    ]
  },
  {
    id: "dk-stationery",
    title: "DK Stationery",
    description: "Hardware & Stationery Business Website",
    fullDescription: "Business website for D&K Hardware and Stationery at Kailash Chowk, Madhyapur Thimi, Nepal — showcasing hardware supplies and stationery products with store info, location, and contact for walk-in customers.",
    category: "Business",
    tags: ["React", "Tailwind", "Vercel"],
    image: "https://image.thum.io/get/width/800/crop/600/viewportWidth/1200/https://dkstationery.vercel.app/",
    demoUrl: "https://dkstationery.vercel.app/",
    featured: true,
    highlights: [
      "Hardware & stationery product catalog for local shoppers",
      "Store info — Kailash Chowk, Madhyapur Thimi, Nepal",
      "Location & contact built for walk-in customers"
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

export const YOUTUBE_CHANNEL_DATA = {
  channelId: "UCyCPv2rhsmL0hqHfBaj6S9g",
  title: "Web Crack",
  customUrl: "@web_crack",
  description: "Official channel for Web Crack by Bibek Adhikari. Tech tutorials, web development projects, React & React Native guides, BCA Nepal study materials, and coding tips.",
  subscriberCount: "1.2K+",
  viewCount: "50K+",
  videoCount: "25+",
  avatarUrl: "https://github.com/Bibek-Adhikari.png",
  bannerUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80"
};

export const INITIAL_YOUTUBE_VIDEOS = [
  {
    id: "bca-notes-guide",
    title: "BCA Nepal Study Platform - Complete Web Overview & Subject Notes",
    description: "Explore the Tribhuvan University BCA Study platform built for BCA students in Nepal. Includes unit notes, syllabus breakdowns, and video lectures.",
    publishedAt: "2024-03-15T00:00:00Z",
    thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
    url: "https://www.youtube.com/watch?v=bca-notes-guide",
    views: "3.4K views",
    duration: "12:45",
    category: "BCA Nepal"
  },
  {
    id: "react-portfolio-tutorial",
    title: "Build a Modern Developer Portfolio with React, TypeScript & TailwindCSS",
    description: "Step-by-step tutorial on crafting an interactive developer portfolio with dark/light themes, custom animations, and responsive components.",
    publishedAt: "2024-02-20T00:00:00Z",
    thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    url: "https://www.youtube.com/watch?v=react-portfolio-tutorial",
    views: "5.1K views",
    duration: "24:10",
    category: "Web Dev"
  },
  {
    id: "chatadk-ai-demo",
    title: "ChatADK - Building an AI Assistant with Code Compiler & Image Editor",
    description: "In-depth walkthrough of ChatADK: an AI assistant featuring multi-language compilers, photo editing tools, and file converter pipelines.",
    publishedAt: "2024-01-10T00:00:00Z",
    thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
    url: "https://www.youtube.com/watch?v=chatadk-ai-demo",
    views: "2.8K views",
    duration: "18:30",
    category: "AI & Tools"
  },
  {
    id: "csmap-learning-roadmap",
    title: "CS Map - Master 5 Core CS Subjects & Interactive Quizzes",
    description: "A comprehensive tour of CS Map covering Digital Logic, C Programming, Math, and CS Fundamentals with interactive knowledge checkpoints.",
    publishedAt: "2023-11-05T00:00:00Z",
    thumbnail: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
    url: "https://www.youtube.com/watch?v=csmap-learning-roadmap",
    views: "4.2K views",
    duration: "15:00",
    category: "Education"
  }
];
