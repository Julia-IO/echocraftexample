// Echocraft Blog Localization Strings
// Blog content centralized for localization export

export const blogStrings = {
  page: {
    title: "Blog",
    subtitle: "Insights, tutorials, and updates from the Echocraft team"
  },
  
  labels: {
    readMore: "Read article",
    backToBlog: "Back to blog",
    notFound: "This article doesn't exist."
  },

  download: {
    buttonText: "Download Blog Content",
    modalTitle: "Download Blog for Localization",
    modalDescription: "Export blog posts with semantic tags (title, header, body, etc.) for localization."
  }
};

// Generate HTML export of blog content with semantic tags
export function generateBlogHTML(): string {
  const { page, labels } = blogStrings;
  
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Echocraft Blog - Localization Export</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; max-width: 900px; margin: 0 auto; padding: 2rem; background: #0f172a; color: #e2e8f0; }
    h1 { color: #22d3ee; border-bottom: 2px solid #22d3ee; padding-bottom: 0.5rem; }
    .header-info { background: #1e293b; padding: 1rem; border-radius: 0.5rem; margin-bottom: 2rem; }
    .count { color: #22d3ee; font-weight: bold; }
    article { background: #1e293b; padding: 1.5rem; border-radius: 0.5rem; margin-bottom: 2rem; border-left: 4px solid #22d3ee; }
    post-title, heading, body-text, intro, excerpt, author, date, read-time, category, hero-alt, cta-text, cta-button { display: block; margin: 0.75rem 0; padding: 0.5rem; background: #0f172a; border-radius: 0.25rem; }
    post-title { font-size: 1.25rem; font-weight: bold; color: #f1f5f9; background: #334155; }
    heading { color: #22d3ee; font-weight: 600; }
    heading[level="2"] { font-size: 1.1rem; border-left: 3px solid #22d3ee; padding-left: 0.75rem; }
    body-text, intro { color: #cbd5e1; line-height: 1.6; }
    intro { font-style: italic; border-left: 3px solid #94a3b8; }
    excerpt { color: #94a3b8; font-style: italic; }
    post-meta { display: flex; flex-wrap: wrap; gap: 0.5rem; padding: 0.5rem 0; }
    post-meta > * { background: #334155; padding: 0.25rem 0.5rem; border-radius: 0.25rem; font-size: 0.875rem; }
    cta { background: #334155; margin-top: 1rem; }
    cta-text { font-weight: 500; }
    cta-button { color: #22d3ee; font-weight: bold; }
    [data-key]::before { content: attr(data-key); display: block; font-size: 0.7rem; color: #64748b; font-family: monospace; margin-bottom: 0.25rem; }
  </style>
</head>
<body>
  <h1>Echocraft Blog - Localization Strings</h1>
  <div class="header-info">
    <p>Articles live one per file in blogs/&lt;slug&gt;.html</p>
    <p>Generated: ${new Date().toISOString()}</p>
    <p>Source Language: English (en-US)</p>
    <p>Format: Semantic tags (post-title, heading, body-text, intro, excerpt, post-meta, cta)</p>
  </div>
  
  <page-header>
    <post-title data-key="page.title">${escapeHTML(page.title)}</post-title>
    <subtitle data-key="page.subtitle">${escapeHTML(page.subtitle)}</subtitle>
  </page-header>
  <labels>
    <cta-text data-key="labels.readMore">${escapeHTML(labels.readMore)}</cta-text>
    <cta-text data-key="labels.backToBlog">${escapeHTML(labels.backToBlog)}</cta-text>
    <cta-text data-key="labels.notFound">${escapeHTML(labels.notFound)}</cta-text>
  </labels>
</body>
</html>`;
}

function escapeHTML(str: string): string {
  return str.replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
