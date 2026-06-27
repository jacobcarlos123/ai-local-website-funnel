import CTAButton from "../../components/CTAButton";
import ModuleList from "../../components/ModuleList";
import OfferCard from "../../components/OfferCard";
import FAQ from "../../components/FAQ";
import { communityBenefits, servicePackages } from "../../lib/content";
import { siteConfig } from "../../lib/config";

export const metadata = {
  title: "The Course — Build & Sell AI-Coded Local Websites (in Skool)",
};

// PAGE 3 — Skool Offer / Sales Page
// Copy sourced from assets/sales-page.md, assets/pricing-packages.md,
// and assets/funnel-and-skool-pages.md (Page 3).
export default function OfferPage() {
  return (
    <>
      <section className="hero">
        <div className="container center narrow">
          <p className="eyebrow">Hosted in Skool</p>
          <h1>Build &amp; Sell Real AI-Coded Websites — With a Community Behind You</h1>
          <p className="lead">
            The full course and community are hosted inside <strong>Skool</strong>: step-by-step
            modules, weekly live support, and help channels for every tool you&apos;ll use.
          </p>
          <div className="btn-row">
            <CTAButton href={siteConfig.skoolUrl} external>
              Join the Skool Waitlist
            </CTAButton>
            <CTAButton href="/" variant="secondary">
              Get the Free Checklist First
            </CTAButton>
          </div>
        </div>
      </section>

      {/* Course modules */}
      <section>
        <div className="container">
          <div className="center narrow">
            <p className="eyebrow">The Course</p>
            <h2>9 Step-by-Step Modules, Delivered Inside Skool</h2>
            <p className="lead">From finding leads to landing your first client — in order.</p>
          </div>
          <div style={{ marginTop: "2rem" }}>
            <ModuleList />
          </div>
        </div>
      </section>

      {/* Community benefits */}
      <section className="section-soft">
        <div className="container">
          <div className="center narrow">
            <p className="eyebrow">The Community</p>
            <h2>Why a Community Beats a Lonely Video Course</h2>
            <p className="lead">
              A pile of videos is easy to abandon. Skool keeps everything in one place and keeps you
              moving.
            </p>
          </div>
          <div className="grid grid-3" style={{ marginTop: "2rem" }}>
            {communityBenefits.map((b) => (
              <div className="card" key={b.title}>
                <div className="icon">{b.icon}</div>
                <h4>{b.title}</h4>
                <p>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What students learn to charge (service pricing) */}
      <section>
        <div className="container">
          <div className="center narrow">
            <p className="eyebrow">What You Learn to Sell</p>
            <h2>The Packages You&apos;ll Offer Local Businesses</h2>
            <p className="lead">
              Example beginner pricing taught in the course — what you charge clients, not the price
              of the course.
            </p>
          </div>
          <div className="offer-grid" style={{ marginTop: "2.25rem" }}>
            {servicePackages.map((p) => (
              <OfferCard key={p.name} {...p} />
            ))}
          </div>
          <p className="form-microcopy">
            Pricing is a starting range you adapt to your market as you build the skill.
          </p>
        </div>
      </section>

      {/* Ethics */}
      <section className="section-soft">
        <div className="container">
          <div className="center narrow">
            <p className="eyebrow">How We Operate</p>
            <h2>Honest by Design</h2>
          </div>
          <div className="ethics-box" style={{ marginTop: "1.5rem" }}>
            <p>We hold one standard across the whole community:</p>
            <ul>
              <li>❌ No fake testimonials</li>
              <li>❌ No fake income claims</li>
              <li>❌ No fake client results</li>
              <li>✅ Any demo work is clearly labeled as a demo</li>
              <li>✅ You only publish real information a client actually provides</li>
            </ul>
            <p style={{ marginTop: "1rem" }}>
              We can&apos;t promise you a specific income — what you earn depends on your effort.
              What we give you is the complete system, the skill, and a community that helps you do
              the work and <strong>work toward your first client</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <div className="container">
          <div className="center narrow">
            <p className="eyebrow">Questions</p>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div style={{ marginTop: "2rem" }}>
            <FAQ />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-accent center">
        <div className="container narrow">
          <h2>Ready to Build the Skill?</h2>
          <p className="lead">
            Join the community, follow the steps, and start building real coded websites.
          </p>
          <div className="btn-row">
            <CTAButton href={siteConfig.skoolUrl} external>
              Join the Skool Waitlist
            </CTAButton>
          </div>
          <p className="form-microcopy">
            <span className="placeholder-tag">Placeholder</span> &nbsp;Skool link set in{" "}
            <code>lib/config.js</code> → <code>skoolUrl</code>
          </p>
        </div>
      </section>
    </>
  );
}
