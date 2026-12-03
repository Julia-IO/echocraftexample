// Echocraft Tutorials Strings
// All tutorial content is centralized here for easy export and localization

export const tutorialsStrings = {
  page: {
    title: "Tutorials",
    subtitle: "Step-by-step guides to level up your music production"
  },

  tutorials: [
    {
      id: "beginner-beat",
      category: "Beginner",
      duration: "15 min",
      title: "Create Your First Beat",
      description: "Learn the basics of beat-making with our drum machine and pattern sequencer.",
      steps: [
        {
          step: 1,
          title: "Open the Drum Machine",
          content: "From your project, click the '+' button in the instrument panel and select 'Drum Machine'. Choose the '808 Classic' preset to start with iconic sounds."
        },
        {
          step: 2,
          title: "Set Your Tempo",
          content: "Look at the transport bar at the top. Click on the BPM value and type 90 for a classic hip-hop tempo. You can adjust this anytime."
        },
        {
          step: 3,
          title: "Program the Kick",
          content: "In the pattern sequencer, find the kick drum row. Click on steps 1, 5, 9, and 13 to create a four-on-the-floor pattern. This is your foundation."
        },
        {
          step: 4,
          title: "Add the Snare",
          content: "Move to the snare row and click on steps 5 and 13. This places the snare on beats 2 and 4, creating that classic backbeat feel."
        },
        {
          step: 5,
          title: "Layer the Hi-Hats",
          content: "For the hi-hat, click on every other step (1, 3, 5, 7, etc.) for eighth notes. For more groove, add some on the off-beats too."
        },
        {
          step: 6,
          title: "Preview and Refine",
          content: "Press the spacebar to play your beat. Adjust the velocity of individual hits by right-clicking and dragging up or down for dynamic variation."
        }
      ]
    },
    {
      id: "melody-ai",
      category: "Intermediate",
      duration: "20 min",
      title: "Compose Melodies with AI",
      description: "Harness AI-powered melody generation to spark your creativity.",
      steps: [
        {
          step: 1,
          title: "Open the AI Composer",
          content: "Navigate to the AI Tools panel in your project sidebar. Click on 'Melody Generator' to open the AI composition interface."
        },
        {
          step: 2,
          title: "Set Musical Parameters",
          content: "Choose your key (try C Major for simplicity), set the scale to 'Major', and select a tempo that matches your project. Pick 'Uplifting' as the mood."
        },
        {
          step: 3,
          title: "Generate Ideas",
          content: "Click 'Generate' to create 4 melody variations. Listen to each by clicking the play button next to them. Star your favorites to save them."
        },
        {
          step: 4,
          title: "Drag to Your Project",
          content: "Once you find a melody you like, drag it directly onto a MIDI track in your arrangement. It will appear as an editable MIDI clip."
        },
        {
          step: 5,
          title: "Customize the Result",
          content: "Double-click the clip to open it in the Piano Roll. Move notes around, adjust timing, and add your personal touch to make it unique."
        },
        {
          step: 6,
          title: "Regenerate Variations",
          content: "If you want more options, select your edited melody and click 'Generate Variations' to create new ideas based on your changes."
        }
      ]
    },
    {
      id: "vocal-recording",
      category: "Intermediate",
      duration: "25 min",
      title: "Record Professional Vocals",
      description: "Set up and record studio-quality vocals in Echocraft.",
      steps: [
        {
          step: 1,
          title: "Configure Audio Input",
          content: "Go to Settings > Audio and select your audio interface as the input device. Set the sample rate to 48kHz and buffer size to 256 samples for low latency."
        },
        {
          step: 2,
          title: "Create a Vocal Track",
          content: "Click the '+' button in the track list and select 'Audio Track'. Name it 'Lead Vocal' and set the input to your microphone channel."
        },
        {
          step: 3,
          title: "Set Input Levels",
          content: "Arm the track by clicking the 'R' button. Sing your loudest passage and adjust the gain until peaks hit around -12dB. This leaves headroom for dynamics."
        },
        {
          step: 4,
          title: "Enable Monitoring",
          content: "Click the speaker icon to hear yourself through headphones. Add a touch of reverb from the insert effects for a more comfortable singing experience."
        },
        {
          step: 5,
          title: "Record Your Take",
          content: "Position the playhead where you want to start. Press 'R' to begin recording and sing your part. Press spacebar to stop when finished."
        },
        {
          step: 6,
          title: "Comp Multiple Takes",
          content: "Record several takes. Right-click on the track and select 'Show Lanes'. Click on the best sections from each take to build a perfect composite vocal."
        }
      ]
    },
    {
      id: "mixing-basics",
      category: "Intermediate",
      duration: "30 min",
      title: "Mix Your First Track",
      description: "Learn essential mixing techniques to make your tracks sound professional.",
      steps: [
        {
          step: 1,
          title: "Balance Your Levels",
          content: "Start with all faders at zero. Bring up the kick drum first, then bass, then other elements one by one. Keep your master fader peaking around -6dB."
        },
        {
          step: 2,
          title: "Apply EQ",
          content: "Add an EQ to each track. Cut muddy frequencies around 200-400Hz on non-bass instruments. Boost presence on vocals around 3-5kHz for clarity."
        },
        {
          step: 3,
          title: "Add Compression",
          content: "Insert a compressor on dynamic tracks like vocals and drums. Start with a 4:1 ratio, medium attack, and fast release. Aim for 3-6dB of gain reduction."
        },
        {
          step: 4,
          title: "Create Space with Panning",
          content: "Pan instruments to create width. Keep kick, bass, and vocals centered. Pan guitars left and right, spread synth pads, and place hi-hats slightly off-center."
        },
        {
          step: 5,
          title: "Add Depth with Reverb",
          content: "Create a reverb send bus. Route all tracks to it at different levels. Keep drums and bass drier, add more reverb to synths and background vocals."
        },
        {
          step: 6,
          title: "Final Polish",
          content: "Listen to your mix on different speakers. Make subtle adjustments. Use the Loudness Analyzer to ensure your mix meets streaming platform standards."
        }
      ]
    },
    {
      id: "collab-session",
      category: "Advanced",
      duration: "20 min",
      title: "Host a Remote Jam Session",
      description: "Set up and run a real-time collaborative music session with your band.",
      steps: [
        {
          step: 1,
          title: "Create a Session",
          content: "Open your project and click 'Collaboration' in the top menu. Select 'Start Jam Session'. Your project will sync to the cloud for real-time collaboration."
        },
        {
          step: 2,
          title: "Invite Collaborators",
          content: "Click 'Invite' to generate a session link. Share this with your bandmates via email, chat, or social media. They'll join with full access to collaborate."
        },
        {
          step: 3,
          title: "Assign Instruments",
          content: "When collaborators join, assign each person specific tracks. Right-click a track and select 'Assign to [name]'. This prevents conflicts during editing."
        },
        {
          step: 4,
          title: "Enable Voice Chat",
          content: "Click the microphone icon in the session panel to enable voice chat. Communicate in real-time while you create, just like being in the same room."
        },
        {
          step: 5,
          title: "Jam in Real-Time",
          content: "Press 'Sync Play' to ensure everyone hears the project in sync. Record performances together—each person's input goes to their assigned track."
        },
        {
          step: 6,
          title: "Save and Share",
          content: "When the session ends, all changes are automatically saved. Review the session history to see who contributed what, and export the final result."
        }
      ]
    },
    {
      id: "master-distribution",
      category: "Advanced",
      duration: "15 min",
      title: "Master and Distribute Your Track",
      description: "Prepare your finished song for streaming platforms with one-click distribution.",
      steps: [
        {
          step: 1,
          title: "Open the Mastering Chain",
          content: "Once your mix is complete, click 'Mastering' in the top menu. This opens the dedicated mastering environment with optimized processing tools."
        },
        {
          step: 2,
          title: "Apply Mastering Presets",
          content: "Choose a genre-appropriate preset (Pop, Hip-Hop, Electronic, etc.) as a starting point. These presets configure EQ, compression, and limiting for optimal results."
        },
        {
          step: 3,
          title: "Check Loudness Levels",
          content: "Use the Loudness Analyzer to measure your track. Aim for -14 LUFS integrated loudness for Spotify and Apple Music. Adjust the limiter ceiling if needed."
        },
        {
          step: 4,
          title: "Edit Track Metadata",
          content: "Click 'Metadata' to add essential information: song title, artist name, album, genre, release date, and ISRC code if you have one."
        },
        {
          step: 5,
          title: "Export Your Master",
          content: "Click 'Export' and select your formats. Choose WAV for highest quality archive, and MP3/FLAC for distribution. All files are created simultaneously."
        },
        {
          step: 6,
          title: "Distribute to Platforms",
          content: "Click 'One-Click Distribution' to send your track to Spotify, Apple Music, Amazon, and more. Track your release status and streaming analytics from your dashboard."
        }
      ]
    }
  ],

  download: {
    buttonText: "Download Tutorials",
    modalTitle: "Download Tutorial Strings",
    modalDescription: "Export all tutorial content as HTML for localization purposes."
  }
};

