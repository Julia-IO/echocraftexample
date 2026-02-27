// ECHOCRAFT Blog Localization Strings
// Blog content centralized for localization export

export const blogStrings = {
  page: {
    title: "Blog",
    subtitle: "Insights, tutorials, and updates from the ECHOCRAFT team"
  },
  
  posts: [
    {
      id: "unleash-creativity-echocraft",
      slug: "unleash-your-creativity-with-echocraft",
      title: "Unleash Your Creativity: A Complete Guide to ECHOCRAFT's Powerful Features",
      excerpt: "Discover how ECHOCRAFT's all-in-one music production platform can transform your creative workflow — from AI-assisted composition to professional mastering.",
      author: "ECHOCRAFT Team",
      date: "February 5, 2025",
      readTime: "8 min read",
      category: "Features",
      heroAlt: "ECHOCRAFT Studio Interface",
      
      sections: [
        {
          type: "intro",
          content: "Whether you're laying down your first beat or producing your hundredth track, ECHOCRAFT brings together everything you need in one seamless cloud-based platform. In this guide, we'll walk you through the features that make ECHOCRAFT the ultimate creative companion for modern musicians."
        },
        {
          type: "heading",
          level: 2,
          content: "Creation Tools That Flow With Your Ideas"
        },
        {
          type: "paragraph",
          content: "At the heart of ECHOCRAFT lies a powerful suite of creation tools designed to capture your musical ideas as fast as they come. The MIDI Editor and Piano Roll provide intuitive interfaces for composing melodies and harmonies, while the Pattern Sequencer lets you build intricate rhythmic foundations with ease."
        },
        {
          type: "paragraph",
          content: "The Arrangement Timeline ties everything together, giving you a bird's-eye view of your entire project. Drag, drop, and rearrange sections until your song structure feels just right."
        },
        {
          type: "heading",
          level: 2,
          content: "Recording: Capture Every Performance"
        },
        {
          type: "paragraph",
          content: "ECHOCRAFT's Multitrack Recording engine supports up to 64 tracks in Studio Pro and Max plans, ensuring you have plenty of room for layered productions. Audio Comping makes it easy to stitch together the best takes, while Punch-In Recording lets you fix small mistakes without re-recording entire sections."
        },
        {
          type: "heading",
          level: 2,
          content: "Instruments: A World of Sound at Your Fingertips"
        },
        {
          type: "paragraph",
          content: "From lush Virtual Synths to punchy Drum Machines, ECHOCRAFT's instrument library covers every genre and style. Our Sample Library includes up to 200 GB of professionally recorded sounds, and Instrument Presets help you dial in the perfect tone instantly."
        },
        {
          type: "heading",
          level: 2,
          content: "Mixing & Mastering: Polish Your Sound"
        },
        {
          type: "paragraph",
          content: "Shape your mix with precision using our EQ & Compression tools, then add character with the Effects Rack — featuring reverbs, delays, modulation, and more. When you're ready to finalize, the Mastering Chain and Loudness Analyzer ensure your tracks meet professional streaming standards."
        },
        {
          type: "heading",
          level: 2,
          content: "Collaboration: Create Together, Anywhere"
        },
        {
          type: "paragraph",
          content: "Music is better together. ECHOCRAFT's Real-Time Jam Sessions let you play and produce with bandmates across the globe as if you were in the same room. Shared Projects, Version History, and Comments & Markers keep everyone aligned and creative ideas flowing."
        },
        {
          type: "heading",
          level: 2,
          content: "AI Composition: Your Creative Co-Pilot"
        },
        {
          type: "paragraph",
          content: "Stuck in a creative rut? Our AI-powered tools can spark new ideas. The Melody Generator suggests melodic phrases that match your project's key and mood. The Chord Progression Generator builds harmonic foundations, while the Drum Pattern Generator creates grooves across any genre. Style Transfer even lets you reimagine your tracks in entirely new sonic directions."
        },
        {
          type: "heading",
          level: 2,
          content: "Distribution: Share Your Music With the World"
        },
        {
          type: "paragraph",
          content: "When your masterpiece is complete, export in WAV, MP3, or FLAC formats. Studio Max users can take advantage of One-Click Distribution to publish directly to major streaming platforms, complete with the Track Metadata Editor to ensure your credits and details are always accurate."
        },
        {
          type: "heading",
          level: 2,
          content: "Start Creating Today"
        },
        {
          type: "paragraph",
          content: "ECHOCRAFT is designed to grow with you — from your first experiments to professional releases. Choose the plan that fits your workflow, and join thousands of musicians who've made ECHOCRAFT their creative home."
        }
      ],
      
      cta: {
        text: "Ready to transform your music production?",
        button: "Start Your Free Trial"
      }
    }
  ],

  download: {
    buttonText: "Download Blog Content",
    modalTitle: "Download Blog for Localization",
    modalDescription: "Export blog posts with semantic tags (title, header, body, etc.) for localization."
  }
};

