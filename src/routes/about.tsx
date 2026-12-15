import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import portrait from "../assets/hero-portrait-cutout.png.asset.json";
import banner from "../assets/walta-about-portrait.jpg.asset.json";
import { useSiteContent } from "@/components/site-content/SiteContentProvider";
import "../styles/bio.css";
import { filmArt } from "@/components/portfolio/filmArt";
import { SocialLinks } from "@/components/portfolio/SocialLinks";

const selectedWork = [
  {
    number: "01",
    title: "Last Taxi to Kawempe",
    type: "Short film · 2026",
    description: "A new short film written, directed and produced by Walta, continuing his work across narrative cinema.",
    honour: "World premiere · New York African Film Festival 2026",
  },
  {
    number: "02",
    title: "Disco of the Dead",
    type: "Documentary short · Upcoming",
    description: "A Canada–Uganda co-production selected for Doclab Montreal Class of 2025.",
    honour: "Upcoming · Doclab Montreal 2025",
  },
  {
    number: "03",
    title: "Zona & Neda",
    type: "Drama · In development",
    description: "A short fiction fantasy drama currently in late development, exploring a new imaginative direction in Walta’s work.",
    honour: "Currently in late development",
  },
];

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Walta Doc Production" },
      { name: "description", content: "The biography and selected work of Walta Gabriel Busulwa, an award-winning Ugandan-Canadian filmmaker working across documentary and fiction." },
      { property: "og:title", content: "Walta Gabriel Busulwa — Filmmaker" },
      { property: "og:description", content: "Stories rooted in Africa, reaching across the world. Meet Ugandan-Canadian filmmaker Walta Gabriel Busulwa." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: BioPage,
});

function BioPage() {
  const stills = [filmArt["taxi"], filmArt["disco"], filmArt["zona"]];
  const { about, settings } = useSiteContent().content;
  const facts = [about.eyebrow, ...settings.location.split(" · ")];
  return (
    <div className="bio-page bx">
      <main>
        <div className="bx-split">
        <aside className="bx-split-media" aria-label="Portrait of Walta Gabriel Busulwa" style={{ backgroundImage: `url(${banner.url})` }}>
          <div className="bx-photo-caption">
            <p className="bx-photo-name">{about.title} {about.titleAccent.replace(/\.$/, "")}</p>
            <p className="bx-photo-role">Filmmaker</p>
            <SocialLinks />
          </div>
        </aside>
        <div className="bx-split-content">
        <section id="about-walta" className="bx-bio-text">
          <h1 id="bio-title" className="bx-about-title">{about.aboutTitle}</h1>
          <p className="bx-about-facts">
            {facts.map((f, i) => <span key={f}>{i > 0 && <i aria-hidden="true">/</i>}{f}</span>)}
          </p>
          <p className="bx-lead">{about.lead}</p>
          {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <p className="bx-sign">“{about.quote.replace(/^“|”$/g, "")}”</p>
          <div className="bx-actions">
            <Button asChild className="bx-btn"><a href="#selected-work">VIEW MY FILMS</a></Button>
            <Button asChild className="bx-btn"><Link to="/contact">START A PROJECT</Link></Button>
          </div>
        </section>
        <hr className="bx-about-divider" />

        <section id="selected-work" className="bx-section" aria-labelledby="work-title">
          <h2 id="work-title" className="bx-title bx-center">FEATURED PROJECTS</h2>
          <div className="bx-projects">
            {selectedWork.map((work, i) => (
              <article className={i === 1 ? "bx-project is-featured" : "bx-project"} key={work.title}>
                <img src={stills[i]} alt="" loading="lazy" />
                <p>{work.type}</p>
                <h3>{work.title}</h3>
                <span>{work.honour}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="bx-section">
          <h2 className="bx-title bx-center">CRAFT</h2>
          <div className="bx-skills">
            {["Directing", "Screenwriting", "Producing", "Documentary", "Fiction"].map((s) => <span key={s}>{s}</span>)}
          </div>
        </section>

        <section className="bx-section">
          <h2 className="bx-title bx-center">SERVICES</h2>
          <div className="bx-services">
            <div><h3>Film Direction</h3><p>Documentary and narrative direction from first idea to final cut.</p></div>
            <div><h3>Screenwriting</h3><p>Stories shaped for the screen, rooted in real human experience.</p></div>
            <div><h3>Production</h3><p>Producing independent films across Uganda, Canada and beyond.</p></div>
          </div>
        </section>

        <section className="bx-section">
          <h2 className="bx-title bx-center">WORK PROCESS</h2>
          <ol className="bx-process">
            {["Listen & research", "Write the story", "Shoot with care", "Share with the world"].map((s, i) => <li key={s}><span>0{i + 1}</span>{s}</li>)}
          </ol>
        </section>

        <section className="bx-section bx-recognition">
          <h2 className="bx-title bx-center">RECOGNITION</h2>
          <div className="bx-awards">
            <div><h3>Best Documentary</h3><p>Uganda Film Festival · 2025</p></div>
            <div><h3>Award of Distinction</h3><p>Canada Shorts · 2024</p></div>
            <div><h3>Best Director</h3><p>Coast Film Festival · 2019</p></div>
            <div><h3>Official Selection</h3><p>Silicon Valley African Film Festival · 2025</p></div>
          </div>
        </section>

        <section className="bx-cta">
          <div>
            <h2>LET’S MAKE SOMETHING THAT MATTERS.</h2>
            <Button asChild className="bx-btn"><Link to="/contact">CONTACT ME</Link></Button>
          </div>
          <img src={portrait.url} alt="" />
        </section>
        </div>
        </div>
      </main>
    </div>
  );
}
