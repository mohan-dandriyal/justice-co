export interface Picture {
  src: string;
  alt: string;
}

export interface LinkItem {
  label: string;
  href: string;
}

export interface Intro {
  title: string;
  description: string;
}

export interface SectionIntro extends Intro {
  eyebrow?: string;
}

export interface PageContent extends Intro {
  image: Picture;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface Entry extends PageContent {
  slug: string;
  category: string;
  icon?: string;
  practice?: string;
  role?: string;
  date?: string;
  author?: string;
  readingTime?: string;
}

export interface Collection extends PageContent {
  eyebrow: string;
  action: string;
  items: Entry[];
}

export interface Question {
  category: string;
  question: string;
  answer: string;
}

export interface TextSection {
  heading: string;
  text: string;
}

export interface Detail {
  slug: string;
  sections: TextSection[];
  notice?: string;
  services?: string[];
  assistance?: string[];
  faqs?: Question[];
}

export interface HeroSlide extends PageContent {
  eyebrow: string;
}

export interface Step {
  title: string;
  description: string;
}
