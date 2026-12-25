export type ProjectStatus = "Ongoing" | "Upcoming" | "Completed";

export interface ProjectStat {
  label: string;
  value: string;
}

export interface ProjectConfiguration {
  name: string;
  area: string;
  note: string;
}

export interface ProjectProgress {
  label: string;
  value: number;
}

export interface NearbyLocation {
  name: string;
  distance: string;
}

export interface Project {
  slug: string;
  name: string;
  category: string;
  location: string;
  status: ProjectStatus;
  short: string;
  description: string;
  image: string;
  stats: ProjectStat[];
  configurations: ProjectConfiguration[];
  highlights: string[];
  progress: ProjectProgress[];
  nearby: NearbyLocation[];
}

export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  features: string[];
  deliverables: string[];
  process: { step: string; title: string; description: string }[];
}

export interface Post {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  body: string[];
}

export interface Testimonial {
  quote: string;
  name: string;
  detail: string;
  rating?: number;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
  ctaText: string;
}

export interface JobRole {
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
}

export interface LeadershipMember {
  name: string;
  title: string;
  company: string;
  image: string;
  bio: string;
  quote?: string;
  highlights?: string[];
}

export interface CompanyInfo {
  name: string;
  tagline: string;
  phone: string;
  phoneHref: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  url: string;
  managingDirector?: LeadershipMember;
}

