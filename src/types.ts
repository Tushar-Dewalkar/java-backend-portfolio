export type ActiveSection = 'home' | 'about' | 'skills' | 'experience' | 'projects' | 'certifications' | 'contact' | 'shopkart-study' | 'ecommerce-study' | '404';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  featured?: boolean;
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  imageAlt?: string;
}

export interface DomainContext {
  title: string;
  description: string;
  icon: string;
}

export interface ApiEndpoint {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  description: string;
  sampleResponse?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  status?: string;
  icon: string;
  iconColor?: string;
  span: 'col-8' | 'col-4' | 'col-6';
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: 'work' | 'education';
  cgpa?: string;
  points?: string[];
  description?: string;
  tags?: string[];
}

export interface SkillCategory {
  title: string;
  description?: string;
  icon: string;
  skills: string[];
  span: 'col-8' | 'col-4' | 'col-6';
}
