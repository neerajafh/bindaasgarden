export interface SeoFields {
  meta_title?: string | null;
  meta_description?: string | null;
  og_image?: string | null;
}

export interface Service {
  id: number;
  title: string;
  slug: string;
  short_description: string;
  description?: string;
  icon: string;
  image: string;
  features?: string[];
  price_from?: number | null;
  is_featured: boolean;
  sort_order: number;
  seo?: SeoFields;
}

export interface ProjectCategory {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image?: string;
}

export interface ProjectImage {
  id: number;
  image: string;
  caption?: string;
  sort_order: number;
}

export interface Project {
  id: number;
  title: string;
  slug: string;
  short_description: string;
  description?: string;
  location: string;
  client_name: string;
  completed_at?: string;
  cover_image: string;
  before_image?: string | null;
  after_image?: string | null;
  is_featured: boolean;
  category?: ProjectCategory;
  images?: ProjectImage[];
  seo?: SeoFields;
}

export interface ProductCategory {
  id: number;
  name: string;
  slug: string;
  description?: string;
}

export interface Product {
  id: number;
  title: string;
  slug: string;
  short_description: string;
  description?: string;
  price: number;
  compare_at_price?: number | null;
  image: string;
  gallery?: string[];
  specifications?: Record<string, string>;
  is_featured: boolean;
  category?: ProductCategory;
  seo?: SeoFields;
}

export interface Plant {
  id: number;
  name: string;
  slug: string;
  scientific_name?: string;
  short_description: string;
  description?: string;
  care_level?: string;
  light?: string;
  water?: string;
  price?: number | null;
  image: string;
  is_featured: boolean;
  is_rentable?: boolean;
  seo?: SeoFields;
}

export interface BlogCategory {
  id: number;
  name: string;
  slug: string;
}

export interface Author {
  id: number;
  name: string;
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content?: string;
  cover_image: string;
  reading_time?: number;
  published_at?: string;
  category?: BlogCategory;
  author?: Author;
  seo?: SeoFields;
}

export interface Testimonial {
  id: number;
  name: string;
  role?: string;
  company?: string;
  content: string;
  rating: number;
  avatar?: string;
  video_url?: string | null;
  is_featured: boolean;
}

export interface TeamMember {
  id: number;
  name: string;
  slug: string;
  role: string;
  bio?: string;
  image: string;
}

export interface Client {
  id: number;
  name: string;
  logo: string;
  website?: string;
}

export interface SiteSettings {
  site_name: string;
  tagline: string;
  contact_email: string;
  contact_phone: string;
  contact_address: string;
  whatsapp_number: string;
  seo_default_title: string;
  seo_default_description: string;
  homepage_hero_title: string;
  homepage_hero_subtitle: string;
  homepage_cta_label: string;
  social_instagram: string;
  social_facebook: string;
  social_youtube: string;
}

export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
}

export interface StatItem {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface WhyChooseItem {
  title: string;
  description: string;
  icon: string;
}
