"use client";

/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import BotanicalMark from "./components/BotanicalMark";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { readGalleryView, selectGalleryItems, galleryViewQuery } from "./gallery-navigation";
import StudioShell from "./components/StudioShell";
import { galleryItems } from "./data";

export default function Home() {
  return <Suspense><GalleryHome /></Suspense>;
}

function GalleryHome() {
  const params = useSearchParams();
  const initial = readGalleryView(new URLSearchParams(params.toString()));
  const [sortBy, setSortBy] = useState(initial.sort === 'random' ? 'random' : 'time');
  const [selectedCategory, setSelectedCategory] = useState(initial.category);
  const [sortOrder, setSortOrder] = useState(initial.sort === 'asc' ? 'asc' : 'desc');
  const [randomSeed, setRandomSeed] = useState(initial.seed);
  const [searchQuery, setSearchQuery] = useState(initial.query);

  const categories = Array.from(new Set(galleryItems.map(item => item.category).filter((category): category is string => !!category))).sort();
  const view = { category: selectedCategory, query: searchQuery, sort: sortBy === 'random' ? 'random' : sortOrder, seed: randomSeed };
  const sortedItems = selectGalleryItems(view);
  const navigationQuery = galleryViewQuery(view);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
  };

  const sortControl = (
            <label className="gallery-sort-dropdown">
              <span className="gallery-sort-label">Sort by</span>
              <span className="gallery-sort-field">
                <select aria-label="Sort artworks" value={sortBy === 'random' ? 'random' : sortOrder} onChange={e => { const value = e.target.value; setSortBy(value === 'random' ? 'random' : 'time'); setSortOrder(value === 'asc' ? 'asc' : 'desc'); if (value === 'random') setRandomSeed(Date.now()); }}>
                  <option value="desc">Newest First</option>
                  <option value="asc">Oldest First</option>
                  <option value="random">Surprise Me</option>
                </select>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="m7 10 5 5 5-5" /></svg>
              </span>
            </label>
  );

  return (
    <StudioShell active="gallery" headerSort={sortControl} galleryControls={{ category: selectedCategory, query: searchQuery, onCategory: setSelectedCategory, onSearch: setSearchQuery, onReset: () => { resetFilters(); setSortBy('time'); setSortOrder('desc'); } }}>
      <section className="gallery-intro">
        <div><p className="studio-eyebrow">A LIVING COLLECTION / BY LAUREN</p><h1>Little stories.<br /><em>In living color.</em></h1></div>
        <div className="gallery-intro-note"><BotanicalMark className="gallery-flower" /><p>Hand-drawn worlds, playful details, and a little everyday wonder. A collection that keeps on growing.</p><Link href="/about">Meet the artist <span aria-hidden="true">↗</span></Link></div>
      </section>
      <section id="gallery" aria-labelledby="gallery-heading" className="gallery-collection">
        <div className="gallery-heading-row"><div><span className="studio-eyebrow">THE GALLERY</span><h2 id="gallery-heading">A world to wander.</h2></div><div className="gallery-heading-actions">{sortControl}<span className="gallery-total">{galleryItems.length} little stories & counting</span></div></div>
        <div className="gallery-tools">
          <div className="gallery-categories" role="group" aria-label="Filter by category">
            {['all', ...categories].map(category => <button key={category} type="button" aria-pressed={selectedCategory === category} onClick={() => setSelectedCategory(category)}>{category === 'all' ? 'All Work' : category.charAt(0).toUpperCase() + category.slice(1)}</button>)}
          </div>


          <div className="gallery-search-sort">
            <div className="gallery-search gallery-desktop-search"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></svg><input type="search" aria-label="Search artworks" placeholder="Find a little wonder…" value={searchQuery} onChange={event => setSearchQuery(event.target.value)} />{searchQuery && <button type="button" aria-label="Clear search" onClick={() => setSearchQuery('')}>×</button>}</div>


          </div>
        </div>
        <div className="gallery-results-line" role="status"><span>{sortedItems.length} {sortedItems.length === 1 ? 'artwork' : 'artworks'}{searchQuery ? ` matching “${searchQuery}”` : selectedCategory !== 'all' ? ` in ${selectedCategory}` : ' to explore'}</span>{(searchQuery || selectedCategory !== 'all') ? <button type="button" onClick={resetFilters}>Clear filters ↺</button> : <span>Take your time. Find a favorite.</span>}</div>
        {sortedItems.length === 0 ? <div className="gallery-empty"><BotanicalMark className="gallery-empty-mark" /><h3>No little stories here yet.</h3><p>Try another word or explore the whole collection.</p><button type="button" className="studio-button" onClick={resetFilters}>View all work ↗</button></div> : <div className="gallery-masonry">{sortedItems.map(item => <Link className="gallery-card" key={item.id} href={`/gallery/${item.id}${navigationQuery}`}><figure><div className="gallery-image" style={{ aspectRatio: item.ratio }}><img src={item.thumbSrc ?? item.src} alt={item.alt} loading="lazy" style={{ objectFit: item.objectFit ?? 'cover' }} /><span className="gallery-view" aria-hidden="true">Explore artwork ↗</span></div><figcaption><div><h3>{item.alt}</h3><p>{item.category ?? 'Artwork'}{item.tag ? ` / ${item.tag}` : ''}</p></div><span aria-hidden="true">↗</span></figcaption></figure></Link>)}</div>}

      </section>
      <section className="gallery-endnote"><span className="studio-eyebrow">FROM A LITTLE IDEA TO SOMETHING SPECIAL</span><h2>Let’s add a little <em>color.</em></h2><Link href="/contact" className="studio-button">Make something together <span aria-hidden="true">↗</span></Link></section>
    </StudioShell>
  );
}
