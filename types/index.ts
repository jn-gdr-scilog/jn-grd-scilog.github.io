export interface SiteConfig {
  siteName: string;
  tagline: string;
  dates: string;
  heroTitle?: string;
  heroSubtitle?: string;
  heroImage?: string;
  email?: string;
  phone?: string;
  twitter?: string;
  github?: string;
  content?: string;
}

export interface Page {
  title?: string;
  description?: string;
  content: string;
  // Registration
  registrationOpen?: boolean;
  registrationUrl?: string;
  // Contact
  contactEmail?: string;
}
