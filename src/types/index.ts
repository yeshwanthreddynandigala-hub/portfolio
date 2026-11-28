export interface Project {
  id: string;
  title: string;
  badge: string;
  category: 'AI Security & Backend' | 'Full-Stack & Analytics';
  description: string;
  technologies: string[];
  features: string[];
  stats?: { label: string; value: string }[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
}

export interface SkillCategory {
  title: string;
  iconName: string;
  description: string;
  skills: {
    name: string;
    level?: string;
    highlight?: boolean;
  }[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  type: string;
  location: string;
  bullets: string[];
  skillsUsed: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  score: string;
  details?: string;
}

export interface AchievementItem {
  title: string;
  description: string;
  platform?: string;
  link?: string;
}
