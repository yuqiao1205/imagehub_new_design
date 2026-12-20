import BotanicalMark from "./BotanicalMark";
import Link from "next/link";

export default function StudioShell({ active, children }: { active: "gallery" | "about" | "contact"; children: React.ReactNode }) {
  return (
    <div className="studio-page">
      <header className="studio-header">
        <Link href="/" className="studio-brand"><BotanicalMark className="studio-mark" /><span>Lauren’s<span className="studio-brand-sub">ART & EVERYDAY WONDER</span></span></Link>
        <nav aria-label="Main navigation" className="studio-nav">
          <Link href="/" aria-current={active === "gallery" ? "page" : undefined}>Gallery</Link>
          <Link href="/about" aria-current={active === "about" ? "page" : undefined}>About</Link>
          <Link href="/contact" aria-current={active === "contact" ? "page" : undefined}>Contact <span aria-hidden="true">↗</span></Link>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="studio-footer"><span>A little color goes a long way.</span><Link href="/">Back to the gallery ↗</Link><span>Lauren’s Art Gallery</span></footer>
    </div>
  );
}
