import { galleryItems } from './data';

export type GalleryView = { category: string; query: string; sort: string; seed: number };

export function readGalleryView(params: URLSearchParams): GalleryView {
  return {
    category: params.get('category') || 'all',
    query: params.get('q') || '',
    sort: ['asc', 'random'].includes(params.get('sort') || '') ? params.get('sort')! : 'desc',
    seed: Number(params.get('seed')) || 1,
  };
}

export function galleryViewQuery(view: GalleryView) {
  const params = new URLSearchParams();
  if (view.category !== 'all') params.set('category', view.category);
  if (view.query) params.set('q', view.query);
  params.set('sort', view.sort);
  if (view.sort === 'random') params.set('seed', String(view.seed));
  return `?${params.toString()}`;
}

export function selectGalleryItems(view: GalleryView) {
  const query = view.query.trim().toLowerCase();
  const items = galleryItems.filter(item =>
    (view.category === 'all' || item.category === view.category) &&
    (!query || [item.alt, item.tag, item.category].some(value => value?.toLowerCase().includes(query)))
  );
  if (view.sort !== 'random') {
    const dateValue = (date: string) => {
      const [year, month, day] = date.split('-').map(Number);
      return Date.UTC(year, month - 1, day);
    };
    return items.sort((a, b) => (dateValue(a.createtime) - dateValue(b.createtime)) * (view.sort === 'asc' ? 1 : -1));
  }
  let seed = view.seed;
  const random = () => {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}
