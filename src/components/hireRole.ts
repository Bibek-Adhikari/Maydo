export type HireRole = 'all' | 'frontend' | 'mobile' | 'intern';

export const HIRE_ROLES: Array<{ id: HireRole; label: string; hint: string }> = [
  { id: 'all', label: 'All', hint: '5 live apps' },
  { id: 'frontend', label: 'Frontend', hint: 'React + TS' },
  { id: 'mobile', label: 'Mobile', hint: 'Responsive' },
  { id: 'intern', label: 'Intern', hint: 'Learn fast' },
];

// One metric per project — max 7 words, no sentences.
export const PROJECT_METRICS: Record<string, string> = {
  'chat-adk': '3 AI tools · realtime',
  'discover-nepal': '6+ destinations · guides',
  'bca-nepal': '8 semesters · notes + video',
  'cs-map': '5 subjects · 288+ hrs · quiz',
  'binayak-suppliers': 'Bilingual · 5000+ customers',
  'dk-stationery': 'Hardware + stationery · Thimi',
};

// Role -> project ids (curated, not keyword guessing)
export const ROLE_PROJECTS: Record<HireRole, string[] | null> = {
  all: null,
  frontend: ['chat-adk', 'discover-nepal', 'binayak-suppliers', 'dk-stationery'],
  mobile: ['bca-nepal', 'cs-map', 'discover-nepal'],
  intern: ['bca-nepal', 'cs-map', 'chat-adk'],
};

// Role -> skill names to spotlight (TechStack filters to these)
export const ROLE_SKILLS: Record<HireRole, string[] | null> = {
  all: null,
  frontend: ['React', 'TypeScript', 'JavaScript (ES6+)', 'TailwindCSS', 'HTML5 & CSS3', 'Vite', 'GSAP', 'Vercel', 'Netlify', 'Figma'],
  mobile: ['React Native', 'TypeScript', 'JavaScript (ES6+)', 'TailwindCSS', 'Firebase', 'Supabase', 'Figma', 'Git & GitHub'],
  intern: ['HTML5 & CSS3', 'JavaScript (ES6+)', 'React', 'Vite', 'TailwindCSS', 'GSAP', 'Git & GitHub', 'Figma'],
};
