import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Testimonials } from "../components/Testimonials";
import { getTestimonials } from "../lib/content";
import { Testimonial } from "./schema";
import { testimonials } from "./testimonials";

// Made-up fixture. Real names stay out of git until the owner ticks them (CLAUDE.md rule 11).
const base: Testimonial = {
  name: "Sample Person",
  role: "Sample role",
  company: "Sample company",
  relationship: "Colleague",
  quote: "Sample quote, kept exactly as written: “curly quotes”, punctuation and all.",
  consent: true,
  verified: true,
};

describe("Testimonial schema", () => {
  it("accepts a full entry, with or without a profile URL", () => {
    expect(Testimonial.safeParse(base).success).toBe(true);
    expect(Testimonial.safeParse({ ...base, profileUrl: "https://example.com/p" }).success).toBe(true);
  });

  it("rejects missing flags, empty fields and a bad URL", () => {
    const { consent: _c, ...noConsent } = base;
    expect(Testimonial.safeParse(noConsent).success).toBe(false);
    expect(Testimonial.safeParse({ ...base, quote: "" }).success).toBe(false);
    expect(Testimonial.safeParse({ ...base, profileUrl: "not a url" }).success).toBe(false);
  });

  it("every committed entry is valid", () => {
    for (const item of testimonials) expect(Testimonial.safeParse(item).success).toBe(true);
  });
});

describe("getTestimonials", () => {
  it("shows both ticked entries (PR #41 checklist)", () => {
    expect(getTestimonials().map((i) => i.company)).toEqual(["Technology Excellence Services", "Bosonit"]);
    expect(getTestimonials().map((i) => [i.role, i.relationship])).toEqual([
      ["Agentic AI Lead", "Former colleague and mentor"],
      ["Software Engineer", "Colleague"],
    ]);
    expect(getTestimonials().every((i) => i.profileUrl?.startsWith("https://www.linkedin.com/in/"))).toBe(true);
  });


  it("keeps only entries with consent and verified both true", () => {
    const items = [
      base,
      { ...base, name: "No consent", consent: false },
      { ...base, name: "Not verified", verified: false },
      { ...base, name: "Neither", consent: false, verified: false },
    ];
    expect(getTestimonials(items).map((i) => i.name)).toEqual(["Sample Person"]);
  });
});

describe("<Testimonials>", () => {
  it("renders nothing, not even the heading, when empty", () => {
    expect(renderToStaticMarkup(<Testimonials items={[]} />)).toBe("");
  });

  it("renders the quote unchanged, with name, role, company and relationship", () => {
    const html = renderToStaticMarkup(<Testimonials items={[base]} />);
    expect(html).toContain("<blockquote><p>Sample quote, kept exactly as written: “curly quotes”, punctuation and all.</p></blockquote>");
    expect(html).toContain("Sample Person");
    expect(html).toContain("Sample role, Sample company");
    expect(html).toContain("Colleague");
    expect(html).not.toContain("<a ");
  });

  it("links the name only when a profile URL is given", () => {
    const html = renderToStaticMarkup(<Testimonials items={[{ ...base, profileUrl: "https://example.com/p" }]} />);
    expect(html).toContain('<a href="https://example.com/p">Sample Person</a>');
  });
});
