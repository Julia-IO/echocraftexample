// Exports the 4 modular English source files to public/locales/en/
// Run: bun scripts/export-locales.ts
import { mkdirSync, writeFileSync } from "fs";
import { generateStringsHTML } from "../src/lib/strings";
import { generateBlogHTML } from "../src/lib/blogStrings";
import { generateDocsHTML } from "../src/lib/docsStrings";
import { generateTutorialsHTML } from "../src/lib/tutorialsStrings";

const out = "public/locales/en";
mkdirSync(out, { recursive: true });
const files: Record<string, string> = {
  "common.html": generateStringsHTML(),
  "blog.html": generateBlogHTML(),
  "docs.html": generateDocsHTML(),
  "tutorials.html": generateTutorialsHTML(),
};
for (const [name, html] of Object.entries(files)) {
  writeFileSync(`${out}/${name}`, html.replace(/<p>Generated: [^<]*<\/p>\s*/g, ""));
  console.log(`wrote ${out}/${name}`);
}
