export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  category: 'React' | 'React Native' | 'UI/UX' | 'Full Stack' | 'Tools' | 'AI & Web' | string;
  tags: string[];
  image: string;
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
  highlights: string[];
}

export interface TechSkill {
  name: string;
  category: 'Frontend' | 'Backend & DB' | 'Deployment' | 'Tools';
  icon: string;
  badgeUrl: string;
  level: number; // Percentage 0-100
  color: string;
  description: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  badgeUrl: string;
  iconName: string;
  color: string;
  username: string;
}

export interface DevQuote {
  quote: string;
  author: string;
}

export interface SemesterMilestone {
  period: string;
  title: string;
  status: 'Completed' | 'In Progress' | 'Upcoming';
  description: string;
  skillsLearned: string[];
}
