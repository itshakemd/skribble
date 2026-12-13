import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

const coverImage = {
  url: "/assets/Library%20cover.png",
  width: 1280,
  height: 720,
  alt: "Skribble — Hand-drawn icons with a human touch.",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://skribble.itshakemd.com"),
  title: "Skribble — Small icons. Big character.",
  description: "A hand-drawn icon library for interfaces, presentations, and side projects.",
  openGraph: {
    images: [coverImage],
  },
  twitter: {
    card: "summary_large_image",
    images: [coverImage],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        {children}
        <footer className="site-footer">
          <div className="site-footer-brand">
            <strong>Skribble</strong>
            <span>Hand-drawn icons with a human touch.</span>
          </div>
          <nav className="site-footer-links" aria-label="Footer navigation">
            <Link href="/">Home</Link>
            <a href="/library">Icon library</a>
            <a href="https://github.com/itshakemd/skribble" target="_blank" rel="noreferrer">GitHub</a>
            <a className="site-footer-npm" href="https://www.npmjs.com/package/skribble" target="_blank" rel="noreferrer">NPM</a>
            <a href="https://itshakemd.com" target="_blank" rel="noreferrer">itshakemd.com</a>
            <span>© 2026 Skribble</span>
          </nav>
        </footer>
      </body>
    </html>
  );
}

