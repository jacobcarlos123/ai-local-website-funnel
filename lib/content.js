// =============================================================
//  FUNNEL CONTENT  —  text pulled from the course assets
// =============================================================
// Sourced from course-outline.md, assets/sales-page.md,
// assets/pricing-packages.md, and assets/funnel-and-skool-pages.md.
// Edit copy here to keep pages consistent.
// =============================================================

// The 7 audit points (from the lead magnet asset)
export const checklistPoints = [
  { icon: "📱", title: "Mobile design", desc: "Readable and tappable on a phone, where most local customers search." },
  { icon: "👉", title: "Calls-to-action", desc: "A clear 'Call', 'Book', or 'Get a Quote' button that stands out." },
  { icon: "🎨", title: "Outdated design", desc: "A current, clean, uncluttered look that builds trust in seconds." },
  { icon: "📞", title: "Contact info", desc: "Phone, form, area, and hours that are easy to find." },
  { icon: "🛡️", title: "Trust signals", desc: "Real reviews and clear services (the honest kind — never faked)." },
  { icon: "⚡", title: "Speed & usability", desc: "Fast loading, simple navigation, no broken links, secure (https)." },
  { icon: "🎣", title: "Lead capture", desc: "A simple form that turns visitors into real inquiries." },
];

// What the full course teaches (from course-outline.md)
export const courseModules = [
  { n: "0", title: "Welcome & Mindset", desc: "How the business works and how to set up." },
  { n: "1", title: "Finding Businesses That Need You", desc: "Build a list of local leads with weak websites." },
  { n: "2", title: "Spotting Bad Websites with AI", desc: "Audit and score leads objectively." },
  { n: "3", title: "Building Real Websites with AI Coding Tools", desc: "Claude Code/Codex → real coded site → GitHub → Vercel. (The core module.)", highlight: true },
  { n: "4", title: "Packaging & Pricing", desc: "A clear offer and a price you can say out loud." },
  { n: "5", title: "Landing Your First Client", desc: "Respectful, demo-first outreach that books calls." },
  { n: "6", title: "Closing, Delivering & Getting Paid", desc: "From proposal to payment to handover." },
  { n: "7", title: "Scaling to a Real Income", desc: "Referrals, recurring care plans, and systems." },
  { n: "8", title: "Simple AI-Assisted Lead Management System", desc: "A no-code Airtable lead system you can upsell." },
];

// Community benefits (from the Skool offer page asset)
export const communityBenefits = [
  { icon: "📚", title: "The full course", desc: "All 9 modules, in order, delivered inside Skool." },
  { icon: "🤝", title: "Community support", desc: "Beginners and builders helping each other daily." },
  { icon: "🎥", title: "Weekly live Q&A", desc: "Bring real roadblocks and get unstuck in real time." },
  { icon: "✅", title: "Student accountability", desc: "Check-ins and wins so you actually finish." },
  { icon: "🆘", title: "Technical help channels", desc: "Claude Code, Codex, GitHub, Vercel, Airtable & outreach." },
  { icon: "🔄", title: "Updates & new prompts", desc: "The course and prompt library stay current as tools evolve." },
];

// Pricing the STUDENT will charge their clients (from pricing-packages.md).
// Clearly framed as what students learn to sell — not a course price claim.
export const servicePackages = [
  {
    name: "Website Only",
    price: "$500–$1,000",
    note: "one-time",
    features: [
      "Real coded, mobile-friendly site",
      "Deployed live on Vercel",
      "Contact / quote form",
      "Basic SEO setup",
      "Set number of revisions",
    ],
  },
  {
    name: "Website + Lead System",
    price: "$1,200–$2,000",
    note: "one-time",
    popular: true,
    features: [
      "Everything in Website Only",
      "Simple AI-assisted lead system (Airtable)",
      "Website form connected to capture leads",
      "AI summary, priority & draft-reply setup",
      "Short setup walkthrough",
    ],
  },
  {
    name: "+ Monthly Support",
    price: "$99–$199",
    note: "per month",
    features: [
      "Hosting & deployment upkeep",
      "Small content tweaks",
      "Keeps the lead system running",
      "Monthly check-in",
      "Recurring income for you",
    ],
  },
];

// FAQ (from sales-page.md)
export const faqs = [
  { q: "Do I need to know how to code?", a: "No. You describe what you want in plain English and AI coding tools write the code. You'll learn everything from scratch." },
  { q: "Mac or Windows?", a: "Both are fully supported, with separate step-by-step instructions for each." },
  { q: "How long until I get a client?", a: "That depends on your effort and follow-through. The course gives you the system and a 30-day action plan — your outreach and consistency drive the outcome. We don't promise specific results or income." },
  { q: "Do I need expensive software?", a: "No. You'll use free accounts (GitHub, Vercel, Airtable) and an AI coding tool. Costs are minimal to start." },
  { q: "Where is the course hosted?", a: "The full course and community are hosted and delivered inside Skool. This funnel is a real coded website built with AI and deployed on Vercel — the front door to the community." },
  { q: "Is the lead system 'custom software'?", a: "No — and that's intentional. It's a simple, no-code AI-assisted lead system built in Airtable. A coded-CRM path is included only as an optional advanced bonus for later." },
];
