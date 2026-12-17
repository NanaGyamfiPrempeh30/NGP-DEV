import { z } from "zod";

export const Evidence = z.object({
  label: z.string(),
  url: z.string().url(),
});

export const Claim = z
  .object({
    text: z.string(),
    evidence: Evidence.optional(),
    internal: z.boolean().default(false),
  })
  .refine((c) => !/\d/.test(c.text) || c.evidence || c.internal, {
    message: "A claim with a number needs evidence or internal:true",
  });

export const Project = z.object({
  slug: z.string(),
  title: z.string(),
  kind: z.enum(["work", "client", "open-source"]),
  featured: z.boolean().default(false),
  // true = never rendered anywhere, whatever `verified` says. Only the owner lifts it.
  hidden: z.boolean().default(false),
  canNameClient: z.boolean().default(false),
  clientLabel: z.string().optional(),
  role: z.string(),
  start: z.string(),
  end: z.string().optional(),
  // Where `start` comes from. "article" = Medium publish month, shown as "Published <Mon YYYY>".
  startSource: z.enum(["owner", "first-commit", "article"]),
  stack: z.array(z.string()).max(8),
  outcome: z.string().max(120),
  claims: z.array(Claim),
  links: z.array(Evidence),
  verified: z.boolean(),
});

// Someone else's project that I deployed and ran. Shown apart from Projects, with credit.
export const Lab = z.object({
  slug: z.string(),
  title: z.string(),
  credit: z.object({
    author: z.string(),
    url: z.string().url().optional(),
  }),
  summary: z.string(), // only what my own commits show
  start: z.string(),
  startSource: z.enum(["owner", "first-commit", "article"]),
  stack: z.array(z.string()).max(8),
  links: z.array(Evidence),
  verified: z.boolean(),
});

// A small project shown as a card only, with no case study.
export const OtherWork = z.object({
  slug: z.string(),
  title: z.string(),
  summary: z.string().max(160),
  start: z.string(),
  startSource: z.enum(["owner", "first-commit", "article"]),
  stack: z.array(z.string()).max(8),
  links: z.array(Evidence),
  verified: z.boolean(),
});

export const Job = z.object({
  company: z.string(),
  country: z.string(),
  mode: z.enum(["remote", "hybrid", "onsite"]),
  // Omit when the owner has not confirmed it. No label is shown.
  type: z.enum(["full-time", "part-time", "contract"]).optional(),
  title: z.string(),
  start: z.string(),
  end: z.string().optional(),
  claims: z.array(Claim).min(2).max(5),
  stack: z.array(z.string()),
  verified: z.boolean(),
});

export const Cert = z.object({
  name: z.string(),
  type: z.enum(["certification", "course"]),
  issued: z.string(),
  expires: z.string().optional(),
  validationNo: z.string().optional(),
  verifyUrl: z.string().url().optional(),
});

// Quotes are the giver's own words: stored and shown exactly as written, never edited.
// Shown only when both consent and verified are true, in every environment.
export const Testimonial = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  company: z.string().min(1),
  relationship: z.string().min(1), // e.g. "Former colleague and mentor"
  quote: z.string().min(1),
  profileUrl: z.string().url().optional(),
  consent: z.boolean(), // the giver agreed to be published, with their name
  verified: z.boolean(), // the owner checked the quote and details match what the giver sent
});

export type Evidence = z.infer<typeof Evidence>;
export type Claim = z.infer<typeof Claim>;
export type Project = z.infer<typeof Project>;
export type Job = z.infer<typeof Job>;
export type Lab = z.infer<typeof Lab>;
export type OtherWork = z.infer<typeof OtherWork>;
export type Cert = z.infer<typeof Cert>;
export type Testimonial = z.infer<typeof Testimonial>;
