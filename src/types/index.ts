export interface ProfileData {
  name: string;
  username: string;
  positioning: string;
  degree: string;
  institution: string;
  period: string;
  cgpa: string;
  summary: string;
  location?: string;
  status: string;
}

export interface ProjectData {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  date: string;
  description: string;
  overview?: string;
  capabilities: string[];
  stack: string[];
  metrics: { label: string; value: string }[];
  live?: string;
  source?: string;
  context?: string;
  team?: string;
  security?: string[];
  architecture?: string[];
  testing?: string;
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  cgpa: string;
  details?: string[];
}

export interface AchievementItem {
  title: string;
  organization?: string;
  description: string;
  year?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year?: string;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
}
