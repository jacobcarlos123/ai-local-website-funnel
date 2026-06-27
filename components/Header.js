import Link from "next/link";
import { siteConfig } from "../lib/config";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand">
          {siteConfig.brand}
        </Link>
        <nav className="header-nav">
          <Link href="/offer">The Course</Link>
          <a href={siteConfig.skoolUrl} target="_blank" rel="noopener noreferrer">
            Skool
          </a>
        </nav>
      </div>
    </header>
  );
}
