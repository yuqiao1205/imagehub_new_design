"use client";

import Link from "next/link";
import { useRef, useState } from "react";

type ActivePage = "gallery" | "about" | "contact";
const links = [{ id: "gallery", href: "/", label: "Gallery" }, { id: "about", href: "/about", label: "About" }, { id: "contact", href: "/contact", label: "Contact" }];

export default function StudioNavigation({ active }: { active: ActivePage }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <div className="studio-navigation" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }} onKeyDown={event => { if (event.key === "Escape" && open) { setOpen(false); toggle.current?.focus(); } }}>
      <button ref={toggle} type="button" className="studio-menu-toggle" aria-expanded={open} aria-controls="studio-main-navigation" aria-label={open ? "Close navigation menu" : "Open navigation menu"} onClick={() => setOpen(!open)}>
        <span>{open ? "Close" : "Menu"}</span><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d={open ? "M6 6l12 12M18 6 6 18" : "M4 6h16M4 12h16M4 18h16"} /></svg>
      </button>
      <nav id="studio-main-navigation" aria-label="Main navigation" className={`studio-nav${open ? " studio-nav-open" : ""}`}>
        {links.map(link => <Link key={link.id} href={link.href} aria-current={active === link.id ? "page" : undefined} onClick={() => setOpen(false)}>{link.label}<span className="studio-mobile-arrow" aria-hidden="true">↗</span></Link>)}
      </nav>
    </div>
  );
}
