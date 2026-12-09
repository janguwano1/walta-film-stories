import { useEffect, useState } from 'react';
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { ArrowUpRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { films, upcoming, pageMeta, profileUrl } from '@/components/portfolio/data';
import { HeroSlide, type HeroSlideItem } from '@/components/portfolio/HeroSlide';
import { filmArt } from '@/components/portfolio/filmArt';
import { BuyFilmDialog } from '@/components/portfolio/BuyFilmDialog';
import '@/styles/films.css';

export const Route = createFileRoute('/projects')({
  head: () => pageMeta('Films & Projects', 'Discover Walta Gabriel Busulwa’s upcoming films and browse his documentary and fiction filmography.'),
  component: Projects,
});

type Entry = {
  title: string;
  category: 'Documentary' | 'Fiction' | 'Upcoming';
  label: string;
  kicker: string;
  meta: string;
  year: string;
  credit?: string;
  description: string;
  tone: string;
  link: string;
};

const entries: Entry[] = [
  ...films.map(f => ({
    title: f.title,
    category: f.type as Entry['category'],
    label: f.type.toUpperCase(),
    kicker: `${f.type.toUpperCase()} · ${f.year}`,
    meta: `${f.year} · ${f.type}`,
    year: f.year,
    credit: f.credit,
    description: f.description,
    tone: f.tone,
    link: profileUrl,
  })),
  ...upcoming.map((u, i) => ({
    title: u.title,
    category: 'Upcoming' as const,
    label: 'UPCOMING',
    kicker: i === 0 ? 'UPCOMING · IN DEVELOPMENT' : 'UPCOMING · RELEASE TO BE ANNOUNCED',
    meta: u.type,
    year: 'SOON',
    description: u.description,
    tone: i === 0 ? 'zona' : 'disco',
    link: i === 0 ? 'https://filmtalentacademy.com/gabriel-walta-busulwa/' : profileUrl,
  })),
];

const slides: HeroSlideItem[] = entries.map(e => ({
  title: e.title,
  kicker: e.kicker,
  description: e.description,
  tone: e.tone,
}));

const categories = ['All', 'Documentary', 'Fiction', 'Upcoming'] as const;

function Projects() {
  const [filter, setFilter] = useState<(typeof categories)[number]>('All');
  const [active, setActive] = useState<Entry | null>(null);
  const [buying, setBuying] = useState<Entry | null>(null);
  const [columns, setColumns] = useState(4);
  const navigate = useNavigate();
  const openFilm = (e: Entry) => navigate({ to: '/films/$slug', params: { slug: e.tone } });
  const visible = entries.filter(e => filter === 'All' || e.category === filter);

  useEffect(() => {
    const measure = () => setColumns(window.innerWidth <= 700 ? 2 : 4);
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const remainder = visible.length % columns;
  const lastRowStart = Math.max(0, visible.length - (remainder === 0 ? columns : remainder));

  return (
    <main className="films-page">
      <HeroSlide slides={slides} onOpen={i => { const e = entries[i]; if (e) openFilm(e); }} heading={<div className="films-masthead"><h1><span>WALTADOCS</span> · FILMS & PROJECTS</h1></div>} />

      <section className="film-collection" aria-labelledby="film-collection-title">
        <div className="section-top">
          <h2 id="film-collection-title">Explore our movies</h2>
          <div className="filter-tabs" aria-label="Film categories">
            {categories.map(c => (
              <Button key={c} variant="ghost" className="filter-tab" aria-pressed={filter === c} onClick={() => setFilter(c)}>
                {c.toUpperCase()}
              </Button>
            ))}
          </div>
        </div>

        <div className="film-grid">
          {visible.map((e, i) => (
            <article key={e.title} className={i >= lastRowStart ? 'film-item is-last-row' : 'film-item'}>
              <div className="film-preview">
              <Button className={`film-poster poster-${e.tone}`} aria-label={`View ${e.title}`} onClick={() => openFilm(e)}>
                <img className="film-poster-img" src={filmArt[e.tone]} alt="" loading="lazy" />
              </Button>
              <div className="film-preview-details">
                <div className="film-preview-meta"><span>{e.category} · {e.year === 'SOON' ? 'Upcoming' : e.year}</span>
                  <Button className="film-watch" onClick={() => setBuying(e)} aria-label={`Watch ${e.title}`}>
                    <Play aria-hidden="true" /> WATCH
                  </Button>
                </div>
                <p>{e.description}</p>
              </div>
              </div>
              <h3>{e.title}</h3>
              <p>{e.meta}</p>
            </article>
          ))}
        </div>
      </section>

      <Dialog open={active !== null} onOpenChange={o => { if (!o) setActive(null); }}>
        <DialogContent className="dialog-panel">
          <div className="film-dialog-art" aria-hidden="true"><img src={filmArt[active?.tone ?? 'taxi']} alt="" /></div>
          <DialogTitle>{active?.title}</DialogTitle>
          <DialogDescription>{active?.meta}</DialogDescription>
          <p>{active?.description}</p>
          {active?.credit && <p>{active.credit}</p>}
          {active && <Button asChild className="portfolio-button">
            <Link to="/films/$slug" params={{ slug: active.tone }}>OPEN FILM PAGE <Play /></Link>
          </Button>}
          <Button asChild variant="outline">
            <a href={active?.link} target="_blank" rel="noreferrer">OFFICIAL PROJECT PROFILE <ArrowUpRight /></a>
          </Button>
          <Button asChild variant="outline">
            <Link to="/contact">SCREENING & COLLABORATION ENQUIRIES</Link>
          </Button>
        </DialogContent>
      </Dialog>
      <BuyFilmDialog film={buying} onClose={() => setBuying(null)} />
    </main>
  );
}
