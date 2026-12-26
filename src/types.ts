export type ActiveSection =
  | 'home'
  | 'about'
  | 'skills'
  | 'experience'
  | 'projects'
  | 'certifications'
  | 'contact'
  | 'shopkart-study'
  | 'ecommerce-study'
  | '404';

export type ProjectCategory = 'all' | 'fullstack' | 'backend' | 'frontend';

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  badge: string;
  stackSummary: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tags: string[];
  featured?: boolean;
  githubUrl?: string;
  liveUrl?: string;
  caseStudySection?: 'shopkart-study' | 'ecommerce-study';
  imageUrl: string;
  imageAlt: string;
  displayHost: string;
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
  issuer: string;
  issued: string;
  description: string;
  tags: string[];
  status?: string;
  credentialUrl?: string;
  icon: string;
  span: 'col-8' | 'col-4' | 'col-6';
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: 'work' | 'education';
  grade?: string;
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
