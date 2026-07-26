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

export interface YouTubeVideo {
  id: string; // Video ID
  title: string;
  description: string;
  publishedAt: string;
  thumbnail: string;
  url: string;
  views?: string;
  duration?: string;
  category?: string;
}

export interface YouTubeChannelStats {
  channelId: string;
  title: string;
  customUrl: string;
  description: string;
  subscriberCount: string;
  viewCount: string;
  videoCount: string;
  avatarUrl: string;
  bannerUrl?: string;
}
