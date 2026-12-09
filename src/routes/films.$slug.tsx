import { useState } from 'react';
import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { ArrowLeft, Lock, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { films, upcoming, pageMeta } from '@/components/portfolio/data';
import { filmArt } from '@/components/portfolio/filmArt';
import { BuyFilmDialog } from '@/components/portfolio/BuyFilmDialog';
import '@/styles/films.css';

type Film = { slug: string; title: string; meta: string; description: string; credit?: string; tone: string; released: boolean };

const allFilms: Film[] = [
  ...films.map(f => ({ slug: f.tone, title: f.title, meta: `${f.year} · ${f.type}`, description: f.description, credit: f.credit, tone: f.tone, released: true })),
  ...upcoming.map((u, i) => ({ slug: i === 0 ? 'zona' : 'disco', title: u.title, meta: u.type, description: u.description, tone: i === 0 ? 'zona' : 'disco', released: false })),
];

export const Route = createFileRoute('/films/$slug')({
  loader: ({ params }) => {
    const film = allFilms.find(f => f.slug === params.slug);
    if (!film) throw notFound();
    return film;
  },
  head: ({ loaderData }) => loaderData
    ? pageMeta(loaderData.title, loaderData.description)
    : { meta: [{ title: 'Film not found' }, { name: 'robots', content: 'noindex' }] },
  notFoundComponent: () => (
    <main className="film-page"><h1>Film not found</h1><Link to="/projects">Back to films</Link></main>
  ),
  errorComponent: () => <main className="film-page"><h1>Something went wrong</h1></main>,
  component: FilmPage,
});

function FilmPage() {
  const film = Route.useLoaderData();
  const [buying, setBuying] = useState(false);
  return (
    <main className="film-page">
      <Link to="/projects" className="film-back"><ArrowLeft aria-hidden="true" /> ALL FILMS</Link>
      <div className="film-player" aria-label={`${film.title} player`}>
        <img src={filmArt[film.tone]} alt={`${film.title} poster`} />
        <div className="film-lock">
          <Lock aria-hidden="true" />
          <p>{film.released ? 'Buy this film to start watching.' : 'This film is not released yet.'}</p>
          {film.released && <Button className="portfolio-button" onClick={() => setBuying(true)}><Play aria-hidden="true" /> BUY TO WATCH</Button>}
        </div>
      </div>
      <section className="film-info">
        <h1>{film.title}</h1>
        <p className="film-info-meta">{film.meta}{film.credit ? ` · ${film.credit}` : ''}</p>
        <p>{film.description}</p>
      </section>
      <section className="film-more">
        <h2>MORE FILMS</h2>
        <div className="film-more-grid">
          {allFilms.filter(f => f.slug !== film.slug).map(f => (
            <Link key={f.slug} to="/films/$slug" params={{ slug: f.slug }}>
              <img src={filmArt[f.tone]} alt="" loading="lazy" /><span>{f.title}</span>
            </Link>
          ))}
        </div>
      </section>
      <BuyFilmDialog film={buying ? film : null} onClose={() => setBuying(false)} />
    </main>
  );
}
