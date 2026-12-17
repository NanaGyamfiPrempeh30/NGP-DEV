import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { pdfText } from "../lib/pdf-text";

// The IONOS client is not named anywhere: no written permission (owner, 17 Dec 2026).
// Its name, long name and test domain must not come back in any tracked file or the public CV PDF.
const NAME = /\becdc\b|european centre|ecdc\.es/i;
const SELF = "content/client-names.test.ts";

const tracked = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" })
  .split("\0")
  .filter((file) => file && file !== SELF && fs.existsSync(file));

describe("anonymous clients", () => {
  it("never names the IONOS client in a tracked text file", () => {
    const hits = tracked
      .filter((file) => !/\.(pdf|png|jpe?g|webp|avif|ico|woff2?)$/i.test(file))
      .filter((file) => NAME.test(fs.readFileSync(file, "utf8")));
    expect(hits).toEqual([]);
  });

  it("never names the IONOS client in the public CV PDF", () => {
    expect(pdfText(fs.readFileSync("public/cv/YNGP_CV_public.pdf"))).not.toMatch(NAME);
  });

  it("catches the name if it comes back", () => {
    for (const s of ["ECDC", "European Centre for Disease Prevention", "hello.ecdc.es"]) expect(s).toMatch(NAME);
  });
});
