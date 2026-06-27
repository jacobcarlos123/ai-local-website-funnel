import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { siteConfig } from "../lib/config";

export const metadata = {
  title: `${siteConfig.brand} — Build & Sell AI-Coded Local Websites`,
  description:
    "Learn the system to find local businesses with weak websites, build real AI-coded websites (Claude Code/Codex, GitHub, Vercel), and work toward your first client. Free 7-Point Website Audit Checklist.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
