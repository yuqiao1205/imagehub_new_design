/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import BotanicalMark from "../../components/BotanicalMark";
import FullImageViewer from "../../components/FullImageViewer";
import StudioShell from "../../components/StudioShell";
import { galleryItems } from "../../data";
import { readGalleryView, selectGalleryItems, galleryViewQuery } from "../../gallery-navigation";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function ImagePage({ params, searchParams }: PageProps) {
  const { id } = await params;
  const item = galleryItems.find((item) => item.id === id);
  const rawParams = await searchParams;
  const queryParams = new URLSearchParams();
  for (const [key, value] of Object.entries(rawParams)) {
    if (typeof value === 'string') queryParams.set(key, value);
  }
  const view = readGalleryView(queryParams);
  const collection = selectGalleryItems(view);
  const navigationQuery = galleryViewQuery(view);
  const currentIndex = collection.findIndex(i => i.id === id);
  const prevItem = currentIndex > 0 ? collection[currentIndex - 1] : null;
  const nextItem = currentIndex >= 0 ? collection[currentIndex + 1] : null;

  if (!item) {
    notFound();
  }

  const [year, month, day] = item.createtime.split('-').map(Number);
  const displayDate = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(year, month - 1, day)));
  const backHref = `/${navigationQuery}#gallery`;

  return (
    <StudioShell active="gallery">
      <div className="artwork-topbar">
        <Link href={backHref} className="artwork-back"><span aria-hidden="true">←</span> Back To Gallery</Link>
        <span className="studio-eyebrow">{view.category === 'all' ? 'THE COLLECTION' : `${view.category.toUpperCase()} COLLECTION`}{currentIndex >= 0 && <span> / {String(currentIndex + 1).padStart(2, '0')} OF {collection.length}</span>}</span>
        <div className="artwork-stepper">
          {prevItem ? <Link href={`/gallery/${prevItem.id}${navigationQuery}`} aria-label={`Previous image: ${prevItem.alt}`}>← <span>Previous</span></Link> : <span aria-disabled="true">← <span>Previous</span></span>}
          {nextItem ? <Link href={`/gallery/${nextItem.id}${navigationQuery}`} aria-label={`Next image: ${nextItem.alt}`}><span>Next</span> →</Link> : <span aria-disabled="true"><span>Next</span> →</span>}
        </div>
      </div>
      <article className="artwork-layout">
        <div className="artwork-display">
          <div className="artwork-mat"><img src={item.src} alt={item.alt} width={Math.round(1000 * item.ratio)} height={1000} loading="eager" /></div>
          <div className="artwork-caption"><span>LAUREN’S ART GALLERY</span><FullImageViewer src={item.src} title={item.alt} /></div>
        </div>
        <div className="artwork-information">
          <p className="studio-eyebrow">A LITTLE STORY / {item.category ?? 'ARTWORK'}</p>
          <h1>{item.alt}</h1>
          <p className="artwork-byline"><BotanicalMark className="artwork-artist-mark" /> An artwork by <Link href="/about">Lauren</Link></p>
          {item.description && <div className="artwork-story"><span className="studio-eyebrow">BEHIND THE PIECE</span><p>{item.description}</p></div>}
          <dl className="artwork-facts"><div><dt>Created</dt><dd><time dateTime={`${year}-${String(month).padStart(2,'0')}-${String(day).padStart(2,'0')}`}>{displayDate}</time></dd></div>{item.category && <div><dt>Collection</dt><dd><Link href={`/?category=${encodeURIComponent(item.category)}&sort=desc#gallery`}>{item.category} ↗</Link></dd></div>}<div><dt>Artwork No.</dt><dd>{item.id.slice(1).padStart(3, '0')}</dd></div></dl>
          <div className="artwork-inquiry"><p>A little inspiration for your space?</p><Link href={`/contact`} className="studio-button">Let’s Talk About Art <span aria-hidden="true">↗</span></Link></div>
        </div>
      </article>
      <nav className="artwork-pagination" aria-label="Browse artworks">
        {prevItem ? <Link className="artwork-neighbor" href={`/gallery/${prevItem.id}${navigationQuery}`}><span aria-hidden="true">←</span><img src={prevItem.thumbSrc ?? prevItem.src} alt="" loading="lazy" /><div><p className="studio-eyebrow">PREVIOUS ARTWORK</p><h2>{prevItem.alt}</h2></div></Link> : <div className="artwork-boundary"><p className="studio-eyebrow">THE BEGINNING OF YOUR COLLECTION</p><Link href={backHref}>Keep Exploring The Gallery ↗</Link></div>}
        {nextItem ? <Link className="artwork-neighbor artwork-neighbor-next" href={`/gallery/${nextItem.id}${navigationQuery}`}><div><p className="studio-eyebrow">NEXT ARTWORK</p><h2>{nextItem.alt}</h2></div><img src={nextItem.thumbSrc ?? nextItem.src} alt="" loading="lazy" /><span aria-hidden="true">→</span></Link> : <div className="artwork-boundary"><p className="studio-eyebrow">YOU’VE REACHED THE LAST ARTWORK</p><Link href={backHref}>Explore A Little More ↗</Link></div>}
      </nav>
    </StudioShell>
  );
}

export async function generateStaticParams() {
  return galleryItems.map((item) => ({
    id: item.id,
  }));
}
