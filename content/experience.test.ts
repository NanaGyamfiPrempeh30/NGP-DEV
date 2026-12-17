import { describe, expect, it } from "vitest";
import { formatRange } from "../lib/dates";
import { jobs } from "./experience";

// The CV is the only source for job dates (PRD §10.1). These pin dates the owner has corrected.
describe("job dates", () => {
  const tes = jobs.find((job) => job.company === "Technology Excellence Services");

  it("TES ran May 2022 to Oct 2025 (owner, 17 Dec 2026)", () => {
    expect(tes?.start).toBe("2022-05");
    expect(tes?.end).toBe("2025-10");
    expect(formatRange(tes!.start, tes!.end)).toBe("May 2022 to Oct 2025");
  });

  it("every job has an end on or after its start", () => {
    for (const job of jobs) if (job.end) expect(job.end >= job.start).toBe(true);
  });
});
