import EmailCaptureForm from "../components/EmailCaptureForm";
import { checklistPoints } from "../lib/content";

// PAGE 1 — Home / Lead Magnet Landing Page
// Copy sourced from assets/lead-magnet-website-audit-checklist.md
// and assets/funnel-and-skool-pages.md (Page 1).
export default function HomePage() {
  return (
    <>
      {/* Hero + email capture */}
      <section className="hero">
        <div className="container center">
          <p className="eyebrow">Free Download</p>
          <h1 className="narrow">Is a Local Business Website Costing Them Customers?</h1>
          <p className="lead narrow">
            Grab the free <strong>7-Point Local Website Audit Checklist</strong> and learn to spot
            exactly what&apos;s wrong with any local business website — the first skill behind
            building and selling websites as a service.
          </p>
          <div className="form-wrap" style={{ marginTop: "1.75rem" }}>
            <EmailCaptureForm />
          </div>
        </div>
      </section>

      {/* What the checklist covers */}
      <section>
        <div className="container">
          <div className="center narrow">
            <h2>What the Checklist Helps You Spot</h2>
            <p className="lead">
              Open any local website on a phone and a computer, then check these 7 points.
            </p>
          </div>
          <div className="grid grid-3" style={{ marginTop: "2rem" }}>
            {checklistPoints.map((p) => (
              <div className="card" key={p.title}>
                <div className="icon">{p.icon}</div>
                <h4>{p.title}</h4>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
          <p className="note" style={{ marginTop: "1.5rem" }}>
            Honesty note: trust signals only help if they&apos;re real. The course never teaches
            anyone to invent reviews, awards, or guarantees.
          </p>
        </div>
      </section>

      {/* Where this leads — the full course */}
      <section className="section-soft">
        <div className="container narrow center">
          <p className="eyebrow">Where This Leads</p>
          <h2>The Checklist Is Step One. Here&apos;s the Whole System.</h2>
          <p className="lead">Inside the full course (hosted in Skool) you&apos;ll learn to:</p>
          <div className="grid grid-2" style={{ marginTop: "1.5rem", textAlign: "left" }}>
            <div className="card">
              <h4>🔎 Find local businesses with weak websites</h4>
              <p>Use AI to build a list of real local leads worth helping.</p>
            </div>
            <div className="card">
              <h4>💻 Build real coded websites with AI</h4>
              <p>Use Claude Code / Codex to generate real websites — no experience needed.</p>
            </div>
            <div className="card">
              <h4>🚀 Deploy live with GitHub &amp; Vercel</h4>
              <p>Push your project to GitHub and put it on the internet on Vercel.</p>
            </div>
            <div className="card">
              <h4>🗂️ Upsell a simple AI-assisted lead system</h4>
              <p>Add a no-code lead system in Airtable to charge more (not custom software).</p>
            </div>
          </div>
          <p style={{ marginTop: "1.5rem" }}>
            Then you&apos;ll learn respectful outreach to <strong>work toward your first client</strong>.
          </p>
        </div>
      </section>

      {/* Positioning line */}
      <section className="center">
        <div className="container narrow">
          <p className="note">
            This funnel is a real coded website built with AI, deployed on Vercel, and connected to
            a course &amp; community hosted in Skool.
          </p>
        </div>
      </section>
    </>
  );
}
