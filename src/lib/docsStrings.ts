// ECHOCRAFT Documentation Strings
// All documentation content is centralized here for easy export and localization

export const docsStrings = {
  page: {
    title: "Documentation",
    subtitle: "Everything you need to master ECHOCRAFT"
  },

  sections: [
    {
      id: "getting-started",
      title: "Getting Started",
      description: "Set up your account and create your first project",
      articles: [
        {
          id: "welcome",
          title: "Welcome to ECHOCRAFT",
          content: "ECHOCRAFT is your all-in-one cloud-based music production platform. Whether you're a solo artist or part of a collaborative studio, our tools are designed to bring your musical ideas to life."
        },
        {
          id: "account-setup",
          title: "Setting Up Your Account",
          content: "Create your ECHOCRAFT account in minutes. Choose between Creator plans for individual musicians or Studio plans for teams. Each plan includes a free trial period to explore all features."
        },
        {
          id: "first-project",
          title: "Creating Your First Project",
          content: "Click 'New Project' from your dashboard, select a template or start from scratch, and begin composing. Your project auto-saves to the cloud, so you never lose your work."
        }
      ]
    },
    {
      id: "creation-tools",
      title: "Creation Tools",
      description: "Master the MIDI Editor, Piano Roll, and Arrangement Timeline",
      articles: [
        {
          id: "midi-editor",
          title: "Using the MIDI Editor",
          content: "The MIDI Editor is your canvas for composing melodies and harmonies. Draw notes directly on the grid, adjust velocity for dynamics, and quantize for perfect timing."
        },
        {
          id: "piano-roll",
          title: "Piano Roll Basics",
          content: "The Piano Roll provides an intuitive interface for note entry. Use keyboard shortcuts to speed up your workflow: 'D' to draw, 'E' to erase, and 'S' to select."
        },
        {
          id: "arrangement",
          title: "Arrangement Timeline",
          content: "Organize your song structure in the Arrangement Timeline. Drag and drop patterns, create sections, and build your complete track from intro to outro."
        }
      ]
    },
    {
      id: "recording",
      title: "Recording",
      description: "Capture audio with professional multitrack recording",
      articles: [
        {
          id: "multitrack",
          title: "Multitrack Recording",
          content: "Record multiple instruments simultaneously with our multitrack system. Set input levels, arm tracks, and capture performances in pristine quality."
        },
        {
          id: "audio-comping",
          title: "Audio Comping",
          content: "Record multiple takes and compile the best parts into a perfect performance. Our comping tools let you seamlessly splice together your favorite moments."
        },
        {
          id: "punch-in",
          title: "Punch-In Recording",
          content: "Fix mistakes without re-recording entire takes. Set punch-in and punch-out points to seamlessly replace specific sections of your audio."
        }
      ]
    },
    {
      id: "instruments",
      title: "Virtual Instruments",
      description: "Explore synths, drum machines, and sample libraries",
      articles: [
        {
          id: "synths",
          title: "Virtual Synthesizers",
          content: "Access a wide range of synthesizers from classic analog emulations to modern wavetable engines. Each synth comes with hundreds of presets to inspire your sound."
        },
        {
          id: "drums",
          title: "Drum Machines",
          content: "Create beats with our collection of drum machines. From vintage 808s to modern acoustic kits, find the perfect percussion for any genre."
        },
        {
          id: "samples",
          title: "Sample Library",
          content: "Browse thousands of royalty-free samples organized by genre, tempo, and key. Drag samples directly into your project and start creating."
        }
      ]
    },
    {
      id: "mixing",
      title: "Mixing & Mastering",
      description: "Polish your tracks with professional audio processing",
      articles: [
        {
          id: "eq-compression",
          title: "EQ & Compression",
          content: "Shape your sound with parametric EQ and dynamic compression. Use presets as starting points or dial in custom settings for complete control."
        },
        {
          id: "effects",
          title: "Effects Rack",
          content: "Add depth and character with reverb, delay, chorus, and more. Chain effects together and save your favorite combinations as presets."
        },
        {
          id: "mastering",
          title: "Mastering Chain",
          content: "Prepare your final mix for distribution with our mastering tools. Apply limiting, stereo enhancement, and loudness optimization for streaming platforms."
        }
      ]
    },
    {
      id: "collaboration",
      title: "Collaboration",
      description: "Work together with real-time collaboration features",
      articles: [
        {
          id: "shared-projects",
          title: "Shared Projects",
          content: "Invite collaborators to your project with a simple link. Set permissions to control who can edit, comment, or just view your work."
        },
        {
          id: "jam-sessions",
          title: "Real-Time Jam Sessions",
          content: "Create or join a jam session to make music together in real-time. See collaborators' cursors, hear changes instantly, and chat while you create."
        },
        {
          id: "version-history",
          title: "Version History",
          content: "Every change is automatically saved with full version history. Roll back to any previous state, compare versions, and never worry about losing your work."
        }
      ]
    },
    {
      id: "ai-tools",
      title: "AI Composition",
      description: "Leverage AI to enhance your creative process",
      articles: [
        {
          id: "melody-gen",
          title: "Melody Generator",
          content: "Generate melodic ideas based on your preferences. Set the scale, tempo, and style, and let AI suggest melodies that fit your track."
        },
        {
          id: "chord-gen",
          title: "Chord Progression Generator",
          content: "Discover new harmonic possibilities with AI-generated chord progressions. Input a starting chord and get suggestions that work musically."
        },
        {
          id: "style-transfer",
          title: "Style Transfer",
          content: "Transform your audio with AI style transfer. Apply the characteristics of one sound to another, creating unique textures and timbres."
        }
      ]
    }
  ],

  download: {
    buttonText: "Download Documentation",
    modalTitle: "Download Documentation Strings",
    modalDescription: "Export all documentation content as HTML for localization purposes."
  }
};

