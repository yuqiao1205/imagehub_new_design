"use client";

/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import StudioShell from "./components/StudioShell";
import { galleryItems } from "./data";

// Pagination config
const ITEMS_PER_PAGE = 12;

export default function Home() {
  const [sortBy, setSortBy] = useState('random');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState('asc');
  const [randomSeed, setRandomSeed] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Infinite scroll state
  const [displayedCount, setDisplayedCount] = useState(ITEMS_PER_PAGE);
  const [isLoading, setIsLoading] = useState(false);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Re-seed *after* initial render to avoid SSR/client hydration mismatch.
    const t = window.setTimeout(() => {
      setRandomSeed(Date.now());
    }, 0);
    return () => window.clearTimeout(t);
  }, []);

  const seededRandom = (seed: number) => {
    // mulberry32 PRNG
    return () => {
      let t = (seed += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  const categories = Array.from(new Set(galleryItems.map(item => item.category).filter(cat => cat !== undefined))).sort();

  const sortedItems = useMemo(() => {
    let items = [...galleryItems];
    
    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      items = items.filter(item => {
        const tagMatch = item.tag?.toLowerCase().includes(query);
        const altMatch = item.alt.toLowerCase().includes(query);
        const categoryMatch = item.category?.toLowerCase().includes(query);
        return tagMatch || altMatch || categoryMatch;
      });
    }
    
    if (selectedCategory !== 'all') {
      items = items.filter(item => item.category === selectedCategory);
    }
    if (sortBy === 'time') {
      return items.sort((a, b) => sortOrder === 'asc' ? new Date(a.createtime).getTime() - new Date(b.createtime).getTime() : new Date(b.createtime).getTime() - new Date(a.createtime).getTime());
    }
    const rand = seededRandom(randomSeed);
    // Fisher–Yates uses a fixed sequence of random draws across JS engines.
    // A random sort comparator can produce different SSR and client orders.
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  }, [sortBy, selectedCategory, sortOrder, randomSeed, searchQuery]);

  // Get currently displayed items
  const displayedItems = sortedItems.slice(0, displayedCount);

  // IntersectionObserver for infinite scroll
  const loadMoreItems = useCallback(() => {
    if (isLoading || displayedCount >= sortedItems.length) return;
    
    setIsLoading(true);
    // Simulate loading delay for smooth experience
    setTimeout(() => {
      setDisplayedCount(prev => Math.min(prev + ITEMS_PER_PAGE, sortedItems.length));
      setIsLoading(false);
    }, 150);
  }, [isLoading, displayedCount, sortedItems.length]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && displayedCount < sortedItems.length) {
          loadMoreItems();
        }
      },
      {
        root: null,
        rootMargin: '200px', // Load before reaching bottom
        threshold: 0.1
      }
    );

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => observer.disconnect();
  }, [loadMoreItems, displayedCount, sortedItems.length]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setDisplayedCount(ITEMS_PER_PAGE);
  };

  return (
    <StudioShell active="gallery">
      <section className="gallery-intro">
        <div><p className="studio-eyebrow">A LIVING COLLECTION / BY LAUREN</p><h1>Little stories.<br /><em>In living color.</em></h1></div>
        <div className="gallery-intro-note"><span className="gallery-flower" aria-hidden="true">✳</span><p>Hand-drawn worlds, playful details, and a little everyday wonder. A collection that keeps on growing.</p><Link href="/about">Meet the artist <span aria-hidden="true">↗</span></Link></div>
      </section>
      <section id="gallery" aria-labelledby="gallery-heading" className="gallery-collection">
        <div className="gallery-heading-row"><div><span className="studio-eyebrow">THE GALLERY</span><h2 id="gallery-heading">A world to wander.</h2></div><span className="gallery-total">{galleryItems.length} little stories & counting</span></div>
        <div className="gallery-tools">
          <div className="gallery-categories" role="group" aria-label="Filter by category">
            {['all', ...categories].map(category => <button key={category} type="button" aria-pressed={selectedCategory === category} onClick={() => { setSelectedCategory(category); setDisplayedCount(ITEMS_PER_PAGE); }}>{category === 'all' ? 'All work' : category.charAt(0).toUpperCase() + category.slice(1)}</button>)}
          </div>
          <div className="gallery-search-sort">
            <div className="gallery-search"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></svg><input aria-label="Search artworks" placeholder="Find a little wonder…" value={searchQuery} onChange={e => { setSearchQuery(e.target.value); setDisplayedCount(ITEMS_PER_PAGE); }} />{searchQuery && <button type="button" aria-label="Clear search" onClick={() => { setSearchQuery(''); setDisplayedCount(ITEMS_PER_PAGE); }}>×</button>}</div>
            <label className="gallery-sort"><span>Sort</span><select aria-label="Sort artworks" value={sortBy === 'random' ? 'random' : sortOrder} onChange={e => { const value = e.target.value; setSortBy(value === 'random' ? 'random' : 'time'); setSortOrder(value === 'random' ? 'asc' : value); if (value === 'random') setRandomSeed(Date.now()); setDisplayedCount(ITEMS_PER_PAGE); }}><option value="random">A little surprise</option><option value="desc">Newest first</option><option value="asc">Oldest first</option></select></label>
          </div>
        </div>
        <div className="gallery-results-line" role="status"><span>{sortedItems.length} {sortedItems.length === 1 ? 'artwork' : 'artworks'}{searchQuery ? ` matching “${searchQuery}”` : selectedCategory !== 'all' ? ` in ${selectedCategory}` : ' to explore'}</span>{(searchQuery || selectedCategory !== 'all') ? <button type="button" onClick={resetFilters}>Clear filters ↺</button> : <span>Take your time. Find a favorite.</span>}</div>
        {displayedItems.length === 0 ? <div className="gallery-empty"><span aria-hidden="true">✳</span><h3>No little stories here yet.</h3><p>Try another word or explore the whole collection.</p><button type="button" className="studio-button" onClick={resetFilters}>View all work ↗</button></div> : <div className="gallery-masonry">{displayedItems.map(item => <Link className="gallery-card" key={item.id} href={`/gallery/${item.id}`}><figure><div className="gallery-image" style={{ aspectRatio: item.ratio }}><img src={item.thumbSrc ?? item.src} alt={item.alt} loading="lazy" style={{ objectFit: item.objectFit ?? 'cover' }} /><span className="gallery-view" aria-hidden="true">Explore artwork ↗</span></div><figcaption><div><h3>{item.alt}</h3><p>{item.category ?? 'Artwork'}{item.tag ? ` / ${item.tag}` : ''}</p></div><span aria-hidden="true">↗</span></figcaption></figure></Link>)}</div>}
        <div ref={loadMoreRef} className="gallery-load">{displayedCount < sortedItems.length ? <button type="button" onClick={loadMoreItems} disabled={isLoading}>{isLoading ? 'Finding more stories…' : 'More little stories ↓'}</button> : sortedItems.length > 0 ? <p>You’ve wandered through all {sortedItems.length} artworks. Thanks for being here.</p> : null}</div>
      </section>
      <section className="gallery-endnote"><span className="studio-eyebrow">FROM A LITTLE IDEA TO SOMETHING SPECIAL</span><h2>Let’s add a little <em>color.</em></h2><Link href="/contact" className="studio-button">Make something together <span aria-hidden="true">↗</span></Link></section>
    </StudioShell>
  );
}
