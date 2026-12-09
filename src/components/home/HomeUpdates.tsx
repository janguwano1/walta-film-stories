import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { news } from "@/components/portfolio/news";
import "@/styles/updates.css";

const GAP = 20;

/**
 * Home's Updates band: the same press stories shown on the Updates page,
 * laid out in a single row on desktop. The cards that do not fit stay hidden
 * and are reached with the arrow buttons.
 */
export function HomeUpdates() {
  const scroller = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(true);
  const [scrollable, setScrollable] = useState(false);

  const sync = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setScrollable(max > 2);
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft >= max - 2);
  }, []);

  useEffect(() => {
    sync();
    const el = scroller.current;
    if (!el) return;
    el.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      el.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [sync]);

  const move = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".news-item");
    const step = card ? card.offsetWidth + GAP : el.clientWidth * 0.8;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <section className="home-updates" aria-labelledby="home-updates-title">
      <div className="home-updates-top">
        <h2 id="home-updates-title">UPDATES</h2>
        <div className="home-updates-tools">
          {scrollable && (
            <div className="home-updates-nav" role="group" aria-label="Scroll updates">
              <button type="button" onClick={() => move(-1)} disabled={atStart} aria-label="Previous updates">
                <ChevronLeft size={18} />
              </button>
              <button type="button" onClick={() => move(1)} disabled={atEnd} aria-label="Next updates">
                <ChevronRight size={18} />
              </button>
            </div>
          )}
          <Link to="/updates" className="news-action">ALL UPDATES <ArrowUpRight size={14} /></Link>
        </div>
      </div>
      <div className="updates-news-grid home-updates-strip" ref={scroller}>
        {news.map((item) => (
          <article className="news-item" key={item.title}>
            <a className="news-image" href={item.href} target="_blank" rel="noreferrer" aria-label={`Read: ${item.title}`}><img src={item.image} alt={item.imageAlt} loading="lazy" /></a>
            <div className="news-byline"><span>{item.source}</span><time dateTime={item.dateTime}>{item.date}</time></div>
            <h3><a href={item.href} target="_blank" rel="noreferrer">{item.title}</a></h3>
            <p>{item.description}</p>
            <a className="news-action" href={item.href} target="_blank" rel="noreferrer">{item.action} <ArrowUpRight size={14} /></a>
          </article>
        ))}
      </div>
    </section>
  );
}
