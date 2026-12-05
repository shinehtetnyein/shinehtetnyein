export type ProjectStatus = 'Completed' | 'In Development';
export type ProjectCategory = 'Featured' | 'Frontend' | 'Full-Stack' | 'Mobile' | 'UI/UX';
export type ProjectPreviewType = 'gym-nfc' | 'brayton-church' | 'mobile-hike' | 'ux-wireframe';

export interface PersonalInfo {
  fullName: string;
  shortName: string;
  role: string;
  headline: string;
  supportingText: string;
  email: string;
  phone: string;
  location: string;
  profileImage: string;
  availabilityNote: string;
  emailJs: {
    serviceId: string;
    templateId: string;
    publicKey: string;
  };
}

export interface AboutHighlight {
  label: string;
  title: string;
  detail: string;
}

export interface AboutInfo {
  heading: string;
  paragraphs: string[];
  highlights: AboutHighlight[];
}

export type SkillCategoryId = 'frontend' | 'backend' | 'database' | 'tools';

export type TechnologyLogoId =
  | 'html5'
  | 'css3'
  | 'javascript'
  | 'typescript'
  | 'react'
  | 'mui'
  | 'responsive'
  | 'php'
  | 'laravel'
  | 'nodejs'
  | 'rest-api'
  | 'mysql'
  | 'git'
  | 'github'
  | 'vscode'
  | 'figma';

export interface SkillItem {
  id: string;
  name: string;
  logoId: TechnologyLogoId;
  brandColor: string;
  category: SkillCategoryId;
  context: string;
  url?: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  summary: string;
  items: SkillItem[];
}

export interface SoftSkill {
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  indexLabel: string;
  title: string;
  role: string;
  status: ProjectStatus;
  featured: boolean;
  category: Exclude<ProjectCategory, 'Featured'>;
  description: string;
  technologies: string[];
  highlights?: string[];
  image?: string;
  previewType?: ProjectPreviewType;
  detailsUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  focus: string;
  summary: string;
  bullets: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  description: string;
}

export interface CertificationItem {
  id: number;
  title: string;
  issuer: string;
  date: string;
  image: string;
  description: string;
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'email' | 'phone';
  label: string;
  displayValue: string;
  href: string;
  isPlaceholder?: boolean;
}
