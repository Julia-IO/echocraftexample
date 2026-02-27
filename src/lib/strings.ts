// ECHOCRAFT Localization Strings
// All text content is centralized here for easy export and localization

export const strings = {
  brand: {
    name: "ECHOCRAFT",
    tagline: "Where ideas become sound.",
    positioning: "A cloud-based music creation and collaboration platform that blends AI-assisted composition, virtual instruments, recording, mixing, and real-time collaboration into one ecosystem."
  },

  navigation: {
    features: "Features",
    pricing: "Pricing",
    blog: "Blog",
    download: "Download",
    signIn: "Sign In",
    getStarted: "Get Started Free"
  },

  hero: {
    headline: "Your Complete Music Creation Studio",
    subheadline: "Create, collaborate, and distribute your music with AI-powered tools and professional-grade instruments — all in the cloud.",
    ctaPrimary: "Start Creating Free",
    ctaSecondary: "Watch Demo"
  },

  pillars: {
    sectionTitle: "Everything You Need to Create",
    sectionSubtitle: "Eight powerful domains that cover every aspect of modern music production.",
    items: [
      {
        id: "creation",
        title: "Creation",
        description: "MIDI Editor, Piano Roll, Pattern Sequencer, and Arrangement Timeline for intuitive composition."
      },
      {
        id: "recording",
        title: "Recording",
        description: "Multitrack Recording, Audio Comping, and Punch-In Recording for flawless takes."
      },
      {
        id: "instruments",
        title: "Instruments",
        description: "Virtual Synths, Drum Machines, Sample Library, and Instrument Presets at your fingertips."
      },
      {
        id: "mixing",
        title: "Mixing & Mastering",
        description: "EQ & Compression, Effects Rack, Mastering Chain, and Loudness Analyzer for studio-quality sound."
      },
      {
        id: "collaboration",
        title: "Collaboration",
        description: "Real-Time Jam Sessions, Shared Projects, Version History, and Comments & Markers."
      },
      {
        id: "learning",
        title: "Learning",
        description: "Interactive Lessons, Chord Explorer, and Scale Assistant to grow your skills."
      },
      {
        id: "distribution",
        title: "Distribution",
        description: "Export WAV/MP3/FLAC, One-Click Distribution to Platforms, and Track Metadata Editor."
      },
      {
        id: "ai",
        title: "AI Composition",
        description: "Melody Generator, Chord Progression Generator, Drum Pattern Generator, and Style Transfer."
      }
    ]
  },

  pricing: {
    sectionTitle: "Choose Your Plan",
    sectionSubtitle: "From solo artists to full production teams, we have a plan that fits your creative needs.",
    audienceTabs: {
      creator: "Creator",
      creatorDescription: "For solo musicians and producers",
      studio: "Studio",
      studioDescription: "For bands, producers, and teams"
    },
    tierLabels: {
      starter: "Starter",
      pro: "Pro",
      max: "Max",
      popular: "Most Popular"
    },
    cta: {
      getStarted: "Get Started",
      startTrial: "Start Free Trial",
      contactSales: "Contact Sales"
    },
    perMonth: "/month",
    perUser: "per user",
    
    creator: {
      starter: {
        name: "Creator Starter",
        tagline: "Make your first tracks",
        price: "$9",
        features: [
          "MIDI Editor",
          "Pattern Sequencer",
          "10 Virtual Instruments",
          "Multitrack Recording (8 tracks)",
          "Export MP3"
        ],
        limits: ["1 user", "3 projects"]
      },
      pro: {
        name: "Creator Pro",
        tagline: "Full songwriting workflow",
        price: "$29",
        features: [
          "Everything in Starter, plus:",
          "Piano Roll",
          "Arrangement Timeline",
          "40 Virtual Instruments",
          "Sample Library (20 GB)",
          "Multitrack Recording (32 tracks)",
          "Effects Rack",
          "Melody Generator"
        ],
        limits: ["1 user", "50 projects"]
      },
      max: {
        name: "Creator Max",
        tagline: "No creative limits",
        price: "$59",
        features: [
          "Everything in Pro, plus:",
          "Unlimited Instruments",
          "Sample Library (200 GB)",
          "Mastering Chain",
          "Style Transfer",
          "Chord Progression Generator",
          "Export WAV/FLAC"
        ],
        limits: ["1 user", "Unlimited projects"]
      }
    },

    studio: {
      starter: {
        name: "Studio Starter",
        tagline: "Create together",
        price: "$19",
        features: [
          "All Creator Starter features",
          "Shared Projects",
          "Comments & Markers",
          "Version History"
        ],
        limits: ["Up to 5 users", "10 shared projects"]
      },
      pro: {
        name: "Studio Pro",
        tagline: "Collaborative production",
        price: "$49",
        features: [
          "Everything in Studio Starter, plus:",
          "All Creator Pro features",
          "Real-Time Jam Sessions",
          "Multitrack Recording (64 tracks)",
          "Sample Library (100 GB)"
        ],
        limits: ["Up to 10 users", "100 shared projects"]
      },
      max: {
        name: "Studio Max",
        tagline: "Professional environment",
        price: "$99",
        features: [
          "Everything in Studio Pro, plus:",
          "All Creator Max features",
          "Unlimited Jam Sessions",
          "Loudness Analyzer",
          "One-Click Distribution",
          "Track Metadata Editor"
        ],
        limits: ["Up to 25 users", "Unlimited shared projects"]
      }
    }
  },

  features: {
    sectionTitle: "Powerful Features for Every Creator",
    sectionSubtitle: "From your first beat to your thousandth track, ECHOCRAFT grows with you.",
    comparison: {
      title: "Feature Comparison",
      headers: {
        feature: "Feature",
        crStarter: "Creator Starter",
        crPro: "Creator Pro",
        crMax: "Creator Max",
        stStarter: "Studio Starter",
        stPro: "Studio Pro",
        stMax: "Studio Max"
      },
      rows: [
        { feature: "MIDI Editor", crStarter: true, crPro: true, crMax: true, stStarter: true, stPro: true, stMax: true },
        { feature: "Melody Generator", crStarter: false, crPro: true, crMax: true, stStarter: false, stPro: true, stMax: true },
        { feature: "Mastering Chain", crStarter: false, crPro: false, crMax: true, stStarter: false, stPro: false, stMax: true },
        { feature: "Real-Time Jam", crStarter: false, crPro: false, crMax: false, stStarter: false, stPro: true, stMax: true },
        { feature: "One-Click Distribution", crStarter: false, crPro: false, crMax: false, stStarter: false, stPro: false, stMax: true }
      ]
    }
  },

  addons: {
    sectionTitle: "Add-Ons",
    sectionSubtitle: "Expand your creative toolkit with premium add-ons.",
    items: [
      { name: "Extra Sample Storage", description: "+500 GB of additional sample storage" },
      { name: "Vintage Instrument Pack", description: "Classic synths and retro sounds" },
      { name: "Cinematic Sound Pack", description: "Epic orchestral and atmospheric sounds" },
      { name: "Additional User Seats", description: "Add more team members to your plan" }
    ]
  },

  cta: {
    headline: "Ready to Create Your Next Masterpiece?",
    subheadline: "Join thousands of musicians and producers who trust ECHOCRAFT for their music production.",
    button: "Start Your Free Trial"
  },

  footer: {
    description: "The all-in-one cloud music production platform.",
    sections: {
      product: {
        title: "Product",
        links: ["Features", "Pricing", "Download", "Updates"]
      },
      resources: {
        title: "Resources",
        links: [],
        documentation: "Documentation",
        tutorials: "Tutorials",
        blog: "Blog",
        community: "Community",
      },
      company: {
        title: "Company",
        links: ["About", "Careers", "Press", "Contact"]
      },
      legal: {
        title: "Legal",
        links: ["Privacy Policy", "Terms of Service", "Cookie Policy"]
      }
    },
    copyright: "© 2025 ECHOCRAFT. All rights reserved.",
    marketNotice: "Some features may not be available in all regions. Distribution feature availability varies by country. Certain sound packs are licensed for specific regions only. AI Style Transfer may be disabled in selected markets."
  },

  download: {
    buttonText: "Download Strings (HTML)",
    modalTitle: "Download Localization Strings",
    modalDescription: "Export all website text content as HTML for localization purposes.",
    downloadButton: "Download HTML File"
  }
};

