// ============================================================
//  EASY PORTFOLIO CONFIG — ME TIKA WITHARAK EDIT KARANNA!
//  Change your name, GitHub username, and links below.
//  Save the file and refresh index.html — everything updates!
// ============================================================

window.PORTFOLIO_CONFIG = {
  // 1. Your Display Name & Brand Handle
  name: "Asindu Adithya",
  handle: "asindu.dev",
  role: "Web, App & Automation Developer",
  location: "Sri Lanka",
  availabilityText: "Available for Part-Time Projects",

  // 2. Hero Bio (Shown at the top of the page)
  heroHeadline: "Building fast web apps, Android tools & smart automation.",
  heroSubtext:
    "Self-taught developer from Sri Lanka crafting practical full-stack web apps, offline-first QR systems, WebGL2 visuals, and Python automation tools.",

  // 3. Rotating Specialties (Animated in Hero)
  specialties: [
    "Full-Stack Web Apps",
    "Android & PWA Tools",
    "Python Automation",
    "WebGL2 & Interactive UI",
    "PC Optimization & IT"
  ],

  // 4. Your Public Links (Leave "" to hide any link you don't use)
  // TIP: For safety, use an email or Discord handle instead of your personal phone number!
  links: {
    githubUsername: "AsinduAdithya13",
    fiverr: "https://www.fiverr.com/asinduadithy540",
    discord: "hrfreaper",
    email: "",                              // Optional: add public email anytime
    youtube: "",
    tiktok: "",
    instagram: ""
  },

  // 5. Your Real Projects (Already pre-filled from your workspace!)
  projects: [
    {
      id: "smartclass-qr",
      title: "SmartClass QR & Android App",
      tagline: "Full-stack tuition class attendance, fee tracking & offline QR ID system",
      category: "web",
      categoryLabel: "Full-Stack & Android",
      featured: true,
      accent: "#00e5ff",
      year: "2026",
      status: "Production Ready",
      tech: ["Python", "SQLite", "PWA", "Local HTTPS", "Android APK", "ISO 18004 QR"],
      summary:
        "Complete attendance and monthly fee management platform built for Sri Lankan tuition classes. Supports live webcam/phone QR scanning over local Wi-Fi, instant Paid/Unpaid chimes, printable A4 QR ID cards, and a companion native Android APK.",
      highlights: [
        "Instant Paid / Unpaid / Free Card popup with audio cues & arrears detection",
        "1-click fee collection, printable receipts & WhatsApp parent fee reminder generator",
        "Auto-enabled local HTTPS server so any phone acts as a wireless QR scanner",
        "Offline ISO 18004 QR generator with bulk A4 ID card print layout",
        "Companion native Android APK built directly from custom build scripts"
      ],
      repoPath: "smart-class-qr",
      liveDemoUrl: "",
      liveDemoLabel: ""
    },
    {
      id: "nextgen-desktop",
      title: "NextGen Cyber Horizon v2",
      tagline: "Interactive WebGL2 wallpaper, Rainmeter telemetry HUD & lossless Windows suite",
      category: "desktop",
      categoryLabel: "WebGL2 & Desktop UI",
      featured: true,
      accent: "#8b5cf6",
      year: "2026",
      status: "v2.0 Released",
      tech: ["WebGL2", "GLSL Shaders", "PowerShell", "Rainmeter", "Windows Automation"],
      summary:
        "Futuristic desktop transformation suite combining a custom interactive WebGL2 live wallpaper (3D cyber grid + liquid aurora), Rainmeter system telemetry HUD widgets, and a 100% lossless snapshot/restore CLI.",
      highlights: [
        "Custom WebGL2 interactive wallpaper with 6 selectable futuristic color palettes",
        "Glassmorphic Rainmeter HUD: live CPU/RAM orbital rings, Spotlight app opener & network stats",
        "Lossless exact snapshot engine backs up registry, configs & layout before applying",
        "1-click Overlay-Only mode leaves Windows registry completely untouched"
      ],
      repoPath: "nextgen-desktop",
      liveDemoUrl: "",
      liveDemoLabel: ""
    },
    {
      id: "heisty-edit",
      title: "Heisty Beat-Synced Edit Engine",
      tagline: "Automated Python video editor that cuts & velocity-ramps clips to bass drops",
      category: "python",
      categoryLabel: "Python & Media AI",
      featured: false,
      accent: "#f59e0b",
      year: "2026",
      status: "CLI Tool",
      tech: ["Python", "Librosa", "MoviePy", "OpenCV", "Audio DSP"],
      summary:
        "End-to-end automated video editing pipeline that analyzes 20–160 Hz sub-bass audio onsets and edits raw anime footage into ready-to-post 1080×1920 60fps vertical edits with velocity ramps and punch-in zooms.",
      highlights: [
        "Librosa sub-bass onset detection isolates heavy drops cleanly",
        "Automatic beat-matched slicing with smooth 1.5x → 0.8x velocity ramps",
        "115% → 100% punch-in zoom transitions and bass-synced white flash frames",
        "Automated dark high-contrast grading, vignette & 60fps H.264/AAC export"
      ],
      repoPath: "heisty-beat-edit-engine",
      liveDemoUrl: "",
      liveDemoLabel: ""
    },
    {
      id: "pc-optimizer",
      title: "Windows Optimizer & Repair Toolkit",
      tagline: "PowerShell diagnostics, registry recovery & gaming FPS optimization scripts",
      category: "desktop",
      categoryLabel: "IT & Systems",
      featured: false,
      accent: "#10b981",
      year: "2026",
      status: "Utility Suite",
      tech: ["PowerShell", "Batch", "Windows Registry", "System Diagnostics"],
      summary:
        "Collection of safe, logged PowerShell & Batch administration tools designed to repair Windows Update issues, eliminate screen flicker/MPO glitches, back up startup entries, and boost gaming FPS.",
      highlights: [
        "Automatic `.reg` restore backups created before any system tweak",
        "Dedicated repair scripts for Windows Update, MPO display flicker & system health",
        "Full execution logging for transparent auditing and easy troubleshooting",
        "1-click Admin launcher scripts with clean user feedback"
      ],
      repoPath: "windows-optimizer-suite",
      liveDemoUrl: "",
      liveDemoLabel: ""
    }
  ],

  // 6. Services / What Clients Can Commission
  services: [
    {
      icon: "globe",
      title: "Custom Business Websites & QR Menus",
      desc: "Fast, mobile-first websites, QR restaurant menus, and WhatsApp mini-stores for cafes, shops, and creators.",
      tags: ["Responsive UI", "WhatsApp Orders", "Free Hosting Ready"]
    },
    {
      icon: "layers",
      title: "Class & Small Business Web Apps",
      desc: "Offline-capable attendance trackers, QR ID systems, billing/invoice tools, and clean admin dashboards.",
      tags: ["Python / JS", "SQLite / Local", "Printable Reports"]
    },
    {
      icon: "cpu",
      title: "Automation, Gaming & PC Tooling",
      desc: "Custom Python automation scripts, interactive web tools, gaming clan sites, overlays, and Windows tuning.",
      tags: ["Python Scripts", "HTML5 Canvas", "PowerShell"]
    }
  ]
};
