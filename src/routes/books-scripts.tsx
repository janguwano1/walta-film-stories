import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import "../styles/books.css";

const books = [1, 2, 3, 4];
const scripts = [1, 2, 3, 4];

export const Route = createFileRoute("/books-scripts")({
  head: () => ({
    meta: [
      { title: "Books & Scripts — Walta Doc Production" },
      { name: "description", content: "Books and screenplays by Walta Gabriel Busulwa, coming soon from Walta Doc Production." },
      { property: "og:title", content: "Books & Scripts — Walta Doc Production" },
      { property: "og:description", content: "Books and screenplays by Walta Gabriel Busulwa, coming soon." },
    ],
  }),
  component: BooksScriptsPage,
});

function Placeholder({ kind, n }: { kind: "book" | "script"; n: number }) {
  const label = kind === "book" ? "Your book here" : "Your script here";
  return (
    <article className={`bk-card bk-${kind}`}>
      <div className="bk-cover" aria-hidden="true">
        <span className="bk-cover-num">0{n}</span>
        <span className="bk-cover-label">{label}</span>
      </div>
      <h3>{label}</h3>
      <p>{kind === "book" ? "Title, short description and price will appear here." : "Screenplay title, logline and price will appear here."}</p>
      <span className="bk-soon">Coming soon</span>
    </article>
  );
}

function BooksScriptsPage() {
  return (
    <main className="bk-page">
      <header className="bk-head">
        <p className="bk-eyebrow">Read the stories</p>
        <h1>BOOKS &amp; SCRIPTS</h1>
        <p>Books and screenplays by Walta Gabriel Busulwa will be available here.</p>
      </header>
      <section aria-labelledby="bk-books">
        <h2 id="bk-books" className="bk-title">BOOKS</h2>
        <div className="bk-grid">{books.map(n => <Placeholder key={n} kind="book" n={n} />)}</div>
      </section>
      <section aria-labelledby="bk-scripts">
        <h2 id="bk-scripts" className="bk-title">SCRIPTS</h2>
        <div className="bk-grid">{scripts.map(n => <Placeholder key={n} kind="script" n={n} />)}</div>
      </section>
      <div className="bk-cta">
        <p>Interested in a book or script before release?</p>
        <Button asChild className="bx-btn"><Link to="/contact">ASK ABOUT A TITLE</Link></Button>
      </div>
    </main>
  );
}
