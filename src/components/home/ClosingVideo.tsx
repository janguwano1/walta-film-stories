import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import video from '@/assets/walta-african-stories.mp4.asset.json';
import poster from '@/assets/walta-african-stories.jpg.asset.json';

export function ClosingVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      const element = ref.current;
      if (!element) return;
      if (preference.matches) element.pause();
      else void element.play().catch(() => setPlaying(false));
    };
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);
  const toggle = () => {
    const element = ref.current;
    if (!element) return;
    if (element.paused) void element.play().catch(() => setPlaying(false));
    else element.pause();
  };
  return <>
    <video ref={ref} className="closing-background-video" src={video.url} poster={poster.url} muted loop playsInline preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} aria-hidden="true" />
    <Button className="closing-video-toggle" size="icon" variant="secondary" onClick={toggle} aria-label={playing ? 'Pause background video' : 'Play background video'} title={playing ? 'Pause background video' : 'Play background video'}>{playing ? <Pause /> : <Play />}</Button>
  </>;
}