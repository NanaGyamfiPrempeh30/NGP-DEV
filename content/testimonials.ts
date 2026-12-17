import type { Testimonial } from "./schema";

// Shown at the bottom of /experience, only when consent and verified are both true.
// Quotes go in exactly as the giver wrote them. Do not edit, trim or "humanize" them.
// Both entries ticked by the owner on PR #41 (comment 7790326951), 17 Dec 2026.
// Titles and relationship corrected by the owner, 17 Dec 2026. Quotes unchanged.
// LinkedIn profile links ticked by the owner on PR #44 (comment 7791618850), 17 Dec 2026.
export const testimonials: Testimonial[] = [
  {
    name: "Dr. Fredrick Ayivor",
    role: "Agentic AI Lead",
    company: "Technology Excellence Services",
    relationship: "Former colleague and mentor",
    profileUrl: "https://www.linkedin.com/in/dr-fredrick-ayivor-ph-d-4347a491/",
    quote:
      "Nana was an exceptional, detail-oriented member of our team at TES. Humble, smart and resourceful, he was quick to learn new technologies and use them to improve our workflows. What I admire most is his persistence: he doesn't rest until the task is done or the problem is solved.",
    consent: true,
    verified: true,
  },
  {
    name: "Prince Kofi Amofah",
    role: "Software Engineer",
    company: "Bosonit",
    relationship: "Colleague",
    profileUrl: "https://www.linkedin.com/in/prince-angellos/",
    quote:
      "Working with Mr. Prempeh at Bosonit was a great experience. He understood the architecture well, yet stayed humble and listened carefully whenever we planned tasks or solved problems. I was stuck for weeks on part of a project involving an SSL certificate and trust anchor. He helped me fix the issue and taught me how it works.",
    consent: true,
    verified: true,
  },
];
