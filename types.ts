import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Feature {
  title: string;
  description: string;
  icon?: LucideIcon;
}

export interface ServiceDetail {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  points: string[];
  imageUrl: string;
}

export interface ContactInfo {
  address: string;
  email: string;
  phone: string;
}

export interface CompanyInfo {
  name: string;
  abbr: string;
  slogan: string;
  values: {
    letter: string;
    word: string;
    meaning: string;
  }[];
  description: string;
}