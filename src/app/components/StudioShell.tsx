import type { GalleryControls } from "./StudioNavigation";
import StudioNavigation from "./StudioNavigation";
import BotanicalMark from "./BotanicalMark";
import Link from "next/link";

export default function StudioShell({ active, children, galleryControls, headerSort }: { headerSort?: React.ReactNode; galleryControls?: GalleryControls; active: "gallery" | "about" | "contact"; children: React.ReactNode }) {
  return (
    <div className="studio-page">
      <header className="studio-header">
        <Link href="/" className="studio-brand"><BotanicalMark className="studio-mark" /><span>Lauren’s<span className="studio-brand-sub">ART & EVERYDAY WONDER</span></span></Link>
        <StudioNavigation active={active} controls={galleryControls} />
        {headerSort && <div className="studio-header-sort">{headerSort}</div>}
      </header>
      <main>{children}</main>
      <footer className="studio-footer"><span>A little color goes a long way.</span><Link href="/">Back to the gallery ↗</Link><span>Lauren’s Art Gallery</span></footer>
    </div>
  );
}