// Function to generate HTML export of all strings
export function generateStringsHTML(): string {
  const flattenStrings = (obj: any, prefix = ''): { key: string; value: string }[] => {
    const results: { key: string; value: string }[] = [];
    
    for (const [key, value] of Object.entries(obj)) {
      const fullKey = prefix ? `${prefix}.${key}` : key;
      
      if (typeof value === 'string') {
        results.push({ key: fullKey, value });
      } else if (typeof value === 'boolean') {
        // Skip booleans (feature flags)
      } else if (Array.isArray(value)) {
        value.forEach((item, index) => {
          if (typeof item === 'string') {
            results.push({ key: `${fullKey}[${index}]`, value: item });
          } else if (typeof item === 'object') {
            results.push(...flattenStrings(item, `${fullKey}[${index}]`));
          }
        });
      } else if (typeof value === 'object' && value !== null) {
        results.push(...flattenStrings(value, fullKey));
      }
    }
    
    return results;
  };

  const flatStrings = flattenStrings(strings);
  
  const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ECHOCRAFT - Localization Strings</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; max-width: 1200px; margin: 0 auto; padding: 2rem; background: #0f172a; color: #e2e8f0; }
    h1 { color: #22d3ee; border-bottom: 2px solid #22d3ee; padding-bottom: 0.5rem; }
    table { width: 100%; border-collapse: collapse; margin-top: 2rem; }
    th, td { padding: 0.75rem 1rem; text-align: left; border-bottom: 1px solid #334155; }
    th { background: #1e293b; color: #22d3ee; font-weight: 600; }
    tr:hover { background: #1e293b; }
    .key { font-family: monospace; color: #94a3b8; font-size: 0.875rem; }
    .value { color: #f1f5f9; }
    .header-info { background: #1e293b; padding: 1rem; border-radius: 0.5rem; margin-bottom: 2rem; }
    .count { color: #22d3ee; font-weight: bold; }
  </style>
</head>
<body>
  <h1>ECHOCRAFT Localization Strings</h1>
  <div class="header-info">
    <p>Total strings: <span class="count">${flatStrings.length}</span></p>
    <p>Generated: ${new Date().toISOString()}</p>
    <p>Source Language: English (en-US)</p>
  </div>
  <table>
    <thead>
      <tr>
        <th>String Key</th>
        <th>English Value</th>
      </tr>
    </thead>
    <tbody>
      ${flatStrings.map(({ key, value }) => `
      <tr>
        <td class="key">${key}</td>
        <td class="value">${value.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</td>
      </tr>`).join('')}
    </tbody>
  </table>
</body>
</html>`;

  return htmlContent;
}
