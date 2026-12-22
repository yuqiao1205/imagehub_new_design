"use client";

import { useRef } from "react";
import BotanicalMark from "./BotanicalMark";

export default function CategoryDrawer({ categories, selected, onSelect }: { categories: { name: string; count: number }[]; selected: string; onSelect: (category: string) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const overflow = useRef("");
  const label = (name: string) => name === "all" ? "All Work" : name.charAt(0).toUpperCase() + name.slice(1);
  const open = () => {
    if (!dialog.current || dialog.current.open) return;
    overflow.current = document.body.style.overflow;
    dialog.current.showModal();
    document.body.style.overflow = "hidden";
  };
  return (
    <div className="gallery-mobile-categories">
      <button type="button" className="category-drawer-trigger" onClick={open} aria-haspopup="dialog"><svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M4 6h16M7 12h10M10 18h4" /></svg><span>Categories</span><strong>{label(selected)}</strong><span aria-hidden="true">→</span></button>
      <dialog ref={dialog} className="category-drawer" aria-labelledby="category-drawer-title" onClose={() => { document.body.style.overflow = overflow.current; }} onClick={event => { if (event.target === event.currentTarget) { const bounds = event.currentTarget.getBoundingClientRect(); if (event.clientX > bounds.right || event.clientX < bounds.left) dialog.current?.close(); } }}>
        <header className="category-drawer-header"><BotanicalMark className="category-drawer-mark" /><button type="button" autoFocus aria-label="Close categories" onClick={() => dialog.current?.close()}>✕ <span>Close</span></button></header>
        <div className="category-drawer-intro"><p className="studio-eyebrow">FIND YOUR LITTLE WONDER</p><h2 id="category-drawer-title">Explore By Category</h2><p>Follow your curiosity. Choose a collection to explore.</p></div>
        <div className="category-drawer-options" role="group" aria-label="Choose artwork category">{categories.map(({ name, count }) => <button type="button" key={name} aria-pressed={selected === name} onClick={() => { onSelect(name); dialog.current?.close(); }}><span>{label(name)}</span><span className="category-drawer-count">{count}</span><span aria-hidden="true">{selected === name ? "✓" : "→"}</span></button>)}</div>
        <p className="category-drawer-note">A little color. A world of possibilities.</p>
      </dialog>
    </div>
  );
}
