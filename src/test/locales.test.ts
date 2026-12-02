import { readFileSync } from "fs";
import { describe, it, expect } from "vitest";
import { parseTranslationHTML } from "@/lib/parseTranslationHTML";
import { strings } from "@/lib/strings";

describe("modular locale files", () => {
  it("common.html round-trips into the strings structure", () => {
    const parsed = parseTranslationHTML(readFileSync("public/locales/en/common.html", "utf8"));
    expect(parsed.hero?.headline ?? parsed.hero).toEqual((strings as any).hero?.headline ?? (strings as any).hero);
  });
  for (const f of ["blog", "docs", "tutorials"]) {
    it(`${f}.html yields keys`, () => {
      const parsed = parseTranslationHTML(readFileSync(`public/locales/en/${f}.html`, "utf8"));
      expect(Object.keys(parsed).length).toBeGreaterThan(0);
    });
  }
});
