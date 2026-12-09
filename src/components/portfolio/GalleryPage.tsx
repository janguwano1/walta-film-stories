import { useState } from 'react';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { photos, type GalleryPhoto } from './data';
import '@/styles/gallery.css';

type GalleryCategory = 'All' | GalleryPhoto['category'];
const categories: GalleryCategory[] = ['All', ...Array.from(new Set(photos.map(p => p.category)))];

export function GalleryPage() {
  const [category, setCategory] = useState<GalleryCategory>('All');
  const [index, setIndex] = useState<number | null>(null);
  const filtered = photos.filter(p => category === 'All' || p.category === category);
  const active = index === null ? undefined : filtered[index];
  const step = (d: number) => { if (index !== null) setIndex((index + d + filtered.length) % filtered.length); };
  const cover = photos.find(p => p.feature) ?? photos[0];

  return (
    <main className="gx">
      <section className="gx-hero" aria-labelledby="gallery-title">
        {cover && <img src={cover.src} alt="" fetchPriority="high" />}
        <div className="gx-hero-copy">
          <p className="gx-eyebrow">Through the lens</p>
          <h1 id="gallery-title">GALLERY</h1>
          <p className="gx-lead">On set, on screen and behind the scenes — moments from the films of Walta Gabriel Busulwa.</p>
          <Button className="gx-btn" onClick={() => { setCategory('All'); setIndex(0); }}>VIEW PHOTOS <Expand /></Button>
        </div>
      </section>

      <section className="gx-body" aria-label="Photographs">
        <div className="gx-bar">
          <div className="gx-tabs" aria-label="Gallery categories">
            {categories.map(c => (
              <Button key={c} variant="ghost" className="gx-tab" aria-pressed={category === c} onClick={() => { setCategory(c); setIndex(null); }}>
                {c.toUpperCase()}
              </Button>
            ))}
          </div>
          <span className="gx-count">{filtered.length} PHOTOGRAPHS</span>
        </div>

        <div className="gx-grid">
          {filtered.map((p, i) => (
            <Button key={p.src} variant="ghost" className={`gx-tile${p.wide ? ' is-wide' : ''}`} onClick={() => setIndex(i)} aria-label={`View ${p.title}`}>
              <img src={p.src} alt={p.title} loading="lazy" />
              <span className="gx-caption"><small>{p.category.toUpperCase()}</small><b>{p.title}</b></span>
            </Button>
          ))}
        </div>
        <p className="gx-note">Production photographs and press moments from the films of Walta Gabriel Busulwa.</p>
      </section>

      <Dialog open={active !== undefined} onOpenChange={o => { if (!o) setIndex(null); }}>
        <DialogContent className="gx-viewer" onKeyDown={e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}>
          <DialogTitle>{active?.title}</DialogTitle>
          <DialogDescription>{active?.category} · Walta Gabriel Busulwa</DialogDescription>
          {active && <img src={active.src} alt={active.title} />}
          <div className="gx-controls">
            <Button variant="ghost" className="gx-arrow" aria-label="Previous photograph" onClick={() => step(-1)}><ChevronLeft /></Button>
            <p>{index === null ? 0 : index + 1} / {filtered.length}</p>
            <Button variant="ghost" className="gx-arrow" aria-label="Next photograph" onClick={() => step(1)}><ChevronRight /></Button>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
}
