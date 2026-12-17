import type { Testimonial } from "./schema";

// Shown at the bottom of /experience, only when consent and verified are both true.
// Quotes go in exactly as the giver wrote them. Do not edit, trim or "humanize" them.
// CLAUDE.md rule 11: no third-party name enters git until the owner ticks it.
// TODO(owner): drafts wait in private/testimonials.draft.ts until ticked.
export const testimonials: Testimonial[] = [];