// Function to generate HTML export of tutorial strings
export function generateTutorialsHTML(): string {
  const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Echocraft - Tutorial Strings</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; max-width: 1200px; margin: 0 auto; padding: 2rem; background: #0f172a; color: #e2e8f0; }
    h1 { color: #22d3ee; border-bottom: 2px solid #22d3ee; padding-bottom: 0.5rem; }
    .tutorial { background: #1e293b; padding: 1.5rem; border-radius: 0.5rem; margin: 2rem 0; }
    .step { border-left: 3px solid #a78bfa; padding-left: 1rem; margin: 1rem 0; }
    .meta { color: #94a3b8; font-size: 0.875rem; }
    .category { background: #22d3ee; color: #0f172a; padding: 0.25rem 0.5rem; border-radius: 0.25rem; font-size: 0.75rem; }
    page-title, page-subtitle, tutorial-title, tutorial-description, tutorial-category, tutorial-duration, step-title, step-content { display: block; margin: 0.5rem 0; }
    page-title { font-size: 1.5rem; font-weight: bold; color: #22d3ee; }
    tutorial-title { font-size: 1.25rem; font-weight: 600; color: #f472b6; }
    step-title { font-weight: 600; color: #a78bfa; }
  </style>
</head>
<body>
  <h1>Echocraft Tutorial Strings</h1>
  <div class="meta">
    <p>Generated: ${new Date().toISOString()}</p>
    <p>Source Language: English (en-US)</p>
    <p>Total Tutorials: ${tutorialsStrings.tutorials.length}</p>
  </div>
  
  <page-title data-key="page.title">${tutorialsStrings.page.title}</page-title>
  <page-subtitle data-key="page.subtitle">${tutorialsStrings.page.subtitle}</page-subtitle>
  
  ${tutorialsStrings.tutorials.map((tutorial, tIdx) => `
  <div class="tutorial">
    <tutorial-category data-key="tutorials[${tIdx}].category" data-id="${tutorial.id}">${tutorial.category}</tutorial-category>
    <tutorial-duration data-key="tutorials[${tIdx}].duration">${tutorial.duration}</tutorial-duration>
    <tutorial-title data-key="tutorials[${tIdx}].title">${tutorial.title}</tutorial-title>
    <tutorial-description data-key="tutorials[${tIdx}].description">${tutorial.description}</tutorial-description>
    
    ${tutorial.steps.map((step, sIdx) => `
    <div class="step">
      <step-number>${step.step}</step-number>
      <step-title data-key="tutorials[${tIdx}].steps[${sIdx}].title">${step.title}</step-title>
      <step-content data-key="tutorials[${tIdx}].steps[${sIdx}].content">${step.content}</step-content>
    </div>
    `).join('')}
  </div>
  `).join('')}
</body>
</html>`;

  return htmlContent;
}
