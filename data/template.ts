import source from "./template.json";
import type { Collection, Detail } from "@/types/content";

const commonSource = source.common;
const header = commonSource.Header.variants.LawHeader1;
const footer = commonSource.Footer.variants.LawFooter1;
const sections = source.categories.Law.sections;
const banner = sections.Banner.variants.LawBanner1;
const aboutSection = sections.AboutUs.variants.LawHomeAboutUs1;
const practiceSection = sections.PracticeAreas.variants.LawHomePracticeAreas1;
const attorneysSection = sections.Attorneys.variants.LawHomeAttorneys1;
const processSection = sections.LegalProcess.variants.LawHomeLegalProcess1;
const casesSection = sections.CaseStudies.variants.LawHomeCaseStudies1;
const insightsSection = sections.LegalInsights.variants.LawHomeLegalInsights1;
const faqSection = sections.FAQ.variants.LawHomeFAQ1;
const consultationSection = sections.ConsultationCTA.variants.LawHomeConsultationCTA1;

const pageBanner = <K extends keyof typeof sections.PageBanner.variants>(
  variant: K,
): (typeof sections.PageBanner.variants)[K] => sections.PageBanner.variants[variant];

export const common = {
  name: header.logoText,
  tagline: header.tagline,
  description: commonSource.Metadata.description,
  links: header.navigation.map(({ label, url }) => ({ label, href: url })),
  resources: header.resources.map(({ label, url }) => ({ label, href: url })),
  legal: footer.legalLinks.map(({ label, url }) => ({ label, href: url })),
  consultation: header.consultation,
  why: header.why,
  draft: commonSource.draft,
  copyright: footer.copyright,
  social: footer.social,
  notFound: commonSource.NotFound,
  logo: header.logo,
  poweredBy: footer.poweredBy,
};

export const home = {
  ...banner,
  about: aboutSection,
  process: processSection,
  faq: faqSection,
  consultation: consultationSection,
  practice: practiceSection,
  attorneysSection,
  casesSection,
  insightsSection,
};

export const about = {
  ...pageBanner("LawAboutPageBanner1"),
  ...sections.AboutContent.variants.LawAboutContent1,
};

export const practiceAreas: Collection = {
  ...pageBanner("LawPracticeAreasPageBanner1"),
  ...sections.PracticeAreasListing.variants.LawPracticeAreasListing1,
};

export const practiceAreaDetails: Detail[] = sections.PracticeAreaDetails.variants.LawPracticeAreaDetails1.items;

export const attorneys: Collection = {
  ...pageBanner("LawAttorneysPageBanner1"),
  ...sections.AttorneysListing.variants.LawAttorneysListing1,
};

export const attorneyDetails: Detail[] = sections.AttorneyDetails.variants.LawAttorneyDetails1.items;

export const whyChooseUs = {
  ...pageBanner("LawWhyChooseUsPageBanner1"),
  ...sections.WhyChooseUsContent.variants.LawWhyChooseUsContent1,
};

export const caseStudies: Collection = {
  ...pageBanner("LawCaseStudiesPageBanner1"),
  ...sections.CaseStudiesListing.variants.LawCaseStudiesListing1,
};

export const caseStudyDetails: Detail[] = sections.CaseStudyDetails.variants.LawCaseStudyDetails1.items;

export const blog: Collection = {
  ...pageBanner("LawBlogPageBanner1"),
  ...sections.BlogListing.variants.LawBlogListing1,
};

export const blogDetails: Detail[] = sections.BlogDetails.variants.LawBlogDetails1.items;

export const faq = {
  ...pageBanner("LawFaqPageBanner1"),
  ...sections.FaqContent.variants.LawFaqContent1,
};

export const consultation = {
  ...pageBanner("LawConsultationPageBanner1"),
  ...sections.ConsultationContent.variants.LawConsultationContent1,
};

export const contact = {
  ...pageBanner("LawContactPageBanner1"),
  ...sections.ContactContent.variants.LawContactContent1,
};

export const privacyPolicy = {
  ...pageBanner("LawPrivacyPolicyPageBanner1"),
  ...sections.PrivacyPolicyContent.variants.LawPrivacyPolicyContent1,
};

export const termsConditions = {
  ...pageBanner("LawTermsConditionsPageBanner1"),
  ...sections.TermsConditionsContent.variants.LawTermsConditionsContent1,
};

export const testimonials = {
  ...pageBanner("LawTestimonialsPageBanner1"),
  ...sections.TestimonialsContent.variants.LawTestimonialsContent1,
};

export const ui = {
  header: header.ui,
  footer: footer.ui,
  hero: banner.ui,
  cards: sections.CardsSettings.variants.LawCardsSettings1,
  directory: sections.DirectorySettings.variants.LawDirectorySettings1,
  detail: sections.DetailSettings.variants.LawDetailSettings1,
  form: sections.FormSettings.variants.LawFormSettings1,
  notFound: commonSource.NotFound,
};
