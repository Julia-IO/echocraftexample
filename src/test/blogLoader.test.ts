import { describe, it, expect } from "vitest";
import { buildBlogIndex, getBlogPosts, getBlogPost } from "@/lib/blogLoader";

const art = (title: string, date: string) =>
  `<article><post-title>${title}</post-title><post-meta><date datetime="${date}">d</date></post-meta><content><heading level="2" data-icon="mic">H</heading><body-text>B</body-text></content></article>`;

const idx = buildBlogIndex({
  "/public/locales/en/blogs/old.html": art("Old", "2024-01-01"),
  "/public/locales/en/blogs/new.html": art("New", "2025-06-01"),
  "/public/locales/es-ES/blogs/new.html": art("Nuevo", "2025-06-01"),
  "/public/locales/es-ES/blogs/orphan.html": art("Huérfano", "2026-01-01"),
});

describe("folder blog", () => {
  it("lists English posts newest first", () => {
    expect(getBlogPosts("en", idx).map((p) => p.slug)).toEqual(["new", "old"]);
  });
  it("uses the locale file when present, English otherwise, and ignores slugs without English", () => {
    expect(getBlogPosts("es-ES", idx).map((p) => p.title)).toEqual(["Nuevo", "Old"]);
    expect(getBlogPost("orphan", "es-ES", idx)).toBeNull();
  });
  it("parses sections", () => {
    expect(getBlogPost("new", "en", idx)?.sections).toEqual([
      { type: "heading", content: "H", level: 2, icon: "mic" },
      { type: "paragraph", content: "B" },
    ]);
  });
});
