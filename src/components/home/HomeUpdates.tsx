import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { news } from "@/components/portfolio/news";
import "@/styles/updates.css";

/** Home's Updates band: the same press stories shown on the Updates page. */
export function HomeUpdates() {
  return (
    <section className="home-updates" aria-labelledby="home-updates-title">
      <div className="home-updates-top">
        <h2 id="home-updates-title">UPDATES</h2>
        <Link to="/updates" className="news-action">ALL UPDATES <ArrowUpRight size={14} /></Link>
      </div>
      <div className="updates-news-grid">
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
