import { siteConfig } from "../lib/config";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p className="footer-brand">{siteConfig.brand}</p>
        <p className="footer-note">{siteConfig.disclaimer}</p>
        <p className="footer-ethics">
          We hold one standard: no fake testimonials, no fake income claims, no fake client
          results. Any demo examples are clearly labeled as demos.
        </p>
        <p className="footer-small">
          A real coded website built with AI, deployed on Vercel — the front door to a course &
          community hosted in Skool.
        </p>
      </div>
    </footer>
  );
}
