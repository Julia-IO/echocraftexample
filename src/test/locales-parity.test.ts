import { readFileSync } from "fs";
import { describe, it, expect } from "vitest";
import { parseTranslationHTML, flattenObject } from "@/lib/parseTranslationHTML";

const keys = (ns: string, loc: string) =>
  flattenObject(parseTranslationHTML(readFileSync(`public/locales/${loc}/${ns}.html`, "utf8"))).map(e => e.key).sort();

for (const loc of ["es-ES", "ja-JP"]) {
  describe(`${loc} locale files`, () => {
    for (const ns of ["common", "blog", "docs", "tutorials"]) {
      it(`${ns}.html has exactly the same keys as en`, () => {
        expect(keys(ns, loc)).toEqual(keys(ns, "en"));
      });
    }
  });
}
