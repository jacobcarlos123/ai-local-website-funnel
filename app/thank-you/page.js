import CTAButton from "../../components/CTAButton";
import { communityBenefits } from "../../lib/content";
import { siteConfig } from "../../lib/config";

export const metadata = {
  title: "Thank You — Your Checklist Is On Its Way",
};

// PAGE 2 — Thank-You Page
// Copy sourced from assets/funnel-and-skool-pages.md (Page 2).
export default function ThankYouPage() {
  return (
    <>
      <section className="hero">
        <div className="container center narrow">
          <h1>🎉 Your Checklist Is On Its Way!</h1>
          <p className="lead">
            Check your inbox for <strong>The 7-Point Local Website Audit Checklist</strong> (give it
            a minute — and peek in spam/promotions just in case).
          </p>
          {/* PLACEHOLDER: checklistDownloadUrl is set in lib/config.js */}
          <div className="btn-row">
            <CTAButton href={siteConfig.checklistDownloadUrl} external>
              Download the Free Checklist
            </CTAButton>
          </div>
          <p className="form-microcopy">
            <span className="placeholder-tag">Placeholder</span> &nbsp;Link set in{" "}
            <code>lib/config.js</code> → <code>checklistDownloadUrl</code>
          </p>
        </div>
      </section>

      {/* Introduce Skool */}
      <section>
        <div className="container">
          <div className="center narrow">
            <p className="eyebrow">Want to go further?</p>
            <h2>The Full Course Lives Inside Our Skool Community</h2>
            <p className="lead">
              Learn to build and sell real AI-coded websites, get your questions answered, and stay
              accountable with other beginners doing the exact same thing.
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

          <div className="btn-row" style={{ marginTop: "2rem" }}>
            <CTAButton href={siteConfig.skoolUrl} external>
              Join the Skool Waitlist
            </CTAButton>
            <CTAButton href="/offer" variant="secondary">
              See What&apos;s Inside
            </CTAButton>
          </div>
          <p className="form-microcopy">
            <span className="placeholder-tag">Placeholder</span> &nbsp;Skool link set in{" "}
            <code>lib/config.js</code> → <code>skoolUrl</code>
          </p>
        </div>
      </section>

      <section className="center">
        <div className="container narrow">
          <p className="note">
            No hype here. We teach the system and support you while you do the work — no fake
            results or income promises.
          </p>
        </div>
      </section>
    </>
  );
}