// Generate HTML export of blog content with semantic tags
export function generateBlogHTML(): string {
  const { page, posts } = blogStrings;
  
  let postsHTML = '';
  
  posts.forEach((post, index) => {
    let sectionsHTML = '';
    
    post.sections.forEach((section, sIdx) => {
      switch (section.type) {
        case 'intro':
          sectionsHTML += `
        <intro data-key="posts[${index}].sections[${sIdx}].content">${escapeHTML(section.content)}</intro>`;
          break;
        case 'heading':
          sectionsHTML += `
        <heading level="${section.level}" data-key="posts[${index}].sections[${sIdx}].content">${escapeHTML(section.content)}</heading>`;
          break;
        case 'paragraph':
          sectionsHTML += `
        <body-text data-key="posts[${index}].sections[${sIdx}].content">${escapeHTML(section.content)}</body-text>`;
          break;
      }
    });
    
    postsHTML += `
    <article id="${post.id}">
      <post-title data-key="posts[${index}].title">${escapeHTML(post.title)}</post-title>
      <excerpt data-key="posts[${index}].excerpt">${escapeHTML(post.excerpt)}</excerpt>
      <post-meta>
        <author data-key="posts[${index}].author">${escapeHTML(post.author)}</author>
        <date data-key="posts[${index}].date">${escapeHTML(post.date)}</date>
        <read-time data-key="posts[${index}].readTime">${escapeHTML(post.readTime)}</read-time>
        <category data-key="posts[${index}].category">${escapeHTML(post.category)}</category>
        <hero-alt data-key="posts[${index}].heroAlt">${escapeHTML(post.heroAlt)}</hero-alt>
      </post-meta>
      <content>${sectionsHTML}
      </content>
      <cta>
        <cta-text data-key="posts[${index}].cta.text">${escapeHTML(post.cta.text)}</cta-text>
        <cta-button data-key="posts[${index}].cta.button">${escapeHTML(post.cta.button)}</cta-button>
      </cta>
    </article>`;
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ECHOCRAFT Blog - Localization Export</title>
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
  <h1>ECHOCRAFT Blog - Localization Strings</h1>
  <div class="header-info">
    <p>Total posts: <span class="count">${posts.length}</span></p>
    <p>Generated: ${new Date().toISOString()}</p>
    <p>Source Language: English (en-US)</p>
    <p>Format: Semantic tags (post-title, heading, body-text, intro, excerpt, post-meta, cta)</p>
  </div>
  
  <page-header>
    <post-title data-key="page.title">${escapeHTML(page.title)}</post-title>
    <subtitle data-key="page.subtitle">${escapeHTML(page.subtitle)}</subtitle>
  </page-header>
  ${postsHTML}
</body>
</html>`;
}

function escapeHTML(str: string): string {
  return str.replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
