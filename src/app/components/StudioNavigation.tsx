"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import BotanicalMark from "./BotanicalMark";
import { galleryItems } from "../data";

export type GalleryControls = { category: string; query: string; onCategory: (value: string) => void; onSearch: (value: string) => void; onReset: () => void };
type ActivePage = "gallery" | "about" | "contact";
const links = [{ id: "gallery", href: "/?sort=desc#gallery", label: "Gallery" }, { id: "about", href: "/about", label: "About" }, { id: "contact", href: "/contact", label: "Contact" }];
const categories = ['all', ...Array.from(new Set(galleryItems.map(item => item.category).filter((value): value is string => !!value))).sort()];

export default function StudioNavigation({ active, controls }: { active: ActivePage; controls?: GalleryControls }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const previousOverflow = useRef("");
  const [open, setOpen] = useState(false);
  const [categoryLevel, setCategoryLevel] = useState(false);
  const categoryBack = useRef<HTMLButtonElement>(null);
  const categoryTrigger = useRef<HTMLButtonElement>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchInput = useRef<HTMLInputElement>(null);
  const searchToggle = useRef<HTMLButtonElement>(null);
  const [draft, setDraft] = useState("");
  const close = () => dialog.current?.close();
  const show = () => {
    if (!dialog.current || dialog.current.open) return;
    setSearchOpen(false);
    setCategoryLevel(false);
    setDraft(controls?.query ?? '');
    previousOverflow.current = document.body.style.overflow;
    dialog.current.showModal();
    document.body.style.overflow = 'hidden';
    setOpen(true);
  };
  return (
    <div className="studio-navigation">
      <nav aria-label="Main navigation" className="studio-nav studio-desktop-nav">{links.map(link => <Link key={link.id} href={link.href} aria-current={active === link.id ? 'page' : undefined} onClick={() => { if (link.id === 'gallery') controls?.onReset(); }}>{link.label}</Link>)}</nav>
      <button type="button" className="studio-menu-toggle" aria-expanded={open} aria-controls="studio-menu-drawer" aria-haspopup="dialog" aria-label="Open navigation menu" onClick={show}><span>Menu</span><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M4 6h16M4 12h16M4 18h16" /></svg></button>
      <button ref={searchToggle} type="button" className="studio-search-toggle" aria-label={searchOpen ? "Close search" : "Open search"} aria-expanded={searchOpen} aria-controls="studio-header-search" onClick={() => { setSearchOpen(!searchOpen); if (!searchOpen) { setDraft(controls?.query ?? ''); requestAnimationFrame(() => searchInput.current?.focus()); } }}><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></svg></button>
      <form id="studio-header-search" className="studio-header-search" hidden={!searchOpen} action="/" method="get" onKeyDown={event => { if (event.key === 'Escape') { setSearchOpen(false); searchToggle.current?.focus(); } }} onSubmit={event => { if (controls) { event.preventDefault(); controls.onSearch(draft); setSearchOpen(false); searchToggle.current?.focus(); document.getElementById('gallery')?.scrollIntoView({ block: 'start' }); } }}>
        <label htmlFor="header-artwork-search" className="studio-eyebrow">SEARCH THE GALLERY</label>
        <div><input ref={searchInput} id="header-artwork-search" name="q" type="search" placeholder="Find a little wonder…" value={draft} onChange={event => setDraft(event.target.value)} /><button type="submit">Search</button><button type="button" aria-label="Close search bar" onClick={() => { setSearchOpen(false); searchToggle.current?.focus(); }}>✕</button></div>
        <input type="hidden" name="category" value={controls?.category ?? 'all'} /><input type="hidden" name="sort" value="desc" />
      </form>
      <dialog id="studio-menu-drawer" ref={dialog} className="category-drawer studio-menu-drawer" aria-labelledby="studio-menu-title" onClose={() => { document.body.style.overflow = previousOverflow.current; setOpen(false); }} onClick={event => { if (event.target === event.currentTarget) { const bounds = event.currentTarget.getBoundingClientRect(); if (event.clientX > bounds.right || event.clientX < bounds.left) close(); } }}>
        <header className="category-drawer-header"><BotanicalMark className="category-drawer-mark" /><h2 id="studio-menu-title">Explore Lauren’s</h2><button type="button" autoFocus aria-label="Close navigation menu" onClick={close}>✕ <span>Close</span></button></header>
        <div hidden={categoryLevel}>
        <button ref={categoryTrigger} type="button" className="studio-category-level-trigger" aria-controls="drawer-category-level" onClick={() => { setCategoryLevel(true); requestAnimationFrame(() => categoryBack.current?.focus()); }}>
          <span className="studio-category-card-icon" aria-hidden="true"><svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg></span>
          <span className="studio-category-card-copy"><strong>Browse by Category</strong><span>Animals, flowers, landscapes &amp; more</span></span>
          <span className="studio-category-card-arrow" aria-hidden="true">→</span>
        </button>
        <nav className="studio-drawer-links" aria-label="Drawer navigation">{links.map(link => <Link key={link.id} href={link.href} aria-current={active === link.id ? 'page' : undefined} onClick={() => { if (link.id === 'gallery') controls?.onReset(); close(); }}>{link.label}<span aria-hidden="true">↗</span></Link>)}</nav>
        <form className="studio-drawer-search" action="/" method="get" onSubmit={event => { if (controls) { event.preventDefault(); controls.onSearch(draft); close(); } }}><label htmlFor="drawer-artwork-search" className="studio-eyebrow">FIND AN ARTWORK</label><div><input id="drawer-artwork-search" name="q" type="search" placeholder="Cats, flowers, little wonders…" value={draft} onChange={event => setDraft(event.target.value)} /><button type="submit" aria-label="Search artworks">→</button></div><input type="hidden" name="category" value={controls?.category ?? 'all'} /><input type="hidden" name="sort" value="desc" /></form>

        </div>
        <section id="drawer-category-level" hidden={!categoryLevel} aria-labelledby="drawer-category-heading">
        <button ref={categoryBack} type="button" className="studio-category-back" onClick={() => { setCategoryLevel(false); requestAnimationFrame(() => categoryTrigger.current?.focus()); }}>← Back to Menu</button>
        <h3 id="drawer-category-heading" className="studio-category-heading">Browse by Category</h3>
        <p className="studio-category-intro">Choose a collection to explore.</p>
        <div className="category-drawer-options" role="group" aria-label="Choose artwork category">{categories.map(name => {
          const label = name === 'all' ? 'All Work' : name.charAt(0).toUpperCase() + name.slice(1);
          const count = name === 'all' ? galleryItems.length : galleryItems.filter(item => item.category === name).length;
          const content = <><span>{label}</span><span className="category-drawer-count">{count}</span><span aria-hidden="true">{controls?.category === name ? '✓' : '→'}</span></>;
          return controls ? <button key={name} type="button" aria-pressed={controls.category === name} onClick={() => { controls.onCategory(name); close(); }}>{content}</button> : <Link key={name} href={`/?category=${name}&sort=desc#gallery`} onClick={close}>{content}</Link>;
        })}</div>
        </section>
        <p className="category-drawer-note">A little color. A world of possibilities.</p>
      </dialog>
    </div>
  );
}
