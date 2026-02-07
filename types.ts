
export interface Program {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  category: string;
  author: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
  category: string;
}

export interface ImpactStat {
  label: string;
  value: string;
  suffix: string;
}

export interface SiteSettings {
  name: string;
  tagline: string;
  primaryColor: string;
  secondaryColor: string;
  logoUrl: string;
  email: string;
  phone: string;
  address: string;
  socials: {
    facebook: string;
    instagram: string;
    youtube: string;
    whatsapp: string;
  };
  registrationDetails: {
    regNumber: string;
    section80G: string;
    section12A: string;
  };
}

export interface CMSData {
  settings: SiteSettings;
  hero: {
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    bgImage: string;
  };
  stats: ImpactStat[];
  programs: Program[];
  blog: BlogPost[];
  gallery: GalleryImage[];
}

export type Theme = 'light' | 'dark';