// Function to generate HTML export of documentation strings
export function generateDocsHTML(): string {
  const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ECHOCRAFT - Documentation Strings</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; max-width: 1200px; margin: 0 auto; padding: 2rem; background: #0f172a; color: #e2e8f0; }
    h1 { color: #22d3ee; border-bottom: 2px solid #22d3ee; padding-bottom: 0.5rem; }
    h2 { color: #a78bfa; margin-top: 2rem; }
    h3 { color: #f472b6; }
    .section { background: #1e293b; padding: 1.5rem; border-radius: 0.5rem; margin: 1rem 0; }
    .article { border-left: 3px solid #22d3ee; padding-left: 1rem; margin: 1rem 0; }
    .meta { color: #94a3b8; font-size: 0.875rem; }
    page-title, page-subtitle, section-title, section-description, article-title, article-content { display: block; margin: 0.5rem 0; }
    page-title { font-size: 1.5rem; font-weight: bold; color: #22d3ee; }
    section-title { font-size: 1.25rem; font-weight: 600; color: #a78bfa; }
    article-title { font-weight: 600; color: #f472b6; }
  </style>
</head>
<body>
  <h1>ECHOCRAFT Documentation Strings</h1>
  <div class="meta">
    <p>Generated: ${new Date().toISOString()}</p>
    <p>Source Language: English (en-US)</p>
  </div>
  
  <page-title data-key="page.title">${docsStrings.page.title}</page-title>
  <page-subtitle data-key="page.subtitle">${docsStrings.page.subtitle}</page-subtitle>
  
  ${docsStrings.sections.map((section, sIdx) => `
  <div class="section">
    <section-title data-key="sections[${sIdx}].title" data-id="${section.id}">${section.title}</section-title>
    <section-description data-key="sections[${sIdx}].description">${section.description}</section-description>
    
    ${section.articles.map((article, aIdx) => `
    <div class="article">
      <article-title data-key="sections[${sIdx}].articles[${aIdx}].title" data-id="${article.id}">${article.title}</article-title>
      <article-content data-key="sections[${sIdx}].articles[${aIdx}].content">${article.content}</article-content>
    </div>
    `).join('')}
  </div>
  `).join('')}
</body>
</html>`;

  return htmlContent;
}
