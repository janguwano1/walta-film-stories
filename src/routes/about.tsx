import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import portrait from "../assets/hero-portrait-cutout.png.asset.json";
import "../styles/bio.css";

const selectedWork = [
  {
    number: "01",
    title: "Masaka to Toronto",
    type: "Documentary short · 2024",
    description: "An internationally screened documentary, written, directed and produced by Walta, connecting African and diasporic experiences.",
    honour: "Best Documentary · Uganda Film Festival 2025",
  },
  {
    number: "02",
    title: "Last Taxi to Kawempe",
    type: "Short film · 2026",
    description: "A new short film written, directed and produced by Walta, continuing his work across narrative cinema.",
    honour: "Writer · Director · Producer",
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
      { title: "About — Walta Gabriel Busulwa" },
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
  const stills = ["/site-assets/64015737089cc845.avif", "/site-assets/36156672255b1322.avif", "/site-assets/2f966dea3ca7484b.avif"];
  return (
    <div className="bio-page bx">
      <main>
        <section className="bx-hero" aria-labelledby="bio-title">
          <div className="bx-hero-copy">
            <p className="bx-eyebrow">Ugandan–Canadian filmmaker</p>
            <h1 id="bio-title">WALTA GABRIEL<br /><em>BUSULWA.</em></h1>
            <p className="bx-lead">Writer, director and producer crafting documentary and fiction films that bridge African and diasporic stories for audiences around the world.</p>
            <div className="bx-actions">
              <Button asChild className="bx-btn"><a href="#selected-work">VIEW MY FILMS</a></Button>
              <Button asChild className="bx-btn"><Link to="/contact">START A PROJECT</Link></Button>
            </div>
          </div>
          <div className="bx-hero-photo"><img src={portrait.url} alt="Walta Gabriel Busulwa" fetchPriority="high" /></div>
        </section>

        <section id="about-walta" className="bx-about">
          <div className="bx-about-photo"><img src={portrait.url} alt="" /></div>
          <div>
            <h2 className="bx-title">ABOUT ME</h2>
            <p>Walta Gabriel Busulwa is a multiple award-winning Ugandan-Canadian filmmaker. His films move through Afrofuturism, Pan-Africanism, global development and Black Canadian cinema.</p>
            <p>His shorts, including Akello, BiBi MTOTO and The Refuge, and his documentary Matooke: Masaka to Toronto have screened internationally. He studied Film at Toronto Metropolitan University and joined labs including Cinephilia Film & TV Workroom, Interaction Doc Lab and Ogo-Tawa Black Arts Lab.</p>
            <p className="bx-sign">“Every ordinary story deserves a chance.”</p>
          </div>
        </section>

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
      </main>
    </div>
  );
}
