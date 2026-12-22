export type Review = {
  quote: string;
  name: string;
  role: string;
  stars: 5;
};

/**
 * Seed reviews written around Dev's services.
 * Dev: replace these with real client words as they come in.
 * Keep quotes to one or two short lines.
 */
export const REVIEWS: Review[] = [
  {
    quote: "Our booking page turned profile views into real appointments in the first week.",
    name: "Amara O.",
    role: "Clinic Owner, Lagos",
    stars: 5,
  },
  {
    quote: "The homepage concept sold the listing before the showing even started.",
    name: "Sarah M.",
    role: "Realtor, Denver",
    stars: 5,
  },
  {
    quote: "Every carousel looks premium. Saves and shares doubled within a month.",
    name: "Daniel K.",
    role: "Brand Founder",
    stars: 5,
  },
  {
    quote: "Hooks in three seconds, edits that hold to the end. Retention jumped fast.",
    name: "Grace T.",
    role: "Content Creator",
    stars: 5,
  },
  {
    quote: "The cover and layout made the book look like a bestseller on day one.",
    name: "Pastor James",
    role: "Book Author",
    stars: 5,
  },
];
