import type { Picture } from "./content";

export interface Testimonial {
  name: string;
  role: string;
  practice: string;
  rating: number;
  quote: string;
  image: Picture;
}

export interface TestimonialFormContent {
  labels: { name: string; rating: string; comment: string };
  ratingOption: string;
  ratingOptions: string;
  commentHint: string;
  consent: string;
  submit: string;
  sending: string;
  invalid: string;
  opened: string;
  notConfigured: string;
}
