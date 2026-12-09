import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import lastTaxi from "@/assets/films/last-taxi-landscape.jpg.asset.json";
import kisathamba from "@/assets/films/kisathamba-landscape.jpg.asset.json";
import bibiMtoto from "@/assets/films/bibi-mtoto-landscape.jpg.asset.json";
import girlNotBride from "@/assets/films/girl-not-bride-landscape.jpg.asset.json";
import masakaToToronto from "@/assets/films/masaka-to-toronto-landscape.jpg.asset.json";
import akello from "@/assets/films/akello-official-landscape.jpg.asset.json";
import zonaNeda from "@/assets/films/zona-neda-official-landscape.jpg.asset.json";
import discoOfTheDead from "@/assets/films/disco-of-the-dead-official-landscape.jpg.asset.json";

const SLIDES = [
  { src: lastTaxi.url, title: "Last Taxi to Kawempe", alt: "Last Taxi to Kawempe landscape artwork", action: "details" },
  { src: kisathamba.url, title: "Kisathamba: A Dying Glacier", alt: "Kisathamba: A Dying Glacier landscape artwork", action: "details" },
  { src: bibiMtoto.url, title: "BIBI MTOTO", alt: "BIBI MTOTO landscape artwork", action: "details" },
  { src: girlNotBride.url, title: "Girl Not Bride", alt: "Girl Not Bride landscape artwork", action: "details" },
  { src: masakaToToronto.url, title: "Masaka to Toronto", alt: "Masaka to Toronto landscape artwork", action: "details" },
  { src: akello.url, title: "Akello", alt: "Akello official landscape poster", action: "details" },
  { src: zonaNeda.url, title: "Zona & Neda", alt: "Zona & Neda official landscape artwork", action: "details" },
  { src: discoOfTheDead.url, title: "Disco of the Dead", alt: "Disco of the Dead official landscape artwork", action: "details" },
] as const;

export function SideSlideshow() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % SLIDES.length), 4500);
    return () => clearInterval(t);
  }, [paused]);
  const activeSlide = SLIDES[i];
  if (!activeSlide) return null;
  return (
    <div className="side-slideshow" aria-label="Film poster slideshow"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)} onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}>
      {SLIDES.map((slide, n) => (
        <img key={slide.src} src={slide.src} alt={slide.alt} className={n === i ? "is-active" : ""} />
      ))}
      <div className="side-slideshow-action">
        <Button asChild className="side-slide-button">
          <a href="/projects">
            <ArrowUpRight aria-hidden="true" />
            {activeSlide.action === "details" ? "DETAILS" : "WATCH"}
          </a>
        </Button>
      </div>
      <div className="side-slideshow-dots">
        {SLIDES.map((slide, n) => (
          <Button key={slide.src} variant="ghost" type="button" aria-label={`Show ${slide.title}`} aria-pressed={n === i} className={n === i ? "is-active" : ""} onClick={() => setI(n)} />
        ))}
      </div>
    </div>
  );
}
