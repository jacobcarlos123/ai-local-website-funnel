import Link from "next/link";

// Reusable call-to-action button.
// Props:
//   href     - where it links (internal path or external URL)
//   variant  - "primary" (default) or "secondary"
//   external - true to open in a new tab (use for Skool links)
export default function CTAButton({ href, children, variant = "primary", external = false }) {
  const className = `btn btn-${variant}`;

  if (external) {
    return (
      <a className={className} href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Link className={className} href={href}>
      {children}
    </Link>
  );
}
