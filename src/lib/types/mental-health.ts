import type { CtaLink, FaqSection, Html, MediaImage, TeamSection } from "./common";

export interface CounsellingHero {
  anchorId?: string;
  logo: MediaImage | null;
  label: string;
  heading: string;
  paragraph: Html;
  cta: CtaLink | null;
  image: MediaImage | null;
  imageMobile?: MediaImage | null;
}

export interface CounsellingIntro {
  anchorId?: string;
  label: string;
  heading: Html;
  paragraph: Html;
  image: MediaImage | null;
}

export interface SupportCard {
  title: string;
  description: Html;
  icon: MediaImage | null;
  cta: CtaLink | null;
}

export interface SupportSection {
  anchorId?: string;
  label: string;
  heading: string;
  paragraph: Html;
  cards: SupportCard[];
}

export interface ProcessStep {
  title: string;
  description: Html;
  image: MediaImage | null;
}

export interface ProcessSection {
  anchorId?: string;
  label: string;
  heading: string;
  paragraph: Html;
  steps: ProcessStep[];
}

export interface BenefitsCard {
  title: string;
  description: Html;
  cta: CtaLink | null;
}

export interface BenefitsSection {
  anchorId?: string;
  label: string;
  heading: string;
  paragraph: Html;
  backgrounds: string[];
  cards: BenefitsCard[];
  footnote: Html;
}

export interface BlogPostCard {
  id: string;
  slug: string;
  title: string;
  image: { src: string; alt: string } | null;
  categories: { id: string; name: string; slug: string }[];
}

export interface BlogSection {
  anchorId?: string;
  label: string;
  heading: string;
  paragraph: Html;
  cta: CtaLink | null;
  categories: number[];
  limit: number;
  posts: BlogPostCard[];
}

export interface CtaBanner {
  anchorId?: string;
  heading: string;
  paragraph: Html;
  cta: CtaLink | null;
  image: MediaImage | null;
  imageMobile?: MediaImage | null;
}

export interface MentalHealthContent {
  hero: CounsellingHero | null;
  intro: CounsellingIntro | null;
  support: SupportSection | null;
  process: ProcessSection | null;
  team: TeamSection | null;
  benefits: BenefitsSection | null;
  faq: FaqSection | null;
  blog: BlogSection | null;
  cta: CtaBanner | null;
}

export type PhysicalHealthContent = MentalHealthContent;
