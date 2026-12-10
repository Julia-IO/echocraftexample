// Folder-based blog: one semantic HTML file per article at public/locales/<locale>/blogs/<slug>.html
// The filename is the slug. English is the source; a locale file with the same slug replaces it for that locale.
export interface BlogSection { type: "intro" | "heading" | "paragraph"; content: string; level?: number; icon?: string }
export interface BlogArticle {
  slug: string; locale: string; title: string; excerpt: string; author: string;
  date: string; dateISO: string; readTime: string; category: string; heroAlt: string;
  sections: BlogSection[]; cta: { text: string; button: string };
}

const files = import.meta.glob("/public/locales/*/blogs/*.html", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

export function parseBlogArticle(html: string, slug: string, locale: string): BlogArticle | null {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const a = doc.querySelector("article") ?? doc.body;
  const t = (sel: string) => a.querySelector(sel)?.textContent?.trim() ?? "";
  const title = t("post-title");
  if (!title) return null;
  const sections: BlogSection[] = [];
  a.querySelectorAll("content > *").forEach((el) => {
    const content = el.textContent?.trim() ?? "";
    if (!content) return;
    const tag = el.tagName.toLowerCase();
    if (tag === "intro") sections.push({ type: "intro", content });
    else if (tag === "heading") sections.push({ type: "heading", content, level: Number(el.getAttribute("level") || 2), icon: el.getAttribute("data-icon") || undefined });
    else if (tag === "body-text") sections.push({ type: "paragraph", content });
  });
  return {
    slug, locale, title, excerpt: t("post-excerpt"), author: t("author"),
    date: t("date"), dateISO: a.querySelector("date")?.getAttribute("datetime") ?? "",
    readTime: t("read-time"), category: t("category"), heroAlt: t("hero-alt"),
    sections, cta: { text: t("cta-text"), button: t("cta-button") },
  };
}

export function buildBlogIndex(raw: Record<string, string>) {
  const index: Record<string, Record<string, BlogArticle>> = {};
  for (const [path, html] of Object.entries(raw)) {
    const m = path.match(/\/locales\/([^/]+)\/blogs\/([^/]+)\.html$/);
    if (!m) continue;
    try {
      const art = parseBlogArticle(html, m[2], m[1]);
      if (art) (index[m[2]] ??= {})[m[1]] = art;
    } catch { /* skip unparsable file */ }
  }
  return index;
}

const index = buildBlogIndex(files);

// Only slugs with an English source are published; newest first
export function getBlogPosts(locale: string, idx = index): BlogArticle[] {
  return Object.values(idx)
    .filter((v) => v.en)
    .map((v) => v[locale] ?? v.en)
    .sort((x, y) => (y.dateISO || "").localeCompare(x.dateISO || ""));
}

export function getBlogPost(slug: string, locale: string, idx = index): BlogArticle | null {
  const v = idx[slug];
  if (!v?.en) return null;
  return v[locale] ?? v.en;
}
